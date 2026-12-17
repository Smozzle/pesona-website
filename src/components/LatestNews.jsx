import { useLang } from '../i18n/LanguageContext.jsx'

export default function LatestNews() {
  const { t } = useLang()

  return (
    <section className="latest">
      <div className="container latestin">
        <span className="latest-tag">{t({ ms: 'Berita terkini', en: 'Latest news' })}</span>
        <span className="latest-text">
          {t({
            ms: 'Pengumuman rasmi PESONA akan dipaparkan di sini setelah diterbitkan.',
            en: 'Official PESONA announcements will appear here once published.',
          })}
        </span>
        <a href="#news">{t({ ms: 'Lihat semua berita →', en: 'View all news →' })}</a>
      </div>
    </section>
  )
}
