// ===== Project Model =====
// The design projects shown on the whiteboard, one at a time.
// title and sub are written on the board; img is the artwork (in /images).
// proto (optional) is a Figma prototype link: the board then shows a "Try it live" button.
// To add a project later, add another { } here with its own image.

const projects = [
  {title: "AI Learning App", sub: "Clickable Figma prototype", img: "images/figma.png",
   proto: "https://www.figma.com/proto/Dx11TmV0gj4JsouC4eI3DF/CA2-Project?node-id=416-11376&p=f&t=l4Dj4kNp9dCM2agI-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=416%3A11348"},
  {title: "BreadTalk", sub: "Fresh Around the Clock", img: "images/breadtalk_clock.jpg"},
  {title: "BreadTalk", sub: "Fresh Anytime, Everytime", img: "images/breadtalk_anytime.jpg"},
  {title: "My Digital Scrapbook", sub: "Portfolio landing page", img: "images/scrapbook_landing.jpg"},
  {title: "My Digital Scrapbook", sub: "Portfolio gallery page", img: "images/scrapbook_gallery.jpg"}
];

export function getAllProjects() {
  return projects;
}

export function getProjectById(id) {
  return projects[id];
}

export function countProjects() {
  return projects.length;
}

export function getNextId(id) {
  return (id + 1) % projects.length;
}

export function getPrevId(id) {
  return (id - 1 + projects.length) % projects.length;
}