import { Carta } from './carta.js';

let cartasGuardadas = [];

function cargarCartasGuardadas() {
  const cartasStorage = localStorage.getItem('cartasGuardadas');
  
  if (cartasStorage) {
    const cartasData = JSON.parse(cartasStorage);
    cartasGuardadas = cartasData.map(cartaData => 
      new Carta(
        cartaData.code,    
        cartaData.value,   
        cartaData.suit,    
        cartaData.imagen   
      )
    );
    return cartasGuardadas;
  }
  
  cartasGuardadas = [];
  return [];
}

function mostrarCartas(cartas) {
  const contenedorCartas = document.getElementById('cartas');
  
  contenedorCartas.innerHTML = '';
  
  if (cartas.length === 0) {
    contenedorCartas.innerHTML = '<p>No se guardaron cartas</p>';
    return;
  }
  
  cartas.forEach(carta => {
    const elementoCarta = carta.createHtmlElement();
    
    const botonprevio = elementoCarta.querySelector('.btn-guardar');
    if (botonprevio) {
      const nuevoBoton = document.createElement('button');
      nuevoBoton.textContent = 'Eliminar Carta';
      nuevoBoton.className = 'btn-eliminar';
      
      nuevoBoton.addEventListener('click', (e) => {
        eliminarCarta(carta.code);
      });
      
      botonprevio.replaceWith(nuevoBoton);
    }
    
    contenedorCartas.appendChild(elementoCarta);
  });
}

function eliminarCarta(code) {
  let cartasStorage = localStorage.getItem('cartasGuardadas');
  
  if (cartasStorage) {
    let cartasData = JSON.parse(cartasStorage);
    const cartasFiltradas = cartasData.filter(carta => carta.code !== code);
    localStorage.setItem('cartasGuardadas', JSON.stringify(cartasFiltradas));
    
    cargarCartasGuardadas();
    mostrarCartas(cartasGuardadas);
    
    alert(`Carta "${code}" eliminada`);
  }
}

function ordenarPorCodigo() {
  const cartasOrdenadas = [...cartasGuardadas].sort((a, b) => {
    return a.code.localeCompare(b.code);
  });
  mostrarCartas(cartasOrdenadas);
}

function ordenarPorPalo() {
  const cartasOrdenadas = [...cartasGuardadas].sort((a, b) => {
    return a.suit.localeCompare(b.suit);
  });
  mostrarCartas(cartasOrdenadas);
}

function inicializar() {
  cargarCartasGuardadas();
  mostrarCartas(cartasGuardadas);
  
  const btnCODEAsc = document.getElementById('ordenarCodigoAsc');
  const btnPALOAsc = document.getElementById('ordenarPaloAsc');
  
  if (btnCODEAsc) {
    btnCODEAsc.addEventListener('click', () => {
      ordenarPorCodigo();
    });
  }
  
  
  if (btnPALOAsc) {
    btnPALOAsc.addEventListener('click', () => {
      ordenarPorPalo();
    });
  }
}

document.addEventListener('DOMContentLoaded', inicializar);