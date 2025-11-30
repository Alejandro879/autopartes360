# 🎁 Componentes Adicionales Sugeridos

Este archivo contiene ideas y código base para componentes adicionales que puedes agregar a Autopartes360.

## 1. 🛒 Carrito de Compras (Sidebar)

```jsx
// src/components/CartSidebar.jsx
import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';

const CartSidebar = ({ isOpen, onClose, items = [] }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'visible' : 'invisible'}`}>
      {/* Overlay */}
      <div 
        className={`absolute inset-0 bg-black transition-opacity ${
          isOpen ? 'opacity-50' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`absolute right-0 top-0 h-full w-96 bg-white shadow-2xl transform transition-transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold">Mi Carrito</h2>
          <button onClick={onClose} className="hover:text-primary">
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Tu carrito está vacío</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b pb-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-primary font-bold">CLP ${item.price.toLocaleString('es-CL')}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Plus size={16} />
                    </button>
                    <button className="ml-auto text-red-500 hover:text-red-700">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t p-6 space-y-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span className="text-primary">CLP ${total.toLocaleString('es-CL')}</span>
          </div>
          <button className="w-full bg-primary hover:bg-red-600 text-white py-3 rounded-lg font-semibold">
            Proceder al Pago
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;
```

## 2. 💳 Tarjeta de Producto (Versión Mejorada)

```jsx
// src/components/ProductCard.jsx
import React, { useState } from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);

  return (
    <div className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Badge de descuento */}
      {product.oldPrice && (
        <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold z-10">
          -{discount}%
        </div>
      )}

      {/* Acciones rápidas */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className={`p-2 rounded-full shadow-lg ${
            isFavorite ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-primary hover:text-white'
          }`}
        >
          <Heart size={18} fill={isFavorite ? 'white' : 'none'} />
        </button>
        <button className="p-2 bg-white text-gray-700 rounded-full shadow-lg hover:bg-primary hover:text-white">
          <Eye size={18} />
        </button>
      </div>

      {/* Imagen */}
      <div className="relative overflow-hidden bg-gray-50 rounded-t-xl">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-contain p-6 group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Información */}
      <div className="p-6">
        <div className="text-xs text-gray-500 font-medium mb-2">
          {product.brand}
        </div>
        <h3 className="text-gray-900 font-semibold mb-2 text-lg min-h-[3rem] line-clamp-2">
          {product.name}
        </h3>

        {/* Rating (opcional) */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < product.rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
          ))}
          <span className="text-sm text-gray-500 ml-2">({product.reviews || 0})</span>
        </div>

        {/* Stock */}
        {product.stock && (
          <p className="text-sm text-green-600 mb-3">
            ✓ {product.stock} disponibles
          </p>
        )}

        {/* Precios */}
        <div className="flex items-baseline gap-3 mb-4">
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              CLP ${product.oldPrice.toLocaleString('es-CL')}
            </span>
          )}
          <span className="text-primary text-2xl font-bold">
            CLP ${product.price.toLocaleString('es-CL')}
          </span>
        </div>

        {/* Botón */}
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-dark hover:bg-primary text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingCart size={20} />
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
```

## 3. 🔔 Toast Notifications

```jsx
// src/components/Toast.jsx
import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle className="text-green-500" size={24} />,
    error: <XCircle className="text-red-500" size={24} />,
    info: <Info className="text-blue-500" size={24} />,
  };

  const bgColors = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    info: 'bg-blue-50 border-blue-200',
  };

  return (
    <div className={`fixed top-4 right-4 z-50 animate-slide-in ${bgColors[type]} border rounded-lg shadow-lg p-4 flex items-center gap-3 min-w-[300px]`}>
      {icons[type]}
      <p className="flex-1 text-gray-900">{message}</p>
      <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
        <X size={18} />
      </button>
    </div>
  );
};

// Hook para usar Toast
export const useToast = () => {
  const [toasts, setToasts] = React.useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return { toasts, showToast, removeToast };
};

