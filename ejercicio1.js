function Libro(titulo, autor){
    this.titulo = titulo ;
    this.autor = autor ;
    this.nombreCompleto = function(){
        return this.titulo + ' ' + this.autor
    }
    this.prestar = function() { 
    if (!this.prestado) { 
    this.prestado = true; return `"${this.titulo}" ha sido prestado.`; 
    } else { 
        return `Error: "${this.titulo}" ya está prestado.`; 
    } 
    }
}
const libro1 = new Libro ('100 años de soledad', 'Gabriel Garcia Marquez')
const libro2 = new Libro ('Harry Potter', 'J.R.R. Tolkien')
const libro3 = new Libro ('El codigo da Vinci', 'Dan Brown')

console.log(libro1.nombreCompleto());
console.log(libro1.prestar());
console.log(libro1.prestar());

console.log(libro2.nombreCompleto());
console.log(libro3.prestar());
console.log(libro1.prestar());