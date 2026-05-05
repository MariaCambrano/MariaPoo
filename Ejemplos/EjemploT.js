class Material {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = true; 
  }

  mostrarInfo() {
    console.log(`Título: ${this.titulo}`);
    console.log(`Autor: ${this.autor}`);
    console.log(`Disponible: ${this.disponible ? "Sí" : "No"}`);
  }

  prestar() {
    if (this.disponible) {
      this.disponible = false;
      console.log(`El material "${this.titulo}" ha sido prestado.`);
    } else {
      console.log(`El material "${this.titulo}" no está disponible.`);
    }
  }

  devolver() {
    this.disponible = true;
    console.log(`El material "${this.titulo}" ha sido devuelto.`);
  }
}

class Libro extends Material {
  constructor(titulo, autor, numeroPaginas) {
    super(titulo, autor);
    this.numeroPaginas = numeroPaginas;
  }

  mostrarInfo() {
    super.mostrarInfo();
    console.log(`Número de páginas: ${this.numeroPaginas}`);
    console.log("------------------------");
  }
}

class Revista extends Material {
  constructor(titulo, autor, edicion) {
    super(titulo, autor);
    this.edicion = edicion;
  }

  mostrarInfo() {
    super.mostrarInfo();
    console.log(`Edición: ${this.edicion}`);
    console.log("------------------------");
  }
}

const biblioteca = [];

const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", 417);
const libro2 = new Libro("El Principito", "Antoine de Saint-Exupéry", 96);
const revista1 = new Revista("National Geographic", "Varios", "Febrero 2024");

biblioteca.push(libro1);
biblioteca.push(libro2);
biblioteca.push(revista1);

biblioteca.forEach(material => {
  material.mostrarInfo();
});

libro1.prestar();
libro1.mostrarInfo();
libro1.devolver();
libro1.mostrarInfo();