'use client';
import { useEffect, useState } from 'react';

const hearts = ['💕', '💖', '💗', '✨', '🌸', '💜', '🦋'];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function FloatingHearts() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const items = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: hearts[Math.floor(Math.random() * hearts.length)],
      left: randomBetween(0, 100),
      size: randomBetween(1, 2.5),
      duration: randomBetween(12, 25),
      delay: randomBetween(0, 15),
    }));
    setParticles(items);
  }, []);

  return (
    <div className="floating-hearts">
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-heart"
          style={{
            left: `${p.left}%`,
            '--heart-size': `${p.size}rem`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            fontSize: `${p.size}rem`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
