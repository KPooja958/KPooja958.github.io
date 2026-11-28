// ===== Project Controller =====
// The design desk (drag, throw, tidy, scatter) and the project side panel.
import { getAllProjects, getProjectById, countProjects, getNextId, getPrevId } from "../models/projectModel.js";
import { renderDesk, renderDrawer } from "../views/projectView.js";
import { G, reduceMotion } from "../utils.js";

const drawer = document.getElementById("drawer"), dim = document.getElementById("dim");
let currentId = 0, lastFocus = null;

export function initProjects() {
  const desk = document.getElementById("desk");
  const pols = renderDesk(getAllProjects());
  setUpDesk(desk, pols);
  setUpDrawer();
}

/* ---------- desk ---------- */
const deskOn = () => innerWidth > 760 && G; // on phones the polaroids sit in a simple grid
const SPOTS = [[.05, .12, -7], [.29, .34, 5], [.53, .08, -3], [.74, .3, 8]];

function setUpDesk(desk, pols) {
  // Place the polaroids: "start" (messy), "tidy" (in a row) or "scatter" (random)
  const layout = (mode, animate) => {
    if (!deskOn()) { pols.forEach(p => G && gsap.set(p, {clearProps: "transform"})); return; }
    const W = desk.clientWidth, H = desk.clientHeight, pw = pols[0].offsetWidth, ph = pols[0].offsetHeight;
    pols.forEach((p, i) => {
      let x, y, r;
      if (mode === "tidy") {
        const n = pols.length, gap = (W - pw * n) / (n + 1);
        x = gap >= 16 ? gap + i * (pw + gap) : 16 + i * ((W - 32 - pw) / (n - 1)); y = (H - ph) / 2; r = i % 2 ? 1.5 : -1.5;
      } else if (mode === "scatter") {
        x = Math.random() * (W - pw); y = Math.random() * (H - ph); r = (Math.random() - .5) * 26;
      } else {
        const s = SPOTS[i % SPOTS.length];
        x = Math.min(s[0] * W, W - pw - 10); y = Math.min(s[1] * H, H - ph - 10); r = s[2];
      }
      if (animate && !reduceMotion) gsap.to(p, {x, y, rotation: r, duration: .9, ease: "back.out(1.2)", delay: i * .05});
      else gsap.set(p, {x, y, rotation: r});
    });
  };

  // Pick up, drag and throw each polaroid; a click without dragging opens it
  let zTop = 10;
  pols.forEach(p => {
    let drag = null, history = [];
    p.addEventListener("pointerdown", e => {
      if (!deskOn()) return;
      gsap.killTweensOf(p);
      drag = {x: e.clientX, y: e.clientY, px: gsap.getProperty(p, "x"), py: gsap.getProperty(p, "y"), moved: false};
      history = [{x: e.clientX, y: e.clientY, t: performance.now()}];
      p.setPointerCapture(e.pointerId); p.style.zIndex = ++zTop; p.classList.add("lift");
      gsap.to(p, {scale: 1.05, rotation: gsap.getProperty(p, "rotation") * .4, duration: .25, ease: "power2.out"});
    });
    p.addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 5) drag.moved = true;
      gsap.set(p, {x: drag.px + dx, y: drag.py + dy});
      history.push({x: e.clientX, y: e.clientY, t: performance.now()});
      if (history.length > 6) history.shift();
    });
    const drop = () => {
      if (!drag) return;
      const moved = drag.moved; drag = null; p.classList.remove("lift");
      if (!moved) { gsap.to(p, {scale: 1, duration: .3}); openDrawer(+p.dataset.i); return; }
      // throw: keep moving in the direction and speed of the last mouse movement
      const a = history[0], b = history[history.length - 1], dt = Math.max(16, b.t - a.t);
      const vx = (b.x - a.x) / dt, vy = (b.y - a.y) / dt;
      const maxX = desk.clientWidth - p.offsetWidth, maxY = desk.clientHeight - p.offsetHeight;
      gsap.to(p, {
        x: Math.max(0, Math.min(maxX, gsap.getProperty(p, "x") + vx * 220)),
        y: Math.max(0, Math.min(maxY, gsap.getProperty(p, "y") + vy * 220)),
        scale: 1, rotation: gsap.utils.clamp(-14, 14, gsap.getProperty(p, "rotation") + vx * 12), duration: .9, ease: "power3.out"
      });
    };
    p.addEventListener("pointerup", drop);
    p.addEventListener("pointercancel", drop);
    p.addEventListener("click", () => { if (!deskOn()) openDrawer(+p.dataset.i); });
    p.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDrawer(+p.dataset.i); } });
  });

  document.getElementById("tidy").addEventListener("click", () => layout("tidy", true));
  document.getElementById("scatter").addEventListener("click", () => layout("scatter", true));
  layout("start", false);
  addEventListener("resize", () => layout("start", false));
  if (document.fonts) document.fonts.ready.then(() => layout("start", false));
}

/* ---------- side panel ---------- */
function showProject(id) {
  currentId = id;
  const prevId = getPrevId(id), nextId = getNextId(id);
  const body = renderDrawer(getProjectById(id), id + 1, countProjects(), getProjectById(prevId), getProjectById(nextId), prevId, nextId);
  if (G && !reduceMotion) gsap.from(body.children, {y: 18, opacity: 0, duration: .45, stagger: .04, ease: "power2.out"});
}

function openDrawer(id) {
  lastFocus = document.activeElement;
  showProject(id);
  drawer.classList.add("on"); dim.classList.add("on");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("dclose").focus();
}

function closeDrawer() {
  drawer.classList.remove("on"); dim.classList.remove("on");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

function setUpDrawer() {
  document.getElementById("dbody").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) showProject(+b.dataset.go); });
  document.getElementById("dclose").addEventListener("click", closeDrawer);
  dim.addEventListener("click", closeDrawer);
  addEventListener("keydown", e => {
    if (!drawer.classList.contains("on")) return;
    if (e.key === "Escape") closeDrawer();
    if (e.key === "ArrowRight") showProject(getNextId(currentId));
    if (e.key === "ArrowLeft") showProject(getPrevId(currentId));
  });
}
