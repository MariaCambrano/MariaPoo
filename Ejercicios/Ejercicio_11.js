const prompt = require("prompt-sync")({ sigint: true });
class ErrorSistema extends Error {

    constructor(message) {

        super(message);

        this.name = "ErrorSistema";

    }

}

class RegistroDeTrabajadores {
    static InfoTrabajadores = [];
    #nombre;
    #horasTrabajadas;
    #pagoPorHora;

    constructor (nombre, horasTrabajadas, pagoPorHora)
}