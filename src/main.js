// Import components
import {
  Navbar,
  initNavbar,
  initThemeToggle,
  Hero,
  About,
  Skills,
  Projects,
  Contact,
  initContactForm,
  Footer
} from './components/index.js';

// Import animations
import {
  initAnimations,
  heroEntrance,
  pageLoadAnimation
} from './utils/animations.js';

// Render all components
function renderApp() {
  // Render Navbar
  document.getElementById('navbar').innerHTML = Navbar();

  // Render main sections
  document.getElementById('hero').innerHTML = Hero();
  document.getElementById('about').innerHTML = About();
  document.getElementById('skills').innerHTML = Skills();
  document.getElementById('projects').innerHTML = Projects();
  document.getElementById('contact').innerHTML = Contact();

  // Render Footer
  document.getElementById('footer').innerHTML = Footer();
}

// Initialize the application
function init() {
  // Render components
  renderApp();

  // Initialize component behaviors
  initNavbar();
  initThemeToggle();
  initContactForm();

  // Start animations after a short delay
  requestAnimationFrame(() => {
    // Page load animation
    pageLoadAnimation();

    // Hero entrance
    heroEntrance();

    // Initialize all scroll animations
    initAnimations();
  });
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
