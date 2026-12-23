import Link from 'next/link';
import AmbientGradient from './AmbientGradient';
import { ecosystem } from '../data/siteContent';

export default function Payers() {
  return <section className="section ambient-section" id="payers"><AmbientGradient /><div className="container">
    <div className="head"><span className="label">Our credentialing ecosystem</span><h2>The portals behind your provider journey.</h2><p>From initial profiles and applications to payer follow-up and ongoing renewals, we coordinate the details across your enrollment lifecycle.</p></div>
    <div className="content-grid">{ecosystem.map(portal => <article className="content-card" key={portal.name}><span className="label">{portal.type}</span><h3>{portal.name}</h3><p>{portal.description}</p><Link className="link" href="/contact">Ask about enrollment <span aria-hidden="true">↗</span></Link></article>)}</div>
  </div></section>;
}
