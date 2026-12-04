const $ = (s) => document.querySelector(s);

const caixaPrincipal = $(".caixa-principal");
const caixaPerguntas = $(".caixa-perguntas");
const caixaAlternativas = $(".caixa-alternativas");
const caixaResultados = $(".texto-resultado");
const caixaStatus = $("#status");
const caixaPontos = $("#pontos");
const botaoContinuar = $("#botao-continuar");
const campoFala = $("#fala");
const textoFala = $("#texto-fala");
const nomeFala = $("#nome-fala");

// CONSTANTES

const ATRIBUTO_INICIAL = 10;
const PONTOS_INICIAIS = 5;
const PONTOS_POR_VITORIA = 5;
const BONUS_REPESCAGEM = 8;
const CHANCE_MIN = 5;
const CHANCE_MAX = 95;
const VELOCIDADE_DIGITACAO = 26;
const QTD_ELIMINADOS = 5;
const COLOCACAO_ETAPA = [150, 40, 1];

const ATRIBUTOS = ["chute", "velocidade", "drible", "defesa", "visao", "ego"];

const COR_ATRIBUTO = {
    chute: "#ffd84d", velocidade: "#4dff9a", drible: "#ff9a3c",
    defesa: "#43aaff", visao: "#c77dff", ego: "#ff7a1a"
};

// PERSONAGENS (para usar foto real: foto: "imagens/ego.png")

const PERSONAGENS = {
    ego:      { nome: "Jinpachi Ego", cor: "#e8b800", cabelo: "#222222", foto: "" },
    voce:     { nome: "Você (nº 299)", cor: "#43c7ff", cabelo: "#2b2b2b", foto: "" },
    isagi:    { nome: "Isagi", cor: "#1688e8", cabelo: "#151515", foto: "" },
    bachira:  { nome: "Bachira", cor: "#ff9a3c", cabelo: "#2a2a2a", foto: "" },
    kunigami: { nome: "Kunigami", cor: "#8a9bb0", cabelo: "#4a3a2a", foto: "" },
    barou:    { nome: "Barou", cor: "#c0392b", cabelo: "#dcdcdc", foto: "" },
    goleiro:  { nome: "Goleiro", cor: "#2ecc71", cabelo: "#554433", foto: "" },
    rival:    { nome: "Rival", cor: "#7f8c8d", cabelo: "#333333", foto: "" },
    raichi:   { nome: "Raichi", cor: "#9b59b6", cabelo: "#e8e8e8", foto: "" },
    gagamaru: { nome: "Gagamaru", cor: "#e67e22", cabelo: "#222222", foto: "" },
    otoya:    { nome: "Otoya", cor: "#16a085", cabelo: "#111111", foto: "" },
    niko:     { nome: "Niko", cor: "#e91e63", cabelo: "#e8d66b", foto: "" },
    kurona:   { nome: "Kurona", cor: "#34495e", cabelo: "#7a3b9a", foto: "" },
    yukimiya: { nome: "Yukimiya", cor: "#f1c40f", cabelo: "#66aa44", foto: "" },
    chigiri:  { nome: "Chigiri", cor: "#e74c3c", cabelo: "#b03a2e", foto: "" },
    nagi:     { nome: "Nagi", cor: "#bdc3c7", cabelo: "#eeeeee", foto: "" },
    reo:      { nome: "Reo", cor: "#8e44ad", cabelo: "#a06ad0", foto: "" }
};

const ELIMINAVEIS = ["raichi", "gagamaru", "otoya", "niko", "kurona", "yukimiya", "chigiri", "nagi", "reo"];

// HISTÓRIA

const FALAS_INTRO = [
    ["ego", "O Japão perdeu mais uma Copa do Mundo. A Federação cansou de perder e me deu carta branca. Eu sou Jinpachi Ego."],
    ["ego", "Trezentos atacantes, uma instalação chamada Blue Lock e um único objetivo: criar o centroavante que vai levar o Japão ao título mundial."],
    ["ego", "Só um atacante será escolhido. Todos os outros serão eliminados, e quem sair daqui nunca mais vestirá a camisa da seleção."],
    ["ego", "O futebol japonês precisa de um egoísta. Alguém que veja o gol antes do time e queira devorar todos os rivais."],
    ["voce", "Número 299. Ninguém aqui sabe o meu nome. Mas, se o Ego quer um egoísta, vai ter que me ver jogar."]
];

