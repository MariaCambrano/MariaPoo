import { SistemaReservas } from "./SistemaReservas.js";

export class ReservaNormal extends SistemaReservas {

    constructor(nombre, cantidadPersonas, fecha, hora) {
        super(nombre, cantidadPersonas, fecha, hora);
    }

    obtenerDetallesRes() {
        return `Reservación Normal | ${super.obtenerDetallesRes()}`;
    }
}