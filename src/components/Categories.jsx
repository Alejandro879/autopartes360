import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Categories = forwardRef((props, ref) => {
  const categories = [
    {
      name: 'Filtros',
      iconurl: 'repuestos/filtro.png',
      color: 'bg-blue-50',
    },
    {
      name: 'Frenos',
      iconurl: 'repuestos/freno.png',
      color: 'bg-red-50',
    },
    {
      name: 'Amortiguadores',
      iconurl: 'repuestos/amortiguadores.png',
      color: 'bg-purple-50',
    },
    {
      name: 'Lubricantes',
      iconurl: 'repuestos/aceite.png',
      color: 'bg-yellow-50',
    },
    {
      name: 'Baterías',
      iconurl: 'repuestos/baterias.png',
      color: 'bg-green-50',
    },
    {
      name: 'Transmisión',
      iconurl: 'repuestos/trasmision.avif',
      color: 'bg-orange-50',
    },
    {
      name: 'Iluminación',
      iconurl: 'repuestos/iluminacion.png',
      color: 'bg-pink-50',
    },
    {
      name: 'Accesorios',
      iconurl: 'repuestos/accesorio.png',
      color: 'bg-indigo-50',
    },
    {
      name: 'Neumáticos',
      iconurl: 'repuestos/neumaticos.png',
      color: 'bg-gray-50',
    },
    {
      name: 'Motor',
      iconurl: 'repuestos/motor.webp',
      color: 'bg-teal-50',
    },
  ];

  return (
    <section ref={ref} className="bg-white py-12 md:py-16 px-4">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3">
            Categorías Destacadas
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Encuentra los repuestos que necesitas por categoría
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              whileHover={{ y: -5 }}
            >
              <motion.div
                className={`${category.color} rounded-xl md:rounded-2xl p-4 md:p-8 text-center transition-all duration-300 hover:shadow-lg`}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="text-5xl mb-3 md:mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={category.iconurl}
                    alt={category.name}
                    loading="lazy"
                    width="48"
                    height="48"
                    className="mx-auto w-10 h-10 md:w-12 md:h-12"
                  />
                </motion.div>
                <h3 className="text-gray-800 font-semibold text-xs md:text-sm">
                  {category.name}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

Categories.displayName = 'Categories';

export default Categories;
