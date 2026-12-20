/* ------------------------------------------------------------------
   NUESTRO ÁRBOL DE RECUERDOS
   Todo lo que normalmente querrás tocar está en las dos primeras
   secciones: CONFIGURACIÓN y MENSAJES. El resto es la escena.
------------------------------------------------------------------- */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* =================================================================
   1. CONFIGURACIÓN
================================================================= */
const CONFIG = {
  firma: 'Con todo mi cariño',  // aparece al pie de cada tarjeta (deja '' para quitarla)
  volumen: 0.55,                // 0 a 1
  giroAutomatico: true,         // giro suave cuando nadie toca el árbol
  velocidadGiro: 0.16,          // radianes por segundo
  velocidadArmado: 1,           // 1 = normal, 2 = el doble de rápido
  // Si no sabes la extensión de tus canciones, el reproductor prueba estas en orden
  extensionesMusica: ['mp3', 'm4a', 'mp4', 'wav', 'ogg', 'aac', 'flac', 'MP3', 'M4A'],
  imagenesExternas: false,      // pon true cuando subas tus fotos a la carpeta img/ (ver IMAGENES)
  // Frases que rotan en la portada debajo de "Feliz Navidad"
  frasesPortada: [
    'Paty, esto es para ti',
    'Que esta Navidad se llene de luz',
    'Contigo todo brilla más',
    'Te amo, Paty',
  ],
};

/* =================================================================
   1b. MÚSICA
   Pon los .mp3 en la carpeta musica/ y agrega una línea por canción.
   Puedes poner 20, 50 o las que quieras. Si no hay artista, se oculta.
   Consejo: nombres de archivo sin espacios ni tildes (01-nombre.mp3);
   GitHub Pages distingue mayúsculas de minúsculas.
================================================================= */
// "archivo" va SIN extensión: el reproductor busca .mp3, .m4a, .mp4, etc. por sí solo.
// Los nombres deben coincidir con los de tu carpeta musica/ (ojo: la 22 usa guion, no punto).
const CANCIONES = [
  { titulo: 'I Just',              artista: '', archivo: 'musica/01.I-Just' },
  { titulo: 'Like Animals',        artista: '', archivo: 'musica/02.Like-Animals' },
  { titulo: 'NORMAL',              artista: '', archivo: 'musica/03.NORMAL' },
  { titulo: 'Into the Sun',        artista: '', archivo: 'musica/04.Into-the-Sun' },
  { titulo: 'Renegades',           artista: '', archivo: 'musica/05.Renegades' },
  { titulo: 'Wish',                artista: '', archivo: 'musica/06.Wish' },
  { titulo: 'Sweet Night',         artista: '', archivo: 'musica/07.Sweet-Night' },
  { titulo: 'The Truth Untold',    artista: '', archivo: 'musica/08.The-Truth-Untold' },
  { titulo: 'Eight',               artista: '', archivo: 'musica/09.Eight' },
  { titulo: 'Blue Side',           artista: '', archivo: 'musica/10.Blue-Side' },
  { titulo: 'Sorry',               artista: '', archivo: 'musica/11.Sorry' },
  { titulo: "It's Definitely You", artista: '', archivo: "musica/12.It's-Definitely-You" },
  { titulo: 'Epiphany',            artista: '', archivo: 'musica/13.Epiphany' },
  { titulo: 'Moon',                artista: '', archivo: 'musica/14.Moon' },
  { titulo: 'History Maker',       artista: '', archivo: 'musica/15.History-Maker' },
  { titulo: 'Wherever You Are',    artista: '', archivo: 'musica/16.Wherever-you-are' },
  { titulo: 'Telepathy',           artista: '', archivo: 'musica/17.Telepathy' },
  { titulo: 'Lose',                artista: '', archivo: 'musica/18.Lose' },
  { titulo: 'Black Swan',          artista: '', archivo: 'musica/19.Black-Swan' },
  { titulo: 'ON',                  artista: '', archivo: 'musica/20.ON' },
  { titulo: 'Butterfly',           artista: '', archivo: 'musica/21.Butterfly' },
  { titulo: "She's in the Rain",   artista: '', archivo: "musica/22-She's-In-The-Rain" },
];

/* Imágenes opcionales para más realismo (solo se usan si imagenesExternas es true).
   Si alguna no existe, se usa la textura generada por código. */
const IMAGENES = {
  portada: 'img/portada.jpg',                       // fondo de la portada
  corteza: 'img/corteza.jpg',                       // tronco
  falda: 'img/tela-roja.jpg',                       // falda del árbol
  papeles: ['img/papel-1.jpg', 'img/papel-2.jpg', 'img/papel-3.jpg'], // papel de regalo
};

/* =================================================================
   2. MENSAJES
   Agrega, borra o cambia entradas. El número de regalos del árbol
   es igual al número de elementos de REGALOS (mínimo recomendado: 30).
   Se permiten saltos de línea con \n.
================================================================= */
// Cada regalo puede ser un mensaje { titulo, texto } o un poema { titulo, texto, autor }.
// Los poemas de autores clásicos que se incluyen son de dominio público; los marcados
// "Escrito para ti" son originales. Con \n o saltos de línea reales se separan los versos.
const REGALOS = [
  { titulo: 'Feliz Navidad, Paty',   texto: 'Empiezo por lo más obvio: feliz Navidad. Este árbol lo armé pensando en ti, regalo por regalo.' },
  { titulo: 'TE AMO MI NIÑA LINDA',  texto: 'I love you: Je t´aime; Ti amo; Eu te amo; Ich liebe dich; Я тебя люблю; 愛してる' },
  { titulo: 'Sorpresa',              texto: 'Si llegaste hasta aqui perdon se me acabo la originalidad :c' },
  { titulo: 'Tus pómulos',           texto: 'Tienes unos pómulos hermosos y unos cachetes tan suaves que me dan ganas de quedarme ahí. Te lo digo en serio.' },
  { titulo: 'Tus ojitos',            texto: 'Cuando hablas de algo que te gusta, a tus ojitos les sale un brillo que no sé explicar. Lo busco cada vez que te veo.' },
  { titulo: 'Tu forma de hablar',    texto: 'Me fascina tu forma tan particular de hablar. Podrías explicarme cualquier cosa y yo escucharía hasta el final.' },
  { titulo: 'Concentrada',           texto: 'Me encanta verte concentrada mientras estudias. Pasas de estar muy seria a soltar una sonrisa que cambia todo el ambiente.' },
  { titulo: 'Tus caras',             texto: 'Haces gestos sin darte cuenta y cada uno me desarma. Menos mal que no lo notas, porque serías peligrosa.' },
  { titulo: 'Isteregg',              texto: 'Si encontraste esta tienes el derecho a pedirme lo que tu desees y yo no me negare.' },
  { titulo: 'Mi regalo',             texto: 'Aprovechando sho quiero: auidios tuyos, fotos tuyas, y si no es avaricia tu amorr.' },
   { titulo: 'Tus manos',            texto: 'Agarrarte de la mano me quita el ruido de la cabeza en menos de un segundo.' },
  { titulo: 'Cada día un poco más', texto: 'Creía que ya te quería mucho, hasta que pasas otro día conmigo y me doy cuenta de que se queda corto.' },
  { titulo: 'Mi mejor coincidencia',texto: 'De toda la gente que podía cruzarse en mi camino, qué suerte haber coincidido contigo.' },
  { titulo: 'Tu calma',             texto: 'Tienes ese efecto raro de tranquilizarme hasta cuando todo alrededor está hecho un lío.' },
  { titulo: 'En tus ojos',          texto: 'Cuando te acercas mucho y me miras fijo, se me olvida hasta cómo se respira.' },
  { titulo: 'Lo que me haces sentir',texto: 'Me haces sentir querido de una forma honesta, sin tener que adivinar ni dudar.' },
  { titulo: 'Mi persona',           texto: 'Entre tanta gente de paso, tú eres la que quiero que se quede.' },
  { titulo: 'Tu voz de cerca',      texto: 'Escucharte hablar bajito cuando estamos solos es de las cosas más bonitas que conozco.' },
  { titulo: 'Cero dudas',           texto: 'Contigo no hay dudas ni vueltas: me encantas y te elijo todos los días.' },
  { titulo: 'Mi primera idea',      texto: 'Cuando pasa algo bueno o algo malo, la primera persona a la que quiero contárselo siempre eres tú.' },
  { titulo: 'Abrazarte fuerte',     texto: 'Si pudiera quedarme a vivir en un solo sitio, sería en un abrazo tuyo.' },
  { titulo: 'Tu sonrisa',           texto: 'Tu sonrisa me arregla el día entero sin que tengas que decir una sola palabra.' },
  { titulo: 'Lo bonito de ti',      texto: 'Me gustas por fuera, obvio, pero lo que más me tiene loco es cómo piensas y cómo quieres.' },
  { titulo: 'Promesa simple',       texto: 'No te prometo cosas imposibles; te prometo estar aquí, cuidarte y quererte bien.' },
  { titulo: 'Contigo todo',         texto: 'Cualquier plan normal se vuelve un recuerdo bonito solo porque estás ahí conmigo.' },
  { titulo: 'Tu risa',              texto: 'Hacerte reír es oficialmente mi pasatiempo favorito.' },
  { titulo: 'Mi debilidad',         texto: 'Me basta un mensaje tuyo para cambiarme el ánimo en segundos.' },
  { titulo: 'Para el 10 de enero',  texto: 'Ojalá tus 20 sean tan bonitos como tú, y ojalá me dejes celebrarlos a tu lado.' },
  { titulo: 'Gracias por quedarte', texto: 'Gracias por llegar cuando llegaste y por darme motivos reales para sonreír.' },
  { titulo: 'Lo nuestro',           texto: 'Me encanta cómo se siente lo nuestro: natural, tranquilo y de verdad.' },
  { titulo: 'Tu forma de querer',   texto: 'Se nota en lo pequeño, en cómo te preocupas y en cómo me miras. No cambies nunca.' },
  { titulo: 'Siempre tú',           texto: 'Si volviera a empezar este año desde cero, te volvería a buscar a ti.' },
  { titulo: 'Mi regalo de verdad',  texto: 'El mejor regalo de esta Navidad ya lo tengo y lleva tu nombre.' },
  { titulo: 'Nada extraordinario',   texto: 'No necesitas hacer nada extraordinario para dejarme pensando en ti. Con ser tú alcanza.' },
  { titulo: 'Tu voz',                texto: 'Me encanta tu voz. Hay días en que oírla es lo mejor que me pasa.' },
  { titulo: 'Cosas nuevas',          texto: 'Eres más pequeña que yo y aun así me enseñas cosas nuevas. No me lo esperaba y me encanta.' },
  { titulo: 'Tus veinte',            texto: 'El 10 de enero cumples 20 años. Ya estoy pensando en cómo hacer que ese día se sienta como tú: especial.' },
  { titulo: 'Para tus veinte',       texto: 'Que tus veinte empiecen con calma y con gente que te quiera bien. Yo me anoto en esa lista.' },
  { titulo: 'Perfecta',              texto: 'Dicen que nadie es perfecto. Para mí tú lo eres en todos los aspectos, y no pienso discutir eso.' },
  { titulo: 'Un regalo bonito',      texto: 'Eres como un regalo bonito, de esos que uno abre despacio para que la sorpresa dure. Contigo no se acaba.' },
  { titulo: 'Si alguna vez dudas',   texto: 'Si algún día dudas de lo mucho que me importas, abre este regalo. Mi respuesta es: muchísimo.' },
  { titulo: 'Lo que quiero',         texto: 'Quiero estar contigo siempre. Lo dije antes y lo repito aquí, por si acaso.' },
  { titulo: 'Mi cosa favorita',      texto: 'De todas mis cosas favoritas, escribirte es la que más me gusta. Y esta vez me tomó un árbol entero.' },

  // Poemas de dominio público
  { titulo: 'Hoy creo en Dios',      autor: 'Este nose de donde saco gemini',
    texto: `Hoy la tierra y los cielos me sonríen;
hoy llega al fondo de mi alma el sol;
hoy la he visto... la he visto y me ha mirado...
¡hoy creo en Dios!` },
  { titulo: 'Por una mirada',        autor: 'Este me gusto porque si soy',
    texto: `Por una mirada, un mundo;
por una sonrisa, un cielo;
por un beso... ¡yo no sé
qué haria por un beso tuyo!` },
  { titulo: 'El amor que pasa',      autor: 'te amo rata',
    texto: `Los invisibles átomos del aire
en derredor palpitan y se inflaman;
el cielo se deshace en rayos de oro;
la tierra se estremece alborozada.

Oigo flotando en olas de armonía
rumor de besos y batir de alas;
mis párpados se cierran... ¿Qué sucede?
¡Es el amor que pasa!` },
  { titulo: 'Una rosa blanca',       autor: 'Escrito para ti',
    texto: `Cultivo una rosa blanca
en julio como en enero
para el amigo sincero
que me da su mano franca.` },
  { titulo: 'Polvo enamorado',       autor: 'Esccrito para ti',
    texto: `su cuerpo dejará, no su cuidado;
serán ceniza, mas tendrá sentido;
polvo serán, mas polvo enamorado.` },

  // Poemas escritos para Paty
  { titulo: 'Pómulos y luna',        autor: 'Escrito para ti',
    texto: `Si la luna pudiera elegir
dónde apoyar su luz,
elegiría tus pómulos, Paty,
y se quedaría ahí hasta la mañana.` },
  { titulo: 'Estrellas cerca',       autor: 'Escrito para ti',
    texto: `Dicen que las estrellas están lejos.
Yo las vi muy cerca una tarde,
cuando te reíste
y se te encendieron los ojitos.` },
  { titulo: 'Diez de enero',         autor: 'Escrito para ti',
    texto: `El diez de enero el calendario
va a escribirte un veinte.
Yo ya guardé veinte motivos para abrazarte
y unos cuantos más en reserva.` },
  { titulo: 'Cariño sin discurso',   autor: 'Escrito para ti',
    texto: `Dices que no sabes demostrar afecto.
Pero llegas, te sientas a mi lado
y el mundo baja el volumen.
A eso yo le llamo cariño.` },
  { titulo: 'Navidad completa',      autor: 'Escrito para ti',
    texto: `Que se enciendan todas las luces del árbol
y que la nieve se quede en la ventana.
Yo, con tenerte esta noche,
ya tengo la Navidad completa.` },
];

