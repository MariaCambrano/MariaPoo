import promptSync from "prompt-sync";

import { ParticipanteRegistro } from "./ParticipanteRegistro.js";

const prompt = promptSync({ sigint: true });

export function registrarParticipante(){

    try {

        let nombre = prompt(
            "Ingrese el nombre del participante: "
        );

        let edad = parseInt(
            prompt("Ingrese la edad del participante: ")
        );

        let altura = parseFloat(
            prompt(
                "Ingrese la altura del participante (en metros): "
            )
        );

        let sexo = prompt(
            "Ingrese el sexo del participante (M/F): "
        );

        new ParticipanteRegistro(
            nombre,
            edad,
            altura,
            sexo
        );

        console.log(
            "\nParticipante registrado exitosamente.\n"
        );

    } catch (error) {

        console.log(`\nError: ${error.message}\n`);

    }

}