const ETAPAS = [
    {
        nome: "Primeira Seleção",
        intro: [
            ["ego", "Primeira Seleção. Trezentos atacantes, dezenas de partidas ao mesmo tempo. A regra é uma só: quem marca, avança."],
            ["voce", "Não vou ser coadjuvante. Se a bola chegar em mim, o gol é meu."]
        ],
        perguntas: [
            {
                cena: { voce: [120, 62], bola: [126, 64], isagi: [140, 30], goleiro: [172, 54] },
                falas: [
                    ["ego", "Seu time está atacando, e a bola acabou de chegar aos seus pés."],
                    ["isagi", "Estou livre pela direita! Mas, se você fizer o gol, não vou reclamar."]
                ],
                enunciado: "Você domina a bola na entrada da área. O goleiro está adiantado e Isagi está livre. Finalizar ou servir?",
                alternativas: [
                    { texto: "Finalizar por cima do goleiro", atributo: "chute", chanceBase: 50 },
                    { texto: "Servir Isagi, livre na direita", atributo: "visao", chanceBase: 50 }
                ]
            },
            {
                cena: { voce: [50, 62], kunigami: [115, 40], rival: [95, 84] },
                falas: [
                    ["ego", "Segundo teste: pega-pega. Você é o pegador. Se terminar o tempo sem tocar em ninguém, está eliminado."]
                ],
                enunciado: "Você é o pegador e precisa tocar em alguém antes do tempo acabar. Quem você persegue?",
                alternativas: [
                    { texto: "O mais veloz: arriscado, mas impressiona", atributo: "velocidade", chanceBase: 45 },
                    { texto: "O mais lento: fácil, mas o tempo é curto", atributo: "velocidade", chanceBase: 60 }
                ]
            }
        ],
        vitoria: [
            ["ego", "A Primeira Seleção terminou. Cem atacantes ficaram pelo caminho. Quem sobrou entendeu que ninguém aqui é seu amigo."]
        ]
    },
    {
        nome: "Segunda Seleção",
        intro: [
            ["ego", "Segunda Seleção. Cada time precisa de um líder para escolher os companheiros. Você venceu a primeira fase, então o seu nome está na lista."],
            ["voce", "Ótimo. Eu escolho quem me serve, e não o contrário."]
        ],
        perguntas: [
            {
                cena: { voce: [100, 60], bola: [106, 62], bachira: [60, 38], kunigami: [60, 82] },
                falas: [
                    ["bachira", "Me escolhe! Ninguém consegue tirar a bola de mim!"],
                    ["kunigami", "Meu chute é limpo e forte. Monte o time ao redor dele."],
                    ["ego", "Escolher é só metade. Depois você precisa executar a jogada que o parceiro espera. Se falhar, o time inteiro cai."]
                ],
                enunciado: "Você precisa escolher o parceiro do seu time. Bachira dribla qualquer um, Kunigami chuta com precisão. Quem você escolhe?",
                alternativas: [
                    { texto: "Escolher Bachira e abrir caminho no drible", atributo: "drible", chanceBase: 55 },
                    { texto: "Escolher Kunigami e preparar o chute", atributo: "chute", chanceBase: 55 }
                ]
            },
            {
                cena: { voce: [112, 60], bola: [118, 62], rival: [138, 55], goleiro: [172, 54] },
                falas: [
                    ["ego", "Segundo tempo. Seu time perde por 1 a 0, e a bola sobrou nos seus pés."]
                ],
                enunciado: "Seu time perde por 1 a 0. Um marcador fecha o seu caminho e o goleiro está atento. Como você empata?",
                alternativas: [
                    { texto: "Driblar o marcador e entrar na área", atributo: "drible", chanceBase: 50 },
                    { texto: "Chutar de longe, antes que ele chegue", atributo: "chute", chanceBase: 45 }
                ]
            }
        ],
        vitoria: [
            ["ego", "Seu time venceu. Você escolheu bem... ou teve sorte. Agora vem o que importa: a Neo Egoist League."]
        ]
    },
    {
        nome: "Neo Egoist League",
        intro: [
            ["ego", "Neo Egoist League. Aqui jogam os melhores do Blue Lock, uns contra os outros. O vencedor fica com a vaga e o perdedor, com a eliminação."],
            ["barou", "Eu sou o rei deste campo. Quem tocar na minha bola vira comida."]
        ],
        perguntas: [
            {
                cena: { voce: [80, 60], barou: [130, 60], bola: [124, 62], isagi: [100, 30] },
                falas: [
                    ["ego", "Barou ganhou a bola no meio-campo e avança. Só você está entre ele e o gol."],
                    ["barou", "Sai da frente, nº 299!"]
                ],
                enunciado: "Barou avança com a bola e só você está entre ele e o gol. Como você reage?",
                alternativas: [
                    { texto: "Fechar o espaço e desarmar", atributo: "defesa", chanceBase: 55 },
                    { texto: "Recuar e esperar o erro para o contra-ataque", atributo: "visao", chanceBase: 55 }
                ]
            },
            {
                cena: { voce: [100, 60], barou: [132, 50], isagi: [132, 74], bola: [118, 60], goleiro: [172, 54] },
                falas: [
                    ["ego", "Último lance da Neo Egoist League. Empate no fim: um único gol decide quem fica."]
                ],
                enunciado: "A bola sobra livre na área e Barou também corre atrás dela. Quem chegar primeiro, marca. O que você faz?",
                alternativas: [
                    { texto: "Impor seu ego e ir sozinho até o gol", atributo: "ego", chanceBase: 45 },
                    { texto: "Disparar na frente dele e tocar de primeira", atributo: "velocidade", chanceBase: 50 }
                ]
            }
        ],
        vitoria: [
            ["ego", "Você devorou todos os seus rivais. A partir de hoje, você é o centroavante do Japão."],
            ["voce", "Agora o mundo vai ter que aprender o meu nome."]
        ]
    }
];

