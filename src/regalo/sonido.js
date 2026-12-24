// Efectos generados en el navegador (Web Audio): no se usa ningún archivo de audio.
// Los navegadores solo dejan sonar después de un toque, por eso activar() va en un botón.
let ctx;
let salida; // volumen general
let pista; // lo programado; se descarta al cambiar de escena a la fuerza
let ruido;
let fondo; // la música, aparte para que "Saltar" no la corte
let reloj;

export function activar() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  if (!ctx) {
    ctx = new Audio();
    salida = ctx.createGain();
    salida.connect(ctx.destination);
    ruido = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const datos = ruido.getChannelData(0);
    for (let i = 0; i < datos.length; i += 1) datos[i] = Math.random() * 2 - 1;
    pista = ctx.createGain();
    pista.connect(salida);
  }
  ctx.resume();
}

export const pausar = () => ctx?.suspend();
export const reanudar = () => ctx?.resume();
export const silenciar = (si) => { if (salida) salida.gain.value = si ? 0 : 1; };

export function detener() {
  if (!ctx) return;
  pista.disconnect();
  pista = ctx.createGain();
  pista.connect(salida);
}

function envolvente(cuando, volumen, ataque, duracion, destino = pista) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, cuando);
  g.gain.exponentialRampToValueAtTime(volumen, cuando + ataque);
  g.gain.exponentialRampToValueAtTime(0.0001, cuando + duracion);
  g.connect(destino);
  return g;
}

function tono({ de, a = de, en = 0, duracion = 0.15, volumen = 0.25, onda = 'sine', ataque = 0.005 }) {
  if (!ctx) return;
  const cuando = ctx.currentTime + en;
  const osc = ctx.createOscillator();
  osc.type = onda;
  osc.frequency.setValueAtTime(de, cuando);
  osc.frequency.exponentialRampToValueAtTime(a, cuando + duracion);
  osc.connect(envolvente(cuando, volumen, ataque, duracion));
  osc.start(cuando);
  osc.stop(cuando + duracion + 0.05);
}

// Música de fondo: suave, en Do mayor como los efectos, a 70 pulsos por minuto
// (un pulso cada dos rebotes del punto). Se repite hasta salir de la presentación.
const PULSO = 60 / 70;
const ACORDES = [
  [130.8, 261.6, 329.6, 392.0], // Do
  [110.0, 261.6, 329.6, 440.0], // La menor
  [87.3, 261.6, 349.2, 440.0], // Fa
  [98.0, 246.9, 293.7, 392.0], // Sol
];
const ARPEGIO = [1, 2, 3, 2, 1, 3, 2, 3]; // qué nota del acorde suena en cada medio pulso

function nota(frecuencia, cuando, duracion, volumen, ataque, onda = 'sine') {
  const osc = ctx.createOscillator();
  osc.type = onda;
  osc.frequency.value = frecuencia;
  osc.connect(envolvente(cuando, volumen, ataque, duracion, fondo));
  osc.start(cuando);
  osc.stop(cuando + duracion + 0.05);
}

export function iniciarMusica() {
  if (!ctx || fondo) return;
  fondo = ctx.createGain();
  fondo.gain.setValueAtTime(0.0001, ctx.currentTime);
  fondo.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 2);
  fondo.connect(salida);

  let paso = 0; // medios pulsos
  let proximo = ctx.currentTime + 0.1;
  // Se programa con un poco de adelanto; en pausa el reloj de audio se detiene solo
  const programar = () => {
    while (proximo < ctx.currentTime + 1.5) {
      const acorde = ACORDES[Math.floor(paso / 8) % ACORDES.length];
      const enAcorde = paso % 8;
      if (enAcorde === 0) {
        const largo = PULSO * 4 + 0.8;
        nota(acorde[0], proximo, largo, 0.06, 0.6);
        acorde.slice(1).forEach((f) => nota(f, proximo, largo, 0.028, 1.2, 'triangle'));
      }
      nota(acorde[ARPEGIO[enAcorde]] * 2, proximo, 0.9, enAcorde % 2 ? 0.018 : 0.03, 0.02);
      paso += 1;
      proximo += PULSO / 2;
    }
  };
  programar();
  reloj = setInterval(programar, 200);
}

export function detenerMusica() {
  if (!fondo) return;
  clearInterval(reloj);
  fondo.disconnect();
  fondo = undefined;
}

