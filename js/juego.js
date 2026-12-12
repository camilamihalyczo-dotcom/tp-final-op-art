// Juego: ¿Quién la hizo? - trivia sobre op art y arte cinético

// ---------- Datos ----------
// Array de objetos: cada objeto es una pregunta.
const preguntas = [
  {
    pregunta: "¿Quién ganó el Gran Premio de Pintura en la Bienal de Venecia de 1966?",
    opciones: ["Julio Le Parc", "Jesús Rafael Soto", "Victor Vasarely", "Bridget Riley"],
    correcta: "Julio Le Parc",
    dato: "Le Parc, nacido en Mendoza, representó a Argentina en esa Bienal."
  },
  {
    pregunta: "¿Quién creó los Penetrables, obras para entrar y recorrer?",
    opciones: ["Gyula Kosice", "Jesús Rafael Soto", "Carlos Cruz-Diez", "Julio Le Parc"],
    correcta: "Jesús Rafael Soto",
    dato: "Soto, venezolano, buscaba que el público estuviera dentro de la obra."
  },
  {
    pregunta: "¿Qué artista nacido en Caracas creó la serie Physichromie?",
    opciones: ["Carlos Cruz-Diez", "Jesús Rafael Soto", "Victor Vasarely", "Gyula Kosice"],
    correcta: "Carlos Cruz-Diez",
    dato: "En las Physichromies el color cambia según dónde se pare quien mira."
  },
  {
    pregunta: "¿Quién fundó el grupo Madí en Buenos Aires junto a Rhod Rothfuss y Carmelo Arden Quin?",
    opciones: ["Julio Le Parc", "Carlos Cruz-Diez", "Gyula Kosice", "Bridget Riley"],
    correcta: "Gyula Kosice",
    dato: "Madí nació en 1946 y Kosice experimentó con neón, plástico y agua."
  },
  {
    pregunta: "¿Qué obra de 1937 se considera una de las primeras del op art?",
    opciones: ["Movement in Squares", "Zebra", "Physichromie", "Penetrable"],
    correcta: "Zebra",
    dato: "Zebra, de Victor Vasarely, arma dos cebras solo con rayas blancas y negras."
  },
  {
    pregunta: "¿En qué museo se hizo en 1965 la muestra The Responsive Eye, que hizo famoso al op art?",
    opciones: ["Tate Modern", "Centre Pompidou", "MoMA de Nueva York", "Museo Nacional de Bellas Artes"],
    correcta: "MoMA de Nueva York",
    dato: "La curó William C. Seitz y reunió obras de artistas de unos 15 países."
  },
  {
    pregunta: "¿Cómo se llamaba la muestra de 1955 en la galería Denise René que dio inicio al arte cinético?",
    opciones: ["The Responsive Eye", "Le Mouvement", "La Inestabilidad", "Luz y Movimiento"],
    correcta: "Le Mouvement",
    dato: "Le Mouvement reunió en París a Vasarely, Soto, Tinguely, Calder y Duchamp, entre otrxs."
  },
  {
    pregunta: "¿Qué artista británica pintó Movement in Squares en 1961?",
    opciones: ["Bridget Riley", "Gego", "Lygia Clark", "Martha Boto"],
    correcta: "Bridget Riley",
    dato: "Riley la considera el comienzo de su paso a la abstracción."
  },
  {
    pregunta: "¿Qué grupo cofundó Julio Le Parc en París en 1960?",
    opciones: ["Grupo Madí", "Bauhaus", "GRAV", "Arte Concreto-Invención"],
    correcta: "GRAV",
    dato: "GRAV significa Groupe de Recherche d'Art Visuel (Grupo de Investigación de Arte Visual)."
  },
  {
    pregunta: "¿Cómo se llama el proyecto utópico de Gyula Kosice de una ciudad suspendida en el espacio?",
    opciones: ["La ciudad hidroespacial", "La ciudad cinética", "Penetrable", "Continuel-lumière"],
    correcta: "La ciudad hidroespacial",
    dato: "Kosice trabajó en este proyecto durante décadas y lo mostró por primera vez en 1971."
  }
];

const CANTIDAD_POR_PARTIDA = 8;

// ---------- Variables del juego ----------
let preguntasDePartida = [];
let numeroPregunta = 0;
let puntaje = 0;

// ---------- Elementos del DOM ----------
let pantallaInicio = document.querySelector("#pantalla-inicio");
let pantallaPregunta = document.querySelector("#pantalla-pregunta");
let pantallaResultado = document.querySelector("#pantalla-resultado");
let textoProgreso = document.querySelector("#progreso");
let textoPregunta = document.querySelector("#texto-pregunta");
let contenedorOpciones = document.querySelector("#opciones");
let textoMensaje = document.querySelector("#mensaje");
let textoResultado = document.querySelector("#texto-resultado");
let botonEmpezar = document.querySelector("#boton-empezar");
let botonSiguiente = document.querySelector("#boton-siguiente");
let botonReiniciar = document.querySelector("#boton-reiniciar");

