class Personas{
    static clientes = [];
    constructor(nombre, edad){
        this.nombre=nombre;
        this.edad=edad;

        let datos = {
            nombre:this.nombre,
            edad:this.edad,
        }
        Personas.clientes.push(datos)
    }
    
    static obtenerDatos(){
       return Personas.clientes.map(clientecitos=>{
        console.log(`El cliente se llama ${clientecitos.nombre} y tiene ${clientecitos.edad} años`)
    })
    }

static buscarCliente(nombreCliente){
    return this.clientes.find(clin=>clin.
        nombre===nombreCliente)
}

}

let cliente1 = new Personas ("Maria", 18);
let cliente2 = new Personas ("Kevyn", 18);
let cliente3 = new Personas ("Ángel", 19);
let cliente4 = new Personas ("Luis", 18);

console.log(Personas.obtenerDatos());
console.log(Personas.buscarCliente(Luis));
