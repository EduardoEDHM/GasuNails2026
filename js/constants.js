// ===========================
// DATOS DEL SALÓN Y CONSTANTES
// ===========================

const SALON_INFO = {
  name: "GASU NAILS",
  phoneDisplay: "+52 56 4009 0366",
  phoneTel: "+525640090366",
  phoneWhatsApp: "525640090366",
  instagram: "https://www.instagram.com/gasunails/",
  address: "Calle Renacimiento 368, Local 2, San Bartolo Cahualtongo, Azcapotzalco, 02720 CDMX",
  googleMapsUrl: "https://maps.google.com/?q=Calle+Renacimiento+368+Azcapotzalco+CDMX",
  googleCalendarUrl: "https://calendar.google.com/calendar/u/0/r",
  hours: {
    weekday: "10:00 AM - 7:00 PM",
    saturday: "10:00 AM - 6:00 PM",
    sunday: "11:00 AM - 5:00 PM"
  }
};

const SERVICES = [
  {
    number: "01",
    icon: "fas fa-spa",
    name: "Manicura Básica",
    description: "Limpieza, corte y esmaltado de uñas con los colores más trendy de temporada.",
    price: "$350"
  },
  {
    number: "02",
    icon: "fas fa-star",
    name: "Manicura Francesa",
    description: "Diseño clásico francés con acabado duradero, elegante y atemporal.",
    price: "$400"
  },
  {
    number: "03",
    icon: "fas fa-leaf",
    name: "Pedicura Completa",
    description: "Tratamiento integral para pies con exfoliación, hidratación profunda y esmaltado.",
    price: "$450"
  },
  {
    number: "04",
    icon: "fas fa-gem",
    name: "Uñas Acrílicas",
    description: "Extensión y decorado de uñas acrílicas con diseños exclusivos a tu medida.",
    price: "$550"
  },
  {
    number: "05",
    icon: "fas fa-tint",
    name: "Gel Semipermanente",
    description: "Esmaltado en gel con acabado espejo y duración de hasta 3 semanas.",
    price: "$500"
  },
  {
    number: "06",
    icon: "fas fa-palette",
    name: "Nail Art Personalizado",
    description: "Diseños únicos y personalizados. Trae tu referencia, lo hacemos realidad.",
    price: "Consultar"
  }
];

const TESTIMONIALS = [
  {
    name: "María García",
    rating: 5,
    text: "Excelente servicio, las chicas son muy profesionales y atentas. Mis uñas quedaron hermosas y perfectas. ¡Definitivamente volveré!"
  },
  {
    name: "Sofía López",
    rating: 5,
    text: "La mejor experiencia en un salón de uñas. Personal amable, limpio y con los mejores diseños. Totalmente recomendado."
  },
  {
    name: "Andrea Martínez",
    rating: 5,
    text: "Me encanta este lugar. Siempre me atienden con una sonrisa y los resultados son impecables. ¡Mis uñas cada semana!"
  },
  {
    name: "Laura Rodríguez",
    rating: 5,
    text: "Profesionales de verdad. Muy cuidadosas con cada detalle y siempre atatentas a lo que quieres. Muy recomendado."
  },
  {
    name: "Diana Fernández",
    rating: 5,
    text: "El mejor salón de la zona. Precios justos, trabajo de calidad y atención que enamora. ¡A volver siempre!"
  },
  {
    name: "Catalina Ruiz",
    rating: 5,
    text: "Simplemente perfecto. Desde que entras te atienden con profesionalismo. Mis uñas quedaron espectaculares."
  }
];

// Horarios de agendamiento por día (0=Dom, 1=Lun ... 6=Sáb)
// null = CERRADO | { start, end } en horas 24h (end exclusivo)
const BOOKING_HOURS = {
  0: null,                    // Domingo: CERRADO
  1: { start: 10, end: 19 }, // Lunes: 10am–7pm
  2: { start: 10, end: 19 }, // Martes: 10am–7pm
  3: { start: 10, end: 19 }, // Miércoles: 10am–7pm
  4: { start: 10, end: 19 }, // Jueves: 10am–7pm
  5: { start: 10, end: 19 }, // Viernes: 10am–7pm
  6: { start: 10, end: 15 }  // Sábado: 10am–3pm
};

// Imágenes de ejemplo para la galería (placeholder)
const GALLERY_IMAGES = [
  {
    src: "assets/gallery1.png", 
    alt: "Diseño de uñas 1"
  },
  {
    src: "assets/gallery2.png", 
    alt: "Diseño de uñas 2"
  },
  {
    src: "assets/gallery3.png", 
    alt: "Diseño de uñas 3"
  },
  {
    src: "assets/gallery4.png", 
    alt: "Diseño de uñas 4"
  },
  {
    src: "assets/gallery5.png", 
    alt: "Diseño de uñas 5"
  },
  {
    src: "assets/gallery6.png", 
    alt: "Diseño de uñas 6"
  },
  {
    src: "assets/gallery7.png", 
    alt: "Diseño de uñas 7"
  },
  {
    src: "assets/gallery8.png", 
    alt: "Diseño de uñas 8"
  },
  {
    src: "assets/gallery9.png", 
    alt: "Diseño de uñas 9"
  }
];
