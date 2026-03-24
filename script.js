// Crear la clase Persona, con propiedades nombre, edad y género, y el método obtDetalles(), que muestra por pantalla las propiedades de la persona.
class Person {
    constructor(name, age, gender) {
        this.name = name; 
        this.age = age; 
        this.gender = gender; 
    }
    obtDetalles() {
        console.log(this.name + " es " + this.gender + " y tiene " + this.age + " años."); 
    }
}

// Crear la clase Estudiante, que hereda de Persona, e incluye las propiedades curso y grupo y el método registrar(), que muestre por pantalla el resultado.
class Student extends Person {
    constructor (name, age, gender, course, group) {
        super(name, age, gender); 
        this.course = course; 
        this.group = group; 
    }
    register () {
        console.log("El estudiante " + this.name + " se registró en el curso " + this.course + ", en el grupo " + this.group); 
    }
}

// Crear la clase Profesor, que hereda de Persona, e incluye las propiedades asignatura y nivel y el método asignar(), que muestre por pantalla el resultado.
class Professor extends Person {
    constructor (name, age, gender, subject, level) {
        super(name, age, gender); 
        this.subject = subject; 
        this.level = level; 
    }
    asign () {
        console.log("El/la profesor/a " + this.name + " imparte la asignatura " + this.subject + " en el nivel " + this.level); 
    }
}

// Crear los objetos y casos de prueba necesarios para comprobar el correcto funcionamiento de la jerarquía de clases.

// Nuevo Objeto de la clase profesor, dentro de clase Persona:: 
let teacher1 = new Professor("Ana", 35, "mujer", "fullstack", "avanzado");

// método propio de la clase profesor::  
teacher1.asign(); 
// método heredado de la clase persona:: 
teacher1.obtDetalles(); 

// Nuevo Objeto estudiante, dentro de la clase Persona::
let student1 = new Student ("Pepe", 50, "hombre", "data science", "C"); 
// Método propio de la clase Estudiante::
student1.register(); 
// Método heredado de la clase Persona:: 
student1.obtDetalles(); 
