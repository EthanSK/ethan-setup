// Software shortcuts: reveal a name before following a compact touch target. — GPT-6.1 Sol
export function setupSoftwareRail(rail: HTMLElement): void {
  const compactLayout = matchMedia("(max-width: 760px), (max-height: 520px)");
  const touchPointer = matchMedia("(pointer: coarse)");
  const controls = [...rail.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>(":scope > a, :scope > button")];
  // The compact Software list scrolls. Put the tooltip beside it so the scroll area cannot clip it.
  const tooltip = document.createElement("span");
  tooltip.className = "software-tooltip";
  tooltip.setAttribute("aria-hidden", "true"); // Each control already exposes this name to assistive technology.
  tooltip.hidden = true;
  rail.after(tooltip);
  let tooltipControl: HTMLElement | undefined;

  function hideTooltip(control?: HTMLElement) {
    if (control && tooltipControl !== control) return;
    tooltip.hidden = true;
    tooltipControl = undefined;
  }

  function showTooltip(control: HTMLElement) {
    const name = control.getAttribute("aria-label");
    if (!name || control.dataset.expanded === "true") return;

    const { right, top, height } = control.getBoundingClientRect();
    tooltip.textContent = name;
    tooltip.style.left = `${right + 10}px`;
    tooltip.style.top = `${top + height / 2}px`;
    tooltip.hidden = false;
    tooltipControl = control;
  }

  const collapse = () => {
    for (const control of controls) {
      delete control.dataset.expanded;
      if (compactLayout.matches) control.setAttribute("aria-expanded", "false");
      else control.removeAttribute("aria-expanded");
    }
  };
  for (const [index, control] of controls.entries()) {
    let activationPointerType: string | undefined;
    const label = control.querySelector<HTMLSpanElement>("span:not(.rail-symbol)");
    if (label) {
      label.id = `software-rail-label-${index}`;
      control.setAttribute("aria-controls", label.id);
    }
    control.addEventListener("pointerenter", event => {
      if (event instanceof PointerEvent && event.pointerType !== "touch") showTooltip(control);
    });
    control.addEventListener("pointerleave", () => hideTooltip(control));
    control.addEventListener("focus", () => {
      if (control.matches(":focus-visible")) showTooltip(control);
    });
    control.addEventListener("blur", () => hideTooltip(control));
    // Ethan's mobile interaction: tap once to expand this item, again to open it.
    // Keyboard activation stays one action, including in a narrow browser window.
    control.addEventListener("pointerdown", event => {
      activationPointerType = event instanceof PointerEvent ? event.pointerType : undefined;
      if (activationPointerType === "touch") hideTooltip();
    });
    control.addEventListener("click", event => {
      const isTouch = activationPointerType ? activationPointerType === "touch" : touchPointer.matches;
      activationPointerType = undefined;
      if (!compactLayout.matches || !isTouch
        || !(event instanceof MouseEvent) || event.detail === 0 || control.dataset.expanded === "true") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      hideTooltip();
      collapse();
      control.dataset.expanded = "true";
      control.setAttribute("aria-expanded", "true");
    }, { capture: true });
  }
  document.addEventListener("click", event => {
    if (event.target instanceof Node && !rail.contains(event.target)) collapse();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      collapse();
      hideTooltip();
    }
  });
  rail.addEventListener("focusout", event => {
    if (!(event.relatedTarget instanceof Node) || !rail.contains(event.relatedTarget)) collapse();
  });
  rail.addEventListener("scroll", () => hideTooltip(), { passive: true });
  window.addEventListener("resize", () => hideTooltip());
  compactLayout.addEventListener("change", collapse);
  collapse();
}
