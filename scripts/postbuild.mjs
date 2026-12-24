// GitHub Pages no reescribe rutas: se crea un HTML por cada ruta del sitemap
// (con su título y canonical) y un 404.html para el resto.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITIO = 'https://autopartes360.cl';
const leer = (ruta) => readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8');
const escapar = (v) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const base = leer('dist/index.html');
const productos = new Map(JSON.parse(leer('src/data/products.json')).map((p) => [`/producto/${p.slug}`, p.nombre]));
const rutas = [...leer('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(SITIO, ''));

const guardar = (archivo, html) => {
  const destino = new URL(`../dist/${archivo}`, import.meta.url);
  mkdirSync(new URL('.', destino), { recursive: true });
  writeFileSync(destino, html);
};

// Páginas personales: no van en el sitemap, pero deben abrir directo
for (const ruta of [...rutas.filter((r) => r !== '/'), '/carrito', '/pedidos', '/favoritos']) {
  let html = base.replace(/(<link rel="canonical" href=")[^"]*"/, `$1${SITIO}${ruta}"`);
  const nombre = productos.get(ruta);
  if (nombre) html = html.replace(/<title>.*?<\/title>/, () => `<title>${escapar(nombre)} | Autopartes360</title>`);
  // /marcas también es una carpeta de imágenes, así que necesita su index.html
  guardar(ruta === '/marcas' ? 'marcas/index.html' : `${ruta.slice(1)}.html`, html);
}
// Regalo: título, mensaje e imagen propios al compartir el enlace, y sin indexar
const TITULO_REGALO = 'Un regalo para ustedes 🎁';
const TEXTO_REGALO = 'Feliz Navidad, Albimar y Yehison. Con cariño, Luis Alejandro.';
const regalo = [
  [/(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*"/g, TITULO_REGALO],
  [/(<meta (?:(?:property|name)="(?:og|twitter):description"|name="description") content=")[^"]*"/g, TEXTO_REGALO],
  [/(<meta (?:property|name)="(?:og|twitter):image" content=")[^"]*"/g, `${SITIO}/og-regalo.jpg`],
  [/(<meta (?:property|name)="(?:og|twitter):url" content=")[^"]*"/g, `${SITIO}/regalo`],
  [/(<link rel="canonical" href=")[^"]*"/g, `${SITIO}/regalo`],
  [/(<meta name="robots" content=")[^"]*"/g, 'noindex, nofollow'],
].reduce((html, [patron, valor]) => html.replace(patron, `$1${valor}"`), base);
guardar('regalo.html', regalo.replace(/<title>.*?<\/title>/, `<title>${TITULO_REGALO}</title>`));
guardar('404.html', base);
console.log(`${rutas.length} rutas generadas`);
