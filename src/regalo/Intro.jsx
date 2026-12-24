import { useEffect, useRef, useState } from 'react';
import { BLANCO, NEGRO, ROJO } from './colores';
import { sonarCuadro } from './sonido';

// Réplica cuadro a cuadro (30 fps) del video de referencia, sobre un lienzo de 720x1280.
// Las posiciones del punto están medidas en el video: [x, y, radio mayor, radio menor, ángulo].
const FPS = 30;
export const FIN = 350;
export const DURACION_INTRO = (FIN / 30) * 1000;

const REBOTE = [
  ...Array(6).fill([93, 507, 39, 16, 54]),
  [117,543,39,16,61],[134,581,38,16,68],[146,601,22,15,15],[158,588,29,16,112],[172,561,28,15,118],[185,540,25,15,130],
  [199,527,21,15,150],[210,523,18,15,167],[214,522,15,14,163],[220,522,18,15,6],[231,526,21,15,25],[244,536,24,15,45],
  [257,555,26,15,59],[270,580,27,15,67],[277,598,20,15,57],[289,598,20,16,121],[295,581,30,16,109],[305,558,28,16,116],
  [316,542,25,16,130],[328,532,21,16,152],[335,530,18,15,175],[337,529,16,15,10],[344,531,20,16,21],[355,537,23,16,37],
  [367,549,26,16,53],[378,569,28,16,63],[388,590,28,16,67],[395,603,19,13,16],[409,598,21,15,130],[420,581,26,15,124],
  [435,561,24,15,135],[450,549,22,15,148],[463,544,20,15,166],[472,542,17,15,174],[476,542,15,14,145],[478,541,16,15,8],
  [483,543,18,15,12],[493,547,20,15,24],[504,552,21,15,33],[516,564,23,15,48],[529,580,24,15,57],[539,596,23,15,53],
  [553,606,23,10,178],[571,595,29,16,140],[592,576,34,16,141],[622,555,36,16,149],[656,538,37,16,157],[688,528,33,17,162],
  [708,522,16,11,95],[678,519,18,11,97],[649,516,20,12,101],[619,512,22,13,103],[588,509,24,13,107],[559,506,26,14,109],
  [528,504,28,14,113],[498,501,30,15,116],[469,498,32,15,119],[438,494,34,16,122],[408,492,36,16,125],[389,522,35,16,120],
  [372,553,34,16,116],[358,582,32,16,114],[351,599,20,15,135],[346,592,25,16,90],[346,572,27,16,91],[347,552,25,16,91],
  [347,535,23,16,89],[347,521,21,16,89],[347,511,20,16,89],[347,504,18,15,86],[347,500,16,15,78],[347,500,16,15,30],
  [347,502,17,16,83],[347,508,19,16,82],[347,517,21,16,88],[352,533,17,17,177],
];

// Círculo que crece desde el punto y tapa la pantalla (cuadros 81 a 87)
const EXPANSION = [18, 29, 80, 90, 156, 224, 900];

// Vuelo final del punto antes de quedar como punto del logo (desplazamientos)
const VUELO = [
  [2,-7],[4,-15],[6,-22],[8,-30],[10,-37],[13,-44],[14,-51],[16,-58],[18,-65],[20,-71],[22,-77],[24,-83],[26,-88],[28,-93],
  [29,-98],[31,-102],[33,-106],[34,-110],[36,-113],[37,-115],[39,-118],[40,-119],[41,-121],[42,-121],[44,-121],[45,-121],
  [46,-120],[47,-119],[48,-117],[49,-115],[49,-112],[50,-109],[50,-105],[51,-102],[51,-97],[51,-93],[51,-88],[50,-82],
  [50,-77],[49,-71],[49,-65],[48,-59],[47,-52],[46,-45],[44,-38],[43,-31],[42,-23],[40,-16],[39,-8],[37,-1],[35,7],[33,15],
  [31,16],[29,16],[27,16],[25,16],[23,16],[21,16],[19,16],[17,16],
];

const PALABRAS = [
  ['confianza', 84, 9],
  ['ventas', 240, 21],
  ['atención', 359, 34],
  ['tecnología', 494, 48],
];

const fondoIntro = (f) => (f < 9 ? BLANCO : f < 21 ? NEGRO : f < 34 ? ROJO : f < 48 ? BLANCO : f < 69 ? NEGRO : f < 81 ? ROJO : f < 88 ? BLANCO : NEGRO);

// Logo real (public/logo-transparente.png, 1764x892) colocado en el lienzo
const ANCHO = 330;
const ESCALA = ANCHO / 1764;
const X0 = (720 - ANCHO) / 2;
const Y0 = 551;

// Piezas que el punto va "construyendo": [polígono, caja que se revela, cuadro de inicio]
const PIEZAS = [
  ['0,160 600,160 573,562 572,738 600,892 0,892', [160, 892], 103],
  ['600,160 1100,160 1055,510 1085,690 1000,892 600,892 572,738 573,562', [160, 892], 127],
  ['1100,160 1764,160 1764,892 1000,892 1085,690 1055,510', [160, 892], 151],
  ['0,0 748,0 748,158 0,158', [0, 158], 175],
  ['748,0 1764,0 1764,158 748,158', [0, 158], 193],
];

const limitar = (v) => Math.min(1, Math.max(0, v));
const mezcla = (a, b, p) => a + (b - a) * p;

// Mientras el logo se arma, se mantiene centrado lo que ya es visible
const desplazamiento = (f) => {
  const dx = (bordeDerecho) => ((1764 - bordeDerecho) / 2) * ESCALA;
  return mezcla(mezcla(dx(575), dx(1085), limitar((f - 119) / 8)), 0, limitar((f - 143) / 8));
};

