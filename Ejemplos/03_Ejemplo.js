/* Cálcular el área y perímetro de un rectángulo utilizando las clases de JS ( Puedo declarar una clase
de la siguiente manera let Persona = Class { */

class Rectangulo {
    constructor(base, altura){
        this.base=base;
        this.altura=altura;
    }

    CalcularArea(){
        return this.base*this.altura;
    }
    CalcularPer(){
        return (2*this.base)+(2*this.altura);
    }

        }

let rectangulo1=new Rectangulo(10, 5);
console.log(`El área del rectángulo es: ${rectangulo1.CalcularArea()}`);
console.log(`El per+imetro del rectángulo es: ${rectangulo1.CalcularPer()}`);