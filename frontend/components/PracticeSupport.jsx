import Link from 'next/link';

export default function PracticeSupport() {
  return (
    <section className="practice-support" id="team">
      <div className="container">
        <img src="/averon-triptych.webp" width="1920" height="1280" alt="Averon Healthcare Solutions — A clearer path for your practice. We verify credentials, enroll providers and negotiate payer contracts." loading="lazy" />
        <div>
          <span className="label">Your Averon team</span>
          <h2>One person to call about every payer.</h2>
          <p>When a payer asks for another document, your specialist checks the file, follows up and tells you exactly what’s missing. You can check progress in the portal or ask the person handling the application.</p>
          <Link className="link" href="/about">Meet the team behind the work <svg className="i" aria-hidden="true"><use href="#i-arrow" /></svg></Link>
        </div>
      </div>
    </section>
  );
}
