/* =========================================================
   COPOS DE NIEVE A DISTINTAS VELOCIDADES + DESTELLOS + CORAZONES
   ========================================================= */
(() => {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(95, Math.max(48, Math.floor(width / 12)));
    particles = Array.from({ length: count }, () => {
      const roll = Math.random();
      let kind = 'snow';
      if (roll < 0.12) kind = 'heart';
      else if (roll < 0.28) kind = 'gold';
      else if (roll < 0.45) kind = 'crystal';

      // Tres capas de profundidad para distintas velocidades
      const layer = Math.random(); // 0 = fondo lento, 1 = primer plano más rápido
      const speedY =
        kind === 'heart'
          ? -(0.35 + layer * 0.55)
          : 0.45 + layer * 1.65;

      return {
        kind,
        x: Math.random() * width,
        y: Math.random() * height,
        size:
          kind === 'heart'
            ? 10 + layer * 6
            : kind === 'crystal'
              ? 9 + layer * 7
              : 1.4 + layer * 2.8,
        speedY,
        drift: (Math.random() - 0.5) * 0.45,
        swayAmp: 0.25 + layer * 0.65,
        swaySpeed: 0.012 + Math.random() * 0.02,
        alpha: 0.35 + layer * 0.55,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      };
    });
  }

  function drawCrystal(x, y, size, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.font = `${size}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('❄', 0, 0);
    ctx.restore();
  }

  function drawHeart(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(235, 64, 82, ${alpha})`;
    ctx.font = `${size}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('❤', 0, 0);
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.phase += p.swaySpeed;
      p.rot += p.rotSpeed;
      p.y += p.speedY;
      p.x += p.drift + Math.sin(p.phase) * p.swayAmp;

        if (p.speedY > 0 && p.y > height + 16) {
          p.y = -14;
          p.x = Math.random() * width;
        } else if (p.speedY < 0 && p.y < -16) {
          p.y = height + 14;
          p.x = Math.random() * width;
        }

        if (p.x > width + 16) p.x = -16;
        if (p.x < -16) p.x = width + 16;

        if (p.kind === 'heart') {
          drawHeart(p.x, p.y, p.size, p.alpha);
        } else if (p.kind === 'crystal') {
          drawCrystal(p.x, p.y, p.size, p.rot, p.alpha * 0.9);
        } else if (p.kind === 'gold') {
          const twinkle = 0.4 + 0.6 * Math.sin(p.phase * 2.5);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 224, 134, ${p.alpha * twinkle})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.fill();
        }
      }

      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    resize();
    createParticles();
    animate();
  }) ();
