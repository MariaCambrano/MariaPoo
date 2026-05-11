import { materiales } from "./Materiales.js";

export class libro extends materiales {

constructor(titulo, autor, numerosPaginas){
    super(titulo, autor);
    this.numerosPaginas = numerosPaginas;
}

infoLibro(){
    console.log(`${this.MostrarInfo()}
Numero de paginas: ${this.numerosPaginas}`);
}

}