export default function LeaderCard({ leader }) {
  return (
    <article className="leader">
      <div className="avatar">
        {leader.photo ? <img src={leader.photo} alt={leader.name ?? leader.position} /> : '＋'}
      </div>
      <strong>{leader.position}</strong>
      <p>{leader.name ?? 'Name & profile to be added'}</p>
    </article>
  )
}
