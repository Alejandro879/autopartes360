import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import { DIRECCION } from '../config';

// BORRADOR: revisar y completar con la historia real de la empresa.
export default function About() {
  return (
    <>
      <PageMeta titulo="Nosotros" descripcion="Autopartes360: repuestos automotrices en Santiago de Chile." />
      <PageBanner titulo="Nosotros" migas={[{ texto: 'Nosotros' }]} />
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-5 text-gray-700 leading-relaxed">
        <p>En Autopartes360 vendemos repuestos para vehículos CHEVROLET, CHERY, MG, MAXUS, CHANGAN y FOTON.</p>
        <p>Puedes revisar el catálogo, armar tu pedido y enviarlo por WhatsApp. Por ese mismo medio confirmamos compatibilidad, stock, pago y entrega.</p>
        <p>Estamos en {DIRECCION}.</p>
        <p className="flex flex-wrap gap-3 pt-4">
          <Link to="/catalogo" className="bg-primary text-white px-6 py-3 rounded font-semibold">Ver catálogo</Link>
          <Link to="/contacto" className="bg-black text-white px-6 py-3 rounded font-semibold">Contáctanos</Link>
        </p>
      </div>
    </>
  );
}
