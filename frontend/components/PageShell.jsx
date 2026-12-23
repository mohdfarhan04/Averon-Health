import HomeLink from './HomeLink';
import BrandSymbols from './BrandSymbols';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function PageShell({ eyebrow, title, description, intro, children }) {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <BrandSymbols /><SiteHeader />
    <main id="main-content" className="inner-page-content">
      {intro ?? <header className="page-intro tint"><div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><HomeLink>Home</HomeLink><span aria-hidden="true">/</span><span>{eyebrow}</span></nav>
        <span className="label">{eyebrow}</span><h1>{title}</h1><p className="lead">{description}</p>
      </div></header>}
      {children}
    </main>
    <SiteFooter />
  </>;
}
