// ====== CANVAS ======
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ====== ELEMENTOS UI ======
const restartBtn = document.getElementById("restartBtn");

// ====== VARIÁVEIS GLOBAIS ======
let score = 0;
let gameOver = false;

// Fade
let fadeAlpha = 1;
let fading = true;

// ====== ÁUDIO ======
const musica = new Audio("./assets/musica.mp3");
musica.loop = true;

// ====== CLASSES ======
class Carro {
    constructor() {
        this.w = 90;
        this.h = 40;
        this.x = 100;
        this.y = canvas.height / 2 - this.h / 2;
        this.vida = 5;
        this.img = new Image();
        this.img.src = "./assets/player.png";
    }

    draw() {
        ctx.drawImage(this.img, this.x, this.y, this.w, this.h);
    }
}

class Inimigo {
    constructor(x, y, w, h, img) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.speed = 6 + Math.random() * 3;
        this.img = new Image();
        this.img.src = img;
    }

    update() {
        this.x += this.speed;

        if (this.x > canvas.width + 100) {
            this.x = -Math.random() * 800 - 200;
            this.y = Math.random() * (canvas.height - this.h);
            score++;
        }
    }

    draw() {
        ctx.drawImage(this.img, this.x, this.y, this.w, this.h);
    }
}

// ====== OBJETOS ======
const carro = new Carro();

const inimigos = [
    new Inimigo(-200,  80, 90, 40, "./assets/carro1.png"),
    new Inimigo(-500, 200, 90, 40, "./assets/carro2.png"),
    new Inimigo(-800, 320, 90, 40, "./assets/carro3.png"),
    new Inimigo(-1100,120, 90, 40, "./assets/carro4.png"),
    new Inimigo(-1400,260, 90, 40, "./assets/carro5.png"),
    new Inimigo(-1700,180, 90, 40, "./assets/carro6.png")
];

// ====== CONTROLES TOUCH ======
window.addEventListener("touchmove", e => {
    carro.y = e.touches[0].clientY - carro.h / 2;
    e.preventDefault();
}, { passive: false });

// ====== COLISÃO ======
function colisao(a, b) {
    return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
    );
}

// ====== FADE ======
function fadeIn() {
    if (fadeAlpha > 0) {
        fadeAlpha -= 0.02;
        if (fadeAlpha < 0) fadeAlpha = 0;
    } else {
        fading = false;
    }

    ctx.fillStyle = `rgba(0,0,0,${fadeAlpha})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// ====== RANKING ======
function salvarRanking() {
    const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    ranking.push(score);
    ranking.sort((a, b) => b - a);
    localStorage.setItem("ranking", JSON.stringify(ranking.slice(0, 5)));
}

function desenharRanking() {
    const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    ctx.fillStyle = "#fff";
    ctx.font = "22px Arial";
    ctx.fillText("Ranking:", canvas.width / 2 - 60, 220);

    ranking.forEach((p, i) => {
        ctx.fillText(`${i + 1}º - ${p}`, canvas.width / 2 - 40, 260 + i * 30);
    });
}

// ====== RESET ======
function resetGame() {
    carro.vida = 5;
    score = 0;
    gameOver = false;

    carro.y = canvas.height / 2 - carro.h / 2;

    inimigos.forEach((i, idx) => {
        i.x = -300 * (idx + 1);
        i.y = Math.random() * (canvas.height - i.h);
    });

    fadeAlpha = 1;
    fading = true;

    restartBtn.style.display = "none";
    musica.currentTime = 0;
    musica.play();

    requestAnimationFrame(loop);
}

// ====== BOTÃO ======
restartBtn.addEventListener("touchstart", e => {
    e.preventDefault();
    resetGame();
});

// ====== LOOP ======
function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    carro.draw();

    inimigos.forEach(i => {
        i.update();
        i.draw();

        if (colisao(carro, i)) {
            carro.vida--;
            i.x = -300;
            i.y = Math.random() * (canvas.height - i.h);
        }
    });

    // HUD
    ctx.fillStyle = "#fff";
    ctx.font = "20px Arial";
    ctx.fillText(`Score: ${score}`, 20, 30);
    ctx.fillText(`Vida: ${carro.vida}`, 20, 60);

    // GAME OVER
    if (carro.vida <= 0) {
        gameOver = true;
        musica.pause();
        salvarRanking();

        restartBtn.style.display = "block";

        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "red";
        ctx.font = "48px Arial";
        ctx.fillText("GAME OVER", canvas.width / 2 - 150, 150);

        desenharRanking();
        return;
    }

    if (fading) fadeIn();

    requestAnimationFrame(loop);
}

// ====== START ======
window.addEventListener("touchstart", () => {
    musica.play();
}, { once: true });

loop();
