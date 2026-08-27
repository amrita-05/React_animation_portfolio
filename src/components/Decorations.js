import React, { useEffect, useRef } from "react";

function Decorations() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    window.addEventListener("resize", resize);

    const mouse = {
      x: width / 2,
      y: height / 2,
      previousX: width / 2,
      previousY: height / 2
    };

    const particles = [];

    const colors = [
      "rgba(255, 20, 90, 0.55)",
      "rgba(255, 40, 110, 0.45)",
      "rgba(235, 0, 80, 0.4)",
      "rgba(255, 90, 150, 0.35)"
    ];

    const createParticle = () => {
      const velocityX =
        mouse.x - mouse.previousX;

      const velocityY =
        mouse.y - mouse.previousY;

      const speed = Math.sqrt(
        velocityX * velocityX +
        velocityY * velocityY
      );

      if (speed < 1) return;

      particles.push({
        x:
          mouse.x +
          (Math.random() - 0.5) * 12,

        y:
          mouse.y +
          (Math.random() - 0.5) * 12,

        vx:
          -velocityX * 0.08 +
          (Math.random() - 0.5) * 0.8,

        vy:
          -velocityY * 0.08 +
          (Math.random() - 0.5) * 0.8,

        size:
          Math.random() * 25 + 20,

        life: 1,

        decay:
          Math.random() * 0.012 + 0.006,

        color:
          colors[
            Math.floor(
              Math.random() * colors.length
            )
          ]
      });
    };

    const handleMouseMove = (event) => {
      mouse.previousX = mouse.x;
      mouse.previousY = mouse.y;

      mouse.x = event.clientX;
      mouse.y = event.clientY;

      createParticle();
      createParticle();
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    let animationFrame;

    const animate = () => {
      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      ctx.globalCompositeOperation =
        "screen";

      for (
        let i = particles.length - 1;
        i >= 0;
        i--
      ) {
        const particle = particles[i];

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vx *= 0.985;
        particle.vy *= 0.985;

        particle.size += 0.35;

        particle.life -= particle.decay;

        if (particle.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const gradient =
          ctx.createRadialGradient(
            particle.x,
            particle.y,
            0,
            particle.x,
            particle.y,
            particle.size
          );

        gradient.addColorStop(
          0,
          particle.color
        );

        gradient.addColorStop(
          0.4,
          particle.color.replace(
            /[\d.]+\)$/g,
            "0.15)"
          )
        );

        gradient.addColorStop(
          1,
          "rgba(0,0,0,0)"
        );

        ctx.fillStyle = gradient;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }

      ctx.globalCompositeOperation =
        "source-over";

      animationFrame =
        requestAnimationFrame(animate);
    };

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      window.removeEventListener(
        "resize",
        resize
      );

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      cancelAnimationFrame(
        animationFrame
      );
    };
  }, []);

  return (
    <div className="decorations">

      <canvas
        ref={canvasRef}
        className="cursor-fluid-canvas"
      />

    </div>
  );
}

export default Decorations;