'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

const photos = [
  { src: '/photos/foto1.jpg', rotate: -3 },
  { src: '/photos/foto2.jpg', rotate: 2 },
  { src: '/photos/foto3.jpg', rotate: -1.5 },
  { src: '/photos/foto4.jpg', rotate: 3 },
  { src: '/photos/foto5.jpg', rotate: -2 },
  { src: '/photos/foto6.jpg', rotate: 1.5 },
  { src: '/photos/foto7.jpg', rotate: -2.5 },
  { src: '/photos/foto8.jpg', rotate: 3.5 },
  { src: '/photos/foto9.jpg', rotate: -1 },
  { src: '/photos/foto10.jpg', rotate: 2.5 },
  { src: '/photos/foto11.jpg', rotate: -3.5 },
  { src: '/photos/foto12.jpg', rotate: 1 },
  { src: '/photos/foto13.jpg', rotate: -2 },
  { src: '/photos/foto14.jpg', rotate: 3 },
  { src: '/photos/foto15.jpg', rotate: -1.5 },
  { src: '/photos/foto16.jpg', rotate: 2.5 },
];

export default function Gallery() {
  const [brokenImages, setBrokenImages] = useState({});

  const handleImageError = (index) => {
    setBrokenImages((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <section className="gallery-section bg-gradient-gallery section" id="gallery">
      <motion.h2
        className="gallery-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Galeri Kenangan Kita 📷
      </motion.h2>

      <div className="gallery-grid">
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            className="polaroid"
            style={{ '--rotate': `${photo.rotate}deg` }}
            initial={{ opacity: 0, y: 50, rotate: photo.rotate * 3 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: photo.rotate,
              transition: {
                type: 'spring',
                stiffness: 80,
                damping: 15,
                delay: i * 0.12,
              },
            }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{
              scale: 1.06,
              rotate: 0,
              y: -10,
              transition: { type: 'spring', stiffness: 200 },
            }}
          >
            {brokenImages[i] ? (
              <div
                className="polaroid-placeholder"
                style={{
                  width: '100%',
                  aspectRatio: '4/3',
                  borderRadius: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  background: 'var(--pastel-pink-light)',
                  color: 'var(--text-medium)',
                }}
              >
                📸
              </div>
            ) : (
              <img
                src={photo.src}
                alt="Foto Kenangan"
                onError={() => handleImageError(i)}
                className="polaroid-img"
                style={{
                  width: '100%',
                  aspectRatio: '4/3',
                  objectFit: 'cover',
                  borderRadius: '2px',
                  display: 'block',
                }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
