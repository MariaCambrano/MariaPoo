export class Materiales {

    constructor(titulo, autor) {

        if (!titulo) {
            throw new Error("Nombre inválido");
        }

        if (autor.length < 3) {
            throw new Error(
                "El nombre del autor debe tener al menos tres caracteres"
            );
        }

        this.titulo = titulo;
        this.autor = autor;
        this.disponible = true;
    }

    MostrarInfo() {

        console.log(
            `Titulo: ${this.titulo} Autor: ${this.autor}`
        );
    }

    prestar() {

        return this.disponible
            ? (
                this.disponible = false,
                "Prestado"
            )
            : "No esta disponible";
    }

    devolver() {

        return !this.disponible
            ? (
                this.disponible = true,
                "Devuelto"
            )
            : "Ya esta disponible";
    }
}