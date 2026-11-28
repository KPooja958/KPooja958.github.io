// ===== Profile Model =====
// Personal details used around the site.

const profile = {
  // Put your photo in /images and write its path here, e.g. "images/me.jpg". Leave "" for a placeholder.
  portrait: "images/PFP.jpg",
  email: "k7pooja958@gmail.com",
  // Words that rotate in "A ___ in the making."
  roles: ["UI/UX designer", "web developer", "visual storyteller", "problem-solver"],
  // Words in the scrolling skills strip
  skills: ["UI/UX design", "Figma", "User research", "Prototyping", "Photoshop", "Illustrator", "HTML & CSS", "JavaScript", "Node.js", "PostgreSQL", "Secure coding", "Git & GitHub"]
};

export function getProfile() {
  return profile;
}
