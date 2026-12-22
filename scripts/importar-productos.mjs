// Convierte el Excel de productos en los JSON que usa la tienda.
// Uso: npm run importar -- "C:/ruta/autopartes360-productos.xlsx"
//
// IMPORTANTE: el repositorio y el JSON son públicos. Solo se exportan los campos
// escritos abajo: nunca costos, ganancias, bodega, código de barras ni stock mínimo.
import { writeFileSync } from 'node:fs';
import readXlsxFile from 'read-excel-file/node';

const SITIO = 'https://autopartes360.cl';
const MARCAS_VEHICULO = ['CHERY', 'MG', 'FOTON', 'MAXUS', 'CHANGAN', 'CHEVROLET'];

const archivo = process.argv[2];
if (!archivo) {
  console.error('Falta la ruta del Excel: npm run importar -- "ruta.xlsx"');
  process.exit(1);
}

const texto = (v) => (v === null || v === undefined ? '' : String(v)).replace(/\s+/g, ' ').trim();
const numero = (v) => Number(v) || 0;

export const slugify = (v) =>
  texto(v)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const CATEGORIAS = {
  'BALATA': 'Frenos',
  'PASTILLA': 'Frenos',
  'FRENOS': 'Frenos',
  'TERMOSTATO}': 'Termostato',
  'AIRE ACONDICIONADO': 'Aire acondicionado',
  'BOMBA AGUA': 'Bomba de agua',
  'BUJIA': 'Bujía',
  'CABLE BUJIA': 'Cable de bujía',
  'CARROCERIA': 'Carrocería',
  'CUERPO ACCELERACION': 'Cuerpo de aceleración',
  'DEPOSITO AGUA': 'Depósito de agua',
  'DEPOSITO HIDRAULICO': 'Depósito hidráulico',
  'DEPOSITO LIMPIA PARABRISA': 'Depósito limpiaparabrisas',
  'DIRECCION': 'Dirección',
  'DISCO FRENO': 'Disco de freno',
  'DISTRIBUCION': 'Distribución',
  'HOMOCINETICA': 'Homocinética',
  'MAZ RUEDA': 'Maza de rueda',
  'MOTOR PARTIDA': 'Motor de partida',
  'OPTICO': 'Óptico',
  'TUBERIA': 'Tubería',
  'VALVULA': 'Válvula',
};

const categoria = (v) => {
  const limpia = texto(v).toUpperCase();
  if (!limpia) return 'Otros';
  return CATEGORIAS[limpia] ?? limpia.charAt(0) + limpia.slice(1).toLowerCase();
};

// Une formas distintas de escribir el mismo modelo, sin mezclar versiones
const normalizarModelo = (marca, palabras) => {
  let m = palabras.filter((p, i) => p !== palabras[i - 1]).join(' ')
    .replace(/\b(TM|N|V)-(\d)/g, '$1$2')
    .replace(/\bPICKUP\b/g, 'PICK UP')
    .replace(/\bD-?MAX\b/g, 'D-MAX')
    .replace(/\bCROS\b/g, 'CROSS')
    .replace(/\bSKYN\b/g, 'SKIN')
    .replace(/\bOLED\b/g, 'OLD')
    .replace(/^GRAN(D)? TIGGO/, 'GRAND TIGGO')
    .replace(/^NEW (.+)$/, '$1 NEW')
    .replace(/(\b\d{3}\b)( \1)+/g, '$1');
  if (marca === 'MG') m = m.replace(/^MG (?=\S)/, '').replace(/^(\d)/, 'MG$1').replace(/^(GT|GS)$/, 'MG $1');
  return m === marca ? '' : m;
};

// "Chevrolet SAIL (2010-2015) 1.4 [nota interna]" -> marca, modelo y años
const compatibilidad = (bruto) => {
  const limpio = texto(bruto.replace(/\[[^\]]*\]?/g, ' '));
  if (!limpio) return null;
  const [primera, ...resto] = limpio.split(' ');
  const marca = primera.toUpperCase();
  const anios = limpio.match(/\((\d{4})\s*-\s*(\d{4})\)/);
  const modelo = [];
  for (const palabra of resto) {
    // El modelo termina al llegar a los años o a la cilindrada (1.5, 1400, 2.0L)
    if (palabra.startsWith('(') || /^\d\.\d/.test(palabra) || /^[1-9]\d00$/.test(palabra)) break;
    modelo.push(palabra.toUpperCase());
  }
  return {
    marca,
    // Algunas filas mezclan marcas ("Chery Foton Midi"): ese modelo no se lista
    modelo: MARCAS_VEHICULO.includes(modelo[0]) && modelo[0] !== marca ? '' : normalizarModelo(marca, modelo),
    desde: anios ? Number(anios[1]) : null,
    hasta: anios ? Number(anios[2]) : null,
    texto: limpio,
  };
};

