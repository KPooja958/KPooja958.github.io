// ===== Shared helpers used by the views and controllers =====

// Escape text before putting it inside HTML, so special characters show as text
export const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));

// An image, or a white placeholder box when there is no image yet
export const placeholder = (src, label) =>
  `<div class="ph ${src ? "has" : ""}">${src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy">` : esc(label)}</div>`;

// Does the visitor prefer less motion? Do they use a mouse (not touch)?
export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

// GSAP (the animation library) is loaded in index.html; this is null if it failed to load
export const G = window.gsap || null;
export const hasScroll = !!(G && window.ScrollTrigger);
