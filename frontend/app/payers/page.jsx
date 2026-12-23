import PageShell from '../../components/PageShell';
import Payers from '../../components/Payers';
import ContactBanner from '../../components/ContactBanner';

export const metadata = { alternates: { canonical: '/payers' }, title: 'Payers & Credentialing Portals | Averon Healthcare Solutions', description: 'Credentialing support across CAQH, PECOS, Optum, Availity, State Medicaid, commercial payers and MatrixCare.' };

export default function PayersPage() {
  return <PageShell eyebrow="Payers & portals" title="One partner. A connected ecosystem." description="We handle the complexity of every major payer portal so you don't have to."><Payers /><ContactBanner /></PageShell>;
}
