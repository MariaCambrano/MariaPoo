export class Estudiante {

    #nombre;
    #calificacion;

    constructor(nombre, calificacion) {
        this.#nombre = nombre;
        this.#calificacion = calificacion;
    }

    // Método privado
    #validarCalificacion(valor) {

        if (valor >= 70 && valor <= 100) {

            this.#calificacion = valor;

        } else {

            console.log(
                "Reprobado con: ",
                this.#calificacion = valor
            );
        }
    }

    // Getter
    get obtenerCal() {
        return this.#calificacion;
    }

    // Setter
    set newCalificacion(cal) {
        this.#validarCalificacion(cal);
    }

    mostrarInformacion() {

        console.log(
            `El estudiante es ${this.#nombre} y su calificación es ${this.#calificacion}`
        );
    }
}