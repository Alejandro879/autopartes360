import { Link, Navigate, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import ProductCatalog from '../components/catalog/ProductCatalog';
import { MARCAS } from '../config';

export function Brands() {
  return (
    <>
      <PageMeta titulo="Marcas" descripcion="Repuestos por marca de vehículo: CHEVROLET, CHERY, MG, MAXUS, CHANGAN y FOTON." />
      <PageBanner titulo="Nuestras marcas" migas={[{ texto: 'Marcas' }]} />
      <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {MARCAS.map((m, i) => (
          <Link key={m.nombre} to={`/marcas/${m.nombre.toLowerCase()}`} style={{ animationDelay: `${i * 60}ms` }} className="animate-rise border border-gray-200 hover:border-primary rounded-xl p-6 flex flex-col items-center transition hover:-translate-y-1 hover:shadow-lg">
            <img src={m.logo} alt={m.nombre} className="w-full h-28 object-contain" />
            <span className="mt-3 font-semibold text-gray-800">Repuestos {m.nombre}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

export function Brand() {
  const { marca } = useParams();
  const actual = MARCAS.find((m) => m.nombre === marca.toUpperCase());
  if (!actual) return <Navigate to="/marcas" replace />;

  return (
    <>
      <PageMeta titulo={`Repuestos ${actual.nombre}`} descripcion={`Repuestos para vehículos ${actual.nombre} en Chile. Pide por WhatsApp.`} />
      <PageBanner titulo={`Repuestos ${actual.nombre}`} migas={[{ texto: 'Marcas', to: '/marcas' }, { texto: actual.nombre }]} />
      <ProductCatalog key={actual.nombre} marcaFija={actual.nombre} />
    </>
  );
}
