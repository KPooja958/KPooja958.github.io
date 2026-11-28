// ===== App entry point =====
// Like server.js in an Express app: it wires everything together and starts it.
// models/      -> the data (projects, toolbox, journey, profile)
// views/       -> functions that turn data into HTML
// controllers/ -> the behaviour: clicks, dragging, scrolling and animations
import { G } from "./utils.js";
import { initNav } from "./controllers/navController.js";
import { initHero } from "./controllers/heroController.js";
import { initZipline } from "./controllers/ziplineController.js";
import { initProjects } from "./controllers/projectController.js";
import { initDev } from "./controllers/devController.js";
import { initToolbox } from "./controllers/toolboxController.js";
import { initJourney } from "./controllers/journeyController.js";
import { initFlipCards, initReveals, initCopyEmail } from "./controllers/pageController.js";

// Register the GSAP plugins used for scrolling animations
if (G && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
if (G && window.Flip) gsap.registerPlugin(Flip);

// Order matters: the zipline pins the first screen, so it is set up before the other scroll effects
initHero();
initNav();
initZipline();
initFlipCards();
initProjects();
initDev();
initToolbox();
initJourney();
initReveals();
initCopyEmail();