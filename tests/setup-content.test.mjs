// Check the directory order and the microphone mounting copy in the page sources, without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../docs/' + path, import.meta.url), 'utf8');

test('Everything I use lists Apps I made directly above On my desk', () => {
  const directory = read('index.html').split('id="setup-directory"')[1].split('</dialog>')[0];
  const headings = [...directory.matchAll(/<h2([^>]*)>([^<]+)<\/h2>/g)].map(([, attributes, title]) => ({ attributes, title }));
  const titles = headings.map(heading => heading.title);
  assert.deepEqual(titles.slice(0, 6), ['Tips', 'Recording with OBS++ and Agent Flow', 'Special Picks', 'Apps I made', 'On my desk', 'Apps from others']);

  // Each heading keeps its own grid, so the cards follow the same order for tabbing and on a narrow screen.
  assert.match(directory, /Apps I made<\/h2><div [^>]*id="apps-i-made"/);
  assert.match(directory, /On my desk<\/h2><div class="directory-gear /);

  // “Software I use” moves focus to this heading.
  const appsHeading = headings[titles.indexOf('Apps I made')].attributes;
  assert.match(appsHeading, /id="directory-apps"/);
  assert.match(appsHeading, /tabindex="-1"/);
});

test('the ModMic guide tapes only the magnetic base and attaches the mic by magnet', () => {
  const modmic = JSON.parse(read('gear.json')).find(item => item.id === 'modmic');
  const { imageAlt, imageCaption, sections, steps } = modmic.microphoneSetup;
  const mounting = { description: modmic.description, imageCaption, section: sections[0].text, step: steps[0] };
  for (const [place, text] of Object.entries(mounting)) {
    assert.match(text, /\bbase\b/, place);
    assert.match(text, /\bby (?:its )?magnet\b/, place);
  }
  for (const place of ['description', 'section', 'step']) assert.match(mounting[place], /\brotate it\b/, place);
  assert.match(mounting.section, /\breposition it\b/);
  assert.match(mounting.section, /\bAny suitable headset boom can work\b/);
  assert.match(modmic.purchase.note, /tape for the magnetic base/);

  // Any sentence about taping must name the base, so the copy never says the mic itself is taped.
  const copy = [...modmic.specs, modmic.description, imageAlt, imageCaption, modmic.purchase.note, ...sections.map(section => section.text), ...steps];
  const taping = copy.flatMap(text => text.split(/(?<=\.)\s+/)).filter(sentence => /\btaped?\b/i.test(sentence) && !/^Keep tape off\b/.test(sentence));
  assert.ok(taping.length >= 5);
  for (const sentence of taping) assert.match(sentence, /\bbase\b/, sentence);
});