const EXPERIMENTOS = [
    {
        nome: "Experimento 1: Chuva de Bolas",
        falas: [
            ["ego", "Experimento 1: Chuva de Bolas. Canhões disparam sem parar, e quem não reagir leva a bola na cara."]
        ],
        enunciado: "Os canhões disparam contra você e os outros cinco. Como você sobrevive?",
        eliminam: 2,
        alternativas: [
            { texto: "Correr entre as bolas", atributo: "velocidade", chanceBase: 55 },
            { texto: "Dominar as bolas e devolver", atributo: "drible", chanceBase: 55 }
        ]
    },
    {
        nome: "Experimento 2: O Espelho do Ego",
        falas: [
            ["ego", "Experimento 2: O Espelho. Uma cópia sua, sem medo e sem limites, joga contra você. Quem não vencer o próprio ego será apagado."]
        ],
        enunciado: "Sua cópia avança com a bola. Para derrotá-la, você precisa...",
        eliminam: 2,
        alternativas: [
            { texto: "Atacar com tudo, sem recuar", atributo: "ego", chanceBase: 55 },
            { texto: "Ler o movimento e antecipar", atributo: "visao", chanceBase: 55 }
        ]
    },
    {
        nome: "Experimento Final: A Sombra de Noa",
        falas: [
            ["ego", "Experimento final. Restam dois. A sombra de Noel Noa, o melhor atacante do mundo, vai testar quem merece sair."]
        ],
        enunciado: "Só resta um rival. A bola está no meio, entre você e ele. Quem tocar nela primeiro, fica.",
        eliminam: 1,
        alternativas: [
            { texto: "Chutar de longe, sem pensar", atributo: "chute", chanceBase: 50 },
            { texto: "Driblar e entrar na área", atributo: "drible", chanceBase: 50 }
        ]
    }
];

// ESTADO

let jogador, pontosDisponiveis, etapaAtual, perguntaAtual, ultimoSucesso;
let colocacao, gols, assistencias, talento;
let modo, candidatos, repescagemUsada;
let ocupado, pularDigitacao;

function resetarEstado() {
    jogador = Object.fromEntries(ATRIBUTOS.map((a) => [a, ATRIBUTO_INICIAL]));
    pontosDisponiveis = PONTOS_INICIAIS;
    etapaAtual = 0;
    perguntaAtual = 0;
    ultimoSucesso = null;
    colocacao = 299;
    gols = 0;
    assistencias = 0;
    talento = "Desconhecido";
    modo = "normal";
    candidatos = [];
    repescagemUsada = false;
    ocupado = false;
}

const etapa = () => ETAPAS[etapaAtual];
const sequencia = () => (modo === "repescagem" ? EXPERIMENTOS : etapa().perguntas);

// AUXILIARES

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const capitalizar = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const rand = (a, b) => a + Math.random() * (b - a);
const listar = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " e " + a[a.length - 1] : a[0]);

function criarBotao(texto, aoClicar, desabilitado = false) {
    const botao = document.createElement("button");
    botao.textContent = texto;
    botao.disabled = desabilitado;
    botao.addEventListener("click", aoClicar);
    return botao;
}

function definirBotoes(...botoes) {
    botoes.forEach((b, i) => (b.style.animationDelay = `${i * 80}ms`));
    caixaAlternativas.replaceChildren(...botoes);
}

function mostrarContinuar(visivel) {
    botaoContinuar.style.display = visivel ? "block" : "none";
    botaoContinuar.textContent = "CONTINUAR";
}

document.addEventListener("click", (e) => {
    const botao = e.target.closest("button");
    if (!botao || botao.disabled) return;
    botao.classList.remove("clicado");
    void botao.offsetWidth;
    botao.classList.add("clicado");
    botao.addEventListener("animationend", () => botao.classList.remove("clicado"), { once: true });
});

// DIGITAÇÃO (clique no texto para pular)

caixaPerguntas.addEventListener("click", () => (pularDigitacao = true));
textoFala.addEventListener("click", () => (pularDigitacao = true));

async function digitar(elemento, texto) {
    pularDigitacao = false;
    elemento.textContent = "";
    elemento.classList.add("digitando");
    for (const letra of texto) {
        if (pularDigitacao) {
            elemento.textContent = texto;
            break;
        }
        elemento.textContent += letra;
        await esperar(VELOCIDADE_DIGITACAO);
    }
    elemento.classList.remove("digitando");
}

// RETRATO EM PIXEL

const retrato = $("#avatar");
const rg = retrato.getContext("2d");
const retratoFoto = $("#avatar-foto");

const ROSTO = [
    "...HHHHHH...",
    "..HHHHHHHH..",
    ".HHHHHHHHHH.",
    ".HHSSSSSSHH.",
    ".HSSSSSSSSH.",
    ".HSKKSSKKSH.",
    ".HSSSSSSSSH.",
    "..SSSSSSSS..",
    "..SSSRRSSS..",
    "...SSSSSS...",
    ".CCCCCCCCCC.",
    "CCCCCCCCCCCC"
];

function desenharRetrato(p) {
    if (p.foto) {
        retratoFoto.src = p.foto;
        retratoFoto.style.display = "block";
        retrato.style.display = "none";
        return;
    }
    retratoFoto.style.display = "none";
    retrato.style.display = "block";
    rg.clearRect(0, 0, 12, 12);
    const cores = { H: p.cabelo, S: "#f1c9a0", K: "#111111", R: "#b4504e", C: p.cor };
    ROSTO.forEach((linha, y) =>
        [...linha].forEach((c, x) => {
            if (c === ".") return;
            rg.fillStyle = cores[c];
            rg.fillRect(x, y, 1, 1);
        })
    );
}

function proximo() {
    return new Promise((resolve) => {
        definirBotoes(criarBotao("▶ PRÓXIMO", () => {
            definirBotoes();
            resolve();
        }));
    });
}

