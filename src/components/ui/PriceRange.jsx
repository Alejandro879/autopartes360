import { useState } from 'react';
import { formatCLP } from '../../config';

const PASO = 1000;

/** Un control de precio con dos puntas que no pueden cruzarse. */
export default function PriceRange({ min, max, value, onCommit }) {
  const [arrastre, setArrastre] = useState(null);
  const [desde, hasta] = arrastre ?? value;
  const porcentaje = (v) => (max > min ? ((v - min) / (max - min)) * 100 : 0);

  const confirmar = () => {
    if (!arrastre) return;
    onCommit(arrastre);
    setArrastre(null);
  };

  const punta = (indice, etiqueta) => (
    <input
      type="range"
      aria-label={etiqueta}
      min={min}
      max={max}
      step={PASO}
      value={indice === 0 ? desde : hasta}
      onChange={(e) => {
        const v = Number(e.target.value);
        setArrastre(indice === 0 ? [Math.min(v, hasta - PASO), hasta] : [desde, Math.max(v, desde + PASO)]);
      }}
      onPointerUp={confirmar}
      onKeyUp={confirmar}
      onBlur={confirmar}
      className="range-thumb"
    />
  );

  return (
    <div>
      <p className="flex justify-between text-sm font-medium text-gray-900 mb-3">
        <span>{formatCLP(desde)}</span>
        <span>{formatCLP(hasta)}</span>
      </p>
      <div className="relative h-5">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-200" />
        <div className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-primary" style={{ left: `${porcentaje(desde)}%`, right: `${100 - porcentaje(hasta)}%` }} />
        {punta(0, 'Precio mínimo')}
        {punta(1, 'Precio máximo')}
      </div>
    </div>
  );
}
