export default function LeaderCard({ leader }) {
  return (
    <article className="leader">
      <div className="avatar">
        {leader.photo ? <img src={leader.photo} alt={leader.name ?? leader.position} /> : '＋'}
      </div>
      {leader.name ? (
        <>
          <strong>{leader.name}</strong>
          <small>{leader.position}</small>
        </>
      ) : (
        <>
          <strong>{leader.position}</strong>
          <p>Name &amp; profile to be added</p>
        </>
      )}
    </article>
  )
}
