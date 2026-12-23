import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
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
  icons: { icon: '/averon-icon-64.png' },
  robots: { index: process.env.SITE_INDEXABLE === 'true', follow: process.env.SITE_INDEXABLE === 'true' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">{children}<GoBack /><MotionSystem /></body>
    </html>
  );
}
