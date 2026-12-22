import PageBanner from '../components/PageBanner';
import PageMeta from '../components/PageMeta';
import ProductCatalog from '../components/catalog/ProductCatalog';

export default function Catalog() {
  return (
    <>
      <PageMeta titulo="Catálogo de Repuestos" descripcion="Repuestos para CHERY, MG, FOTON, MAXUS, CHANGAN y CHEVROLET. Pide por WhatsApp." />
      <PageBanner titulo="Productos" migas={[{ texto: 'Catálogo' }]} />
      <ProductCatalog />
    </>
  );
}
