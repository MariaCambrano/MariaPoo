import { PersonalMedico } from "./PersonalMedico.js";

export class Doctor extends PersonalMedico {

    constructor(id, nombre, edad, dpto, sueldo, especialidad) {
        super(id, nombre, edad, dpto, sueldo);
        this.especialidad = especialidad;
    }

    diagnosticoPaciente() {
        console.log(`${this.nombre} está realizando un diagnóstico.`);
    }

    cirugias() {
        console.log(`${this.nombre} está realizando una cirugía.`);
    }

    altasPaciente() {
        console.log(`${this.nombre} dio de alta a un paciente.`);
    }
}