import { PersonalMedico } from "./PersonalMedico.js";

export class Enfermero extends PersonalMedico {

    constructor(id, nombre, edad, dpto, sueldo, turno) {
        super(id, nombre, edad, dpto, sueldo);
        this.turno = turno;
    }

    cuidarPaciente() {
        console.log(`${this.nombre} está cuidando a un paciente.`);
    }

    curacionesPacientes() {
        console.log(`${this.nombre} está realizando curaciones.`);
    }

    asistenteDeMedico() {
        console.log(`${this.nombre} está asistiendo al médico.`);
    }
}