// Adornos brillantes del árbol: cada uno guarda un mensaje. Puedes poner los que quieras.
const ADORNOS = [
  { titulo: 'Pingüino en nieve',      texto: 'Si me tocara elegir un animal para este frío, sería uno que se quede pegado a tu abrigo todo el día.' },
  { titulo: 'Vale por un café',      texto: 'Canjeable por un café caliente, un pan recién salido y cero apuros para conversar.' },
  { titulo: 'Modo duende',           texto: 'Prometo no esconderte las cosas... al menos no hasta que termine diciembre.' },
  { titulo: 'Diciembre con banda',   texto: 'Ya armé la playlist mental para el viaje largo; tú pones la opinión y yo el volante.' },
  { titulo: 'Nieve de mentira',      texto: 'Aquí no nieva, pero si te ríes fuerte me hago la película de que estamos en una postal.' },
  { titulo: 'Cupón de tregua',       texto: 'Válido para ganar una discusión sin dar argumentos, solo por el factor ternura.' },
  { titulo: 'Estrella chueca',       texto: 'La punta del árbol siempre queda un poco torcida, igual que mis planes cuando me improvisas.' },
  { titulo: 'Chocolate sin filtro',  texto: 'Con malvaviscos de más, aunque después nos quejemos del azúcar.' },
  { titulo: 'Pista falsa',           texto: 'Este adorno no tiene moraleja profunda; solo quería recordarte que te vez mejor a mi lado.' },
  { titulo: 'Cierre de año',         texto: 'No sabes cuanto deseo verte, espero podamos disfrutar juntos el proximo año viejo.' },
];

// Bombillos grandes del árbol: cada uno guarda una idea de cita.
const CITAS = [
  { titulo: 'Chocolate y estrellas',  texto: 'Subir a un mirador con un termo de chocolate caliente y quedarnos hasta que salgan las estrellas. Tú eliges el lugar, yo llevo las mantas.' },
  { titulo: 'Noche de películas',     texto: 'Maratón de películas con mantas, snacks y cero celulares. Cada uno elige una, y la que sobre la decidimos a cara o sello.' },
  { titulo: 'Picnic de tarde',        texto: 'Un picnic sencillo en un parque: sándwiches, fruta y una lista de canciones nuestra. Prometo no mirar el reloj.' },
  { titulo: 'Cocinar juntos',         texto: 'Elegir una receta que ninguno haya hecho y cocinarla entre los dos. Si sale mal, pedimos pizza y nos reímos.' },
  { titulo: 'Caminata sin rumbo',     texto: 'Salir a caminar sin destino y entrar al primer lugar que nos llame la atención. Ahí empieza la cita.' },
  { titulo: 'Estudiar juntos',        texto: 'Una tarde de estudio en una cafetería: tú explicándome algo con esa claridad tuya y yo escuchando. Al final, postre.' },
  { titulo: 'Cartas del futuro',      texto: 'Escribirnos una carta cada uno para abrirla dentro de un año. La leemos juntos y vemos qué se cumplió.' },
  { titulo: 'Fotos pequeñas',         texto: 'Un paseo con una sola regla: fotografiar cosas pequeñas que nos gusten. Después las revisamos juntos.' },
  { titulo: 'Noche de juegos',        texto: 'Juegos de mesa o de cartas con una apuesta chica: el que pierde invita el helado.' },
  { titulo: 'Galletas feas y bonitas', texto: 'Hornear galletas y decorarlas con lo que se nos ocurra. Las más feas son para mí, las bonitas para ti.' },
  { titulo: 'Amanecer',               texto: 'Madrugar un día solo para ver salir el sol y desayunar algo caliente después. Vale el sueño perdido.' },
  { titulo: 'Tu cumpleaños',          texto: 'Para el 10 de enero: Aunque no pueda estar contigo en tu dia mas importante, se que vas a disfrutar el regalo que estoy preparando para el 9' },
];

/* =================================================================
   3. UTILIDADES
================================================================= */
const $ = (sel) => document.querySelector(sel);
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const fase = (t, ini, dur) => clamp((t - ini) / dur, 0, 1);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOutBack = (t) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const rango = (rng, a, b) => a + (b - a) * rng();

function crearRng(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const esMovil = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 600;
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Densidades. Bájalas si en algún móvil se traba.
const CAL = {
  follaje: esMovil ? 0.62 : 1,
  separacionBulbos: esMovil ? 0.2 : 0.13,
  segmentosCable: esMovil ? 1 : 2,
  pixelRatio: Math.min(window.devicePixelRatio || 1, esMovil ? 1.5 : 2),
};

const cargadorTex = new THREE.TextureLoader();
function cargarImagen(url) {
  return new Promise((resolve) => {
    cargadorTex.load(url, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      resolve(t);
    }, undefined, () => resolve(null));
  });
}

