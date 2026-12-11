import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/login')({
  head: () => ({
    meta: [
      { title: 'Agent Login | Zaanyan Travels' },
      {
        name: 'description',
        content: 'A partner portal sign-in page for Zaanyan travel agents.',
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main id="main" className="partner-page login-draft">
      <div className="draft-banner">
        Partner portal · visual draft · sign-in is not connected
      </div>
      <section className="login-layout container">
        <div className="login-story">
          <div className="contact-crumbs">
            <a href="/" data-link>
              Home
            </a>{' '}
            / Partner access / Agent login
          </div>
          <span className="eyebrow">B2B agent portal</span>
          <h1>
            Your journeys.
            <br />
            Your brand.
          </h1>
          <p className="login-lede">
            A dedicated space for Zaanyan travel partners. Sign-in is shown as a
            design draft while an authentication service is selected.
          </p>
          <div className="login-benefits">
            <div>
              <span>01</span>
              <strong>Partner net rates</strong>
              <small>Plan with partner-focused pricing.</small>
            </div>
            <div>
              <span>02</span>
              <strong>Dedicated support</strong>
              <small>Reach the team behind your itinerary.</small>
            </div>
            <div>
              <span>03</span>
              <strong>Marketing collateral</strong>
              <small>Present journeys under your own brand.</small>
            </div>
          </div>
          <a className="login-help-link" href="https://wa.me/918886604660">
            Need help? Message the travel team ↗
          </a>
        </div>
        <section className="login-card">
          <span className="draft-label">Sign-in panel · placeholder</span>
          <h2>Welcome back, partner.</h2>
          <p>Use the email or username registered with Zaanyan.</p>
          <form className="draft-form" aria-label="Agent sign-in draft">
            <label htmlFor="agentEmail">Email or username</label>
            <input
              id="agentEmail"
              type="text"
              autoComplete="username"
              placeholder="you@agency.com"
              disabled
            />
            <label htmlFor="agentPassword">Password</label>
            <input
              id="agentPassword"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              disabled
            />
            <div className="login-form-meta">
              <label className="remember-option">
                <input type="checkbox" disabled /> Keep me signed in
              </label>
              <a href="mailto:info@zaanyantravels.com?subject=Agent%20account%20support">
                Forgot password?
              </a>
            </div>
            <button className="btn btn-primary" type="button" disabled>
              Sign in · unavailable in draft
            </button>
            <p className="draft-note">
              Authentication is not connected. No credentials are accepted,
              stored or sent from this draft.
            </p>
            <div className="login-signup">
              Not a partner yet?{' '}
              <a href="/b2b-partner" data-link>
                Explore the partner programme ↗
              </a>
            </div>
          </form>
        </section>
      </section>
    </main>
  )
}
