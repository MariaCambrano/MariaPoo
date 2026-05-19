import promptSync from "prompt-sync";
import {Trabajador} from"./Trabajadores.js";

//Prompt
const prompt=promptSync();

let trabajadores=[];
let opcion;

do{
    console.log("\n=====Menú=====");
    console.log.apply("1. Registrar Trabajadores: ");
    console.log.apply("2. Mostrar Trabajadores: ");
    console.log.apply("3. Salir");

    opcion=parseInt(prompt("Seleccione una opción: "));

    switch (opcion) {
        case 1:
            try {
                let nombre=prompt("Ingrese un nombre: ");
                let horas=parseFloat(prompt("Ingrese las horas trabajadas: "));
                let pago=parseFloat(prompt("Ingrese el pago: "));

                let trabajador=new Trabajador(nombre, horas, pago);

                trabajador.setNombre=nombre;
                trabajador.setHorasTrabajadas=horas;
                trabajador.setPagoxHora=pago;

                trabajadores.push(trabajador);

                console.log("\nTrabajador agregado correctamente")
            } catch (error){
                console.log("\nERROR", error.message)
            }
            break;

            case 2:
                if(trabajadores.length===0){
                    console.log("\nAun no hay registros de trabajadores");
                }else {
                    console.log("\n=======Lista de trabajadores========");
                    trabajadores.forEach((trabajador,index)=>{
                        console.log(`\nTrabajador ${index+1}`);
                        console.log(`Nombre: `,trabajador.getNombre);
                        console.log(`Horas trabajadas: `,trabajador.getHorasTrabajadas);
                        console.log(`Pago por hora: `,trabajador.getPagoxHora);
                        console.log(`Sueldo bruto: `,trabajador.calcularSueldoBruto());
                        console.log(`Descuento: `,trabajador.calcularDescuento());
                        console.log(`Sueldo final: `,trabajador.calcularSueldoFinal());
                    })
                }
                break;

                case 3:
                    console.log("\nFin de la ejecución");
                    break;
                default:
                    console.log("\nOpción no válida");
    }
}while(opcion!==3)