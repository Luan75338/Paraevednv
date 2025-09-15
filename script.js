let messages = [
    "Por favor?", 
    "Me dá uma chance delicia!", 
    "Você tem certeza?", 
    "Pense bem, Timon não tem eu!", 
    "Você pode se arrepender!", 
    "Última chance!", 
    "Por favorzinho?", 
    "Não parta meu coração 💔"
];

let noCount = 0;
let noButton = document.getElementById("no");
let yesButton = document.getElementById("yes");
let messageText = document.getElementById("message");

noButton.addEventListener("click", rejeitarPedido);
yesButton.addEventListener("click", aceitarPedido);

function rejeitarPedido() {
    if (noCount < messages.length) {
        messageText.innerText = messages[noCount];
        noCount++;
        noButton.style.transform = `scale(${1 - noCount * 0.1})`;
        yesButton.style.transform = `scale(${1 + noCount * 0.1})`;
    }
    if (noCount === messages.length) {
        noButton.style.display = "none";
    }
}

function aceitarPedido() {
    document.getElementById("valentine").innerHTML = `
        <img src="https://media1.tenor.com/m/aEWN44So2ckAAAAC/kiss-kisses.gif" class="gif">
        <div class="question">SABIA! EU TE AMO MUITO ❤️</div>
    `;
    soltarConfete();
    chuvaDeCorações();
}

function soltarConfete() {
    var duracao = 3 * 1000;
    var fim = Date.now() + duracao;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < fim) {
            requestAnimationFrame(frame);
        }
    })();
}

function chuvaDeCorações() {
    const heartContainer = document.getElementById("heart-container");
    setInterval(() => {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}