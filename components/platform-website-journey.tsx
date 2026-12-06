export function PlatformWebsiteJourney() {
  return (
    <section className="platform-website-journey" aria-labelledby="platform-website-heading">
      <div className="wrap">
        <div className="sec-kicker">
          <span className="sec-num mono">03</span>
          <span className="kicker">Your gym website</span>
        </div>
        <div className="platform-website-journey__intro">
          <h2 id="platform-website-heading">From your website to a booked class.</h2>
          <p className="sec-lede">
            Start with a Movena page for your gym, or put a branded timetable on
            your own website. People can explore what you offer before signing in.
          </p>
        </div>
        <div className="platform-website-journey__steps">
          <article>
            <span className="platform-website-journey__number" aria-hidden="true">01</span>
            <h3>Show what is available.</h3>
            <p>Choose which sessions, memberships and packs appear publicly. Visitors can browse times, locations and availability.</p>
          </article>
          <article>
            <span className="platform-website-journey__number" aria-hidden="true">02</span>
            <h3>Welcome the enquiry.</h3>
            <p>Add a branded enquiry form to your website. Each enquiry arrives in Movena Leads, ready for your team to follow up.</p>
          </article>
          <article>
            <span className="platform-website-journey__number" aria-hidden="true">03</span>
            <h3>Let them join and book.</h3>
            <p>After signing in, a visitor can join your gym, buy an eligible plan or pack, then review and confirm a booking.</p>
          </article>
        </div>
        <p className="platform-website-journey__note">Buying a plan or pack does not reserve a class place. The member confirms the booking separately.</p>
        <a className="link-arrow" href="/contact/">
          See the journey in a demo <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
