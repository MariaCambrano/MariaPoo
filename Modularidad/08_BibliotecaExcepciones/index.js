import { Materiales } from "./Materiales.js";
import { Libro } from "./Libro.js";
import { Revista } from "./Revista.js";

let biblioteca = [];

try {

    console.log("Verificando libro disponible...");

    const libro1 = new Materiales("Heist", "Ar");

    biblioteca.push(libro1);

    console.log("Libro y autor:", libro1);

    console.log("Libro encontrado");

} catch (error) {

    console.log("Error:", error.message);
}


const libro2 = new Libro(
    "JavaScript",
    "Maria",
    250
);

libro2.infoLibro();


const revista1 = new Revista(
    "Tech",
    "Daniel",
    "2026"
);

revista1.infoRevista();