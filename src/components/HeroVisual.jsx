import React from 'react';

export function handlePointerTilt(event) {
  if (event.pointerType === 'touch') return;
  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  element.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
  element.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  element.style.setProperty('--tilt-x', `${((x - 0.5) * 6).toFixed(2)}deg`);
  element.style.setProperty('--tilt-y', `${((0.5 - y) * 6).toFixed(2)}deg`);
}

export function resetPointerTilt(event) {
  const element = event.currentTarget;
  element.style.setProperty('--tilt-x', '0deg');
  element.style.setProperty('--tilt-y', '0deg');
}

export default function HeroVisual() {
  return (
    <div className="hero-art" aria-label="Developer illustration">
      <div className="hero-orbit-ring ring-outer" aria-hidden="true" />
      <div className="hero-orbit-ring ring-inner" aria-hidden="true" />

      <div
        className="hero-image-card interactive-card"
        onPointerMove={handlePointerTilt}
        onPointerLeave={resetPointerTilt}
      >
        <img
          src={`${import.meta.env.BASE_URL}developer-hero.jpg`}
          alt="Anime-style illustration of Hariharan V, Full Stack Developer, working at a futuristic dual-monitor setup"
          className="hero-illustration"
        />
        <div className="hero-image-overlay" />
        <div className="hero-image-badge">
          <span className="badge-dot" />
          <span>FLUTTER · REACT · NODE.JS</span>
        </div>
      </div>

      <div className="workspace-float">
        <span className="float-icon">&lt;/&gt;</span>
        <span>
          <b>Full Stack</b>
          <small>Web · Mobile · Desktop</small>
        </span>
      </div>
    </div>
  );
}
