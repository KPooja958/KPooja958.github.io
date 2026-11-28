// ===== Page Controller =====
// Small bits that belong to the whole page: flip cards, scroll reveals, copy email.
import { getProfile } from "../models/profileModel.js";
import { renderLoves } from "../views/aboutView.js";
import { hasScroll, reduceMotion } from "../utils.js";

// "Things I love" cards: tap or click to flip
export function initFlipCards() {
  renderLoves(getProfile().loves).forEach(f => f.addEventListener("click", () => f.classList.toggle("on")));
}

// Sections fade and rise into view as you scroll to them
export function initReveals() {
  if (!hasScroll || reduceMotion) return;
  gsap.utils.toArray(".sec-head, .about .big, .facts li, .flip, .tstage, .methods").forEach(el => {
    el.classList.add("reveal");
    gsap.from(el, {y: 40, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: {trigger: el, start: "top 90%", once: true}});
  });
  if (innerWidth > 760) gsap.from(".pol", {y: -120, opacity: 0, rotation: 30, duration: 1, ease: "back.out(1.4)", stagger: .12, scrollTrigger: {trigger: "#desk", start: "top 75%", once: true}});
  gsap.from(".contact h2", {y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: {trigger: ".contact", start: "top 75%", once: true}});
}

export function initCopyEmail() {
  const msg = document.getElementById("copied");
  document.getElementById("copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(getProfile().email); msg.textContent = "copied! ✿"; }
    catch (err) { msg.textContent = "select the address to copy it"; }
    setTimeout(() => { msg.textContent = ""; }, 2500);
  });
}
