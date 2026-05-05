/* import { ErrorEmpleado } from "./Error.js";

export class Empleado{
    #nombre;
    #rfc;
    #sueldoBase;
    #pagoPorHoraExtra;
    #horasExtrasPorMes;
    #tipo;

    constructor(nombre, rfc, sueldoBase, pagoPorHoraExtra, horasExtrasPorMes, tipo){
        this.#nombre=nombre;
        this.#rfc=rfc;
        this.#sueldoBase=sueldoBase;
        this.#pagoPorHoraExtra=pagoPorHoraExtra;
        this.#horasExtrasPorMes=horasExtrasPorMes;
        this.#tipo=tipo;
    }

    get nombre() { return this.#nombre; }
  get rfc() { return this.#rfc; }
  get sueldoBase() { return this.#sueldoBase; }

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
 */

import { ErrorEmpleado } from "./Error.js";

export class Empleado {
  #nombre;
  #rfc;
  #sueldoBase;
  #pagoPorHoraExtra;
  #horasExtrasPorMes;
  #tipo;

  constructor(nombre, rfc, sueldoBase, pagoPorHoraExtra, horasExtrasPorMes, tipo) {
    this.#nombre = nombre;
    this.#rfc = rfc;
    this.#sueldoBase = sueldoBase;
    this.#pagoPorHoraExtra = pagoPorHoraExtra;
    this.#horasExtrasPorMes = horasExtrasPorMes;
    this.#tipo = tipo;
  }

  get nombre() { return this.#nombre; }
  get rfc() { return this.#rfc; }
  get sueldoBase() { return this.#sueldoBase; }

  set nombre(nuevoNombre) {
    if (!nuevoNombre) throw new ErrorEmpleado("El nombre no puede estar vacío");
    this.#nombre = nuevoNombre;
  }

  set rfc(nuevoRfc) {
    if (!nuevoRfc || nuevoRfc.length < 12)
      throw new ErrorEmpleado("RFC inválido");
    this.#rfc = nuevoRfc;
  }

  set sueldoBase(cantidad) {
    if (cantidad < 0)
      throw new ErrorEmpleado("El sueldo base no puede ser negativo");
    this.#sueldoBase = cantidad;
  }

  calHorasExtras() {
    return this.#horasExtrasPorMes * this.#pagoPorHoraExtra;
  }

  calSueldoBruto() {
    return this.#sueldoBase + this.calHorasExtras();
  }

  calSueldoNeto() {
    return this.calSueldoBruto() * 0.84;
  }

  mostrarInfo() {
    console.log("-- Información Básica --");
    console.log(`Nombre: ${this.#nombre}`);
    console.log(`RFC: ${this.#rfc}`);
    console.log(`Tipo: ${this.#tipo}`);
  }

  mostrarAll() {
    console.log("-- Información completa --");
    console.log(`Nombre: ${this.#nombre}`);
    console.log(`Tipo: ${this.#tipo}`);
    console.log(`RFC: ${this.#rfc}`);
    console.log(`Sueldo base: $${this.#sueldoBase}`);
    console.log(`Horas extra: ${this.#horasExtrasPorMes}`);
    console.log(`Pago por hora: $${this.#pagoPorHoraExtra}`);
    console.log(`Total horas extra: $${this.calHorasExtras()}`);
    console.log(`Sueldo bruto: $${this.calSueldoBruto()}`);
    console.log(`Sueldo neto: $${this.calSueldoNeto()}`);
  }
}