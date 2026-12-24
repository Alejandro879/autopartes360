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
// Regalo: título propio al compartir el enlace y sin indexar
guardar('regalo.html', base
  .replace(/<title>.*?<\/title>/, '<title>Un regalo para ustedes 🎁</title>')
  .replace(/(<meta property="og:title" content=")[^"]*"/, '$1Un regalo para ustedes 🎁"')
  .replace(/(<meta name="robots" content=")[^"]*"/, '$1noindex, nofollow"')
  .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${SITIO}/regalo"`));
guardar('404.html', base);
console.log(`${rutas.length} rutas generadas`);
