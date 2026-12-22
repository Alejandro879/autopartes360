import React from 'react';
import { ArrowUpDown, TrendingUp, DollarSign, Calendar, Star } from 'lucide-react';
import { sortOptions } from '../../types/index';
import Select from '../ui/Select';

/**
 * Componente SortControls - Controles de ordenamiento de productos
 */
export const SortControls = ({ sortBy, onSortChange, totalProducts = 0 }) => {
    const getSortIcon = (sortType) => {
        switch (sortType) {
            case 'price-asc':
            case 'price-desc':
                return <DollarSign className="w-4 h-4" />;
            case 'newest':
                return <Calendar className="w-4 h-4" />;
            case 'discount':
                return <TrendingUp className="w-4 h-4" />;
            case 'relevance':
            default:
                return <Star className="w-4 h-4" />;
        }
    };

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            {/* Información de productos */}
            <div className="flex items-center gap-2 text-gray-700">
                <ArrowUpDown className="w-5 h-5 text-gray-500" />
                <span className="text-sm font-medium">
                    {totalProducts} {totalProducts === 1 ? 'producto' : 'productos'}
                </span>
            </div>

            {/* Desktop: Botones de ordenamiento */}
            <div className="hidden lg:flex items-center gap-2">
                <span className="text-sm text-gray-600 mr-2">Ordenar por:</span>
                {sortOptions.map((option) => (
                    <button
                        key={option.value}
                        onClick={() => onSortChange(option.value)}
                        className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
              transition-all duration-200
              ${sortBy === option.value
                                ? 'bg-red-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }
            `}
                    >
                        {getSortIcon(option.value)}
                        {option.label}
                    </button>
                ))}
            </div>

            {/* Mobile/Tablet: Select dropdown */}
            <div className="w-full lg:hidden">
                <Select
                    label="Ordenar por"
                    value={sortBy}
                    onChange={onSortChange}
                    options={sortOptions.map((option) => ({
                        value: option.value,
                        label: option.label
                    }))}
                    placeholder="Seleccionar orden"
                />
            </div>
        </div>
    );
};

export default SortControls;
