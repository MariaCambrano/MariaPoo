class Tiendita {
    static Producto = [];
    constructor (nombreP, id, precio){
        this. nombreP=nombreP;
        this.id=id;
        this.precio=precio;
    }

    static MostrarDatos (productito){
        Tiendita.Producto.push(productito)
    }
}

class Electronicos extends Tiendita{
    constructor (nombreP, id, precio, garantiaEspecif){
        super (nombreP, id, precio)
        this.garantiaEspecif=garantiaEspecif;
    }
    CalcImp(){
        console.log(`El impuesto que se le cobrará depende del precio de su producto.`)
    }
    Descuento(){
        console.log(`El descuento de su producto es de 20%`)
    }
    ConstoEnv(){
        console.log("El costo de envío es de $150 ")
    }
}

class Ropa extends Tiendita{
    constructor (nombreP, id, precio, costuraPer){
        super(nombreP, id, precio)
        this. costuraPer=costuraPer;
     }0
    CalcImp(){
        console.log(`El impuesto que se le cobrará depende del precio de su producto.`)
    }
    Descuento(){
        console.log(`El descuento de su producto es de 20%`)
    }
    ConstoEnv(){
        console.log("El costo de envío es de $100 ")
    }
}

let p1 = new Electronicos ("Televisor", "25E200", "$2900", "garantía de 1 mes");
let p2 = new Ropa ("Vestido", "25E250", "$450", "Costura personalizada");

Tiendita.MostrarDatos(p1);
Tiendita.MostrarDatos(p2);

Tiendita.Producto.map(prod=>{
    prod.mostrarDatoss()
})