export default Toast;
```

## 4. 🔍 Modal de Vista Rápida

```jsx
// src/components/QuickViewModal.jsx
import React from 'react';
import { X, ShoppingCart, Heart } from 'lucide-react';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
        >
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Imagen */}
          <div className="bg-gray-50 rounded-xl p-8">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-96 object-contain"
            />
          </div>

          {/* Información */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
              <h2 className="text-3xl font-bold text-gray-900">{product.name}</h2>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-gray-400 line-through text-lg">
                CLP ${product.oldPrice?.toLocaleString('es-CL')}
              </span>
              <span className="text-primary text-4xl font-bold">
                CLP ${product.price.toLocaleString('es-CL')}
              </span>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.description || 'Repuesto original de alta calidad compatible con tu vehículo.'}
            </p>

            {/* Especificaciones */}
            <div className="border-t border-b py-4 space-y-2">
              <h3 className="font-semibold mb-3">Especificaciones:</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">SKU:</span>
                  <span className="font-medium">{product.sku || 'AP-001'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Stock:</span>
                  <span className="font-medium text-green-600">{product.stock || 10} disponibles</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Marca:</span>
                  <span className="font-medium">{product.brand}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Garantía:</span>
                  <span className="font-medium">12 meses</span>
                </div>
              </div>
            </div>

            {/* Acciones */}
            <div className="flex gap-3">
              <button className="flex-1 bg-primary hover:bg-red-600 text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2">
                <ShoppingCart size={20} />
                Agregar al Carrito
              </button>
              <button className="border-2 border-gray-300 hover:border-primary hover:text-primary p-4 rounded-lg">
                <Heart size={20} />
              </button>
            </div>

            {/* Envío */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 font-medium">
                🚚 Envío gratis en compras sobre CLP $100.000
              </p>
              <p className="text-sm text-green-700 mt-1">
                Despacho en 24-48 horas a todo Chile
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
```

## 5. 📱 Navegación Móvil (Hamburger Menu)

```jsx
// src/components/MobileMenu.jsx
import React from 'react';
import { X, ChevronRight } from 'lucide-react';

const MobileMenu = ({ isOpen, onClose }) => {
  const brands = ['CHERY', 'MG', 'FOTON', 'MAXUS', 'CHANGAN', 'CHEVROLET'];

  return (
    <div className={`fixed inset-0 z-50 lg:hidden ${isOpen ? 'visible' : 'invisible'}`}>
      {/* Overlay */}
      <div 
        className={`absolute inset-0 bg-black transition-opacity ${
          isOpen ? 'opacity-50' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Menu */}
      <div className={`absolute left-0 top-0 h-full w-80 bg-white shadow-2xl transform transition-transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold">
            <span className="text-primary">Auto</span>partes
            <span className="text-primary">360</span>
          </h2>
          <button onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Links */}
        <nav className="p-6 space-y-1">
          <a href="#" className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <span className="font-medium">Inicio</span>
            <ChevronRight size={20} />
          </a>
          <a href="#" className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
            <span className="font-medium">Categorías</span>
            <ChevronRight size={20} />
          </a>
          
          <div className="pt-4 pb-2 px-3">
            <p className="text-sm font-semibold text-gray-500">MARCAS</p>
          </div>
          
          {brands.map((brand) => (
            <a 
              key={brand}
              href="#" 
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
            >
              <span>{brand}</span>
              <ChevronRight size={20} />
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t bg-gray-50">
          <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold">
            Vender
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
```

## 6. 🎨 Agregar animaciones a Tailwind

Agrega esto a `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'bounce-in': {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'slide-in': 'slide-in 0.3s ease-out',
        'fade-in': 'fade-in 0.2s ease-in',
        'bounce-in': 'bounce-in 0.6s ease-out',
      },
    },
  },
};
```

## 📋 Cómo Usar Estos Componentes

1. **Copia el código** del componente que quieras
2. **Crea un nuevo archivo** en `src/components/`
3. **Importa en App.jsx** o donde lo necesites
4. **Personaliza** según tus necesidades

## 💡 Próximos Pasos Sugeridos

1. Implementar Context API para manejo de estado global
2. Agregar React Router para múltiples páginas
3. Conectar con API real
4. Implementar autenticación
5. Agregar pasarela de pagos

---

¡Estos componentes están listos para copiar y pegar! 🎉
