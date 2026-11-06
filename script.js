const { createElement } = require("react");

const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const pergunta1 = [
  {
    enunciado: "Seu texto da pergunta aqui",
    alternativas: [
        {
            texto: "Texto da alternativa 1",
            afirmacao: "Afirmação da alternativa 1"
        },
        {
            texto: "Texto da alternativa 2",
            afirmacao: "Afirmação da alternativa 2"
        }
    ]
},
  {
    enunciado: "Seu texto da pergunta aqui",
    alternativas: [
        {
            texto: "Texto da alternativa 1",
            afirmacao: "Afirmação da alternativa 1"
        },
        {
            texto: "Texto da alternativa 2",
            afirmacao: "Afirmação da alternativa 2"
        }
    ]
},

  {
    enunciado: "Seu texto da pergunta aqui",
    alternativas: [
        {
            texto: "Texto da alternativa 1",
            afirmacao: "Afirmação da alternativa 1"
        },
        {
            texto: "Texto da alternativa 2",
            afirmacao: "Afirmação da alternativa 2"
        }
    ]
},
    {
    enunciado: "Seu texto da pergunta aqui",
    alternativas: [
        {
            texto: "Texto da alternativa 1",
            afirmacao: "Afirmação da alternativa 1"
        },
        {
            texto: "Texto da alternativa 2",
            afirmacao: "Afirmação da alternativa 2"
        }
    ]
  },
];
   
let atual= 0;
let perguntaAtual;
function mostraPergunta(){
    perguntaAtual = pergunta(atual);
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas){
      const botaoAlternativa = createElement(buttou);
      botaoAlternativa.textContent = alternativa.text;
      botaoAlternativa.addEventListener("click", function() {
       atual++;
       mostraPergunta();
      })
      caixaAlternativas.appendChild(botaoAlternativa);
    }
}


mostraPergunta();