import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const Deals = () => {
  const brandLogos = [
    { name: 'CHERY', image: 'marcas/chery.png' },
    { name: 'MG', image: 'marcas/mg.png' },
    { name: 'FOTON', image: 'marcas/foton.png' },
    { name: 'MAXUS', image: 'marcas/maxus.png' },
    { name: 'CHANGAN', image: 'marcas/changan.png' },
    { name: 'CHEVROLET', image: 'marcas/chevrolet.png' },
  ];

  return (
    <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-12 md:py-16 px-4">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3">
            Ofertas de la Semana
          </h2>
          <p className="text-gray-300 text-sm md:text-base">
            Aprovecha los mejores descuentos en autopartes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
          {/* Tarjeta de oferta destacada */}
          <motion.div
            className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-2xl"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
              <div>
                <motion.span
                  className="inline-block bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  Oferta Especial
                </motion.span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
                  Hasta 50% OFF
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-sm text-gray-600 mb-1">Termina en:</div>
                <div className="flex gap-2">
                  <motion.div
                    className="bg-primary text-white px-2 md:px-3 py-2 rounded-lg text-center min-w-[3rem]"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="text-lg md:text-xl font-bold">03</div>
                    <div className="text-xs">Días</div>
                  </motion.div>
                  <motion.div
                    className="bg-primary text-white px-2 md:px-3 py-2 rounded-lg text-center min-w-[3rem]"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="text-lg md:text-xl font-bold">12</div>
                    <div className="text-xs">Hrs</div>
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <motion.img
                src="repuestos/freno.png"
                alt="Oferta destacada"
                loading="lazy"
                width="400"
                height="300"
                className="w-full h-48 md:h-64 object-contain rounded-lg"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </div>

            <div className="space-y-4">
              <h4 className="text-lg md:text-xl font-bold text-gray-900">
                Sistema de Frenos Completo
              </h4>
              <p className="text-gray-600 text-sm md:text-base">
                Incluye discos, pastillas y líquido de frenos para todas las marcas
              </p>
              <div className="flex items-center gap-3 md:gap-4 flex-wrap">
                <span className="text-gray-400 line-through text-base md:text-lg">
                  $189.990
                </span>
                <motion.span
                  className="text-primary text-2xl md:text-3xl font-bold"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  $94.990
                </motion.span>
              </div>
              <motion.a
                className='block w-full'
                href="https://wa.me/56956409527?text=Estoy%20interesado%20en%20el%20Sistema%20de%20Frenos%20Completo"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button className="w-full bg-dark hover:bg-primary text-white py-3 md:py-4 rounded-lg font-semibold transition-colors text-base md:text-lg">
                  Comprar Ahora
                </button>
              </motion.a>
            </div>
          </motion.div>

          {/* Grid de marcas */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6 text-center">
              Marcas Disponibles
            </h3>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {brandLogos.map((brand, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-lg md:rounded-xl p-4 md:p-6 flex items-center justify-center hover:shadow-xl transition-all duration-300 cursor-pointer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <img
                    src={brand.image}
                    alt={brand.name}
                    loading="lazy"
                    width="200"
                    height="100"
                    className="w-full md:h-24 h-16 md:h-16 object-contain"
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-6 md:mt-8 bg-gradient-to-r from-primary to-red-600 rounded-xl p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="text-white text-lg md:text-xl font-bold mb-2">
                ¿No encuentras tu marca?
              </h4>
              <p className="text-white opacity-90 mb-4 text-sm md:text-base">
                Contáctanos y te ayudaremos a encontrar el repuesto perfecto
              </p>
              <motion.button
                className="bg-white text-primary px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-sm md:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a href="https://wa.me/56956409527" target="_blank" rel="noopener noreferrer">Contactar</a>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Deals;
