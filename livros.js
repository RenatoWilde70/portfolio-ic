
// =================================
// ABERTURA E FECHAMENTO DOS LIVROS
// =================================

const livros = document.querySelectorAll(".livro");

    function fecharLivro(livro) {

    clearTimeout(livro.tempoAbertura);

    livro.classList.remove("aberto");

    livro.classList.remove("destrancando");

    livro.querySelector(".capa")
        .setAttribute("aria-expanded", "false");
}

livros.forEach((livro) => {

    const capa = livro.querySelector(".capa");

    const pagina = livro.querySelector(".pagina-interna");

    capa.addEventListener("click", (evento) => {

        evento.stopPropagation();

        const estavaAberto =
            livro.classList.contains("aberto");

        livros.forEach((outroLivro) => {

            fecharLivro(outroLivro);
        });

        if (!estavaAberto) {

            
if (!estavaAberto) {

    if (livro.classList.contains("livro-cofre")) {

        // INICIAR DESTRANCAMENTO

        livro.classList.add("destrancando");

        const reduzirMovimento = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // AGUARDAR A CHAVE GIRAR

        livro.tempoAbertura = setTimeout(() => {

            livro.classList.add("aberto");

            livro.classList.remove("destrancando");

            capa.setAttribute("aria-expanded", "true");

        }, reduzirMovimento ? 0 : 1600);

    } else {

        // ABERTURA NORMAL DO LUMIXVIA

        livro.classList.add("aberto");

        capa.setAttribute("aria-expanded", "true");

    }
}

        }

    });

    pagina.addEventListener("click", (evento) => {

        evento.stopPropagation();

        fecharLivro(livro);

        capa.focus();

    });

});


// FECHAR AO CLICAR FORA

document.addEventListener("click", () => {

    livros.forEach((livro) => {

        fecharLivro(livro);
    });

});


// FECHAR AO PRESSIONAR ESC

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        livros.forEach((livro) => {

            const estavaAberto =
                livro.classList.contains("aberto");

            fecharLivro(livro);

            if (estavaAberto) {

                livro.querySelector(".capa").focus();
            }

        });

    }

});


// =================================
// ILUMINAÇÃO DO POSTE
// =================================

const livroPoste =
    document.querySelector(".livro-poste");

const lampada =
    document.querySelector(".lampada");


// DISTÂNCIA MÁXIMA PARA ACENDER

const distanciaMaxima = 250;


// DISTÂNCIA PARA BRILHO MÁXIMOs

const distanciaMinima = 50;


if (livroPoste && lampada) {

    document.addEventListener("pointermove", (evento) => {

        // NÃO ACENDER COM O LIVRO ABERTO

        if (livroPoste.classList.contains("aberto")) {

            livroPoste.style.setProperty(
                "--intensidade-luz",
                0
            );

            return;
        }


        // POSIÇÃO DA LÂMPADA

        const posicao =
            lampada.getBoundingClientRect();


        // CENTRO DA LÂMPADA

        const centroX =
            posicao.left + posicao.width / 2;

        const centroY =
            posicao.top + posicao.height / 2;


        // POSIÇÃO DO MOUSE

        const mouseX = evento.clientX;

        const mouseY = evento.clientY;


        // DISTÂNCIA ENTRE MOUSE E LÂMPADA

        const distancia = Math.hypot(

            mouseX - centroX,

            mouseY - centroY

        );


        // CALCULAR INTENSIDADE DA LUZ

        let intensidade =

            1 - (

                (distancia - distanciaMinima) /

                (distanciaMaxima - distanciaMinima)

            );


        // LIMITAR ENTRE 0 E 1

        intensidade = Math.max(

            0,

            Math.min(1, intensidade)

        );


        // APLICAR INTENSIDADE AO CSS

        livroPoste.style.setProperty(

            "--intensidade-luz",

            intensidade

        );

    });


    // APAGAR AO RETIRAR O MOUSE DA PÁGINA

    document.documentElement.addEventListener(

        "pointerleave",

        () => {

            livroPoste.style.setProperty(

                "--intensidade-luz",

                0

            );

        }

    );


    // APAGAR AO SAIR DA JANELA

    window.addEventListener("blur", () => {

        livroPoste.style.setProperty(

            "--intensidade-luz",

            0

        );

    });

}

// =================================
// NAVEGAÇÃO ENTRE PÁGINAS
// =================================

livros.forEach((livro) => {

    const folhas =
        livro.querySelectorAll(".folha");

    const anterior =
        livro.querySelector(".pagina-anterior");

    const proxima =
        livro.querySelector(".proxima-pagina");

    const numero =
        livro.querySelector(".numero-pagina");

    if (!folhas.length || !anterior || !proxima || !numero) {

        return;
    }

    let paginaAtual = 0;


    // MOSTRAR PÁGINA ATUAL

    function mostrarPagina() {

        folhas.forEach((folha, indice) => {

            folha.classList.toggle(
                "ativa",
                indice === paginaAtual
            );

        });

        numero.textContent =
            `${paginaAtual + 1} / ${folhas.length}`;

        anterior.disabled = paginaAtual === 0;

        proxima.disabled =
            paginaAtual === folhas.length - 1;
    }


    // AVANÇAR PÁGINA

    proxima.addEventListener("click", (evento) => {

        evento.stopPropagation();

        if (paginaAtual < folhas.length - 1) {

            paginaAtual++;

            mostrarPagina();
        }

    });


    // VOLTAR PÁGINA

    anterior.addEventListener("click", (evento) => {

        evento.stopPropagation();

        if (paginaAtual > 0) {

            paginaAtual--;

            mostrarPagina();
        }

    });


    // INICIAR NA PRIMEIRA PÁGINA

    mostrarPagina();

});
