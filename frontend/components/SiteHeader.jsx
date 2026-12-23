'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import HomeLink from './HomeLink';
import BrandLogo from './BrandLogo';

const menus = [
  ['Services', '/#services', [
    ['Our services', '/#services', 'bars'],
    ['How it works', '/#how', 'clock'],
    ['Credentialing', '/services#medical-credentialing', 'person'],
    ['Payer enrollment', '/services#provider-enrollment', 'doc'],
    ['All services', '/services', 'arrow'],
  ]],
  ['Who we help', '/#who', [
    ['Medical providers', '/specialities#medical-specialties', 'person'],
    ['Behavioral health', '/specialities#mental-behavioral-health', 'person'],
    ['Ancillary and allied', '/specialities#ancillary-other-specialties', 'person'],
    ['All specialties', '/specialities', 'arrow'],
  ]],
  ['Payers', '/payers'],
  ['Resources', '/resources', [
    ['Enrollment timeline', '/#portal', 'bars'],
    ['Common questions', '/#faq', 'doc'],
    ['Blog and guides', '/blog', 'doc'],
    ['All resources', '/resources', 'arrow'],
  ]],
  ['Company', '/about'],
];

export default function SiteHeader({ home = false }) {
  const [open, setOpen] = useState(null);
  const nav = useRef(null);
  const mobile = open === 'mobile';
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 1121px)');
    breakpoint.addEventListener('change', close);
    return () => breakpoint.removeEventListener('change', close);
  }, [close]);

  useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (!nav.current?.contains(event.target)) close();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open, close]);

  const destination = home ? '' : '/contact';
  const mobileLinks = [
    ['Services', '/services'], ['Who we help', '/specialities'], ['Payers', '/payers'],
    ['Resources', '/resources'], ['Company', '/about'], ['Blog', '/blog'], ['Contact us', '/contact'],
  ];
  return (
    <nav className="top" ref={nav} aria-label="Main"
      onClick={event => { if (event.target.closest('a')) close(); }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          nav.current.querySelector('[aria-expanded="true"]')?.focus();
          close();
        }
      }}>
      <div className={home ? 'container nav-inner home-nav' : 'container nav-inner'}>
        <HomeLink aria-label="Averon Healthcare Solutions, home"><BrandLogo /></HomeLink>
        <div className="nav-links">
          {menus.map(([label, href, items], index) => items ? (
            <div className="nav-group" key={label} onBlur={event => {
              if (open === label && !event.currentTarget.contains(event.relatedTarget)) close();
            }}>
              <button type="button" aria-expanded={open === label} aria-controls={'nav-' + index}
                onClick={() => setOpen(open === label ? null : label)}>
                {label}<svg className="i" aria-hidden="true"><use href="#i-chev" /></svg>
              </button>
              <div id={'nav-' + index} className="nav-list" hidden={open !== label}>
                {items.map(([name, url, icon]) => (
                  <Link href={url} key={name}>
                    <svg className="i" aria-hidden="true"><use href={'#i-' + icon} /></svg>{name}
                  </Link>
                ))}
              </div>
            </div>
          ) : <Link href={href} key={label}>{label}</Link>)}
        </div>
        <div className="nav-right">
          <div className="header-actions">
            <a href={destination + '#assessment'} className="btn btn-ghost btn-sm">Free assessment</a>
            <a href={destination + '#book-a-call'} className="btn btn-primary btn-sm">Book a call</a>
          </div>
          <button type="button" className="menu-btn" aria-label={mobile ? 'Close menu' : 'Open menu'}
            aria-expanded={mobile} aria-controls="mobile-navigation"
            onClick={() => setOpen(mobile ? null : 'mobile')} />
        </div>
      </div>
      <div id="mobile-navigation" className="mobile-nav" inert={!mobile}>
        {mobileLinks.map(([label, href], index) => (
          <Link key={label} href={href} style={{ '--delay': index * 24 + 'ms' }}>{label}</Link>
        ))}
      </div>
    </nav>
  );
}