/* =================================================================
   4. CIELO (canvas 2D): estrellas, constelaciones y estrellas fugaces
================================================================= */
function crearCielo() {
  const canvas = $('#cielo');
  const ctx = canvas.getContext('2d');
  const rng = crearRng(7);
  let w = 0, h = 0;
  let horizonte = 0.76; // fracción de la altura donde empieza la nieve
  let capaNebulosa = null, paisaje = null;

  // Estrellas (más del doble que antes)
  const estrellas = Array.from({ length: esMovil ? 330 : 620 }, () => ({
    x: rng(),
    y: Math.pow(rng(), 1.1) * 0.9,
    r: rango(rng, 0.3, 1.2) * (rng() < 0.1 ? 1.8 : 1),
    a: rango(rng, 0.35, 0.95),
    v: rango(rng, 0.6, 2.4),
    f: rng() * TAU,
    c: rng() < 0.18 ? '255,236,200' : rng() < 0.3 ? '200,220,255' : '255,255,255',
  }));
  // Banda de estrellitas tipo Vía Láctea
  const via = Array.from({ length: esMovil ? 150 : 320 }, () => {
    const u = rng(), off = (rng() + rng() + rng() - 1.5) * 0.1;
    return { x: u, y: clamp(0.52 - 0.42 * u + off, 0, 0.9), r: rango(rng, 0.25, 0.8), a: rango(rng, 0.2, 0.6), v: rango(rng, 0.5, 2), f: rng() * TAU };
  });
  // Copos de nieve cayendo
  const copos = Array.from({ length: esMovil ? 55 : 120 }, () => ({
    x: rng(), y: rng(), r: rango(rng, 0.7, 2), v: rango(rng, 18, 55), s: rango(rng, 6, 22), f: rng() * TAU, a: rango(rng, 0.45, 0.9),
  }));

  // Coordenadas normalizadas (0 a 1)
  const constelaciones = [
    { color: '190,210,255', p: [[0.06, 0.17], [0.095, 0.195], [0.13, 0.2], [0.16, 0.235], [0.225, 0.225], [0.23, 0.285], [0.17, 0.295]],
      l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
    { color: '190,210,255', p: [[0.58, 0.15], [0.605, 0.195], [0.64, 0.16], [0.675, 0.202], [0.7, 0.17]],
      l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    { color: '190,210,255', p: [[0.05, 0.36], [0.12, 0.37], [0.065, 0.44], [0.085, 0.45], [0.105, 0.46], [0.045, 0.54], [0.125, 0.53]],
      l: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1]] },
  ];

  function puntosCorazon() {
    const cx = 0.33 * w, cy = 0.37 * h, s = Math.min(w, h) * 0.0052, pts = [];
    for (let i = 0; i < 9; i++) {
      const t = (i / 9) * TAU;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      pts.push([cx + x * s, cy + y * s]);
    }
    return pts;
  }

  /* ---------- Capas estáticas en caché ---------- */
  function lienzoAux() {
    const c = document.createElement('canvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return [c, g];
  }

  function construirNebulosa() {
    const [c, g] = lienzoAux();
    g.translate(w / 2, h * 0.3);
    g.rotate(Math.atan2(-0.42 * h, w));
    const gr = g.createLinearGradient(0, -0.13 * h, 0, 0.13 * h);
    gr.addColorStop(0, 'rgba(170,190,255,0)');
    gr.addColorStop(0.5, 'rgba(170,190,255,0.075)');
    gr.addColorStop(1, 'rgba(170,190,255,0)');
    g.fillStyle = gr;
    g.fillRect(-w, -0.13 * h, 2 * w, 0.26 * h);
    return c;
  }

  function crestas(base, amp, freqs, semilla) {
    const rr = crearRng(semilla);
    const ph = freqs.map(() => rr() * TAU);
    const pts = [];
    for (let x = -10; x <= w + 10; x += 4) {
      const u = x / w;
      const v = 0.55 * (1 - Math.abs(Math.sin(u * TAU * freqs[0] + ph[0])))
              + 0.3 * (1 - Math.abs(Math.sin(u * TAU * freqs[1] + ph[1])))
              + 0.15 * (1 - Math.abs(Math.sin(u * TAU * freqs[2] + ph[2])));
      pts.push([x, base - amp * v]);
    }
    return pts;
  }

  function montana(g, pts, base, amp, colores) {
    g.beginPath();
    g.moveTo(pts[0][0], base + 8);
    pts.forEach(([x, y]) => g.lineTo(x, y));
    g.lineTo(pts[pts.length - 1][0], base + 8);
    g.closePath();
    const gr = g.createLinearGradient(0, base - amp, 0, base);
    colores.forEach(([o, col]) => gr.addColorStop(o, col));
    g.fillStyle = gr; g.fill();
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1; g.stroke();
  }

  function pino(g, x, y, s) {
    g.fillStyle = 'rgba(14,26,62,0.93)';
    for (let k = 0; k < 3; k++) {
      const ty = y - s * 0.28 * k, ancho = s * (0.34 - 0.07 * k), alto = s * 0.48;
      g.beginPath(); g.moveTo(x, ty - alto); g.lineTo(x - ancho, ty); g.lineTo(x + ancho, ty); g.closePath(); g.fill();
    }
    g.fillRect(x - s * 0.03, y, s * 0.06, s * 0.12);
  }

  function construirPaisaje() {
    const [c, g] = lienzoAux();
    const hz = horizonte * h;
    const r = crearRng(21);
    const ampLejos = Math.min(h * 0.2, w * 0.3 + 40);

    // Cordillera lejana, con nieve en lo alto y bruma abajo
    const baseLejos = hz + h * 0.01;
    const lejos = crestas(baseLejos, ampLejos, [1.1, 2.7, 6.1], 5);
    montana(g, lejos, baseLejos, ampLejos, [[0, '#f3f7ff'], [0.5, '#eaf0ff'], [0.62, '#8fa5d6'], [1, '#3b5396']]);
    g.globalCompositeOperation = 'source-atop';
    const bruma = g.createLinearGradient(0, baseLejos - ampLejos * 0.55, 0, baseLejos);
    bruma.addColorStop(0, 'rgba(150,172,226,0)');
    bruma.addColorStop(1, 'rgba(150,172,226,0.55)');
    g.fillStyle = bruma; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'source-over';

    // Cordillera cercana, más oscura
    const ampCerca = ampLejos * 0.6, baseCerca = hz + h * 0.03;
    const cerca = crestas(baseCerca, ampCerca, [1.7, 3.9, 8.3], 11);
    montana(g, cerca, baseCerca, ampCerca, [[0, '#ffffff'], [0.5, '#e7eeff'], [0.62, '#7d94c9'], [1, '#22386f']]);

    // Colina nevada con pinos y campo de nieve
    const colina = (x) => hz + h * 0.034 + Math.sin((x / w) * TAU * 1.2 + 1.3) * h * 0.008 + Math.sin((x / w) * TAU * 3.1 + 0.4) * h * 0.004;
    for (let x = -10; x < w + 10; x += rango(r, 12, 30)) {
      if (r() < 0.35) continue;
      pino(g, x, colina(x) + 2, rango(r, h * 0.012, h * 0.03));
    }
    g.beginPath();
    g.moveTo(-10, h + 4);
    for (let x = -10; x <= w + 10; x += 6) g.lineTo(x, colina(x));
    g.lineTo(w + 10, h + 4);
    g.closePath();
    const campo = g.createLinearGradient(0, hz, 0, h);
    campo.addColorStop(0, '#eef4ff');
    campo.addColorStop(0.35, '#d7e3f7');
    campo.addColorStop(1, '#a4b8de');
    g.fillStyle = campo; g.fill();

    // Ondulaciones y destellos sobre la nieve
    for (let k = 0; k < 9; k++) {
      const x = r() * w, y = rango(r, hz + h * 0.07, h * 0.97);
      const rx = w * rango(r, 0.08, 0.2), ry = h * rango(r, 0.012, 0.03);
      g.fillStyle = 'rgba(120,145,205,0.16)'; g.beginPath(); g.ellipse(x, y + ry * 0.5, rx, ry, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.ellipse(x, y - ry * 0.3, rx * 0.95, ry * 0.8, 0, 0, TAU); g.fill();
    }
    for (let k = 0; k < 240; k++) {
      g.fillStyle = `rgba(255,255,255,${rango(r, 0.35, 0.9)})`;
      g.fillRect(r() * w, rango(r, hz + h * 0.05, h), 1.3, 1.3);
    }
    return c;
  }

  function construirCapas() {
    if (!w || !h) return;
    capaNebulosa = construirNebulosa();
    paisaje = construirPaisaje();
  }

  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    construirCapas();
  }
  medir();
  window.addEventListener('resize', () => {
    // En móvil la barra del navegador cambia la altura al hacer scroll; lo ignoramos.
    if (Math.abs(window.innerWidth - w) > 1 || Math.abs(window.innerHeight - h) > 150) medir();
  });

  function fijarHorizonte(frac) {
    const nuevo = clamp(frac, 0.4, 0.9);
    if (Math.abs(nuevo - horizonte) > 0.003) { horizonte = nuevo; construirCapas(); }
  }

  /* ---------- Estrellas fugaces ---------- */
  const fugaces = [];
  let proxima = 1.2;

  // Corazones fugaces: rojo intenso y morado intenso
  const corazonesFugaces = [];
  let proxCorazon = 2;
  let siguienteRojo = true;
  const COLOR_ROJO = '255,20,60', COLOR_MORADO = '178,32,255';

  function nuevoCorazonFugaz(rojo) {
    const desdeIzq = Math.random() < 0.55;
    const ang = desdeIzq ? rango(Math.random, 0.2, 0.65) : Math.PI - rango(Math.random, 0.2, 0.65);
    const vel = rango(Math.random, 230, 420);
    corazonesFugaces.push({
      x: desdeIzq ? rango(Math.random, -0.05, 0.55) * w : rango(Math.random, 0.45, 1.05) * w,
      y: rango(Math.random, -0.04, 0.35) * h,
      vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel,
      largo: rango(Math.random, 120, 210),
      vida: rango(Math.random, 2.4, 3.6),
      t: 0,
      tam: esMovil ? rango(Math.random, 6, 9) : rango(Math.random, 8, 12),
      color: rojo ? COLOR_ROJO : COLOR_MORADO,
    });
  }

  function nuevaFugaz() {
    const desdeIzq = Math.random() < 0.65;
    const ang = desdeIzq ? rango(Math.random, 0.15, 0.8) : Math.PI - rango(Math.random, 0.15, 0.8);
    const vel = rango(Math.random, 550, 1300);
    fugaces.push({
      x: desdeIzq ? rango(Math.random, -0.05, 0.7) * w : rango(Math.random, 0.3, 1.05) * w,
      y: rango(Math.random, -0.05, 0.45) * h,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel,
      largo: rango(Math.random, 90, 240),
      vida: rango(Math.random, 0.55, 1.2),
      t: 0,
      grosor: rango(Math.random, 1, 2.2),
      tono: Math.random() < 0.7 ? '255,255,255' : '190,215,255',
    });
  }

  function dibujarConstelacion(pts, lineas, color, t, semilla) {
    const pulso = 0.5 + 0.5 * Math.sin(t * 0.5 + semilla);
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = `rgba(${color},${0.1 + 0.07 * pulso})`;
    ctx.beginPath();
    for (const [a, b] of lineas) {
      ctx.moveTo(pts[a][0], pts[a][1]);
      ctx.lineTo(pts[b][0], pts[b][1]);
    }
    ctx.stroke();
    pts.forEach((p, i) => {
      const tw = 0.7 + 0.3 * Math.sin(t * 1.4 + i * 1.7 + semilla);
      ctx.fillStyle = `rgba(${color},${0.12 * tw})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, TAU); ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${0.85 * tw})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], 1.5, 0, TAU); ctx.fill();
    });
  }

  function dibujar(dt, t) {
    ctx.clearRect(0, 0, w, h);
    if (capaNebulosa) ctx.drawImage(capaNebulosa, 0, 0, w, h);

    for (const e of estrellas) {
      const tw = 0.6 + 0.4 * Math.sin(t * e.v + e.f);
      const x = e.x * w, y = e.y * h;
      ctx.fillStyle = `rgba(${e.c},${e.a * tw})`;
      if (e.r < 0.9) ctx.fillRect(x, y, e.r * 1.6, e.r * 1.6);
      else { ctx.beginPath(); ctx.arc(x, y, e.r, 0, TAU); ctx.fill(); }
      if (e.r > 1.7) { // las más brillantes llevan destello en cruz
        ctx.strokeStyle = `rgba(${e.c},${0.45 * e.a * tw})`; ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(x - e.r * 4, y); ctx.lineTo(x + e.r * 4, y); ctx.moveTo(x, y - e.r * 4); ctx.lineTo(x, y + e.r * 4); ctx.stroke();
      }
    }
    for (const e of via) {
      const tw = 0.6 + 0.4 * Math.sin(t * e.v + e.f);
      ctx.fillStyle = `rgba(215,225,255,${e.a * tw})`;
      ctx.fillRect(e.x * w, e.y * h, e.r * 1.6, e.r * 1.6);
    }

    constelaciones.forEach((c, i) => {
      const pts = c.p.map(([x, y]) => [x * w, y * h]);
      dibujarConstelacion(pts, c.l, c.color, t, i * 2.1);
    });
    const corazon = puntosCorazon();
    dibujarConstelacion(corazon, corazon.map((_, i) => [i, (i + 1) % corazon.length]), '255,190,210', t, 5);

    proxima -= dt;
    if (proxima <= 0) {
      nuevaFugaz();
      if (Math.random() < 0.25) nuevaFugaz();
      proxima = reducirMovimiento ? rango(Math.random, 4, 9) : rango(Math.random, 1.1, 3.6);
    }
    for (let i = fugaces.length - 1; i >= 0; i--) {
      const f = fugaces[i];
      f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt;
      const p = f.t / f.vida;
      if (p >= 1 || f.x < -320 || f.x > w + 320 || f.y > h + 320) { fugaces.splice(i, 1); continue; }
      const alfa = Math.sin(Math.PI * p);
      const mag = Math.hypot(f.vx, f.vy);
      const ux = f.vx / mag, uy = f.vy / mag;
      const L = f.largo * (0.4 + 0.6 * Math.min(1, p * 3));
      const tx = f.x - ux * L, ty = f.y - uy * L;
      const g = ctx.createLinearGradient(f.x, f.y, tx, ty);
      g.addColorStop(0, `rgba(${f.tono},${alfa})`);
      g.addColorStop(1, `rgba(${f.tono},0)`);
      ctx.strokeStyle = g; ctx.lineWidth = f.grosor; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${alfa})`;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.grosor * 0.9, 0, TAU); ctx.fill();
    }

    proxCorazon -= dt;
    if (proxCorazon <= 0) {
      nuevoCorazonFugaz(siguienteRojo);
      if (Math.random() < 0.3) nuevoCorazonFugaz(!siguienteRojo);
      siguienteRojo = !siguienteRojo;
      proxCorazon = reducirMovimiento ? rango(Math.random, 6, 11) : rango(Math.random, 2.2, 5.5);
    }
    for (let i = corazonesFugaces.length - 1; i >= 0; i--) {
      const c = corazonesFugaces[i];
      c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt;
      const p = c.t / c.vida;
      if (p >= 1 || c.x < -200 || c.x > w + 200 || c.y > h + 200) { corazonesFugaces.splice(i, 1); continue; }
      const alfa = Math.min(1, p * 6, (1 - p) * 3);
      const mag = Math.hypot(c.vx, c.vy), ux = c.vx / mag, uy = c.vy / mag;
      const tx = c.x - ux * c.largo, ty = c.y - uy * c.largo;
      const g = ctx.createLinearGradient(c.x, c.y, tx, ty);
      g.addColorStop(0, `rgba(${c.color},${0.85 * alfa})`);
      g.addColorStop(1, `rgba(${c.color},0)`);
      ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(tx, ty); ctx.stroke();
      for (let k = 1; k <= 4; k++) {
        const q = k / 5;
        ctx.fillStyle = `rgba(${c.color},${0.55 * alfa * (1 - q)})`;
        trazoCorazon(ctx, c.x - ux * c.largo * q, c.y - uy * c.largo * q, c.tam * 0.42 * (1 - q * 0.5));
        ctx.fill();
      }
      ctx.save();
      ctx.shadowColor = `rgba(${c.color},1)`; ctx.shadowBlur = esMovil ? 10 : 18;
      ctx.fillStyle = `rgba(${c.color},${alfa})`;
      trazoCorazon(ctx, c.x, c.y, c.tam); ctx.fill();
      ctx.restore();
      ctx.fillStyle = `rgba(255,255,255,${0.35 * alfa})`;
      ctx.beginPath(); ctx.arc(c.x - c.tam * 0.35, c.y - c.tam * 0.3, c.tam * 0.18, 0, TAU); ctx.fill();
    }

    // Montañas, colina y campo de nieve por delante del cielo
    if (paisaje) ctx.drawImage(paisaje, 0, 0, w, h);

    // Nieve cayendo
    for (const c of copos) {
      c.y += (c.v * dt) / h;
      if (c.y > 1.02) { c.y = -0.02; c.x = Math.random(); }
      ctx.fillStyle = `rgba(255,255,255,${c.a})`;
      ctx.beginPath(); ctx.arc(c.x * w + Math.sin(t * 0.7 + c.f) * c.s, c.y * h, c.r, 0, TAU); ctx.fill();
    }
  }

  return { dibujar, fijarHorizonte };
}

/* =================================================================
   5. TEXTURAS GENERADAS (sin archivos externos)
================================================================= */
function lienzoTextura(ancho, alto) {
  const c = document.createElement('canvas');
  c.width = ancho; c.height = alto;
  return [c, c.getContext('2d')];
}
function aTextura(canvas, srgb = true) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function texturaRadial(tam, paradas) {
  const [c, g] = lienzoTextura(tam, tam);
  const gr = g.createRadialGradient(tam / 2, tam / 2, 0, tam / 2, tam / 2, tam / 2);
  paradas.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr; g.fillRect(0, 0, tam, tam);
  return aTextura(c);
}
function trazoCorazon(g, cx, cy, s) {
  g.beginPath();
  g.moveTo(cx, cy + 0.9 * s);
  g.bezierCurveTo(cx - 1.05 * s, cy + 0.2 * s, cx - 0.95 * s, cy - 0.8 * s, cx - 0.4 * s, cy - 0.8 * s);
  g.bezierCurveTo(cx - 0.15 * s, cy - 0.8 * s, cx, cy - 0.62 * s, cx, cy - 0.45 * s);
  g.bezierCurveTo(cx, cy - 0.62 * s, cx + 0.15 * s, cy - 0.8 * s, cx + 0.4 * s, cy - 0.8 * s);
  g.bezierCurveTo(cx + 0.95 * s, cy - 0.8 * s, cx + 1.05 * s, cy + 0.2 * s, cx, cy + 0.9 * s);
  g.closePath();
}
function texturaCorazon() {
  const [c, g] = lienzoTextura(64, 64);
  g.shadowColor = 'rgba(255,130,170,0.95)'; g.shadowBlur = 8;
  g.fillStyle = '#ff8fb0';
  trazoCorazon(g, 32, 32, 22); g.fill();
  return aTextura(c);
}
function texturaCorteza() {
  const rng = crearRng(31);
  const [c, g] = lienzoTextura(128, 256);
  g.fillStyle = '#4b3623'; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 280; i++) {
    g.fillStyle = rng() < 0.55 ? `rgba(20,12,6,${rango(rng, 0.15, 0.4)})` : `rgba(160,122,84,${rango(rng, 0.08, 0.2)})`;
    g.fillRect(rng() * 128, rng() * 256, rango(rng, 1, 3.5), rango(rng, 20, 90));
  }
  const t = aTextura(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 4);
  return t;
}
// Patrones en escala de grises: se multiplican por el color del papel.
function texturaPapel(tipo) {
  const rng = crearRng(tipo.length * 97);
  const [c, g] = lienzoTextura(256, 256);
  g.fillStyle = tipo === 'liso' ? '#f0f0f0' : '#dcdcdc';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#ffffff';
  if (tipo === 'liso') {
    for (let i = 0; i < 900; i++) {
      g.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.07)';
      g.fillRect(rng() * 256, rng() * 256, 2, 2);
    }
  } else if (tipo === 'puntos') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      g.beginPath(); g.arc(32 + x * 64 + (y % 2 ? 32 : 0), 32 + y * 64, 7, 0, TAU); g.fill();
    }
  } else if (tipo === 'rayas') {
    g.lineWidth = 14;
    for (let k = -256; k < 512; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 256, 256); g.stroke(); }
  } else if (tipo === 'copos') {
    g.lineWidth = 3; g.lineCap = 'round';
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const cx = 32 + x * 64, cy = 32 + y * 64;
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI) / 3;
        g.beginPath(); g.moveTo(cx - Math.cos(a) * 13, cy - Math.sin(a) * 13); g.lineTo(cx + Math.cos(a) * 13, cy + Math.sin(a) * 13); g.stroke();
      }
    }
  } else if (tipo === 'corazones') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      trazoCorazon(g, 32 + x * 64 + (y % 2 ? 20 : 0), 34 + y * 64, 10); g.fill();
    }
  }
  return aTextura(c);
}

