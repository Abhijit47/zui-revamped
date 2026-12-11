import { IMG } from '#/data/packages'
import { Link } from '@tanstack/react-router'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <>
      <section className="cta-strip">
        <div className="container cta-strip-inner">
          <div>
            <span className="section-kicker">
              Your next trip starts with a conversation
            </span>
            <h2>Where would you like to go?</h2>
            <p>
              Tell us what you have in mind. We’ll shape the journey around you.
            </p>
          </div>
          <a
            className="btn btn-primary"
            href="mailto:info@zaanyantravels.com?subject=Plan%20my%20trip"
          >
            Plan my trip ↗
          </a>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src={`${IMG.logo}`} alt="Zaanyan Travels" />
              <p>
                Handcrafted international holidays, planned by one team from the
                first call to the flight home.
              </p>
              <a href="tel:+918886604660">+91 88866 04660</a>
            </div>
            <div className="footer-col">
              <h4>Explore</h4>
              <div>
                <Link to="/destinations" search={{ dest: 'all' }} data-link>
                  Destinations
                </Link>
                <Link
                  to="/destinations"
                  data-link
                  search={{ dest: 'uzbekistan' }}
                >
                  Uzbekistan tours
                </Link>
                <Link to="/tours/tashkent-amirsoy-chimgan-charvak" data-link>
                  Amirsoy & Charvak tour
                </Link>
              </div>
            </div>
            <div className="footer-col">
              <h4>Zaanyan</h4>
              <a href="/#services" data-scroll>
                What we do
              </a>
              <a href="/#partner" data-scroll>
                Agent partnership
              </a>
              <a href="/contact" data-link>
                Contact us
              </a>
            </div>
            <div className="footer-col">
              <h4>Talk to us</h4>
              <a href="mailto:info@zaanyantravels.com">
                info@zaanyantravels.com
              </a>
              <a href="tel:+918886604660">+91 88866 04660</a>
              <span style={{ fontSize: '11px', color: '#aabbb0' }}>
                India · International travel specialists
              </span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {year} Zaanyan Travels. A unit of Zaanyan Services LLP.
            </span>
            <span>Made for journeys worth remembering.</span>
          </div>
        </div>
      </footer>
    </>
  )
}
