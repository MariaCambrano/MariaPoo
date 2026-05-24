import { Materiales } from "./Materiales.js";

export class Revista extends Materiales {

    constructor(titulo, autor, edicion) {
        super(titulo, autor);

        this.edicion = edicion;
    }

    infoRevista() {

        this.MostrarInfo();

        console.log(
            `Edición: ${this.edicion}`
        );
    }
}