/* =================================================================
   6. ESCENA BASE (renderer, cámara, luces)
================================================================= */
const lienzo = $('#lienzo');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  $('#ayuda').textContent = 'Tu navegador no pudo iniciar el modo 3D. Prueba con otro navegador.';
  $('#ayuda').classList.add('visible');
  crearCielo();
  throw e;
}
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.setPixelRatio(CAL.pixelRatio);
lienzo.appendChild(renderer.domElement);
const canvas3D = renderer.domElement;

const escena = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
escena.environmentIntensity = 0.35;

const camara = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
const OBJETIVO = new THREE.Vector3(0, 3.6, 0);
let distancia = 14;
let elevacion = 0.26;
let radioEscena = 3.9; // se actualiza al colocar los regalos

// Luz de luna y relleno frío (fíjalos aquí si quieres más o menos brillo)
escena.add(new THREE.HemisphereLight(0x86a2dc, 0x1a2236, 2.2));
const luna = new THREE.DirectionalLight(0xbcd0ff, 3.4);
luna.position.set(-6, 9, 5);
escena.add(luna);
const relleno = new THREE.DirectionalLight(0x7090e0, 1.3);
relleno.position.set(5, 3, -6);
escena.add(relleno);

// Luces cálidas que salen de adentro del árbol
const lucesCalidas = [
  { luz: new THREE.PointLight(0xffb56e, 18, 7, 2), y: 0.9, base: 18 },
  { luz: new THREE.PointLight(0xffb56e, 20, 6, 2), y: 2.3, base: 20 },
  { luz: new THREE.PointLight(0xffc27d, 16, 5, 2), y: 3.8, base: 16 },
  { luz: new THREE.PointLight(0xffc27d, 9, 4, 2),  y: 5.2, base: 9 },
];
lucesCalidas.forEach((l) => { l.luz.position.set(0, l.y, 0); l.luz.intensity = 0; escena.add(l.luz); });

const arbol = new THREE.Group(); // todo lo que gira
escena.add(arbol);

/* =================================================================
   7. ÁRBOL: base, tronco, follaje, adornos
================================================================= */
const Y0 = 1.0;          // altura del primer nivel de ramas
const Y1 = 5.55;         // altura del último nivel
const RMAX = 2.25;       // radio de las ramas más bajas
const NIVELES = 15;
const ALTO_TRONCO = 6.0;
const Y_ESTRELLA = 6.62;
const UP = new THREE.Vector3(0, 1, 0);

const radioEnvolvente = (y) => {
  const t = clamp((y - Y0) / (Y1 - Y0), 0, 1);
  return RMAX * Math.pow(1 - t, 0.92) + 0.16;
};

const texBrillo = texturaRadial(64, [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]);

function construirBase() {
  const nieve = new THREE.Mesh(
    new THREE.CircleGeometry(9, 48),
    new THREE.MeshBasicMaterial({
      map: texturaRadial(256, [[0, 'rgba(226,236,252,0.95)'], [0.55, 'rgba(214,227,248,0.55)'], [1, 'rgba(204,219,245,0)']]),
      transparent: true, depthWrite: false, toneMapped: false,
    })
  );
  nieve.rotation.x = -Math.PI / 2; nieve.position.y = -0.01;
  arbol.add(nieve);

  // Luz cálida del árbol reflejada en la nieve
  const resplandor = new THREE.Mesh(
    new THREE.CircleGeometry(6, 40),
    new THREE.MeshBasicMaterial({
      map: texturaRadial(256, [[0, 'rgba(255,196,120,0.55)'], [0.5, 'rgba(255,170,90,0.18)'], [1, 'rgba(255,150,70,0)']]),
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0,
    })
  );
  resplandor.rotation.x = -Math.PI / 2; resplandor.position.y = 0.012;
  arbol.add(resplandor);

  const falda = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.95, 0.05, 72), new THREE.MeshStandardMaterial({ color: 0x7a1f2b, roughness: 0.95 }));
  falda.position.y = 0.025;
  const borde = new THREE.Mesh(new THREE.TorusGeometry(3.92, 0.028, 6, 96), new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 0.8, roughness: 0.35 }));
  borde.rotation.x = Math.PI / 2; borde.position.y = 0.045;
  const soporte = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.68, 0.22, 24), new THREE.MeshStandardMaterial({ color: 0x5a1a1f, metalness: 0.5, roughness: 0.45 }));
  soporte.position.y = 0.15;
  arbol.add(falda, borde, soporte);

  // Para aparecer, estos materiales suben desde negro hasta su color
  const apar = [falda, borde, soporte].map((m) => ({ mat: m.material, color: m.material.color.clone() }));

  const tronco = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.27, ALTO_TRONCO, 16, 8).translate(0, ALTO_TRONCO / 2, 0),
    new THREE.MeshStandardMaterial({ map: texturaCorteza(), bumpMap: texturaCorteza(), bumpScale: 2, roughness: 1 })
  );
  tronco.scale.y = 0.0001;
  arbol.add(tronco);

  return { tronco, apar, soporte, resplandor };
}

function crearGeometriaTufo() {
  // Un manojo de agujas: tres conos finos abiertos en abanico
  const base = () => new THREE.CylinderGeometry(0, 0.2, 1, 3, 1, true).translate(0, 0.5, 0);
  const a = base();
  const b = base().scale(1, 0.85, 1).rotateZ(0.55);
  const c = base().scale(1, 0.92, 1).rotateX(-0.55);
  [a, b, c].forEach((g) => {
    const pos = g.attributes.position, col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const y = clamp(pos.getY(i), 0, 1.2), s = 0.55 + 0.45 * y;
      col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = s;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  });
  return mergeGeometries([a, b, c]);
}

