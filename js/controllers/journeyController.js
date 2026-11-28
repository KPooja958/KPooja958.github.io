// ===== Journey Controller =====
// Renders the timeline and makes the vine grow as you scroll.
import { getAllJourneyItems } from "../models/journeyModel.js";
import { renderJourney, drawVinePath } from "../views/journeyView.js";
import { G, hasScroll, reduceMotion } from "../utils.js";

export function initJourney() {
  const events = renderJourney(getAllJourneyItems());
  const grow = document.getElementById("vgrow");
  let length = drawVinePath();

  if (!hasScroll || reduceMotion) { grow.style.strokeDashoffset = 0; return; }

  ScrollTrigger.create({
    trigger: "#tl", start: "top 70%", end: "bottom 60%", scrub: .6,
    onUpdate: self => { grow.style.strokeDashoffset = length * (1 - self.progress); }
  });
  grow.style.strokeDashoffset = length;

  // each entry slides in from its side; its leaf marker pops
  events.forEach(ev => {
    const fromRight = ev.matches(":nth-child(even)") && innerWidth > 760;
    gsap.from(ev.querySelector(".card2"), {x: fromRight ? 60 : -60, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: {trigger: ev, start: "top 82%", once: true}});
    gsap.from(ev.querySelector(".node"), {scale: 0, rotation: -90, duration: .6, ease: "back.out(3)", scrollTrigger: {trigger: ev, start: "top 78%", once: true}});
  });

  addEventListener("resize", () => { length = drawVinePath(); ScrollTrigger.refresh(); });
}
