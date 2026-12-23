import PageShell from '../../components/PageShell';
import Assessment from '../../components/Assessment';
import DemoBooking from '../../components/DemoBooking';

export const metadata = { alternates: { canonical: '/contact' }, title: 'Contact Us | Averon Healthcare Solutions', description: 'Talk to Averon about credentialing, contracting and provider enrollment. Request a free assessment for your practice.' };

export default function ContactPage() {
  return <PageShell eyebrow="Contact us" title="Get in touch with Averon" description="Ask about provider enrollment, billing or renewals for your practice.">
    <DemoBooking />
      <Assessment />
  </PageShell>;
}