// Recorrido del punto junto al logo: [cuadro de llegada, x, y, cuadro de salida]
const PARADAS = [
  [100, 215, 712, 100],
  [105, 423, 712, 118],
  [127, 468, 712, 142],
  [151, 534, 712, 166],
  [175, 337, 581, 184],
  [193, 534, 581, 204],
  [213, 536, 703, 213],
];

function puntoLogo(f) {
  if (f >= 213) {
    const [dx, dy] = VUELO[Math.min(VUELO.length - 1, f - 213)];
    return [536 + dx, 703 + dy, 5.5, 5.5, 0];
  }
  const i = PARADAS.findIndex(([llega]) => f < llega);
  const [, x1, y1, sale] = PARADAS[i - 1];
  const [llega, x2, y2] = PARADAS[i];
  const achicar = limitar((f - 204) / 9);
  const forma = [mezcla(14, 5.5, achicar), mezcla(6, 5.5, achicar), (f * 8) % 180];
  if (f <= sale) return [x1, y1, ...forma];
  const p = limitar((f - sale) / (llega - sale));
  return [mezcla(x1, x2, p), mezcla(y1, y2, p) - Math.sin(p * Math.PI) * 40, ...forma];
}

const Punto = ({ datos: [x, y, rx, ry, angulo], color }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${angulo} ${x} ${y})`} fill={color} />
);

function Logo({ f }) {
  const claro = f >= 283; // la segunda frase va sobre fondo blanco
  const salida = [0, 7, 32, 88, 188, 340, 520, 720, 900, 900][Math.max(0, Math.min(9, f - 340))];
  const dx = desplazamiento(f) + salida;
  const frase = claro ? 'Es tu nuevo canal de venta.' : 'No es una página web.';

  return (
    <>
      <g transform={`translate(${X0 + dx} ${Y0}) scale(${ESCALA})`}>
        {PIEZAS.map(([puntos, [arriba, abajo], inicio], i) => {
          const p = limitar((f - inicio) / 7);
          if (p === 0) return null;
          return (
            <g key={inicio} clipPath={`url(#pieza${i})`}>
              <clipPath id={`pieza${i}`}><polygon points={puntos} /></clipPath>
              <clipPath id={`sube${i}`}>
                <rect x="0" y={abajo - (abajo - arriba) * p} width="1764" height={(abajo - arriba) * p} />
              </clipPath>
              <g clipPath={`url(#sube${i})`}>
                {/* "AUTOPARTES" es negro: sobre fondo negro se pinta blanco */}
                <image href="/logo-transparente.png" width="1764" height="892" filter={i >= 3 && !claro ? 'url(#blanco)' : undefined} />
              </g>
            </g>
          );
        })}
      </g>
      <text x={360 + salida} y="764" textAnchor="middle" fontSize="22" fontWeight="500"
        fill={claro ? NEGRO : BLANCO} opacity={claro ? 1 : limitar((f - 199) / 6)}>
        {frase}
      </text>
      <Punto datos={puntoLogo(f).map((v, i) => (i === 0 ? v + salida + (f >= 213 ? desplazamiento(f) : 0) : v))} color={ROJO} />
    </>
  );
}

export default function Intro({ onFin, pausa }) {
  const [f, setF] = useState(0);
  const fin = useRef(onFin);
  useEffect(() => { fin.current = onFin; }, [onFin]);
  const detenido = useRef(pausa);
  useEffect(() => { detenido.current = pausa; }, [pausa]);

  useEffect(() => {
    let raf;
    let previo;
    let tiempo = 0;
    let cancelado = false;
    let sonado = 0;
    const paso = (ahora) => {
      // Se acota el salto para que no se pierdan escenas si la pestaña se congela
      if (!detenido.current) tiempo += Math.min(100, ahora - (previo ?? ahora));
      previo = ahora;
      const cuadro = Math.floor((tiempo / 1000) * FPS);
      if (cuadro >= FIN) return fin.current();
      while (sonado < cuadro) sonarCuadro((sonado += 1));
      setF(cuadro);
      raf = requestAnimationFrame(paso);
    };
    const comenzar = () => { if (!cancelado) raf = requestAnimationFrame(paso); };
    const logo = new Image();
    logo.src = '/logo-transparente.png';
    logo.decode().then(comenzar, comenzar);
    return () => { cancelado = true; cancelAnimationFrame(raf); };
  }, []);

  const fondo = f >= 283 ? BLANCO : f >= 100 ? NEGRO : fondoIntro(f);
  const tinta = fondo === BLANCO ? NEGRO : BLANCO;

  return (
    <div className="absolute inset-0" style={{ background: fondo }}>
      <svg viewBox="0 240 720 800" className="h-full w-full" role="img"
        aria-label="Confianza, ventas, atención y tecnología. Autopartes360 no es una página web, es tu nuevo canal de venta.">
        <filter id="blanco" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        {f < 69 && PALABRAS.map(([palabra, x, desde]) => (
          <text key={palabra} x={x} y="628" fontSize="27" fontWeight="500" fill={tinta} opacity={limitar((f - desde + 1) / 3)}>
            {palabra}
          </text>
        ))}
        {f < 81 && <Punto datos={REBOTE[f]} color={tinta} />}
        {f >= 81 && f < 88 && <circle cx="352" cy="532" r={EXPANSION[f - 81]} fill={NEGRO} />}
        {f >= 100 && <Logo f={f} />}
      </svg>
    </div>
  );
}
