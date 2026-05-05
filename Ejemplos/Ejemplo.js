let biblioteca = [];

class ValidacionError extends Error {
    constructor(message){
        super(message);
        this.name = "ValidacionError";
    }
}

class ErrorLibroNoDisponible extends Error {
    constructor(message){
        super(message);
        this.name = "ErrorLibroNoDisponible";
    }
}

class materiales {
    constructor (titulo,autor){

        if(!titulo){
            throw new ValidacionError("El título no debe estar vacío");
        }

        if(!autor || autor.length < 3){
            throw new ValidacionError("El nombre del autor debe tener al menos tres caracteres");
        }

        this.titulo = titulo ;
        this.autor = autor ;
        this.disponible = true ;
    } 

    MostrarInfo (){
        return `Titulo: ${this.titulo} Autor: ${this.autor}`;
    }

    prestar (){
        if(!this.disponible){
            throw new ErrorLibroNoDisponible("El libro no está disponible");
        }
        this.disponible = false;
        return "Prestado";
    }

    devolver (){
        return !this.disponible 
        ? (this.disponible = true, "Devuelto") 
        : "Ya esta disponible";
    }
}

class libro extends materiales {
    constructor (titulo,autor,numerosPaginas){
        super (titulo,autor)
        this.numerosPaginas = numerosPaginas ; 
    }

    infoLibro (){
        console.log(`${this.MostrarInfo()}
Numero de paginas: ${this.numerosPaginas}`);
    }
}

try {
    let libro1 = new libro ("Heist","Ariana Godoy",480)

    console.log(libro1.prestar()); 
    console.log(libro1.prestar()); 

} catch(error){

    if(error instanceof ErrorLibroNoDisponible){
        console.log("Error de disponibilidad:", error.message);
    }
    else if(error instanceof ValidacionError){
        console.log("Error de validación:", error.message);
    }
    else{
        console.log("Error:", error.message);
    }
}

try {
    let libro2 = new libro ("Heist","Ariana Godoy",200);
} catch(error){
    console.log("Error:", error.message);
}