function barrido({ de = 300, a = 3000, en = 0, duracion = 0.45, volumen = 0.18 } = {}) {
  if (!ctx) return;
  const cuando = ctx.currentTime + en;
  const fuente = ctx.createBufferSource();
  fuente.buffer = ruido;
  const filtro = ctx.createBiquadFilter();
  filtro.type = 'bandpass';
  filtro.Q.value = 1.2;
  filtro.frequency.setValueAtTime(de, cuando);
  filtro.frequency.exponentialRampToValueAtTime(a, cuando + duracion);
  fuente.connect(filtro);
  filtro.connect(envolvente(cuando, volumen, duracion * 0.6, duracion));
  fuente.start(cuando);
  fuente.stop(cuando + duracion + 0.05);
}

// El golpe del punto al rebotar
const rebote = (nota = 520, en = 0) => tono({ de: nota * 1.8, a: nota * 0.6, en, duracion: 0.14, volumen: 0.35 });
const gota = (nota = 700, en = 0) => tono({ de: nota, a: nota * 1.6, en, duracion: 0.12, volumen: 0.2, onda: 'triangle' });
const campana = (nota, en = 0, volumen = 0.16) => {
  tono({ de: nota, en, duracion: 1.3, volumen });
  tono({ de: nota * 2.76, en, duracion: 0.5, volumen: volumen * 0.35 });
};
const contar = (desde, hasta) => {
  for (let t = desde, i = 0; t < hasta; t += 0.09, i += 1) tono({ de: 900 + i * 45, en: t, duracion: 0.05, volumen: 0.08, onda: 'square' });
};

// Intro: qué suena en cada cuadro (mismos cuadros que la animación)
const INTRO = {
  9: () => rebote(420),
  21: () => rebote(480),
  34: () => rebote(540),
  48: () => rebote(600),
  54: () => barrido({ de: 2500, a: 600, duracion: 0.5, volumen: 0.1 }),
  69: () => rebote(330),
  81: () => barrido({ de: 200, a: 4000, duracion: 0.3, volumen: 0.35 }),
  101: () => {
    // Fondo suave mientras se arma el logo
    [262, 392, 523].forEach((de) => tono({ de, duracion: 5.5, volumen: 0.05, ataque: 1.5 }));
    barrido({ de: 5000, a: 7000, duracion: 3.5, volumen: 0.02 });
  },
  103: () => { rebote(520); gota(520, 0.05); },
  127: () => { rebote(590); gota(590, 0.05); },
  151: () => { rebote(660); gota(660, 0.05); },
  175: () => { rebote(780); gota(780, 0.05); },
  193: () => { rebote(880); gota(880, 0.05); },
  213: () => barrido({ de: 500, a: 2500, duracion: 1.2, volumen: 0.1 }),
  273: () => campana(1318),
  283: () => barrido({ volumen: 0.25 }),
  340: () => barrido({ de: 3000, a: 300, duracion: 0.35 }),
};

export const sonarCuadro = (cuadro) => INTRO[cuadro]?.();

// Escenas, en el mismo orden que ESCENAS; los tiempos calzan con sus animaciones
const lista = (cuantos, primero, paso) => () => {
  for (let i = 0; i < cuantos; i += 1) gota(520 + i * 110, primero + i * paso);
};
const mensaje = (en, propio) => {
  tono({ de: propio ? 660 : 880, en, duracion: 0.09, volumen: 0.2 });
  tono({ de: propio ? 880 : 1175, en: en + 0.08, duracion: 0.12, volumen: 0.2 });
};

const POR_ESCENA = [
  () => { contar(0.7, 2.3); campana(1175, 2.3); },
  () => { gota(600, 0.5); barrido({ de: 800, a: 1600, en: 1.2, duracion: 1.5, volumen: 0.05 }); },
  () => { contar(0.5, 1.8); lista(4, 0.9, 0.45)(); },
  lista(3, 0.9, 0.45),
  () => { lista(3, 0.9, 0.35)(); rebote(700, 2.1); },
  () => [0.9, 2.2, 3.4, 4.6].forEach((en, i) => mensaje(en, i % 2 === 0)),
  () => { lista(4, 0.9, 0.9)(); campana(1047, 4.4); campana(1568, 4.6); },
];

export function sonarEscena(indice) {
  barrido(); // el círculo que crece
  POR_ESCENA[indice]?.();
}

export function sonarDedicatoria() {
  barrido();
  // Campanitas de Navidad
  [784, 988, 1175, 1568, 1175, 1568, 1976].forEach((nota, i) => campana(nota, 0.5 + i * 0.28));
  [392, 494, 587].forEach((de) => tono({ de, en: 2.4, duracion: 4, volumen: 0.07, ataque: 0.8 }));
}
