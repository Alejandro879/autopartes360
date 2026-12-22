import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Phone, Menu, X } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import SearchBox from './SearchBox';
import { useCart } from '../context/CartContext';
import { MARCAS, whatsappUrl } from '../config';

const ENLACES = [
  ['/', 'Inicio'],
  ['/catalogo', 'Catálogo Completo'],
  ['/marcas', 'Marcas'],
  ['/nosotros', 'Nosotros'],
  ['/contacto', 'Contacto'],
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { unidades } = useCart();
  const cerrarMenu = () => setMobileMenuOpen(false);
  const enlace = 'text-gray-700 hover:text-primary transition-colors font-medium text-sm';

  return (
    <header className="bg-white shadow-sm relative z-40">
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-xs md:text-sm text-gray-600">
            <span className="hidden md:inline">Bienvenido a Autopartes360</span>
            <span className="font-medium text-center md:text-right w-full md:w-auto">🚚 Envíos gratis sobre CLP $100.000</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-3 md:py-4 relative z-50">
        <div className="flex items-center justify-between gap-2 md:gap-8">
          <Link to="/" onClick={cerrarMenu}>
            <img src="/logo.png" alt="Autopartes360" className="md:w-32 w-24 object-contain" />
          </Link>

          <div className="hidden md:block flex-1 max-w-2xl">
            <SearchBox />
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <Link to="/carrito" onClick={cerrarMenu} className="relative hover:text-primary transition-colors" aria-label={`Carrito, ${unidades} productos`}>
              <ShoppingCart size={24} />
              {unidades > 0 && (
                <span className="absolute -top-2 -right-3 bg-primary text-white text-xs font-bold rounded-full min-w-[1.25rem] h-5 px-1 flex items-center justify-center">{unidades}</span>
              )}
            </Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-lg flex items-center gap-2 transition-colors font-medium text-sm">
              <Phone size={18} />
              <span className="hidden md:inline">WhatsApp</span>
            </a>
            <button type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menú" aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div className="md:hidden mt-3">
          <SearchBox />
        </div>
      </div>

      <nav className="border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 py-3">
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden mb-4 pb-2 border-b border-gray-200"
              >
                <div className="flex flex-col">
                  {ENLACES.map(([to, texto]) => (
                    <Link key={to} to={to} onClick={cerrarMenu} className={`${enlace} py-3`}>{texto}</Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="hidden md:flex items-center justify-center gap-6 mb-4">
            {ENLACES.map(([to, texto]) => (
              <Link key={to} to={to} className={enlace}>{texto}</Link>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Nuestras Marcas</p>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 max-w-5xl mx-auto">
              {MARCAS.map((marca) => (
                <Link key={marca.nombre} to={`/marcas/${marca.nombre.toLowerCase()}`} onClick={cerrarMenu}
                  className="bg-white border border-gray-200 hover:border-primary rounded-lg py-2 md:py-3 px-2 transition-colors">
                  <img src={marca.logo} alt={marca.nombre} className="w-full h-12 md:h-20 object-contain" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