function construirFollaje() {
  const rng = crearRng(99);
  const geoTufo = crearGeometriaTufo();
  const geoRama = new THREE.CylinderGeometry(0.55, 1, 1, 5, 1).translate(0, 0.5, 0);
  const geoBola = new THREE.SphereGeometry(1, 14, 10);
  const matTufo = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0 });
  const matRama = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 1 });
  const matBola = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.04, roughness: 0.8 }); // mate
  const paleta = [0xc8102e, 0xc8102e, 0xc8102e, 0xe8b647, 0xe8b647, 0xf3efe6, 0xd9dde4, 0x1f3f9e, 0x1f3f9e].map((h) => new THREE.Color(h));
  const colorAdorno = [0xff2d55, 0xffc23d, 0xff7ac2, 0x3d7bff, 0xf4f1e6, 0x2fd39a, 0xb15cff, 0xff8a2b, 0x2fd0ff, 0xff5a3d];

  const puntoRama = (r, s, out) => out.set(Math.cos(r.a) * r.len * s, r.len * (r.upk * s - 0.26 * s * s) + r.dy * s, Math.sin(r.a) * r.len * s);
  const tangenteRama = (r, s, out) => out.set(Math.cos(r.a) * r.len, r.len * (r.upk - 0.52 * s) + r.dy, Math.sin(r.a) * r.len).normalize();

  // Reparte los adornos clicables entre niveles
  const adornosPorNivel = {};
  ADORNOS.forEach((_, k) => {
    const nivel = Math.round(lerp(1, NIVELES - 3, (k + 0.5) / ADORNOS.length));
    (adornosPorNivel[nivel] = adornosPorNivel[nivel] || []).push(k);
  });

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), P2 = new THREE.Vector3();
  const T = new THREE.Vector3(), S = new THREE.Vector3(), D = new THREE.Vector3(), SC = new THREE.Vector3(), C = new THREE.Color();

  const niveles = [];
  const adornosClic = []; // { idx, mesh, hit, pos }

  for (let i = 0; i < NIVELES; i++) {
    const t = i / (NIVELES - 1);
    const yN = lerp(Y0, Y1, t);
    const R = RMAX * Math.pow(1 - t, 0.92) + 0.16;
    const n = Math.round(lerp(19, 7, t));
    const upk = 0.1 + 0.42 * t;

    const grupo = new THREE.Group();
    grupo.position.y = yN;
    grupo.scale.setScalar(0.0001);
    arbol.add(grupo);

    const ramas = [], matRamas = [], matTufos = [], colTufos = [];

    for (let k = 0; k < n; k++) {
      const r = {
        a: (k / n) * TAU + i * 0.83 + rango(rng, -0.22, 0.22),
        len: R * rango(rng, 0.9, 1.06),
        upk,
        dy: rango(rng, -0.06, 0.06),
      };
      ramas.push(r);

      for (let j = 0; j < 3; j++) {
        const s0 = j / 3, s1 = (j + 1) / 3;
        puntoRama(r, s0, P); puntoRama(r, s1, P2);
        D.copy(P2).sub(P);
        const largo = D.length();
        Q.setFromUnitVectors(UP, D.normalize());
        const rad = lerp(0.06 * (1.25 - 0.5 * t), 0.012, s0);
        matRamas.push(new THREE.Matrix4().compose(P.clone(), Q.clone(), new THREE.Vector3(rad, largo, rad)));
      }

      const m = Math.max(4, Math.ceil(r.len * 14 * CAL.follaje));
      for (let j = 0; j < m; j++) {
        const s = lerp(0.18, 1, (j + rng() * 0.9) / m);
        puntoRama(r, s, P);
        tangenteRama(r, s, T);
        S.set(-Math.sin(r.a), 0, Math.cos(r.a));
        for (let q = 0; q < 3; q++) {
          D.copy(T).multiplyScalar(0.7).addScaledVector(S, (rng() * 2 - 1) * 0.95);
          D.y += rango(rng, -0.55, 0.6);
          D.normalize();
          Q.setFromUnitVectors(UP, D);
          const sc = lerp(0.8, 0.5, s) * rango(rng, 0.85, 1.18) * (0.92 + 0.3 * (1 - t));
          P2.set(P.x + rango(rng, -0.05, 0.05), P.y + rango(rng, -0.05, 0.05), P.z + rango(rng, -0.05, 0.05));
          matTufos.push(new THREE.Matrix4().compose(P2.clone(), Q.clone(), SC.set(sc, sc, sc).clone()));
          if (D.y > 0.3 && rng() < 0.07) C.setRGB(0.6, 0.67, 0.76, THREE.SRGBColorSpace); // escarcha
          else C.setHSL(rango(rng, 0.36, 0.42), rango(rng, 0.45, 0.65), rango(rng, 0.14, 0.27) * (0.5 + 0.5 * s), THREE.SRGBColorSpace);
          colTufos.push(C.clone());
        }
      }
    }

    // El último nivel remata con la guía vertical
    if (i === NIVELES - 1) {
      for (let k = 0; k < Math.round(26 * CAL.follaje); k++) {
        const y = rng() * 0.55;
        D.set(rango(rng, -0.35, 0.35), 1, rango(rng, -0.35, 0.35)).normalize();
        Q.setFromUnitVectors(UP, D);
        const sc = rango(rng, 0.3, 0.5) * (1 - y * 0.5);
        matTufos.push(new THREE.Matrix4().compose(new THREE.Vector3(rango(rng, -0.06, 0.06), y, rango(rng, -0.06, 0.06)), Q.clone(), new THREE.Vector3(sc, sc, sc)));
        colTufos.push(new THREE.Color().setHSL(rango(rng, 0.37, 0.41), 0.55, rango(rng, 0.16, 0.25), THREE.SRGBColorSpace));
      }
    }

    const imRamas = new THREE.InstancedMesh(geoRama, matRama, matRamas.length);
    matRamas.forEach((mm, k) => imRamas.setMatrixAt(k, mm));
    const imTufos = new THREE.InstancedMesh(geoTufo, matTufo, matTufos.length);
    matTufos.forEach((mm, k) => { imTufos.setMatrixAt(k, mm); imTufos.setColorAt(k, colTufos[k]); });
    grupo.add(imRamas, imTufos);

    // Bolas decorativas mates, más grandes y hacia afuera para que se vean
    const nb = Math.max(4, Math.round(lerp(13, 4, t) * Math.max(0.75, CAL.follaje)));
    const imBolas = new THREE.InstancedMesh(geoBola, matBola, nb);
    for (let k = 0; k < nb; k++) {
      const r = ramas[Math.floor(rng() * ramas.length)];
      puntoRama(r, rango(rng, 0.8, 1.0), P);
      const rad = rango(rng, 0.12, 0.18) * (1.15 - 0.35 * t);
      const fuera = rango(rng, 0.42, 0.62) * (1 - 0.4 * t); // los saca de entre las agujas
      M.compose(P2.set(P.x + Math.cos(r.a) * fuera, P.y - 0.16, P.z + Math.sin(r.a) * fuera).clone(), Q.identity(), SC.set(rad, rad, rad).clone());
      imBolas.setMatrixAt(k, M);
      imBolas.setColorAt(k, paleta[Math.floor(rng() * paleta.length)]);
    }
    grupo.add(imBolas);

    // Adornos con mensaje: brillantes, con halo
    (adornosPorNivel[i] || []).forEach((idx) => {
      const r = ramas[(idx * 3) % ramas.length];
      puntoRama(r, 0.95, P);
      const radio = 0.22;
      const hex = colorAdorno[idx % colorAdorno.length];
      const bola = new THREE.Mesh(
        new THREE.SphereGeometry(radio, 24, 16),
        new THREE.MeshStandardMaterial({ color: hex, metalness: 0.95, roughness: 0.06, emissive: hex, emissiveIntensity: 0.55, envMapIntensity: 2 })
      );
      const tapa = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.05, 0.06, 10),
        new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 0.9, roughness: 0.3 })
      );
      tapa.position.y = radio + 0.02;
      const hilo = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.006, 0.2, 4).translate(0, 0.1, 0),
        new THREE.MeshBasicMaterial({ color: 0xd9b45a })
      );
      hilo.position.y = radio + 0.05;
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrillo, color: hex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
      halo.scale.setScalar(1.05);
      const fuera = 0.66 * (1 - 0.35 * t);
      const ax = P.x + Math.cos(r.a) * fuera, ay = P.y - 0.34, az = P.z + Math.sin(r.a) * fuera;
      const ancla = new THREE.Group();
      ancla.position.set(ax, ay, az);
      const hit = new THREE.Mesh(new THREE.SphereGeometry(radio * 2.1, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
      ancla.add(bola, tapa, hilo, hit, halo);
      grupo.add(ancla);
      adornosClic.push({ idx, hit, halo, pos: new THREE.Vector3(ax, yN + ay + 0.5, az) });
    });

    niveles.push(grupo);
  }
  // Núcleo verde oscuro que tapa los huecos entre ramas
  const perfil = [];
  for (let k = 0; k <= 12; k++) {
    const y = lerp(Y0 - 0.3, 5.9, k / 12);
    perfil.push(new THREE.Vector2(Math.max(0.03, radioEnvolvente(y) * 0.74), y));
  }
  const nucleo = new THREE.Mesh(new THREE.LatheGeometry(perfil, 20), new THREE.MeshStandardMaterial({ color: 0x0e2e1c, roughness: 1 }));
  nucleo.scale.setScalar(0.0001);
  arbol.add(nucleo);

  return { niveles, adornosClic, nucleo };
}

/* =================================================================
   8. LUCES: guirnaldas con bombillos que parpadean
================================================================= */
const COLORES_BULBO = [
  [0.45, 0xffe0a0], [0.75, 0xffc15e], [0.87, 0xff9d4a], [0.95, 0xffb3c0], [1, 0xff7e6b],
];

function construirGuirnaldas() {
  const rng = crearRng(555);
  const defs = [
    { vueltas: 9.5, fase: 0,   y0: 1.0,  y1: 5.6, r: 0.94 },
    { vueltas: 7.5, fase: 2.1, y0: 1.2,  y1: 5.5, r: 0.9 },
    { vueltas: 6,   fase: 4.2, y0: 1.45, y1: 5.35, r: 0.97 },
  ];
  const matCable = new THREE.MeshStandardMaterial({ color: 0x0b1c12, roughness: 0.7 });
  const cables = [];
  const bulbos = [];

  for (const d of defs) {
    const N = Math.round(d.vueltas * 80);
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const ang = d.fase + u * d.vueltas * TAU;
      const y = lerp(d.y0, d.y1, u) - 0.12 * Math.abs(Math.sin(ang * 1.5));
      const r = radioEnvolvente(y) + 0.26 + (d.r - 0.9) * 0.6; // sobre la superficie del follaje
      pts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
    }
    let acum = 0;
    for (let i = 1; i < pts.length; i++) {
      acum += pts[i].distanceTo(pts[i - 1]);
      if (acum >= CAL.separacionBulbos) {
        acum = 0;
        const x = rng();
        const hex = COLORES_BULBO.find(([p]) => x <= p)[1];
        bulbos.push({ pos: pts[i].clone(), y: pts[i].y, color: new THREE.Color(hex) });
      }
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * CAL.segmentosCable, 0.012, 3, false);
    const malla = new THREE.Mesh(geo, matCable);
    malla.userData.indices = geo.index.count;
    arbol.add(malla);
    cables.push(malla);
  }

  bulbos.sort((a, b) => a.y - b.y); // así se encienden de abajo hacia arriba

  // Bombillos grandes que guardan una idea de cita
  const marcados = new Set(CITAS.map((_, k) => Math.floor(((k + 0.5) * bulbos.length) / CITAS.length)));
  const normales = bulbos.filter((_, k) => !marcados.has(k));
  const citasBulbos = [];
  [...marcados].sort((a, b) => a - b).forEach((ib, k) => {
    const b = bulbos[ib];
    const grupo = new THREE.Group();
    grupo.position.copy(b.pos);
    const foco = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe9b8).multiplyScalar(1.4) }));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrillo, color: 0xffd48a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    halo.scale.setScalar(0.62);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
    grupo.add(foco, halo, hit);
    grupo.visible = false;
    arbol.add(grupo);
    citasBulbos.push({ idx: k, grupo, hit, halo, rank: ib / bulbos.length, pos: new THREE.Vector3(b.pos.x, b.pos.y + 0.3, b.pos.z) });
  });

  const G = 5;
  const velocidades = [1.3, 2.1, 0.9, 1.7, 2.6];
  const geoBulbo = new THREE.SphereGeometry(0.03, 8, 6);
  const grupos = [];
  for (let g = 0; g < G; g++) {
    const items = normales.filter((_, k) => k % G === g);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const im = new THREE.InstancedMesh(geoBulbo, mat, items.length);
    const pos = new Float32Array(items.length * 3), col = new Float32Array(items.length * 3);
    const M = new THREE.Matrix4();
    items.forEach((it, k) => {
      M.makeTranslation(it.pos.x, it.pos.y, it.pos.z);
      im.setMatrixAt(k, M);
      im.setColorAt(k, it.color);
      pos.set([it.pos.x, it.pos.y, it.pos.z], k * 3);
      col.set([it.color.r, it.color.g, it.color.b], k * 3);
    });
    const geoP = new THREE.BufferGeometry();
    geoP.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geoP.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const puntos = new THREE.Points(geoP, new THREE.PointsMaterial({
      size: 0.27, map: texBrillo, vertexColors: true, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, sizeAttenuation: true,
    }));
    im.frustumCulled = false; puntos.frustumCulled = false;
    im.count = 0; geoP.setDrawRange(0, 0);
    arbol.add(im, puntos);
    grupos.push({ im, puntos, mat, total: items.length, vel: velocidades[g], fase: g * 1.3 });
  }

  function mostrar(frac) {
    for (const g of grupos) {
      const n = Math.floor(frac * g.total);
      g.im.count = n;
      g.puntos.geometry.setDrawRange(0, n);
    }
    for (const c of cables) {
      c.geometry.setDrawRange(0, Math.floor((frac * c.userData.indices) / 3) * 3);
    }
    for (const c of citasBulbos) c.grupo.visible = frac >= c.rank && frac > 0;
  }
  function parpadear(t) {
    for (const g of grupos) {
      const b = 0.5 + 0.5 * Math.sin(t * g.vel + g.fase);
      const v = 0.35 + 0.65 * Math.pow(b, 1.4);
      g.mat.color.setScalar(0.45 + 0.7 * v);
      g.puntos.material.opacity = (0.25 + 0.75 * v) * 0.85;
    }
  }
  mostrar(0);
  return { mostrar, parpadear, citasBulbos };
}

