/*Elaborar un programa utilizando clases en JS que permita ingresar información de un estudiante
y actualizar su promedio, si el promedio es mayor o igual a 70 que muestre el mensaje aprobado.*/

let Estudiante = class {
constructor(nombre,matricula,promedio){
    this.nombre=nombre;
    this.matricula=matricula;
    this.promedio=promedio;
    }
mostrarinfo(){
    console.log(`Información del estudiante\nNombre: ${this.nombre}\nMatrícula: ${this.matricula}\nPromedio: ${this.promedio}`);
}

Calificacionn(actp){
return this.Calificacionn=actp;
}

AprobadoRep(){
  if (this.promedio>=70){
            console.log ("Aprobado")
        }
        else {
            console.log("Reprobado")
        }
}

}

let estudiante1=new Estudiante("Maria","25E20046",69);
estudiante1.mostrarinfo();
estudiante1.Calificacionn();
estudiante1.AprobadoRep();




