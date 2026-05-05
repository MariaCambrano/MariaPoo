const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function preguntar(texto) {
    return new Promise(resolve => rl.question(texto, resolve));
}

function imprimir(matriz) {
    let salida = "";
    for (let fila of matriz) {
        salida += fila.map(x => x.toFixed(2)).join("\t") + "\n";
    }
    return salida + "\n";
}

function gaussJordan(matriz, n) {
    let pasos = "";

    for (let i = 0; i < n; i++) {

        if (matriz[i][i] === 0) {
            let cambio = -1;
            for (let j = i + 1; j < n; j++) {
                if (matriz[j][i] !== 0) {
                    cambio = j;
                    break;
                }
            }

            if (cambio === -1) {
                return { tipo: "sin solución o infinitas" };
            }

            [matriz[i], matriz[cambio]] = [matriz[cambio], matriz[i]];
            pasos += "Intercambio de filas:\n" + imprimir(matriz);
        }

        let pivote = matriz[i][i];
        for (let j = 0; j <= n; j++) {
            matriz[i][j] /= pivote;
        }

        pasos += `Normalizando fila ${i + 1}:\n` + imprimir(matriz);

        for (let j = 0; j < n; j++) {
            if (j !== i) {
                let factor = matriz[j][i];
                for (let k = 0; k <= n; k++) {
                    matriz[j][k] -= factor * matriz[i][k];
                }
            }
        }

        pasos += `Haciendo ceros en columna ${i + 1}:\n` + imprimir(matriz);
    }

    let soluciones = matriz.map(fila => fila[n]);
    return { tipo: "única", soluciones, pasos };
}

async function iniciar() {
    let n = parseInt(await preguntar("¿Número de ecuaciones? "));

    let matriz = [];

    for (let i = 0; i < n; i++) {
        matriz[i] = [];
        for (let j = 0; j <= n; j++) {
            let valor = parseFloat(await preguntar(`Valor [${i+1}][${j+1}]: `));
            matriz[i][j] = valor;
        }
    }

    let resultado = gaussJordan(matriz, n);

    console.log("\nPROCESO:\n");
    console.log(resultado.pasos);

    if (resultado.tipo !== "única") {
        console.log("El sistema no tiene solución única");
    } else {
        console.log("SOLUCIÓN:");
        resultado.soluciones.forEach((val, i) => {
            console.log(`x${i+1} = ${val.toFixed(4)}`);
        });
    }

    rl.close();
}

iniciar();