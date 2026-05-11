class ValidacionError extends Error {
    constructor(message){
        super(message);
        this.nombre=ValidacionError
        this.codigo =404;
    }
}


let biblioteca = [];
class materiales {
    constructor (titulo,autor,){

        if(!titulo){
            throw new Error("Nombre inválido");
        }

        if(autor.length<3){
            throw new Error("El nombre del autor debe tener al menos tres caracteres");
        }

        this.titulo = titulo ;
        this.autor = autor ;
        this.disponible = true ;
    }
    MostrarInfo (){
    console.log (`Titulo:${this.titulo} Autor:${this.autor}`) 
    }
    prestar (){
       return this.disponible
       ?(this.disponible = false, "Prestado") : "No esta disponible"
    }
    devolver (){
       return !this.disponible 
       ?(this.disponible=true ,"Devuelto") : "ya esta disponible"
    }
}
class libro extends materiales {
    constructor (titulo,autor,numerosPaginas){
        super (titulo,autor)
        this.numerosPaginas = numerosPaginas ; 
    }
    infoLibro (){
        console.log (`${this.MostrarInfo()}
        Numerodpaginas ${this.numerosPaginas}`)
    }
}
class revista extends materiales {
    constructor (titulo,autor,edicion){
        super (titulo,autor)
        this.edicion = edicion ;
    }
    infoRevista (){
        console.log (`${this.MostrarInfo()}
        Edicion:${this.edicion}`)
    }
}

try {
    console.log("Verificando libro disponible...")
    const libro = new materiales ("Heist", "Ar");
    console.log("libro y autor: ",libro);
    console.log ("Libro encontrado")
}catch(error){
    console.log ("Error: ", error.message)
}


/* let libro1 = new libro ("Heist","Ariana Godoy",480)
let revista1 = new revista ("Mecanica","varios",10)

biblioteca.push(libro1);
biblioteca.push(revista1);
biblioteca.map(libreria=>(libreria.MostrarInfo())) 

console.log(biblioteca); */