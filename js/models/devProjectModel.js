// ===== Development Project Model =====
// The coding projects shown in the code editor, one file per project.
// file is the name shown in the editor, module is the SP module it was for, points are printed in the terminal when the project "runs".
// repo (optional) is a GitHub link; leave it "" to hide the button.

const devProjects = [
  {
    file: "wellnessApp.js",
    module: "Back End Web Development (ST0503)",
    title: "Gamified Wellness Challenge App",
    when: "Nov 2025 to Feb 2026",
    stack: ["Node.js", "Express", "MySQL", "JWT", "bcrypt", "Fetch API"],
    summary: "Users join wellness challenges, earn points and spend them, and rate challenges out of 5 stars.",
    points: [
      "Built a REST API with CRUD endpoints for users, challenges and completions",
      "Designed extra gamification tables in an ERD so users can earn and spend points",
      "Made the front end: sign up, login, challenge tracking, points and star reviews",
      "Secured accounts with JWT sessions and bcrypt password hashing"
    ],
    repo: ""
  },
  {
    file: "studentHub.js",
    module: "Continuous Integration and Continuous Delivery (ST0526)",
    title: "SP Student Hub (group project)",
    when: "Oct 2026 to now",
    stack: ["Node.js", "Express", "MVC", "Git & GitHub"],
    summary: "A full stack website for Singapore Polytechnic students, built with my team.",
    points: [
      "Features: SkipQ, Events, Forum, Lost & Found, and a Modules + GPA Calculator",
      "Organised as models, views and controllers, just like this portfolio",
      "Integrating changes continuously with my team through Git and GitHub",
      "Writing test cases so every release keeps working"
    ],
    repo: ""
  },
  {
    file: "restaurantOrders.js",
    module: "Database Systems (ST0525)",
    title: "Restaurant Ordering System",
    when: "Jul 2026",
    stack: ["Node.js", "Express", "PostgreSQL", "Bootstrap"],
    summary: "Added customer feedback, staff replies and an admin dashboard to an existing ordering app.",
    points: [
      "Added a dining feedback system and a staff response system",
      "Built an admin dashboard to manage everything in one place",
      "Structured each feature as models, controllers and routes",
      "Wrote SQL with dynamic sorting using CASE inside ORDER BY"
    ],
    repo: ""
  },
  {
    file: "retailViewer.js",
    module: "Fundamentals of Programming 2 (ST0524)",
    title: "Retail Transaction Viewer",
    when: "Feb 2026",
    stack: ["JavaScript", "Web Components", "HTML", "CSS"],
    summary: "A 3 page web app that loads transaction data from a hosted API.",
    points: [
      "Fetched data from a hosted API using async/await",
      "Created a reusable custom Web Component to display each record",
      "Added sorting, a payment method filter and clear error messages"
    ],
    repo: ""
  },
  {
    file: "zeroWaste.js",
    module: "Front End Web Development (ST0501)",
    title: "Zero Waste Lifestyle Website",
    when: "May 2025 to Aug 2025",
    stack: ["HTML5", "CSS3", "JavaScript"],
    summary: "My first website: 3 pages planned from a requirements document.",
    points: [
      "Planned and built 3 pages from a requirements document",
      "Used external CSS and kept the code validated and error free",
      "Later added interactive features with JavaScript"
    ],
    repo: ""
  }
];

export function getAllDevProjects() {
  return devProjects;
}

export function getDevProject(id) {
  return devProjects[id];
}