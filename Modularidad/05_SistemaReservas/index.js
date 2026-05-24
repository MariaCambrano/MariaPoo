import { SistemaReservas } from "./SistemaReservas.js";
import { ReservaNormal } from "./ReservaNormal.js";
import { ReservaVip } from "./ReservaVip.js";
import { ReservaEventos } from "./ReservaEventos.js";

let Cliente1 = new ReservaNormal(
    "Daniel Cambrano",
    3,
    "15/04/26",
    "11:00am"
);

let Cliente2 = new ReservaVip(
    "Deysi Orosco",
    5,
    "20/03/26",
    "4:00pm",
    "Mesa Preferencial"
);

let Cliente3 = new ReservaVip(
    "Deysi Orosco",
    5,
    "20/03/26",
    "4:00pm",
    "Postre"
);

let Cliente4 = new ReservaEventos(
    "Sel Mendez",
    6,
    "11/08/26",
    "10:00am",
    "Graduación"
);

SistemaReservas.Reservar(Cliente1);
SistemaReservas.Reservar(Cliente2);
SistemaReservas.Reservar(Cliente3);
SistemaReservas.Reservar(Cliente4);

console.log("\n--- Reservas del restaurante Sagitario ---");

SistemaReservas.Reservas.map((res) => {
    console.log(res.obtenerDetallesRes());
});