const hoja = await readXlsxFile(archivo);
const filas = Array.isArray(hoja[0]) ? hoja : hoja[0].data;
const [cabecera, ...datos] = filas;
const columna = Object.fromEntries(cabecera.map((nombre, i) => [texto(nombre), i]));

for (const requerida of ['sku', 'nombre', 'precio_venta_clp', 'stock_total', 'estado']) {
  if (!(requerida in columna)) throw new Error(`Falta la columna "${requerida}" en el Excel`);
}

const slugs = new Set();
const productos = datos
  .filter((f) => texto(f[columna.sku]) && texto(f[columna.estado]).toLowerCase() === 'activo')
  .map((f) => {
    const campo = (nombre) => f[columna[nombre]];
    const sku = texto(campo('sku'));

    let slug = slugify(sku) || 'producto';
    for (let n = 2; slugs.has(slug); n += 1) slug = `${slugify(sku)}-${n}`;
    slugs.add(slug);

    const nombre = texto(campo('nombre')).replace(/^[|\s]+|[|\s]+$/g, '');
    const compatibilidades = texto(campo('compatibilidades'))
      .split(/\|(?![^[]*\])/)
      .map(compatibilidad)
      .filter(Boolean);

    const enNombre = MARCAS_VEHICULO.filter((m) => new RegExp(`\\b${m}\\b`, 'i').test(nombre));
    const enCompat = compatibilidades.map((c) => c.marca).filter((m) => MARCAS_VEHICULO.includes(m));

    const precio = Math.round(numero(campo('precio_venta_clp')));
    const descuento = numero(campo('porcentaje_descuento_venta'));
    const descripcion = texto(campo('descripcion'));
    const fecha = campo('fecha_creacion');

    return {
      sku,
      slug,
      nombre,
      descripcion: descripcion.length > 3 ? descripcion : '',
      categoria: categoria(campo('categoria')),
      marca: texto(campo('marca')),
      modelo: texto(campo('modelo')),
      medida: texto(campo('medida')),
      precio,
      descuento,
      precioFinal: Math.round(precio * (1 - descuento / 100)),
      stock: Math.max(0, Math.floor(numero(campo('stock_total')))),
      vehiculos: [...new Set([...enCompat, ...enNombre])],
      compatibilidades,
      imagenes: texto(campo('imagenes_urls'))
        .split('|')
        .map((u) => u.trim())
        .filter(Boolean),
      fecha: fecha instanceof Date ? fecha.toISOString().slice(0, 10) : texto(fecha).slice(0, 10),
    };
  });

// Jerarquía marca -> modelo -> años, solo con marcas que se venden
const vehiculos = {};
for (const marca of MARCAS_VEHICULO) {
  const modelos = {};
  for (const c of productos.flatMap((p) => p.compatibilidades)) {
    if (c.marca !== marca || !c.modelo) continue;
    modelos[c.modelo] ??= new Set();
    if (c.desde && c.hasta) {
      for (let a = c.desde; a <= c.hasta; a += 1) modelos[c.modelo].add(String(a));
    }
  }
  const nombres = Object.keys(modelos).sort((a, b) => a.localeCompare(b, 'es'));
  vehiculos[marca] = {
    models: nombres,
    years: Object.fromEntries(nombres.map((m) => [m, [...modelos[m]].sort()])),
  };
}

// Categorías ordenadas por cantidad de productos; "Otros" al final
const conteo = {};
for (const p of productos) conteo[p.categoria] = (conteo[p.categoria] ?? 0) + 1;
const categorias = Object.entries(conteo)
  .sort(([a, na], [b, nb]) => (a === 'Otros') - (b === 'Otros') || nb - na)
  .map(([name, total]) => ({ name, total }));

const rutas = [
  '/',
  '/catalogo',
  '/marcas',
  ...MARCAS_VEHICULO.map((m) => `/marcas/${m.toLowerCase()}`),
  '/nosotros',
  '/contacto',
  '/terminos',
  '/privacidad',
  ...productos.map((p) => `/producto/${p.slug}`),
];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...rutas.map((r) => `  <url><loc>${SITIO}${r}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

const escribir = (ruta, contenido) => writeFileSync(new URL(`../${ruta}`, import.meta.url), contenido);
escribir('src/data/products.json', `${JSON.stringify(productos)}\n`);
escribir('src/data/vehicleHierarchy.json', `${JSON.stringify(vehiculos, null, 2)}\n`);
escribir('src/data/categories.json', `${JSON.stringify(categorias, null, 2)}\n`);
escribir('public/sitemap.xml', sitemap);

console.log(`${productos.length} productos, ${categorias.length} categorías`);
console.log(`Con imagen: ${productos.filter((p) => p.imagenes.length).length}; sin stock: ${productos.filter((p) => !p.stock).length}`);
console.log(Object.entries(vehiculos).map(([m, v]) => `${m}: ${v.models.length} modelos`).join(', '));
