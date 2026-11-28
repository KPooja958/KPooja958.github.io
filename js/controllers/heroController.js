// ===== Hero Controller =====
// Rotating role words, the entrance animation, portrait tilt, and falling leaves.
import { getProfile } from "../models/profileModel.js";
import { renderPortrait, renderMarquee, renderVineLeaves } from "../views/heroView.js";
import { G, reduceMotion, hasMouse } from "../utils.js";

export function initHero() {
  const profile = getProfile();
  renderPortrait(profile.portrait);
  renderMarquee(profile.skills);
  const stemLength = renderVineLeaves();
  const stem = document.getElementById("stem"), vine = document.getElementById("vine");
  stem.style.strokeDasharray = stemLength;
  stem.style.strokeDashoffset = reduceMotion ? 0 : stemLength;

  rotateRoles(profile.roles);
  playEntrance(stem);
  tiltPortrait(vine);
  fallingLeaves();
}

// "A ___ in the making." swaps word every 2.6 seconds
function rotateRoles(roles) {
  const el = document.getElementById("rot");
  let i = 0;
  if (reduceMotion) return;
  setInterval(() => {
    i = (i + 1) % roles.length;
    if (!G) { el.textContent = roles[i]; return; }
    gsap.to(el, {yPercent: -60, opacity: 0, duration: .25, ease: "power2.in", onComplete: () => {
      el.textContent = roles[i];
      gsap.fromTo(el, {yPercent: 60, opacity: 0}, {yPercent: 0, opacity: 1, duration: .35, ease: "back.out(2)"});
    }});
  }, 2600);
}

// Words rise in, the arch opens, the vine grows and the leaves pop out
function playEntrance(stem) {
  if (!G || reduceMotion) { stem.style.strokeDashoffset = 0; return; }
  gsap.timeline({defaults: {ease: "power3.out"}})
    .from(".status", {y: 20, opacity: 0, duration: .6})
    .from(".hero h1 .w", {yPercent: 110, opacity: 0, duration: .9, stagger: .12}, "-=.3")
    .from(".role, .lead, .cta", {y: 24, opacity: 0, duration: .7, stagger: .1}, "-=.5")
    .from("#arch", {clipPath: "inset(100% 0 0 0 round 999px 999px 28px 28px)", duration: 1.2, ease: "power4.inOut"}, .2)
    .to(stem, {strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut"}, .8)
    .from("#vine .lf", {scale: 0, duration: .6, ease: "back.out(3)", stagger: .1}, 1.1)
    .from(".note", {scale: 0, rotation: -30, duration: .6, ease: "back.out(2.5)"}, 2.2);
}

// The portrait tilts in 3D towards the mouse
function tiltPortrait(vine) {
  if (!G || !hasMouse || reduceMotion) return;
  const frame = document.getElementById("frame"), arch = document.getElementById("arch");
  frame.addEventListener("mousemove", e => {
    const r = frame.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    gsap.to(arch, {rotationY: x * 12, rotationX: -y * 10, transformPerspective: 900, duration: .6, ease: "power2.out"});
    gsap.to(vine, {x: x * -14, y: y * -10, duration: .8, ease: "power2.out"});
  });
  frame.addEventListener("mouseleave", () => {
    gsap.to(arch, {rotationY: 0, rotationX: 0, duration: .9, ease: "elastic.out(1,.5)"});
    gsap.to(vine, {x: 0, y: 0, duration: .9});
  });
}

// Leaves drift from the mouse, and a click throws a handful
function fallingLeaves() {
  if (reduceMotion) return;
  const hero = document.getElementById("top"), cv = document.getElementById("leafcv"), c = cv.getContext("2d");
  const COLOURS = ["#588157", "#3a5a40", "#d5dcc6", "#f2c7b5", "#f3f0e7"];
  const dpr = devicePixelRatio;
  let W, H, leaves = [], last = 0, running = false;

  const size = () => { const r = hero.getBoundingClientRect(); W = cv.width = r.width * dpr; H = cv.height = r.height * dpr; };
  size(); addEventListener("resize", size);

  const add = (x, y, n) => {
    for (let i = 0; i < n; i++) leaves.push({x, y, vx: (Math.random() - .5) * 1.6, vy: -Math.random() * 1.4 - .2,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * .14, s: (6 + Math.random() * 8) * dpr, life: 1,
      col: COLOURS[Math.floor(Math.random() * COLOURS.length)]});
  };
  const draw = () => {
    c.clearRect(0, 0, W, H);
    leaves = leaves.filter(l => l.life > 0);
    for (const l of leaves) {
      l.vy += .035; l.vx *= .99; l.x += l.vx * dpr; l.y += l.vy * dpr; l.r += l.vr; l.life -= .009;
      c.save(); c.translate(l.x, l.y); c.rotate(l.r); c.globalAlpha = Math.max(0, l.life);
      c.beginPath(); c.moveTo(0, -l.s);
      c.bezierCurveTo(l.s * .9, -l.s * .4, l.s * .7, l.s * .6, 0, l.s);
      c.bezierCurveTo(-l.s * .7, l.s * .6, -l.s * .9, -l.s * .4, 0, -l.s);
      c.fillStyle = l.col; c.fill(); c.restore();
    }
    if (leaves.length) requestAnimationFrame(draw); else running = false;
  };
  const start = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
  const point = e => { const r = hero.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };

  hero.addEventListener("pointermove", e => {
    const now = performance.now(); if (now - last < 45) return; last = now;
    add(...point(e), 1); start();
  });
  hero.addEventListener("click", e => { if (e.target.closest("a,button")) return; add(...point(e), 14); start(); });
}
