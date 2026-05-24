import { PersonalMedico } from "./PersonalMedico.js";
import { Doctor } from "./Doctor.js";
import { Enfermero } from "./Enfermero.js";

let Doctor1 = new Doctor(
    "25E200",
    "Dra. Maria",
    45,
    "Cardiología",
    35000,
    "Cirugía Cardiovascular"
);

let Doctor2 = new Doctor(
    "25E201",
    "Dra. Deysi",
    49,
    "Neurología",
    30000,
    "Cirugía Neurológica"
);

let Enfermero1 = new Enfermero(
    "25E250",
    "Enf. Daniel",
    48,
    "Urgencias",
    20000,
    "Matutino"
);

let Enfermero2 = new Enfermero(
    "25E251",
    "Enf. Ángel",
    53,
    "Cuidados Intensivos",
    15000,
    "Matutino"
);

PersonalMedico.Registrar(Doctor1);
PersonalMedico.Registrar(Doctor2);
PersonalMedico.Registrar(Enfermero1);
PersonalMedico.Registrar(Enfermero2);

console.log("\n----- Personal Registrado -----");

let listarPersonal = PersonalMedico.Clinica.map((Empleado) => {

    let empleadito;

    if (Empleado.especialidad) {
        empleadito = `Especialidad: ${Empleado.especialidad}`;
    } else {
        empleadito = `Turno: ${Empleado.turno}`;
    }

    return `Id: ${Empleado.id} -- Nombre: ${Empleado.nombre} -- Edad: ${Empleado.edad} -- Depto: ${Empleado.dpto} -- ${empleadito}`;
});

console.log(listarPersonal.join("\n"));

console.log("\n----- Acciones del Personal -----");

let acciones = PersonalMedico.Clinica.map((Empleado) => {

    if (Empleado instanceof Doctor) {

        Empleado.diagnosticoPaciente();
        Empleado.cirugias();
        Empleado.altasPaciente();

    } else {

        Empleado.cuidarPaciente();
        Empleado.curacionesPacientes();
        Empleado.asistenteDeMedico();
    }
});