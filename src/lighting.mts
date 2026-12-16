// The room diagram and counts share the hardware inventory. Example colours never query Hue.
import { requiredElement } from "./dom.mjs";
import type { GearItem } from "./site-data.mjs";

export function setupLighting(item: GearItem) {
  if (!item.lighting) throw new Error("Missing Hue room groups");
  const {rooms, dial} = item.lighting;
  const holder = requiredElement("#hue-rooms");
  const lamps: HTMLElement[] = [];
  for (const room of rooms) {
    const row = document.createElement("div");
    const name = document.createElement("span");
    name.textContent = room.name;
    row.append(name);
    for (const lamp of room.lamps) {
      const bulb = document.createElement("span");
      bulb.className = "hue-lamp";
      bulb.title = lamp;
      bulb.setAttribute("role", "img");
      bulb.setAttribute("aria-label", lamp);
      row.append(bulb);
      lamps.push(bulb);
    }
    holder.append(row);
  }
  requiredElement("#lamp-count").textContent = `${lamps.length} lights in ${rooms.length} rooms`;
  requiredElement<HTMLAnchorElement>("#dial-guide").href = dial;
  const slider = requiredElement<HTMLInputElement>("#hue-level");
  const buttons: HTMLButtonElement[] = [];
  const levels = [18, 43, 72, 100];
  let tier = 2;
  const visits = levels.map(() => 0);
  // Four brightness tiers like the Tap dial, with ten illustrative palettes per button.
  const colours = [203, 265, 318, 25, 176, 224, 15, 281, 196, 342];
  function draw() {
    const level = Number(slider.value);
    requiredElement("#hue-output").textContent = level + "%";
    for (const [i, button] of buttons.entries()) button.setAttribute("aria-pressed", String(i === tier));
    for (const [i, bulb] of lamps.entries()) {
      const scene = visits[tier];
      const offset = [0, 170, 35, -25, -35, 0][(i + scene) % 6];
      bulb.style.setProperty("--hue", String(colours[scene] + offset + (tier - 2)*14));
      bulb.style.opacity = String(.12 + level*.0088);
    }
  }
  levels.forEach((level, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(i + 1);
    button.setAttribute("aria-label", `Button ${i+1}, ${level}% brightness`);
    button.onclick = () => {
      if (i === tier) visits[i] = (visits[i]+1) % colours.length;
      tier = i;
      slider.value = String(level);
      draw();
    };
    requiredElement("#dial").append(button);
    buttons.push(button);
  });
  slider.oninput = draw;
  draw();
}