async function falas(dialogo) {
    campoFala.style.display = "flex";
    for (const [quem, texto] of dialogo) {
        const p = PERSONAGENS[quem];
        nomeFala.textContent = p.nome;
        desenharRetrato(p);
        await digitar(textoFala, texto);
        await proximo();
    }
    campoFala.style.display = "none";
}

// CAMPO EM PIXEL

const cv = $("#campo");
const g = cv.getContext("2d");
const W = cv.width;
const H = cv.height;

let atores = {};
let efeitos = [];
let ambiente = "lab";
let quadro = 0;

const CORPO = [
    "..HHHH..",
    ".HHHHHH.",
    ".HSSSSH.",
    ".SSSSSS.",
    "..SSSS..",
    ".CCCCCC.",
    "SCCCCCCS",
    ".CCCCCC."
];
const PERNAS = [
    [".PP..PP.", ".B....B."],
    [".PP..PP.", "..B..B.."]
];

function cena(posicoes) {
    for (const [id, [x, y]] of Object.entries(posicoes)) {
        atores[id] ??= { x, y };
        atores[id].alvoX = x;
        atores[id].alvoY = y;
        atores[id].queda = 0;
    }
    for (const id in atores) if (!(id in posicoes)) delete atores[id];
}

function cenaRepescagem(comEgo = true) {
    ambiente = "lab";
    const ids = ["voce", ...candidatos];
    const pos = {};
    ids.forEach((id, i) => {
        const x = ids.length === 1 ? W / 2 : 24 + (i * (W - 48)) / (ids.length - 1);
        pos[id] = [x, 78 + (i % 2) * 12];
    });
    if (comEgo) pos.ego = [W / 2, 34];
    cena(pos);
}

function faisca(x, y, cor, n = 12, vel = 2, grav = 0.08) {
    for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = Math.random() * vel;
        efeitos.push({ t: "p", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: grav, vida: rand(18, 34), cor });
    }
}
const anel = (x, y, cor, r = 3) => efeitos.push({ t: "r", x, y, r, vida: 18, cor });
const linha = (x1, y1, x2, y2, cor, vida = 14) => efeitos.push({ t: "l", x1, y1, x2, y2, vida, cor });

function garantirBola() {
    const e = atores.voce;
    return (atores.bola ??= { x: e.x + 5, y: e.y, alvoX: e.x + 5, alvoY: e.y, d0: 1, arco: 0 });
}

function chutarBola(x, y, arco = 10) {
    const b = garantirBola();
    b.alvoX = x;
    b.alvoY = y;
    b.arco = arco;
    b.d0 = Math.hypot(x - b.x, y - b.y) || 1;
}

function habilidade(attr, ok) {
    const e = atores.voce;
    if (!e) return;
    const cor = ok ? COR_ATRIBUTO[attr] : "#ff5c5c";
    const cx = e.x;
    const cy = e.y - 5;

    if (!ok) {
        faisca(cx, cy, cor, 14);
        anel(cx, cy, cor);
        chutarBola(cx - 18, cy + 8, 6);
        return;
    }

    switch (attr) {
        case "chute":
            chutarBola(W - 9, H / 2 + rand(-8, 8), 12);
            for (let i = 0; i < 5; i++) linha(cx, cy + 4 + i, cx + 30, cy + 4 + i, cor, 12);
            faisca(cx, cy, cor, 16, 2.5);
            break;
        case "velocidade":
            for (let i = 0; i < 7; i++) {
                const y = cy + (i - 3) * 2;
                linha(cx - 8 - rand(0, 22), y, cx - 6, y, cor, 16);
            }
            e.alvoX = Math.min(W - 24, e.alvoX + 16);
            break;
        case "drible":
            for (let i = 0; i < 4; i++) faisca(cx - i * 6, cy + (i % 2 ? 6 : -6), cor, 5, 1);
            e.alvoX = Math.min(W - 24, e.alvoX + 12);
            break;
        case "defesa":
            anel(cx, cy, cor, 4);
            anel(cx, cy, cor, 10);
            anel(cx, cy, cor, 16);
            break;
        case "visao": {
            const alvo = Object.entries(atores).find(
                ([id, a]) => !["bola", "voce", "goleiro", "ego"].includes(id) && !a.queda
            );
            if (alvo) {
                const [, t] = alvo;
                linha(cx, cy, t.x, t.y - 5, cor, 40);
                anel(t.x, t.y - 5, cor);
                chutarBola(t.x + 2, t.y, 8);
            } else {
                faisca(cx, cy, cor, 14);
            }
            break;
        }
        case "ego":
            for (let i = 0; i < 36; i++) {
                efeitos.push({
                    t: "p", x: cx + rand(-6, 6), y: cy + 8,
                    vx: rand(-0.5, 0.5), vy: rand(-3, -1), g: -0.02,
                    vida: rand(30, 45), cor: i % 2 ? "#ffd84d" : "#ff7a1a"
                });
            }
            anel(cx, cy, cor, 4);
            anel(cx, cy, "#ffd84d", 10);
            break;
    }
}

function derrubar(n) {
    const caem = [...candidatos].sort(() => Math.random() - 0.5).slice(0, n);
    candidatos = candidatos.filter((id) => !caem.includes(id));
    caem.forEach((id) => {
        const a = atores[id];
        if (!a) return;
        a.queda = 1;
        faisca(a.x, a.y - 5, "#ff5c5c", 12);
    });
    return caem.map((id) => PERSONAGENS[id].nome);
}

