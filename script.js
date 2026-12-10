
// ==================================================
// 1. SELEÇÃO DOS ELEMENTOS
// ==================================================

const lista = document.querySelector("#lista-cursos");
const mensagem = document.querySelector("#mensagem");
const campoBusca = document.querySelector("#campo-busca");
const filtroArea = document.querySelector("#filtro-area");
const btnLimpar = document.querySelector("#btn-limpar");
const btnTema = document.querySelector("#btn-tema");
const titulo = document.querySelector("#titulo-principal");
const formulario = document.querySelector("#form-cadastro");
const campoNome = document.querySelector("#nome-curso");
const campoArea = document.querySelector("#area-curso");


// ==================================================
// 2. DADOS
// ==================================================

const NOMES_AREA = {
    programacao: "Programação",
    infraestrutura: "Infraestrutura",
    design: "Design"
};

const CURSOS_INICIAIS = [
    {
        id: 1,
        nome: "JavaScript para Web",
        area: "programacao",
        descricao: "Fundamentos da programação para páginas web."
    },
    {
        id: 2,
        nome: "Montagem e Manutenção",
        area: "infraestrutura",
        descricao: "Componentes, diagnóstico e manutenção."
    },
    {
        id: 3,
        nome: "Design de Interfaces",
        area: "design",
        descricao: "Organização visual e prototipação."
    }
];


// ==================================================
// 3. ARMAZENAMENTO
// ==================================================

function salvarCursos(cursos) {
    try {
        localStorage.setItem("cursos", JSON.stringify(cursos));
    } catch (erro) {
        mostrarMensagem("Não foi possível salvar os dados.", "erro");
    }
}

function carregarCursos() {
    try {
        const dados = localStorage.getItem("cursos");
        return dados ? JSON.parse(dados) : CURSOS_INICIAIS;
    } catch (erro) {
        return CURSOS_INICIAIS;
    }
}

function lerCookie(nome) {
    const par = document.cookie
        .split("; ")
        .find((item) => item.startsWith(`${nome}=`));

    return par ? par.split("=")[1] : null;
}

function gravarCookie(nome, valor, dias) {
    const segundos = dias * 24 * 60 * 60;
    document.cookie = `${nome}=${valor}; max-age=${segundos}; path=/`;
}


// ==================================================
// 4. COMPONENTES E INTERFACE
// ==================================================

function mostrarMensagem(texto, tipo = "") {
    mensagem.textContent = texto;
    mensagem.className = "mensagem";

    if (tipo) {
        mensagem.classList.add(`mensagem--${tipo}`);
    }
}

function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");

    botao.textContent = texto;
    botao.type = "button";
    botao.classList.add("botao", classe);
    botao.dataset.acao = acao;

    return botao;
}

function criarCardCurso(curso) {
    const card = document.createElement("article");
    card.classList.add("card-curso");
    card.dataset.id = curso.id;
    card.dataset.area = curso.area;

    const tituloCard = document.createElement("h2");
    tituloCard.textContent = curso.nome;

    const descricao = document.createElement("p");
    descricao.classList.add("descricao");
    descricao.textContent = curso.descricao;

    const detalhes = document.createElement("p");
    detalhes.classList.add("detalhes", "oculto");
    detalhes.textContent = `Área: ${NOMES_AREA[curso.area]} · código ${curso.id}`;

    card.append(
        tituloCard,
        descricao,
        criarBotao("Ver detalhes", "detalhes", "botao--principal"),
        detalhes,
        criarBotao("Remover", "remover", "botao--perigo")
    );

    return card;
}

function aplicarFiltros() {
    const termo = campoBusca.value.toLowerCase();
    const areaSelecionada = filtroArea.value;

    const cards = lista.querySelectorAll(".card-curso");
    let visiveis = 0;

    cards.forEach((card) => {
        const nome = card.querySelector("h2").textContent.toLowerCase();
        const area = card.dataset.area;

        const correspondeNome = nome.includes(termo);
        const correspondeArea =
            areaSelecionada === "todos" || area === areaSelecionada;

        const mostrar = correspondeNome && correspondeArea;

        card.classList.toggle("oculto", !mostrar);

        if (mostrar) {
            visiveis++;
        }
    });

    const texto = visiveis === 1
        ? "curso encontrado"
        : "cursos encontrados";

    mostrarMensagem(`${visiveis} ${texto}.`);
}

