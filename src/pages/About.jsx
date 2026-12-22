import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Search, ShoppingCart, Truck } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import Categories from '../components/Categories';
import BrandStrip from '../components/BrandStrip';
import { DIRECCION, HORARIO, INSTAGRAM_URL, MAPA_URL, TELEFONO, whatsappUrl } from '../config';

// Datos tomados de la ficha de Google, Instagram y Facebook del negocio
const DESTACADOS = [
  [Search, 'Repuestos para tu auto', 'Especialistas en vehículos chinos y Chevrolet: repuestos nuevos y garantizados.'],
  [Truck, 'Envíos a todo Chile', 'Despachamos a todo el país. Envío gratis sobre $100.000.'],
  [MapPin, 'Tienda en Santiago', 'Visítanos o retira tu pedido en Santiago Centro.'],
];

const PASOS = [
  [Search, 'Busca tu repuesto', 'Filtra por marca, modelo y año, o busca por nombre o SKU.'],
  [ShoppingCart, 'Arma tu pedido', 'Agrega al carrito y elige retiro en tienda o despacho.'],
  [MessageCircle, 'Envíalo por WhatsApp', 'Confirmamos compatibilidad, stock, pago y entrega.'],
];

function Tarjetas({ items, numeradas = false }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      {items.map((
        // eslint-disable-next-line no-unused-vars
        [Icono, titulo, texto], i,
      ) => (
        <div key={titulo} style={{ animationDelay: `${i * 80}ms` }}
          className="animate-rise rounded-xl border border-gray-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
          <span className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-50 text-primary flex items-center justify-center">
            <Icono className="w-7 h-7" />
          </span>
          <h3 className="font-bold text-gray-900 mb-2">{numeradas && `${i + 1}. `}{titulo}</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{texto}</p>
        </div>
      ))}
    </div>
  );
}

const titulo = 'text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8';

export default function About() {
  return (
    <>
      <PageMeta titulo="Nosotros" descripcion="Autopartes360: repuestos para vehículos chinos y Chevrolet en Santiago, con envíos a todo Chile." />
      <PageBanner titulo="Nosotros" migas={[{ texto: 'Nosotros' }]} />

      <section className="max-w-6xl mx-auto px-4 py-10 md:py-14">
        <div className="max-w-3xl mx-auto text-center mb-10 animate-rise">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Somos <span className="text-primary">Autopartes360</span></h2>
          <p className="text-gray-600 md:text-lg leading-relaxed">
            Nos especializamos en la venta de repuestos automotrices para vehículos chinos y Chevrolet:
            CHERY, MG, CHANGAN, FOTON, MAXUS y CHEVROLET. Atendemos en nuestra tienda de Santiago Centro
            y enviamos a todo Chile.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link to="/catalogo" className="btn-primary">Ver catálogo</Link>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">Síguenos en Instagram</a>
          </div>
        </div>
        <Tarjetas items={DESTACADOS} />
      </section>

      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
          <h2 className={titulo}>Cómo comprar</h2>
          <Tarjetas items={PASOS} numeradas />
        </div>
      </section>

      <BrandStrip />
      <Categories />

      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">Visítanos</h2>
            <p className="flex gap-3 text-gray-700 mb-5"><MapPin className="w-5 h-5 shrink-0 text-primary" /> {DIRECCION}</p>
            <div className="flex gap-3 text-gray-700">
              <Clock className="w-5 h-5 shrink-0 text-primary" />
              <dl className="flex-1 max-w-sm divide-y divide-gray-200">
                {HORARIO.map(([dia, horas]) => (
                  <div key={dia} className="flex justify-between gap-4 py-2 first:pt-0">
                    <dt>{dia}</dt>
                    <dd className="font-semibold">{horas}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="text-xs text-gray-500 mt-2">En festivos el horario puede variar.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary">WhatsApp {TELEFONO}</a>
              <Link to="/contacto" className="btn-dark">Contáctanos</Link>
            </div>
          </div>
          <iframe title="Ubicación de Autopartes360" src={MAPA_URL} className="w-full h-72 lg:h-full min-h-[18rem] rounded-xl border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}
