import React, { useMemo, useCallback } from 'react';
import Select from '../../ui/Select';
import Checkbox from '../../ui/Checkbox';
import CollapsibleSection from '../CollapsibleSection';
import categoriesData from '../../../data/categories.json';

/**
 * Componente CategoryFilter - Filtros de categoría y subcategoría
 * @param {Object} props
 * @param {Object} props.filters - Estado actual de los filtros
 * @param {Function} props.onFilterChange - Función para actualizar un filtro
 * @param {boolean} props.isExpanded - Si la sección está expandida
 * @param {Function} props.onToggle - Función para toggle de expansión
 */
const CategoryFilter = ({
    filters,
    onFilterChange,
    isExpanded,
    onToggle
}) => {
    const categories = categoriesData;

    // Opciones de categorías para el select
    const categoryOptions = useMemo(() => {
        return categories.map(cat => ({
            value: cat.name,
            label: cat.name
        }));
    }, [categories]);

    // Obtener subcategorías de la categoría seleccionada
    const availableSubcategories = useMemo(() => {
        if (!filters.selectedCategory) return [];
        const category = categories.find(cat => cat.name === filters.selectedCategory);
        return category?.subcategories || [];
    }, [filters.selectedCategory, categories]);

    // Manejar cambio de categoría
    const handleCategoryChange = useCallback((value) => {
        console.log('handleCategoryChange :: Selected category:', value);
        // Actualizar categoría
        onFilterChange('selectedCategory', value);

        // Limpiar subcategorías cuando cambia la categoría
        onFilterChange('selectedSubcategories', []);
    }, [onFilterChange]);

    // Manejar toggle de subcategoría
    const handleSubcategoryToggle = useCallback((subcategory, checked) => {
        const currentSubcategories = filters.selectedSubcategories || [];
        const newSubcategories = checked
            ? [...currentSubcategories, subcategory]
            : currentSubcategories.filter(s => s !== subcategory);
        onFilterChange('selectedSubcategories', newSubcategories);
    }, [filters.selectedSubcategories, onFilterChange]);

    return (
        <CollapsibleSection
            title="Categoría"
            id="category"
            isExpanded={isExpanded}
            onToggle={onToggle}
        >
            <Select
                label="Categoría Principal"
                value={filters.selectedCategory || ''}
                onChange={handleCategoryChange}
                options={categoryOptions}
                placeholder="Todas las categorías"
            />

            {/* Subcategorías */}
            {availableSubcategories.length > 0 && (
                <div className="mt-3 space-y-2">
                    <p className="text-xs font-medium text-gray-700">Subcategorías:</p>
                    <div className="max-h-48 overflow-y-auto space-y-2 pr-2">
                        {availableSubcategories.map((sub) => (
                            <Checkbox
                                key={sub}
                                label={sub}
                                checked={(filters.selectedSubcategories || []).includes(sub)}
                                onChange={(checked) => handleSubcategoryToggle(sub, checked)}
                            />
                        ))}
                    </div>
                </div>
            )}
        </CollapsibleSection>
    );
};

export default CategoryFilter;
