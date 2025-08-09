let canvas = document.getElementById("petals");
let ctx = canvas.getContext("2d");
canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

let petals = [];
for (let i = 0; i < 50; i++) {
    petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 5 + 2,
        speed: Math.random() * 2 + 1
    });
}

function drawPetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,182,193,0.7)";
    petals.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

function movePetals() {
    petals.forEach(p => {
        p.y += p.speed;
        if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
        }
    });
}

function animate() {
    drawPetals();
    movePetals();
    requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", () => {
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
});

// Floating decorative icons
function floatingIcons() {
    const icons = ["🎀", "🌸", "💖", "🎁"];
    setInterval(() => {
        let icon = document.createElement("div");
        icon.className = "floating-icon";
        icon.innerText = icons[Math.floor(Math.random() * icons.length)];
        icon.style.left = Math.random() * 100 + "vw";
        icon.style.fontSize = Math.random() * 20 + 20 + "px";
        document.body.appendChild(icon);
        setTimeout(() => { icon.remove(); }, 5000);
    }, 800);
}
floatingIcons();

function floatingIcons() {
    const icons = ["🎀", "🌸", "💖", "🎁", "🪷"];
    setInterval(() => {
        let icon = document.createElement("div");
        icon.className = "floating-icon";
        icon.innerText = icons[Math.floor(Math.random() * icons.length)];
        icon.style.left = Math.random() * 100 + "vw";
        icon.style.fontSize = Math.random() * 15 + 20 + "px";
        document.body.appendChild(icon);
        setTimeout(() => { icon.remove(); }, 6000);
    }, 800);
}
floatingIcons();
