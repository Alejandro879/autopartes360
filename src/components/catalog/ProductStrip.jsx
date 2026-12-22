import ProductCard from './ProductCard';

export default function ProductStrip({ titulo, productos }) {
  if (productos.length === 0) return null;
  return (
    <section className="mt-12">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">{titulo}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
        {productos.map((p) => <ProductCard key={p.sku} product={p} />)}
      </div>
    </section>
  );
}
