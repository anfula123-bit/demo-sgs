import './globals.css';

export const metadata = {
  title: 'Seblak Gotop Slebew – Seblak Pedas Autentik',
  description:
    'Seblak Gotop Slebew menyajikan seblak pedas autentik dengan cita rasa yang khas. Tersedia berbagai pilihan topping dan level kepedasan. Kunjungi kami sekarang!',
  keywords: 'seblak, seblak gotop, seblak slebew, seblak pedas, makanan indonesia, kuliner bandung',
  openGraph: {
    title: 'Seblak Gotop Slebew – Seblak Pedas Autentik',
    description: 'Nikmati seblak pedas autentik dengan topping lengkap di Seblak Gotop Slebew!',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