/* =================================================================
   8b. CINTA ROJA EN ESPIRAL Y LAZO DE LA PUNTA
================================================================= */
function construirCinta() {
  const N = esMovil ? 260 : 380;
  const posiciones = new Float32Array((N + 1) * 2 * 3);
  const indices = [];
  const turns = 5.6, yIni = 1.15, yFin = 5.4;
  const radio = (y) => radioEnvolvente(y) + 0.42; // sobre la superficie del follaje
  const punto = (u) => {
    const y = lerp(yIni, yFin, u);
    const th = 0.6 + u * turns * TAU;
    const R = radio(y) + 0.045 * Math.sin(u * 70); // ondulación de la cinta
    return new THREE.Vector3(Math.cos(th) * R, y, Math.sin(th) * R);
  };
  for (let i = 0; i <= N; i++) {
    const u = i / N, P = punto(u), P2 = punto(Math.min(1, u + 0.002)), P0 = punto(Math.max(0, u - 0.002));
    const T = P2.clone().sub(P0).normalize();
    const rp = (radio(P.y + 0.05) - radio(P.y - 0.05)) / 0.1; // pendiente del cono
    const th = Math.atan2(P.z, P.x);
    const n = new THREE.Vector3(Math.cos(th), -rp, Math.sin(th)).normalize();
    const B = new THREE.Vector3().crossVectors(n, T).normalize();
    const ancho = lerp(0.17, 0.08, u);
    const a = P.clone().addScaledVector(B, ancho / 2), b = P.clone().addScaledVector(B, -ancho / 2);
    posiciones.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
    if (i < N) { const k = i * 2; indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(posiciones, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const matRojo = new THREE.MeshStandardMaterial({ color: 0xc30f2b, roughness: 0.38, metalness: 0.05, emissive: 0x300008, side: THREE.DoubleSide });
  const malla = new THREE.Mesh(geo, matRojo);
  malla.frustumCulled = false;
  arbol.add(malla);

  // Moño de frente (y otro por detrás): dos lazadas grandes, dos chicas, nudo y colas
  const partes = [];
  const lazada = (cx, cy, rx, ry, rot) => {
    const g = new THREE.TorusGeometry(1, 0.38, 8, 26);
    g.scale(rx, ry, 0.2); // cinta aplanada que mira al frente
    g.rotateZ(rot);
    g.translate(cx, cy, 0);
    partes.push(g);
  };
  lazada(-0.36, 0.08, 0.34, 0.22, 0.3);
  lazada(0.36, 0.08, 0.34, 0.22, -0.3);
  lazada(-0.2, 0.26, 0.2, 0.13, 1.0);
  lazada(0.2, 0.26, 0.2, 0.13, -1.0);
  partes.push(new THREE.SphereGeometry(0.13, 12, 10).scale(1, 0.95, 0.85).translate(0, 0.1, 0.02));
  [1, -1].forEach((sg) => {
    const cola = new THREE.BoxGeometry(0.15, 0.62, 0.03).translate(0, -0.31, 0);
    cola.rotateZ(sg * 0.32);
    cola.translate(sg * 0.04, 0.02, 0);
    partes.push(cola);
  });
  const geoMonio = mergeGeometries(partes);
  const lazo = new THREE.Group();
  const frente = new THREE.Mesh(geoMonio, matRojo);
  frente.position.z = 0.72; frente.rotation.x = -0.12;
  const atras = new THREE.Mesh(geoMonio, matRojo);
  atras.position.z = -0.72; atras.rotation.y = Math.PI; atras.rotation.x = -0.12;
  lazo.add(frente, atras);
  lazo.position.y = 5.45;
  lazo.scale.setScalar(0.0001);
  arbol.add(lazo);

  const total = indices.length;
  geo.setDrawRange(0, 0);
  return {
    lazo,
    mostrar(frac) { geo.setDrawRange(0, Math.floor((frac * total) / 6) * 6); },
  };
}

/* =================================================================
   9. ESTRELLA
================================================================= */
function construirEstrella() {
  const forma = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.36 : 0.15;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) forma.moveTo(x, y); else forma.lineTo(x, y);
  }
  forma.closePath();
  const geo = new THREE.ExtrudeGeometry(forma, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2 });
  geo.center();
  const malla = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xffcc55, metalness: 0.85, roughness: 0.28, emissive: 0xff9c1f, emissiveIntensity: 0.55 }));

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrillo, color: 0xffc766, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.setScalar(1.9);

  const luz = new THREE.PointLight(0xffc873, 0, 5, 2);

  // Destellos que salen al aparecer
  const N = 48;
  const pos = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const rng = crearRng(2);
  for (let i = 0; i < N; i++) {
    const a = rng() * TAU, b = Math.acos(2 * rng() - 1), v = rango(rng, 1.2, 2.6);
    vel.set([Math.sin(b) * Math.cos(a) * v, Math.sin(b) * Math.sin(a) * v, Math.cos(b) * v], i * 3);
  }
  const geoD = new THREE.BufferGeometry();
  geoD.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const destellos = new THREE.Points(geoD, new THREE.PointsMaterial({
    size: 0.14, map: texBrillo, color: 0xffd98a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  destellos.frustumCulled = false;

  const grupo = new THREE.Group();
  grupo.position.y = Y_ESTRELLA;
  grupo.scale.setScalar(0.0001);
  grupo.add(malla, halo, luz, destellos);
  arbol.add(grupo);

  let t0 = -1;
  return {
    grupo, luz, halo,
    iniciar(tb) { if (t0 < 0) t0 = tb; },
    reiniciar() { t0 = -1; destellos.material.opacity = 0; },
    actualizar(tb) {
      if (t0 < 0) return;
      const e = tb - t0;
      if (e > 1.6) { destellos.material.opacity = 0; return; }
      for (let i = 0; i < N; i++) {
        const k = e * (1 - 0.3 * e);
        pos[i * 3] = vel[i * 3] * k; pos[i * 3 + 1] = vel[i * 3 + 1] * k; pos[i * 3 + 2] = vel[i * 3 + 2] * k;
      }
      geoD.attributes.position.needsUpdate = true;
      destellos.material.opacity = 1 - e / 1.6;
    },
  };
}

/* =================================================================
   10. REGALOS
================================================================= */
const COMBOS_REGALO = [
  [0xa3192a, 0xd9b45a], [0x1e5a3c, 0xb0202e], [0xf3ecdf, 0xb0202e], [0x203a6e, 0xc9ced6], [0x7b1e3b, 0xd9b45a],
  [0xe7b5c2, 0xffffff], [0x14604f, 0xd9b45a], [0xb98a5a, 0x7a1f2b], [0xd9b45a, 0xf5efe2], [0xc7d2e8, 0x203a6e],
];

function disponerRegalos(n, rng) {
  const medidas = [];
  for (let i = 0; i < n; i++) {
    const grande = rng() < 0.22;
    medidas.push({
      w: grande ? rango(rng, 0.58, 0.74) : rango(rng, 0.34, 0.56),
      d: grande ? rango(rng, 0.54, 0.72) : rango(rng, 0.34, 0.56),
      h: grande ? rango(rng, 0.42, 0.62) : rango(rng, 0.28, 0.5),
    });
  }
  medidas.sort((a, b) => b.w * b.d - a.w * a.d);
  const rMin = 1.6, rMax = 3.05 + Math.max(0, n - 32) * 0.04;
  const puestos = [];
  for (const m of medidas) {
    let ok = false, intentos = 0, escala = 1, x = 0, z = 0, rad = 0;
    while (!ok && intentos < 600) {
      intentos++;
      if (intentos % 150 === 0) escala *= 0.9;
      const r = Math.sqrt(rango(rng, rMin * rMin, rMax * rMax));
      const a = rng() * TAU;
      x = Math.cos(a) * r; z = Math.sin(a) * r;
      rad = 0.5 * Math.hypot(m.w, m.d) * escala;
      ok = puestos.every((p) => Math.hypot(p.x - x, p.z - z) > p.rad + rad + 0.04);
    }
    if (!ok) { const a = rng() * TAU; x = Math.cos(a) * (rMax + 0.35); z = Math.sin(a) * (rMax + 0.35); }
    puestos.push({ x, z, rad, w: m.w * escala, d: m.d * escala, h: m.h * escala, giro: rng() * TAU });
  }
  for (let i = puestos.length - 1; i > 0; i--) { // mezcla para que el tamaño no siga el orden de los mensajes
    const j = Math.floor(rng() * (i + 1));
    [puestos[i], puestos[j]] = [puestos[j], puestos[i]];
  }
  return puestos;
}

function crearGeometriaCinta(w, h, d) {
  const rw = Math.max(0.045, Math.min(w, d) * 0.17), e = 0.012;
  const partes = [
    new THREE.BoxGeometry(w + e, h + e, rw).translate(0, h / 2, 0),
    new THREE.BoxGeometry(rw, h + e * 1.8, d + e * 1.8).translate(0, h / 2, 0),
  ];
  const bs = Math.min(w, d) * 0.3, rl = bs * 0.55;
  for (let k = 0; k < 4; k++) {
    const lazo = new THREE.TorusGeometry(rl, bs * 0.15, 6, 14);
    lazo.translate(rl * 0.9, rl * 0.8, 0);
    lazo.rotateY((k * Math.PI) / 2 + 0.4);
    lazo.translate(0, h, 0);
    partes.push(lazo);
  }
  partes.push(new THREE.SphereGeometry(bs * 0.28, 8, 6).translate(0, h + bs * 0.12, 0));
  return { geo: mergeGeometries(partes), bs };
}

function construirRegalos(n) {
  const rng = crearRng(1234);
  const puestos = disponerRegalos(n, rng);
  const tipos = ['liso', 'puntos', 'rayas', 'copos', 'corazones'];
  const patrones = tipos.map(texturaPapel);
  const texSombra = texturaRadial(64, [[0, 'rgba(0,0,0,0.75)'], [0.6, 'rgba(0,0,0,0.35)'], [1, 'rgba(0,0,0,0)']]);

  const grupos = [], hits = [], indicadores = [], sombras = [], matsPapel = [];
  let radioMax = 0;

  puestos.forEach((p, i) => {
    const [cPapel, cCinta] = COMBOS_REGALO[Math.floor(rng() * COMBOS_REGALO.length)];
    const matPapel = new THREE.MeshStandardMaterial({ color: cPapel, map: patrones[Math.floor(rng() * patrones.length)], roughness: 0.55 });
    matsPapel.push(matPapel);
    const papel = new THREE.Mesh(
      new RoundedBoxGeometry(p.w, p.h, p.d, 2, Math.min(0.03, Math.min(p.w, p.h, p.d) * 0.12)).translate(0, p.h / 2, 0),
      matPapel
    );
    const { geo, bs } = crearGeometriaCinta(p.w, p.h, p.d);
    const dorada = cCinta === 0xd9b45a;
    const cinta = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      color: cCinta, roughness: dorada ? 0.3 : 0.38, metalness: dorada ? 0.7 : 0.15,
    }));
    const alto = p.h + Math.min(p.w, p.d) * 0.5 + 0.25;
    const hit = new THREE.Mesh(new THREE.BoxGeometry(p.w + 0.16, alto, p.d + 0.16).translate(0, alto / 2, 0), new THREE.MeshBasicMaterial({ visible: false }));

    const g = new THREE.Group();
    g.position.set(p.x, 0.05, p.z);
    g.rotation.y = p.giro;
    g.scale.setScalar(0.0001);
    g.add(papel, cinta, hit);
    arbol.add(g);

    grupos.push({ g, y: 0.05 });
    hits.push(hit);
    indicadores.push(new THREE.Vector3(p.x, 0.05 + p.h + bs * 1.6 + 0.3, p.z));
    radioMax = Math.max(radioMax, Math.hypot(p.x, p.z) + p.rad);

    const sombra = new THREE.PlaneGeometry(p.w * 1.7 + 0.15, p.d * 1.7 + 0.15).rotateX(-Math.PI / 2).rotateY(p.giro).translate(p.x, 0.056, p.z);
    sombras.push(sombra);
  });

  const mallaSombras = new THREE.Mesh(
    mergeGeometries(sombras),
    new THREE.MeshBasicMaterial({ map: texSombra, transparent: true, depthWrite: false, opacity: 0 })
  );
  mallaSombras.renderOrder = 2;
  arbol.add(mallaSombras);

  return { grupos, hits, indicadores, radioMax, mallaSombras, matsPapel };
}

/* =================================================================
   11. ARMADO DE TODO
================================================================= */
const base = construirBase();
const follaje = construirFollaje();
const guirnaldas = construirGuirnaldas();
const cinta = construirCinta();
const estrella = construirEstrella();
const regalos = construirRegalos(REGALOS.length);
radioEscena = Math.max(regalos.radioMax, 3.2) + 0.65;

if (CONFIG.imagenesExternas) {
  cargarImagen(IMAGENES.corteza).then((t) => {
    if (!t) return;
    t.repeat.set(2, 3);
    base.tronco.material.map = t; base.tronco.material.bumpMap = t; base.tronco.material.needsUpdate = true;
  });
  cargarImagen(IMAGENES.falda).then((t) => {
    if (!t) return;
    t.repeat.set(3, 3);
    base.apar[0].mat.map = t; base.apar[0].color.setHex(0xffffff); base.apar[0].mat.needsUpdate = true;
  });
  Promise.all(IMAGENES.papeles.map(cargarImagen)).then((lista) => {
    const ok = lista.filter(Boolean);
    if (!ok.length) return;
    regalos.matsPapel.forEach((m, k) => {
      if (k % 3 === 2) return; // deja un tercio con el papel generado
      m.map = ok[k % ok.length]; m.color.setHex(0xffffff); m.needsUpdate = true;
    });
  });
  $('#portada').style.setProperty('--img-portada', `url("${IMAGENES.portada}")`);
}

/* Elementos que se pueden abrir: regalos primero, adornos después */
const CLAVE = 'arbol-recuerdos-abiertos-v1';
const elementos = [];
REGALOS.forEach((m, i) => elementos.push({
  tipo: 'regalo', idx: i, titulo: m.titulo, texto: m.texto, autor: m.autor || '', poema: !!m.autor,
  pos: regalos.indicadores[i], abierto: false, grupo: regalos.grupos[i], hit: regalos.hits[i],
}));
follaje.adornosClic.forEach((a) => elementos.push({
  tipo: 'adorno', idx: a.idx, titulo: ADORNOS[a.idx].titulo, texto: ADORNOS[a.idx].texto, sello: ADORNOS[a.idx].sello || '',
  autor: '', poema: false, pos: a.pos, abierto: false, grupo: null, hit: a.hit, halo: a.halo,
}));
guirnaldas.citasBulbos.forEach((c) => elementos.push({
  tipo: 'cita', idx: c.idx, titulo: CITAS[c.idx].titulo, texto: CITAS[c.idx].texto,
  sello: `Idea de cita ${c.idx + 1} de ${CITAS.length}`, firma: 'Cuando tú quieras',
  autor: '', poema: false, pos: c.pos, abierto: false, grupo: null, hit: c.hit, halo: c.halo,
}));
elementos.forEach((el, k) => { el.k = k; el.hit.userData.el = el; });
const clicables = elementos.map((el) => el.hit);

function cargarEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || '[]');
    elementos.forEach((el) => { el.abierto = guardado.includes(`${el.tipo[0]}${el.idx}`); });
  } catch (e) { /* sin almacenamiento: no pasa nada */ }
}
function guardarEstado() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(elementos.filter((el) => el.abierto).map((el) => `${el.tipo[0]}${el.idx}`)));
  } catch (e) { /* idem */ }
}
cargarEstado();

/* Indicadores sobre cada regalo: destello si está cerrado, corazón si ya se abrió */
const N_EL = elementos.length;
const attrChispa = new THREE.BufferAttribute(new Float32Array(N_EL * 3), 3);
const attrCorazon = new THREE.BufferAttribute(new Float32Array(N_EL * 3), 3);
attrChispa.setUsage(THREE.DynamicDrawUsage);
attrCorazon.setUsage(THREE.DynamicDrawUsage);
const geoChispa = new THREE.BufferGeometry().setAttribute('position', attrChispa);
const geoCorazon = new THREE.BufferGeometry().setAttribute('position', attrCorazon);
const matChispa = new THREE.PointsMaterial({ size: 0.34, map: texBrillo, color: 0xffe6b0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
const matCorazon = new THREE.PointsMaterial({ size: 0.3, map: texturaCorazon(), transparent: true, depthWrite: false, opacity: 0 });
const chispas = new THREE.Points(geoChispa, matChispa);
const corazones = new THREE.Points(geoCorazon, matCorazon);
chispas.frustumCulled = false; corazones.frustumCulled = false;
arbol.add(chispas, corazones);

function refrescarIndicadores() {
  elementos.forEach((el, k) => {
    const oculto = [0, -100, 0];
    const p = [el.pos.x, el.pos.y, el.pos.z];
    attrChispa.setXYZ(k, ...(el.abierto ? oculto : p));
    attrCorazon.setXYZ(k, ...(el.abierto ? p : oculto));
  });
  attrChispa.needsUpdate = true; attrCorazon.needsUpdate = true;
}
refrescarIndicadores();

/* =================================================================
   12. LÍNEA DE TIEMPO DEL ARMADO
   tronco -> ramas de abajo hacia arriba -> regalos -> luces -> estrella
================================================================= */
const TL = { tronco: 0.1, niveles: 0.9, pasoNivel: 0.22, regalos: 3.4, pasoRegalo: 0.05, cinta: 4.4, luces: 4.9, estrella: 7.7, fin: 9.1 };
let tBuild = 0;
let construido = false;
let fInd = 0;

function actualizarArmado(t) {
  // Base y tronco
  const fb = fase(t, 0, 1);
  base.apar.forEach(({ mat, color }) => mat.color.copy(color).multiplyScalar(fb));
  base.soporte.scale.setScalar(Math.max(0.0001, easeOutCubic(fb)));
  base.tronco.scale.y = Math.max(0.0001, easeOutCubic(fase(t, TL.tronco, 1.3)));

  // Núcleo, cinta y lazo
  follaje.nucleo.scale.setScalar(Math.max(0.0001, easeOutCubic(fase(t, TL.niveles + 0.6, 3.8))));
  cinta.mostrar(easeInOut(fase(t, TL.cinta, 2.2)));
  cinta.lazo.scale.setScalar(Math.max(0.0001, easeOutBack(fase(t, TL.cinta + 2.1, 0.8))));

  // Ramas
  follaje.niveles.forEach((g, i) => {
    const p = fase(t, TL.niveles + i * TL.pasoNivel, 0.85);
    g.scale.setScalar(Math.max(0.0001, easeOutBack(p)));
  });

  // Regalos
  regalos.mallaSombras.material.opacity = 0.6 * fase(t, TL.regalos, 1.5);
  regalos.grupos.forEach((r, k) => {
    const p = fase(t, TL.regalos + k * TL.pasoRegalo, 0.6);
    r.g.scale.setScalar(Math.max(0.0001, easeOutBack(p)));
    r.g.position.y = r.y + (1 - easeOutCubic(p)) * 0.6;
  });

  // Luces
  const fl = easeInOut(fase(t, TL.luces, 2.6));
  guirnaldas.mostrar(fl);
  lucesCalidas.forEach((l) => { l.luz.intensity = l.base * fl; });
  base.resplandor.material.opacity = fl;

  // Estrella
  const pe = fase(t, TL.estrella, 1.1);
  estrella.grupo.scale.setScalar(Math.max(0.0001, easeOutBack(pe)));
  estrella.luz.intensity = 6 * pe;
  if (pe > 0) estrella.iniciar(t);
  estrella.actualizar(t);

  fInd = fase(t, 6.2, 1);
}

/* =================================================================
   13. CÁMARA, TAMAÑO E INTERACCIÓN
================================================================= */
const cielo = crearCielo();

function ajustarTamano() {
  const w = lienzo.clientWidth, h = lienzo.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camara.aspect = w / h;
  const tanV = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
  const distV = 5.0 / tanV;                        // todo el árbol entra a lo alto
  const distH = radioEscena / (tanV * camara.aspect); // y los regalos a lo ancho
  distancia = Math.max(distV, distH);
  camara.updateProjectionMatrix();
  actualizarHorizonte();
}

// Coloca el horizonte nevado justo detrás de la base del árbol
function actualizarHorizonte() {
  const alto = lienzo.clientHeight;
  if (!alto) return;
  camara.position.set(0, OBJETIVO.y + distancia * Math.sin(0.26), distancia * Math.cos(0.26));
  camara.lookAt(OBJETIVO);
  camara.updateMatrixWorld();
  const v = new THREE.Vector3(0, 0, 0).project(camara);
  cielo.fijarHorizonte((1 - v.y) / 2 - 0.07);
}
new ResizeObserver(ajustarTamano).observe(lienzo);
ajustarTamano();

let rotY = 0.5;
let velRot = 0;
let giroObjetivo = null;
let arrastrando = false;
let pausaAuto = 0;
let autoFactor = 0;
let auto = CONFIG.giroAutomatico && !reducirMovimiento;
let modalAbierto = false;

const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function elementoEn(clientX, clientY) {
  const r = canvas3D.getBoundingClientRect();
  ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camara);
  const hit = raycaster.intersectObjects(clicables, false)[0];
  return hit ? hit.object.userData.el : null;
}

let ini = null, ultX = 0, ultY = 0, ultT = 0, movido = 0, ultHover = 0;
canvas3D.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  arrastrando = true;
  ini = { x: e.clientX, y: e.clientY, t: performance.now() };
  ultX = e.clientX; ultY = e.clientY; ultT = e.timeStamp;
  movido = 0; velRot = 0; giroObjetivo = null; autoFactor = 0;
  canvas3D.setPointerCapture(e.pointerId);
  canvas3D.classList.add('agarrando');
});
canvas3D.addEventListener('pointermove', (e) => {
  if (arrastrando) {
    const dx = e.clientX - ultX, dy = e.clientY - ultY;
    const dt = Math.max(0.008, (e.timeStamp - ultT) / 1000);
    movido += Math.abs(dx) + Math.abs(dy);
    rotY += dx * 0.0085;
    velRot = clamp(lerp(velRot, (dx * 0.0085) / dt, 0.5), -7, 7);
    if (e.pointerType === 'mouse') elevacion = clamp(elevacion + dy * 0.004, 0.08, 0.62);
    ultX = e.clientX; ultY = e.clientY; ultT = e.timeStamp;
    pausaAuto = performance.now() + 3000;
  } else if (e.pointerType === 'mouse' && construido && e.timeStamp - ultHover > 60) {
    ultHover = e.timeStamp;
    canvas3D.classList.toggle('sobre-regalo', !!elementoEn(e.clientX, e.clientY));
  }
});
function soltar(e, cancelado) {
  if (!arrastrando) return;
  arrastrando = false;
  canvas3D.classList.remove('agarrando');
  if (!cancelado && ini && movido < 8 && performance.now() - ini.t < 500 && construido && !modalAbierto) {
    const el = elementoEn(e.clientX, e.clientY);
    if (el) abrirElemento(el);
  }
  if (movido < 8) velRot = 0;
  pausaAuto = performance.now() + 3000;
}
canvas3D.addEventListener('pointerup', (e) => soltar(e, false));
canvas3D.addEventListener('pointercancel', (e) => soltar(e, true));

lienzo.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { rotY -= 0.15; e.preventDefault(); }
  if (e.key === 'ArrowRight') { rotY += 0.15; e.preventDefault(); }
});

function enfocar(el) {
  // Gira el árbol hasta dejar el elemento de frente a la cámara
  const x = el.pos.x, z = el.pos.z;
  const objetivo = Math.atan2(z, x) - Math.PI / 2;
  let delta = ((objetivo - rotY + Math.PI) % TAU + TAU) % TAU - Math.PI;
  giroObjetivo = rotY + delta;
  velRot = 0;
  pausaAuto = performance.now() + 3500;
  if (el.grupo) el.rebote = performance.now();
}

/* =================================================================
   14. TARJETA, PANEL Y CONTADORES
================================================================= */
const modal = $('#modal');
let focoPrevio = null;

function actualizarProgreso() {
  const abiertos = elementos.filter((e) => e.abierto).length;
  $('#progreso-texto').textContent = `${abiertos} de ${elementos.length}`;
  elementos.forEach((el) => el.punto && el.punto.classList.toggle('abierto', el.abierto));
}

function abrirElemento(el) {
  modalAbierto = true;
  focoPrevio = document.activeElement;
  const total = el.tipo === 'regalo' ? REGALOS.length : ADORNOS.length;
  $('#modal-sello').textContent = el.sello || `${el.tipo === 'regalo' ? 'Regalo' : 'Adorno'} ${el.idx + 1} de ${total}${el.poema ? ', un poema' : ''}`;
  $('#modal-titulo').textContent = el.titulo;
  $('#modal-texto').textContent = el.texto;
  $('#modal-firma').textContent = el.autor || el.firma || CONFIG.firma;
  modal.querySelector('.tarjeta').classList.toggle('poema', el.poema);
  modal.hidden = false;
  document.body.classList.add('sin-scroll');
  modal.querySelector('.btn-cerrar').focus();
  if (!el.abierto) {
    el.abierto = true;
    guardarEstado();
    refrescarIndicadores();
    actualizarProgreso();
  }
  $('#ayuda').classList.remove('visible');
}
function cerrarModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  modalAbierto = false;
  document.body.classList.remove('sin-scroll');
  if (focoPrevio && focoPrevio.focus) focoPrevio.focus({ preventScroll: true });
}
modal.addEventListener('click', (e) => { if (e.target.closest('[data-cerrar]')) cerrarModal(); });
window.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  if (e.key === 'Escape') cerrarModal();
  if (e.key === 'Tab') { // mantiene el foco dentro de la tarjeta
    const f = [...modal.querySelectorAll('button')];
    const primero = f[0], ultimo = f[f.length - 1];
    if (e.shiftKey && document.activeElement === primero) { ultimo.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { primero.focus(); e.preventDefault(); }
  }
});

function crearPanel() {
  const contenedor = { regalo: $('#lista-regalos'), adorno: $('#lista-adornos'), cita: $('#lista-citas') };
  const nombres = { regalo: 'Regalo', adorno: 'Adorno', cita: 'Idea de cita' };
  elementos.forEach((el) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `punto ${el.tipo}`;
    b.textContent = el.tipo === 'regalo' ? String(el.idx + 1) : '';
    b.setAttribute('aria-label', `${nombres[el.tipo]} ${el.idx + 1}`);
    b.addEventListener('click', () => { if (construido) enfocar(el); });
    el.punto = b;
    contenedor[el.tipo].appendChild(b);
  });
  if (!follaje.adornosClic.length) contenedor.adorno.previousElementSibling.hidden = true;

  const btn = $('#btn-progreso'), panel = $('#panel');
  btn.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    btn.setAttribute('aria-expanded', String(!panel.hidden));
  });
  $('#btn-reiniciar-abiertos').addEventListener('click', () => {
    elementos.forEach((el) => { el.abierto = false; });
    guardarEstado(); refrescarIndicadores(); actualizarProgreso();
  });
}
crearPanel();
actualizarProgreso();

