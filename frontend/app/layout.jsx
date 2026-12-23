import './globals.css';
import './motion.css';
import './mobile.css';
import './content.css';
import './practice.css';
import MotionSystem from '../components/MotionSystem';
import GoBack from '../components/GoBack';

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://www.averonhcs.com'),
  title: 'Averon Healthcare Solutions',
  description:
    'Credentialing, payer enrollment and revenue cycle services for healthcare providers across the US.',
  icons: { icon: '/averon-favicon.png' },
  robots: { index: process.env.SITE_INDEXABLE === 'true', follow: process.env.SITE_INDEXABLE === 'true' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">{children}<GoBack /><MotionSystem /></body>
    </html>
  );
}
