class PersonalMedico{
    static Clinica = [];
    constructor(id, nombre, edad, dpto, sueldo){
        this.id=id;
        this.nombre=nombre;
        this.edad=edad;
        this.dpto=dpto;
        this.sueldo=sueldo;
    }

    static Registrar(Empleado){
        this.Clinica.push(Empleado);
        }

}

class Doctor extends PersonalMedico{
    constructor(id, nombre, edad, dpto, sueldo, especialidad){
        super(id, nombre, edad, dpto, sueldo);
        this.especialidad=especialidad;
    }

     diagnosticoPaciente(){
        console.log(`${this.nombre} está realizando un diagnóstico.`);
    }

    cirugias(){
        console.log(`${this.nombre} está realizando una cirugía.`);
    }

    altasPaciente(){
        console.log(`${this.nombre} dio de alta a un paciente.`);
    }
}

class Enfermero extends PersonalMedico{
    constructor(id, nombre, edad, dpto, sueldo, turno){
        super(id, nombre, edad, dpto, sueldo)
        this.turno=turno;
    }
    cuidarPaciente(){
        console.log(`${this.nombre} está cuidando a un paciente.`);
    }

    curacionesPacientes(){
        console.log(`${this.nombre} está realizando curaciones.`);
    }

    asistenteDeMedico(){
        console.log(`${this.nombre} está asistiendo al médico.`);
    }
}

let Doctor1 = new Doctor ("25E200", "Dra. Maria", 45, "Cardiología", 35000, "Cirugía Cardiovascular");
let Doctor2 = new Doctor ("25E201", "Dra. Deysi", 49, "Neurología", 30000, "Cirugía Neurológica");

let Enfermero1 = new Enfermero ("25E250","Enf. Daniel", 48, "Urgencias", 20000, "Matutino");
let Enfermero2 = new Enfermero ("25E251","Enf. Ángel", 53, "Cuidados Intensivos", 15000, "Matutino");

PersonalMedico.Registrar(Doctor1);
PersonalMedico.Registrar(Doctor2);
PersonalMedico.Registrar(Enfermero1);
PersonalMedico.Registrar(Enfermero2);

console.log(" \n ----- Personal Registrado -----");

let listarPersonal = PersonalMedico.Clinica.map((Empleado) => {

    let empleadito;

    if (Empleado.especialidad){
        empleadito = `Especialidad: ${Empleado.especialidad}`;
    } else {
        empleadito = `Turno: ${Empleado.turno}`;
    }

    return `Id: ${Empleado.id} -- Nombre: ${Empleado.nombre} -- Edad: ${Empleado.edad} -- Depto: ${Empleado.dpto} -- ${empleadito}`;
});

console.log(listarPersonal.join("\n"));

console.log("\n----- Acciones del Personal -----");

let acciones = PersonalMedico.Clinica.map((Empleado) => {

    if (Empleado instanceof Doctor){
        return [
            Empleado.diagnosticoPaciente(),
            Empleado.cirugias(),
            Empleado.altasPaciente()
        ].join("\n");
    } else {
        return [
            Empleado.cuidarPaciente(),
            Empleado.curacionesPacientes(),
            Empleado.asistenteDeMedico()
        ].join("\n");
    }
});

console.log(acciones.join("\n\n"));