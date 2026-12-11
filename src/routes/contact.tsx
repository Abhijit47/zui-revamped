import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact Us | Zaanyan Travels' },
      {
        name: 'description',
        content: 'Get in touch with Zaanyan Travels about your next journey.',
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main id="main" className="contact-page">
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <div className="contact-copy">
            <div className="contact-crumbs">
              <Link to="/" data-link viewTransition>
                Home
              </Link>{' '}
              / Contact
            </div>
            <span className="eyebrow">A real person, at the other end</span>
            <h1>We’re here to help you get there.</h1>
            <p className="contact-lede">
              Start with a place, a question, or a half-formed idea. Tell us
              what you’re thinking, and our travel team can help with your next
              step.
            </p>
            <a
              className="contact-direct-email"
              href="mailto:info@zaanyantravels.com"
            >
              <span aria-hidden="true">@</span>
              <span>
                <span className="contact-label">Email our travel team</span>
                <strong>info@zaanyantravels.com</strong>
              </span>
            </a>
          </div>
          <aside className="contact-quick-card">
            <span className="section-kicker">Prefer a direct line?</span>
            <h2>Choose how to reach us.</h2>
            <a className="contact-contact-link" href="tel:+918886604660">
              <span className="contact-contact-marker" aria-hidden="true">
                TEL
              </span>
              <span>
                <strong>Call Zaanyan Travels</strong>
                <small>+91 88866 04660</small>
              </span>
            </a>
            <a
              className="contact-contact-link"
              href="https://wa.me/918886604660"
            >
              <span className="contact-contact-marker" aria-hidden="true">
                WA
              </span>
              <span>
                <strong>Message on WhatsApp</strong>
                <small>Start a conversation about your trip</small>
              </span>
            </a>
          </aside>
        </div>
      </section>
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-form-heading">
            <span className="eyebrow">Tell us a little about it</span>
            <h2>What are you planning?</h2>
            <p>
              Share what you know so far. We’ll use your note to understand what
              you’re looking for.
            </p>
          </div>
          <div className="contact-form-layout">
            <form className="contact-form" id="contactInquiry">
              <div className="contact-fields">
                <div className="contact-field">
                  <label htmlFor="contactName">
                    Your name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contactName"
                    name="name"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contactEmail">
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contactEmail"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contactPhone">Phone / WhatsApp</label>
                  <input
                    id="contactPhone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Include country code"
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contactDestination">Destination</label>
                  <input
                    id="contactDestination"
                    name="destination"
                    placeholder="Where would you like to go?"
                  />
                </div>
                <div className="contact-field contact-field-wide">
                  <label htmlFor="contactMessage">
                    Your message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contactMessage"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us about your dates, travellers, or the kind of trip you have in mind."
                  ></textarea>
                </div>
              </div>
              <button className="btn btn-primary contact-submit" type="submit">
                Prepare my enquiry <span aria-hidden="true">↗</span>
              </button>
              <p className="contact-form-note">
                Your email app will open with your message ready. Review it and
                press Send there; this page does not submit or store your
                enquiry.
              </p>
              <div
                className="notice"
                id="contactNotice"
                role="status"
                aria-live="polite"
              >
                Your email app will open with your enquiry ready. Review the
                message and send it from your email app.
              </div>
            </form>
            <aside className="contact-assumption-card">
              <span className="section-kicker">A useful first note</span>
              <h3>Start wherever you are.</h3>
              <p>
                You don’t need every detail settled. A destination, a rough
                date, or a question is enough to begin.
              </p>
              <a href="mailto:info@zaanyantravels.com">
                info@zaanyantravels.com ↗
              </a>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
