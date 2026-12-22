import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Tag, Package } from 'lucide-react';
import Button from '../ui/Button';

/**
 * Componente ProductCard - Tarjeta individual de producto
 */
export const ProductCard = ({ product, onAddToCart, onViewDetails }) => {
    const MotionDiv = motion.div;
    const MotionDivInner = motion.div;

    const {
        sku,
        name,
        price,
        originalPrice,
        discount,
        brand,
        category,
        stock,
        images,
        isFeatured
    } = product;

    const hasDiscount = discount && discount > 0;
    const isOutOfStock = stock === 0;
    const isLowStock = stock > 0 && stock <= 5;

    // Formatear precio en CLP
    const formatPrice = (value) => {
        return new Intl.NumberFormat('es-CL', {
            style: 'currency',
            currency: 'CLP',
            minimumFractionDigits: 0
        }).format(value);
    };

    return (
        <MotionDiv
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 flex flex-col h-full"
        >
            {/* Imagen del producto */}
            <div className="relative h-48 bg-gray-100 overflow-hidden group">
                <img
                    src={images && images.length > 0 ? images[0] : '/placeholder.png'}
                    alt={name}
                    className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                />

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {isFeatured && (
                        <span className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
                            ⭐ Destacado
                        </span>
                    )}
                    {hasDiscount && (
                        <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                            -{discount}%
                        </span>
                    )}
                    {isOutOfStock && (
                        <span className="bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded">
                            Agotado
                        </span>
                    )}
                    {isLowStock && !isOutOfStock && (
                        <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                            Últimas unidades
                        </span>
                    )}
                </div>

                {/* Botón de vista rápida */}
                <MotionDivInner
                    className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                >
                    <Button
                        variant="primary"
                        size="sm"
                        icon={<Eye className="w-4 h-4" />}
                        onClick={() => onViewDetails && onViewDetails(product)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                        Ver Detalles
                    </Button>
                </MotionDivInner>
            </div>

            {/* Contenido del producto */}
            <div className="p-4 flex flex-col flex-grow">
                {/* SKU y Marca */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span className="flex items-center gap-1">
                        <Package className="w-3 h-3" />
                        SKU: {sku}
                    </span>
                    <span className="font-semibold">{brand}</span>
                </div>

                {/* Categoría */}
                <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                    <Tag className="w-3 h-3" />
                    <span>{category}</span>
                </div>

                {/* Nombre del producto */}
                <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 flex-grow">
                    {name}
                </h3>

                {/* Stock */}
                {stock > 0 && (
                    <p className="text-xs text-gray-600 mb-3">
                        Stock disponible: <span className="font-semibold">{stock}</span>
                    </p>
                )}

                {/* Precios */}
                <div className="mb-3">
                    {hasDiscount && originalPrice && (
                        <p className="text-sm text-gray-400 line-through">
                            {formatPrice(originalPrice)}
                        </p>
                    )}
                    <p className="text-2xl font-bold text-red-600">
                        {formatPrice(price)}
                    </p>
                    {hasDiscount && originalPrice && (
                        <p className="text-xs text-green-600 font-semibold">
                            Ahorras {formatPrice(originalPrice - price)}
                        </p>
                    )}
                </div>

                {/* Botón agregar al carrito */}
                <Button
                    variant={isOutOfStock ? 'secondary' : 'primary'}
                    size="md"
                    disabled={isOutOfStock}
                    icon={<ShoppingCart className="w-4 h-4" />}
                    onClick={() => onAddToCart && onAddToCart(product)}
                    className="w-full mt-auto"
                >
                    {isOutOfStock ? 'Sin Stock' : 'Agregar al Carrito'}
                </Button>
            </div>
        </MotionDiv>
    );
};

export default ProductCard;
