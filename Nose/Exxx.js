class Tiendita {
    static Producto = [];

    constructor(nombreP, id, precio){
        this.nombreP = nombreP;
        this.id = id;
        this.precio = precio;
    }

    static Registrar(productito){
        this.Producto.push(productito);
    }

    mostrarDatos(){
        console.log(`Producto: ${this.nombreP} | ID: ${this.id} | Precio: $${this.precio}`);
    }
}

class Electronicos extends Tiendita{
    constructor(nombreP, id, precio, garantiaEspecif){
        super(nombreP, id, precio);
        this.garantiaEspecif = garantiaEspecif;
    }

    CalcImp(){
        return this.precio * 0.16; // 16% impuesto
    }

    Descuento(){
        return this.precio * 0.20; // 20% descuento
    }

    CostoEnv(){
        return 150;
    }

    PrecioFinal(){
        let impuesto = this.CalcImp();
        let descuento = this.Descuento();
        let envio = this.CostoEnv();

        let total = this.precio + impuesto - descuento + envio;

        console.log(`Producto: ${this.nombreP}`);
        console.log(`Precio base: $${this.precio}`);
        console.log(`Impuesto: $${impuesto}`);
        console.log(`Descuento: $${descuento}`);
        console.log(`Envío: $${envio}`);
        console.log(`TOTAL: $${total}`);
    }
}

class Ropa extends Tiendita{
    constructor(nombreP, id, precio, costuraPer){
        super(nombreP, id, precio);
        this.costuraPer = costuraPer;
    }

    CalcImp(){
        return this.precio * 0.10; // 10% impuesto
    }

    Descuento(){
        return this.precio * 0.15; // 15% descuento
    }

    CostoEnv(){
        return 100;
    }

    PrecioFinal(){
        let impuesto = this.CalcImp();
        let descuento = this.Descuento();
        let envio = this.CostoEnv();

        let total = this.precio + impuesto - descuento + envio;

        console.log(`Producto: ${this.nombreP}`);
        console.log(`Precio base: $${this.precio}`);
        console.log(`Impuesto: $${impuesto}`);
        console.log(`Descuento: $${descuento}`);
        console.log(`Envío: $${envio}`);
        console.log(`TOTAL: $${total}`);
    }
}

let p1 = new Electronicos("Televisor", "25E200", 2900, "Garantía de 1 mes");
let p2 = new Ropa("Vestido", "25E250", 450, "Costura personalizada");

Tiendita.Registrar(p1);
Tiendita.Registrar(p2);

Tiendita.Producto.map(prod=>{
    prod.PrecioFinal();
});