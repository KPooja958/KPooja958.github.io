// ===== Toolbox Model =====
// The hard skills that pop out of the toolbox, and the methods listed underneath.
// group decides the colour and the filter it belongs to.
// logo is the real logo from Devicon (devicon.dev, MIT licence), path inside its icons folder.
// Skills without a logo use icon, a small line drawing in views/toolboxView.js, instead.
// used says where you used it (shown when someone hovers or taps the tool).

const groups = [
  {id: "design", name: "Design"},
  {id: "front", name: "Frontend"},
  {id: "back", name: "Backend & data"},
  {id: "security", name: "Security"},
  {id: "tools", name: "Tools & cloud"}
];

const skills = [
  {name: "Figma", group: "design", logo: "figma/figma-original.svg", used: "Wireframes and a clickable prototype for an AI learning app"},
  {name: "Photoshop", group: "design", logo: "photoshop/photoshop-original.svg", used: "Digital collage web banners and a portfolio site design"},
  {name: "Illustrator", group: "design", logo: "illustrator/illustrator-original.svg", used: "App icon and UI for a group project organiser app"},
  {name: "Canva", group: "design", logo: "canva/canva-original.svg", used: "Event posters for SEED, like How to Roblox Studio"},
  {name: "HTML5", group: "front", logo: "html5/html5-original.svg", used: "Every website I've built, starting with my Zero Waste site"},
  {name: "CSS3", group: "front", logo: "css3/css3-original.svg", used: "Layouts, animations and this whole portfolio"},
  {name: "JavaScript", group: "front", logo: "javascript/javascript-original.svg", used: "Interactive pages, Fetch API and async/await"},
  {name: "Bootstrap", group: "front", logo: "bootstrap/bootstrap-original.svg", used: "Restaurant ordering system pages"},
  {name: "Web Components", group: "front", icon: "puzzle", used: "A reusable component in my retail transaction viewer"},
  {name: "Node.js", group: "back", logo: "nodejs/nodejs-original.svg", used: "Backend for my wellness challenge app"},
  {name: "Express", group: "back", logo: "express/express-original.svg", used: "Routes, controllers and middleware in MVC apps"},
  {name: "REST APIs", group: "back", icon: "plug", used: "CRUD endpoints for users, challenges and reviews"},
  {name: "PostgreSQL", group: "back", logo: "postgresql/postgresql-original.svg", used: "Restaurant ordering system, managed in pgAdmin"},
  {name: "MySQL", group: "back", logo: "mysql/mysql-original.svg", used: "Wellness challenge app database and ERD"},
  {name: "Prisma", group: "back", logo: "prisma/prisma-original.svg", used: "Database Systems module"},
  {name: "JWT", group: "security", logo: "jwt/jwt-original.svg", used: "Login sessions and admin only routes"},
  {name: "bcrypt", group: "security", icon: "lock", used: "Hashing passwords before saving them"},
  {name: "OWASP Top 10", group: "security", icon: "shield", used: "Secure Coding module: finding and fixing common attacks"},
  {name: "Git & GitHub", group: "tools", logo: "git/git-original.svg", used: "Version control and teamwork in my CI/CD group project"},
  {name: "Postman", group: "tools", logo: "postman/postman-original.svg", used: "Testing every API endpoint I build"},
  {name: "Ubuntu", group: "tools", logo: "ubuntu/ubuntu-original.svg", used: "Linux command line in Fundamentals of Computing"},
  {name: "AWS", group: "tools", logo: "amazonwebservices/amazonwebservices-original.svg", used: "Cloud basics in Fundamentals of Computing"},
  {name: "Power BI", group: "tools", icon: "chart", used: "Turning data into dashboards"}
];

// Ways of working, shown as a row under the toolbox
const methods = ["User interviews", "Personas", "Journey maps", "Sitemaps", "Wireframing", "Prototyping", "Usability test plans", "Agile / Scrum", "UML"];

export function getAllSkills() {
  return skills;
}

export function getSkillGroups() {
  return groups;
}

export function getGroupName(id) {
  const g = groups.find(x => x.id === id);
  return g ? g.name : "";
}

export function countSkills(groupId) {
  return groupId === "all" ? skills.length : skills.filter(s => s.group === groupId).length;
}

export function getMethods() {
  return methods;
}