/* =================================================================
   15. BOTONES Y MÚSICA
================================================================= */
const btnGiro = $('#btn-giro');
btnGiro.setAttribute('aria-pressed', String(auto));
btnGiro.addEventListener('click', () => {
  auto = !auto;
  autoFactor = 0;
  btnGiro.setAttribute('aria-pressed', String(auto));
});

function rearmar() {
  cerrarModal();
  tBuild = 0;
  construido = false;
  estrella.reiniciar();
  $('#ayuda').classList.remove('visible');
  actualizarArmado(0);
}
$('#btn-armar').addEventListener('click', rearmar);

let iniciado = false;

function iniciarReproductor() {
  const audio = $('#musica'), cont = $('#reproductor');
  if (!CANCIONES.length) { cont.hidden = true; return { reproducir() {} }; }

  const $t = $('#rep-titulo'), $a = $('#rep-artista'), $seek = $('#rep-seek'), $t1 = $('#rep-t1'), $t2 = $('#rep-t2');
  const $lista = $('#rep-lista'), $items = $('#rep-items'), $aviso = $('#rep-aviso');
  const btnAleatorio = $('#rep-aleatorio'), btnRepetir = $('#rep-repetir'), btnAbrir = $('#rep-abrir');
  let actual = 0, aleatorio = false, repetirUna = false, moviendoSeek = false, fallos = 0, ext = 0;
  const extConocida = {};
  const rutaCancion = (i, e) => encodeURI(`${CANCIONES[i].archivo}.${CONFIG.extensionesMusica[e]}`);
  const historial = [];
  audio.volume = CONFIG.volumen;
  $('#rep-volumen').value = CONFIG.volumen;

  const fmt = (x) => (isFinite(x) ? `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}` : '0:00');

  const botones = CANCIONES.map((c, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'rep-item';
    const num = document.createElement('span'); num.className = 'num'; num.textContent = String(i + 1);
    const txt = document.createElement('span'); txt.className = 'txt';
    const t = document.createElement('span'); t.className = 't'; t.textContent = c.titulo;
    const a = document.createElement('span'); a.className = 'a'; a.textContent = c.artista || '';
    txt.append(t, a); b.append(num, txt); li.appendChild(b); $items.appendChild(li);
    b.addEventListener('click', () => { historial.push(actual); cargar(i, true); });
    return b;
  });

  function cargar(i, sonar) {
    actual = i;
    const c = CANCIONES[i];
    ext = extConocida[i] !== undefined ? extConocida[i] : 0;
    audio.src = rutaCancion(i, ext);
    $t.textContent = c.titulo;
    $a.textContent = c.artista || '';
    $seek.value = 0; $t1.textContent = '0:00'; $t2.textContent = '0:00';
    botones.forEach((b, k) => b.classList.toggle('activo', k === i));
    if (!$lista.hidden) botones[i].scrollIntoView({ block: 'nearest' });
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: c.titulo, artist: c.artista || '', album: 'Feliz Navidad' });
    }
    if (sonar) audio.play().catch(() => {});
  }

  function siguiente(desdeFin) {
    if (desdeFin && repetirUna) { audio.currentTime = 0; audio.play().catch(() => {}); return; }
    historial.push(actual);
    let i = (actual + 1) % CANCIONES.length;
    if (aleatorio && CANCIONES.length > 1) { do { i = Math.floor(Math.random() * CANCIONES.length); } while (i === actual); }
    cargar(i, true);
  }
  function anterior() {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    cargar(historial.length ? historial.pop() : (actual - 1 + CANCIONES.length) % CANCIONES.length, true);
  }

  $('#rep-play').addEventListener('click', () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
  $('#rep-next').addEventListener('click', () => siguiente(false));
  $('#rep-prev').addEventListener('click', anterior);
  btnAbrir.addEventListener('click', () => {
    $lista.hidden = !$lista.hidden;
    btnAbrir.setAttribute('aria-expanded', String(!$lista.hidden));
    if (!$lista.hidden) botones[actual].scrollIntoView({ block: 'nearest' });
  });
  btnAleatorio.addEventListener('click', () => { aleatorio = !aleatorio; btnAleatorio.setAttribute('aria-pressed', String(aleatorio)); });
  btnRepetir.addEventListener('click', () => { repetirUna = !repetirUna; btnRepetir.setAttribute('aria-pressed', String(repetirUna)); });
  $('#rep-volumen').addEventListener('input', (e) => { audio.volume = Number(e.target.value); });

  $seek.addEventListener('input', () => { moviendoSeek = true; $t1.textContent = fmt((audio.duration || 0) * $seek.value / 1000); });
  $seek.addEventListener('change', () => {
    if (isFinite(audio.duration)) audio.currentTime = (audio.duration * $seek.value) / 1000;
    moviendoSeek = false;
  });

  audio.addEventListener('timeupdate', () => {
    if (moviendoSeek || !isFinite(audio.duration) || !audio.duration) return;
    $seek.value = (audio.currentTime / audio.duration) * 1000;
    $t1.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener('loadedmetadata', () => { $t2.textContent = fmt(audio.duration); });
  audio.addEventListener('ended', () => siguiente(true));
  const estado = () => {
    const suena = !audio.paused;
    cont.classList.toggle('suena', suena);
    $('#rep-disco').classList.toggle('girando', suena);
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = suena ? 'playing' : 'paused';
  };
  audio.addEventListener('play', estado);
  audio.addEventListener('pause', estado);
  audio.addEventListener('playing', () => { fallos = 0; extConocida[actual] = ext; $aviso.hidden = true; });
  audio.addEventListener('error', () => {
    if (ext + 1 < CONFIG.extensionesMusica.length) { // prueba la siguiente extensión (mp3, m4a, mp4...)
      ext++;
      audio.src = rutaCancion(actual, ext);
      audio.play().catch(() => {});
      return;
    }
    botones[actual].classList.add('falta');
    fallos++;
    if (fallos >= CANCIONES.length) {
      $aviso.textContent = 'No encontré los archivos. Revisa que estén en la carpeta musica/ y que los nombres coincidan con los de CANCIONES en script.js (por ejemplo 01.I-Just).';
      $aviso.hidden = false; $lista.hidden = false;
      return;
    }
    siguiente(false);
  });

  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', () => audio.play());
    navigator.mediaSession.setActionHandler('pause', () => audio.pause());
    navigator.mediaSession.setActionHandler('previoustrack', anterior);
    navigator.mediaSession.setActionHandler('nexttrack', () => siguiente(false));
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$lista.hidden && modal.hidden) btnAbrir.click();
  });

  cargar(0, false);
  return { reproducir() { audio.play().catch(() => {}); } };
}
const reproductor = iniciarReproductor();

/* Portada: el primer toque inicia la música y el armado del árbol */
function iniciarPortada() {
  const portada = $('#portada'), boton = $('#portada-abrir');
  document.body.classList.add('sin-scroll');
  boton.focus({ preventScroll: true });

  const frase = $('#portada-frase');
  let kf = 0;
  const rotador = CONFIG.frasesPortada.length > 1 ? setInterval(() => {
    frase.classList.add('cambia');
    setTimeout(() => {
      kf = (kf + 1) % CONFIG.frasesPortada.length;
      frase.textContent = CONFIG.frasesPortada[kf];
      frase.classList.remove('cambia');
    }, 500);
  }, 3600) : null;
  frase.textContent = CONFIG.frasesPortada[0] || '';

  portada.addEventListener('pointermove', (e) => {
    const r = boton.getBoundingClientRect();
    const x = clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2), -1, 1);
    const y = clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2), -1, 1);
    boton.style.setProperty('--px', x.toFixed(3));
    boton.style.setProperty('--py', y.toFixed(3));
  });

  function explosion() {
    const r = boton.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 18; i++) {
      const c = document.createElement('span');
      c.className = `corazoncito ${i % 2 ? 'rojo' : 'morado'}`;
      const ang = Math.random() * TAU, dist = rango(Math.random, 90, 260);
      c.style.left = `${cx}px`; c.style.top = `${cy}px`;
      c.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      c.style.setProperty('--dy', `${Math.sin(ang) * dist - 40}px`);
      c.style.setProperty('--rot', `${rango(Math.random, -40, 40)}deg`);
      c.style.width = c.style.height = `${rango(Math.random, 12, 26)}px`;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 1200);
    }
  }

  function entrar(conMusica) {
    if (iniciado) return;
    iniciado = true;
    if (rotador) clearInterval(rotador);
    if (conMusica) { explosion(); reproductor.reproducir(); }
    tBuild = 0;
    portada.classList.add('saliendo');
    document.body.classList.remove('sin-scroll');
    setTimeout(() => { portada.hidden = true; }, 1100);
  }
  boton.addEventListener('click', () => entrar(true));
  $('#portada-sin-musica').addEventListener('click', () => entrar(false));
}
iniciarPortada();

/* =================================================================
   16. BUCLE PRINCIPAL
================================================================= */
let escenaVisible = true;
new IntersectionObserver(([e]) => { escenaVisible = e.isIntersecting; }, { threshold: 0 }).observe($('#escenario'));

actualizarArmado(0);

const reloj = new THREE.Clock();
let tAbs = 0;
let ratioActual = CAL.pixelRatio;
let acumDt = 0, cuadros = 0, calentamiento = 90;

function bucle() {
  requestAnimationFrame(bucle);
  const dt = Math.min(0.05, reloj.getDelta());
  tAbs += dt;
  cielo.dibujar(dt, tAbs);
  if (!escenaVisible) return;

  // Armado
  if (iniciado && !construido) {
    tBuild += dt * CONFIG.velocidadArmado;
    actualizarArmado(tBuild);
    if (tBuild >= TL.fin) {
      construido = true;
      actualizarArmado(TL.fin + 1);
      $('#ayuda').classList.add('visible');
      setTimeout(() => $('#ayuda').classList.remove('visible'), 9000);
    }
  }

  // Giro
  const ahora = performance.now();
  if (giroObjetivo !== null && !arrastrando) {
    rotY += (giroObjetivo - rotY) * Math.min(1, dt * 5);
    if (Math.abs(giroObjetivo - rotY) < 0.002) giroObjetivo = null;
  } else if (!arrastrando) {
    rotY += velRot * dt;
    velRot *= Math.exp(-dt * 3.2);
    if (Math.abs(velRot) < 0.01) velRot = 0;
    if (auto && !modalAbierto && ahora > pausaAuto) {
      autoFactor = Math.min(1, autoFactor + dt * 0.6);
      rotY += CONFIG.velocidadGiro * autoFactor * dt;
    } else autoFactor = 0;
  }
  arbol.rotation.y = rotY;

  // Rebote al enfocar un regalo
  for (const el of elementos) {
    if (el.rebote && el.grupo && construido) {
      const p = (ahora - el.rebote) / 700;
      if (p >= 1) { el.rebote = 0; el.grupo.g.scale.setScalar(1); }
      else el.grupo.g.scale.setScalar(1 + 0.16 * Math.sin(Math.PI * p));
    }
  }

  // Luces vivas
  if (tBuild > TL.luces) {
    guirnaldas.parpadear(tAbs);
    const fl = easeInOut(fase(tBuild, TL.luces, 2.6));
    lucesCalidas.forEach((l, k) => { l.luz.intensity = l.base * fl * (0.92 + 0.08 * Math.sin(tAbs * 3.1 + k * 1.7)); });
  }
  if (tBuild > TL.estrella) {
    const pulso = 0.8 + 0.2 * Math.sin(tAbs * 2.2);
    estrella.halo.material.opacity = pulso;
    estrella.grupo.rotation.y = Math.sin(tAbs * 0.6) * 0.6;
  }
  matChispa.opacity = fInd * (0.5 + 0.4 * Math.sin(tAbs * 2.6));
  matCorazon.opacity = fInd;

  // Halo de los adornos con mensaje
  for (const el of elementos) {
    if (!el.halo) continue;
    el.halo.material.opacity = construido ? (el.abierto ? 0.22 : 0.55 + 0.3 * Math.sin(tAbs * 2.4 + el.k)) : 0;
  }

  // Cámara
  camara.position.set(0, OBJETIVO.y + distancia * Math.sin(elevacion), distancia * Math.cos(elevacion));
  camara.lookAt(OBJETIVO);

  renderer.render(escena, camara);

  // Si el equipo va justo, baja un poco la resolución
  if (calentamiento > 0) { calentamiento--; return; }
  acumDt += dt; cuadros++;
  if (cuadros >= 100) {
    if (acumDt / cuadros > 0.026 && ratioActual > 1) {
      ratioActual = Math.max(1, ratioActual - 0.25);
      renderer.setPixelRatio(ratioActual);
      ajustarTamano();
    }
    acumDt = 0; cuadros = 0;
  }
}
bucle();
