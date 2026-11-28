// ===== Toolbox Model =====
// Groups of tools and skills shown in the "My toolbox" section.
// ic is the small SVG icon drawn at the top of each card.

const toolbox = [
 {t:"Design", d:"Bringing ideas to life visually", ic:'<path d="M4 20l4-1 11-11-3-3L5 16z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14 6l3 3" stroke="currentColor" stroke-width="1.8"/>', r:["Figma","Adobe Photoshop","Adobe Illustrator","Canva"]},
 {t:"UX methods", d:"Understanding what people need", ic:'<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="1.8"/>', r:["User interviews","Personas","Journey maps","Sitemaps","Wireframing","Prototyping","Usability test plans"]},
 {t:"Front-end", d:"What people see and touch", ic:'<rect x="3" y="4" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 9l-2 2 2 2M15 9l2 2-2 2" fill="none" stroke="currentColor" stroke-width="1.8"/>', r:["HTML5","CSS3","JavaScript","Bootstrap","Web Components"]},
 {t:"Back-end & data", d:"The machinery behind the page", ic:'<ellipse cx="12" cy="6" rx="7" ry="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3" fill="none" stroke="currentColor" stroke-width="1.8"/>', r:["Node.js","Express","REST APIs","PostgreSQL","Prisma","MySQL","Power BI"]},
 {t:"Security", d:"Keeping users and data safe", ic:'<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/>', r:["OWASP Top 10","JWT authentication","bcrypt hashing"]},
 {t:"Workflow", d:"How the work gets built and shared", ic:'<circle cx="6" cy="6" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 8.5v7M8 7c5 0 8 2 8 3" fill="none" stroke="currentColor" stroke-width="1.8"/>', r:["Git","GitHub","CI/CD","Postman","Ubuntu","AWS","Agile / Scrum","UML"]}
];;

export function getAllToolGroups() {
  return toolbox;
}
