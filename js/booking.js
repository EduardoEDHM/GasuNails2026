// ===========================
// SISTEMA DE AGENDAMIENTO
// ===========================

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const DAY_ABBR = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

let bState = {
  year: null,
  month: null,
  selectedDate: null,
  selectedHour: null
};

function initState() {
  const now = new Date();
  bState.year = now.getFullYear();
  bState.month = now.getMonth();
  bState.selectedDate = null;
  bState.selectedHour = null;
}

// ── Renderizar calendario ─────────────────────────────────────────────────────

function renderCalendar() {
  const { year, month, selectedDate } = bState;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  document.getElementById('cal-month-label').textContent =
    `${MONTH_NAMES[month]} ${year}`;

  const grid = document.getElementById('cal-grid');

  // Cabeceras de días
  let html = DAY_ABBR.map(d => `<div class="cal-header-cell">${d}</div>`).join('');

  // Celdas vacías antes del primer día
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  for (let i = 0; i < firstDayOfWeek; i++) {
    html += '<div class="cal-cell empty"></div>';
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dow = date.getDay();
    const isPast = date < today;
    const isClosed = BOOKING_HOURS[dow] === null;
    const isToday = date.getTime() === today.getTime();
    const isSelected =
      selectedDate &&
      selectedDate.getFullYear() === year &&
      selectedDate.getMonth() === month &&
      selectedDate.getDate() === day;

    const disabled = isPast || isClosed;

    const cls = [
      'cal-cell',
      disabled ? 'disabled' : 'available',
      isToday && !disabled ? 'today' : '',
      isSelected ? 'selected' : ''
    ].filter(Boolean).join(' ');

    html += `<div
      class="${cls}"
      ${!disabled ? `data-day="${day}" tabindex="0"` : 'aria-disabled="true"'}
    >${day}</div>`;
  }

  grid.innerHTML = html;

  // Listeners en días disponibles
  grid.querySelectorAll('.cal-cell.available').forEach(cell => {
    cell.addEventListener('click', () => selectDay(+cell.dataset.day));
    cell.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectDay(+cell.dataset.day);
      }
    });
  });

  // Botón "mes anterior" bloqueado si ya estamos en el mes actual o antes
  const prevBtn = document.getElementById('cal-prev');
  prevBtn.disabled =
    year < today.getFullYear() ||
    (year === today.getFullYear() && month <= today.getMonth());
}

// ── Seleccionar día ───────────────────────────────────────────────────────────

function selectDay(day) {
  bState.selectedDate = new Date(bState.year, bState.month, day);
  bState.selectedHour = null;
  renderCalendar();
  renderTimeSlots();
  syncConfirmBtn();
}

// ── Renderizar horarios disponibles ──────────────────────────────────────────

function renderTimeSlots() {
  const { selectedDate } = bState;
  const timesSection = document.getElementById('booking-times');
  const timesGrid = document.getElementById('times-grid');

  if (!selectedDate) {
    timesSection.hidden = true;
    return;
  }

  const hours = BOOKING_HOURS[selectedDate.getDay()];
  if (!hours) {
    timesSection.hidden = true;
    return;
  }

  timesSection.hidden = false;

  let html = '';
  for (let h = hours.start; h < hours.end; h++) {
    const ampm = h < 12 ? 'AM' : 'PM';
    const display = h === 12 ? '12:00 PM' : h < 12 ? `${h}:00 AM` : `${h - 12}:00 PM`;
    html += `<button type="button" class="time-slot" data-hour="${h}">${display}</button>`;
  }

  timesGrid.innerHTML = html;

  timesGrid.querySelectorAll('.time-slot').forEach(btn => {
    btn.addEventListener('click', () => {
      timesGrid.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      bState.selectedHour = +btn.dataset.hour;
      syncConfirmBtn();
    });
  });
}

// ── Estado del botón confirmar ────────────────────────────────────────────────

function syncConfirmBtn() {
  const name  = document.getElementById('booking-name').value.trim();
  const phone = document.getElementById('booking-phone').value.trim();
  const btn   = document.getElementById('booking-confirm-btn');
  btn.disabled = !(name && phone && bState.selectedDate && bState.selectedHour !== null);
}

