'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CANDLE_HEIGHTS = [32, 38, 35, 42, 30];

export default function Hero({ onSurpriseClick }) {
  const [displayText, setDisplayText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const fullText = 'Selamat Ulang Tahun yang ke-20! 🎉';
  const nameText = 'Salsa Wulandari 💝';

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowButton(true), 500);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Sparkle effect
  useEffect(() => {
    const interval = setInterval(() => {
      const newSparkle = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 6 + 3,
        delay: Math.random() * 0.5,
      };
      setSparkles((prev) => [...prev.slice(-15), newSparkle]);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section bg-gradient-hero" id="hero">
      {/* Sparkles */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {/* Cake emoji */}
      <motion.div
        className="hero-cake"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
      >
        🎂
      </motion.div>

      {/* Candles */}
      <motion.div
        className="candle-wrapper"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {CANDLE_HEIGHTS.map((h, i) => (
          <div key={i} className="candle" style={{ height: `${h}px` }} />
        ))}
      </motion.div>

      {/* Title with typewriter */}
      <motion.h1
        className="hero-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="typewriter">{displayText}</span>
      </motion.h1>

      {/* Name */}
      <motion.div
        className="hero-name"
        initial={{ opacity: 0, y: 30, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 2.3, type: 'spring', stiffness: 150 }}
      >
        {nameText}
      </motion.div>

      {/* Subtitle */}
      <motion.p
        className="hero-subtitle"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.8 }}
      >
        Hari ini adalah hari yang sangat spesial, karena di hari ini seseorang yang paling berharga lahir ke dunia ini ✨
      </motion.p>

      {/* Surprise button */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            className="btn-surprise"
            onClick={onSurpriseClick}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            Buka Surprise 🎁
          </motion.button>
        )}
      </AnimatePresence>

      {/* Scroll indicator */}
      <AnimatePresence>
        {showButton && (
          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span>Scroll ke bawah</span>
            <span className="scroll-indicator-arrow">↓</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
