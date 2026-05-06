// ===========================
// GALERÍA Y LIGHTBOX
// ===========================

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentImageIndex = 0;
let lastFocusedElement = null;

// Abrir lightbox al hacer click o Enter/Space en un item
document.addEventListener('click', (e) => {
  const galleryItem = e.target.closest('.gallery-item');
  if (galleryItem) {
    lastFocusedElement = document.activeElement;
    currentImageIndex = parseInt(galleryItem.dataset.index);
    openLightbox();
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.classList.contains('gallery-item')) {
    e.preventDefault();
    lastFocusedElement = document.activeElement;
    currentImageIndex = parseInt(document.activeElement.dataset.index);
    openLightbox();
  }
});

function openLightbox() {
  lightboxImage.src = GALLERY_IMAGES[currentImageIndex].src;
  lightboxImage.alt = GALLERY_IMAGES[currentImageIndex].alt;
  lightbox.removeAttribute('hidden');
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Mover foco al botón cerrar para accesibilidad de teclado
  requestAnimationFrame(() => lightboxClose.focus());
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  // Esperar animación antes de ocultar
  setTimeout(() => {
    lightbox.setAttribute('hidden', '');
    lightboxImage.src = '';
    lightboxImage.alt = '';
    // Devolver el foco al elemento que abrió el lightbox
    if (lastFocusedElement) lastFocusedElement.focus();
  }, 200);
}

function showImage(index) {
  currentImageIndex = (index + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
  lightboxImage.src = GALLERY_IMAGES[currentImageIndex].src;
  lightboxImage.alt = GALLERY_IMAGES[currentImageIndex].alt;
}

// Event listeners
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => showImage(currentImageIndex - 1));
lightboxNext.addEventListener('click', () => showImage(currentImageIndex + 1));

// Cerrar al click en el backdrop
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Navegación por teclado
document.addEventListener('keydown', (e) => {
  if (lightbox.hasAttribute('hidden')) return;

  switch (e.key) {
    case 'Escape':
      closeLightbox();
      break;
    case 'ArrowLeft':
      showImage(currentImageIndex - 1);
      break;
    case 'ArrowRight':
      showImage(currentImageIndex + 1);
      break;
  }
});
