import { materiales } from "./Materiales.js";

export class revista extends materiales {

constructor(titulo, autor, edicion){
    super(titulo, autor);
    this.edicion = edicion;
}

infoRevista(){
    console.log(`${this.MostrarInfo()}
Edicion: ${this.edicion}`);
}

}