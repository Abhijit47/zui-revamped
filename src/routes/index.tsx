import { Button } from '#/components/ui/button'
import { destinations, IMG } from '#/data/packages'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

// function destCard(d: string[], i: number) {
//   const slug = d[0].toLowerCase().replace(/[^a-z0-9]+/g, '-')
//   return `<a class="dest-card ${i === 0 ? 'tall' : ''} ${i === 5 ? 'wide' : ''}" href="/destinations/${slug}" data-link><img loading="lazy" src="${d[2]}" alt="${d[0]} travel"/><div class="dest-card-copy"><span class="label">${d[3]}</span><h3>${d[0]}</h3><p>${d[1]}</p></div><span class="arrow">↗</span></a>`
// }

function App() {
  return (
    <main id="main">
      <section className="hero">
        <img
          className="hero-bg"
          src={`${IMG.hero}`}
          alt="A distant travel horizon"
        />
        <div className="hero-content">
          <span className="eyebrow">Curated international journeys</span>
          <h1>
            Start dreaming
            <br />
            here.
          </h1>
          <p className="hero-copy">
            Handcrafted holidays across 21 destinations, planned by one team
            from your first call to the flight home.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-gold" href="/destinations" data-link>
              Explore destinations <span>↗</span>
            </a>
            <a className="btn btn-white" href="/#plan" data-scroll>
              Plan my trip
            </a>
          </div>
          <div className="hero-note">
            <div className="stat">
              <strong>21</strong>
              <span>destinations</span>
            </div>
            <div className="stat">
              <strong>24h</strong>
              <span>quotation turnaround</span>
            </div>
            <div>
              <strong>1</strong>
              <span>team, start to finish</span>
            </div>
          </div>
        </div>
        <div className="floating-tag">
          <b>Travel, thought through.</b>Made around your kind of trip.
        </div>
      </section>
      <div className="intro-band">
        <div className="container intro-band-inner">
          <p>
            Good trips feel personal. We make the planning feel that way, too.
          </p>
          <div className="intro-points">
            <span>Clear pricing</span>
            <span>Direct local partners</span>
            <span>A real person to call</span>
          </div>
        </div>
      </div>
      <section className="section" id="destinations">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Find your somewhere</span>
              <h2>Where to next?</h2>
            </div>
            <p>
              From first-time favourites to far-flung corners, every journey
              starts with the place you can’t stop thinking about.
            </p>
          </div>
          <div className="dest-grid">
            {destinations.slice(0, 6).map((d, i) => {
              return (
                <a
                  key={i}
                  className={`dest-card ${i === 0 ? 'tall' : ''} ${i === 5 ? 'wide' : ''}`}
                  href="/destinations/${slug}"
                  data-link
                >
                  <img loading="lazy" src={`${d[2]}`} alt={`${d[0]} travel`} />
                  <div className="dest-card-copy">
                    <span className="label">{d[3]}</span>
                    <h3>{d[0]}</h3>
                    <p>{d[1]}</p>
                  </div>
                  <span className="arrow">↗</span>
                </a>
              )
            })}
          </div>
          <div className="flex w-full items-center justify-center">
            {/* $
            {link('/destinations', 'See all destinations ↗', 'btn btn-outline')} */}
            See all destinations ↗
          </div>
          <Button variant={'link'}>See all destinations ↗</Button>
        </div>
      </section>
      <section className="section services" id="services">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">One team, all the details</span>
              <h2>
                Travel handled,
                <br />
                end to end.
              </h2>
            </div>
            <p>
              From finding the right itinerary to sorting the small details, our
              travel team stays close to the whole journey.
            </p>
          </div>
          <div className="service-grid">
            <div className="service">
              <div className="service-icon">◌</div>
              <h3>International holidays</h3>
              <p>Handcrafted trips across a growing list of destinations.</p>
            </div>
            <div className="service">
              <div className="service-icon">⌁</div>
              <h3>Customised tours</h3>
              <p>Itineraries shaped around your dates, pace and budget.</p>
            </div>
            <div className="service">
              <div className="service-icon">✧</div>
              <h3>Premium & luxury</h3>
              <p>Elevated stays, private guiding and considered touches.</p>
            </div>
            <div className="service">
              <div className="service-icon">↗</div>
              <h3>Agent partnership</h3>
              <p>Join our B2B network and access partner net rates.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split-story">
          <div className="story-image">
            <img
              src={`${IMG.custom}`}
              alt="A traveller looking out across a destination"
              loading="lazy"
            />
          </div>
          <div className="story-copy">
            <span className="eyebrow">A better way to travel</span>
            <h2>Thoughtful from the first call.</h2>
            <p>
              We believe the best journeys are shaped around the people taking
              them. So we start by listening, then build a trip that makes sense
              for you.
            </p>
            <div className="reason-list">
              <div className="reason">
                <span className="num">01</span>
                <div>
                  <h3>Curated, not catalogued</h3>
                  <p>Built around your interests, pace and budget.</p>
                </div>
              </div>
              <div className="reason">
                <span className="num">02</span>
                <div>
                  <h3>Local knowledge, direct connections</h3>
                  <p>Ground partners who know their destinations well.</p>
                </div>
              </div>
              <div className="reason">
                <span className="num">03</span>
                <div>
                  <h3>Pricing you can read</h3>
                  <p>Inclusions and exclusions made clear, up front.</p>
                </div>
              </div>
              <div className="reason">
                <span className="num">04</span>
                <div>
                  <h3>A person to reach</h3>
                  <p>One point of contact before, during and after the trip.</p>
                </div>
              </div>
            </div>
            <a className="btn btn-primary" href="/#plan" data-scroll>
              Tell us what you’re dreaming of ↗
            </a>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: '32px' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Travel your way</span>
              <h2>
                Made for the moments
                <br />
                you’ll remember.
              </h2>
            </div>
            <p>
              Tell us what matters to you. We’ll find a way to make room for it
              in the itinerary.
            </p>
          </div>
          <div className="experience-grid">
            <a className="experience" href="/destinations" data-link>
              <img
                src={`${IMG.luxury}`}
                alt="A considered luxury escape"
                loading="lazy"
              />
              <div className="experience-copy">
                <span className="section-kicker" style={{ color: '#f0d584' }}>
                  Slow down
                </span>
                <h3>Luxury escapes</h3>
                <p>Five-star stays and thoughtful little extras.</p>
              </div>
            </a>
            <a className="experience" href="/destinations" data-link>
              <img
                src={`${IMG.almaty}`}
                alt="Family mountain holiday"
                loading="lazy"
              />
              <div className="experience-copy">
                <span className="section-kicker" style={{ color: '#f0d584' }}>
                  Go together
                </span>
                <h3>Family holidays</h3>
                <p>Well-paced trips with room for everyone.</p>
              </div>
            </a>
            <a className="experience" href="/destinations/uzbekistan" data-link>
              <img
                src={`${IMG.azerbaijan}`}
                alt="A trip for two"
                loading="lazy"
              />
              <div className="experience-copy">
                <span className="section-kicker" style={{ color: '#f0d584' }}>
                  Just the two of you
                </span>
                <h3>Honeymoons</h3>
                <p>Private getaways for your new beginning.</p>
              </div>
            </a>
          </div>
        </div>
      </section>
      <section className="section partner" id="partner">
        <div className="container partner-inner">
          <div>
            <span className="eyebrow">For travel agents & operators</span>
            <h2>
              Your brand up front.
              <br />
              Our team behind it.
            </h2>
            <p>
              Sell our inventory under your own brand on partner net rates, with
              quotations turned around inside a day.
            </p>
            <div className="partner-perks">
              <span className="perk">Partner net rates</span>
              <span className="perk">Dedicated support</span>
              <span className="perk">Marketing collateral</span>
              <span className="perk">Simple annual registration</span>
            </div>
            <a
              className="btn btn-gold"
              href="mailto:info@zaanyantravels.com?subject=Agent%20partnership"
            >
              Become a partner ↗
            </a>
          </div>
          <img
            className="partner-photo"
            src={`${IMG.partners}`}
            alt="Travel partners collaborating"
            loading="lazy"
          />
        </div>
      </section>
      <section className="section" id="plan" style={{ paddingBottom: '82px' }}>
        <div className="container split-story">
          <div className="story-copy">
            <span className="eyebrow">Let’s plan something good</span>
            <h2>Tell us where your mind keeps wandering.</h2>
            <p>
              Share your destination, travel dates and the kind of trip you have
              in mind. A travel planner will get back to you with next steps.
            </p>
            <form className="inquiry-form" id="homeInquiry">
              <div className="field">
                <label htmlFor="homeName">Your name</label>
                <input
                  id="homeName"
                  name="name"
                  placeholder="How should we address you?"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="homeEmail">Email address</label>
                <input
                  id="homeEmail"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="homeDestination">
                  Where are you dreaming of?
                </label>
                <select id="homeDestination" name="destination">
                  <option>Choose a destination</option>$
                  {destinations.map((d) => (
                    <option key={crypto.randomUUID()}>{d[0]}</option>
                  ))}
                  <option>Somewhere else</option>
                </select>
              </div>
              <button className="btn btn-primary" type="submit">
                Start a conversation ↗
              </button>
              <div className="notice" id="homeNotice" role="status">
                Thanks — your email app will open with your enquiry ready to
                send.
              </div>
            </form>
          </div>
          <div className="story-image">
            <img
              src={`${IMG.plane}`}
              alt="A view from an aircraft window"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
