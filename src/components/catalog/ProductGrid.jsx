import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, AlertCircle } from 'lucide-react';
import ProductCard from './ProductCard';
import Button from '../ui/Button';

/**
 * Componente ProductGrid - Cuadrícula de productos con paginación
 */
export const ProductGrid = ({
    products = [],
    isLoading = false,
    onAddToCart,
    onViewDetails,
    itemsPerPage = 12
}) => {
    const [currentPage, setCurrentPage] = useState(1);

    // Calcular paginación
    const totalPages = Math.ceil(products.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentProducts = products.slice(startIndex, endIndex);

    // Cambiar de página
    const goToPage = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Skeleton Loader
    const SkeletonCard = () => (
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 animate-pulse">
            <div className="h-48 bg-gray-200" />
            <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-8 bg-gray-200 rounded w-full" />
                <div className="h-10 bg-gray-200 rounded w-full" />
            </div>
        </div>
    );

    // Estado de carga
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(itemsPerPage)].map((_, index) => (
                    <SkeletonCard key={index} />
                ))}
            </div>
        );
    }

    // Sin resultados
    if (!isLoading && products.length === 0) {
        const MotionDiv = motion.div;
        return (
            <MotionDiv
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-16 px-4"
            >
                <AlertCircle className="w-16 h-16 text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    No se encontraron productos
                </h3>
                <p className="text-gray-500 text-center max-w-md">
                    No hay productos que coincidan con tus filtros de búsqueda.
                    Intenta ajustar los filtros para ver más resultados.
                </p>
            </MotionDiv>
        );
    }

    const MotionDivMain = motion.div;

    return (
        <div className="space-y-6">
            {/* Contador de productos */}
            <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    <span>
                        Mostrando <span className="font-semibold">{startIndex + 1}</span> a{' '}
                        <span className="font-semibold">{Math.min(endIndex, products.length)}</span> de{' '}
                        <span className="font-semibold">{products.length}</span> productos
                    </span>
                </div>
            </div>

            {/* Grid de productos */}
            <MotionDivMain
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
                <AnimatePresence mode="popLayout">
                    {currentProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                            onViewDetails={onViewDetails}
                        />
                    ))}
                </AnimatePresence>
            </MotionDivMain>

            {/* Paginación */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Anterior
                    </Button>

                    <div className="flex gap-1">
                        {[...Array(totalPages)].map((_, index) => {
                            const page = index + 1;

                            // Mostrar solo algunas páginas
                            if (
                                page === 1 ||
                                page === totalPages ||
                                (page >= currentPage - 1 && page <= currentPage + 1)
                            ) {
                                return (
                                    <Button
                                        key={page}
                                        variant={page === currentPage ? 'primary' : 'ghost'}
                                        size="sm"
                                        onClick={() => goToPage(page)}
                                        className="min-w-[40px]"
                                    >
                                        {page}
                                    </Button>
                                );
                            } else if (page === currentPage - 2 || page === currentPage + 2) {
                                return (
                                    <span key={page} className="px-2 py-2 text-gray-500">
                                        ...
                                    </span>
                                );
                            }
                            return null;
                        })}
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Siguiente
                    </Button>
                </div>
            )}
        </div>
    );
};

export default ProductGrid;
