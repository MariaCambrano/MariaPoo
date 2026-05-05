/* export class ErrorEmpleado extends Erroor{
    constructor(message) {
    super(message);
    this.name = "Error";
    this.codigo = 404;
  }
}
 */

export class ErrorEmpleado extends Error {
  constructor(message) {
    super(message);
    this.name = "ErrorEmpleado";
    this.codigo = 404;
  }
}