


/* 🌌 FONDO ESTRELLAS */
const bg = document.getElementById("bg");
const ctx = bg.getContext("2d");

function resize() {
   bg.width= window.innerWidth;
     bg.height= window.innerHeight;
}
resize();
addEventListener("resize", resize);

let stars = Array.from({ length: 600 }, () => ({
  x: Math.random() * bg.width,
  y: Math.random() * bg.height,
  r: Math.random() * 1.5,
  v: Math.random() * 0.4 + 0.1
}));

function drawBG() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, bg.width, bg.height);
  ctx.fillStyle = "#fff";
  stars.forEach(s => {
    s.y += s.v;
    if (s.y > bg.height) s.y = 0;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawBG);
}
drawBG();

/* 💖 FRASES */
const texts = [
  "Eres mi lugar seguro",
  "Pensarte me calma",
  "Tu sonrisa me salva",
  "Contigo todo es real",
  "Siempre te elijo",
  "Eres mi persona favorita",
  "Mi mundo eres tú",
  "Amarte se siente correcto",
  "Gracias por existir",
  "Tú vales todo",
  "Me haces sentir en casa",
  "No hay nadie como tú",
  "Mi paz tiene tu nombre",
  "Eres magia",
  "Te pienso más de lo que digo",
  "Me gusta todo de ti.",
"Me haces feliz sin intentarlo.",
"Contigo todo tiene sentido.",
"Eres mi lugar seguro.",
"Mi paz también tiene tu nombre.",
"Sonrío más desde que estás.",
"Eres mi coincidencia favorita.",
"Mi mundo se siente mejor contigo.",
"Me haces sentir en casa.",
"No sabía que podía querer así.",
"Me gusta cómo eres, tal cual.",
"Eres calma en mi caos.",
"Siempre tú.",
"Mi día mejora cuando apareces.",
"Me haces bien.",
"Eres mi persona.",
"Me encanta compartirte mis días.",
"Contigo soy yo.",
"Me gusta tu forma de querer.",
"Me gusta tu risa, me gusta tu voz.",
"Mi corazón te eligió.",
"Me siento feliz a tu lado.",
"Eres mi lugar favorito.",
"Me gusta todo lo que somos.",
"Gracias por existir.",
"Eres lo mejor que me pasó.",
"Me gusta quererte.",
"Me gusta pensar en ti.",
"Contigo quiero quedarme.",
"Me haces sentir suficiente.",
"Me gusta tu manera de ver el mundo.",
"Mi calma empieza contigo.",
"Me gusta lo nuestro.",
"Me haces sentir vivo.",
"Eres luz en mis días.",
"Me gusta cómo me miras.",
"Contigo el tiempo se siente distinto.",
"Me haces sonreír de verdad.",
"Eres parte de mi felicidad.",
"Me gusta tenerte cerca.",
"Mi corazón sonríe por ti.",
"Me gusta compartir mi vida contigo.",
"Contigo todo fluye.",
"Me haces sentir amado.",
"Me gusta estar contigo.",
"Eres un regalo.",
"Mi felicidad tiene tu nombre.",
"Me gusta lo simple contigo.",
"Me gusta cómo te quiero."
];

const sphere = document.getElementById("sphere");
const R = 260;

/* DISTRIBUCIÓN ESFÉRICA REAL */
texts.forEach((t, i) => {
  const el = document.createElement("div");
  el.className = "phrase";
  el.textContent = t;

  const phi = Math.acos(1 - 2 * (i + 0.5) / texts.length);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;

  const x = R * Math.sin(phi) * Math.cos(theta);
  const y = R * Math.cos(phi);
  const z = R * Math.sin(phi) * Math.sin(theta);

  el.dataset.x = x;
  el.dataset.y = y;
  el.dataset.z = z;

  sphere.appendChild(el);
});

/* 🔄 ROTACIÓN */
let rx = 0, ry = 0;
let dragging = false, lx = 0, ly = 0;

function render() {
  sphere.style.transform =
    `translate(-50%, -50%) rotateX(${rx}deg) rotateY(${ry}deg)`;

 document.querySelectorAll(".phrase").forEach(el => {
  const x = parseFloat(el.dataset.x);
  const y = parseFloat(el.dataset.y);
  const z = parseFloat(el.dataset.z);

  // profundidad real
  const depth = (z + R) / (R * 2);
  const scale = 0.5 + depth * 0.9;
  const opacity = 0.15 + depth * 0.85;

  el.style.transform = `
    translate3d(${x}px, ${y}px, ${z}px)
    scale(${scale})
    rotateY(${-ry}deg)
    rotateX(${-rx}deg)
  `;

  el.style.opacity = opacity;
});

  requestAnimationFrame(render);
}
render();

/* 🖱️ + 📱 */
function start(x, y) { dragging = true; lx = x; ly = y; }
function move(x, y) {
  if (!dragging) return;
  ry += (x - lx) * 0.3;
  rx -= (y - ly) * 0.3;
  lx = x; ly = y;
}
function end() { dragging = false; }

addEventListener("mousedown", e => start(e.clientX, e.clientY));
addEventListener("mousemove", e => move(e.clientX, e.clientY));
addEventListener("mouseup", end);

addEventListener("touchstart", e => start(e.touches[0].clientX, e.touches[0].clientY));
addEventListener("touchmove", e => move(e.touches[0].clientX, e.touches[0].clientY));
addEventListener("touchend", end);
