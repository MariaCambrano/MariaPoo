import { registrarParticipante } from "./Registro.js";

import { ParticipanteRegistro } from "./ParticipanteRegistro.js";

let v = 0;

while(v < 3){

    registrarParticipante();

    v++;

}

console.log("\nParticipantes registrados:\n");

ParticipanteRegistro.ArregloParticipantes.map(
    (participante, index) => {

    console.log(
        `Participante ${index + 1}`
    );

    console.log(
        `Nombre: ${participante.nombre}`
    );

    console.log(
        `Edad: ${participante.edad}`
    );

    console.log(
        `Altura: ${participante.altura}`
    );

    console.log(
        `Sexo: ${participante.sexo}`
    );

    console.log("-------------------");

});

console.log(
    "\nPromedio de edades:",
    ParticipanteRegistro.mostrarPromEdad()
);

console.log(
    "Promedio de alturas:",
    ParticipanteRegistro.mostrarPromAltura()
);