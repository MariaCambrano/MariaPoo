import { libro } from "./Libro.js";
import { revista } from "./Revista.js";

let biblioteca = [];

let libro1 = new libro("Heist", "Ariana Godoy", 480);
let revista1 = new revista("Mecanica", "Varios", 10);

biblioteca.push(libro1);
biblioteca.push(revista1);

biblioteca.map(libreria => (
    libreria.MostrarInfo()
));

console.log(biblioteca);