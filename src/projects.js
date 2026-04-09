// --- Custom Cursor ---
const cursor = document.getElementById('cursor');
if (cursor) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  const hoverElements = document.querySelectorAll('a, button, .hover-trigger, [data-cursor="true"], .proj-card, .nav-logo');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
  });

  document.addEventListener('mouseenter', () => cursor.classList.add('visible'));
  document.addEventListener('mouseleave', () => cursor.classList.remove('visible'));
}

// --- Navigation ---
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// --- Scroll Reveal ---
function checkReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;
  const elementVisible = 100;

  reveals.forEach(reveal => {
    const elementTop = reveal.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      reveal.classList.add('active');
    }
  });
}
window.addEventListener('scroll', checkReveal);
checkReveal();

// --- Category Tab Switching ---
const menuItems = document.querySelectorAll('.tab-item');
const panels = document.querySelectorAll('.category-panel');

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    const category = item.getAttribute('data-category');

    // Switch active menu item
    menuItems.forEach(mi => mi.classList.remove('active'));
    item.classList.add('active');

    // Switch active panel
    panels.forEach(panel => panel.classList.remove('active'));
    const targetPanel = document.getElementById(`panel-${category}`);
    if (targetPanel) {
      targetPanel.classList.add('active');
    }
  });
});

// --- Hamburger Menu ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
}
