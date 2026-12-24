import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Gift, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Intro, { DURACION_INTRO } from '../regalo/Intro';
import { ESCENAS } from '../regalo/Escenas';
import { BLANCO, NEGRO, ROJO } from '../regalo/colores';
import * as sonido from '../regalo/sonido';

const INICIO = -1; // pantalla con el botón; 0 = intro, luego las escenas
const FINAL = ESCENAS.length + 1; // y al final la dedicatoria

// Cuánto dura cada tramo, para la barra de avance
const DURACIONES = [DURACION_INTRO, ...ESCENAS.map((e) => e[3])];
const TOTAL = DURACIONES.reduce((a, b) => a + b, 0);

// Nieve hecha con el mismo punto de la animación
const NIEVE = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  lado: 4 + (i % 4) * 2,
  duracion: 5 + (i % 5),
  espera: (i % 9) * 0.6,
}));

function Nieve() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {NIEVE.map((copo, i) => (
        <motion.span key={i} className="absolute top-0 rounded-full bg-white/70"
          style={{ left: copo.left, width: copo.lado, height: copo.lado }}
          initial={{ y: -20 }} animate={{ y: '100vh' }}
          transition={{ duration: copo.duracion, delay: copo.espera, repeat: Infinity, ease: 'linear' }} />
      ))}
    </div>
  );
}

/** Reduce el contenido lo necesario para que quepa entero en cualquier pantalla. */
function Ajustar({ children }) {
  const caja = useRef(null);
  const contenido = useRef(null);
  useLayoutEffect(() => {
    const ajustar = () => {
      const escala = Math.min(1, caja.current.clientHeight / contenido.current.offsetHeight);
      contenido.current.style.transform = `scale(${escala})`;
    };
    const observador = new ResizeObserver(ajustar);
    observador.observe(caja.current);
    observador.observe(contenido.current);
    ajustar();
    return () => observador.disconnect();
  }, []);
  return (
    <div ref={caja} className="absolute inset-x-0 bottom-16 top-5 flex items-center justify-center">
      <div ref={contenido} className="flex w-full shrink-0 flex-col items-center gap-5 px-6 text-center sm:gap-8">
        {children}
      </div>
    </div>
  );
}

function PantallaInicio({ onAbrir }) {
  // Solo entran una vez, una detrás de otra
  const entrada = (espera) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: espera, duration: 0.6, ease: 'easeOut' },
  });
  return (
    <Ajustar>
      <motion.img {...entrada(0.1)} src="/logo-transparente.png" alt="Autopartes360" className="w-56 sm:w-80" />
      <motion.p {...entrada(0.3)} className="text-balance text-xl font-semibold text-black sm:text-3xl">
        Albimar y Yehison, esto es para ustedes
      </motion.p>
      <motion.div {...entrada(0.5)}>
        <button type="button" onClick={onAbrir} style={{ background: ROJO }}
          className="flex items-center gap-3 rounded-md px-8 py-3.5 text-base font-semibold text-white transition-[filter] hover:brightness-90">
          <Gift className="h-5 w-5" aria-hidden="true" />
          Abrir mi regalo
        </button>
      </motion.div>
      <motion.p {...entrada(0.7)} className="flex items-center gap-2 text-sm text-gray-500">
        <Volume2 className="h-4 w-4" aria-hidden="true" />
        Sube el volumen
      </motion.p>
    </Ajustar>
  );
}

function Dedicatoria({ onRepetir }) {
  const linea = (espera) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: espera, duration: 0.6 },
  });
  return (
    <>
      <motion.p {...linea(0.5)} className="text-lg font-semibold sm:text-2xl" style={{ color: ROJO }}>Feliz Navidad</motion.p>
      <motion.h1 {...linea(1)} className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
        Albimar Alvarado <span className="block text-2xl font-medium sm:text-3xl">y</span> Yehison Herrera
      </motion.h1>
      <motion.p {...linea(1.8)} className="max-w-md text-balance text-base text-gray-300 sm:text-xl">
        Este es mi regalo: un nuevo canal de venta para su emprendimiento, abierto todos los días del año.
      </motion.p>
      <motion.p {...linea(2.6)} className="text-sm text-gray-400 sm:text-base">Con cariño, Luis Alejandro</motion.p>
      <motion.div {...linea(3.2)} className="relative flex flex-col items-center gap-4">
        <Link to="/catalogo" className="rounded-md px-8 py-3.5 text-base font-semibold text-white transition-[filter] hover:brightness-90" style={{ background: ROJO }}>
          Ver la página
        </Link>
        <button type="button" onClick={onRepetir} className="text-sm text-gray-400 underline">Ver de nuevo</button>
      </motion.div>
    </>
  );
}

const control = 'flex h-10 items-center justify-center rounded-full bg-black/45 text-white';

