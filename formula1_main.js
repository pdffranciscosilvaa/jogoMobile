// ======================
// CANVAS RESPONSIVO
// ======================
const canvas = document.getElementById("des");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// ======================
// OBJETOS DO JOGO
// ======================
const carro = new Carro(80, canvas.height / 2 - 20, 90, 40, "./assets/f1.png");

const inimigos = [
    new Inimigo(-200,  80, 90, 40, "./assets/carro1.png"),
    new Inimigo(-500, 200, 90, 40, "./assets/carro2.png"),
    new Inimigo(-800, 320, 90, 40, "./assets/carro3.png"),
    new Inimigo(-1100,120, 90, 40, "./assets/carro4.png"),
    new Inimigo(-1400,260, 90, 40, "./assets/carro5.png"),
    new Inimigo(-1700,180, 90, 40, "./assets/carro6.png")
];


const fundo1 = new Fundo(0, "./assets/pista.png");
const fundo2 = new Fundo(-canvas.width, "./assets/pista.png");

// ======================
// ÁUDIO (MOBILE SAFE)
// ======================
let musica = new Audio("./assets/motor.wav");
musica.loop = true;
musica.volume = 0.8;
let audioOK = false;

// ======================
// CONTROLES TOUCH (BOTÕES)
// ======================
const btnUp = document.getElementById("up");
const btnDown = document.getElementById("down");

btnUp.addEventListener("touchstart", e => {
    e.preventDefault();
    carro.dir = -7;
    if (!audioOK) {
        musica.play();
        audioOK = true;
    }
});

btnUp.addEventListener("touchend", () => carro.dir = 0);

btnDown.addEventListener("touchstart", e => {
    e.preventDefault();
    carro.dir = 7;
    if (!audioOK) {
        musica.play();
        audioOK = true;
    }
});

btnDown.addEventListener("touchend", () => carro.dir = 0);

// ======================
// SCORE E RANKING
// ======================
let score = 0;
let gameOver = false;

function salvarRanking() {
    let ranking = JSON.parse(localStorage.getItem("rankingF1")) || [];
    ranking.push(score);
    ranking.sort((a, b) => b - a);
    ranking = ranking.slice(0, 5);
    localStorage.setItem("rankingF1", JSON.stringify(ranking));
}

function desenharRanking() {
    let ranking = JSON.parse(localStorage.getItem("rankingF1")) || [];
    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText("RANKING", canvas.width / 2 - 70, 200);
    ctx.font = "22px Arial";
    ranking.forEach((p, i) => {
        ctx.fillText(`${i + 1}º - ${p}`, canvas.width / 2 - 60, 240 + i * 30);
    });
}

// ======================
// EFEITO DE VELOCIDADE
// ======================
let linhas = [];
for (let i = 0; i < 30; i++) {
    linhas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: 8
    });
}

// ======================
// LOOP PRINCIPAL
// ======================
function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fundo
    fundo1.draw(ctx, canvas);
    fundo2.draw(ctx, canvas);
    fundo1.update(canvas);
    fundo2.update(canvas);

    // Linhas de velocidade
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    linhas.forEach(l => {
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x + 20, l.y);
        ctx.stroke();
        l.x += l.speed;
        if (l.x > canvas.width) {
            l.x = 0;
            l.y = Math.random() * canvas.height;
        }
    });

    // Atualiza carro
    carro.move(canvas);
    carro.draw(ctx);

    // Inimigos
    inimigos.forEach(i => {
        i.update(canvas);
        i.draw(ctx);

        if (carro.colide(i)) {
            carro.vida--;
            i.x = -200;

            // Flash vermelho ao bater
            ctx.fillStyle = "rgba(255,0,0,0.25)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    });

    // HUD
    ctx.fillStyle = "yellow";
    ctx.font = "22px Arial";
    ctx.fillText("Vida: " + carro.vida, 20, 40);
    ctx.fillText("Score: " + score, 20, 70);

    // SCORE AUMENTA COM O TEMPO
    score++;

    // GAME OVER
    if (carro.vida <= 0) {
        gameOver = true;
        musica.pause();
        salvarRanking();

        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "red";
        ctx.font = "48px Arial";
        ctx.fillText("GAME OVER", canvas.width / 2 - 140, 150);

        desenharRanking();
        return;
    }

    requestAnimationFrame(loop);
}

// ======================
// INICIAR JOGO
// ======================
loop();
