import Select from '../../ui/Select';
import CollapsibleSection from '../CollapsibleSection';
import vehiculos from '../../../data/vehicleHierarchy.json';

const opciones = (lista) => lista.map((v) => ({ value: v, label: v }));

export default function VehicleFilter({ filters, onFilterChange, isExpanded, onToggle, marcaFija }) {
  const { selectedBrand, selectedModel, selectedYear } = filters;
  const modelos = vehiculos[selectedBrand]?.models ?? [];
  const anios = [...(vehiculos[selectedBrand]?.years[selectedModel] ?? [])].reverse();

  return (
    <CollapsibleSection title="Vehículo" id="vehicle" isExpanded={isExpanded} onToggle={onToggle}>
      {!marcaFija && (
        <Select label="Marca del vehículo" value={selectedBrand} onChange={(v) => onFilterChange('selectedBrand', v)} options={opciones(Object.keys(vehiculos))} placeholder="Seleccionar marca" />
      )}
      <Select label="Modelo" value={selectedModel} onChange={(v) => onFilterChange('selectedModel', v)} options={opciones(modelos)} placeholder="Seleccionar modelo" disabled={!selectedBrand} />
      <Select label="Año" value={selectedYear} onChange={(v) => onFilterChange('selectedYear', v)} options={opciones(anios)} placeholder="Seleccionar año" disabled={anios.length === 0} />
    </CollapsibleSection>
  );
}
