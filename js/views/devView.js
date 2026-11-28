// ===== Development View =====
// Draws the code editor: the file list, the code (as coloured words) and the terminal lines.
import { esc } from "../utils.js";

// The file list on the left of the editor
export function renderFiles(projects) {
  const el = document.getElementById("devFiles");
  el.innerHTML = projects.map((p, i) => `<button class="dfile" type="button" role="tab" data-i="${i}">
    <span class="jsic" aria-hidden="true">JS</span>${esc(p.file)}</button>`).join("");
  return [...el.querySelectorAll(".dfile")];
}

// Turn one project into lines of "code". Each word piece has a colour class:
// cm = comment, kw = keyword, pr = property name, st = text in quotes, pn = punctuation
function codeLines(p) {
  const str = s => ({c: "st", t: `"${s}"`});
  const prop = (name, value) => [{c: "pn", t: "  "}, {c: "pr", t: name}, {c: "pn", t: ": "}, ...value, {c: "pn", t: ","}];
  const list = p.stack.flatMap((s, i) => i ? [{c: "pn", t: ", "}, str(s)] : [str(s)]);
  return [
    [{c: "cm", t: "// " + p.title}],
    [{c: "kw", t: "const"}, {c: "pn", t: " project = {"}],
    prop("name", [str(p.title)]),
    prop("module", [str(p.module)]),
    prop("when", [str(p.when)]),
    prop("stack", [{c: "pn", t: "["}, ...list, {c: "pn", t: "]"}]),
    prop("about", [str(p.summary)]),
    [{c: "pn", t: "};"}],
    [],
    [{c: "kw", t: "export default"}, {c: "pn", t: " project;"}]
  ];
}

// Put the code in the editor with line numbers. The words start empty so the controller can "type" them.
export function renderCode(p) {
  const el = document.getElementById("devCode");
  el.innerHTML = codeLines(p).map((line, n) => `<div class="cl"><span class="ln">${n + 1}</span><code>${
    line.map(tok => `<span class="${tok.c}" data-t="${esc(tok.t)}"></span>`).join("")}</code></div>`).join("");
  document.getElementById("devTab").textContent = p.file;
  document.getElementById("devLang").textContent = p.stack[0];
  const repo = document.getElementById("devRepo");
  repo.hidden = !p.repo; if (p.repo) repo.href = p.repo;
  return [...el.querySelectorAll("code span")];
}

// One line in the terminal panel
export function addTerminalLine(text, kind) {
  const el = document.getElementById("devTerm");
  const row = document.createElement("div");
  row.className = "tl2 " + (kind || "");
  row.innerHTML = kind === "cmd" ? `<b>pooja@portfolio</b>:<i>~/projects</i>$ ${esc(text)}`
    : kind === "ok" ? `<span class="tick">✔</span> ${esc(text)}` : esc(text);
  el.appendChild(row);
  el.scrollTop = el.scrollHeight;
}

export function clearTerminal() {
  document.getElementById("devTerm").innerHTML = "";
}