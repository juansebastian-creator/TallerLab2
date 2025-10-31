function Reproductor (){
    let estado = 'Detenido';
    this.play = function (){
        if (estado != 'Reproduciendo') {
            estado = 'Reproduciendo'
            console.log ('Reproduciendo musica.')
        } else if (estado === 'Reproduciendo'){
            console.log ('Ya esta reproduciendo musica.')
        }
    }
    this.pausar = function(){
        if (estado != 'Pausado'){
            estado = 'Pausado'
            console.log ('Musica pausada.')
        } else if (estado === 'Pausado'){
            console.log ('No esta reproduciendo musica.')
        }
    }
    this.detener = function(){
        if (estado != 'Detenida'){
            estado = 'Detenida'
            console.log ('Musica detenida.')
        }
    }
}

const musica = new Reproductor();
musica.play();
musica.pausar();
musica.detener();