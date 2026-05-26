class Estudiante {
    #nombre;
    constructor(nombre){
        this.#nombre=nombre;
    }

    get nombre(){
     {return this.#nombre};
    }

    set nombre (newNom){
        this.#nombre=newNom;
    }

    mostrar(){
    console.log(`Nombre del estudiante: ${this.#nombre}`);
    }
}

let estudiante1=new Estudiante("Maria");
estudiante1.nombre = "Dey";
estudiante1.mostrar();