'use client';
import dynamic from 'next/dynamic';

const BirthdayApp = dynamic(() => import('../components/BirthdayApp'), {
  ssr: false,
  loading: () => (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #E4D8FF 0%, #FFD6E4 35%, #FFE8D0 65%, #C8E8F8 100%)',
      fontFamily: "'Quicksand', sans-serif",
      color: '#4A3D5C',
      fontSize: '1.5rem',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🎂</div>
        <p>Loading surprise...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  return <BirthdayApp />;
}
