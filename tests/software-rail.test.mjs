// Exercise the actual shortcut handlers, including accidental navigation prevention. — GPT-6.1 Sol
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const source = readFileSync(new URL('../.build.noindex/site/software-rail.mjs', import.meta.url), 'utf8').replace('export function', 'function');
class Element extends EventTarget {
  dataset = {}; attributes = new Map(); parent = null;
  label = { id: '' };
  setAttribute(key, value) { this.attributes.set(key, value); }
  getAttribute(key) { return this.attributes.get(key) ?? null; }
  removeAttribute(key) { this.attributes.delete(key); }
  querySelector() { return this.label; }
  contains(node) { return node === this || node?.parent === this; }
}
class Click extends Event {
  constructor(detail = 1) { super('click', { cancelable: true }); this.detail = detail; }
}
function fixture({ compact = true, touch = true } = {}) {
  const rail = new Element(), first = new Element(), second = new Element(), document = new Element();
  first.setAttribute('aria-label', 'Agent Flow'); second.setAttribute('aria-label', 'Everything I use');
  first.parent = second.parent = rail;
  rail.querySelectorAll = () => [first, second];
  const media = Object.assign(new EventTarget(), { matches: compact });
  runInNewContext(source + '\nsetupSoftwareRail(rail);', { rail, document, Node: Element, MouseEvent: Click,
    matchMedia(query) { return query.includes('coarse') ? { matches: touch } : media; } });
  const click = (control, detail = 1) => { const event = new Click(detail); control.dispatchEvent(event); return event.defaultPrevented; };
  return { rail, first, second, document, media, click };
}
test('touch first reveals, second activates, and switching reveals only the new name', () => {
  const { first, second, click } = fixture();
  assert.equal(first.getAttribute('aria-expanded'), 'false');
  assert.equal(first.dataset.tooltip, 'Agent Flow');
  assert.equal(click(first), true);
  assert.equal(first.dataset.expanded, 'true');
  assert.equal(click(first), false);
  assert.equal(click(second), true);
  assert.equal(first.dataset.expanded, undefined);
  assert.equal(second.dataset.expanded, 'true');
  assert.equal(click(second), false);
});
test('desktop mouse, narrow mouse and keyboard keep single-action activation', () => {
  for (const options of [{ compact: false }, { touch: false }]) {
    const { first, click } = fixture(options); assert.equal(click(first), false);
  }
  const { first, click } = fixture(); assert.equal(click(first, 0), false);
});
test('Escape and a viewport change collapse the revealed item', () => {
  const { first, document, media, click } = fixture();
  click(first);
  const escape = new Event('keydown'); escape.key = 'Escape'; document.dispatchEvent(escape);
  assert.equal(first.dataset.expanded, undefined);
  click(first); media.matches = false; media.dispatchEvent(new Event('change'));
  assert.equal(first.dataset.expanded, undefined);
  assert.equal(first.getAttribute('aria-expanded'), null);
});
