// ===== Project View =====
// Builds the HTML for the polaroids on the desk and the project side panel.
import { esc, placeholder } from "../utils.js";

// One polaroid on the desk
function polaroid(p, id) {
  return `<button class="pol" type="button" data-i="${id}" aria-label="${esc(p.title)}: open project">
    <span class="tape"></span><div class="shot">${placeholder(p.img, "Image for " + p.title)}</div>
    <span class="cap">${esc(p.cap || p.short)}<small>${esc(p.tools[0])} · ${esc(p.when)}</small></span>
    <span class="pin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
  </button>`;
}

// Put all the polaroids on the desk
export function renderDesk(projects) {
  document.getElementById("desk").insertAdjacentHTML("beforeend", projects.map(polaroid).join(""));
  return [...document.querySelectorAll("#desk .pol")];
}

// Fill the side panel with one project's details
export function renderDrawer(p, position, total, prev, next, prevId, nextId) {
  document.getElementById("dcount").textContent = `design project ${position} of ${total}`;
  const body = document.getElementById("dbody");
  body.innerHTML = `<span class="kind ${p.kind}">Design</span>
    <h3 id="dtitle">${esc(p.title)}</h3><div class="meta">${esc(p.meta)}</div>
    ${(p.gallery && p.gallery.length)
      ? `<div class="gal">${p.gallery.map((g, n) => `<a href="${esc(g)}" target="_blank" rel="noopener" class="gi"><img src="${esc(g)}" alt="${esc(p.title)} image ${n + 1}" loading="lazy"></a>`).join("")}</div>`
      : `<div class="shot">${placeholder(p.img, "Image for " + p.title)}</div>`}
    <p class="hook">${esc(p.hook)}</p>
    <h4>What I did</h4><ul>${p.pts.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    <h4>Tools</h4><div class="tools">${p.tools.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="dnav"><button class="btn line" type="button" data-go="${prevId}">← ${esc(prev.short)}</button><button class="btn" type="button" data-go="${nextId}">${esc(next.short)} →</button></div>`;
  body.scrollTop = 0;
  return body;
}
