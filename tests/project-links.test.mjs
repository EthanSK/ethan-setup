import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { projectLink } from '../.build.noindex/site/project-links.mjs';

const websites = JSON.parse(readFileSync(new URL('../docs/project-websites.json', import.meta.url)));

test('Response Preferences and every verified project open their website or installation page', () => {
  assert.equal(projectLink('https://github.com/EthanSK/response-preferences', websites), 'https://ethansk.github.io/response-preferences/');
  for (const [repository, website] of Object.entries(websites)) {
    assert.equal(projectLink(`https://github.com/${repository}`, websites), website);
    assert.equal(projectLink(`https://github.com/${repository}/`, websites), website);
    assert.equal(projectLink(website, websites), website);
  }
});

test('source references, section links, other services and projects without websites keep their destinations', () => {
  for (const url of [
    'https://github.com/EthanSK/obs-plus-plus',
    'https://github.com/EthanSK/response-preferences/blob/main/SKILL.md',
    'https://github.com/EthanSK/stats-widget-from-website#setup-walkthrough',
    'https://github.com/EthanSK/agentic-mouse?tab=readme-ov-file',
    'https://github.com/another-owner/agentic-mouse',
    'https://obsproject.com/',
  ]) assert.equal(projectLink(url, websites), url);
});

test('the built sidebar and OBS example resolve project links before JavaScript runs', () => {
  const site = new URL('../.build.noindex/site/', import.meta.url);
  for (const file of readdirSync(site).filter(file => file.endsWith('.html'))) {
    const html = readFileSync(new URL(file, site), 'utf8');
    for (const [, href] of html.matchAll(/href="(https:\/\/[^"\s]+)"/g)) {
      assert.equal(href, projectLink(href, websites), `${file}: repository link should open its verified website`);
    }
  }
  const html = readFileSync(new URL('index.html', site), 'utf8');
  assert.match(html, /aria-label="Response Preferences" href="https:\/\/ethansk\.github\.io\/response-preferences\/"/);
  assert.match(html, /aria-label="Scarlett to Headset Relay" href="https:\/\/ethansk\.github\.io\/scarlett-headset-relay\/"/);
  assert.doesNotMatch(html, /aria-label="Stats Widget"|data-topic="stats"/);
});

test('private coding rules and their walkthrough stay out of the public site', () => {
  const site = new URL('../.build.noindex/site/', import.meta.url);
  for (const file of ['index.html', 'beta.mjs']) {
    const content = readFileSync(new URL(file, site), 'utf8');
    assert.doesNotMatch(content, /aimvs-dev-skill|coding-in-typescript|vscode-detail|showSlide|mmcdw|aimvs\d+-/i, file);
  }
});

test('Lights Action is a public demo with a separate Hue hardware entry', () => {
  const site = new URL('../.build.noindex/site/', import.meta.url);
  const html = readFileSync(new URL('index.html',site),'utf8');
  const projects = JSON.parse(readFileSync(new URL('projects.json',site)));
  const demos = projects.filter(p => p.setupApp==='lights' && p.repository==='EthanSK/lights-action');
  assert.equal(demos.length,1);
  const url = projectLink(demos[0].url, websites);
  assert.equal(url,'https://ethansk.github.io/lights-action/');
  assert.ok(html.includes('aria-label="Lights Action" href="'+url+'"'));
  for (const [role, label, slug, file] of [['commands','Hey Mac','hey-mac','app-icon.png'], ['lights','Lights Action','lights-action','mark.svg']]) {
    const matches = projects.filter(p => p.setupApp === role);
    assert.equal(matches.length, 1);
    const project = matches[0], target = projectLink(project.url, websites);
    assert.equal(project.name, label);
    assert.equal(project.repository, 'EthanSK/' + slug);
    assert.equal(target, 'https://ethansk.github.io/' + slug + '/');
    const shortcut = html.split('<a ').find(a => a.includes('data-setup-app="' + role + '"'))?.split('</a>')[0];
    assert.ok(shortcut?.includes('aria-label="' + label + '" href="' + target + '"'), label);
    assert.ok(shortcut.includes('src="' + target + file + '"'), file);
    assert.ok(shortcut.includes('<span>' + label + '</span>'));
  }
  const hue = JSON.parse(readFileSync(new URL('gear.json',site))).find(g=>g.id==='hue');
  assert.equal(hue.lighting.rooms.flatMap(r=>r.lamps).length,12);
  assert.equal(hue.purchase.quantity,2);
  assert.ok(html.includes('data-topic="lights-action" data-x='));
  assert.equal((html.match(/class="beta-disclaimer"/g)??[]).length,1);
});

test('published app names and links stay current, including setup guides and the room', () => {
  const site = new URL('../.build.noindex/site/', import.meta.url);
  for (const file of ['index.html', 'beta.mjs', 'beta.css', 'gear.json', 'projects.json', 'project-websites.json', 'apps.json',
    'hey-mac/index.html', 'hey-mac/privacy.html', 'hey-mac/terms.html']) {
    const content = readFileSync(new URL(file,site),'utf8');
    assert.doesNotMatch(content, /\b(?:(?:Hello|Hey|H) Chat|Hey Computer|Mic Light|Light Cue)\b|\/(?:hey-computer|hello-chat|mic-light|light-cue)(?:[/"#?]|$)/i, file);
    assert.doesNotMatch(content, /__(?:LIGHTS|COMMANDS)_(?:LINK|NAME)__/);
  }
});

test('the microphone guide and Google consent pages use the same command app', () => {
  const site = new URL('../.build.noindex/site/', import.meta.url);
  const command = JSON.parse(readFileSync(new URL('projects.json',site))).find(p => p.setupApp === 'commands');
  const gear = JSON.parse(readFileSync(new URL('gear.json',site)));
  const setup = gear.find(p => p.id === 'modmic').microphoneSetup;
  const url = projectLink(command.url, websites);
  assert.equal(setup.links.filter(link => link.url === url && link.label === command.name).length, 1);
  const md = readFileSync(new URL('../modmic/README.md',import.meta.url),'utf8');
  assert.ok(md.includes('[' + command.name + '](' + url + ')'));
  for (const page of ['index.html', 'privacy.html', 'terms.html']) {
    const document = readFileSync(new URL('hey-mac/' + page,site),'utf8');
    assert.ok(document.includes(command.name));
    for (const previous of ['hey-chat', 'hey-computer']) {
      assert.equal(readFileSync(new URL(previous + '/' + page,site),'utf8'), document);
    }
  }
});
