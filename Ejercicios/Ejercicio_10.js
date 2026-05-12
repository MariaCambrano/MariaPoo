const prompt = require("prompt-sync")();

class Erroor extends Error {
  constructor(message) {
    super(message);
    this.name = "Error";
    this.codigo = 404;
  }
}

export class ParticipanteRegistro{
    static ArregloParticipantes = [];
    #nombre;
    #edad;
    #altura;
    #sexo;

    constructor(nombre, edad, altura, sexo){

        if(!nombre || nombre.length<3){
            throw new Error("El nombre es obligatorio y debe tener al menos 3 caracteres");
        } 
        if(!edad || isNaN(edad) || edad<0){
            throw new Error("La edad es obligatoria y debe ser un número positivo");
        } 
        if(!altura || isNaN(altura) || altura<=0){
            throw new Error("La altura es obligatoria y debe ser un número positivo");
        }
        if (!sexo || sexo.length>1){
            throw new Error("El sexo es obligatorio y debe ser M o F");
        }
        
        this.#nombre=nombre;
        this.#edad=edad;
        this.#altura=altura;
        this.#sexo=sexo;

    let Datos_Participante = {
    nombre: this.#nombre,
    edad: this.#edad,
    altura: this.#altura,
    sexo: this.#sexo    
}

 ParticipanteRegistro.ArregloParticipantes.push(Datos_Particpiante);

    }

}

 try {
     let nombre=prompt("Ingrese un nombre: ");
     let edad=parseInt(prompt("Ingrese una edad: "));
     let altura=parseInt(prompt("Ingrese una altura: "));
     let sexo=prompt("Ingrese sexo F/M: ");

     let participante = new ParticipanteRegistro(
        nombre,
        edad,
        altura,
        sexo);
        
    console.log("Participante registrado correctamente");

    console.log(ParticipanteRegistro.ArregloParticipantes);


 } catch (error) {
    console.log(`Error: ${error.message}`);
 }