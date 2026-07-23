'use client';
import { useState, useRef, useEffect } from 'react';

// Create a single global audio instance to prevent duplicates during React double-mount/re-renders
let globalAudio = null;

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (!window.globalAudioInstance) {
        window.globalAudioInstance = new Audio('/soft.webm');
        window.globalAudioInstance.loop = true;
      }
    }

    const audio = window.globalAudioInstance;

    // Sync state
    if (audio && !audio.paused) {
      setIsPlaying(true);
    }

    // Try to autoplay on mount
    const startAudio = () => {
      if (audio) {
        audio.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            console.log("Autoplay blocked. Waiting for user interaction.");
          });
      }
    };

    startAudio();

    // Listen to custom event to play music (e.g. when opening surprise)
    const handlePlayMusic = () => {
      if (audio) {
        audio.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.error("Playback failed: ", err);
          });
      }
    };

    window.addEventListener('play-music', handlePlayMusic);

    return () => {
      window.removeEventListener('play-music', handlePlayMusic);
    };
  }, []);

  const toggleMusic = () => {
    const audio = window.globalAudioInstance;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Audio playback failed: ", err);
        });
    }
  };

  return (
    <button
      className={`music-toggle ${isPlaying ? 'playing' : ''}`}
      onClick={toggleMusic}
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
      title={isPlaying ? 'Pause music' : 'Play music'}
    >
      {isPlaying ? '🎵' : '🔇'}
    </button>
  );
}
