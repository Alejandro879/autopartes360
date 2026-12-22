import React from 'react';
import { Link } from 'react-router-dom';
import ProductCatalog from '../components/catalog/ProductCatalog';

function Catalog() {
    return (
        <>
            <div className="bg-gray-100 py-4 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Link
                        to="/"
                        className="text-red-600 hover:text-red-700 font-medium flex items-center gap-2 w-fit"
                    >
                        ← Volver al Inicio
                    </Link>
                </div>
            </div>
            <ProductCatalog />
        </>
    );
}

export default Catalog;
