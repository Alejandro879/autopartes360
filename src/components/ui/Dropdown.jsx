import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

const normalizar = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Selector propio: búsqueda en listas largas, contadores y manejo con teclado. */
export default function Dropdown({
  label, value, onChange, options, placeholder = 'Seleccionar', disabled = false, hint, clearable = true, ...props
}) {
  const [abierto, setAbierto] = useState(false);
  const [filtro, setFiltro] = useState('');
  const [activo, setActivo] = useState(0);
  const raiz = useRef(null);
  const boton = useRef(null);
  const panel = useRef(null);
  const id = useId();

  const buscable = options.length > 8;
  const todas = clearable ? [{ value: '', label: placeholder }, ...options] : options;
  const visibles = filtro ? todas.filter((o) => o.value && normalizar(o.label).includes(normalizar(filtro))) : todas;
  const elegida = options.find((o) => o.value === value);

  const abrir = () => {
    setFiltro('');
    setActivo(Math.max(0, todas.findIndex((o) => o.value === value)));
    setAbierto(true);
  };

  const elegir = (opcion) => {
    onChange(opcion.value);
    setAbierto(false);
    boton.current.focus();
  };

  useEffect(() => {
    if (!abierto) return undefined;
    panel.current?.querySelector('input, [role="listbox"]')?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: 'nearest' });
    const fuera = (e) => !raiz.current.contains(e.target) && setAbierto(false);
    document.addEventListener('pointerdown', fuera);
    return () => document.removeEventListener('pointerdown', fuera);
  }, [abierto]);

  useEffect(() => {
    if (abierto) panel.current?.querySelector('[data-activo="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [abierto, activo]);

  const teclado = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const paso = e.key === 'ArrowDown' ? 1 : -1;
      setActivo((a) => (a + paso + visibles.length) % Math.max(1, visibles.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (visibles[activo]) elegir(visibles[activo]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setAbierto(false);
      boton.current.focus();
    } else if (e.key === 'Tab') {
      setAbierto(false);
    }
  };

  return (
    <div ref={raiz} className="relative w-full text-left">
      {label && <span id={`${id}-label`} className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>}
      <button
        ref={boton}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-labelledby={label ? `${id}-label ${id}-valor` : undefined}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
        onKeyDown={(e) => !abierto && e.key === 'ArrowDown' && (e.preventDefault(), abrir())}
        className={`field flex items-center justify-between gap-2 text-left disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed ${abierto ? 'border-primary ring-2 ring-primary/20' : ''}`}
        {...props}
      >
        <span id={`${id}-valor`} className={`truncate ${elegida ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
          {elegida?.label ?? placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 shrink-0 text-gray-400 transition-transform ${abierto ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}

      {abierto && (
        <div ref={panel} onKeyDown={teclado} className="absolute z-30 mt-1 w-full min-w-[12rem] rounded-xl border border-gray-200 bg-white shadow-xl animate-pop overflow-hidden">
          {buscable && (
            <div className="relative border-b border-gray-100">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
              <input
                value={filtro}
                onChange={(e) => { setFiltro(e.target.value); setActivo(0); }}
                placeholder="Buscar..."
                aria-label="Buscar opción"
                className="w-full pl-9 pr-3 py-2.5 text-sm focus:outline-none"
              />
            </div>
          )}
          <ul role="listbox" tabIndex={-1} className="max-h-60 overflow-y-auto py-1 focus:outline-none">
            {visibles.map((o, i) => (
              <li
                key={o.value || '_'}
                role="option"
                aria-selected={o.value === value}
                data-activo={i === activo}
                onClick={() => elegir(o)}
                onMouseEnter={() => setActivo(i)}
                className={`flex items-center justify-between gap-2 px-3 py-2 text-sm cursor-pointer ${i === activo ? 'bg-red-50' : ''} ${o.value === value ? 'text-primary font-semibold' : 'text-gray-700'}`}
              >
                <span className="truncate">{o.label}</span>
                <span className="flex items-center gap-2 shrink-0">
                  {o.count !== undefined && <span className="text-xs text-gray-400">{o.count}</span>}
                  {o.value === value && <Check className="w-4 h-4" aria-hidden="true" />}
                </span>
              </li>
            ))}
            {visibles.length === 0 && <li className="px-3 py-3 text-sm text-gray-500">Sin coincidencias</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
