// ===== Project View =====
// Writes one project onto the whiteboard, draws the marker doodles, and builds the dots.
import { esc } from "../utils.js";

// Put a project on the board: the artwork, its number and its handwritten title
export function renderBoard(p, id) {
  const box = document.getElementById("wbc");
  box.innerHTML = `<a class="wbimg" href="${esc(p.img)}" target="_blank" rel="noopener" aria-label="Open ${esc(p.sub)} full size">
      <img src="${esc(p.img)}" alt="${esc(p.title)}: ${esc(p.sub)}"></a>
    <div class="wbtext"><div class="wbn">${String(id + 1).padStart(2, "0")}</div>
      <div class="wbt1">${esc(p.title)}</div><div class="wbt2">${esc(p.sub)}</div>
      ${p.proto ? `<button class="tryit" type="button" data-proto="${esc(p.proto)}">Try it live <span aria-hidden="true">▶</span></button>` : ""}</div>`;
  const img = box.querySelector("img");
  // wait for the image so the doodles can be drawn around it at the right size
  return img.complete ? Promise.resolve() : new Promise(r => { img.onload = img.onerror = r; });
}

// A slightly wobbly hand drawn line through a list of points
function wobbly(points, wobble) {
  let s = 3;
  const rnd = () => ((s = s * 16807 % 2147483647) / 2147483647 - .5) * wobble;
  return "M" + points.map(([x, y]) => `${(x + rnd()).toFixed(1)},${(y + rnd()).toFixed(1)}`).join(" L");
}

// Marker doodles: a box around the artwork, a circle round the number, an underline and an arrow
export function renderDoodles() {
  const board = document.getElementById("board"), svg = document.getElementById("doodle");
  const b = board.getBoundingClientRect();
  const rel = el => { const r = el.getBoundingClientRect(); return {x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height}; };
  const img = rel(board.querySelector(".wbimg img")), num = rel(board.querySelector(".wbn")), t2 = rel(board.querySelector(".wbt2"));
  const pad = 12;
  const boxPath = wobbly([[img.x - pad, img.y - pad], [img.x + img.w + pad, img.y - pad + 3], [img.x + img.w + pad - 2, img.y + img.h + pad], [img.x - pad + 3, img.y + img.h + pad - 2], [img.x - pad, img.y - pad + 6]], 3);
  const cx = num.x + num.w / 2, cy = num.y + num.h / 2, r = num.w / 2;
  let circle = "M" + (cx + r) + "," + cy;
  for (let a = 0; a <= 6.6; a += .35) circle += ` L${(cx + Math.cos(a) * (r + (a > 6.28 ? 3 : 0))).toFixed(1)},${(cy + Math.sin(a) * r * .9).toFixed(1)}`;
  const uy = t2.y + t2.h + 6;
  const underline = `M${t2.x},${uy} Q${t2.x + t2.w * .5},${uy + 8} ${t2.x + Math.min(t2.w, 320)},${uy - 2}`;
  // no arrow on boards with a "Try it live" button, so it doesn't cross the button
  const side = window.innerWidth > 760 && !board.querySelector(".tryit");
  const ax = side ? t2.x - 16 : t2.x + t2.w / 2, ay = side ? t2.y + t2.h + 34 : t2.y - 6;
  const tx = side ? img.x + img.w + pad + 8 : img.x + img.w / 2, ty = side ? img.y + img.h * .7 : img.y + img.h + pad + 8;
  const noArrow = !!board.querySelector(".tryit");
  const arrow = noArrow ? "M0,0" : `M${ax},${ay} Q${(ax + tx) / 2},${Math.max(ay, ty) + 40} ${tx},${ty}`;
  const ang = Math.atan2(ty - (Math.max(ay, ty) + 40), tx - (ax + tx) / 2);
  const head = noArrow ? "M0,0" : `M${tx - 14 * Math.cos(ang - .5)},${ty - 14 * Math.sin(ang - .5)} L${tx},${ty} L${tx - 14 * Math.cos(ang + .5)},${ty - 14 * Math.sin(ang + .5)}`;
  svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
  svg.innerHTML = `<path class="d-box" d="${boxPath}" stroke="#3a5a40" stroke-width="3.5"/>
    <path class="d-circle" d="${circle}" stroke="#588157" stroke-width="3"/>
    <path class="d-line" d="${underline}" stroke="#e07a5f" stroke-width="4"/>
    <path class="d-arrow" d="${arrow}" stroke="#1f3326" stroke-width="2.5"/>
    <path class="d-head" d="${head}" stroke="#1f3326" stroke-width="2.5"/>`;
  return [...svg.querySelectorAll("path")];
}

// One dot per project under the board
export function renderDots(total) {
  const el = document.getElementById("wbDots");
  el.innerHTML = Array.from({length: total}, (_, i) => `<button type="button" role="tab" data-go="${i}" aria-label="Project ${i + 1}"></button>`).join("");
  return [...el.querySelectorAll("button")];
}

// The pop up window that shows a live Figma prototype (built once, then reused)
export function renderProtoModal() {
  const m = document.createElement("div");
  m.className = "protomodal"; m.id = "protoModal"; m.hidden = true;
  m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", "Live prototype");
  m.innerHTML = `<div class="protobox">
      <button class="protoclose" type="button" aria-label="Close prototype">✕</button>
      <iframe title="Figma prototype" allowfullscreen></iframe>
      <p class="protohint">Click through the screens just like the real app. Takes a few seconds to load.</p>
    </div>`;
  document.body.appendChild(m);
  return m;
}