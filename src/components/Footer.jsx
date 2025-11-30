import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Información General */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-lg md:text-xl font-bold mb-4">
              <span className="text-primary">Auto</span>partes
              <span className="text-primary">360</span>
            </h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Tu tienda especializada en repuestos para vehículos de las mejores marcas en Chile.
            </p>
            <div className="space-y-2 text-sm">
              <motion.div
                className="flex items-center gap-2 text-gray-400"
                whileHover={{ x: 5, color: "#E53935" }}
              >
                <MapPin size={16} className="text-primary flex-shrink-0" />
                <span>
                  <a href="https://www.google.com/maps/place/Manuel+Antonio+Tocornal+745,+8320000+Santiago,+Regi%C3%B3n+Metropolitana,+Chile/@-33.452807,-70.63966,119m/data=!3m1!1e3!4m6!3m5!1s0x9662c57188f62585:0xdb26ec3e7f226316!8m2!3d-33.4529337!4d-70.6393368!16s%2Fg%2F11q2n6vk8p?hl=es&entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">Manuel Antonio Tocornal 745, Santiago centro, Chile</a>
                </span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2 text-gray-400"
                whileHover={{ x: 5, color: "#E53935" }}
              >
                <Phone size={16} className="text-primary flex-shrink-0" />
                <span><a href="tel:+56956409527">+56 9 5640 9527</a></span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2 text-gray-400"
                whileHover={{ x: 5, color: "#E53935" }}
              >
                <Mail size={16} className="text-primary flex-shrink-0" />
                <span className="break-all">info@autopartes360.cl</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Mapa */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4 text-base md:text-lg">Ubicación</h4>
            <iframe
              title="Ubicación de Autopartes360"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d832.2151929422472!2d-70.63998053043981!3d-33.4529336983368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c57188f62585%3A0xdb26ec3e7f226316!2sManuel%20Antonio%20Tocornal%20745%2C%208320000%20Santiago%2C%20Regi%C3%B3n%20Metropolitana%2C%20Chile!5e0!3m2!1ses!2sus!4v1764443310164!5m2!1ses!2sus"
              width="100%"
              height="200"
              className="rounded-lg border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

          {/* Redes Sociales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4 text-base md:text-lg">Síguenos</h4>
            <p className="text-gray-400 text-sm mb-4">
              Mantente actualizado con nuestras últimas ofertas y novedades
            </p>
            <div className="flex gap-3 mb-6">
              <motion.a
                href="https://www.instagram.com/autopartes360.cl/?igsh=MXQzemRiZndqZjRnNw%3D%3D#"
                className="bg-gray-800 hover:bg-primary p-3 rounded-lg transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                target="_blank" rel="noopener noreferrer"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/autopartes360.cl/?igsh=MXQzemRiZndqZjRnNw%3D%3D#"
                className="bg-gray-800 hover:bg-primary p-3 rounded-lg transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                target="_blank" rel="noopener noreferrer"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/autopartes360.cl/?igsh=MXQzemRiZndqZjRnNw%3D%3D#"
                className="bg-gray-800 hover:bg-primary p-3 rounded-lg transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                target="_blank" rel="noopener noreferrer"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/autopartes360.cl/?igsh=MXQzemRiZndqZjRnNw%3D%3D#"
                className="bg-gray-800 hover:bg-primary p-3 rounded-lg transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                target="_blank" rel="noopener noreferrer"
              >
                <Youtube size={20} />
              </motion.a>
            </div>

            {/* Newsletter */}
            <div>
              <h5 className="text-sm font-semibold mb-2">Newsletter</h5>
              <div className="flex gap-2 flex-col sm:flex-row">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <motion.button
                  className="bg-primary hover:bg-red-600 px-4 py-2 rounded-lg transition-colors text-sm font-semibold whitespace-nowrap"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Enviar
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-800 mt-6 md:mt-8 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-gray-400">
            <p className="text-center md:text-left">© 2025 Autopartes360. Todos los derechos reservados.</p>
            <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
              <motion.a
                href="#"
                className="hover:text-primary transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Términos y Condiciones
              </motion.a>
              <motion.a
                href="#"
                className="hover:text-primary transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Política de Privacidad
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
