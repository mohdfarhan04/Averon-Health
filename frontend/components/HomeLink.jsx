'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function HomeLink({ children, ...props }) {
  const atHome = usePathname() === '/';

  // A repeated navigation to the same URL can preserve the current scroll offset.
  return (
    <Link
      {...props}
      href={atHome ? '/' : '/#top'}
      scroll={!atHome}
      onNavigate={event => {
        if (!atHome) return;
        event.preventDefault();
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      }}
    >
      {children}
    </Link>
  );
}
