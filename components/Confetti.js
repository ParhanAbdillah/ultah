'use client';
import { useCallback } from 'react';
import confetti from 'canvas-confetti';

export function useConfetti() {
  const fireConfetti = useCallback(() => {
    const duration = 4000;
    const end = Date.now() + duration;

    const pastelColors = ['#C9B1FF', '#FFB5C8', '#B8F0D8', '#A8D8F0', '#FFDAB9', '#FFF3B0', '#F48CAD', '#A78BFA'];

    // Initial big burst
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: pastelColors,
      shapes: ['circle', 'square'],
      scalar: 1.2,
    });

    // Side cannons
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: pastelColors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: pastelColors,
      });
    }, 300);

    // Continuous confetti rain
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }

      confetti({
        particleCount: 3,
        angle: 60,
        spread: 45,
        origin: { x: 0, y: 0.5 },
        colors: pastelColors,
        scalar: 0.8,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 45,
        origin: { x: 1, y: 0.5 },
        colors: pastelColors,
        scalar: 0.8,
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const fireFinale = useCallback(() => {
    const pastelColors = ['#C9B1FF', '#FFB5C8', '#B8F0D8', '#A8D8F0', '#FFDAB9', '#FFF3B0'];

    // Star burst from center
    confetti({
      particleCount: 150,
      spread: 360,
      origin: { x: 0.5, y: 0.5 },
      colors: pastelColors,
      shapes: ['star', 'circle'],
      scalar: 1.5,
      gravity: 0.6,
      ticks: 300,
    });

    // Multiple side bursts
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 70,
          origin: { x: 0, y: Math.random() * 0.5 + 0.3 },
          colors: pastelColors,
          scalar: 1.2,
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 70,
          origin: { x: 1, y: Math.random() * 0.5 + 0.3 },
          colors: pastelColors,
          scalar: 1.2,
        });
      }, i * 500);
    }
  }, []);

  return { fireConfetti, fireFinale };
}
