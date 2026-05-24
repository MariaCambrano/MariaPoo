export class Usuario {

    #nomuser;
    #password;

    constructor(nomuser, password) {
        this.#nomuser = nomuser;
        this.#password = password;
    }

    #validarPassword(contrasenia) {
        return contrasenia.length >= 4;
    }

    #validarUser(user) {
        return user.length >= 4;
    }

    login(pass, us) {

        if (this.#validarPassword(pass) && this.#validarUser(us)) {

            console.log(`Bienvenido ${this.#nomuser}`);

        } else {

            console.log(
                "No cumple con el long de usuario y password!"
            );
        }
    }

    datosUser() {
        console.log(
            `El nombre del usuario es ${this.#nomuser}`
        );
    }
}