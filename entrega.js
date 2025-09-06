
function agregarNota(lista, nota) {
    if (isNaN(nota) || nota < 0 || nota > 10) {
        alert("Nota inválida. Ingrese un número entre 0 y 10.");
        return lista; // no agrega nada
    }
    lista.push(nota);
    alert(`Nota ${nota} agregada correctamente.`);
    return lista;
}

// Función para calcular el promedio de las notas
function calcularPromedio(lista) {
    if (lista.length === 0) {
        return null; // No hay notas
    }
    let suma = 0;
    for (let i = 0; i < lista.length; i++) {
        suma += lista[i];
    }
    return suma / lista.length;
}


function programaNotas() {
    const notas = [];
    let continuar = true;

    while (continuar) {
        let entrada = prompt("Ingrese una nota (0 a 10). o escriba 'fin' para terminar:");

        if (entrada === null) {
            // Por si el usuario cancela
            continuar = false;
        } else if (entrada.toLowerCase() === "fin") {
            continuar = false;
        } else {
            let nota = Number(entrada);
            agregarNota(notas, nota);
        }
    }

    const promedio = calcularPromedio(notas);

    if (promedio === null) {
        alert("No ingresaste ninguna nota.");
    } else {
        alert(`El promedio de tus notas es: ${promedio.toFixed(2)}`);
        if (promedio >= 6) {
            alert("¡Felicidades! Aprobaste.");
        } else {
            alert("Lo siento, no aprobaste.");
        }
    }

    console.log("Notas ingresadas:", notas);
    console.log("Promedio final:", promedio);
}


programaNotas();
