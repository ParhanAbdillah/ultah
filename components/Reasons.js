'use client';
import { motion } from 'framer-motion';

const reasons = [
  {
    emoji: '😊',
    title: 'Senyummu',
    desc: 'Senyummu bisa bikin hari-hariku yang paling buruk sekalipun jadi indah 💫',
  },
  {
    emoji: '🤗',
    title: 'Pelukanmu',
    desc: 'Tempat paling nyaman di dunia ini adalah di pelukanmu 🫂',
  },
  {
    emoji: '😂',
    title: 'Kelucuanmu',
    desc: 'Tingkah lucumu selalu berhasil bikin aku ketawa sampai perut sakit 🤣',
  },
  {
    emoji: '💪',
    title: 'Semangatmu',
    desc: 'Kamu selalu jadi penyemangat terbaikku di saat aku mau menyerah ✊',
  },
  {
    emoji: '🥺',
    title: 'Perhatianmu',
    desc: 'Cara kamu perhatiin aku, dari hal kecil sampai besar, itu tak ternilai 🥰',
  },
  {
    emoji: '💝',
    title: 'Cintamu',
    desc: 'Cintamu yang tulus bikin aku percaya bahwa cinta sejati itu nyata 💖',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.85 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
      delay: i * 0.15,
    },
  }),
};

export default function Reasons() {
  return (
    <section className="reasons-section bg-gradient-reasons section" id="reasons">
      <motion.h2
        className="reasons-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Kenapa Kamu Spesial? 💕
      </motion.h2>

      <div className="reasons-grid">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            className="reason-card glass-card"
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{
              rotate: [0, -2, 2, -1, 0],
              transition: { duration: 0.5 },
            }}
          >
            <span className="reason-emoji">{reason.emoji}</span>
            <h3 className="reason-title">{reason.title}</h3>
            <p className="reason-desc">{reason.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
