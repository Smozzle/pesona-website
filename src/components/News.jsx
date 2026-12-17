import { newsItems } from '../data/content.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function News() {
  const { t } = useLang()

  return (
    <section className="section" id="news">
      <div className="container">
        <div className="section-head">
          <div className="kicker">{t({ ms: 'Apa yang berlaku', en: 'What’s happening' })}</div>
          <h2>{t({ ms: 'Berita & galeri', en: 'News & gallery' })}</h2>
          <p>
            {t({
              ms: 'Berita, buletin dan detik-detik bersama komuniti PESONA.',
              en: 'Updates, bulletins and moments from the PESONA community.',
            })}
          </p>
        </div>
        <div className="news-grid">
          {newsItems.map((item) => (
            <article className="card" style={{ padding: 0 }} key={item.id}>
              <div className="news-img">{t(item.image)}</div>
              <div className="news-body">
                <small>{t(item.tag)}</small>
                <h3>{t(item.title)}</h3>
                <p>{t(item.summary)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
