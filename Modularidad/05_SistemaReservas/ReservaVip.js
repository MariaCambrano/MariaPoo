import { SistemaReservas } from "./SistemaReservas.js";

export class ReservaVip extends SistemaReservas {

    constructor(nombre, cantidadPersonas, fecha, hora, beneficio) {
        super(nombre, cantidadPersonas, fecha, hora);
        this.beneficio = beneficio;
    }

    obtenerDetallesRes() {
        return `Reservación VIP | ${super.obtenerDetallesRes()} - Beneficio: ${this.beneficio}`;
    }
}