import { Materiales } from "./Materiales.js";

export class Libro extends Materiales {

    constructor(titulo, autor, numerosPaginas) {
        super(titulo, autor);

        this.numerosPaginas = numerosPaginas;
    }

    infoLibro() {

        this.MostrarInfo();

        console.log(
            `Número de páginas: ${this.numerosPaginas}`
        );
    }
}