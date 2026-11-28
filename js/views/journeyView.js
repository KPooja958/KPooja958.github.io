// ===== Journey View =====
// Builds the timeline entries and draws the vine path between them.
import { esc } from "../utils.js";

const leafIcon = '<svg viewBox="0 0 24 24"><path d="M12 2C19 6 21 14 12 22 3 14 5 6 12 2Z"/><path d="M12 5v15" stroke="#f3f0e7" stroke-width="1" fill="none"/></svg>';

export function renderJourney(items) {
  const tl = document.getElementById("tl");
  tl.insertAdjacentHTML("beforeend", items.map(j => `<div class="ev">
    <div class="node">${leafIcon}</div>
    <div class="card2"><div class="when">${esc(j.when)}</div>
      <h3>${esc(j.title)}<span class="tagk">${esc(j.k)}</span></h3>
      <div class="org">${esc(j.org)}</div>
      ${j.pts.length ? `<ul>${j.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </div></div>`).join(""));
  return [...tl.querySelectorAll(".ev")];
}

// Draw the wavy vine down the middle (a straight line on phones). Returns its length.
export function drawVinePath() {
  const tl = document.getElementById("tl"), svg = document.getElementById("vline");
  const base = document.getElementById("vbase"), grow = document.getElementById("vgrow");
  const H = tl.offsetHeight, W = svg.clientWidth, mid = W / 2, narrow = innerWidth <= 760;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  let d = `M${mid} 0`;
  if (narrow) d += ` L${mid} ${H}`;
  else for (let y = 0; y < H; y += 160) d += ` C${mid + 22} ${y + 40} ${mid + 22} ${y + 80} ${mid} ${y + 80} S${mid - 22} ${y + 120} ${mid} ${Math.min(H, y + 160)}`;
  base.setAttribute("d", d); grow.setAttribute("d", d);
  const L = grow.getTotalLength();
  grow.style.strokeDasharray = L;
  return L;
}
