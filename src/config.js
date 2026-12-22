export const WHATSAPP = '56956409527';
export const TELEFONO = '+56 9 5640 9527';
export const EMAIL = 'info@autopartes360.cl';
export const DIRECCION = 'Manuel Antonio Tocornal 745, Santiago Centro, Chile';
export const MAPA_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d832.2151929422472!2d-70.63998053043981!3d-33.4529336983368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c57188f62585%3A0xdb26ec3e7f226316!2sManuel%20Antonio%20Tocornal%20745%2C%208320000%20Santiago%2C%20Regi%C3%B3n%20Metropolitana%2C%20Chile!5e0!3m2!1ses!2sus!4v1764443310164!5m2!1ses!2sus';
export const INSTAGRAM_URL = 'https://www.instagram.com/autopartes360.cl/';
export const IMAGENES_URL = import.meta.env.VITE_IMAGES_URL || 'https://backend.drivy.sariely.com';

// Horario publicado en la ficha de Google del negocio
export const HORARIO = [
  ['Lunes a viernes', '10:00 a 18:00'],
  ['Sábado', '10:00 a 15:30'],
  ['Domingo', 'Cerrado'],
];

export const MARCAS = [
  { nombre: 'CHEVROLET', logo: '/marcas/negro/chevrolet.png' },
  { nombre: 'CHERY', logo: '/marcas/negro/chery.png' },
  { nombre: 'MG', logo: '/marcas/negro/mg.png' },
  { nombre: 'MAXUS', logo: '/marcas/negro/maxus.png' },
  { nombre: 'CHANGAN', logo: '/marcas/negro/changan.png' },
  { nombre: 'FOTON', logo: '/marcas/negro/foton.png' },
];

export const formatCLP = (valor) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(valor);

export const whatsappUrl = (mensaje) =>
  `https://wa.me/${WHATSAPP}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;
