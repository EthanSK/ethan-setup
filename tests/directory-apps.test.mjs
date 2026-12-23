// Exercise the compiled app directory against the synced inventory and its local icon overrides. — GPT-6
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { projectLink } from '../.build.noindex/site/project-links.mjs';

const html = readFileSync(new URL('../.build.noindex/site/index.html', import.meta.url), 'utf8');
const rail = html.split('<nav class="software-rail"')[1].split('</nav>')[0];

function renderDirectoryCards() {
  const read = file => readFileSync(new URL(`../.build.noindex/site/${file}`, import.meta.url), 'utf8');
  const apps = JSON.parse(read('apps.json'));
  const projectWebsites = JSON.parse(read('project-websites.json'));
  const projects = JSON.parse(read('projects.json'));
  function setupApp(role) {
    const project = projects.find(item => item.setupApp === role);
    const url = projectLink(project.url, projectWebsites);
    return { id: project.repository.split('/')[1], name: project.name, summary: project.description,
      url, icon: new URL(project.iconFile, url).href };
  }
  const browserCode = read('beta.mjs');
  const grid = () => ({ links: [], append(...links) { this.links.push(...links); } });
  const grids = {
    '#apps-i-made': grid(), '#apps-from-others': grid(),
    '.directory-skills': grid(), '.directory-picks .directory-card-grid': grid(),
  };
  grids.recovery = [{}, {}, {}];
  const document = {
    createElement: () => ({
      children: [], classList: new Set(), listeners: new Map(),
      append(...children) { this.children.push(...children); },
      setAttribute() {},
      addEventListener(type, listener) { this.listeners.set(type, listener); },
    }),
    querySelectorAll: selector => selector === "[data-recovery]" ? grids.recovery : [{
      dataset: { pickSummary: 'Plan meals.' }, href: 'https://ethansk.github.io/agentic-air-frying/',
      getAttribute: () => 'Agentic Air Frying', querySelector: () => null,
    }],
  };
  const requiredElement = selector => grids[selector];
  const cardContent = browserCode.slice(browserCode.indexOf('function artworkInitials'), browserCode.indexOf('const directory ='));
  const directoryCards = browserCode.slice(browserCode.indexOf('const controlHandSite ='), browserCode.indexOf('window.addEventListener("message"'));
  runInNewContext(cardContent + directoryCards, {
    apps, projectWebsites, projectLink, requiredElement, document, URL,
    commandsApp: setupApp('commands'), lightsApp: setupApp('lights'),
    railIcon(name) {
      const shortcut = rail.split('<a ').find(link => link.startsWith('aria-label="' + name + '"'));
      assert.ok(shortcut, 'Missing shortcut for ' + name);
      return shortcut.split('</a>')[0].match(/<img src="([^"]+)"/)[1];
    },
    relatedTools: { replies: { icon: 'https://ethansk.github.io/response-preferences/mark.svg' } },
  });
  return grids;
}

test('Control Hand stays in Everything I use without a homepage shortcut', () => {
  assert.match(rail, /id="show-directory"/);
  assert.doesNotMatch(rail, /Control Hand|control-hand/i);
});

const name = card => card.children[1].children[0].textContent;

test('the curated app grids keep the selected apps and use a local Activity Monitor icon', () => {
  const grids = renderDirectoryCards();
  const appsMade = grids['#apps-i-made'].links.map(name);
  const otherApps = new Map(grids['#apps-from-others'].links.map(link => [name(link), link]));
  for (const name of ['Hey Mac', 'Lights Action', 'The Fleet', 'Control Hand']) assert.ok(appsMade.includes(name), name);
  for (const [label, slug, file] of [['Hey Mac','hey-mac','app-icon.png'], ['Lights Action','lights-action','mark.svg']]) {
    const cards = grids['#apps-i-made'].links.filter(link => name(link) === label);
    assert.equal(cards.length, 1);
    assert.equal(cards[0].href, 'https://ethansk.github.io/' + slug + '/');
    assert.equal(cards[0].children[0].children[1].src, cards[0].href + file);
  }
  const relay = grids['#apps-i-made'].links.find(link => name(link) === 'Scarlett to Headset Relay');
  assert.equal(relay.href, 'https://ethansk.github.io/scarlett-headset-relay/');
  const fleet = grids['#apps-i-made'].links.find(link => name(link) === 'The Fleet');
  assert.equal(fleet.href, 'https://ethansk.github.io/the-fleet/');
  const [controlHand, ...duplicates] = grids['#apps-i-made'].links.filter(link => name(link) === 'Control Hand');
  assert.ok(controlHand);
  assert.equal(duplicates.length, 0);
  assert.equal(controlHand.href, 'https://ethansk.github.io/control-hand/');
  assert.equal(controlHand.children[0].children[1].src, 'https://ethansk.github.io/control-hand/app-icon.svg');
  for (const name of ['Amphetamine', 'Adobe Photoshop 2026', 'Ableton Live 12 Suite', 'Stay', 'iCUE', 'Focusrite Control', 'Razer', 'Unity Hub', 'Bambu Studio']) {
    assert.ok(otherApps.has(name), name);
  }
  for (const name of ['Safari', 'iTerm', 'Logitech G HUB', 'OpenCode', 'TextEdit', 'Reminders', 'Music', 'System Settings', 'Firefox', 'Opera']) {
    assert.ok(!otherApps.has(name) && !appsMade.includes(name), name);
  }
  assert.match(otherApps.get('Activity Monitor').children[0].children[1].src, /^\.\/assets\/activity-monitor\.png\?v=[a-f0-9]+$/);
  assert.deepEqual(otherApps.get('Visual Studio Code').children[1].children.map(child => child.textContent), [
    'Visual Studio Code', 'Read and review code across agent worktrees.',
  ]);
});

test('Response Preferences reveals its artwork in both the Skills and Special Picks cards', () => {
  const grids = renderDirectoryCards();
  const hasName = card => name(card) === 'Response Preferences';
  const skill = grids['.directory-skills'].links.find(hasName);
  const pick = grids['.directory-picks .directory-card-grid'].links.find(hasName);
  assert.ok(skill && pick);
  assert.notEqual(skill, pick);
  assert.equal(skill.href, pick.href);
  for (const card of [skill, pick]) {
    const artwork = card.children[0];
    const image = artwork.children[1];
    assert.equal(image.src, 'https://ethansk.github.io/response-preferences/mark.svg');
    image.listeners.get('load')();
    assert.ok(artwork.classList.has('has-image'));
  }
});

test('the tip and recording guide link to the same public skill as the directory', () => {
  const grids = renderDirectoryCards();
  const skill = grids['.directory-skills'].links.find(card => name(card) === 'Recover Missed Speech');
  assert.equal(skill.href, 'https://github.com/EthanSK/recover-missed-speech');
  assert.equal(html.match(/<a data-recovery/g).length, grids.recovery.length);
  for (const link of grids.recovery) assert.equal(link.href, skill.href);
  assert.match(html, /href="https:\/\/ethansk.github.io\/agentic-system\/"/);
});
