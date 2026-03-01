(() => {
  const nextBtn = document.getElementById("nextBtn");
  const musicBtn = document.getElementById("musicBtn");
  const reasons = document.getElementById("reasons");
  const finalLine = document.getElementById("finalLine");
  const mainMessage = document.getElementById("mainMessage");

  const lines = [
    "No se exactamente que paso, pero me importa como te sientes.",
    "Perdon si te hice dano, nunca fue mi intencion.",
    "Quiero escucharte y entenderte mejor.",
    "Te amo, y quiero arreglar esto contigo."
  ];

  let i = 0;
  nextBtn.addEventListener("click", () => {
    if (i < lines.length) {
      const li = document.createElement("li");
      li.textContent = lines[i];
      reasons.appendChild(li);
      i += 1;
      if (i === lines.length) {
        nextBtn.textContent = "Viva el lov";
      }
    } else {
      mainMessage.textContent = "No sé que hice pero lo siento corazónnn. Te amo muchisimo";
    }
  });

  musicBtn.addEventListener("click", () => {
    finalLine.classList.remove("hidden");
    musicBtn.textContent = "Siempre tuyo";
  });

  const canvas = document.getElementById("hearts");
  const ctx = canvas.getContext("2d");
  const hearts = [];

  const rand = (a, b) => Math.random() * (b - a) + a;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function spawnHeart() {
    hearts.push({
      x: rand(0, canvas.width),
      y: canvas.height + 20,
      size: rand(8, 18),
      speed: rand(20, 55),
      drift: rand(-20, 20),
      alpha: rand(0.3, 0.8)
    });
  }

  function drawHeart(x, y, s, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s / 16, s / 16);
    ctx.globalAlpha = a;
    ctx.fillStyle = "#ff91c6";
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(0, -2, -12, -2, -12, 8);
    ctx.bezierCurveTo(-12, 15, -5, 19, 0, 23);
    ctx.bezierCurveTo(5, 19, 12, 15, 12, 8);
    ctx.bezierCurveTo(12, -2, 0, -2, 0, 6);
    ctx.fill();
    ctx.restore();
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;

    if (Math.random() < 0.22) spawnHeart();

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const h of hearts) {
      h.y -= h.speed * dt;
      h.x += Math.sin(h.y * 0.01) * h.drift * dt;
      drawHeart(h.x, h.y, h.size, h.alpha);
    }

    while (hearts.length > 0 && hearts[0].y < -40) hearts.shift();

    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(loop);
})();
