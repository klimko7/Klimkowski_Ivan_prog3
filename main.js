import { Carta } from './carta.js';

let cartasActuales = [];

async function invocarCartas() {
  try {
    const respuesta = await fetch('https://deckofcardsapi.com/api/deck/new/draw/?count=6');
    const data = await respuesta.json();
    return data.cards;
  } catch (error) {
    console.error('error:', error);
    return;
  }
}

function revelarCartas(cartas) {
  const contenedorCartas = document.getElementById('cartas');
  
  contenedorCartas.innerHTML = '';
  
  cartas.forEach(carta => {
    const elementoCarta = carta.createHtmlElement();
    contenedorCartas.appendChild(elementoCarta);
  });
}

async function cargarNuevasCartas() {
  const cartasData = await invocarCartas();
  
  if (!cartasData || cartasData.length === 0) {
    alert('Error al cargar cartas');
    return;
  }
  
  cartasActuales = cartasData.map(cartaData => 
    new Carta(
      cartaData.code,
      cartaData.value,
      cartaData.suit,
      cartaData.image
    )
  );
  
  revelarCartas(cartasActuales);
}

async function paginaSiguiente() {
  await cargarNuevasCartas();
}

async function paginaAnterior() {
  await cargarNuevasCartas();
}

async function cargarPagina() {
  await cargarNuevasCartas();
}

function inicializarBotones() {
  const btnSiguiente = document.getElementById('siguiente');
  const btnAnterior = document.getElementById('anterior');
  
  if (btnSiguiente) {
    btnSiguiente.addEventListener('click', paginaSiguiente);
  } 
  
  
  if (btnAnterior) {
    btnAnterior.addEventListener('click', paginaAnterior);
  } 
}

function iniciar() {
  cargarPagina();
  inicializarBotones();
}

document.addEventListener('DOMContentLoaded', iniciar);