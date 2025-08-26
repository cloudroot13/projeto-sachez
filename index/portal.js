// Animação de fundo com partículas cósmicas
const canvas = document.getElementById('background');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const colors = ['#00ffcc', '#ff00ff', '#ffff00', '#00ffff', '#ff9900'];

function createParticle() {
  return {
    x: canvas.width / 2,
    y: canvas.height / 2,
    angle: Math.random() * 2 * Math.PI,
    radius: 0,
    speed: Math.random() * 2 + 1,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 3 + 1
  };
}

for (let i = 0; i < 300; i++) {
  particles.push(createParticle());
}

function drawPortal() {
  const gradient = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, 0,
    canvas.width / 2, canvas.height / 2, canvas.width / 3
  );
  gradient.addColorStop(0, '#00ffcc');
  gradient.addColorStop(0.5, '#6600cc');
  gradient.addColorStop(1, 'black');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPortal();

  particles.forEach(p => {
    p.radius += p.speed;
    p.x = canvas.width / 2 + Math.cos(p.angle) * p.radius;
    p.y = canvas.height / 2 + Math.sin(p.angle) * p.radius;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.radius > canvas.width) {
      Object.assign(p, createParticle());
    }
  });

  requestAnimationFrame(animate);
}

animate();

// Controle de visibilidade do portal interdimensional
function abrirPortal() {
  const portalContainer = document.getElementById('portal-container');
  if (portalContainer.style.display === "none" || portalContainer.style.display === "") {
    portalContainer.style.display = "block";
  } else {
    portalContainer.style.display = "none";
  }
}

// Esconde o portal ao carregar a página
window.onload = function() {
  document.getElementById('portal-container').style.display = "none";
};
