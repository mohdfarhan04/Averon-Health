import PortalPreview from './PortalPreview';

export default function HowItWorks() {
  return (
    <section className="practice-tour" id="how" aria-labelledby="tour-title">
      <div className="container">
        <div className="tour-heading">
          <div>
            <span className="label">How it works</span>
            <h2 id="tour-title">Enrollment, step by step</h2>
          </div>
          <p>Follow an Averon specialist through a sample case. Select a milestone to see what happened. Actual timelines vary by payer.</p>
        </div>
        <PortalPreview />
      </div>
    </section>
  );
}
