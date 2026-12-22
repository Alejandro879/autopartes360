import { useEffect } from 'react';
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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
      <BrowserRouter>
        <CartProvider>
          <ScrollToTop />
          <div className="min-h-screen bg-white">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalogo" element={<Catalog />} />
                <Route path="/producto/:slug" element={<ProductDetail />} />
                <Route path="/carrito" element={<Cart />} />
                <Route path="/marcas" element={<Brands />} />
                <Route path="/marcas/:marca" element={<Brand />} />
                <Route path="/nosotros" element={<About />} />
                <Route path="/contacto" element={<Contact />} />
                <Route path="/terminos" element={<Legal tipo="terminos" />} />
                <Route path="/privacidad" element={<Legal tipo="privacidad" />} />
                <Route path="*" element={<p className="py-24 text-center text-gray-600">Página no encontrada. <Link to="/" className="text-primary underline">Ir al inicio</Link></p>} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </BrowserRouter>
  );
}

export default App;