// ---------- Funciones ----------

// Devuelve un array nuevo con los mismos datos en orden al azar.
// Saca un elemento al azar de la copia y lo pasa al array nuevo, hasta vaciarla.
function mezclar(array) {
  let copia = array.slice();
  let mezclado = [];
  while (copia.length > 0) {
    let posicion = Math.floor(Math.random() * copia.length);
    mezclado.push(copia[posicion]);
    copia.splice(posicion, 1);
  }
  return mezclado;
}

// Muestra una pantalla y oculta las otras dos.
function mostrarPantalla(pantalla) {
  pantallaInicio.style.display = "none";
  pantallaPregunta.style.display = "none";
  pantallaResultado.style.display = "none";
  pantalla.style.display = "block";
}

function empezarPartida() {
  preguntasDePartida = mezclar(preguntas).slice(0, CANTIDAD_POR_PARTIDA);
  numeroPregunta = 0;
  puntaje = 0;
  mostrarPantalla(pantallaPregunta);
  mostrarPregunta();
}

// Escribe la pregunta actual y sus opciones como botones.
function mostrarPregunta() {
  let actual = preguntasDePartida[numeroPregunta];
  let opciones = mezclar(actual.opciones);

  textoProgreso.innerText = "Pregunta " + (numeroPregunta + 1) + " de " + preguntasDePartida.length + " · Puntaje: " + puntaje;
  textoPregunta.innerText = actual.pregunta;
  textoMensaje.innerText = "";
  botonSiguiente.style.display = "none";

  contenedorOpciones.innerHTML = "";
  for (let i = 0; i < opciones.length; i++) {
    contenedorOpciones.innerHTML += '<button type="button" class="btn trivia-opcion">' + opciones[i] + "</button>";
  }

  // A cada botón le agrego el evento click
  let botones = contenedorOpciones.querySelectorAll("button");
  for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function () {
      responder(this);
    });
  }
}

// Corrige la respuesta, suma el punto y muestra el dato.
function responder(botonElegido) {
  let actual = preguntasDePartida[numeroPregunta];
  let botones = contenedorOpciones.querySelectorAll("button");

  // Desactiva las opciones y pinta de verde la correcta
  for (let i = 0; i < botones.length; i++) {
    botones[i].disabled = true;
    if (botones[i].innerText === actual.correcta) {
      botones[i].style.backgroundColor = "#d8f3dc";
      botones[i].style.color = "#1b5e20";
    }
  }

  if (botonElegido.innerText === actual.correcta) {
    puntaje++;
    textoMensaje.innerText = "¡Correcto! " + actual.dato;
    textoMensaje.style.color = "#1b5e20";
  } else {
    botonElegido.style.backgroundColor = "#fde2e4";
    botonElegido.style.color = "#b02a35";
    textoMensaje.innerText = "Incorrecto. La respuesta era " + actual.correcta + ". " + actual.dato;
    textoMensaje.style.color = "#b02a35";
  }

  // En la última pregunta el botón lleva al resultado
  if (numeroPregunta === preguntasDePartida.length - 1) {
    botonSiguiente.innerText = "Ver resultado";
  } else {
    botonSiguiente.innerText = "Siguiente";
  }
  botonSiguiente.style.display = "inline-block";
}

function siguientePregunta() {
  numeroPregunta++;
  if (numeroPregunta < preguntasDePartida.length) {
    mostrarPregunta();
  } else {
    mostrarResultado();
  }
}

// Muestra el puntaje final con un mensaje según los aciertos.
function mostrarResultado() {
  let total = preguntasDePartida.length;
  let mensaje = "";

  if (puntaje === total) {
    mensaje = "¡Perfecto! Tenés ojo de artista cinéticx.";
  } else if (puntaje >= total / 2) {
    mensaje = "¡Muy bien! Conocés bastante del movimiento.";
  } else {
    mensaje = "Te engañó el ojo. Pasá por la página de Historia y volvé a intentarlo.";
  }

  textoResultado.innerText = "Acertaste " + puntaje + " de " + total + ". " + mensaje;
  mostrarPantalla(pantallaResultado);
}

// ---------- Eventos ----------
botonEmpezar.addEventListener("click", empezarPartida);
botonSiguiente.addEventListener("click", siguientePregunta);
botonReiniciar.addEventListener("click", empezarPartida);
