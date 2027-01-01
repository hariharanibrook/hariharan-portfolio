import React, { useEffect, useRef } from 'react';

const glowColorMap = {
  blue: { base: 200, spread: 180 },
  purple: { base: 265, spread: 220 },
  green: { base: 145, spread: 160 },
  red: { base: 345, spread: 160 },
  orange: { base: 35, spread: 160 },
};

export default function GlowCard({
  children,
  className = '',
  glowColor = 'blue',
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const syncPointer = (e) => {
      if (!cardRef.current) return;
      cardRef.current.style.setProperty('--x', e.clientX.toFixed(2));
      cardRef.current.style.setProperty('--xp', (e.clientX / window.innerWidth).toFixed(2));
      cardRef.current.style.setProperty('--y', e.clientY.toFixed(2));
      cardRef.current.style.setProperty('--yp', (e.clientY / window.innerHeight).toFixed(2));
    };

    document.addEventListener('pointermove', syncPointer, { passive: true });
    return () => document.removeEventListener('pointermove', syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor] || glowColorMap.blue;

  return (
    <div
      ref={cardRef}
      data-glow=""
      style={{
        '--base': base,
        '--spread': spread,
      }}
      className={`glow-card ${className}`}
    >
      <div data-glow="" aria-hidden="true" />
      {children}
    </div>
  );
}
