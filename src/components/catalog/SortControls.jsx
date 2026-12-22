import { sortOptions } from '../../types/index';

export default function SortControls({ sortBy, onSortChange, totalProducts = 0 }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-gray-200 py-3">
      <span className="text-sm font-medium text-gray-700">
        {totalProducts} {totalProducts === 1 ? 'producto' : 'productos'}
      </span>
      <label className="flex items-center gap-2 text-sm text-gray-600">
        Ordenar por
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}
          className="border border-gray-300 rounded-lg bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
          {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </label>
    </div>
  );
}
