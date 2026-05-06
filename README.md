# GASU NAILS - Landing Page

Landing page profesional para GASU NAILS, salón de manicura en Azcapotzalco, CDMX.

## 📋 Características

✨ **Diseño Moderno**
- Colores pastel con rosas fuertes para destacar
- Responsive (mobile, tablet, desktop)
- Efectos glassmorphism en navbar y floating button
- Pixel-perfect design

⚡ **Funcionalidades**
- Smooth scrolling con Lenis.js
- Animaciones al scroll (fade-in, slide)
- Lazy loading de imágenes
- Galería con lightbox interactivo
- Google Maps integrado
- Floating chat button con 3 opciones de agendamiento

📱 **Optimizado**
- SEO completo (meta tags, schema.org)
- Performance optimizado (Lighthouse score)
- Accesibilidad WCAG AA
- Mobile-first approach

## 🏗️ Estructura de Archivos

```
GASU-NAILS/
├── index.html              # Archivo principal
├── css/
│   ├── styles.css         # Estilos globales
│   ├── navbar.css         # Estilos navbar
│   ├── hero.css           # Estilos hero
│   ├── services.css       # Estilos servicios
│   ├── gallery.css        # Estilos galería
│   ├── testimonials.css   # Estilos testimonios
│   ├── location.css       # Estilos ubicación
│   ├── footer.css         # Estilos footer
│   └── floating-button.css # Estilos botón flotante
├── js/
│   ├── constants.js       # Datos del salón
│   ├── smooth-scroll.js   # Lenis smooth scroll
│   ├── navbar.js          # Funcionalidad navbar
│   ├── animations.js      # Animaciones y renderizado
│   ├── gallery.js         # Galería y lightbox
│   ├── floating-button.js # Botón flotante
│   └── main.js           # Archivo principal
├── images/
│   ├── logo.png
│   ├── hero/
│   └── gallery/           # Agrega tus fotos aquí
├── documents/
│   └── servicios.pdf      # Agrega el PDF aquí
└── README.md
```

## 🚀 Cómo Usar

### 1. **Actualizar Información del Salón**

Edita `js/constants.js` con los datos reales:

```javascript
const SALON_INFO = {
  name: "GASU NAILS",
  phone: "+52 55 XXXX-XXXX",
  phoneWhatsApp: "52XXXXXXXXXX",
  email: "tu@email.com",
  instagram: "https://instagram.com/tu-instagram",
  // ... más datos
};
```

### 2. **Agregar Imágenes de Galería**

Reemplaza las imágenes placeholder en `js/constants.js` con URLs de tus fotos:

```javascript
const GALLERY_IMAGES = [
  {
    src: "images/gallery/foto1.jpg",
    alt: "Diseño de uñas 1"
  },
  // ... más imágenes
];
```

### 3. **Descargar Servicios (PDF)**

1. Coloca tu PDF en la carpeta `documents/`
2. Actualiza `animations.js` con la ruta correcta:

```javascript
document.getElementById('download-services').addEventListener('click', () => {
  window.location.href = 'documents/servicios.pdf';
});
```

### 4. **Personalizar Servicios**

En `js/constants.js`, actualiza el array `SERVICES`:

```javascript
const SERVICES = [
  {
    name: "Tu Servicio",
    description: "Descripción...",
    price: "$XXX"
  },
  // ... más servicios
];
```

### 5. **Actualizar Testimonios**

En `js/constants.js`, modifica `TESTIMONIALS`:

```javascript
const TESTIMONIALS = [
  {
    name: "Nombre Cliente",
    rating: 5,
    text: "Comentario..."
  },
  // ... más testimonios
];
```

## 🎨 Personalización de Colores

En `css/styles.css`, modifica las variables CSS:

```css
:root {
  --color-primary: #e75480;        /* Rosa principal */
  --color-primary-dark: #d946a6;   /* Rosa oscura */
  --color-secondary: #f5d5d9;      /* Rosa pastel */
  --color-accent: #d946a6;         /* Acento */
  /* ... más colores */
}
```

## 📱 Responsive Design

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌐 Deployment

### Con Vercel (Recomendado)

1. Sube el código a GitHub
2. Conecta tu repositorio en Vercel
3. Vercel desplegará automáticamente

### Con GitHub Pages

1. Crea un repositorio público
2. Sube los archivos
3. Ve a Settings → Pages
4. Selecciona "Deploy from a branch"

### Con tu propio servidor

1. Sube todos los archivos vía FTP
2. Apunta tu dominio al servidor
3. ¡Listo!

## 📊 SEO

La página incluye:
- ✅ Meta tags completos
- ✅ Schema.org (JSON-LD)
- ✅ Open Graph tags
- ✅ Sitemap ready
- ✅ Semantic HTML

Para mejorar:
1. Crea un `sitemap.xml`
2. Envía a Google Search Console
3. Monitorea con Google Analytics

## 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsivo y moderno
- **JavaScript Vanilla**: Sin dependencias pesadas
- **Lenis.js**: Smooth scrolling
- **Font Awesome**: Iconos
- **Google Fonts**: Tipografía (Inter, Playfair Display)
- **Google Maps API**: Ubicación

## 📈 Performance

- Lighthouse Performance: > 80
- Lighthouse Accessibility: > 90
- Lighthouse SEO: > 90

## 📧 Contacto

Para soporte o cambios, contacta a:
- **WhatsApp**: +52 55 XXXX-XXXX
- **Email**: contacto@gasunails.com
- **Instagram**: @gasunails

## 📄 Licencia

Copyright © 2024 GASU NAILS. Todos los derechos reservados.

---

**Última actualización**: Junio 2024
**Versión**: 1.0.0
