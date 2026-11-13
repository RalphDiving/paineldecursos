// ==========================================
// 1. SELEÇÃO DOS ELEMENTOS
// ==========================================

const titulo = document.getElementById("titulo-principal");
const subtitulo = document.querySelector("#subtitulo");
const campoBusca = document.querySelector("#campo-busca");
const filtroArea = document.querySelector("#filtro-area");
const mensagem = document.querySelector("#mensagem");
const lista = document.querySelector("#lista-cursos");
const formulario = document.querySelector("#form-cadastro");
const btnTema = document.querySelector("#btn-tema");
const btnLimpar = document.querySelector("#btn-limpar");


// ==========================================
// 2. FUNÇÕES AUXILIARES
// ==========================================

function mostrarMensagem(texto, tipo = "info") {
    mensagem.textContent = texto;

    mensagem.classList.remove(
        "mensagem--sucesso",
        "mensagem--erro"
    );

    if (tipo === "sucesso") {
        mensagem.classList.add("mensagem--sucesso");
    } else if (tipo === "erro") {
        mensagem.classList.add("mensagem--erro");
    }
}


// ==========================================
// 3. ESTADO INICIAL
// ==========================================

titulo.textContent = "Cursos de Tecnologia";

mostrarMensagem("Bem-vindos ao painel!");


// ==========================================
// 4. ALTERNAR TEMA
// ==========================================

btnTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-alternativo");
});


// ==========================================
// 5. MOSTRAR E OCULTAR DETALHES
// ==========================================

lista.addEventListener("click", (event) => {
    const botao = event.target;

    if (botao.dataset.acao === "detalhes") {
        const card = botao.closest(".card-curso");

        const detalhes = card.querySelector(".detalhes");

        detalhes.classList.toggle("oculto");
        card.classList.toggle("expandido");
    }

    // Remover curso
    if (botao.dataset.acao === "remover") {
        const card = botao.closest(".card-curso");

        const nome = card.querySelector("h2").textContent;

        card.remove();

        mostrarMensagem(
            `Curso "${nome}" removido!`,
            "sucesso"
        );

        aplicarFiltros();
    }
});


// ==========================================
// 6. FILTRAR CURSOS
// ==========================================

function aplicarFiltros() {

    const termo = campoBusca.value.trim().toLowerCase();

    const area = filtroArea.value;

    const cards = document.querySelectorAll(".card-curso");

    let visiveis = 0;

    cards.forEach((card) => {

        const nome = card.querySelector("h2").textContent.toLowerCase();

        const combinaNome = nome.includes(termo);

        const combinaArea =
            area === "todos" || card.dataset.area === area;

        const mostrar = combinaNome && combinaArea;

        card.classList.toggle("oculto", !mostrar);

        if (mostrar) {
            visiveis++;
        }
    });

    if (visiveis === 0) {
        mostrarMensagem("Nenhum curso encontrado.", "erro");
    } else {
        mostrarMensagem(
            `${visiveis} curso(s) encontrado(s).`
        );
    }
}


// Eventos dos filtros

campoBusca.addEventListener("input", aplicarFiltros);

filtroArea.addEventListener("change", aplicarFiltros);


// ==========================================
// 7. LIMPAR FILTROS
// ==========================================

btnLimpar.addEventListener("click", () => {

    campoBusca.value = "";

    filtroArea.value = "todos";

    aplicarFiltros();
});


// ==========================================
// 8. CRIAR CARTÃO DE CURSO
// ==========================================

function criarCartao(nome, area) {

    const card = document.createElement("article");

    card.className = "card-curso";

    card.dataset.area = area;

    const titulo = document.createElement("h2");

    titulo.textContent = nome;

    const descricao = document.createElement("p");

    descricao.className = "descricao";

    descricao.textContent = "Novo curso cadastrado.";

    const botaoDetalhes = document.createElement("button");

    botaoDetalhes.className = "botao botao--principal";

    botaoDetalhes.type = "button";

    botaoDetalhes.dataset.acao = "detalhes";

    botaoDetalhes.textContent = "Ver detalhes";

    const detalhes = document.createElement("p");

    detalhes.className = "detalhes oculto";

    detalhes.textContent = `Área do curso: ${area}`;

    const botaoRemover = document.createElement("button");

    botaoRemover.className = "botao botao--perigo";

    botaoRemover.type = "button";

    botaoRemover.dataset.acao = "remover";

    botaoRemover.textContent = "Remover";

    card.append(
        titulo,
        descricao,
        botaoDetalhes,
        detalhes,
        botaoRemover
    );

    return card;
}


// ==========================================
// 9. CADASTRAR NOVO CURSO
// ==========================================

formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const nome = document.querySelector("#nome-curso").value.trim();

    const area = document.querySelector("#area-curso").value;

    if (!nome || !area) {
        mostrarMensagem(
            "Preencha todos os campos.",
            "erro"
        );

        return;
    }

    const novoCard = criarCartao(nome, area);

    lista.append(novoCard);

    formulario.reset();

    mostrarMensagem(
        `Curso "${nome}" cadastrado com sucesso!`,
        "sucesso"
    );

    aplicarFiltros();
});


// ==========================================
// 10. FINALIZAÇÃO
// ==========================================

console.log("Painel Interativo de Cursos carregado!");

aplicarFiltros();
