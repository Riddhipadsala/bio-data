import './InfoCard.css'

const InfoCard = ({ title, subtitle, items }) => {
  return (
    <article className="info-card glass-card" data-aos="fade-up">
      <div className="card-head">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="info-grid">
        {items.map((item, index) => (
          <div className="info-row" key={`${item.label}-${index}`}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </article>
  )
}

export default InfoCard
