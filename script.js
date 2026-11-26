
const message =
"Congrats sa among amigo lab ka namin " +
"we hope na lab sad mi nimo " +
"Pero bitaw laay kaayu tara XP ta ninyu. " +
"Gikapuy nani atong champion si lu2 ba " +
"Bloxfruits ta tabang mo tanan pero bitaw . " +
"Congratulations on becoming a champion! " +
"Keep inspiring us 😘!";

let index = 0;

function typeMessage() {
    if (index < message.length) {
        document.getElementById("typing").textContent +=
            message.charAt(index);

        index++;
        setTimeout(typeMessage, 40);
    }
}

typeMessage();

// CONFETTI ANIMATION

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let pieces = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfetti() {
    pieces = [];

    for (let i = 0; i < 180; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            size: Math.random() * 8 + 3,
            speed: Math.random() * 3 + 2,
            color: ["#ffd700", "#00ffab", "#ff4d6d", "#ffffff"]
                [Math.floor(Math.random() * 4)],
            rotation: Math.random() * 360
        });
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
        p.y += p.speed;
        p.rotation += 3;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2,
                     p.size, p.size);
        ctx.restore();

        if (p.y > canvas.height) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateConfetti);
}

function celebrate() {
    createConfetti();
}

createConfetti();
animateConfetti();
  