// Exercise the real compiled microphone-link handlers without a browser. — GPT-6.1 Sol
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../.build.noindex/site/beta.mjs', import.meta.url), 'utf8');
const handlers = source.slice(source.indexOf('function updateMicrophoneLink('), source.indexOf('window.addEventListener("hashchange"'));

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
  runInNewContext('openLinkedMicrophone()', context);
  assert.deepEqual(opened, ['modmic']);
});

test('opening, switching and closing preserve the page, query and history state', () => {
  const { context, location } = fixture('https://ethansk.github.io/ethan-setup/?source=h-chat');
  runInNewContext('updateMicrophoneLink("modmic")', context);
  assert.equal(location.href, 'https://ethansk.github.io/ethan-setup/?source=h-chat#microphone');
  runInNewContext('updateMicrophoneLink("shure")', context);
  assert.equal(location.href, 'https://ethansk.github.io/ethan-setup/?source=h-chat');
  runInNewContext('updateMicrophoneLink("modmic"); updateMicrophoneLink()', context);
  assert.equal(location.hash, '');
});

test('unrelated fragments survive normal navigation and close a linked microphone', () => {
  const { context, detail, location, opened } = fixture('https://ethansk.github.io/ethan-setup/#other');
  detail.open = true; detail.dataset.topic = 'modmic';
  runInNewContext('openLinkedMicrophone(); updateMicrophoneLink("shure")', context);
  assert.equal(detail.open, false);
  assert.equal(location.hash, '#other');
  assert.deepEqual(opened, []);
});
