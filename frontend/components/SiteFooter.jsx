import Link from 'next/link';
import HomeLink from './HomeLink';
import BrandLogo from './BrandLogo';
import FooterGroup from './FooterGroup';
import { services, contact } from '../data/siteContent';
import styles from './SiteFooter.module.css';

const groups = [
  ['Services', services.map(service => [service.title, '/services#' + service.slug])],
  ['Specialties', [
    ['Primary care', '/specialities#primary-care'],
    ['Medical providers', '/specialities#medical-specialties'],
    ['Surgical specialties', '/specialities#surgical-specialties'],
    ['Behavioral health', '/specialities#mental-behavioral-health'],
    ['Ancillary services', '/specialities#ancillary-other-specialties'],
    ['All specialties', '/specialities'],
  ]],
  ['Explore', [
    ['About Averon', '/about'],
    ['How it works', '/#how'],
    ['Payers & portals', '/payers'],
    ['Blog & insights', '/blog'],
    ['FAQs', '/resources'],
    ['Contact us', '/contact'],
  ]],
];

function Arrow() {
  return <svg className="i" aria-hidden="true"><use href="#i-arrow" /></svg>;
}

export default function SiteFooter({ home = false }) {
  const destination = home ? '' : '/contact';
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.bar}>
          <HomeLink aria-label="Averon Healthcare Solutions, home"><BrandLogo reversed /></HomeLink>
          <div className={styles.actions}>
            <Link href={destination + '#assessment'} className={`btn ${styles.assessment}`}>Free assessment</Link>
            <Link href={destination + '#book-a-call'} className={`btn ${styles.call}`}>Book a call <Arrow /></Link>
          </div>
        </div>
        <div className={styles.directory}>
          <div className={styles.contact}>
            <h2>Get in touch</h2>
            <a href={'mailto:' + contact.email}>
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" />
              </svg>
              {contact.email}
            </a>
            <a href={contact.phoneHref}>
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 3h3l2 5-2.5 2a16 16 0 0 0 6.5 6.5l2-2.5 5 2v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />
              </svg>
              {contact.phone}
            </a>
            <div className={styles.hours}>
              <svg className="i" aria-hidden="true"><use href="#i-clock" /></svg>
              {contact.hours}
            </div>
          </div>
          {groups.map(([title, links]) => (
            <FooterGroup key={title} title={title}>
              {links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
            </FooterGroup>
          ))}
        </div>
        <div className={styles.base}>
          <small>&copy; {new Date().getFullYear()} Averon Healthcare Solutions. All rights reserved.</small>
          <div className={styles.social}>
            <a href="https://www.linkedin.com/company/averon-healthcare-solutions/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a href="https://www.facebook.com/profile.php?id=61585033212714" target="_blank" rel="noreferrer">Facebook <Arrow /></a>
            <a href="https://x.com/Averonhcs" target="_blank" rel="noreferrer" aria-label="X (Twitter), Averon Healthcare Solutions @Averonhcs" title="@Averonhcs on X">X <Arrow /></a>
          </div>
          <a className={styles.back} href="#top">Back to top <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}
