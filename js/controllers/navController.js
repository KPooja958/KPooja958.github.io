// ===== Navigation Controller =====
// The floating menu, scroll progress bar, custom cursor and magnetic buttons.
import { G, reduceMotion, hasMouse } from "../utils.js";

export function initNav() {
  activeSection();
  customCursor();
  magneticButtons();
}

// The dark pill slides under the section you're reading; the top bar shows how far down you are
function activeSection() {
  const links = [...document.querySelectorAll("nav ul a")];
  const blob = document.getElementById("blob"), pill = document.getElementById("pill"), bar = document.getElementById("bar");
  const sections = links.map(a => document.querySelector(a.getAttribute("href")));

  const highlight = link => {
    links.forEach(l => l.classList.toggle("on", l === link));
    if (!link) { blob.style.opacity = 0; return; }
    const r = link.getBoundingClientRect(), pr = pill.getBoundingClientRect();
    blob.style.left = r.left - pr.left + "px"; blob.style.width = r.width + "px"; blob.style.opacity = 1;
  };
  const onScroll = () => {
    const y = scrollY + innerHeight * .35;
    let current = null;
    sections.forEach((s, i) => { if (s && s.offsetTop <= y) current = links[i]; });
    highlight(current);
    bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  };
  addEventListener("scroll", onScroll, {passive: true});
  addEventListener("resize", onScroll);
  onScroll();
}

// A ring that follows the mouse smoothly, and grows over things you can click
function customCursor() {
  if (!hasMouse || reduceMotion) return;
  const ring = document.getElementById("cur"), dot = document.getElementById("dot");
  let mx = -100, my = -100, cx = -100, cy = -100;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
  const loop = () => {
    cx += (mx - cx) * .18; cy += (my - cy) * .18;
    ring.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener("mouseover", e => ring.classList.toggle("big", !!e.target.closest("a,button,.wbimg")));
}

// Buttons with class "mag" lean towards the mouse
function magneticButtons() {
  if (!G || !hasMouse || reduceMotion) return;
  document.querySelectorAll(".mag").forEach(b => {
    b.addEventListener("mousemove", e => {
      const r = b.getBoundingClientRect();
      gsap.to(b, {x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .4, ease: "power3.out"});
    });
    b.addEventListener("mouseleave", () => gsap.to(b, {x: 0, y: 0, duration: .7, ease: "elastic.out(1,.4)"}));
  });
}
