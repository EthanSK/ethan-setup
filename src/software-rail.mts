// Software shortcuts: reveal a name before following a compact touch target. — GPT-6.1 Sol
export function setupSoftwareRail(rail: HTMLElement): void {
  const compactLayout = matchMedia("(max-width: 760px), (max-height: 520px)");
  const touchPointer = matchMedia("(pointer: coarse)");
  const controls = [...rail.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>(":scope > a, :scope > button")];
  const collapse = () => {
    for (const control of controls) {
      delete control.dataset.expanded;
      if (compactLayout.matches) control.setAttribute("aria-expanded", "false");
      else control.removeAttribute("aria-expanded");
    }
  };
  for (const [index, control] of controls.entries()) {
    let hasTouchActivation = false;
    control.dataset.tooltip = control.getAttribute("aria-label") ?? "";
    const label = control.querySelector<HTMLSpanElement>("span:not(.rail-symbol)");
    if (label) {
      label.id = `software-rail-label-${index}`;
      control.setAttribute("aria-controls", label.id);
    }
    // Ethan's mobile interaction: tap once to expand this item, again to open it.
    // Keyboard activation stays one action, including in a narrow browser window.
    control.addEventListener("pointerdown", event => { hasTouchActivation = event instanceof PointerEvent && event.pointerType === "touch"; });
    control.addEventListener("click", event => {
      if (!compactLayout.matches || !(hasTouchActivation || touchPointer.matches)
        || !(event instanceof MouseEvent) || event.detail === 0 || control.dataset.expanded === "true") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      collapse();
      control.dataset.expanded = "true";
      control.setAttribute("aria-expanded", "true");
    }, { capture: true });
  }
  document.addEventListener("click", event => {
    if (event.target instanceof Node && !rail.contains(event.target)) collapse();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { collapse(); rail.dataset.tooltipDismissed = "true"; }
  });
  rail.addEventListener("pointerleave", () => { delete rail.dataset.tooltipDismissed; });
  rail.addEventListener("focusin", () => { delete rail.dataset.tooltipDismissed; });
  rail.addEventListener("focusout", event => {
    if (!(event.relatedTarget instanceof Node) || !rail.contains(event.relatedTarget)) collapse();
  });
  compactLayout.addEventListener("change", collapse);
  collapse();
}
