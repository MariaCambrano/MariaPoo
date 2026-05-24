export class ErrorSistema extends Error {

    constructor(message) {

        super(message);

        this.name = "ErrorSistema";

    }

}