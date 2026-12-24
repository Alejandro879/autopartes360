/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { animate, motion } from 'framer-motion';
import { BadgePercent, ClipboardList, Clock, MapPin, MessageCircle, Package, Search, ShieldCheck, Store, Truck } from 'lucide-react';
import { MARCAS } from '../config';
import categorias from '../data/categories.json';
import { BLANCO, NEGRO, ROJO } from './colores';

const aparecer = (espera = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: espera, duration: 0.45, ease: 'easeOut' },
});

/** El punto del video: cae, se aplasta y rebota. */
function Punto({ color }) {
  return (
    <motion.span aria-hidden="true" className="block h-4 w-4 rounded-full" style={{ background: color }}
      animate={{ y: [-28, 0, -28], scaleX: [0.8, 1.4, 0.8], scaleY: [1.35, 0.7, 1.35] }}
      transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }} />
  );
}

function Titulo({ children, espera = 0.35 }) {
  return (
    <motion.h2 {...aparecer(espera)} className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
      {children}
    </motion.h2>
  );
}

function Contador({ hasta, etiqueta, espera }) {
  const numero = useRef(null);
  useEffect(() => {
    const control = animate(0, hasta, {
      delay: espera, duration: 1.4, ease: 'easeOut',
      onUpdate: (v) => { if (numero.current) numero.current.textContent = Math.round(v); },
    });
    return () => control.stop();
  }, [hasta, espera]);
  return (
    <motion.div {...aparecer(espera)}>
      <p ref={numero} className="text-6xl font-bold tabular-nums sm:text-8xl">0</p>
      <p className="text-sm font-medium sm:text-lg">{etiqueta}</p>
    </motion.div>
  );
}

function SiempreAbierto() {
  return (
    <>
      <Punto color={BLANCO} />
      <Titulo>Tu tienda nunca cierra</Titulo>
      <div className="flex justify-center gap-6 sm:gap-14">
        <Contador hasta={24} etiqueta="horas" espera={0.6} />
        <Contador hasta={7} etiqueta="días" espera={0.8} />
        <Contador hasta={365} etiqueta="al año" espera={1} />
      </div>
      <motion.p {...aparecer(2.2)} className="text-lg sm:text-2xl">Recibe pedidos mientras duermen.</motion.p>
    </>
  );
}

const ANCHO_TEL = 390;
const ALTO_TEL = 780;

/** La tienda real dentro de un teléfono, bajando sola. */
function Telefono() {
  const marco = useRef(null);
  const [alto] = useState(() => Math.min(500, window.innerHeight * 0.55, (window.innerWidth * 0.8 * ALTO_TEL) / ANCHO_TEL));
  const [cargado, setCargado] = useState(false);
  const escala = alto / ALTO_TEL;

  useEffect(() => {
    if (!cargado) return undefined;
    let raf;
    const inicio = performance.now();
    const bajar = (ahora) => {
      const p = Math.min(1, Math.max(0, (ahora - inicio - 800) / 4500));
      marco.current?.contentWindow?.scrollTo({ top: p * 1600, behavior: 'instant' });
      if (p < 1) raf = requestAnimationFrame(bajar);
    };
    raf = requestAnimationFrame(bajar);
    return () => cancelAnimationFrame(raf);
  }, [cargado]);

  return (
    <motion.div {...aparecer(0.5)} className="overflow-hidden rounded-[2rem] border-[6px] border-black bg-white shadow-2xl"
      style={{ width: ANCHO_TEL * escala + 12, height: alto + 12 }}>
      <iframe ref={marco} src="/" title="Tienda Autopartes360" tabIndex={-1} onLoad={() => setCargado(true)}
        className="pointer-events-none origin-top-left border-0"
        style={{ width: ANCHO_TEL, height: ALTO_TEL, transform: `scale(${escala})` }} />
    </motion.div>
  );
}

function CaraEnInternet() {
  return (
    <>
      <Titulo espera={0.2}>Tu cara en internet</Titulo>
      <Telefono />
      <motion.p {...aparecer(1)} className="font-medium sm:text-xl">Catálogo, carrito y pedidos por WhatsApp.</motion.p>
    </>
  );
}

function Lista({ items, fondoIcono, colorIcono = BLANCO }) {
  return (
    <ul className="flex max-w-md flex-col gap-4 text-left text-base sm:text-xl">
      {items.map((
        // eslint-disable-next-line no-unused-vars
        [Icono, texto], i,
      ) => (
        <motion.li key={texto} {...aparecer(0.8 + i * 0.45)} className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ background: fondoIcono, color: colorIcono }}>
            <Icono className="h-6 w-6" />
          </span>
          {texto}
        </motion.li>
      ))}
    </ul>
  );
}

const PRODUCTOS = categorias.reduce((suma, c) => suma + c.total, 0);

const YA_TIENEN = [
  [Package, 'Catálogo nuevo con los productos de su inventario'],
  [Search, 'Búsqueda por marca, modelo y año'],
  [MessageCircle, 'Pedidos directos por WhatsApp'],
  [BadgePercent, 'Sin comisiones por venta'],
];