function renderizarCursos(cursos) {
    lista.replaceChildren();

    cursos.forEach((curso) => {
        lista.append(criarCardCurso(curso));
    });

    aplicarFiltros();
}

function darBoasVindas() {
    const ultimaVisita = lerCookie("ultimaVisita");

    if (ultimaVisita) {
        const data = new Date(Number(ultimaVisita))
            .toLocaleDateString("pt-BR");

        mostrarMensagem(
            `Bem-vindo(a) de volta! Última visita: ${data}.`,
            "sucesso"
        );
    } else {
        mostrarMensagem(
            "Bem-vindo(a) ao Painel de Cursos!",
            "sucesso"
        );
    }

    gravarCookie("ultimaVisita", Date.now(), 30);
}


// ==================================================
// 5. ESTADO INICIAL
// ==================================================

let cursos = carregarCursos();

if (localStorage.getItem("tema") === "alternativo") {
    document.body.classList.add("tema-alternativo");
}

campoBusca.value = sessionStorage.getItem("termoBusca") || "";
filtroArea.value = sessionStorage.getItem("filtroAtual") || "todos";

titulo.textContent = "Cursos de Tecnologia";

renderizarCursos(cursos);

darBoasVindas();


// ==================================================
// 6. OUVINTES DE EVENTOS
// ==================================================

// Alternar tema e salvar preferência
btnTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-alternativo");

    const ativo = document.body.classList.contains("tema-alternativo");

    localStorage.setItem("tema", ativo ? "alternativo" : "padrao");

    mostrarMensagem(
        ativo ? "Destaque ativado." : "Destaque desativado."
    );
});


// Guardar busca durante a sessão
campoBusca.addEventListener("input", () => {
    sessionStorage.setItem("termoBusca", campoBusca.value);
    aplicarFiltros();
});


// Guardar filtro durante a sessão
filtroArea.addEventListener("change", () => {
    sessionStorage.setItem("filtroAtual", filtroArea.value);
    aplicarFiltros();
});


// Limpar busca e filtro
btnLimpar.addEventListener("click", () => {
    campoBusca.value = "";
    filtroArea.value = "todos";

    sessionStorage.removeItem("termoBusca");
    sessionStorage.removeItem("filtroAtual");

    aplicarFiltros();
    campoBusca.focus();
});


// Cadastrar novo curso
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const area = campoArea.value;

    if (!nome || !area) {
        mostrarMensagem("Preencha o nome e a área do curso.", "erro");
        return;
    }

    const novoCurso = {
        id: Date.now(),
        nome: nome,
        area: area,
        descricao: `Curso de ${NOMES_AREA[area]} cadastrado pelo formulário.`
    };

    cursos.push(novoCurso);

    salvarCursos(cursos);
    renderizarCursos(cursos);

    campoNome.value = "";
    campoArea.value = "";

    mostrarMensagem(`Curso "${nome}" cadastrado!`, "sucesso");
});


// Ações dos botões dos cartões (delegação de eventos)
lista.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");

    if (!botao) {
        return;
    }

    const card = botao.closest(".card-curso");

    if (!card) {
        return;
    }

    // Mostrar ou esconder detalhes
    if (botao.dataset.acao === "detalhes") {
        const detalhes = card.querySelector(".detalhes");

        detalhes.classList.toggle("oculto");

        botao.textContent = detalhes.classList.contains("oculto")
            ? "Ver detalhes"
            : "Ocultar detalhes";
    }

    // Remover curso
    if (botao.dataset.acao === "remover") {
        const id = Number(card.dataset.id);
        const nome = card.querySelector("h2").textContent;

        cursos = cursos.filter((curso) => curso.id !== id);

        salvarCursos(cursos);
        renderizarCursos(cursos);

        mostrarMensagem(`Curso "${nome}" removido.`, "sucesso");
    }
});
