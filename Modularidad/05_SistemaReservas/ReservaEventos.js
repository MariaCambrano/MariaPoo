import { SistemaReservas } from "./SistemaReservas.js";

export class ReservaEventos extends SistemaReservas {

    constructor(nombre, cantidadPersonas, fecha, hora, tipoEvento) {
        super(nombre, cantidadPersonas, fecha, hora);
        this.tipoEvento = tipoEvento;
    }

    obtenerDetallesRes() {
        return `Reservación para eventos | ${super.obtenerDetallesRes()} - Evento: ${this.tipoEvento}`;
    }
}