function fundoCampo() {
    for (let x = 0; x < W; x += 16) {
        g.fillStyle = (x / 16) % 2 ? "#0f6a35" : "#0d5c2e";
        g.fillRect(x, 0, 16, H);
    }
    g.fillStyle = "#ffffffaa";
    g.fillRect(4, 4, W - 8, 1);
    g.fillRect(4, H - 5, W - 8, 1);
    g.fillRect(4, 4, 1, H - 8);
    g.fillRect(W - 5, 4, 1, H - 8);
    g.fillRect(W / 2, 4, 1, H - 8);
    g.fillRect(W - 40, H / 2 - 24, 1, 48);
    g.fillRect(W - 40, H / 2 - 24, 36, 1);
    g.fillRect(W - 40, H / 2 + 24, 36, 1);
    g.fillRect(W / 2 - 8, H / 2 - 8, 17, 1);
    g.fillRect(W / 2 - 8, H / 2 + 8, 17, 1);
    g.fillRect(W / 2 - 8, H / 2 - 8, 1, 17);
    g.fillRect(W / 2 + 8, H / 2 - 8, 1, 17);
    for (let y = 0; y < 28; y += 2) {
        for (let x = 0; x < 6; x += 2) {
            g.fillStyle = (x + y) % 4 ? "#9aa0a6" : "#d8d8d8";
            g.fillRect(W - 10 + x, H / 2 - 14 + y, 2, 2);
        }
    }
    g.fillStyle = "#fff";
    g.fillRect(W - 11, H / 2 - 15, 7, 1);
    g.fillRect(W - 11, H / 2 + 14, 7, 1);
}

function fundoLab() {
    g.fillStyle = "#141b2d";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#1b2540";
    for (let x = 0; x < W; x += 16) g.fillRect(x, 14, 1, H);
    for (let y = 14; y < H; y += 16) g.fillRect(0, y, W, 1);
    g.fillStyle = "#0a0f1c";
    g.fillRect(0, 0, W, 14);
    for (let x = 6; x < W; x += 24) {
        g.fillStyle = (Math.floor(quadro / 30) + x / 24) % 2 ? "#43aaff" : "#1a3a5c";
        g.fillRect(x, 5, 6, 3);
    }
}

function desenharSprite(x, y, p, passo) {
    const cores = { H: p.cabelo, S: "#f1c9a0", C: p.cor, P: "#222222", B: "#111111" };
    [...CORPO, ...PERNAS[passo]].forEach((l, j) =>
        [...l].forEach((c, i) => {
            if (c === ".") return;
            g.fillStyle = cores[c];
            g.fillRect(Math.round(x) - 4 + i, Math.round(y) - 10 + j, 1, 1);
        })
    );
}

function desenhar() {
    quadro++;
    ambiente === "campo" ? fundoCampo() : fundoLab();

    const ids = Object.keys(atores)
        .filter((id) => id !== "bola")
        .sort((a, b) => atores[a].y - atores[b].y);

    for (const id in atores) {
        const a = atores[id];
        const v = id === "bola" ? 0.12 : 0.07;
        const dx = a.alvoX - a.x;
        const dy = a.alvoY - a.y;
        a.x += dx * v;
        a.y += dy * v;
        a.mov = Math.hypot(dx, dy) > 1;
        if (id === "bola") {
            const prog = 1 - Math.min(1, Math.hypot(dx, dy) / (a.d0 || 1));
            a.z = (a.arco || 0) * Math.sin(Math.PI * prog);
        }
        if (a.queda) a.queda++;
    }

    for (const id of ids) {
        const a = atores[id];
        if (a.queda > 45) {
            delete atores[id];
            continue;
        }
        if (a.queda) g.globalAlpha = 1 - a.queda / 45;
        const passo = a.mov ? (quadro >> 3) & 1 : 0;
        desenharSprite(a.x, a.y + a.queda * 0.2, PERSONAGENS[id], passo);
        g.globalAlpha = 1;
        if (id === "voce") {
            const b = (quadro >> 4) & 1;
            g.fillStyle = "#ffd84d";
            g.fillRect(a.x - 1, a.y - 17 - b, 3, 1);
            g.fillRect(a.x, a.y - 16 - b, 1, 1);
        }
    }

    const bola = atores.bola;
    if (bola) {
        g.fillStyle = "#00000066";
        g.fillRect(Math.round(bola.x) - 1, Math.round(bola.y), 3, 1);
        const by = Math.round(bola.y - 3 - (bola.z || 0));
        g.fillStyle = "#fff";
        g.fillRect(Math.round(bola.x) - 1, by, 3, 3);
        g.fillStyle = "#111";
        g.fillRect(Math.round(bola.x), by + 1, 1, 1);
    }

    efeitos = efeitos.filter((o) => --o.vida > 0);
    for (const o of efeitos) {
        g.globalAlpha = Math.min(1, o.vida / 12);
        if (o.t === "p") {
            o.x += o.vx;
            o.y += o.vy;
            o.vy += o.g;
            g.fillStyle = o.cor;
            g.fillRect(Math.round(o.x), Math.round(o.y), 1, 1);
        } else if (o.t === "r") {
            o.r += 1;
            g.strokeStyle = o.cor;
            g.lineWidth = 1;
            g.strokeRect(Math.round(o.x - o.r) + 0.5, Math.round(o.y - o.r) + 0.5, o.r * 2, o.r * 2);
        } else {
            g.fillStyle = o.cor;
            const n = Math.max(Math.abs(o.x2 - o.x1), Math.abs(o.y2 - o.y1)) || 1;
            for (let i = 0; i <= n; i++) {
                g.fillRect(
                    Math.round(o.x1 + ((o.x2 - o.x1) * i) / n),
                    Math.round(o.y1 + ((o.y2 - o.y1) * i) / n),
                    1, 1
                );
            }
        }
    }
    g.globalAlpha = 1;
    requestAnimationFrame(desenhar);
}

