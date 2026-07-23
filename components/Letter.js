'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConfetti } from './Confetti';

export default function Letter() {
  const [isOpen, setIsOpen] = useState(false);
  const { fireFinale } = useConfetti();

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => fireFinale(), 500);
  };

  return (
    <section className="letter-section bg-gradient-letter section" id="letter">
      <motion.h2
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          color: 'var(--text-dark)',
          textAlign: 'center',
          marginBottom: '40px',
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Surat Untukmu 💌
      </motion.h2>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            className="envelope"
            onClick={handleOpen}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            exit={{ opacity: 0, scale: 0.8, y: -30, rotateX: 45 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          >
            <motion.div
              className="envelope-front"
              onClick={handleOpen}
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="envelope-seal">💌</div>
              <p className="envelope-label">Untuk Salsa Wulandari Tersayang</p>
              <p className="envelope-hint">Klik untuk membuka 💕</p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            className="letter-content"
            initial={{ opacity: 0, y: 40, scale: 0.9, rotateX: -20 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.2 }}
          >
            <div className="letter-paper">
              <motion.p
                className="letter-dear"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Dear Salsa Wulandari,
              </motion.p>

              <motion.div
                className="letter-body"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                <p>
                  Di hari ulang tahunmu yang spesial ini, aku ingin bilang betapa bersyukurnya aku bisa mengenalmu dan menjadi bagian dari hidupmu. 🥹
                </p>
                <p>
                  Kamu tahu tidak? Setiap hari bersamamu itu terasa seperti hadiah. Tawamu, senyummu, bahkan saat kamu lagi ngambek — semuanya bikin aku jatuh cinta lagi dan lagi. 😆💕
                </p>
                <p>
                  Aku mungkin nggak sempurna, tapi aku janji akan selalu berusaha jadi yang terbaik untukmu. Karena kamu layak mendapatkan semua kebahagiaan di dunia ini. 🌍✨
                </p>
                <p>
                  Semoga di umur yang baru ini, kamu semakin bahagia, sehat selalu, dan semua mimpimu tercapai. Dan aku akan selalu ada di sampingmu, mendukungmu, dan mencintaimu. 💖
                </p>
                <p>
                  Happy Birthday, my love! Kamu adalah hal terbaik yang pernah terjadi dalam hidupku. 🎂🎉
                </p>
              </motion.div>

              <motion.div
                className="letter-sign"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
              >
                <p className="letter-love">With all my love,</p>
                <p className="letter-from">Muhamad Parhan Abdillah 💝</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final birthday text */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="final-birthday"
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 2, type: 'spring', stiffness: 100 }}
          >
            {/* Added video from user folder */}
            <motion.div
              style={{
                maxWidth: '360px',
                margin: '0 auto 32px',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(169, 140, 200, 0.3)',
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.6 }}
            >
              <video
                src="/photos/video.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{ width: '100%', display: 'block' }}
              />
            </motion.div>

            <h2 className="final-birthday-text">
              🎂 Happy Birthday Salsa Wulandari! Ke-20 🎂
            </h2>
            <motion.p
              style={{
                marginTop: '16px',
                color: 'var(--text-medium)',
                fontSize: '1.1rem',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
            >
              I love you more than words can say 💕
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
