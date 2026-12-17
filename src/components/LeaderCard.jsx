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
