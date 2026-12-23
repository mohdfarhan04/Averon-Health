export default function BrandLogo({ reversed = false }) {
  return (
    <span className={`brand-logo${reversed ? ' brand-logo-reversed' : ''}`} role="img" aria-label="Averon Healthcare Solutions">
      <svg className="brand-mark" viewBox="120 300 1080 680" aria-hidden="true">
        <image href="/averon-mark-256.webp" width="1280" height="1280" />
      </svg>
      <span className="brand-wordmark" aria-hidden="true">
        <span className="brand-name">AVERON</span>
        <span className="brand-description">HEALTHCARE SOLUTIONS</span>
      </span>
    </span>
  );
}
