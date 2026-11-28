// ===== Development Controller =====
// The code editor: pick a file, the project types itself out, then "runs" in the terminal.
import { getAllDevProjects, getDevProject } from "../models/devProjectModel.js";
import { renderFiles, renderCode, addTerminalLine, clearTerminal } from "../views/devView.js";
import { reduceMotion } from "../utils.js";

let current = -1, run = 0;   // run counts how many times we've opened a file, so an old animation can stop itself
const wait = ms => new Promise(r => setTimeout(r, ms));

export function initDev() {
  const files = renderFiles(getAllDevProjects());
  const cursor = document.createElement("span");
  cursor.className = "caret";

  // Open a project: type the code character by character, then print the terminal lines
  async function open(id) {
    if (id === current) return;
    current = id;
    const me = ++run;
    const p = getDevProject(id);
    files.forEach((f, i) => { f.classList.toggle("on", i === id); f.setAttribute("aria-selected", i === id); });
    const spans = renderCode(p);
    clearTerminal();

    if (reduceMotion) {
      spans.forEach(s => { s.textContent = s.dataset.t; });
    } else {
      // typing: a few characters every frame, with the blinking cursor following along
      for (const s of spans) {
        const full = s.dataset.t;
        s.after(cursor);
        for (let n = 0; n < full.length; n += 3) {
          if (me !== run) return;           // another file was clicked: stop typing this one
          s.textContent = full.slice(0, n + 3);
          await new Promise(requestAnimationFrame);
        }
      }
    }
    if (me !== run) return;
    spans[spans.length - 1].after(cursor);

    // the terminal "runs" the project and lists what I built
    const lines = [["npm start", "cmd"], [`Starting ${p.title}...`, "dim"], ...p.points.map(t => [t, "ok"]), ["Ready. Built with " + p.stack.join(", "), "done"]];
    for (const [text, kind] of lines) {
      if (!reduceMotion) await wait(kind === "cmd" ? 250 : 320);
      if (me !== run) return;
      addTerminalLine(text, kind);
    }
  }

  files.forEach((f, i) => f.addEventListener("click", () => open(i)));
  // Up and down arrow keys move through the file list
  document.getElementById("devFiles").addEventListener("keydown", e => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = (current + (e.key === "ArrowDown" ? 1 : files.length - 1)) % files.length;
    files[next].focus(); open(next);
  });
  document.getElementById("devRerun").addEventListener("click", () => { const id = current; current = -1; open(id); });

  // Start typing the first project when the editor scrolls into view
  const ide = document.getElementById("ide");
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { open(0); io.disconnect(); }
  }, {threshold: .35});
  io.observe(ide);
}