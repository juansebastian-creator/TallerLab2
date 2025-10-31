const prompt = require ('prompt-sync')();
const ListaCompras = [];
function Compras(){
    this.agregar = function(){
      let contador = 0
      while (contador < 3) {
        ListaCompras.push (prompt('Digite el objeto para la lista de compras: ')) 
        contador ++;
        }
        return ListaCompras;
    }
}

this.mostrar  = function() {
    for (let i = 0; i < ListaCompras.length; i++) {
  console.log((i + 1) + '. ' + ListaCompras[i]);
}
};

const misCompras = new Compras();
misCompras.agregar();
misCompras.mostrar();