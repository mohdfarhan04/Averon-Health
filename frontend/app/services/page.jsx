import PageShell from '../../components/PageShell';
import Services from '../../components/Services';
import ContactBanner from '../../components/ContactBanner';

export const metadata = { alternates: { canonical: '/services' }, title: 'Credentialing & Contracting Services | Averon Healthcare Solutions', description: 'Medical credentialing, provider enrollment, payer contracting, practice consulting and HIPAA compliance.' };

export default function ServicesPage() {
  return <PageShell eyebrow="Our services" title="A stronger foundation for your practice." description="Comprehensive credentialing and contracting solutions tailored to your specialty and practice size."><Services detailed /><ContactBanner /></PageShell>;
}
