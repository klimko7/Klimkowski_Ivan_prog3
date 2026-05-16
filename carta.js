export class Carta {
  
  constructor (code,value,suit,imagen) {
        this.code= code;
        this.value= value;
        this.suit = suit;
        this.imagen= imagen;
    }

    toJsonString() {
    return JSON.stringify({
        code: this.code,
        value: this.value,
        suit: this.suit,
        imagen: this.imagen,
    });
}
    static createFromJsonString(json) {
    const data = JSON.parse(json);
    return new Carta(data.code, data.value, data.suit, data.imagen);
  }

    createHtmlElement() {
  const div = document.createElement('div');
  div.className = 'carta';
  
  div.innerHTML = `
    <img src="${this.imagen}" alt="${this.code}">
    <div class="carta-contenido">
      <div class="carta-code">Codigo de la carta: ${this.code}</div>
      <div class="carta-value">Su Valor: ${this.value}</div>
      <div class="carta-suit">Su Palo: ${this.suit}</div>
      <button class="btn-guardar">Guardar</button>
    </div>
  `;

  const img = div.querySelector('img');
  img.addEventListener('click', (e) => {
    window.open(this.imagen, '_blank');
  });

  const boton = div.querySelector('.btn-guardar');
    boton.addEventListener('click', (e) => {
      Carta.guardarCarta(this);  
      alert(`Carta "CODIGO: ${this.code}", "VALOR: ${this.value}", "PALO: ${this.suit}"  guardada`);
    });
  
  return div;
}

static guardarCarta(carta) {
    let cartasGuardadas = localStorage.getItem('cartasGuardadas');
    
    if (cartasGuardadas) {
      cartasGuardadas = JSON.parse(cartasGuardadas);
    } else {
      cartasGuardadas = [];
    }
    
    const EstaPresente = cartasGuardadas.some(cartaGuardada => cartaGuardada.code === carta.code);
    
    if (!EstaPresente) {
      cartasGuardadas.push({
        code: carta.code,
        value: carta.value,
        suit: carta.suit,
        imagen: carta.imagen,
      });
      
      localStorage.setItem('cartasGuardadas', JSON.stringify(cartasGuardadas));
      return true;
    } else {
      return false;
    }
  }

}