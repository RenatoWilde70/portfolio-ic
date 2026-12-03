const nome = " By: Rennan Luiz do Amaral";
const elemento = document.getElementById("nome");

let indice = 0;

function escreverNome() {

    if (indice < nome.length) {

        const letra = nome.charAt(indice);

        elemento.textContent += letra;

        indice++;

        if (letra === " ") {
            setTimeout(escreverNome, 1000);
        } else {
            setTimeout(escreverNome, 150);
        }
    }
}

setTimeout(escreverNome, 500);
// EFEITO DE NEVE

const snowContainer = document.getElementById("snow-container");

const quantidadeNeve = 100;
const velocidadeNeve = 15;
const tamanhoNeve = 4;

if (snowContainer) {

    for (let i = 0; i < quantidadeNeve; i++) {

        const floco = document.createElement("div");

        floco.classList.add("snowflake");

        const tamanho = Math.random() * tamanhoNeve + 1;

        floco.style.width = tamanho + "px";
        floco.style.height = tamanho + "px";

        floco.style.left = Math.random() * 100 + "%";

        floco.style.opacity = Math.random() * 0.7 + 0.2;

        floco.style.animationDuration =
            Math.random() * velocidadeNeve + 6 + "s";

        floco.style.animationDelay =
            -Math.random() * 20 + "s";

        snowContainer.appendChild(floco);
    }
}