const abrirBtn = document.getElementById("abrirBtn");

const intro = document.getElementById("intro");

const conteudo = document.getElementById("conteudo");

const musica = document.getElementById("musica");

const textoDigitando = document.getElementById("textoDigitando");

const frase = document.getElementById("frase");


// TEXTO PRINCIPAL
const mensagem =
"Mãe, obrigado por tudo que você faz por mim. Você é minha inspiração, minha força, meu maior exemplo e a pessoa mais importante da minha vida. Eu te amo infinitamente ❤️";


// ABRIR SURPRESA
abrirBtn.addEventListener("click", () => {

    intro.style.display = "none";

    conteudo.classList.remove("escondido");

    musica.play();

    digitarTexto();
});


// EFEITO DIGITAÇÃO
let i = 0;

function digitarTexto(){

    if(i < mensagem.length){

        textoDigitando.innerHTML += mensagem.charAt(i);

        i++;

        setTimeout(digitarTexto, 45);
    }
}


// FRASES
const frases = [

    "❤️ Você é meu maior presente ❤️",

    "🌸 Obrigado por existir 🌸",

    "✨ Seu amor ilumina minha vida ✨",

    "💖 Você é a melhor mãe do mundo 💖",

    "🌷 Eu te amo infinitamente 🌷"
];

let indice = 0;

function trocarFrase(){

    frase.innerHTML = frases[indice];

    indice++;

    if(indice >= frases.length){

        indice = 0;
    }
}

trocarFrase();

setInterval(trocarFrase, 3000);


// CORAÇÕES
function criarCoracao(){

    const coracao = document.createElement("div");

    coracao.classList.add("coracao");

    coracao.innerHTML = "❤";

    coracao.style.left = Math.random() * 100 + "vw";

    coracao.style.fontSize =
    Math.random() * 25 + 20 + "px";

    coracao.style.animationDuration =
    Math.random() * 3 + 2 + "s";

    document.body.appendChild(coracao);

    setTimeout(() => {

        coracao.remove();

    }, 5000);
}

setInterval(criarCoracao, 250);