const bookingUrl = 'https://cal.com/averon-healthcare-solutions-y8i3ut/30min';

export default function DemoBooking() {
  return (
    <section className="section demo-section" id="book-a-call" aria-labelledby="demo-title">
      <div className="container">
        <div className="demo-intro">
          <div>
            <span className="label">Let’s meet</span>
            <h2 id="demo-title">Book a call with Averon</h2>
            <p className="lead">Meet the Averon team, explore how we manage credentialing and revenue cycle services, and discuss what your practice needs.</p>
          </div>
          <div className="demo-details">
            <span className="tag">30 minutes · Online meeting</span>
            <ul>
              <li>A walkthrough of our services and provider workflow</li>
              <li>Time to discuss your goals and current challenges</li>
              <li>Clear next steps for your practice</li>
            </ul>
            <a className="link" href="#assessment">Prefer a written assessment? Use our form <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="demo-calendar">
          <div className="demo-calendar-heading">
            <div><h3>Choose a time</h3><p>Book your 30-minute meeting with Averon Healthcare Solutions.</p></div>
            <a className="link" href={bookingUrl} target="_blank" rel="noopener noreferrer">Open in Cal.com <span aria-hidden="true">↗</span></a>
          </div>
          <iframe
            src={`${bookingUrl}?embed=true&theme=light&layout=month_view`}
            title="Book a 30-minute demo with Averon Healthcare Solutions"
            loading="lazy"
            className="cal-booking-frame"
            allow="payment"
          />
          <p className="demo-calendar-note">Calendar not loading? <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Book directly on Cal.com.</a></p>
        </div>
      </div>
    </section>
  );
}
