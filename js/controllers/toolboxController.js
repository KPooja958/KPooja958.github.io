// ===== Toolbox Controller =====
// Renders the toolbox cards and moves the soft glow to follow the mouse.
import { getAllToolGroups } from "../models/toolboxModel.js";
import { renderToolbox } from "../views/toolboxView.js";

export function initToolbox() {
  const boxes = renderToolbox(getAllToolGroups());
  boxes.forEach(b => b.addEventListener("mousemove", e => {
    const r = b.getBoundingClientRect();
    b.style.setProperty("--mx", e.clientX - r.left + "px");
    b.style.setProperty("--my", e.clientY - r.top + "px");
  }));
}