// ── Generar URL de Google Calendar ───────────────────────────────────────────

function buildGCalUrl(name, phone, date, hour) {
  const pad  = n => String(n).padStart(2, '0');
  const y    = date.getFullYear();
  const m    = pad(date.getMonth() + 1);
  const d    = pad(date.getDate());
  const hEnd = hour + 1;
  const start = `${y}${m}${d}T${pad(hour)}0000`;
  const end   = `${y}${m}${d}T${pad(hEnd)}0000`;

  const params = new URLSearchParams({
    action:   'TEMPLATE',
    text:     `Cita Gasu Nails - ${name}`,
    dates:    `${start}/${end}`,
    details:  `Teléfono: ${phone}\n\nSalón: GASU NAILS\nCalle Renacimiento 368, Local 2, Azcapotzalco, CDMX`,
    location: 'Calle Renacimiento 368, Local 2, Azcapotzalco, CDMX'
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// ── Confirmar cita ────────────────────────────────────────────────────────────

function confirmBooking() {
  const name  = document.getElementById('booking-name').value.trim();
  const phone = document.getElementById('booking-phone').value.trim();
  const { selectedDate, selectedHour } = bState;

  // Guardar en localStorage
  const saved = JSON.parse(localStorage.getItem('gasuNailsBookings') || '[]');
  saved.push({ name, phone, date: selectedDate.toISOString(), hour: selectedHour, at: new Date().toISOString() });
  localStorage.setItem('gasuNailsBookings', JSON.stringify(saved));

  // Abrir Google Calendar
  window.open(buildGCalUrl(name, phone, selectedDate, selectedHour), '_blank', 'noopener,noreferrer');

  // Mostrar confirmación
  document.getElementById('booking-confirm-btn').hidden = true;
  document.getElementById('booking-success').hidden = false;

  // Cerrar modal tras 3 s
  setTimeout(closeBookingModal, 3000);
}

// ── Abrir / cerrar modal ──────────────────────────────────────────────────────

function openBookingModal() {
  const modal = document.getElementById('booking-modal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  // Reset
  initState();
  renderCalendar();
  document.getElementById('booking-times').hidden   = true;
  document.getElementById('booking-confirm-btn').hidden  = false;
  document.getElementById('booking-confirm-btn').disabled = true;
  document.getElementById('booking-success').hidden = true;
  document.getElementById('booking-name').value  = '';
  document.getElementById('booking-phone').value = '';

  // Foco inicial para accesibilidad
  document.getElementById('booking-name').focus();
}

function closeBookingModal() {
  document.getElementById('booking-modal').hidden = true;
  document.body.style.overflow = '';
}

// ── Inicializar listeners ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('booking-close').addEventListener('click', closeBookingModal);
  document.getElementById('booking-overlay').addEventListener('click', closeBookingModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !document.getElementById('booking-modal').hidden) {
      closeBookingModal();
    }
  });

  // Navegación del calendario
  document.getElementById('cal-prev').addEventListener('click', () => {
    bState.month--;
    if (bState.month < 0) { bState.month = 11; bState.year--; }
    bState.selectedDate = null;
    bState.selectedHour = null;
    renderCalendar();
    document.getElementById('booking-times').hidden = true;
    syncConfirmBtn();
  });

  document.getElementById('cal-next').addEventListener('click', () => {
    bState.month++;
    if (bState.month > 11) { bState.month = 0; bState.year++; }
    bState.selectedDate = null;
    bState.selectedHour = null;
    renderCalendar();
    document.getElementById('booking-times').hidden = true;
    syncConfirmBtn();
  });

  // Validar formulario en tiempo real
  document.getElementById('booking-name').addEventListener('input', syncConfirmBtn);
  document.getElementById('booking-phone').addEventListener('input', syncConfirmBtn);

  // Confirmar cita
  document.getElementById('booking-confirm-btn').addEventListener('click', confirmBooking);
});
