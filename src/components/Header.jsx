import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ClipboardList, Heart, Menu, Phone, ShoppingCart } from 'lucide-react';
import SearchBox from './SearchBox';
import Drawer from './ui/Drawer';
import { useCart } from '../context/CartContext';
import { useFavoritos } from '../hooks/useStore';
import { MARCAS, whatsappUrl } from '../config';

const ENLACES = [
  ['/', 'Inicio'],
  ['/catalogo', 'Catálogo'],
  ['/nosotros', 'Nosotros'],
  ['/contacto', 'Contacto'],
];

const claseEnlace = ({ isActive }) =>
  `relative py-2 text-sm font-medium transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-primary after:transition-all ${isActive ? 'text-primary after:w-full' : 'text-gray-700 hover:text-primary after:w-0 hover:after:w-full'}`;

function MarcasMenu() {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  const [ruta, setRuta] = useState(pathname);

  // Al navegar se cierra el menú
  if (ruta !== pathname) {
    setRuta(pathname);
    setAbierto(false);
  }

  useEffect(() => {
    if (!abierto) return undefined;
    const fuera = (e) => !ref.current.contains(e.target) && setAbierto(false);
    const escape = (e) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', fuera);
      document.removeEventListener('keydown', escape);
    };
  }, [abierto]);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto}
        className={`flex items-center gap-1 py-2 text-sm font-medium hover:text-primary ${pathname.startsWith('/marcas') || abierto ? 'text-primary' : 'text-gray-700'}`}>
        Marcas <ChevronDown className={`w-4 h-4 transition-transform ${abierto ? 'rotate-180' : ''}`} />
      </button>
      {abierto && (
        <div className="absolute right-0 top-full mt-2 w-[30rem] rounded-xl border border-gray-200 bg-white p-3 shadow-xl animate-pop">
          <div className="grid grid-cols-3 gap-2">
            {MARCAS.map((m) => (
              <Link key={m.nombre} to={`/marcas/${m.nombre.toLowerCase()}`} onClick={() => setAbierto(false)} className="rounded-lg border border-gray-100 p-2 hover:border-primary">
                <img src={m.logo} alt={m.nombre} className="w-full h-20 object-contain" />
              </Link>
            ))}
          </div>
          <Link to="/marcas" onClick={() => setAbierto(false)} className="block text-center text-sm font-semibold text-primary mt-3">Ver todas las marcas</Link>
        </div>
      )}
    </div>
  );
}

function Contador({ valor }) {
  if (!valor) return null;
  return (
    <span key={valor} className="animate-bump absolute -top-0.5 -right-0.5 bg-primary text-white text-[11px] font-bold rounded-full min-w-[1.15rem] h-[1.15rem] px-1 flex items-center justify-center">{valor}</span>
  );
}

const Header = () => {
  const [menu, setMenu] = useState(false);
  const { unidades, abrir } = useCart();
  const { favoritos } = useFavoritos();
  const icono = 'relative p-2 rounded-lg text-gray-700 hover:text-primary hover:bg-gray-100 transition';
  const cerrarMenu = () => setMenu(false);

  return (
    <>
      <p className="bg-gray-100 border-b border-gray-200 text-center text-xs text-gray-600 py-1.5 px-4">
        🚚 Envíos gratis sobre CLP $100.000
      </p>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex items-center gap-2 lg:gap-6 h-16">
            <button type="button" onClick={() => setMenu(true)} aria-label="Abrir menú" className={`${icono} lg:hidden`}>
              <Menu size={24} />
            </button>
            <Link to="/" className="shrink-0">
              <img src="/logo-transparente.png" alt="Autopartes360" className="h-9 md:h-11 w-auto" />
            </Link>

            <div className="hidden md:block flex-1 min-w-0">
              <SearchBox />
            </div>

            <nav aria-label="Principal" className="hidden lg:flex items-center gap-5">
              {ENLACES.slice(0, 2).map(([to, texto]) => <NavLink key={to} to={to} end={to === '/'} className={claseEnlace}>{texto}</NavLink>)}
              <MarcasMenu />
              {ENLACES.slice(2).map(([to, texto]) => <NavLink key={to} to={to} className={claseEnlace}>{texto}</NavLink>)}
            </nav>

            <div className="flex items-center gap-0.5 sm:gap-1 ml-auto">
              <Link to="/pedidos" aria-label="Mis pedidos" title="Mis pedidos" className={`${icono} hidden sm:block`}>
                <ClipboardList size={22} />
              </Link>
              <Link to="/favoritos" aria-label={`Favoritos, ${favoritos.length}`} title="Favoritos" className={icono}>
                <Heart size={22} />
                <Contador valor={favoritos.length} />
              </Link>
              <button type="button" onClick={abrir} aria-label={`Carrito, ${unidades} productos`} className={icono}>
                <ShoppingCart size={22} />
                <Contador valor={unidades} />
              </button>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"
                className="ml-1 bg-green-500 hover:bg-green-600 text-white p-2.5 rounded-lg transition">
                <Phone size={18} />
              </a>
            </div>
          </div>
          <div className="md:hidden pb-2.5">
            <SearchBox />
          </div>
        </div>
      </header>

      <Drawer open={menu} onClose={cerrarMenu} titulo="Menú" side="left">
        <nav className="flex flex-col">
          {[...ENLACES, ['/marcas', 'Marcas'], ['/pedidos', 'Mis pedidos'], ['/favoritos', 'Favoritos']].map(([to, texto]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={cerrarMenu}
              className={({ isActive }) => `py-3 border-b border-gray-100 font-medium ${isActive ? 'text-primary' : 'text-gray-800'}`}>
              {texto}
            </NavLink>
          ))}
        </nav>
        <div className="grid grid-cols-3 gap-2 mt-5">
          {MARCAS.map((m) => (
            <Link key={m.nombre} to={`/marcas/${m.nombre.toLowerCase()}`} onClick={cerrarMenu} className="rounded-lg border border-gray-200 p-2">
              <img src={m.logo} alt={m.nombre} className="w-full h-14 object-contain" />
            </Link>
          ))}
        </div>
      </Drawer>
    </>
  );
};

export default Header;
