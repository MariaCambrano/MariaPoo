class SistemaReservas{
    static Reservas = [];
    constructor (nombre, cantidadPersonas, fecha, hora){
        this.nombre=nombre;
        this.cantidadPersonas=cantidadPersonas;
        this.fecha=fecha;
        this.hora=hora;
    }
    static Reservar (Cliente){
      this.Reservas.push(Cliente);
    }

    obtenerDetallesRes (){
return `Cliente: ${this.nombre} - Cantidad de personas: ${this.cantidadPersonas} - Fecha: ${this.fecha} - Hora: ${this.hora}`;
    }
    }

class ReservaNormal extends SistemaReservas{
    constructor (nombre, cantidadPersonas, fecha, hora){
        super (nombre, cantidadPersonas, fecha, hora)
    }
    obtenerDetallesRes() {
        return `Reservación Normal | ${super.obtenerDetallesRes()}`;
    }
 }

class ReservaVip extends SistemaReservas{
    constructor (nombre, cantidadPersonas, fecha, hora, beneficio){
        super (nombre, cantidadPersonas, fecha, hora)
        this.beneficio = beneficio;
    }

    obtenerDetallesRes() {
        return `Reservación VIP | ${super.obtenerDetallesRes()} - Beneficio: ${this.beneficio}`;
    }
}


class ReservaEventos extends SistemaReservas{
    constructor(nombre, cantidadPersonas, fecha, hora, tipoEvento){
        super(nombre, cantidadPersonas, fecha, hora)
        this.tipoEvento=tipoEvento;
    }
    obtenerDetallesRes() {
        return `Reservación para eventos | ${super.obtenerDetallesRes()} - Evento: ${this.tipoEvento}`;
    }
}

let Cliente1 = new ReservaNormal ("Daniel Cambrano", 3, "15/04/26", "11:00am");
let Cliente2 = new ReservaVip ("Deysi Orosco", 5, "20/03/26", "4:00pm","Mesa Preferencial");
let Cliente3 = new ReservaVip ("Deysi Orosco", 5, "20/03/26", "4:00pm","Postre");
let Cliente4 = new ReservaEventos ("Sel Mendez", 6, "11/08/26", "10:00am", "Graduación");

SistemaReservas.Reservar(Cliente1);
SistemaReservas.Reservar(Cliente2);
SistemaReservas.Reservar(Cliente3);
SistemaReservas.Reservar(Cliente4);

console.log("\n--- Reservas del restaurante Sagitario ---");
SistemaReservas.Reservas.map((res) => {
    console.log(res.obtenerDetallesRes());
});