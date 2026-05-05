class Vehiculo{
    #velocidad
    constructor(velocidad, nconductor, modelo, marca){
        this.#velocidad=velocidad;
        this.nconductor=nconductor;
        this.modelo=modelo;
        this.marca=marca;
    }

   #validarVelocidad(valor){
        if(valor >= 1 && valor <= 180){
            this.#velocidad = valor;
        }else{
            console.log("Esto no está permitido, su velocidad es: ", this.#velocidad = valor);
        }
    }
        //Getter
      get obtenerVel(){
        return this.#velocidad;
      }

      //Setter
      set newVelocidad(veloc){
        return this.#validarVelocidad(veloc);
      }

      mostraInfo (){
        console.log(`
            === Información del auto ===
            La velocidad es: ${this.#velocidad}
            Nombre del conductor: ${this.nconductor}
            Modelo: ${this.modelo}
            Marca: ${this.marca} 
            `)
      }
    }

    const vehiculo1 = new Vehiculo (150, "Maria", "2024", "Nissan");
    vehiculo1.newVelocidad=165;
    vehiculo1.obtenerVel;
    vehiculo1.mostraInfo();

const vehiculo2 = new Vehiculo (180, "Deysi", "2020", "Mazda");
    vehiculo2.newVelocidad=200;
    vehiculo2.obtenerVel;
    vehiculo2.mostraInfo();
