import { events, officialEmail } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Events({ onRsvp }) {
  const { t } = useLang()
  const subject = encodeURIComponent(t({ ms: 'Pertanyaan Acara PESONA', en: 'PESONA Event Enquiry' }))

  return (
    <section className="section white" id="events">
      <div className="container">
        <div className="section-head">
          <div className="kicker">{t({ ms: 'Jadilah sebahagian daripada perjalanan', en: 'Be part of the journey' })}</div>
          <h2>{t({ ms: 'Acara & aktiviti', en: 'Events & activities' })}</h2>
          <p>
            {t({
              ms: 'Ikuti program akan datang dan daftar minat anda melalui RSVP.',
              en: 'Stay informed about upcoming programmes and register your interest through RSVP.',
            })}
          </p>
        </div>
        <div className="events">
          <div>
            {events.map((event) => (
              <div className="event" key={event.id}>
                <div className="date">
                  <b>{event.day}</b>
                  <small>{t(event.dateLabel)}</small>
                </div>
                <div>
                  <h3>{t(event.title)}</h3>
                  <p>{t(event.description)}</p>
                  <button type="button" onClick={() => onRsvp(event.title)}>
                    {t({ ms: 'RSVP / Daftar minat →', en: 'RSVP / Register interest →' })}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <aside className="calendar-box">
            <h3>{t({ ms: 'Kalendar acara', en: 'Event calendar' })}</h3>
            <p>
              {t({
                ms: 'Kalendar akan memaparkan acara PESONA yang telah disahkan, tarikh program dan ketersediaan RSVP.',
                en: 'The calendar will display confirmed PESONA events, programme dates and RSVP availability.',
              })}
            </p>
            <a className="btn dark" href={`mailto:${officialEmail}?subject=${subject}`}>
              {t({ ms: 'Tanya tentang acara', en: 'Enquire about events' })}
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
