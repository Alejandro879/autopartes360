import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const LADOS = {
  right: { clase: 'right-0 top-0 h-full w-full max-w-md', oculto: { x: '100%' } },
  left: { clase: 'left-0 top-0 h-full w-80 max-w-[85vw]', oculto: { x: '-100%' } },
  bottom: { clase: 'inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl', oculto: { y: '100%' } },
};

function Panel({ onClose, titulo, side, children, footer }) {
  const ref = useRef(null);
  const cerrar = useRef(onClose);
  useEffect(() => { cerrar.current = onClose; });

  useEffect(() => {
    const anterior = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current.focus();

    const teclado = (e) => {
      if (e.key === 'Escape' && !e.defaultPrevented) cerrar.current();
      if (e.key !== 'Tab') return;
      // El foco no sale del panel mientras está abierto
      const focos = [...ref.current.querySelectorAll('a[href], button:not(:disabled), input, select, textarea')];
      const primero = focos[0];
      const ultimo = focos[focos.length - 1];
      if (e.shiftKey && (document.activeElement === primero || document.activeElement === ref.current)) {
        e.preventDefault();
        ultimo?.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero?.focus();
      }
    };
    document.addEventListener('keydown', teclado);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', teclado);
      anterior?.focus?.({ preventScroll: true });
    };
  }, []);

  const { clase, oculto } = LADOS[side];

  return (
    <div className="fixed inset-0 z-50">
      <motion.div className="absolute inset-0 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        tabIndex={-1}
        initial={oculto}
        animate={{ x: 0, y: 0 }}
        exit={oculto}
        transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
        className={`absolute flex flex-col bg-white shadow-2xl focus:outline-none ${clase}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">{titulo}</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="p-1 rounded-lg text-gray-500 hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="border-t border-gray-200 px-5 py-4">{footer}</div>}
      </motion.div>
    </div>
  );
}

export default function Drawer({ open, ...props }) {
  return createPortal(<AnimatePresence>{open && <Panel {...props} />}</AnimatePresence>, document.body);
}