// CURSOR DE BOLA + EFEITO DE CHUTE NO CLIQUE

function criarBolaCanvas() {
    const c = document.createElement("canvas");
    c.width = c.height = 8;
    const k = c.getContext("2d");
    ["..KKKK..", ".KWWWWK.", "KWWKKWWK", "KWKKKKWK", "KWWKKWWK", "KWWWWWWK", ".KWWWWK.", "..KKKK.."]
        .forEach((l, y) =>
            [...l].forEach((ch, x) => {
                if (ch === ".") return;
                k.fillStyle = ch === "K" ? "#111" : "#fff";
                k.fillRect(x, y, 1, 1);
            })
        );
    return c;
}

const BOLA_PIXEL = criarBolaCanvas();
const cursor = $("#cursor");
cursor.style.backgroundImage = `url(${BOLA_PIXEL.toDataURL()})`;

const fxCanvas = $("#fx");
const fx = fxCanvas.getContext("2d");
let toques = [];

function ajustarFx() {
    fxCanvas.width = innerWidth;
    fxCanvas.height = innerHeight;
}
addEventListener("resize", ajustarFx);
ajustarFx();

document.addEventListener("pointermove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    cursor.style.opacity = 1;
});

document.addEventListener("pointerdown", (e) => {
    cursor.classList.remove("chutando");
    void cursor.offsetWidth;
    cursor.classList.add("chutando");

    const { clientX: x, clientY: y } = e;
    const cores = ["#ffffff", "#ffd84d", "#43aaff"];
    for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 2 + Math.random() * 4;
        toques.push({ t: "p", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, vida: 22 + Math.random() * 10, cor: cores[i % 3] });
    }
    toques.push({ t: "r", x, y, r: 4, vida: 16 });
    toques.push({ t: "b", x, y, vx: (Math.random() - 0.5) * 9, vy: -7 - Math.random() * 4, vida: 70 });
    toques.push({ t: "x", x, y: y - 20, vida: 28, txt: ["POW!", "BAM!", "CHUTE!"][Math.floor(Math.random() * 3)] });
});

function loopFx() {
    fx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fx.imageSmoothingEnabled = false;
    toques = toques.filter((o) => --o.vida > 0);
    for (const o of toques) {
        if (o.t === "p") {
            o.x += o.vx;
            o.y += o.vy;
            o.vy += 0.3;
            fx.globalAlpha = Math.min(1, o.vida / 14);
            fx.fillStyle = o.cor;
            fx.fillRect(Math.round(o.x), Math.round(o.y), 4, 4);
        } else if (o.t === "r") {
            o.r += 3;
            fx.globalAlpha = o.vida / 16;
            fx.strokeStyle = "#fff";
            fx.lineWidth = 3;
            fx.strokeRect(o.x - o.r, o.y - o.r, o.r * 2, o.r * 2);
        } else if (o.t === "b") {
            o.x += o.vx;
            o.y += o.vy;
            o.vy += 0.5;
            if (o.y > fxCanvas.height - 16) {
                o.y = fxCanvas.height - 16;
                o.vy *= -0.6;
            }
            fx.globalAlpha = Math.min(1, o.vida / 20);
            fx.drawImage(BOLA_PIXEL, Math.round(o.x), Math.round(o.y), 16, 16);
        } else {
            o.y -= 1;
            fx.globalAlpha = Math.min(1, o.vida / 12);
            fx.fillStyle = "#ffd84d";
            fx.font = "14px 'Press Start 2P', monospace";
            fx.fillText(o.txt, o.x - 24, o.y);
        }
    }
    fx.globalAlpha = 1;
    requestAnimationFrame(loopFx);
}

// PERFIL E STATUS

function atualizarPerfil() {
    $("#colocacao").textContent = `${colocacao}º`;
    $("#gols").textContent = gols;
    $("#assistencias").textContent = assistencias;
    $("#talento").textContent = talento;
}

function mostrarStatus() {
    caixaStatus.innerHTML = ATRIBUTOS.map((a) => `
        <div class="status-item">
            <span>${capitalizar(a)}</span>
            <strong>${jogador[a]}</strong>
        </div>
    `).join("");
    caixaPontos.textContent = `Pontos disponíveis: ${pontosDisponiveis}`;
    atualizarPerfil();
}

function atualizarFase() {
    $("#fase").textContent =
        modo === "repescagem"
            ? `PROJETO NOA — EXPERIMENTO ${perguntaAtual + 1}/${EXPERIMENTOS.length}`
            : `${etapa().nome.toUpperCase()} — LANCE ${perguntaAtual + 1}/${etapa().perguntas.length}`;
}

// INTRODUÇÃO

