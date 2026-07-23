'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingHearts from '../components/FloatingHearts';
import MusicToggle from '../components/MusicToggle';
import Hero from '../components/Hero';
import Greeting from '../components/Greeting';
import Reasons from '../components/Reasons';
import Gallery from '../components/Gallery';
import Letter from '../components/Letter';
import { useConfetti } from '../components/Confetti';

export default function BirthdayApp() {
  const [showContent, setShowContent] = useState(false);
  const { fireConfetti } = useConfetti();

  const handleSurprise = () => {
    fireConfetti();
    setShowContent(true);

    // Trigger music autoplay
    window.dispatchEvent(new Event('play-music'));

    // Smooth scroll to greeting after a short delay
    setTimeout(() => {
      document.getElementById('greeting')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 800);
  };

  return (
    <>
      <FloatingHearts />
      <MusicToggle />

      <main className="page-wrapper">
        <Hero onSurpriseClick={handleSurprise} />

        <AnimatePresence>
          {showContent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Greeting />
              <Reasons />
              <Gallery />
              <Letter />

              {/* Footer */}
              <motion.footer
                style={{
                  textAlign: 'center',
                  padding: '40px 24px',
                  background: 'linear-gradient(180deg, var(--pastel-mint-light) 0%, var(--pastel-cream) 100%)',
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: '1.3rem', color: 'var(--text-medium)', marginBottom: '8px' }}>
                  Made with 💕 just for you
                </p>
                <p>
                  🎂 Happy Birthday! 🎂
                </p>
              </motion.footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
