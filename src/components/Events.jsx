import { events, officialEmail } from '../data/content.js'

export default function Events({ onRsvp }) {
  return (
    <section className="section white" id="events">
      <div className="container">
        <div className="section-head">
          <div className="kicker">Be part of the journey</div>
          <h2>Events &amp; activities</h2>
          <p>Stay informed about upcoming programmes and register your interest through RSVP.</p>
        </div>
        <div className="events">
          <div>
            {events.map((event) => (
              <div className="event" key={event.title}>
                <div className="date">
                  <b>{event.day}</b>
                  <small>{event.dateLabel}</small>
                </div>
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <button type="button" onClick={() => onRsvp(event.title)}>
                    RSVP / Register interest →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <aside className="calendar-box">
            <h3>Event calendar</h3>
            <p>The calendar will display confirmed PESONA events, programme dates and RSVP availability.</p>
            <a className="btn dark" href={`mailto:${officialEmail}?subject=PESONA%20Event%20Enquiry`}>
              Enquire about events
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
