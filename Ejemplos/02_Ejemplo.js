class Persona {
    constructor(nombre, edad, curp){
        this.nombre=nombre;
        this.edad=edad;
        this.curp=curp;
    }
    saludar(){
        console.log(`Soy ${this.nombre} y tengo ${this.edad}`);

    }
}
let persona1=new Persona("Maria","18","CAOG070510MTCMRDA9");
persona1.saludar();

let persona2= new Persona("Luis", "18", "GAML070814HTCRNSA3");
persona2.saludar();

let persona3= new Persona("Isai", "18", "CAHI071109HTCDVSA1");
persona3.saludar();