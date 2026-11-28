// ===== About View =====
// Builds the "Things I love" flip cards: a photo on the front, words on the back.
import { esc } from "../utils.js";

export function renderLoves(loves) {
  const box = document.getElementById("flips");
  box.innerHTML = loves.map(l => `<button class="flip" type="button" aria-label="${esc(l.label)}: flip card">
    <div class="fi">
      <div class="ff"><img src="${esc(l.img)}" alt="${esc(l.label)}" loading="lazy"><span>${esc(l.label)}</span></div>
      <div class="fb">${esc(l.title)}<small>${esc(l.note)}</small></div>
    </div></button>`).join("");
  return [...box.querySelectorAll(".flip")];
}
