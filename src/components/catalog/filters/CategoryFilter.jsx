import Select from '../../ui/Select';
import CollapsibleSection from '../CollapsibleSection';
import categorias from '../../../data/categories.json';

const OPCIONES = [...categorias]
  .sort((a, b) => a.name.localeCompare(b.name, 'es'))
  .map((c) => ({ value: c.name, label: `${c.name} (${c.total})` }));

export default function CategoryFilter({ filters, onFilterChange, isExpanded, onToggle }) {
  return (
    <CollapsibleSection title="Categoría" id="category" isExpanded={isExpanded} onToggle={onToggle}>
      <Select
        value={filters.selectedCategory}
        onChange={(value) => onFilterChange('selectedCategory', value)}
        options={OPCIONES}
        placeholder="Todas las categorías"
        aria-label="Categoría"
      />
    </CollapsibleSection>
  );
}
