// ===== Zipline Controller =====
// The first screen: as you scroll, the cutout rides along the rope and PORTFOLIO is towed behind.
import { G, hasScroll, reduceMotion } from "../utils.js";

export function initZipline() {
  const sec = document.getElementById("ride"), rider = document.getElementById("rider");
  const cable = document.getElementById("cable"), word = document.getElementById("word");
  const ropes = ["rope0", "rope1", "rope2"].map(id => document.getElementById(id));
  const letters = [...word.querySelectorAll(".lt")];
  let W, H, A, B, C, strap, endX, homeRight = 0, xTo = null;

  // The rope is a sagging curve from A, pulled down by C, to B
  const ropeY = x => {
    const t = Math.max(0, Math.min(1, (x - A[0]) / (B[0] - A[0])));
    return (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1];
  };
  const ropeAngle = x => Math.atan2(ropeY(x + 4) - ropeY(x - 4), 8) * 180 / Math.PI;

  // Work out sizes and positions (again whenever the window changes size)
  function measure() {
    W = sec.clientWidth; H = sec.clientHeight;
    A = [-40, H * .1]; B = [W + 40, H * .2]; C = [W * .5, H * .36];
    cable.setAttribute("viewBox", `0 0 ${W} ${H}`);
    ropes.forEach(r => r.setAttribute("d", `M${A} Q${C} ${B}`));
    strap = Math.max(22, H * .04);
    rider.style.setProperty("--strap", strap + "px");
    if (G) gsap.set(letters, {x: 0, y: 0, rotation: 0});
    const box = sec.getBoundingClientRect();
    homeRight = letters[letters.length - 1].getBoundingClientRect().right - box.left;
    endX = Math.min(W - rider.offsetWidth * .5, homeRight + rider.offsetWidth * .55);
  }

  // Letters follow behind the rider; the ones further back lag a little more
  function trail(hx) {
    if (!xTo) xTo = letters.map((l, i) => gsap.quickTo(l, "x", {duration: .18 + (letters.length - 1 - i) * .07, ease: "power2.out"}));
    const lead = rider.offsetWidth * .3, shift = Math.max(0, homeRight - (endX - lead));
    const off = Math.min(0, hx - lead - homeRight + shift);
    letters.forEach((l, i) => {
      xTo[i](off);
      const moving = off < -2;
      gsap.set(l, {y: moving ? Math.sin(hx / 38 + i * .9) * 9 : 0, rotation: moving ? Math.sin(hx / 50 + i) * 6 : 0});
    });
  }

  // No animation library, or the visitor prefers less motion: show the finished scene
  if (!hasScroll || reduceMotion) {
    measure();
    const x = endX - rider.offsetWidth * .35, y = ropeY(endX) + strap;
    if (G) gsap.set(rider, {x, y}); else rider.style.transform = `translate(${x}px,${y}px)`;
    return;
  }

  measure();
  const startX = () => rider.offsetWidth * .42;
  const swing = gsap.quickTo(rider, "rotation", {duration: .9, ease: "elastic.out(1,.35)"});

  // Draw the scene for a scroll progress p (0 to 1); faster scrolling = bigger swing
  const render = (p, speed) => {
    const hx = startX() + (endX - startX()) * p;
    gsap.set(rider, {x: hx - rider.offsetWidth * .35, y: ropeY(hx) + strap});
    swing(ropeAngle(hx) * .6 + gsap.utils.clamp(-16, 16, -(speed || 0) / 220));
    trail(hx);
  };

  letters.forEach(l => gsap.set(l, {x: -homeRight - 400})); // letters start off screen
  const ride = ScrollTrigger.create({
    trigger: sec, start: "top top", end: () => "+=" + Math.round(innerHeight * 1.5),
    pin: true, scrub: .7, anticipatePin: 1,
    onUpdate: self => render(self.progress, self.getVelocity()),
    onRefresh: self => { measure(); render(self.progress, 0); }
  });
  render(0, 0);
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());

  // Clicking the cutout scrolls to the end of the ride
  const glide = () => window.scrollTo({top: ride.end, behavior: "smooth"});
  rider.addEventListener("click", glide);
  rider.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); glide(); } });
}
