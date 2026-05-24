export class PersonalMedico {

    static Clinica = [];

    constructor(id, nombre, edad, dpto, sueldo) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.dpto = dpto;
        this.sueldo = sueldo;
    }

    static Registrar(Empleado) {
        this.Clinica.push(Empleado);
    }
}