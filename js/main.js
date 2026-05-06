// ===========================
// ARCHIVO PRINCIPAL
// ===========================

console.log('🌸 GASU NAILS Landing Page cargada correctamente');

// Verificar que el DOM está cargado
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Página lista');

  // Agregar meta tags dinámicos
  const ogImage = document.createElement('meta');
  ogImage.setAttribute('property', 'og:image');
  ogImage.content = 'https://gasunails.com/images/og-image.jpg';
  document.head.appendChild(ogImage);

  // Analytics (si es necesario en el futuro)
  // window.dataLayer = window.dataLayer || [];

  // Verificar conexión a internet
  if (!navigator.onLine) {
    console.warn('⚠️ Sin conexión a internet');
  }
});

// Manejo de errores global
window.addEventListener('error', (e) => {
  console.error('Error:', e.error);
});

// Prefetch de recursos importantes
function prefetchResources() {
  const links = [
    'https://fonts.googleapis.com',
    'https://cdnjs.cloudflare.com',
    'https://cdn.jsdelivr.net'
  ];

  links.forEach(url => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  });
}

prefetchResources();

// Performance monitoring
if (window.performance && window.performance.timing) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log('⏱️ Tiempo de carga:', pageLoadTime + 'ms');
    }, 0);
  });
}
