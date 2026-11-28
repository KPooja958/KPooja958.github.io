// ===== Profile Model =====
// Personal details used around the site.

const profile = {
  // Your photo in /images. Leave "" for a placeholder.
  portrait: "images/PFP.jpg",
  email: "k7pooja958@gmail.com",
  // Words that rotate in "A ___ in the making."
  roles: ["UI/UX designer", "web developer", "visual storyteller", "problem solver"],
  // Words in the scrolling skills strip
  skills: ["UI/UX design", "Figma", "User research", "Prototyping", "Photoshop", "Illustrator", "HTML & CSS", "JavaScript", "Node.js", "PostgreSQL", "Secure coding", "Git & GitHub"],
  // "Things I love" cards: photo on the front, a short line on the back
  loves: [
    {label: "Reading", img: "images/love_reading.jpg", title: "Fantasy & fiction", note: "currently hooked on Fourth Wing"},
    {label: "Friends", img: "images/love_friends.jpg", title: "My favourite people", note: "always up for a night out together"},
    {label: "Movies", img: "images/love_movies.jpg", title: "Movie nights", note: "comedies like White Chicks never get old"},
    {label: "Superheroes", img: "images/love_marvel.jpg", title: "A huge Marvel fan", note: "ask me for my Avengers ranking"}
  ]
};

export function getProfile() {
  return profile;
}
