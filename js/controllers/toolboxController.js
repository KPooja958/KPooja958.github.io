// ===== Toolbox Controller =====
// Click the box: the lid flips open and the skills fly out around it.
// Hover or tap a skill to see where you've used it. Filter chips highlight one group.
import { getAllSkills, getSkillGroups, getGroupName, countSkills, getMethods } from "../models/toolboxModel.js";
import { renderToolboxBox, renderSkillTiles, renderFilters, renderInfo, renderMethods } from "../views/toolboxView.js";
import { G, reduceMotion } from "../utils.js";

const HINT = ["Click the toolbox", "to see what's inside"];
const OPEN_HINT = ["Hover over a tool", "to see where I've used it"];

export function initToolbox() {
  const skills = getAllSkills();
  renderToolboxBox();
  const tiles = renderSkillTiles(skills);
  const filters = renderFilters(getSkillGroups(), countSkills);
  renderMethods(getMethods());

  const stage = document.getElementById("tstage"), box = document.getElementById("tbox");
  const wide = () => innerWidth > 760;
  let open = false, filter = "all";

  // Where each tile lands: two full rings (ovals) around the box, the inner ring offset by half a step
  const spots = () => {
    const W = stage.clientWidth, H = stage.clientHeight;
    const inner = 8, outer = tiles.length - inner;
    return tiles.map((_, i) => {
      const ring = i < inner ? 0 : 1, k = ring ? i - inner : i, n = ring ? outer : inner;
      const rx = ring ? W * .45 : W * .27, ry = ring ? H * .45 : H * .34;
      const angle = -Math.PI / 2 + (k + (ring ? 0 : .5)) / n * Math.PI * 2;
      return {x: Math.cos(angle) * rx, y: Math.sin(angle) * ry};
    });
  };

  function toggle() {
    open = !open;
    stage.classList.toggle("open", open);
    box.setAttribute("aria-expanded", open);
    box.setAttribute("aria-label", open ? "Close the toolbox" : "Open the toolbox");
    renderInfo(...(open ? OPEN_HINT : HINT));
    if (!G || reduceMotion || !wide()) {
      tiles.forEach(t => { t.style.opacity = open ? 1 : 0; if (G) gsap.set(t, {clearProps: "transform"}); });
      return;
    }
    const pos = spots();
    if (open) {
      tiles.forEach((t, i) => gsap.fromTo(t,
        {x: 0, y: 40, scale: .2, rotation: gsap.utils.random(-90, 90), opacity: 0},
        {x: pos[i].x, y: pos[i].y, scale: 1, rotation: 0, opacity: 1, duration: .9, delay: i * .035, ease: "back.out(1.5)"}));
      // a gentle float so the tools feel alive
      tiles.forEach((t, i) => gsap.to(t.querySelector(".ico"), {y: -5, duration: 1.6 + (i % 5) * .2, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1 + i * .05}));
    } else {
      tiles.forEach((t, i) => {
        gsap.killTweensOf(t.querySelector(".ico")); gsap.set(t.querySelector(".ico"), {y: 0});
        gsap.to(t, {x: 0, y: 40, scale: .2, rotation: gsap.utils.random(-60, 60), opacity: 0, duration: .5, delay: (tiles.length - i) * .015, ease: "back.in(1.4)"});
      });
    }
  }
  box.addEventListener("click", toggle);

  // Hover / focus / tap a tool: show its details under the box
  const showSkill = t => {
    const s = skills[+t.dataset.i];
    tiles.forEach(x => x.classList.toggle("on", x === t));
    renderInfo(s.name + " · " + getGroupName(s.group), s.used);
  };
  const clear = () => { tiles.forEach(x => x.classList.remove("on")); if (open) renderInfo(...OPEN_HINT); };
  tiles.forEach(t => {
    t.addEventListener("mouseenter", () => showSkill(t));
    t.addEventListener("focus", () => showSkill(t));
    t.addEventListener("click", () => showSkill(t));
    t.addEventListener("mouseleave", clear);
    t.addEventListener("blur", clear);
  });

  // Filter chips: open the box if needed, then highlight one group
  filters.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    filter = b.dataset.f;
    filters.querySelectorAll(".chip").forEach(c => { c.classList.toggle("on", c === b); c.setAttribute("aria-selected", c === b); });
    if (!open) toggle();
    tiles.forEach(t => t.classList.toggle("dim", filter !== "all" && t.dataset.g !== filter));
  });

  // Keep the tools in place if the window is resized while open
  addEventListener("resize", () => {
    if (!open || !G) return;
    if (!wide()) { tiles.forEach(t => gsap.set(t, {clearProps: "transform"})); return; }
    const pos = spots(); tiles.forEach((t, i) => gsap.set(t, {x: pos[i].x, y: pos[i].y}));
  });
}
