export class SistemaReservas {
    static Reservas = [];

    constructor(nombre, cantidadPersonas, fecha, hora) {
        this.nombre = nombre;
        this.cantidadPersonas = cantidadPersonas;
        this.fecha = fecha;
        this.hora = hora;
    }

    static Reservar(Cliente) {
        this.Reservas.push(Cliente);
    }

    obtenerDetallesRes() {
        return `Cliente: ${this.nombre} - Cantidad de personas: ${this.cantidadPersonas} - Fecha: ${this.fecha} - Hora: ${this.hora}`;
    }
}