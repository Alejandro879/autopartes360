import { useCallback, useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Intro from '../regalo/Intro';
import { ESCENAS } from '../regalo/Escenas';
import { BLANCO, NEGRO, ROJO } from '../regalo/colores';

const FINAL = ESCENAS.length + 1; // 0 = intro, luego las escenas y la dedicatoria

// Nieve hecha con el mismo punto de la animación
const NIEVE = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  lado: 4 + (i % 4) * 2,
  duracion: 5 + (i % 5),
  espera: (i % 9) * 0.6,
}));

function Dedicatoria({ onRepetir }) {
  const linea = (espera) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: espera, duration: 0.6 },
  });
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {NIEVE.map((copo, i) => (
          <motion.span key={i} className="absolute top-0 rounded-full bg-white/70"
            style={{ left: copo.left, width: copo.lado, height: copo.lado }}
            initial={{ y: -20 }} animate={{ y: '100vh' }}
            transition={{ duration: copo.duracion, delay: copo.espera, repeat: Infinity, ease: 'linear' }} />
        ))}
      </div>
      <motion.p {...linea(0.5)} className="text-lg font-semibold sm:text-2xl" style={{ color: ROJO }}>Feliz Navidad</motion.p>
      <motion.h1 {...linea(1)} className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
        Albimar Alvarado <span className="block text-2xl font-medium sm:text-3xl">y</span> Yehison Herrera
      </motion.h1>
      <motion.p {...linea(1.8)} className="max-w-md text-balance text-base text-gray-300 sm:text-xl">
        Este es mi regalo: un nuevo canal de venta para su emprendimiento, abierto todos los días del año.
      </motion.p>
      <motion.p {...linea(2.6)} className="text-sm text-gray-400 sm:text-base">Con cariño, Luis Alejandro</motion.p>
      <motion.div {...linea(3.2)} className="relative flex flex-col items-center gap-4">
        <Link to="/" className="rounded-full px-10 py-4 text-lg font-semibold text-white transition hover:scale-105" style={{ background: ROJO }}>
          Ver la página
        </Link>
        <button type="button" onClick={onRepetir} className="text-sm text-gray-400 underline">Ver de nuevo</button>
      </motion.div>
    </>
  );
}

export default function Regalo() {
  const [escena, setEscena] = useState(0);
  const siguiente = useCallback(() => setEscena((e) => Math.min(FINAL, e + 1)), []);

  useEffect(() => {
    const duracion = ESCENAS[escena - 1]?.[3];
    if (!duracion) return undefined;
    const reloj = setTimeout(siguiente, duracion);
    return () => clearTimeout(reloj);
  }, [escena, siguiente]);

  const [Contenido, fondo, color] = escena === FINAL ? [Dedicatoria, NEGRO, BLANCO] : ESCENAS[escena - 1] ?? [];

  return (
    // Es un regalo animado: se reproduce aunque el sistema pida menos movimiento (se puede saltar)
    <MotionConfig reducedMotion="never">
      <PageMeta titulo="Un regalo para ustedes" />
      <div className="fixed inset-0 overflow-hidden" style={{ background: BLANCO }}>
        {escena === 0 && <Intro onFin={siguiente} />}
        <AnimatePresence>
          {Contenido && (
            // Cada escena entra como un círculo que crece, igual que en la intro.
            // La anterior se queda debajo hasta que la nueva la cubre.
            <motion.section key={escena} className="absolute inset-0 overflow-y-auto" style={{ background: fondo, color }}
              initial={{ clipPath: 'circle(0% at 50% 42%)' }}
              animate={{ clipPath: 'circle(150% at 50% 42%)' }}
              exit={{ opacity: 0.99, transition: { duration: 0.7 } }}
              transition={{ duration: 0.7, ease: [0.6, 0, 0.8, 0.4] }}>
              <div className="flex min-h-full flex-col items-center justify-center gap-6 px-6 py-14 text-center sm:gap-8">
                <Contenido onRepetir={() => setEscena(0)} />
              </div>
            </motion.section>
          )}
        </AnimatePresence>
        {escena < FINAL && (
          <button type="button" onClick={() => setEscena(FINAL)}
            className="absolute bottom-4 right-4 z-10 rounded-full bg-black/45 px-4 py-2 text-sm text-white">
            Saltar
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
