// ===== Toolbox View =====
// Builds the six toolbox cards.
import { esc } from "../utils.js";

export function renderToolbox(groups) {
  const boxes = document.getElementById("boxes");
  boxes.innerHTML = groups.map(b => `<div class="box"><span class="gl"></span>
    <svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${b.ic}</svg>
    <h3>${esc(b.t)}</h3><p>${esc(b.d)}</p>
    <div class="pills">${b.r.map(r => `<span>${esc(r)}</span>`).join("")}</div></div>`).join("");
  return [...boxes.querySelectorAll(".box")];
}
