// ===== Project Controller =====
// The whiteboard: Next / Previous send an eraser across the board, then the next project is drawn on.
import { getProjectById, countProjects, getNextId, getPrevId } from "../models/projectModel.js";
import { renderBoard, renderDoodles, renderDots, renderProtoModal } from "../views/projectView.js";
import { G, reduceMotion } from "../utils.js";

let current = 0, busy = false, drawTl = null, queued = null;

export function initProjects() {
  const board = document.getElementById("board"), wbc = document.getElementById("wbc"), doodle = document.getElementById("doodle");
  const eraser = document.getElementById("eraser");
  const dots = renderDots(countProjects());
  const animate = !!G && !reduceMotion;

  const markDots = () => dots.forEach((d, i) => { d.classList.toggle("on", i === current); d.setAttribute("aria-selected", i === current); });

  // Draw a project: marker box, number circle, handwriting, underline and arrow appear one after another
  async function draw(id) {
    current = id; markDots();
    await renderBoard(getProjectById(id), id);
    const paths = renderDoodles();
    if (!animate) return;
    gsap.set([wbc, doodle], {clipPath: "inset(0% 0% 0% 0%)"});
    paths.forEach(p => { const L = p.getTotalLength(); gsap.set(p, {strokeDasharray: L, strokeDashoffset: L}); });
    const [box, circle, line, arrow, head] = paths;
    drawTl = gsap.timeline({onComplete: () => { drawTl = null; }});
    return drawTl
      .to(box, {strokeDashoffset: 0, duration: .6, ease: "power1.inOut"})
      .fromTo(".wbimg img", {clipPath: "inset(0 100% 100% 0)"}, {clipPath: "inset(0 0% 0% 0)", duration: .7, ease: "power2.inOut"}, .2)
      .to(circle, {strokeDashoffset: 0, duration: .4, ease: "power1.inOut"}, .5)
      .fromTo(".wbn", {opacity: 0}, {opacity: 1, duration: .2}, .6)
      .fromTo(".wbt1", {clipPath: "inset(0 100% 0 0)"}, {clipPath: "inset(0 0% 0 0)", duration: .55, ease: "none"}, .7)
      .fromTo(".wbt2", {clipPath: "inset(0 100% 0 0)"}, {clipPath: "inset(0 0% 0 0)", duration: .6, ease: "none"}, 1.15)
      .to(line, {strokeDashoffset: 0, duration: .35, ease: "power1.out"}, 1.65)
      .to(arrow, {strokeDashoffset: 0, duration: .45, ease: "power1.inOut"}, 1.8)
      .to(head, {strokeDashoffset: 0, duration: .2}, 2.2)
      .fromTo(".tryit", {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: .4, ease: "back.out(2)", immediateRender: false}, 1.8);
  }

  // Erase the board: the eraser scrubs back and forth from top to bottom, wiping as it goes
  function erase() {
    if (!animate) return Promise.resolve();
    const W = board.clientWidth, H = board.clientHeight, ew = eraser.offsetWidth, eh = eraser.offsetHeight;
    const rows = 4, frames = [];
    for (let r = 0; r < rows; r++) {
      const y = (H - eh) * (r / (rows - 1));
      frames.push({x: r % 2 ? W - ew * .6 : -ew * .4, y, rotation: r % 2 ? 8 : -8, duration: .001});
      frames.push({x: r % 2 ? -ew * .4 : W - ew * .6, y: y + eh * .3, rotation: r % 2 ? -6 : 6, duration: .28, ease: "sine.inOut"});
    }
    return new Promise(done => {
      gsap.timeline({onComplete: done})
        .set(eraser, {opacity: 1, x: -ew, y: 0})
        .to(eraser, {keyframes: frames})
        .to([wbc, doodle], {clipPath: "inset(100% 0% 0% 0%)", duration: rows * .28, ease: "none"}, .05)
        .to("#smudge", {opacity: .9, duration: .3}, .2)
        .to(eraser, {x: W + 40, y: H * .8, rotation: 20, opacity: 0, duration: .35, ease: "power2.in"})
        .to("#smudge", {opacity: .5, duration: .8}, "-=.2");
    });
  }

  // Move to another project. Clicking while the board is still being drawn finishes the drawing
  // straight away, then moves on (so no click is ever lost).
  async function go(pick) {
    if (busy) {
      queued = pick;
      if (drawTl) drawTl.progress(1);
      return;
    }
    const id = pick();
    if (id === current) return;
    busy = true;
    await erase();
    await draw(id);
    busy = false;
    if (queued) { const next = queued; queued = null; go(next); }
  }

  document.getElementById("wbNext").addEventListener("click", () => go(() => getNextId(current)));
  document.getElementById("wbPrev").addEventListener("click", () => go(() => getPrevId(current)));
  dots.forEach(d => d.addEventListener("click", () => go(() => +d.dataset.go)));

  // "Try it live": open the Figma prototype in a pop up window on top of the page
  const modal = renderProtoModal(), frame = modal.querySelector("iframe");
  const openProto = url => {
    frame.src = "https://www.figma.com/embed?embed_host=share&url=" + encodeURIComponent(url);
    modal.hidden = false; document.body.style.overflow = "hidden";
    modal.querySelector(".protoclose").focus();
  };
  const closeProto = () => {
    modal.hidden = true; frame.src = "about:blank"; document.body.style.overflow = "";
    const btn = document.querySelector(".tryit"); if (btn) btn.focus();
  };
  wbc.addEventListener("click", e => { const b = e.target.closest(".tryit"); if (b) openProto(b.dataset.proto); });
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".protoclose")) closeProto(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeProto(); });

  // Arrow keys when the board is on screen, and swiping on phones
  addEventListener("keydown", e => {
    if (!modal.hidden) return;
    const r = board.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    if (e.key === "ArrowRight") go(() => getNextId(current));
    if (e.key === "ArrowLeft") go(() => getPrevId(current));
  });
  let sx = null;
  board.addEventListener("pointerdown", e => { sx = e.target.closest(".tryit") ? null : e.clientX; });
  board.addEventListener("pointerup", e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? () => getNextId(current) : () => getPrevId(current));
  });

  // Draw the first project when the board scrolls into view (or straight away without animation)
  if (animate && window.ScrollTrigger) {
    renderBoard(getProjectById(0), 0).then(() => { renderDoodles(); gsap.set([wbc, doodle], {opacity: 0}); });
    markDots();
    ScrollTrigger.create({trigger: board, start: "top 70%", once: true, onEnter: () => { gsap.set([wbc, doodle], {opacity: 1}); busy = true; draw(0).then(() => { busy = false; if (queued) { const q = queued; queued = null; go(q); } }); }});
  } else draw(0);

  // Redraw the doodles if the window changes size
  let t;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (!busy) renderDoodles(); }, 150); });
}