async function mostrarIntroducao() {
    mostrarStatus();
    $("#fase").textContent = "O PROJETO";
    ambiente = "lab";
    cena({ ego: [96, 34], voce: [96, 86], isagi: [58, 84], bachira: [134, 84], kunigami: [28, 88] });
    await falas(FALAS_INTRO);
    mostrarPreparacao();
}

// PREPARAÇÃO

function mostrarPreparacao() {
    mostrarStatus();
    ambiente = "campo";
    cena({ voce: [120, 62], bola: [126, 64] });

    $("#fase").textContent = etapa().nome.toUpperCase();
    caixaPerguntas.textContent = "PREPARAÇÃO";
    caixaResultados.textContent = "Cada ponto investido vira uma arma em campo. Distribua com cuidado.";

    const botoes = ATRIBUTOS.map((atributo) =>
        criarBotao(`${capitalizar(atributo)} (+1)`, () => {
            if (pontosDisponiveis <= 0) return;
            jogador[atributo]++;
            pontosDisponiveis--;
            mostrarPreparacao();
        }, pontosDisponiveis <= 0)
    );

    definirBotoes(...botoes, criarBotao("ENTRAR NA PARTIDA", iniciarEtapa));
    mostrarContinuar(false);
}

async function iniciarEtapa() {
    perguntaAtual = 0;
    definirBotoes();
    caixaResultados.innerHTML = "";
    caixaPerguntas.textContent = "";
    await falas(etapa().intro);
    mostrarPergunta();
}

// PERGUNTAS

async function mostrarPergunta() {
    const p = sequencia()[perguntaAtual];
    mostrarStatus();
    atualizarFase();
    caixaResultados.innerHTML = "";
    caixaPerguntas.textContent = "";
    mostrarContinuar(false);
    definirBotoes();

    if (modo === "repescagem") {
        cenaRepescagem();
    } else {
        ambiente = "campo";
        cena(p.cena);
    }

    await falas(p.falas);
    await digitar(caixaPerguntas, p.enunciado);

    definirBotoes(...p.alternativas.map((alt) => criarBotao(alt.texto, () => realizarJogada(alt))));
}

// DADO D100

async function animarDado(valorFinal) {
    const dado = document.createElement("div");
    dado.className = "dado rolando";
    caixaResultados.replaceChildren(dado);
    for (let i = 0; i < 14; i++) {
        dado.textContent = Math.floor(Math.random() * 100) + 1;
        await esperar(60 + i * 14);
    }
    dado.textContent = valorFinal;
    dado.classList.replace("rolando", "parou");
    return dado;
}

async function realizarJogada({ atributo, chanceBase }) {
    if (ocupado) return;
    ocupado = true;
    caixaAlternativas.querySelectorAll("button").forEach((b) => (b.disabled = true));

    const p = sequencia()[perguntaAtual];
    const chance = Math.max(CHANCE_MIN, Math.min(CHANCE_MAX, chanceBase + jogador[atributo]));
    const valorDado = Math.floor(Math.random() * 100) + 1;

    let mensagem, classe;
    if (valorDado === 1) {
        ultimoSucesso = true; mensagem = "CRÍTICO POSITIVO!"; classe = "critico";
    } else if (valorDado === 100) {
        ultimoSucesso = false; mensagem = "FALHA CRÍTICA!"; classe = "critico";
    } else {
        ultimoSucesso = valorDado <= chance;
        mensagem = ultimoSucesso ? "SUCESSO!" : "FALHA!";
        classe = ultimoSucesso ? "sucesso" : "falha";
    }

    const dado = await animarDado(valorDado);
    dado.classList.add(ultimoSucesso ? "sucesso" : "falha");
    if (classe === "critico") dado.classList.add("critico");

    habilidade(atributo, ultimoSucesso);

    let extra = "";
    if (ultimoSucesso) {
        if (atributo === "chute") gols++;
        if (atributo === "visao") assistencias++;
        atualizarPerfil();
        if (modo === "repescagem") {
            const caiu = derrubar(p.eliminam);
            extra = `<p class="aparece" style="--i:3">Caíram no experimento: <strong>${listar(caiu)}</strong>.</p>`;
        }
    }

    caixaResultados.insertAdjacentHTML("beforeend", `
        <h2 class="aparece ${classe}" style="--i:0">${mensagem}</h2>
        <p class="aparece" style="--i:1">Chance de sucesso: <strong>${chance}%</strong></p>
        <p class="aparece" style="--i:2">Atributo: <strong>${capitalizar(atributo)}</strong></p>
        ${extra}
    `);

    mostrarContinuar(true);
    ocupado = false;
}

botaoContinuar.addEventListener("click", () => {
    if (ultimoSucesso === null) return;
    if (!ultimoSucesso) return eliminarJogador();
    if (++perguntaAtual >= sequencia().length) {
        return modo === "repescagem" ? sairDaRepescagem() : vencerEtapa();
    }
    mostrarPergunta();
});

// VITÓRIA DA ETAPA

