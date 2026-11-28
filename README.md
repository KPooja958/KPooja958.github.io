# Pooja Kesavan · Portfolio

Personal portfolio website, live at https://kpooja958.github.io

## Folder structure (MVC)

```
index.html              the page structure (sections and layout)
css/style.css           all the styling
images/                 photos (zipline cutout, portrait, project images)
js/app.js               entry point: starts every controller in order
js/utils.js             shared helpers (escaping text, placeholders, settings)
js/models/              the DATA
  profileModel.js         portrait path, email, rotating roles, skills strip
  projectModel.js         the design projects (title, subtitle, image)
  toolboxModel.js         toolbox groups
  journeyModel.js         journey timeline entries
js/views/               turn data into HTML
  heroView.js, aboutView.js, projectView.js, toolboxView.js, journeyView.js
js/controllers/         the BEHAVIOUR (events, scrolling, animations)
  heroController.js       role words, entrance, portrait tilt, falling leaves
  navController.js        menu highlight, progress bar, cursor, magnetic buttons
  ziplineController.js    scroll-driven zipline ride + PORTFOLIO trail
  projectController.js    whiteboard: erase and draw each project
  toolboxController.js    toolbox cards + cursor glow
  journeyController.js    timeline + growing vine
  pageController.js       flip cards, scroll reveals, copy email
```

## Editing content
- **Photo:** put it in `images/` and set `portrait` in `js/models/profileModel.js`.
- **Projects:** edit `js/models/projectModel.js` (title, sub and `img: "images/your_file.jpg"`).
- **Things I love cards:** edit `loves` in `js/models/profileModel.js`.

## Running locally
The JavaScript uses ES modules (`import` / `export`), so open it through a local server
(e.g. VS Code's **Live Server** extension), not by double-clicking `index.html`.
GitHub Pages serves it correctly.

Animations use GSAP (loaded from cdnjs in `index.html`).
