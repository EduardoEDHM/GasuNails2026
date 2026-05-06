// ===========================
// FLOATING CHAT BUTTON
// ===========================

const floatingChat = document.getElementById('floating-chat');
const floatingChatBtn = document.getElementById('floating-chat-btn');
const floatingChatMenu = document.getElementById('floating-chat-menu');

// Toggle menu con aria-expanded
floatingChatBtn.addEventListener('click', () => {
  const isOpen = floatingChat.classList.toggle('active');
  floatingChatBtn.setAttribute('aria-expanded', String(isOpen));
});

// Cerrar menu al hacer click en una opción
document.querySelectorAll('.chat-option').forEach(option => {
  option.addEventListener('click', () => {
    floatingChat.classList.remove('active');
  });
});

// Cerrar menu al hacer click fuera
document.addEventListener('click', (e) => {
  if (!floatingChat.contains(e.target)) {
    floatingChat.classList.remove('active');
  }
});

// Generar URLs de chat
function generateChatLinks() {
  const message = encodeURIComponent('Hola GASU NAILS, me gustaría agendar una cita para manicura.');
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.href = `https://wa.me/${SALON_INFO.phoneWhatsApp}?text=${message}`;
  });

  document.querySelectorAll('a[href*="calendar.google"]').forEach((link) => {
    link.href = SALON_INFO.googleCalendarUrl;
  });

  document.querySelectorAll('a[href*="instagram"]').forEach((link) => {
    link.href = SALON_INFO.instagram;
  });
}

// Actualizar teléfono visible y enlaces tel: desde constantes
function updateSalonInfo() {
  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.href = `tel:${SALON_INFO.phoneTel}`;
    link.textContent = SALON_INFO.phoneDisplay;
  });
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  generateChatLinks();
  updateSalonInfo();
});
