// --- Custom Cursor ---
const cursor = document.getElementById('cursor');
if (cursor) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  
  const hoverElements = document.querySelectorAll('a, button, .hover-trigger, [data-cursor="true"], .project-card, .service-card, .nav-logo');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
  });
  
  document.addEventListener('mouseenter', () => cursor.classList.add('visible'));
  document.addEventListener('mouseleave', () => cursor.classList.remove('visible'));
}

// --- Navigation & Scroll Spy ---
const navbar = document.getElementById('navbar');
const navItems = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

if (navbar) {
  window.addEventListener('scroll', () => {
    // Scrolled state
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy for active links
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      // Use 200px offset so the link triggers slightly before the section hits toptitle
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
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

// --- Stat Counters ---
const stats = document.querySelectorAll('.stat-number');
let hasRunStats = false;

function runStats() {
  if (hasRunStats) return;
  const statsSection = document.querySelector('.hero-stats');
  if (!statsSection) return;
  
  if (statsSection.getBoundingClientRect().top < window.innerHeight) {
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      let current = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.innerText = target;
          clearInterval(timer);
        } else {
          stat.innerText = Math.ceil(current);
        }
      }, 30);
    });
    hasRunStats = true;
  }
}
window.addEventListener('scroll', runStats);
runStats();

// --- Hamburger Menu ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    if (hamburger.classList.contains('active')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
});
