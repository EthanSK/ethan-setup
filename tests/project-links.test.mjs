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

test('Mic Light is a public demo with a separate Hue hardware entry', () => {
  const site = new URL('../.build.noindex/site/', import.meta.url);
  const html = readFileSync(new URL('index.html',site),'utf8');
  const projects = JSON.parse(readFileSync(new URL('projects.json',site)));
  const demos = projects.filter(p => p.demoOnly && p.repository==='EthanSK/mic-light');
  assert.equal(demos.length,1);
  const url = projectLink(demos[0].url, websites);
  assert.equal(url,'https://ethansk.github.io/mic-light/');
  assert.ok(html.includes('aria-label="Mic Light" href="'+url+'"'));
  const hue = JSON.parse(readFileSync(new URL('gear.json',site))).find(g=>g.id==='hue');
  assert.equal(hue.lighting.rooms.flatMap(r=>r.lamps).length,12);
  assert.equal(hue.purchase.quantity,2);
  assert.ok(html.includes('data-topic="mic-light" data-x='));
  assert.equal((html.match(/class="beta-disclaimer"/g)??[]).length,1);
});
