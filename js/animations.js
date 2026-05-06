// ===========================
// ANIMACIONES AL SCROLL
// ===========================

const observerOptions = {
  threshold: 0.08,
  rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Renderizar servicios — tarjetas numeradas con ícono
function renderServices() {
  const servicesGrid = document.getElementById('services-grid');
  servicesGrid.innerHTML = SERVICES.map((service) => `
    <div class="service-card" role="listitem">
      <span class="service-number" aria-hidden="true">${service.number}</span>
      <div class="service-icon-wrap" aria-hidden="true">
        <i class="${service.icon}"></i>
      </div>
      <h3 class="service-name">${service.name}</h3>
      <p class="service-description">${service.description}</p>
      <span class="service-price">${service.price}</span>
    </div>
  `).join('');

  document.querySelectorAll('.service-card').forEach(card => observer.observe(card));
}

// Renderizar galería — con overlay "Ver"
function renderGallery() {
  const galleryGrid = document.getElementById('gallery-grid');
  galleryGrid.innerHTML = GALLERY_IMAGES.map((image, index) => `
    <div class="gallery-item" data-index="${index}" role="listitem" tabindex="0" aria-label="Ver imagen: ${image.alt}">
      <img src="${image.src}" alt="${image.alt}" loading="lazy">
      <div class="gallery-overlay" aria-hidden="true">
        <div class="gallery-overlay-inner">
          <i class="fas fa-expand-alt"></i>
          Ver
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.gallery-item').forEach(item => observer.observe(item));
}

// Renderizar testimonios — con comilla decorativa y footer de autor
function renderTestimonials() {
  const testimonialsGrid = document.getElementById('testimonials-grid');
  testimonialsGrid.innerHTML = TESTIMONIALS.map((testimonial) => {
    const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);
    const initial = testimonial.name.charAt(0).toUpperCase();
    return `
      <div class="testimonial-card" role="listitem">
        <span class="quote-mark" aria-hidden="true">❝</span>
        <p class="testimonial-text">${testimonial.text}</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar" aria-hidden="true">${initial}</div>
          <div class="testimonial-meta">
            <span class="testimonial-name">${testimonial.name}</span>
            <div class="testimonial-stars" aria-label="${testimonial.rating} de 5 estrellas">${stars}</div>
          </div>
          <div class="google-badge" aria-label="Reseña de Google">
            <i class="fab fa-google" aria-hidden="true"></i>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.testimonial-card').forEach(card => observer.observe(card));
}

// Inicializar renderizado
document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderGallery();
  renderTestimonials();
});

// Botón descargar servicios
document.getElementById('download-services').addEventListener('click', () => {
  alert('El archivo PDF de servicios y precios estará disponible pronto. Por favor, contacta al salón para más información.');
});

// Botón agendar en hero → abre el menú flotante
document.getElementById('hero-cta').addEventListener('click', () => {
  document.getElementById('floating-chat-btn').click();
});
