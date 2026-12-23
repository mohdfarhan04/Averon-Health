export const contact = { email: 'info@averonhcs.com', phone: '+91 6383075954', phoneHref: 'tel:+916383075954', hours: 'Mon – Fri, 7:00 AM – 4:00 PM CST' };

export const services = [
  { slug: 'medical-credentialing', title: 'Medical Credentialing', icon: 'i-person', summary: 'Credentialing, re-credentialing, CAQH ProView and primary source verification, managed from start to finish.', description: 'End-to-end credentialing and re-credentialing with all major commercial payers. We handle CAQH ProView, primary source verification, and ongoing follow-up — so providers start billing faster with zero administrative burden.' },
  { slug: 'provider-enrollment', title: 'Provider Enrollment', icon: 'i-doc', summary: 'Medicare, Medicaid and commercial payer enrollment, from application through approval.', description: 'Complete Medicare, Medicaid, and commercial payer enrollment from application to approval. We manage PECOS, Availity, and payer portals — reducing enrollment timelines and preventing revenue delays.' },
  { slug: 'payer-contracting', title: 'Payer Contracting', icon: 'i-bars', summary: 'Fee schedule negotiation, contract reviews and payer agreement management for your practice.', description: 'Strategic fee schedule negotiation and contract management with commercial insurers. We review, renegotiate, and track payer agreements to maximize reimbursement rates for your practice.' },
  { slug: 'practice-consulting', title: 'Practice Consulting', icon: 'i-arrow', summary: 'Practical guidance on credentialing workflows, payer mix strategy and enrollment timelines.', description: 'Holistic advisory on credentialing workflows, payer mix strategy, and enrollment timelines. We identify bottlenecks before they impact your revenue cycle and build systems that scale with your practice.' },
  { slug: 'hipaa-compliance', title: 'HIPAA Compliance', icon: 'i-shield', summary: 'Guidance on HIPAA, OIG and payer policy compliance to help protect your practice.', description: 'Stay ahead of regulatory requirements with expert guidance on HIPAA, OIG, and payer policy compliance. Protect your practice from audits and penalties.' },
];

export const specialties = [
  { slug: 'primary-care', title: 'Primary Care', items: ['Family Medicine', 'Internal Medicine', 'General Practice', 'Pediatrics'] },
  { slug: 'medical-specialties', title: 'Medical Specialties', items: ['Cardiology', 'Gastroenterology', 'Nephrology', 'Neurology'] },
  { slug: 'surgical-specialties', title: 'Surgical Specialties', items: ['General Surgery', 'Neurosurgery', 'Vascular Surgery', 'Ophthalmology'] },
  { slug: 'mental-behavioral-health', title: 'Mental & Behavioral Health', items: ['Psychiatry', 'Psychology', 'Licensed Clinical Social Work (LCSW)', 'Licensed Professional Counseling (LPC)', 'Substance Use / Addiction Counseling'] },
  { slug: 'allied-health-mid-level-providers', title: 'Allied Health & Mid-Level Providers', items: ['Nurse Practitioners (NP)', 'Physician Assistants (PA)', 'Certified Registered Nurse Anesthetists (CRNA)', 'Certified Nurse Midwives (CNM)'] },
  { slug: 'ancillary-other-specialties', title: 'Ancillary & Other Specialties', items: ['Radiology / Diagnostic Imaging', 'Anesthesiology', 'Emergency Medicine', 'Physical Therapy', 'Occupational Therapy', 'Speech-Language Pathology', 'Podiatry', 'Dermatology'] },
];

export const ecosystem = [
  { name: 'CAQH', type: 'Provider profiles', description: 'CAQH ProView setup, profile updates, attestation and primary source verification support.' },
  { name: 'PECOS', type: 'Medicare enrollment', description: 'Medicare provider enrollment, application management and follow-up through PECOS.' },
  { name: 'Optum', type: 'Payer portal', description: 'Credentialing and enrollment support through Optum portals.' },
  { name: 'Availity', type: 'Payer portal', description: 'Application coordination and payer portal management through Availity.' },
  { name: 'State Medicaid', type: 'Medicaid enrollment', description: 'State Medicaid applications, enrollment follow-up and re-credentialing support.' },
  { name: 'All Commercial Payers', type: 'Commercial enrollment', description: 'Commercial payer credentialing, fee schedule negotiation and contract management.' },
  { name: 'MatrixCare', type: 'Practice ecosystem', description: 'Workflow coordination across the credentialing ecosystem, including MatrixCare.' },
];
