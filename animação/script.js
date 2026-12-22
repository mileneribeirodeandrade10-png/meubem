
const canvas = document.getElementById("bouquet");
const ctx = canvas.getContext("2d");

let w, h;
let progress = 0;

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

const flowers = [
    { x: -125, y: -130, c: "#e91e55", s: 1 },
    { x: 0, y: -195, c: "#ff668f", s: 1.15 },
    { x: 125, y: -130, c: "#c90043", s: 1 },
    { x: -65, y: -25, c: "#ff477e", s: 1.05 },
    { x: 65, y: -25, c: "#ed174c", s: 1.05 }
];

const chars = ["@", "%", "*", "+", ".", "o"];

function rose(f) {
    ctx.save();

    ctx.translate(f.x, f.y);
    ctx.scale(f.s, f.s);

    const points = [];

    for (let i = 0; i < 1000; i++) {
        const t = i / 1000 * Math.PI * 2 * 10;
        const r = 8 + 45 * (0.5 + 0.5 * Math.cos(5 * t));

        const x = Math.cos(t) * r;
        const y = Math.sin(t) * r * 0.9;

        points.push({ x, y });
    }

    points.forEach((p, i) => {
        ctx.fillStyle = i % 4 === 0 ? "#ffb0c8" : f.c;
        ctx.font = "13px monospace";
        ctx.fillText(chars[i % chars.length], p.x, p.y);
    });

    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, w, h);

    const scale = Math.min(w / 650, h / 600);

    // Desenho principal
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(scale, scale);

    // Flores
   
flowers.forEach((f, i) => {
    const alpha = Math.min(
        1,
        Math.max(0, progress * 2 - i * 0.35)
    );

    ctx.save();

    ctx.globalAlpha = alpha;

    // Brilho suave ao redor das flores
    ctx.shadowColor = "#ff8fc5";
    ctx.shadowBlur = 4;

    rose(f);

    ctx.restore();
});


    ctx.globalAlpha = 1;

    // Caules
    ctx.strokeStyle = "#318447";
    ctx.lineWidth = 5;

    flowers.forEach((f, i) => {
        ctx.beginPath();
        ctx.moveTo(f.x, f.y + 35);
        ctx.quadraticCurveTo(f.x * 0.7, 120, 0, 240);
        ctx.stroke();

        // Folhas
        for (const side of [-1, 1]) {
            ctx.save();

            ctx.translate(f.x * 0.55, 95 + i * 8);
            ctx.rotate(side * 0.55);

            ctx.fillStyle = "#238044";

            ctx.beginPath();
            ctx.ellipse(
                side * 22,
                0,
                25,
                9,
                0,
                0,
                Math.PI * 2
            );
            ctx.fill();

            ctx.strokeStyle = "#70b879";
            ctx.lineWidth = 1.5;

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(side * 42, 0);
            ctx.stroke();

            ctx.restore();
        }
    });

    // Laço
    ctx.fillStyle = "#b80036";

    ctx.beginPath();
    ctx.moveTo(-8, 190);
    ctx.bezierCurveTo(-65, 150, -90, 220, -15, 215);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(8, 190);
    ctx.bezierCurveTo(65, 150, 90, 220, 15, 215);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 202, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#ff477e";
    ctx.fill();

    ctx.restore();

    // Animação
    if (progress < 1) {
        progress += 0.008;
    }

    requestAnimationFrame(draw);
}

draw();

const simbolos = ["♥", "♡", "✦", "✧", "★", "☆"];

function criarParticula() {
    const particula = document.createElement("span");

    particula.className = "particula";
    particula.textContent =
        simbolos[Math.floor(Math.random() * simbolos.length)];

    particula.style.left = Math.random() * 100 + "vw";
    particula.style.fontSize = (22 + Math.random() * 18) + "px";
    particula.style.color =
        Math.random() > 0.5 ? "#39dac2" : "#ffe5f4";

    const duracao = 7 + Math.random() * 7;
    particula.style.animationDuration = duracao + "s";

    document.body.appendChild(particula);

    setTimeout(() => {
        particula.remove();
    }, duracao * 1000);
}

setInterval(criarParticula, 450);


