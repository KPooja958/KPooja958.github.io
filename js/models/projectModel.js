// ===== Project Model =====
// Holds the data for each design project and functions to read it.
// img is the photo on the polaroid. gallery (optional) is every image shown in the side panel.
// To add images, put the files in /images and write their paths here.

const projects = [
 {kind:"d", title:"AI Assisted Learning App", short:"AI Learning App", cap:"AI learning app", img:"", meta:"UX research & prototype · Group of 4 · Oct 2025 to Feb 2026", when:"Oct 2025 to Feb 2026", tools:["Figma","User research","Usability testing"],
  hook:"A mobile app that uses AI to close each student's learning gaps.",
  pts:["Interviewed students and turned the findings into personas, a journey map and a UX sitemap","Designed 15+ medium fidelity wireframes and a clickable Figma prototype using the 5 principles of interaction design","Wrote the usability test plan: method, test scenarios, logistics and feedback forms"]},
 {kind:"d", title:"BreadTalk Web Banners", short:"BreadTalk Banners", cap:"BreadTalk banners", img:"images/breadtalk_clock.jpg", gallery:["images/breadtalk_clock.jpg","images/breadtalk_anytime.jpg"], meta:"Digital collage · Individual · Apr to Jun 2026", when:"Apr to Jun 2026", tools:["Adobe Photoshop","Photography"],
  hook:"Two promotional banners for a well loved Singapore bakery, made from my own photos.",
  pts:["Designed \"Fresh Around the Clock\" and \"Fresh Anytime, Everytime\" as digital collages","Took each idea from mind map and mood board to mockups before compositing the final artwork"]},
 {kind:"d", title:"Digital Scrapbook Portfolio", short:"Scrapbook Portfolio", cap:"my scrapbook portfolio", img:"images/scrapbook_landing.jpg", gallery:["images/scrapbook_landing.jpg","images/scrapbook_gallery.jpg"], meta:"Website design · Individual · Jun to Aug 2026", when:"Jun to Aug 2026", tools:["Adobe Photoshop","Wireframing"],
  hook:"A scrapbook themed portfolio site that feels like flipping through my journal.",
  pts:["Designed a landing page and a gallery page with torn paper, tape and original photos","Built the look from a mood board, colour scheme, fonts and low fidelity to high fidelity wireframes"]},
 {kind:"d", title:"Group Project Organiser App", short:"Project Organiser", cap:"project organiser app", img:"", meta:"App icon & UI · Individual · Nov 2026 to present", when:"Nov 2026 to now", tools:["Adobe Illustrator","UI design"],
  hook:"An app that helps student teams split tasks, track progress and meet deadlines.",
  pts:["Designing the app icon, launcher icon, and splash and login screens","Writing a proposal covering competitor apps, mood board, colours and icon sketches through to the final version"]}
];;

// Get every project
export function getAllProjects() {
  return projects;
}

// Get one project by its position (id) in the list
export function getProjectById(id) {
  return projects[id];
}

// How many projects there are
export function countProjects() {
  return projects.length;
}

// The id of the next / previous project (wraps around at the ends)
export function getNextId(id) {
  return (id + 1) % projects.length;
}

export function getPrevId(id) {
  return (id - 1 + projects.length) % projects.length;
}
