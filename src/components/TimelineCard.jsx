import './TimelineCard.css'

const TimelineCard = ({ title, subtitle, entries }) => {
  return (
    <article className="timeline-card glass-card" data-aos="fade-up">
      <div className="card-head">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="timeline-list">
        {entries.map((item) => (
          <div className="timeline-item" key={item.label}>
            <div className="timeline-title">
              <strong>{item.label}</strong>
              <span>{item.period}</span>
            </div>
            <p>{item.institution}</p>
            <p>{item.notes}</p>
          </div>
        ))}
      </div>
    </article>
  )
}

export default TimelineCard
