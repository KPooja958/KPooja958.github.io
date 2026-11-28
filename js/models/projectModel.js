// ===== Project Model =====
// Holds the data for each design project and functions to read it.
// To add a project image, put the file in /images and set img, e.g. img: "images/breadtalk.png"

const projects = [
 {kind:"d", title:"AI-Assisted Learning App", short:"AI Learning App", cap:"AI learning app", img:"", meta:"UX research & prototype · Group of 4 · Oct 2025 – Feb 2026", when:"Oct 2025 – Feb 2026", tools:["Figma","User research","Usability testing"],
  hook:"A mobile app that uses AI to close each student's learning gaps.",
  pts:["Interviewed students and turned the findings into personas, a journey map and a UX sitemap","Designed 15+ medium-fidelity wireframes and a clickable Figma prototype using the 5 principles of interaction design","Wrote the usability test plan: method, test scenarios, logistics and feedback forms"]},
 {kind:"d", title:"BreadTalk Web Banners", short:"BreadTalk Banners", cap:"BreadTalk banners", img:"", meta:"Digital collage · Individual · Apr – Jun 2026", when:"Apr – Jun 2026", tools:["Adobe Photoshop","Photography"],
  hook:"Two promotional banners for a well-loved Singapore bakery, made from my own photos.",
  pts:["Designed \"Fresh Around the Clock\" and \"Fresh Anytime, Everytime\" as digital collages","Took each idea from mind map and mood board to mock-ups before compositing the final artwork"]},
 {kind:"d", title:"Digital Scrapbook Portfolio", short:"Scrapbook Portfolio", cap:"my scrapbook portfolio", img:"", meta:"Website design · Individual · Jun – Aug 2026", when:"Jun – Aug 2026", tools:["Adobe Photoshop","Wireframing"],
  hook:"A scrapbook-themed portfolio site that feels like flipping through my journal.",
  pts:["Designed a landing page and a gallery page with torn paper, tape and original photos","Built the look from a mood board, colour scheme, fonts and lo-fi to hi-fi wireframes"]},
 {kind:"d", title:"Group Project Organiser App", short:"Project Organiser", cap:"project organiser app", img:"", meta:"App icon & UI · Individual · Nov 2026 – present", when:"Nov 2026 – now", tools:["Adobe Illustrator","UI design"],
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
