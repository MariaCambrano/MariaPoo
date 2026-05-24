import { ErrorSistema } from "./ErrorSistema.js";

export class ParticipanteRegistro {

    static ArregloParticipantes = [];

    #nombre;
    #edad;
    #altura;
    #sexo;

    constructor(nombre, edad, altura, sexo){

        if (!nombre || nombre.length < 3) {

            throw new ErrorSistema(
                "El nombre debe tener al menos 3 caracteres"
            );

        }

        if (!edad || isNaN(edad) || edad <= 0) {

            throw new ErrorSistema(
                "La edad debe ser un número positivo"
            );

        }

        if (!altura || isNaN(altura) || altura <= 0 || altura > 2.10){

            throw new ErrorSistema(
                "La altura debe ser válida"
            );

        }

        if (
            !sexo ||
            (sexo.toUpperCase() !== "M" &&
             sexo.toUpperCase() !== "F")
        ){

            throw new ErrorSistema(
                "El sexo debe ser M o F"
            );

        }

        this.#nombre = nombre;
        this.#edad = edad;
        this.#altura = altura;
        this.#sexo = sexo.toUpperCase();

        let Datos_Participante = {

            nombre: this.#nombre,
            edad: this.#edad,
            altura: this.#altura,
            sexo: this.#sexo

        };

        ParticipanteRegistro.ArregloParticipantes.push(
            Datos_Participante
        );

    }

    get edadgetter(){

        return this.#edad;

    }

    get alturagetter(){

        return this.#altura;

    }

    set edadsetter(nuevaEdad){

        if(
            !nuevaEdad ||
            isNaN(nuevaEdad) ||
            nuevaEdad <= 0
        ){

            throw new ErrorSistema(
                "Edad inválida"
            );

        }

        this.#edad = nuevaEdad;

    }

    set alturasetter(nuevaAltura){

        if(
            !nuevaAltura ||
            isNaN(nuevaAltura) ||
            nuevaAltura <= 0 ||
            nuevaAltura > 2.10
        ){

            throw new ErrorSistema(
                "Altura inválida"
            );

        }

        this.#altura = nuevaAltura;

    }

    static #calPromEdad(){

        let sumaEdad = 0;

        for(
            let i = 0;
            i < ParticipanteRegistro.ArregloParticipantes.length;
            i++
        ){

            sumaEdad +=
            ParticipanteRegistro
            .ArregloParticipantes[i]
            .edad;

        }

        return (
            sumaEdad /
            ParticipanteRegistro.ArregloParticipantes.length
        );

    }

    static mostrarPromEdad(){

        return ParticipanteRegistro.#calPromEdad();

    }

    static #calPromAltura(){

        let sumaAltura = 0;

        for(
            let i = 0;
            i < ParticipanteRegistro.ArregloParticipantes.length;
            i++
        ){

            sumaAltura +=
            ParticipanteRegistro
            .ArregloParticipantes[i]
            .altura;

        }

        return (
            sumaAltura /
            ParticipanteRegistro.ArregloParticipantes.length
        );

    }

    static mostrarPromAltura(){

        return ParticipanteRegistro.#calPromAltura();

    }

}