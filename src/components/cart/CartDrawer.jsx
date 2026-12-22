import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import Drawer from '../ui/Drawer';
import CartLines from './CartLines';
import { useCart } from '../../context/CartContext';
import { formatCLP } from '../../config';

export default function CartDrawer() {
  const { items, unidades, total, abierto, cerrar } = useCart();

  const pie = items.length > 0 && (
    <div className="space-y-3">
      <p className="flex justify-between text-base"><span>Total</span><strong className="text-primary text-xl">{formatCLP(total)}</strong></p>
      <Link to="/carrito" onClick={cerrar} className="btn-primary w-full py-3">Finalizar pedido</Link>
      <button type="button" onClick={cerrar} className="btn-outline w-full">Seguir comprando</button>
    </div>
  );

  return (
    <Drawer open={abierto} onClose={cerrar} titulo={`Tu carrito (${unidades})`} side="right" footer={pie}>
      {items.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <ShoppingCart className="w-14 h-14 mx-auto mb-4 text-gray-300" />
          <p className="mb-5">Tu carrito está vacío.</p>
          <Link to="/catalogo" onClick={cerrar} className="btn-primary">Ver catálogo</Link>
        </div>
      ) : (
        <CartLines onNavigate={cerrar} />
      )}
    </Drawer>
  );
}
