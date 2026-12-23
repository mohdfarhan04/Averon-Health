import Link from 'next/link';

const questions = [
  ['Which services does Averon offer?', 'We provide medical credentialing, provider enrollment, payer contracting, practice consulting, and HIPAA compliance guidance.'],
  ['Which types of practices do you support?', 'We serve physician practices, group practices, and healthcare organizations across the United States, including medical, behavioral health, allied health, and ancillary providers.'],
  ['Can you help with Medicare and Medicaid enrollment?', 'Yes. Our provider enrollment service covers Medicare, Medicaid, and commercial payers, with application management through PECOS, Availity, and payer portals.'],
  ['Do you manage re-credentialing and renewals?', 'Yes. We manage ongoing re-credentialing and track licenses, DEA certificates, board certifications, and malpractice renewals.'],
  ['How does a new engagement start?', 'We begin with discovery and analysis of your current credentialing and contracting workflows, then build a strategy aligned to your specialty and goals. Contact us for a free assessment.'],
  ['How can I discuss pricing and timelines?', 'Contact our team with your specialty, practice size, and services of interest. We can discuss the scope and requirements for your practice.'],
];

export default function Faq() {
  return <section className="section" id="faq"><div className="container faq-grid"><div className="aside"><span className="label">FAQ</span><h2>Common questions.</h2><p>Have a question about your practice? Speak with our credentialing team.</p><Link href="/contact" className="btn btn-ghost">Talk to a specialist</Link></div><div>{questions.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span className="plus" /></summary><p>{answer}</p></details>)}</div></div></section>;
}
