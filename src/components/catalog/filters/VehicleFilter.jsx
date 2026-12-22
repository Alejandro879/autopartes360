import React, { useMemo } from 'react';
import Select from '../../ui/Select';
import CollapsibleSection from '../CollapsibleSection';
import vehicleHierarchyData from '../../../data/vehicleHierarchy.json';

/**
 * Componente VehicleFilter - Filtros de vehículo en cascada
 * @param {Object} props
 * @param {Object} props.filters - Estado actual de los filtros
 * @param {Function} props.onFilterChange - Función para actualizar un filtro
 * @param {boolean} props.isExpanded - Si la sección está expandida
 * @param {Function} props.onToggle - Función para toggle de expansión
 */
const VehicleFilter = ({
    filters,
    onFilterChange,
    isExpanded,
    onToggle
}) => {
    const vehicleHierarchy = vehicleHierarchyData;

    // Obtener marcas disponibles
    const availableBrands = useMemo(() => {
        return Object.keys(vehicleHierarchy).map(brand => ({
            value: brand,
            label: brand
        }));
    }, [vehicleHierarchy]);

    // Obtener modelos disponibles para la marca seleccionada
    const availableModels = useMemo(() => {
        if (!filters.selectedBrand || !vehicleHierarchy[filters.selectedBrand]) {
            return [];
        }
        return vehicleHierarchy[filters.selectedBrand].models.map(model => ({
            value: model,
            label: model
        }));
    }, [filters.selectedBrand, vehicleHierarchy]);

    // Obtener años disponibles para el modelo seleccionado
    const availableYears = useMemo(() => {
        if (
            !filters.selectedBrand ||
            !filters.selectedModel ||
            !vehicleHierarchy[filters.selectedBrand]?.years[filters.selectedModel]
        ) {
            return [];
        }
        return vehicleHierarchy[filters.selectedBrand].years[filters.selectedModel]
            .map(year => ({
                value: year.toString(),
                label: year.toString()
            }))
            .sort((a, b) => parseInt(b.value) - parseInt(a.value)); // Años más recientes primero
    }, [filters.selectedBrand, filters.selectedModel, vehicleHierarchy]);

    // Manejar cambio de marca
    const handleBrandChange = (value) => {
        onFilterChange('selectedBrand', value);
        // Resetear modelo y año cuando cambia la marca
        if (value === '') {
            onFilterChange('selectedModel', '');
            onFilterChange('selectedYear', '');
        } else if (filters.selectedModel) {
            // Solo resetear si el modelo actual no es válido para la nueva marca
            const modelsForBrand = vehicleHierarchy[value]?.models || [];
            if (!modelsForBrand.includes(filters.selectedModel)) {
                onFilterChange('selectedModel', '');
                onFilterChange('selectedYear', '');
            }
        }
    };

    // Manejar cambio de modelo
    const handleModelChange = (value) => {
        onFilterChange('selectedModel', value);
        // Resetear año cuando cambia el modelo
        if (value === '') {
            onFilterChange('selectedYear', '');
        } else if (filters.selectedYear) {
            // Solo resetear si el año actual no es válido para el nuevo modelo
            const yearsForModel = vehicleHierarchy[filters.selectedBrand]?.years[value] || [];
            if (!yearsForModel.includes(filters.selectedYear) && !yearsForModel.includes(parseInt(filters.selectedYear))) {
                onFilterChange('selectedYear', '');
            }
        }
    };

    // Manejar cambio de año
    const handleYearChange = (value) => {
        onFilterChange('selectedYear', value);
    };

    return (
        <CollapsibleSection
            title="Vehículo"
            id="vehicle"
            isExpanded={isExpanded}
            onToggle={onToggle}
        >
            <Select
                label="Marca del Vehículo"
                value={filters.selectedBrand || ''}
                onChange={handleBrandChange}
                options={availableBrands}
                placeholder="Seleccionar marca"
            />

            <Select
                label="Modelo"
                value={filters.selectedModel || ''}
                onChange={handleModelChange}
                options={availableModels}
                placeholder="Seleccionar modelo"
                disabled={!filters.selectedBrand}
            />

            <Select
                label="Año"
                value={filters.selectedYear || ''}
                onChange={handleYearChange}
                options={availableYears}
                placeholder="Seleccionar año"
                disabled={!filters.selectedModel}
            />
        </CollapsibleSection>
    );
};

export default VehicleFilter;