export default function Regalo() {
  const [escena, setEscena] = useState(INICIO);
  const [pausa, setPausa] = useState(false);
  const [mudo, setMudo] = useState(false);
  const barra = useRef(null);
  const transcurrido = useRef(0);
  const siguiente = useCallback(() => setEscena((e) => Math.min(FINAL, e + 1)), []);
  const reproduciendo = escena > INICIO && escena < FINAL;

  // Reloj de la escena actual: avanza la barra y pasa a la siguiente
  useEffect(() => { transcurrido.current = 0; }, [escena]);
  useEffect(() => {
    if (!reproduciendo || pausa) return undefined;
    const antes = DURACIONES.slice(0, escena).reduce((a, b) => a + b, 0);
    let raf;
    let previo;
    const paso = (ahora) => {
      transcurrido.current += Math.min(100, ahora - (previo ?? ahora));
      previo = ahora;
      const avance = Math.min(transcurrido.current, DURACIONES[escena]);
      if (barra.current) barra.current.style.width = `${((antes + avance) / TOTAL) * 100}%`;
      // La intro avisa sola cuando termina
      if (escena > 0 && transcurrido.current >= DURACIONES[escena]) siguiente();
      else raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [escena, pausa, reproduciendo, siguiente]);

  useEffect(() => {
    if (escena === FINAL) sonido.sonarDedicatoria();
    else if (escena > 0) sonido.sonarEscena(escena - 1);
  }, [escena]);

  // Al salir hacia la tienda: sin sonidos pendientes ni pantalla completa
  useEffect(() => () => {
    sonido.detener();
    sonido.detenerMusica();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }, []);

  const irA = (destino) => {
    sonido.detener();
    sonido.reanudar();
    setPausa(false);
    setEscena(destino);
  };

  const abrir = () => {
    sonido.activar();
    sonido.iniciarMusica();
    // En iPhone no existe para páginas: se reproduce igual, sin pantalla completa
    document.documentElement.requestFullscreen?.().catch(() => {});
    setEscena(0);
  };

  const alternarPausa = () => {
    if (pausa) sonido.reanudar();
    else sonido.pausar();
    setPausa(!pausa);
  };

  const alternarMudo = () => {
    sonido.silenciar(!mudo);
    setMudo(!mudo);
  };

  const [Contenido, fondo, color] = escena === FINAL ? [Dedicatoria, NEGRO, BLANCO] : ESCENAS[escena - 1] ?? [];

  return (
    // Es un regalo animado: se reproduce aunque el sistema pida menos movimiento (se puede saltar)
    <MotionConfig reducedMotion="never">
      <PageMeta titulo="Un regalo para ustedes" />
      <div className="fixed inset-0 overflow-hidden" style={{ background: BLANCO }}>
        {escena === INICIO && <PantallaInicio onAbrir={abrir} />}
        {escena === 0 && <Intro onFin={siguiente} pausa={pausa} />}
        <AnimatePresence>
          {Contenido && (
            // Cada escena entra como un círculo que crece, igual que en la intro.
            // La anterior se queda debajo hasta que la nueva la cubre.
            <motion.section key={escena} className="absolute inset-0 overflow-hidden" style={{ background: fondo, color }}
              initial={{ clipPath: 'circle(0% at 50% 42%)' }}
              animate={{ clipPath: 'circle(150% at 50% 42%)' }}
              exit={{ opacity: 0.99, transition: { duration: 0.7 } }}
              transition={{ duration: 0.7, ease: [0.6, 0, 0.8, 0.4] }}>
              {escena === FINAL && <Nieve />}
              <Ajustar>
                <Contenido onRepetir={() => irA(0)} />
              </Ajustar>
            </motion.section>
          )}
        </AnimatePresence>
        {escena > INICIO && (
          <>
            {reproduciendo && (
              <div className="absolute inset-x-0 top-0 z-10 h-1.5 bg-gray-500/40">
                <div ref={barra} className="h-full" style={{ background: ROJO, boxShadow: '0 0 0 1px #fff8' }} />
              </div>
            )}
            <div className="absolute inset-x-4 bottom-4 z-10 flex gap-2">
              {reproduciendo && (
                <button type="button" onClick={alternarPausa} aria-label={pausa ? 'Reproducir' : 'Pausar'} className={`${control} w-10`}>
                  {pausa ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
                </button>
              )}
              <button type="button" onClick={alternarMudo} aria-label={mudo ? 'Activar sonido' : 'Silenciar'} className={`${control} w-10`}>
                {mudo ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
              {reproduciendo && (
                <button type="button" onClick={() => irA(FINAL)} className={`${control} ml-auto px-4 text-sm`}>Saltar</button>
              )}
            </div>
          </>
        )}
      </div>
    </MotionConfig>
  );
}
