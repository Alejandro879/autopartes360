import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

// Importar estilos de Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Hero = () => {
  const banners = [
    {
      id: 1,
      title: '30% Off en',
      highlight: 'Repuestos',
      subtitle: 'Seleccionados',
      description: 'Aprovecha nuestras ofertas especiales en las mejores marcas',
      buttonText: 'Comprar Ahora',
      productName: 'Kit de Frenos Premium',
      productBrand: 'Para CHERY, MG y más',
      oldPrice: 'CLP $85.990',
      newPrice: 'CLP $59.990',
      image: '/repuestos/freno.png'
    },
    {
      id: 2,
      title: 'Hasta 40% Off',
      highlight: 'Amortiguadores',
      subtitle: 'Premium',
      description: 'Mejora la suspensión de tu vehículo con los mejores precios',
      buttonText: 'Ver Ofertas',
      productName: 'Amortiguadores Deportivos',
      productBrand: 'Para FOTON, MAXUS',
      oldPrice: 'CLP $125.990',
      newPrice: 'CLP $75.990',
      image: '/repuestos/amortiguadores.png'
    },
    {
      id: 3,
      title: 'Promoción',
      highlight: 'Aceites',
      subtitle: 'y Filtros',
      description: 'Mantén tu motor en perfecto estado con nuestros productos',
      buttonText: 'Descubrir Más',
      productName: 'Kit Mantenimiento Completo',
      productBrand: 'Para CHANGAN, CHEVROLET',
      oldPrice: 'CLP $45.990',
      newPrice: 'CLP $32.990',
      image: '/repuestos/accesorio.png'
    }
  ];

  return (
    <section className="bg-[#e51b20] text-white py-8 md:py-16 px-4">
      <div className="container mx-auto">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className=" "
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center pb-8 md:pb-12">
                {/* Lado izquierdo - Texto de oferta */}
                <motion.div
                  className="space-y-4 md:space-y-6 text-center lg:text-left"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.h1
                    className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    {banner.title}
                    <br />
                    <span className="text-white underline decoration-black decoration-4 underline-offset-8">{banner.highlight}</span>
                    <br />
                    {banner.subtitle}
                  </motion.h1>
                  <motion.p
                    className="text-gray-300 text-base md:text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    {banner.description}
                  </motion.p>
                  <Link to='/catalogo'><motion.span
                    className="bg-white hover:bg-black hover:text-white text-black px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-semibold transition-colors inline-flex items-center gap-2 mx-auto lg:mx-0"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {banner.buttonText}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.span></Link>
                </motion.div>

                {/* Lado derecho - Tarjeta de producto destacado */}
                <motion.div
                  className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-2xl"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="text-center">
                    <motion.div
                      className="inline-block bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold mb-4"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      Super Ofertas
                    </motion.div>
                    <div className="mb-6">
                      <motion.img
                        src={banner.image}
                        alt={banner.productName}
                        loading="eager"
                        width="400"
                        height="300"
                        className="w-full h-48 md:h-64 object-contain"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    </div>
                    <h3 className="text-gray-900 text-xl md:text-2xl font-bold mb-2">
                      {banner.productName}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm md:text-base">{banner.productBrand}</p>
                    <div className="flex items-center justify-center gap-3 md:gap-4 mb-6">
                      <span className="text-gray-400 line-through text-base md:text-lg">{banner.oldPrice}</span>
                      <motion.span
                        className="text-primary text-2xl md:text-3xl font-bold"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        {banner.newPrice}
                      </motion.span>
                    </div>
                    <motion.a
                      className='block w-full'
                      href={`https://wa.me/56956409527?text=Estoy%20interesado%20en%20el%20producto%20${encodeURIComponent(banner.productName)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button className="w-full bg-[#e51b20] hover:bg-dark text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                        Consultar por WhatsApp
                      </button>
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Hero;
