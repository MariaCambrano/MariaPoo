export class Estudiante {

constructor(nombre, matricula, promedio){
    this.nombre = nombre;
    this.matricula = matricula;
    this.promedio = promedio;
}

mostrarinfo(){
    console.log(`Información del estudiante
Nombre: ${this.nombre}
Matrícula: ${this.matricula}
Promedio: ${this.promedio}`);
}

Calificacionn(actp){
    return this.Calificacionn = actp;
}

AprobadoRep(){
    if(this.promedio >= 70){
        console.log("Aprobado");
    }
    else{
        console.log("Reprobado");
    }
}

}