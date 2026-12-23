'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function GoBack() {
  const pathname = usePathname();
  const router = useRouter();
  const previous = useRef([]);

  useEffect(() => {
    function remember(event) {
      const link = event.target.closest('a[href]');
      if (!link || link.target === '_blank' || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
          link.origin !== location.origin || link.pathname === location.pathname) return;

      previous.current.push({
        from: location.href, to: link.pathname, y: window.scrollY,
        key: window.navigation?.currentEntry?.key,
      });
    }

    function restore() {
      const stack = previous.current;
      const key = window.navigation?.currentEntry?.key;
      const index = stack.findLastIndex(item => key ? item.key === key : item.from === location.href);
      if (index < 0) return;
      const { y } = stack[index];
      stack.length = index;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
    }

    document.addEventListener('click', remember, true);
    window.addEventListener('popstate', restore);
    return () => {
      document.removeEventListener('click', remember, true);
      window.removeEventListener('popstate', restore);
    };
  }, []);

  function goBack() {
    const nav = window.navigation;
    if (nav?.currentEntry) {
      const entries = nav.entries();
      const current = nav.currentEntry.index;
      for (let i = current - 1; i >= 0; i--) {
        if (!entries[i].url) break;
        const url = new URL(entries[i].url);
        if (url.origin !== location.origin) break;
        if (url.pathname !== pathname) {
          window.history.go(i - current);
          return;
        }
      }
    } else if (previous.current.at(-1)?.to === pathname) {
      router.back();
      return;
    }
    router.replace('/');
  }

  if (pathname === '/') return null;
  return (
    <button type="button" className="go-back" onClick={goBack}>
      <span aria-hidden="true">←</span> Go back
    </button>
  );
}
