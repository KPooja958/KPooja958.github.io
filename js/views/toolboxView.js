// ===== Toolbox View =====
// Draws the toolbox, the skill icons that pop out, the filter chips and the methods row.
import { esc } from "../utils.js";

// Simple line drawings for skills that have no logo (stroke uses the text colour)
const ICONS = {
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/>',
  vector: '<path d="M5 19C9 7 15 7 19 5"/><rect x="2.5" y="16.5" width="5" height="5"/><rect x="16.5" y="2.5" width="5" height="5"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 3 0 4-1 3-2 3-5c0-4-4-7-9-7z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
  tag: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  brush: '<path d="M14 4l6 6-8 8H6v-6z"/><path d="M4 20c2 0 2-2 2-2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  puzzle: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  branch: '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="9" r="2.5"/><path d="M6 7.5v9M18 11.5c0 4-6 3-11 6"/>',
  send: '<path d="M21 3L3 11l7 3 3 7z"/><path d="M10 14l11-11"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'
};

// Real logos come from the Devicon library (devicon.dev, MIT licence), loaded from the jsDelivr CDN
const LOGO_URL = "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/";

const icon = s => s.logo
  ? `<img src="${LOGO_URL}${esc(s.logo)}" alt="" width="34" height="34" loading="lazy">`
  : s.abbr
  ? `<i>${esc(s.abbr)}</i>`
  : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[s.icon] || ICONS.tag}</svg>`;

// The wooden toolbox (drawn once)
export function renderToolboxBox() {
  document.getElementById("tbox").innerHTML = `<svg viewBox="0 0 300 230" aria-hidden="true">
    <defs>
      <linearGradient id="tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5814d"/><stop offset="1" stop-color="#7a4f2a"/></linearGradient>
      <linearGradient id="tl2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79461"/><stop offset="1" stop-color="#93623a"/></linearGradient>
      <radialGradient id="tg"><stop offset="0" stop-color="#fff6d6" stop-opacity=".9"/><stop offset="1" stop-color="#f3dc9b" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse class="shine" cx="150" cy="80" rx="150" ry="90" fill="url(#tg)"/>
    <ellipse cx="150" cy="222" rx="128" ry="9" fill="#000" opacity=".3"/>
    <rect x="34" y="86" width="232" height="16" fill="#3a2414"/>
    <rect x="30" y="92" width="240" height="126" rx="10" fill="url(#tw)"/>
    <g stroke="#5a371b" stroke-opacity=".35" stroke-width="2"><path d="M30 134H270M30 176H270"/></g>
    <rect x="30" y="92" width="240" height="8" fill="#a3b18a"/>
    <rect x="118" y="120" width="64" height="30" rx="6" fill="#a3b18a"/><rect x="126" y="128" width="48" height="6" rx="3" fill="#3a5a40"/>
    <circle cx="46" cy="204" r="4" fill="#d5dcc6"/><circle cx="254" cy="204" r="4" fill="#d5dcc6"/>
    <g class="lid">
      <path d="M100 46 Q150 12 200 46" fill="none" stroke="#3a5a40" stroke-width="10" stroke-linecap="round"/>
      <rect x="26" y="50" width="248" height="42" rx="10" fill="url(#tl2)"/>
      <rect x="26" y="84" width="248" height="8" fill="#a3b18a"/>
      <path d="M40 62h220" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`;
}

// Every skill as a little tile (they start hidden inside the box)
export function renderSkillTiles(skills) {
  const out = document.getElementById("toolsOut");
  out.innerHTML = skills.map((s, i) => `<button class="sk" type="button" data-i="${i}" data-g="${esc(s.group)}" aria-label="${esc(s.name)}">
    <span class="ico">${icon(s)}</span><span>${esc(s.name)}</span></button>`).join("");
  return [...out.querySelectorAll(".sk")];
}

// Filter chips: All + each group, with counts
export function renderFilters(groups, countFn) {
  const el = document.getElementById("tfilters");
  const all = [{id: "all", name: "All"}, ...groups];
  el.innerHTML = all.map((g, i) => `<button class="chip ${i ? "" : "on"}" type="button" role="tab" aria-selected="${!i}" data-f="${g.id}">${esc(g.name)}<b>${countFn(g.id)}</b></button>`).join("");
  return el;
}

// The text under the box (default hint, or details of one skill)
export function renderInfo(title, text) {
  document.getElementById("tinfo").innerHTML = `<b>${esc(title)}</b><span>${esc(text)}</span>`;
}

export function renderMethods(methods) {
  document.getElementById("methods").innerHTML = `<b>Ways I work:</b>` + methods.map(m => `<span>${esc(m)}</span>`).join("");
}