import Dropdown from '../ui/Dropdown';
import PriceRange from '../ui/PriceRange';

function Grupo({ titulo, children }) {
  return (
    <fieldset className="py-4 first:pt-0 last:pb-0 space-y-3 border-b border-gray-100 last:border-0">
      <legend className="float-left w-full text-xs font-bold uppercase tracking-wider text-gray-900 mb-1">{titulo}</legend>
      <div className="clear-both space-y-3">{children}</div>
    </fieldset>
  );
}

export default function FilterPanel({ filters, facetas, priceRange, marcaFija, onChange }) {
  return (
    <div>
      <Grupo titulo="Tu vehículo">
        {!marcaFija && (
          <Dropdown label="Marca" value={filters.selectedBrand} onChange={(v) => onChange({ selectedBrand: v })} options={facetas.marcas} placeholder="Todas las marcas" />
        )}
        <Dropdown label="Modelo" value={filters.selectedModel} onChange={(v) => onChange({ selectedModel: v })} options={facetas.modelos}
          placeholder={filters.selectedBrand ? 'Todos los modelos' : 'Elige primero la marca'} disabled={!filters.selectedBrand} />
        <Dropdown label="Año" value={filters.selectedYear} onChange={(v) => onChange({ selectedYear: v })} options={facetas.anios}
          placeholder={filters.selectedModel ? 'Todos los años' : 'Elige primero el modelo'} disabled={facetas.anios.length === 0}
          hint={facetas.sinAnios ? 'Sin años registrados: lo confirmamos por WhatsApp.' : undefined} />
      </Grupo>

      <Grupo titulo="Categoría">
        <Dropdown value={filters.selectedCategory} onChange={(v) => onChange({ selectedCategory: v })} options={facetas.categorias} placeholder="Todas las categorías" aria-label="Categoría" />
      </Grupo>

      <Grupo titulo="Precio">
        {priceRange.max > 0 && (
          <PriceRange
            min={priceRange.min}
            max={priceRange.max}
            value={[filters.minPrice, filters.maxPrice]}
            onCommit={([desde, hasta]) => onChange({
              minPrice: desde > priceRange.min ? desde : '',
              maxPrice: hasta < priceRange.max ? hasta : '',
            })}
          />
        )}
      </Grupo>

      <Grupo titulo="Disponibilidad">
        <label className="flex items-center justify-between gap-3 cursor-pointer text-sm text-gray-700">
          <span>Solo en stock <span className="text-gray-400">({facetas.conStock})</span></span>
          <input type="checkbox" role="switch" checked={filters.inStockOnly} onChange={(e) => onChange({ inStockOnly: e.target.checked })} className="sr-only peer" />
          <span aria-hidden="true" className="relative w-11 h-6 shrink-0 rounded-full bg-gray-300 transition peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40 after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
        </label>
      </Grupo>
    </div>
  );
}
