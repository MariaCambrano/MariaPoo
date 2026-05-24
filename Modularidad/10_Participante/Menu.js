import promptSync from "prompt-sync";
import { registrarParticipante } from "./Registro.js";
import { ParticipanteRegistro } from "./ParticipanteRegistro.js";

const prompt = promptSync({ sigint: true });
let opcion;
do{
    console.log("\n1. Agregar participante");
    console.log("2. Ver participantes");
    console.log("3. Ver promedios");
    console.log("4. Salir");

    opcion = parseInt(
        prompt("Seleccione una opción: ")
    );
    switch(opcion){
        case 1:
            registrarParticipante();
            break;
        case 2:
            console.log(
                ParticipanteRegistro.ArregloParticipantes
            );
            break;
        case 3:
            console.log(
                "Promedio edades:",
                ParticipanteRegistro.mostrarPromEdad()
            );
            console.log(
                "Promedio alturas:",
                ParticipanteRegistro.mostrarPromAltura()
            );
            break;
        case 4:
            console.log("Programa finalizado");
            break;
        default:
            console.log("Opción inválida");
            break;
    }
}while(opcion !== 4);