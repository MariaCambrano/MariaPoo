class SistemaReservas {
    // Arreglo estático para almacenar las reservas [cite: 19]
    static Reservas = [];

    constructor(nombre, cantidadPersonas, fecha, hora) {
        this.nombre = nombre; // [cite: 5]
        this.cantidadPersonas = cantidadPersonas; // [cite: 6]
        this.fecha = fecha; // [cite: 7]
        this.hora = hora; // [cite: 8]
    }

    // Método estático para registrar clientes [cite: 18]
    static Reservar(cliente) {
        this.Reservas.push(cliente);
    }

    // Método para obtener los detalles con el separador "--"
    obtenerDetallesRes() {
        return `Cliente: ${this.nombre} -- Personas: ${this.cantidadPersonas} -- Fecha: ${this.fecha} -- Hora: ${this.hora}`;
    }
}

// 1. Subclase: Reserva Normal [cite: 10]
class ReservaNormal extends SistemaReservas {
    constructor(nombre, cantidadPersonas, fecha, hora) {
        super(nombre, cantidadPersonas, fecha, hora);
    }

    obtenerDetallesRes() {
        return `[NORMAL] ${super.obtenerDetallesRes()}`;
    }
}

// 2. Subclase: Reserva VIP [cite: 12]
class ReservaVip extends SistemaReservas {
    constructor(nombre, cantidadPersonas, fecha, hora, beneficio) {
        super(nombre, cantidadPersonas, fecha, hora);
        this.beneficio = beneficio; // [cite: 13]
    }

    obtenerDetallesRes() {
        return `[VIP] ${super.obtenerDetallesRes()} -- Beneficio: ${this.beneficio}`;
    }
}

// 3. Subclase: Reserva para Eventos (Solución al caso adicional) 
class ReservaEventos extends SistemaReservas {
    constructor(nombre, cantidadPersonas, fecha, hora, tipoEvento) {
        super(nombre, cantidadPersonas, fecha, hora);
        this.tipoEvento = tipoEvento;
    }

    obtenerDetallesRes() {
        return `[EVENTO] ${super.obtenerDetallesRes()} -- Evento: ${this.tipoEvento}`;
    }
}

// --- INSTANCIAS DE PRUEBA ---
const c1 = new ReservaVip("Deysi Orosco", 5, "20/03/26", "4:00pm", "Mesa preferencial");
const c2 = new ReservaNormal("Daniel Cambrano", 3, "15/04/26", "11:00am");
const c3 = new ReservaEventos("Sel Mendez", 6, "11/08/26", "10:00am", "Graduación");

// Registro en el arreglo estático
SistemaReservas.Reservar(c1);
SistemaReservas.Reservar(c2);
SistemaReservas.Reservar(c3);

// 3. Recorrido del arreglo con .map() para mostrar las reservas 
console.log("\n--- RESERVAS SAGITARIO (Balancán, Tabasco) ---");
SistemaReservas.Reservas.map((res) => {
    console.log(res.obtenerDetallesRes());
});