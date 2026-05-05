class Estudiante{
    #nombre; 
    #calificacion;

    constructor(nombre,calificacion){
        this.#nombre=nombre;
        this.#calificacion=calificacion;
    }

    //metodo privado
    #validarCalificacion(valor){
        if(valor>=70 && valor<=100){
            this.#calificacion=valor;
        }else{
            console.log("Reprobado con: ",this.#calificacion=valor);
        }
    }

    //Getter
    get obtenerCal(){
        return this.#calificacion;
    }

    //Setter - Sobreescribiendo el valor de calificacion
    set newCalificacion(cal){
        return this.#validarCalificacion(cal);
    }

mostrarInformacion(){
    console.log(`El estudiante es ${this.#nombre} y su calificación es ${this.#calificacion}`);
    
    }

}

const estudiante1=new Estudiante ("Maria", 85);
estudiante1.newCalificacion=65;
estudiante1.obtenerCal;
estudiante1.mostrarInformacion();
