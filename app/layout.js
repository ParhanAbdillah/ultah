import './globals.css';

export const metadata = {
  title: 'Happy Birthday Salsa Wulandari! Ke-20 🎂💕',
  description: 'Selamat ulang tahun untuk seseorang yang paling spesial di dunia ini. Dengan penuh cinta dan kebahagiaan.',
  keywords: ['birthday', 'ulang tahun', 'surprise', 'love'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎂</text></svg>" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
