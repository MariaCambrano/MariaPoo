
const prompt = require("prompt-sync")({ sigint: true });
class RestauranteHamb{

    #hamburguesaSencilla=15;
    #hamburguesaConQueso=18;
    #hamburguesaEspecial=20;
    #papasFritas=8;
    #refresco=5;
    #postre=6;

    constructor(hamburguesaSencilla, hamburguesaConQueso, hamburguesaEspecial, papasFritas, refresco, postre){

        if(!hamburguesaSencilla) {throw new Erroor("Error");}
        if(!hamburguesaConQueso) {throw new Erroor("Error");}
        if(!hamburguesaEspecial) {throw new Erroor("Error");}
        if(!papasFritas) {throw new Erroor("Error");}
        if(!refresco) {throw new Erroor("Error");}
        if(!postre) {throw new Erroor("Error");}

        this.#hamburguesaSencilla=hamburguesaSencilla;
        this.#hamburguesaConQueso=hamburguesaConQueso;
        this.#hamburguesaEspecial=hamburguesaEspecial;
        this.#papasFritas=papasFritas;
        this.#refresco=refresco;
        this.#postre=postre;
    }

    get hamburguesaSencilla(){
        return this.#hamburguesaSencilla; 
    }
    get hamburguesaConQueso(){
        return this.#hamburguesaConQueso; 
    }
    get hamburguesaEspecial(){
        return this.#hamburguesaEspecial; 
    }
    get papasFritas(){
        return this.#papasFritas;
    }
    get refresco(){
        return this.#refresco;
    }
    get postre(){
        return this.#postre;
    }

    set hamburguesaSencilla(nuevaHamS) {
        if (!nuevaHamS) throw new Error("Nosequeponerxddd");
        this.#hamburguesaSencilla = nuevaHamS;
      }

      set hamburguesaConQueso(nuevaHamQ) {
        if (!nuevaHamQ) throw new Error("Nosequeponerxddd");
        this.#hamburguesaConQueso = nuevaHamQ;
      }

      set hamburguesaEspecial(nuevaHamE) {
        if (!nuevaHamE) throw new Error("Nosequeponerxddd");
        this.#hamburguesaEspecial = nuevaHamE;
      }

      set papasFritas(nuevasPapas) {
        if (!nuevasPapas) throw new Error("Nosequeponerxddd");
        this.#papasFritas = nuevasPapas;
      }

      set refresco(nuevoRef) {
        if (!nuevoRef) throw new Error("Nosequeponerxddd");
        this.#refresco = nuevoRef;
      }

      set postre(nuevoPostre) {
        if (!nuevoPostre) throw new Error("Nosequeponerxddd");
        this.#postre = nuevoPostre;
      }

      calcularCuentaMesa(){
        return this.#hamburguesaSencilla +
        this.#hamburguesaConQueso +
        this.#hamburguesaEspecial +
        this.#papasFritas +
        this.#refresco +
        this.#postre
      }

}

let pedido=[];
let opcion;

do{
    console.log("\n=====Menú=====");
    console.log("1. Registro pedido: ");
    console.log("2. Motrar total: ");
    console.log("3. Salir");


    opcion=parseInt(prompt("Seleccione una opción: "));

    switch (opcion) {
        case 1:
            try {
                let tipodH=prompt("Hamburguesa que va a ordenar: ");
                let tipodR=prompt("Bebida que va a ordenar: ");
                let tipodP=prompt("Postre que va a ordenar: ");
                let tipodPa=prompt("Papas fritas: ");

                let pedidito=new Trabajador(tipodH, tipodR, tipodP, tipodPa);

                pedidito.setHamburguesa=tipodH;
                pedidito.setrefresco=tipodR;
                pedidito.setpostre=tipodP;
                pedidito.setpapas=tipodPa;

                pedido.push(RestauranteHamb);

                console.log("\nPedido agregado correctamente")
            } catch (error){
                console.log("\nERROR", error.message)
            }
            break;

            case 2:
                if(pedido.length===0){
                    console.log("\nAun no hay registro de pedidos");
                }else {
                    console.log("\n=======Ticket de compra========");
                    trabajadores.forEach((RestauranteHamb,index)=>{
                        console.log(`\nTrabajador ${index+1}`);
                        console.log(`Hamburguesa: `,RestauranteHamb.getHamburguesaSencilla);
                        console.log(`Refresco: `,RestauranteHamb.getrefresco);
                        console.log(`Papas fritas: `,RestauranteHamb.getpapasfritas);
                        console.log(`Postre: `,RestauranteHamb.getpostre);
                        console.log(`Cuenta total: `,RestauranteHamb.calcularCuentaMesa());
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
