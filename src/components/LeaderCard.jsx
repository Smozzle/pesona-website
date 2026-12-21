import { useLang } from '../i18n/LanguageContext.jsx'

export default function LeaderCard({ leader }) {
  const { t } = useLang()
  const position = t(leader.position)

  return (
    <article className="leader">
      <div className="avatar">
        {leader.photo ? <img src={leader.photo} alt={leader.name ?? position} /> : '＋'}
      </div>
      {leader.name ? (
        <>
          <strong>{leader.name}</strong>
          <small>{position}</small>
          {leader.bio && <p className="leader-bio">{t(leader.bio)}</p>}
          {leader.expertise?.length > 0 && (
            <ul className="leader-tags" aria-label={t({ ms: 'Kepakaran', en: 'Expertise' })}>
              {leader.expertise.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <>
          <strong>{position}</strong>
          <p>{t({ ms: 'Nama & profil akan ditambah', en: 'Name & profile to be added' })}</p>
        </>
      )}
    </article>
  )
}
