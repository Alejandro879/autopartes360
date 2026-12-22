import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const Categories = () => {
  const categories = [
    { name: 'Filtros', categoria: 'Filtros', iconurl: '/repuestos/filtro.png' },
    { name: 'Frenos', categoria: 'Frenos', iconurl: '/repuestos/freno.png' },
    { name: 'Amortiguadores', categoria: 'Amortiguador', iconurl: '/repuestos/amortiguadores.png' },
    { name: 'Aceites', categoria: 'Aceite', iconurl: '/repuestos/aceite.png' },
    { name: 'Embrague', categoria: 'Embrague', iconurl: '/repuestos/trasmision.avif' },
    { name: 'Neblineros', categoria: 'Neblinero', iconurl: '/repuestos/iluminacion.png' },
    { name: 'Accesorios', categoria: 'Accesorio', iconurl: '/repuestos/accesorio.png' },
    { name: 'Motor', categoria: 'Motor', iconurl: '/repuestos/motor.webp' },
  ];

  return (
    <section className="bg-white py-12 md:py-16 px-4">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-8 md:mb-12 "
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              className="group cursor-pointer border border-gray-200 rounded-xl p-1 md:p-2 bg-white hover:border-none transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              whileHover={{ y: -5 }}
            >
              <Link to={`/catalogo?categoria=${category.categoria}`} className='block'>
              <motion.div
                className={` rounded-xl md:rounded-2xl p-3 md:p-6 text-center transition-all duration-300 hover:shadow-lg`}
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
                    width="144"
                    height="144"
                    className="mx-auto w-24 h-24 md:w-36 md:h-36 object-contain"
                  />
                </motion.div>
                <h3 className="text-gray-800 font-semibold text-sm md:text-lg">
                  {category.name}
                </h3>
              </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
