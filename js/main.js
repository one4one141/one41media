// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function closeMobileNav() {
  if (window.innerWidth <= 640 && navLinks) {
    navLinks.style.display = 'none';
  }
}

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.style.display === 'flex';
    if (isOpen) {
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '76px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(248,249,252,0.98)';
      navLinks.style.padding = '1.5rem';
      navLinks.style.gap = '1.25rem';
      navLinks.style.borderBottom = '1px solid rgba(15,23,42,0.08)';
      navLinks.style.zIndex = '99';
    }
  });
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 640 && navLinks) {
    navLinks.style.display = '';
    navLinks.style.flexDirection = '';
    navLinks.style.position = '';
    navLinks.style.top = '';
    navLinks.style.left = '';
    navLinks.style.right = '';
    navLinks.style.background = '';
    navLinks.style.padding = '';
    navLinks.style.gap = '';
    navLinks.style.borderBottom = '';
    navLinks.style.zIndex = '';
  }
});

// Header on scroll
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (!header) return;
  header.style.background = window.scrollY > 40
    ? 'rgba(248,249,252,0.95)'
    : 'rgba(248,249,252,0.85)';
});

// Project filters
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
    });

    projectCards.forEach(card => {
      const type = card.dataset.type;
      const show = filter === 'all' || type === filter;
      card.classList.toggle('is-hidden', !show);
    });
  });
});
