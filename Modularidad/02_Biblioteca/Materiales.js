export class materiales {

constructor(titulo, autor){
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = true;
}

MostrarInfo(){
    console.log(`Titulo: ${this.titulo} Autor: ${this.autor}`);
}

prestar(){
    return this.disponible
    ? (this.disponible = false, "Prestado")
    : "No esta disponible";
}

devolver(){
    return !this.disponible
    ? (this.disponible = true, "Devuelto")
    : "Ya esta disponible";
}

}