function EstoYaEsSuyo() {
  return (
    <>
      <Titulo espera={0.2}>Esto ya es suyo</Titulo>
      <Contador hasta={PRODUCTOS} etiqueta="productos publicados" espera={0.5} />
      <Lista items={YA_TIENEN} fondoIcono={ROJO} />
    </>
  );
}

const BENEFICIOS = [
  [Store, 'Venden por su propio canal, sin depender de un marketplace'],
  [Clock, 'El cliente arma su pedido a cualquier hora'],
  [ClipboardList, 'Ustedes reciben el detalle listo, con productos y total'],
];

function Beneficios() {
  return (
    <>
      <Punto color={BLANCO} />
      <Titulo>Lo que ganan desde hoy</Titulo>
      <Lista items={BENEFICIOS} fondoIcono={BLANCO} colorIcono={ROJO} />
    </>
  );
}

const RAZONES = [
  [ShieldCheck, 'Repuestos nuevos y garantizados'],
  [Truck, 'Envíos a todo Chile'],
  [MapPin, 'Tienda física en Santiago Centro'],
];

function Confianza() {
  return (
    <>
      <Punto color={ROJO} />
      <Titulo>Un portal que transmite confianza</Titulo>
      <Lista items={RAZONES} fondoIcono={ROJO} />
      <motion.div {...aparecer(2)} className="grid grid-cols-3 gap-3">
        {MARCAS.map(({ nombre, logo }) => (
          <span key={nombre} className="flex h-14 w-24 items-center justify-center rounded-lg bg-white p-2 sm:w-28">
            <img src={logo} alt={nombre} className="max-h-full max-w-full object-contain" />
          </span>
        ))}
      </motion.div>
    </>
  );
}

const CHAT = [
  ['cliente', '¿Tienen pastillas de freno para un MG ZS 2020?', 0.8],
  ['ia', '¡Hola! Sí, te ayudo. ¿Las buscas delanteras o traseras?', 2.1],
  ['cliente', 'Delanteras 🙌', 3.3],
  ['ia', 'Perfecto. Dejo tu pedido listo para que lo confirmen por WhatsApp.', 4.5],
];

function Inteligencia() {
  return (
    <>
      <motion.span {...aparecer(0.2)} className="rounded-full px-4 py-1 text-sm font-semibold text-white" style={{ background: ROJO }}>
        Próximo paso
      </motion.span>
      <Titulo>Atención con inteligencia artificial</Titulo>
      <div className="flex w-full max-w-sm flex-col gap-3 text-left text-sm sm:text-base">
        {CHAT.map(([quien, texto, espera]) => (
          <motion.p key={texto} {...aparecer(espera)}
            className={`max-w-[85%] rounded-2xl px-4 py-3 ${quien === 'ia' ? 'self-start rounded-bl-sm bg-black text-white' : 'self-end rounded-br-sm bg-gray-200 text-black'}`}>
            {texto}
          </motion.p>
        ))}
      </div>
    </>
  );
}

const ETAPAS = [
  ['Hoy', 'Tienda abierta 24/7'],
  ['Próximo', 'Asistente con inteligencia artificial'],
  ['Próximo', 'Sincronización automática con el inventario'],
  ['Después', 'Mejoras según lo que pidan sus clientes'],
];

function Crecimiento() {
  return (
    <>
      <Titulo espera={0.2}>Y va a crecer con ustedes</Titulo>
      <ol className="relative flex flex-col gap-7 text-left">
        <motion.span aria-hidden="true" className="absolute left-[11px] top-3 w-0.5 origin-top bg-white" style={{ bottom: 12 }}
          initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.8, duration: 2.8 }} />
        {ETAPAS.map(([cuando, que], i) => (
          <motion.li key={que} {...aparecer(0.8 + i * 0.9)} className="relative flex items-center gap-5">
            <span className="h-6 w-6 shrink-0 rounded-full border-4 border-white" style={{ background: i === 0 ? BLANCO : ROJO }} />
            <span>
              <strong className="block text-lg sm:text-2xl">{cuando}</strong>
              <span className="text-sm sm:text-lg">{que}</span>
            </span>
          </motion.li>
        ))}
      </ol>
      <motion.p {...aparecer(4.3)} className="max-w-md text-balance text-lg font-semibold sm:text-2xl">
        No te entrego una página y me voy: tendrás soporte para seguir mejorando y creciendo tu canal de venta.
      </motion.p>
    </>
  );
}

// [componente, fondo, color del texto, duración en ms]
export const ESCENAS = [
  [SiempreAbierto, ROJO, BLANCO, 5500],
  [CaraEnInternet, BLANCO, NEGRO, 6500],
  [EstoYaEsSuyo, NEGRO, BLANCO, 7500],
  [Beneficios, ROJO, BLANCO, 6500],
  [Confianza, NEGRO, BLANCO, 6000],
  [Inteligencia, BLANCO, NEGRO, 7500],
  [Crecimiento, ROJO, BLANCO, 9500],
];
