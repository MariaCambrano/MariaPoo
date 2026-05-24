import { Estudiante } from "./Estudiante.js";

const estudiante1 = new Estudiante("Maria", 85);

estudiante1.newCalificacion = 65;

console.log(
    "Calificación actual:",
    estudiante1.obtenerCal
);

estudiante1.mostrarInformacion();