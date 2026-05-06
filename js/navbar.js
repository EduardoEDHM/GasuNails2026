// ===========================
// FUNCIONALIDAD NAVBAR
// ===========================

const navbar = document.getElementById('navbar');
const navbarToggle = document.getElementById('navbar-toggle');
const navbarMenu = document.getElementById('navbar-menu');
const logoImg = document.querySelector('.navbar-logo-img');

// Toggle hamburger menu con aria-expanded
navbarToggle.addEventListener('click', () => {
  const isOpen = navbarMenu.classList.toggle('active');
  navbarToggle.classList.toggle('active', isOpen);
  navbarToggle.setAttribute('aria-expanded', String(isOpen));
  navbarToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
});

// Cerrar menu al hacer click en un link
document.querySelectorAll('.navbar-link').forEach(link => {
  link.addEventListener('click', () => {
    navbarToggle.classList.remove('active');
    navbarMenu.classList.remove('active');
  });
});

// Agregar clase 'scrolled' al navbar cuando se hace scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    logoImg.src = 'assets/logo_color.png';
  } else {
    navbar.classList.remove('scrolled');
    logoImg.src = 'assets/logo_blanco.png';
  }
});

// Cerrar menu al hacer click fuera
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navbarToggle.classList.remove('active');
    navbarMenu.classList.remove('active');
  }
});
