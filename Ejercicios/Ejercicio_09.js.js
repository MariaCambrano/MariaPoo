
//Clase error//
class Erroor extends Error {
  constructor(message) {
    super(message);
    this.name = "Error";
    this.codigo = 404;
  }
}

//Clase padre---//
class Empleado {

  //---Atributos privados---//
    #nombre;
    #rfc;
    #sueldoBase;
    #pagoPorHoraExtra;
    #horasExtrasPorMes;
    #tipo;

    constructor(nombre, rfc, sueldoBase, pagoPorHoraExtra, horasExtrasPorMes, tipo){


      //---Validaciones de errores---
        if(!nombre || nombre.length<3) throw new Erroor("El nombre no puede estar vacío");
        if (!rfc || rfc.length <12) throw new Erroor("El RFC debe tener al menos 12 caracteres");
        if(typeof sueldoBase !== "number" || sueldoBase <= 0)throw new Erroor("Sueldo base inválido");
        if(typeof pagoPorHoraExtra !== "number" || pagoPorHoraExtra <= 0)throw new Erroor("Pago por hora extra inválido");
        if(typeof horasExtrasPorMes !== "number" || horasExtrasPorMes < 0)throw new Erroor("Horas extras por mes inválidas");
        if (!tipo) throw new Erroor("El tipo de empleado no puede estar vacío");
        
        this.#nombre=nombre;
        this.#rfc=rfc;
        this.#sueldoBase=sueldoBase;
        this.#pagoPorHoraExtra=pagoPorHoraExtra;
        this.#horasExtrasPorMes=horasExtrasPorMes;
        this.#tipo = tipo;
    }


    //---Acceder a los atributos privados---
  get nombre() { return this.#nombre; }
  get rfc() { return this.#rfc; }
  get sueldoBase() { return this.#sueldoBase; }


  //---Modificar atributos privados---//
  set nombre(nuevoNombre) {
    if (!nuevoNombre) throw new Erroor("El nombre no puede estar vacío vacío");
    this.#nombre = nuevoNombre;
  }

  set rfc(nuevoRfc) {
    if (!nuevoRfc || nuevoRfc.length < 12) throw new Erroor("El RFC no puede estar vacío está vacío");
    this.#rfc = nuevoRfc;
  }

  set sueldoBase (cantidad){
    if (cantidad<0) throw new Error("El sueldo base no puede ser menor a cero");
    this.#sueldoBase=cantidad;
  }


  //---Métodos---//
  calHorasExtras(){
    return this.#horasExtrasPorMes * this.#pagoPorHoraExtra;
  }

  calSueldoBruto(){
    return this.#sueldoBase + this.calHorasExtras();
  }

  calSueldoNeto(){
    return this.calSueldoBruto * 0.84;
  }

  mostrarInfo(){
    console.log("-- Información Básica --");
    console.log(`Nombre: ${this.#nombre}`);
    console.log(`RFC: ${this.#rfc}`);
    console.log(`Tipo de empleado: ${this.#tipo}`);
  }

  mostrarAll(){
    console.log("-- Información completa --");
    console.log(`Nombre: ${this.#nombre}`);
    console.log(`Tipo de empleado: ${this.#tipo}`);
    console.log(`RFC: ${this.#rfc}`);
    console.log(`Sueldo base: $${this.#sueldoBase}`);
    console.log(`Horas extra por mes: ${this.#horasExtrasPorMes}`);
    console.log(`Pago por hora extra: $${this.#pagoPorHoraExtra}`);
    console.log(`Pago de todas las horas extra: $${this.calHorasExtras()}`);
    console.log(`Sueldo Bruto: $${this.calSueldoBruto()}`);
    console.log(`Sueldo Neto: $${this.calSueldoNeto()}`);
      }
}


//---Subclasess----
class empleadoPorHoras extends Empleado{
    #horasTrabajadas;
    #pagoPorHora;
    constructor(nombre, rfc, sueldoBase, pagoPorHoraExtra, horasExtrasPorMes, horasTrabajadas, pagoPorHora){
        super(nombre, rfc, sueldoBase, pagoPorHoraExtra, horasExtrasPorMes, "Por horas")
        if (typeof horasTrabajadas !== "number" || horasTrabajadas < 0){throw new Erroor("Horas trabajadas inválidas");}
        if (typeof pagoPorHora !== "number" || pagoPorHora <= 0) {throw new Erroor("Pago por hora inválido");}
        this.#horasTrabajadas=horasTrabajadas;
        this.#pagoPorHora=pagoPorHora;
    }

    
    calSueldoBruto (){
    return (this.#horasTrabajadas * this.#pagoPorHora) + this.calHorasExtras();
    }

    mostrarInfo (){
    super.mostrarInfo();
    }

    mostrarAll(){
    super.mostrarAll();
    console.log(`Horas trabajadas: ${this.#horasTrabajadas}`);
    console.log(`Pago por hora: $${this.#pagoPorHora}`); 
}
 }

class empleadoTiempoCompleto extends Empleado{
    #antiguedad;
    #bonoMensual;
    constructor(nombre, rfc, sueldoBase, pagoPorHoraExtra, horasExtrasPorMes, antiguedad, bonoMensual){
        super(nombre, rfc, sueldoBase, pagoPorHoraExtra, horasExtrasPorMes, "Tiempo completo")
        if (typeof antiguedad !== "number" || antiguedad < 0) {throw new Erroor("Antigüedad inválida");}
        if (typeof bonoMensual !== "number" || bonoMensual < 0) {throw new Erroor("Bono inválido");}
        this.#antiguedad=antiguedad;
        this.#bonoMensual=bonoMensual;
    }

    calSueldoBruto (){
    return super.calSueldoBruto() + this.#bonoMensual;
    }

    mostrarInfo (){
    super.mostrarInfo();
    }

    mostrarAll(){
    super.mostrarAll();
    console.log(`Antigüedad: ${this.#antiguedad} años`);
    console.log(`Bono mensual: $${this.#bonoMensual}`);
}
}
 //--- "TRY-CATCH"-------Capturar errores sin romper el programa-------
try {
  const emp1 = new empleadoPorHoras("Deysi Orosco", "OOMD8609259y", 5000, 100, 10, 40, 300);
  emp1.nombre = "Juanita";
  emp1.rfc = "CAOG070510MTCM";
  emp1.mostrarInfo();
  emp1.mostrarAll();

  const emp2 = new empleadoTiempoCompleto("Sel Mendez", "LOPA900101ABC", 8000, 100, 5, 5, 2000);
emp2.mostrarInfo();
emp2.mostrarAll();

} catch (error) {
  console.log(`Error: ${error.message}`);
}