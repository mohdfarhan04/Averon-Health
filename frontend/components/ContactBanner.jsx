import Link from 'next/link';

export default function ContactBanner() {
  return <section className="section navy contact-banner"><div className="container"><div><span className="label">Let's work together</span><h2>Ready to maximize<br />your revenue?</h2><p>Let our experts identify opportunities to streamline your credentialing, contracting, and revenue cycle.</p></div><Link className="btn btn-primary" href="/contact#assessment">Get a free assessment <span aria-hidden="true">→</span></Link></div></section>;
}
