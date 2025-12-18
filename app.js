// 1. Consultar la cantidad de pacientes
let cantidad = parseInt(prompt("¿Cuántos pacientes vas a registrar?"));

// Lista para almacenar los pacientes
let pacientes = [];

// 2. Registrar información de cada paciente
for (let i = 0; i < cantidad; i++) {
    let nombre = prompt("Ingrese nombre del paciente " + (i + 1) + ":");
    let edad = prompt("Ingrese edad del paciente" + (i + 1) + ":");
    let peso = parseFloat(prompt("Ingrese peso del paciente (kg)" + (i + 1) + ":")); // Importante para calcular el promedio
    let sexo = prompt("Ingrese sexo del paciente (H o M)" + (i + 1) + ":");

    // Guardar en un diccionario (objeto)
    let paciente = {
        nombre: nombre,
        edad: edad,
        peso: peso,
        sexo: sexo
    };

    // Agregar a la lista
    pacientes.push(paciente);
}

// 3. Función para calcular el promedio de peso
function calcularPromedio(lista) {
    let suma = 0;
    for (let i = 0; i < lista.length; i++) {
        suma = suma + lista[i].peso;
    }
    return suma / lista.length;
}

// 4. Procesar y mostrar el resultado en consola
let promedio = calcularPromedio(pacientes);

console.log("Lista de Pacientes:", pacientes);
console.log("El peso promedio es: " + promedio);

document.write("<h3>Registro completado. Revisa la consola (F12) para ver los detalles.</h3>");
document.write("<p>Peso promedio de los pacientes: " + promedio + "</p>");
