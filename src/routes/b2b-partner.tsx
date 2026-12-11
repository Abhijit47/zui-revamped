import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/b2b-partner')({
  head: () => ({
    meta: [
      { title: 'Become a Zaanyan Partner | Zaanyan Travels' },
      {
        name: 'description',
        content: 'Explore Zaanyan’s travel-agency partner programme.',
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main id="main" className="partner-page b2b-draft">
      <div className="draft-banner">
        Partner programme · visual draft · enquiry form is not connected
      </div>
      <section className="partner-hero">
        <div className="container partner-hero-inner">
          <div className="partner-copy">
            <div className="contact-crumbs">
              <a href="/" data-link>
                Home
              </a>{' '}
              / Partner access / Become a partner
            </div>
            <span className="eyebrow">
              For travel agencies & tour operators
            </span>
            <h1>
              Good journeys.
              <br />A stronger partnership.
            </h1>
            <p>
              Bring your clients a considered range of international trips,
              backed by a team that can help you shape the details.
            </p>
            <a className="btn btn-gold" href="#partner-enquiry">
              Explore a partnership <span aria-hidden="true">↘</span>
            </a>
          </div>
          <aside className="membership-card">
            <span className="section-kicker">Partner membership</span>
            <p className="membership-price">
              ₹5,000 <span>/ year</span>
            </p>
            <div className="membership-offer">13-month offer</div>
            <p>
              Membership and offer shown as confirmed for this draft. Payment
              instructions and legal terms are intentionally not displayed.
            </p>
          </aside>
        </div>
      </section>
      <section className="partner-benefits-section">
        <div className="container">
          <div className="partner-section-heading">
            <span className="eyebrow">A practical B2B network</span>
            <h2>Support for the work behind every trip.</h2>
            <p>
              Designed for agencies and travel professionals who want a reliable
              ground team and a considered range of travel ideas.
            </p>
          </div>
          <div className="partner-benefits">
            <article>
              <span>01</span>
              <h3>Partner-focused pricing</h3>
              <p>
                Build an itinerary around the trip and client in front of you.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Destination range</h3>
              <p>
                Explore international journeys across Zaanyan’s destination
                catalogue.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Quotation support</h3>
              <p>
                Get help shaping route details and a clear enquiry for your
                client.
              </p>
            </article>
            <article>
              <span>04</span>
              <h3>Ready-to-use ideas</h3>
              <p>
                Start with sample journey plans, then tailor them to the
                request.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="partner-application-section" id="partner-enquiry">
        <div className="container partner-application-layout">
          <div>
            <span className="eyebrow">Start a conversation</span>
            <h2>Tell us about your agency.</h2>
            <p>
              Share the essentials and the team can follow up about the
              programme. This draft shows the form layout only; applications are
              not yet submitted.
            </p>
            <a href="mailto:info@zaanyantravels.com">
              Questions? Email info@zaanyantravels.com ↗
            </a>
          </div>
          <form
            className="partner-form-draft"
            aria-label="Partner enquiry form draft"
          >
            <span className="draft-label">Application form · placeholder</span>
            <div className="partner-form-grid">
              <label>
                Agency name
                <input disabled placeholder="Your agency" />
              </label>
              <label>
                Contact person
                <input disabled placeholder="Your name" />
              </label>
              <label>
                Work email
                <input disabled placeholder="you@agency.com" />
              </label>
              <label>
                Phone / WhatsApp
                <input disabled placeholder="Include country code" />
              </label>
              <label className="partner-field-wide">
                City / country
                <input disabled placeholder="Where is your agency based?" />
              </label>
              <label className="partner-field-wide">
                Tell us about your agency
                <textarea
                  rows={3}
                  disabled
                  placeholder="Your clients, destinations, or questions"
                ></textarea>
              </label>
            </div>
            <button className="btn btn-primary" type="button" disabled>
              Application form · not connected
            </button>
            <p className="draft-note">
              No application or payment is submitted from this visual draft.
              Bank / UPI details and activation promises are omitted.
            </p>
          </form>
        </div>
      </section>
      <section className="partner-login-callout">
        <div className="container">
          <p>Already part of the network?</p>
          <a href="/login" data-link>
            Go to agent login ↗
          </a>
        </div>
      </section>
    </main>
  )
}
