/* import { Empleado } from "./Empleado.js";
import { ErrorEmpleado } from "./Error.js";

try {
    const empleado1 = new empleadoPorHoras ("Ángel", "CAOG070510MTCMRD", 8000, 150, 20, 100);
    empleado1.mostrarInfo();
} catch (error) {
   if(error instanceof ErrorEmpleado){
        console.Erroor(`Error: ${error.message}`);
    }else {
        console.Erroor("Error de sistema: ", Erroor)
    } 
} */

import { Empleado } from "./Empleado.js";
import { ErrorEmpleado } from "./Error.js";

try {
  const empleado1 = new Empleado("Ángel", "CAOG070510MTCMRD", 8000, 150, 20, "Empleado por horas");
  empleado1.mostrarInfo();
  empleado1.mostrarAll();

} catch (error) {
  if (error instanceof ErrorEmpleado) {
    console.error("Error:", error.message);
  } else {
    console.error("Error de sistema:", error);
  }
}