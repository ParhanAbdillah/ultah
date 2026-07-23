'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const balloonEmojis = ['🎈', '🎈', '🎈', '💜', '🩷', '🩵', '🎈'];

const greetingMessages = [
  'Di hari yang istimewa ini, aku ingin mengucapkan...',
  'Semoga semua impianmu tercapai, semua doamu dikabulkan, dan semua harapanmu menjadi kenyataan 🌟',
  'Terima kasih sudah lahir ke dunia ini dan menjadi bagian terindah dalam hidupku 💕',
  'Semoga tahun ini membawa lebih banyak kebahagiaan, cinta, dan tawa untukmu 🎉',
];

export default function Greeting() {
  const [balloons, setBalloons] = useState([]);

  useEffect(() => {
    const items = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      emoji: balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)],
      left: Math.random() * 100,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 10,
      size: 1.5 + Math.random() * 1.5,
    }));
    setBalloons(items);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.6,
        delayChildren: 0.3,
      },
    },
  };

  const messageVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="greeting-section bg-gradient-greeting section" id="greeting">
      {/* Balloon background */}
      <div className="balloon-container">
        {balloons.map((b) => (
          <span
            key={b.id}
            className="balloon"
            style={{
              left: `${b.left}%`,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
              fontSize: `${b.size}rem`,
            }}
          >
            {b.emoji}
          </span>
        ))}
      </div>

      <motion.div
        className="greeting-card glass-card"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      >
        <motion.span
          className="greeting-emoji"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.2 }}
        >
          🥳
        </motion.span>

        <motion.h2
          className="greeting-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Selamat Ulang Tahun yang ke-20, Salsa Wulandari! 🎉
        </motion.h2>

        <motion.div
          className="greeting-text"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {greetingMessages.map((msg, i) => (
            <motion.p key={i} variants={messageVariants}>
              {msg}
            </motion.p>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
