import React, { forwardRef } from 'react';
import { ShoppingCart } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const FeaturedProducts = forwardRef(({ products, searchTerm, selectedBrand, selectedCategory, onBrandChange, onCategoryChange }, ref) => {
  const brands = ['Todos', 'CHERY', 'MG', 'FOTON', 'MAXUS', 'CHANGAN', 'CHEVROLET'];
  const categories = ['Todas', 'Filtros', 'Frenos', 'Amortiguadores', 'Lubricantes', 'Baterías', 'Transmisión', 'Iluminación', 'Accesorios', 'Neumáticos', 'Motor'];

  // Filtrar por marca
  let filteredProducts = selectedBrand === 'Todos'
    ? products
    : products.filter(p => p.brand === selectedBrand);

  // Filtrar por categoría
  if (selectedCategory && selectedCategory !== 'Todas') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }

  // Filtrar por término de búsqueda
  if (searchTerm && searchTerm.length > 0) {
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  return (
    <section ref={ref} className="bg-gray-50 py-12 md:py-16 px-4">
      <div className="container mx-auto">
        {/* Título y filtros */}
        <motion.div
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3">
            Productos Destacados
          </h2>
          <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
            Los mejores repuestos para tu vehículo
          </p>

          {/* Filtros por marca */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-4">
            {brands.map((brand, index) => (
              <motion.button
                key={brand}
                onClick={() => onBrandChange(brand)}
                className={`px-4 md:px-6 py-2 rounded-full font-medium transition-all text-sm md:text-base ${selectedBrand === brand
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {brand}
              </motion.button>
            ))}
          </div>

          {/* Filtros por categoría */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full font-medium transition-all text-xs md:text-sm ${selectedCategory === category
                  ? 'bg-[#e51b20] text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Mensaje si no hay resultados */}
        {filteredProducts.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-500 text-base md:text-lg">
              No se encontraron productos
              {searchTerm && ` para "${searchTerm}"`}
              {selectedBrand !== 'Todos' && ` en la marca ${selectedBrand}`}
              {selectedCategory !== 'Todas' && ` en la categoría ${selectedCategory}`}
            </p>
          </motion.div>
        )}

        {/* Grid de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              {/* Imagen del producto */}
              <div className="relative overflow-hidden bg-gray-100">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width="300"
                  height="300"
                  className="w-full h-48 md:h-64 object-contain p-4 md:p-6"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs md:text-sm font-semibold"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                </motion.div>
              </div>

              {/* Información del producto */}
              <div className="p-4 md:p-6">
                <div className="text-xs text-gray-500 font-medium mb-2">
                  {product.brand}
                </div>
                <h3 className="text-gray-900 font-semibold mb-3 text-base md:text-lg min-h-[2.5rem] md:min-h-[3rem] line-clamp-2">
                  {product.name}
                </h3>

                {/* Precios */}
                <div className="flex items-center gap-2 md:gap-3 mb-4">
                  <span className="text-gray-400 line-through text-xs md:text-sm">
                    ${product.oldPrice.toLocaleString('es-CL')}
                  </span>
                  <motion.span
                    className="text-primary text-xl md:text-2xl font-bold"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    ${product.price.toLocaleString('es-CL')}
                  </motion.span>
                </div>

                {/* Botón agregar al carrito */}
                <motion.a
                  className='block w-full'
                  href={`https://wa.me/56956409527?text=Estoy%20interesado%20en%20el%20producto%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button className="w-full bg-dark hover:bg-primary text-white py-2.5 md:py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-sm md:text-base">
                    <ShoppingCart size={18} />
                    Agregar al Carrito
                  </button>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

FeaturedProducts.displayName = 'FeaturedProducts';

export default FeaturedProducts;
