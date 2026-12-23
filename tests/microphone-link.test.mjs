// Exercise the real compiled microphone-link handlers without a browser. — GPT-6.1 Sol
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../.build.noindex/site/beta.mjs', import.meta.url), 'utf8');
const handlers = source.slice(source.indexOf('function updateHardwareLink('), source.indexOf('window.addEventListener("hashchange"'));

function fixture(href) {
  let url = new URL(href);
  const opened = [];
  const detail = { open: false, dataset: {}, close() { this.open = false; } };
  const history = { state: { retained: true }, replaceState(state, _title, next) { assert.deepEqual(state, this.state); url = new URL(next); } };
  const location = { get href() { return url.href; }, get hash() { return url.hash; } };
  const context = { URL, location, history, detail, openTopic(topic) { opened.push(topic); } };
  runInNewContext(handlers, context);
  return { context, detail, opened, location };
}

test('an external microphone fragment opens the real ModMic topic', () => {
  const { context, opened } = fixture('https://ethansk.github.io/ethan-setup/#microphone');
  runInNewContext('openLinkedHardware()', context);
  assert.deepEqual(opened, ['modmic']);
});

test('opening, switching and closing preserve the page, query and history state', () => {
  const { context, location } = fixture('https://ethansk.github.io/ethan-setup/?source=h-chat');
  runInNewContext('updateHardwareLink("modmic")', context);
  assert.equal(location.href, 'https://ethansk.github.io/ethan-setup/?source=h-chat#microphone');
  runInNewContext('updateHardwareLink("shure")', context);
  assert.equal(location.href, 'https://ethansk.github.io/ethan-setup/?source=h-chat');
  runInNewContext('updateHardwareLink("modmic"); updateHardwareLink()', context);
  assert.equal(location.hash, '');
});

test('unrelated fragments survive normal navigation and close a linked microphone', () => {
  const { context, detail, location, opened } = fixture('https://ethansk.github.io/ethan-setup/#other');
  detail.open = true; detail.dataset.topic = 'modmic';
  runInNewContext('openLinkedHardware(); updateHardwareLink("shure")', context);
  assert.equal(detail.open, false);
  assert.equal(location.hash, '#other');
  assert.deepEqual(opened, []);
});

test('relay link opens the Scarlett and switches to the microphone without losing the query', () => {
  const { context, opened, location } = fixture('https://ethansk.github.io/ethan-setup/?from=relay#scarlett');
  runInNewContext('openLinkedHardware()', context);
  assert.deepEqual(opened, ['scarlett']);
  runInNewContext('updateHardwareLink("modmic"); openLinkedHardware()', context);
  assert.deepEqual(opened, ['scarlett', 'modmic']);
  runInNewContext('updateHardwareLink("scarlett"); updateHardwareLink()', context);
  assert.equal(location.href, 'https://ethansk.github.io/ethan-setup/?from=relay');
});

test('the hardware tour and public Lights Action demo have separate links and restore unrelated fragments', () => {
  const { context, opened, location, detail } = fixture('https://ethansk.github.io/ethan-setup/?from=demo#hue');
  runInNewContext('openLinkedHardware(); updateHardwareLink("lights-action"); openLinkedHardware()', context);
  assert.deepEqual(opened, ['hue', 'lights-action']);
  assert.equal(location.href,'https://ethansk.github.io/ethan-setup/?from=demo#lights-action');
  detail.open = true; detail.dataset.topic = 'lights-action';
  runInNewContext('updateHardwareLink(); openLinkedHardware()', context);
  assert.equal(detail.open,false);
  assert.equal(location.hash,'');
});

test('a saved room bookmark opens the renamed demo and replaces just the old fragment', () => {
  const { context, location, opened } = fixture('https://ethansk.github.io/ethan-setup/?from=room#mic-light');
  runInNewContext('openLinkedHardware()', context);
  assert.deepEqual(opened, ['lights-action']);
  assert.equal(location.href, 'https://ethansk.github.io/ethan-setup/?from=room#lights-action');
});

test('recording and tips links focus the requested section and still allow microphone navigation', () => {
  const { context, location, opened, detail } = fixture('https://ethansk.github.io/ethan-setup/?via=site#recording');
  const guide = { hidden: true };
  const directory = { open: false, close() { this.open = false; } };
  const directoryBody = { scrollTop: 500 };
  let focus, scrolled;
  detail.open = true;
  Object.assign(context, {
    directory, directoryBody, shopping: { open: false }, returnFocus: {},
    requiredElement(id) {
      if (id === '#recording') return guide;
      return { focus() { focus = id; }, scrollIntoView() { scrolled = id; } };
    },
    openDirectory() { directory.open = true; },
  });
  runInNewContext('openSetupLink()', context);
  assert.equal(detail.open, false);
  assert.equal(directory.open, true);
  assert.equal(guide.hidden, false);
  assert.equal(focus, '#recording-title');
  assert.equal(scrolled, focus);
  context.history.replaceState(context.history.state, '', new URL('#tips', location.href));
  runInNewContext('openSetupLink()', context);
  assert.equal(guide.hidden, true);
  assert.equal(focus, '#tips-title');
  assert.equal(directoryBody.scrollTop, 0);
  runInNewContext('updateHardwareLink("modmic"); openSetupLink()', context);
  assert.equal(directory.open, false);
  assert.deepEqual(opened, ['modmic']);
  assert.equal(location.href, 'https://ethansk.github.io/ethan-setup/?via=site#microphone');
});
