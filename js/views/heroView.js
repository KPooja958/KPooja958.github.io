// ===== Hero View =====
// Builds the HTML for the portrait, the skills strip and the vine leaves.
import { esc } from "../utils.js";

// Show the portrait photo inside the arch (if there is one)
export function renderPortrait(src) {
  if (!src) return;
  const box = document.getElementById("portrait");
  box.classList.add("has");
  box.innerHTML = `<img src="${esc(src)}" alt="Portrait of Pooja">`;
}

// The scrolling skills strip (the list is doubled so it loops seamlessly)
export function renderMarquee(skills) {
  document.getElementById("track").innerHTML = [...skills, ...skills].map(s => `<span>${esc(s)}</span>`).join("");
}

// Place leaves and flowers along the vine around the portrait
export function renderVineLeaves() {
  const vine = document.getElementById("vine"), stem = document.getElementById("stem");
  const L = stem.getTotalLength(), n = 14;
  let html = "";
  for (let i = 1; i <= n; i++) {
    const d = L * i / (n + 1), p = stem.getPointAtLength(d), q = stem.getPointAtLength(Math.min(L, d + 2));
    const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + (i % 2 ? -55 : 55);
    const s = .8 + (i % 3) * .25;
    html += i % 5 === 0
      ? `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><g class="lf fl"><circle r="${7 * s}" cx="0" cy="0"/><circle r="${3 * s}" fill="#e07a5f"/></g></g>`
      : `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path class="lf ${i % 2 ? "" : "l2"}" d="M0 0 C${10 * s} ${-10 * s} ${28 * s} ${-8 * s} ${34 * s} 0 C${28 * s} ${8 * s} ${10 * s} ${10 * s} 0 0Z"/></g>`;
  }
  vine.insertAdjacentHTML("beforeend", html);
  return L; // length of the stem, used by the controller to "grow" it
}