async function vencerEtapa() {
    const e = etapa();
    pontosDisponiveis += PONTOS_POR_VITORIA;
    colocacao = COLOCACAO_ETAPA[etapaAtual];
    ultimoSucesso = null;

    mostrarStatus();
    mostrarContinuar(false);
    definirBotoes();
    caixaResultados.innerHTML = "";
    caixaPerguntas.textContent = "";
    ambiente = "campo";
    cena({ voce: [96, 62] });
    faisca(96, 55, "#ffd84d", 40, 3);

    await falas(e.vitoria);

    if (etapaAtual === ETAPAS.length - 1) return finalDoJogo();

    etapaAtual++;
    await digitar(caixaPerguntas, "VOCÊ SOBREVIVEU!");
    caixaResultados.innerHTML = `
        <h2 class="aparece sucesso" style="--i:0">VITÓRIA!</h2>
        <p class="aparece" style="--i:1">O Ego concedeu ${PONTOS_POR_VITORIA} pontos de evolução.</p>
        <p class="aparece" style="--i:2">Nova posição: <strong>${colocacao}º</strong></p>
    `;
    definirBotoes(criarBotao("PRÓXIMA ETAPA", mostrarPreparacao));
}

async function finalDoJogo() {
    talento = "Atacante nº 1";
    atualizarPerfil();
    faisca(96, 55, "#ffd84d", 60, 3.5);
    await digitar(caixaPerguntas, "VOCÊ É O CENTROAVANTE DO JAPÃO");
    caixaResultados.innerHTML = `
        <h2 class="aparece critico" style="--i:0">CAMPEÃO DO BLUE LOCK!</h2>
        <p class="aparece" style="--i:1">Você sobreviveu a trezentos rivais e devorou todos eles.</p>
        <p class="aparece" style="--i:2">Gols: <strong>${gols}</strong> — Assistências: <strong>${assistencias}</strong></p>
    `;
    definirBotoes(criarBotao("JOGAR DE NOVO", () => {
        resetarEstado();
        mostrarPreparacao();
    }));
}

// ELIMINAÇÃO, REPESCAGEM E PROJETO NOA

async function eliminarJogador() {
    ultimoSucesso = null;
    mostrarContinuar(false);
    definirBotoes();
    caixaResultados.innerHTML = "";
    caixaPerguntas.textContent = "";

    caixaPrincipal.classList.add("tremer");
    caixaPrincipal.addEventListener("animationend", () => caixaPrincipal.classList.remove("tremer"), { once: true });

    if (modo === "normal" && !repescagemUsada) {
        repescagemUsada = true;
        modo = "repescagem";
        candidatos = [...ELIMINAVEIS].sort(() => Math.random() - 0.5).slice(0, QTD_ELIMINADOS);
        cenaRepescagem();
        const nomes = candidatos.map((id) => PERSONAGENS[id].nome);

        await falas([
            ["ego", `Fim da linha, nº 299. Você e mais cinco falharam hoje: ${listar(nomes)}.`],
            ["ego", "Mas o Blue Lock guarda um segredo. Noel Noa, o melhor atacante do mundo, não nasceu assim: foi moldado."],
            ["ego", "O Projeto Noa pega os eliminados e os força a ultrapassar o próprio limite, um experimento atrás do outro. Só um sai vivo. Os outros somem para sempre."],
            ["voce", "Então ainda não acabou. Eu vou ser esse um."]
        ]);

        perguntaAtual = 0;
        mostrarPergunta();
        return;
    }

    const noa = modo === "repescagem";
    await digitar(caixaPerguntas, "FIM DE JOGO");
    caixaResultados.innerHTML = `
        <h2 class="aparece falha" style="--i:0">ELIMINADO PARA SEMPRE!</h2>
        <p class="aparece" style="--i:1">${noa ? "Você não sobreviveu ao Projeto Noa." : `Você caiu na ${etapa().nome}.`}</p>
        <p class="aparece" style="--i:2">O Ego não perdoa os fracos.</p>
    `;
    definirBotoes(criarBotao("TENTAR NOVAMENTE", () => {
        resetarEstado();
        mostrarPreparacao();
    }));
}

async function sairDaRepescagem() {
    modo = "normal";
    ultimoSucesso = null;
    pontosDisponiveis += BONUS_REPESCAGEM;
    talento = "Moldado por Noa";
    mostrarStatus();
    mostrarContinuar(false);
    definirBotoes();
    caixaResultados.innerHTML = "";
    caixaPerguntas.textContent = "";

    candidatos = [];
    cenaRepescagem();
    faisca(96, 80, "#ffd84d", 40, 3);

    await falas([
        ["ego", "Cinco desapareceram. Um saiu. Você deixou de ser apenas o nº 299: agora tem um pedaço de Noa dentro de você."],
        ["voce", "Cada experimento tirou algo de mim... e me deu um ego muito maior."]
    ]);

    await digitar(caixaPerguntas, "VOCÊ SAIU DO PROJETO NOA");
    caixaResultados.innerHTML = `
        <h2 class="aparece critico" style="--i:0">O ÚNICO SOBREVIVENTE!</h2>
        <p class="aparece" style="--i:1">Bônus do Projeto Noa: <strong>+${BONUS_REPESCAGEM} pontos</strong>.</p>
        <p class="aparece" style="--i:2">Você volta à ${etapa().nome}.</p>
    `;
    definirBotoes(criarBotao("VOLTAR PARA A SELEÇÃO", mostrarPreparacao));
}

// COMEÇAR

resetarEstado();
mostrarStatus();
ambiente = "lab";
requestAnimationFrame(desenhar);
requestAnimationFrame(loopFx);

$("#entrar").addEventListener("click", () => {
    $("#portas").classList.add("abrir");
    setTimeout(() => {
        $("#portas").remove();
        mostrarIntroducao();
    }, 1800);
});