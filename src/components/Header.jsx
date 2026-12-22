import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Search, Phone, Menu, X } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ products, onProductSelect, onCategoriesClick, onBrandClick }) => {
  const [searchInput, setSearchInput] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const brands = [
    {
      name: 'CHEVROLET',
      icon: 'marcas/negro/chevrolet.png'
    },
    {
      name: 'CHERY',
      icon: 'marcas/negro/chery.png'
    },
    {
      name: 'MG',
      icon: 'marcas/negro/mg.png'
    },
    {
      name: 'MAXUS',
      icon: 'marcas/negro/maxus.png'
    },
    {
      name: 'Changan',
      icon: 'marcas/negro/changan.png'
    },
    {
      name: 'FOTON',
      icon: 'marcas/negro/foton.png'
    },
  ];

  // Filtrar productos basado en el término de búsqueda
  const filteredResults = searchInput.length > 0
    ? products.filter(product =>
      product.name.toLowerCase().includes(searchInput.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchInput.toLowerCase())
    )
    : [];

  // Cerrar resultados al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    setShowResults(value.length > 0);
  };

  const handleProductClick = (product) => {
    onProductSelect(product);
    setSearchInput('');
    setShowResults(false);
  };

  return (
    <header className="bg-white shadow-sm relative top-0 left-0 right-0 z-50" role="banner">
      {/* Barra superior - Oculta en móvil */}
      <div className="bg-gray-100 border-b border-gray-200  md:block">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-xs md:text-sm text-gray-600">
            <span className="hidden md:inline">Bienvenido a Autopartes360</span>
            <span className="font-medium text-center md:text-right w-full md:w-auto">
              🚚 Envíos gratis sobre CLP $100.000
            </span>
          </div>
        </div>
      </div>

      {/* Header principal */}
      <div className="container mx-auto px-4 py-3 md:py-4 z-50 relative">
        <div className="flex items-center justify-between gap-2 md:gap-8">
          {/* Logo */}
          <motion.img
            src="logo.png"
            alt="Autopartes360 Logo"
            className=" md:w-32 w-24 object-contain cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          />

          {/* Buscador - Oculto en móvil, visible en tablet+ */}
          <div className="md:flex flex-1 max-w-2xl hidden" ref={searchRef}>
            <div className="relative w-full" id="desktop-search-container">
              <input
                type="search"
                placeholder="Buscar repuestos..."
                value={searchInput}
                onChange={handleSearchChange}
                onFocus={() => searchInput.length > 0 && setShowResults(true)}
                className="w-full px-4 py-2.5 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                aria-label="Buscar repuestos automotrices"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} aria-hidden="true" />

              {/* Resultados de búsqueda */}
              <AnimatePresence>
                {showResults && filteredResults.length > 0 && (

                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="fixed mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-96 overflow-y-auto w-full max-w-2xl"
                  >
                    {filteredResults.map((product) => (
                      <motion.button
                        key={product.id}
                        onClick={() => handleProductClick(product)}
                        className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 text-left"
                        whileHover={{ x: 5 }}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-contain bg-gray-50 rounded"
                        />
                        <div className="flex-1">
                          <div className="text-xs text-gray-500 font-medium mb-1">
                            {product.brand}
                          </div>
                          <div className="font-semibold text-gray-900">
                            {product.name}
                          </div>
                          <div className="text-primary font-bold mt-1">
                            CLP ${product.price.toLocaleString('es-CL')}
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </motion.div>
                )}


                {/* Sin resultados */}
                {showResults && searchInput.length > 0 && filteredResults.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="fixed bg-white border border-gray-200 rounded-lg shadow-xl p-6 text-center  w-full max-w-2xl"
                  >
                    <p className="text-gray-500">No se encontraron productos para "{searchInput}"</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Iconos de acción */}
          <div className="flex items-center gap-3 md:gap-6">
            <motion.button
              className="hidden md:block relative hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Lista de deseos"
            >
              <Heart size={24} />
            </motion.button>

            <motion.button
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 md:px-4 md:py-2.5 rounded-lg flex items-center gap-2 transition-colors font-medium text-sm"
              whileHover={{ scale: 1.05 }}
              aria-label="Contactar por WhatsApp"
              whileTap={{ scale: 0.95 }}
            >
              <a href="https://wa.me/56956409527" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Phone size={18} />
                <span className="hidden md:inline">Contacto</span>
              </a>
            </motion.button>

            {/* Botón menú móvil */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Buscador móvil */}
        <div className="md:hidden mt-3" ref={searchRef}>
          <div className="relative" id="mobile-search-container">
            <input
              type="text"
              placeholder="Buscar repuestos..."
              value={searchInput}
              onChange={handleSearchChange}
              onFocus={() => searchInput.length > 0 && setShowResults(true)}
              className="w-full px-4 py-2.5 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />

            {/* Resultados móvil */}
            <AnimatePresence>
              {showResults && filteredResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="fixed left-4 right-4 bg-white border border-gray-200 rounded-lg shadow-xl max-h-96 overflow-y-auto "
                >
                  {filteredResults.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 text-left"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 object-contain bg-gray-50 rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-500 font-medium mb-1">
                          {product.brand}
                        </div>
                        <div className="font-semibold text-gray-900 text-sm truncate">
                          {product.name}
                        </div>
                        <div className="text-primary font-bold text-sm">
                          ${product.price.toLocaleString('es-CL')}
                        </div>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <nav className="border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 py-3">
          {/* Menú móvil desplegable */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden mb-4 pb-4 border-b border-gray-200"
              >
                <div className="flex flex-col gap-3">
                  <Link to="/" className="text-gray-700 hover:text-primary transition-colors font-medium text-sm py-2">
                    Inicio
                  </Link>
                  <Link
                    to="/catalogo"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-700 hover:text-primary transition-colors font-medium text-sm py-2 text-left"
                  >
                    Catálogo Completo
                  </Link>
                  <button
                    onClick={() => {
                      onCategoriesClick();
                      setMobileMenuOpen(false);
                    }}
                    className="text-gray-700 hover:text-primary transition-colors font-medium text-sm py-2 text-left"
                  >
                    Categorías
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Menú principal - visible en desktop */}
          <div className="hidden md:flex items-center justify-center gap-6 mb-4">
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors font-medium text-sm">
              Inicio
            </Link>
            <Link
              to="/catalogo"
              className="text-gray-700 hover:text-primary transition-colors font-medium text-sm"
            >
              Catálogo Completo
            </Link>
            <button
              onClick={onCategoriesClick}
              className="text-gray-700 hover:text-primary transition-colors font-medium text-sm"
            >
              Categorías
            </button>
          </div>

          {/* Sección de Marcas */}
          <div className="space-y-2">
            <h3 className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Nuestras Marcas
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 max-w-5xl mx-auto">
              {brands.map((brand, index) => (
                <motion.button
                  key={brand.name}
                  onClick={() => {
                    onBrandClick(brand);
                    setMobileMenuOpen(false);
                  }}
                  className="group relative bg-white hover:bg-gray-50 border border-gray-200 hover:border-primary rounded-lg py-3 md:py-4 px-2 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <img
                    src={brand.icon}
                    alt={brand.name}
                    className="w-full h-[120px]   object-contain"
                  />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
