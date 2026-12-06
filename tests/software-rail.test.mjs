// Exercise the actual shortcut handlers, including accidental navigation prevention. — GPT-6.1 Sol
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const source = readFileSync(new URL('../.build.noindex/site/software-rail.mjs', import.meta.url), 'utf8').replace('export function', 'function');
class Element extends EventTarget {
  dataset = {}; attributes = new Map(); parent = null;
  style = {}; hidden = false;
  label = { id: '' };
  setAttribute(key, value) { this.attributes.set(key, value); }
  getAttribute(key) { return this.attributes.get(key) ?? null; }
  removeAttribute(key) { this.attributes.delete(key); }
  querySelector() { return this.label; }
  contains(node) { return node === this || node?.parent === this; }
  getBoundingClientRect() { return { right: 60, top: 130, height: 44 }; }
  after(sibling) { this.sibling = sibling; }
}
class Click extends Event {
  constructor(detail = 1) { super('click', { cancelable: true }); this.detail = detail; }
}
class Pointer extends Event {
  constructor(type, pointerType) { super(type); this.pointerType = pointerType; }
}
function fixture({ compact = true, touch = true } = {}) {
  const rail = new Element(), first = new Element(), second = new Element(), document = new Element();
  document.createElement = () => new Element();
  first.setAttribute('aria-label', 'Agent Flow'); second.setAttribute('aria-label', 'Everything I use');
  first.parent = second.parent = rail;
  rail.querySelectorAll = () => [first, second];
  const media = Object.assign(new EventTarget(), { matches: compact });
  runInNewContext(source + '\nsetupSoftwareRail(rail);', { rail, document, Node: Element, MouseEvent: Click, PointerEvent: Pointer, window: new EventTarget(),
    matchMedia(query) { return query.includes('coarse') ? { matches: touch } : media; } });
  const click = (control, detail = 1) => { const event = new Click(detail); control.dispatchEvent(event); return event.defaultPrevented; };
  return { rail, first, second, document, media, click };
}
test('touch first reveals, second activates, and switching reveals only the new name', () => {
  const { first, second, click } = fixture();
  assert.equal(first.getAttribute('aria-expanded'), 'false');
  assert.equal(click(first), true);
  assert.equal(first.dataset.expanded, 'true');
  assert.equal(click(first), false);
  assert.equal(click(second), true);
  assert.equal(first.dataset.expanded, undefined);
  assert.equal(second.dataset.expanded, 'true');
  assert.equal(click(second), false);
});
test('a mouse can hover compact shortcuts even when the main pointer is touch', () => {
  const { rail, first, second } = fixture();
  const tooltip = rail.sibling;
  first.dispatchEvent(new Pointer('pointerenter', 'touch'));
  assert.equal(tooltip.hidden, true);
  first.dispatchEvent(new Pointer('pointerenter', 'mouse'));
  assert.equal(tooltip.hidden, false);
  assert.equal(tooltip.textContent, 'Agent Flow');
  first.dispatchEvent(new Pointer('pointerleave', 'mouse'));
  assert.equal(tooltip.hidden, true);
  second.dispatchEvent(new Pointer('pointerenter', 'mouse'));
  assert.equal(tooltip.textContent, 'Everything I use');
  assert.equal(tooltip.hidden, false);
  rail.dispatchEvent(new Event('scroll'));
  assert.equal(tooltip.hidden, true);
});
test('desktop mouse, narrow mouse and keyboard keep single-action activation', () => {
  for (const options of [{ compact: false }, { touch: false }]) {
    const { first, click } = fixture(options); assert.equal(click(first), false);
  }
  const { first, click } = fixture(); assert.equal(click(first, 0), false);
  first.dispatchEvent(new Pointer('pointerdown', 'mouse'));
  assert.equal(click(first), false);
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
