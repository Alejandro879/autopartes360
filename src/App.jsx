import { Suspense, lazy, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { MotionConfig, motion } from 'framer-motion';
import CartDrawer from './components/cart/CartDrawer';
import Favorites from './pages/Favorites';
import { Orders, OrderDetail } from './pages/Orders';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartProvider from './context/CartProvider';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import { Brands, Brand } from './pages/Brands';
import Contact from './pages/Contact';
import About from './pages/About';
import Legal from './pages/Legal';

// Presentación navideña en /regalo: se carga aparte y sin la cabecera de la tienda
const Regalo = lazy(() => import('./pages/Regalo'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function Paginas() {
  const { pathname } = useLocation();
  return (
    // Solo opacidad: un transform aquí rompería los elementos fijos
    <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalog />} />
        <Route path="/producto/:slug" element={<ProductDetail />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/pedidos" element={<Orders />} />
        <Route path="/pedido/:codigo" element={<OrderDetail />} />
        <Route path="/favoritos" element={<Favorites />} />
        <Route path="/marcas" element={<Brands />} />
        <Route path="/marcas/:marca" element={<Brand />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/terminos" element={<Legal tipo="terminos" />} />
        <Route path="/privacidad" element={<Legal tipo="privacidad" />} />
        <Route path="*" element={<p className="py-24 text-center text-gray-600">Página no encontrada. <Link to="/" className="text-primary underline">Ir al inicio</Link></p>} />
      </Routes>
    </motion.div>
  );
}

function Tienda() {
  const { pathname } = useLocation();
  if (pathname === '/regalo') {
    return (
      <Suspense fallback={null}>
        <Regalo />
      </Suspense>
    );
  }
  return (
    <CartProvider>
      <ScrollToTop />
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-1">
          <Paginas />
        </main>
        <Footer />
      </div>
      <CartDrawer />
    </CartProvider>
  );
}

function App() {
  return (
      <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Tienda />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
