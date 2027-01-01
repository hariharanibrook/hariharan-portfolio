import React, { useEffect, useRef } from 'react';

const PALETTE = [
  { r: 56, g: 189, b: 248 },  // cyan
  { r: 167, g: 139, b: 250 }, // violet
  { r: 251, g: 113, b: 133 }, // rose
  { r: 52, g: 211, b: 153 },  // emerald
];

export default function FluidTrailCanvas({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = 0;

    let targetX = width / 2;
    let targetY = height / 2;
    let mouseX = targetX;
    let mouseY = targetY;

    const SPACING = 36;
    const INFLUENCE_RADIUS = 170;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const render = () => {
      mouseX += (targetX - mouseX) * 0.14;
      mouseY += (targetY - mouseY) * 0.14;

      ctx.clearRect(0, 0, width, height);

      // Soft cursor-reactive radial spotlight
      const spotlight = ctx.createRadialGradient(
        mouseX,
        mouseY,
        0,
        mouseX,
        mouseY,
        340
      );
      spotlight.addColorStop(0, 'rgba(56, 189, 248, 0.20)');
      spotlight.addColorStop(0.45, 'rgba(167, 139, 250, 0.12)');
      spotlight.addColorStop(1, 'rgba(11, 14, 23, 0)');
      ctx.fillStyle = spotlight;
      ctx.fillRect(0, 0, width, height);

      // Interactive dot matrix that ripples & shifts color near cursor
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const baseX = col * SPACING;
          const baseY = row * SPACING;
          const dx = baseX - mouseX;
          const dy = baseY - mouseY;
          const dist = Math.hypot(dx, dy);

          if (dist < INFLUENCE_RADIUS) {
            const force = 1 - dist / INFLUENCE_RADIUS;
            const angle = Math.atan2(dy, dx);
            const push = force * 12;
            const x = baseX + Math.cos(angle) * push;
            const y = baseY + Math.sin(angle) * push;
            const c = PALETTE[(col + row) % PALETTE.length];
            const alpha = 0.14 + force * 0.65;
            const radius = 1.2 + force * 2.1;

            ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(248, 250, 252, 0.07)';
            ctx.beginPath();
            ctx.arc(baseX, baseY, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return <canvas ref={canvasRef} className="fluid-canvas" aria-hidden="true" />;
}
