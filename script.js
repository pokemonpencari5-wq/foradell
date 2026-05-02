let pages = document.querySelectorAll(".page");
let current = 0;

let messages = [
  "Selamat ulang tahun 🎉 Hari ini adalah hari spesial buat kamu, hari dimana dunia jadi lebih indah karena kehadiran kamu ✨",

  "Semoga di umur yang baru ini, kamu selalu diberi kesehatan, kebahagiaan, dan kekuatan untuk menjalani semuanya 💖",

  "Terima kasih sudah jadi seseorang yang selalu membawa warna dalam hidupku 😊",

  "Setiap senyuman kamu itu berarti, dan tanpa kamu sadar, kamu bikin banyak hal jadi lebih baik 🌈",

  "Aku harap semua impian kamu bisa terwujud satu per satu tanpa terkecuali 🌟",

  "Kalau kamu lagi capek atau sedih, ingat kamu nggak sendiri. Akan selalu ada yang peduli 🤍",

  "Kamu itu berharga, lebih dari yang kamu kira. Jangan pernah meragukan diri sendiri ✨",

  "Tetap jadi diri kamu sendiri ya, karena itu yang bikin kamu spesial 💫",

  "Terima kasih sudah bertahan sejauh ini, kamu hebat banget sudah sampai di titik ini 🥹",

  "Dan terakhir... aku harap kebahagiaan selalu mengikuti kamu, hari ini dan seterusnya 💕"
];

// fungsi balik halaman
function nextPage() {
  if (current < pages.length) {
    pages[current].classList.add("flipped");
    showText(messages[current]);
    current++;
  }
}

// efek ketik
function showText(text) {
  let el = document.getElementById("text");
  el.innerHTML = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 60);
    }
  }

  typing();
}

// confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

for (let i = 0; i < 100; i++) {
  confetti.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";

  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });

  update();
}

function update() {
  confetti.forEach(c => {
    c.y += 2;
    if (c.y > canvas.height) {
      c.y = 0;
      c.x = Math.random() * canvas.width;
    }
  });
}

setInterval(draw, 20);

// biar musik jalan
document.body.addEventListener("click", () => {
  let music = document.getElementById("music");
  if (music) {
    music.play();
  }
});