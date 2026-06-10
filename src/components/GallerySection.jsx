import { useState } from 'react'
import './GallerySection.css'

const GallerySection = ({ images, language = 'en' }) => {
  const [activeIndex, setActiveIndex] = useState(null)

  const getTitle = (item) => {
    if (language === 'gu' && item.titleGu) return item.titleGu
    return item.titleEn || item.title || ''
  }

  const galleryLabel = language === 'en' ? 'Gallery' : 'ગેલરી'
  const gallerySubtitle = language === 'en' ? 'Lightbox preview for photos' : 'ફોટો માટે લાઇટબોક્સ પૂર્વાવલોકન'
  const closeButton = language === 'en' ? 'Close' : 'બંધ કરો'

  return (
    <article className="gallery-card glass-card" data-aos="fade-up">
      <div className="card-head">
        <div>
          <h2>{galleryLabel}</h2>
          <p>{gallerySubtitle}</p>
        </div>
      </div>

      <div className="gallery-grid">
        {images.map((item, index) => (
          <button
            key={item.image}
            className="gallery-thumb"
            type="button"
            onClick={() => setActiveIndex(item.image)}
          >
            <img src={item.image} alt={getTitle(item)} />
            <span>{getTitle(item)}</span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="lightbox" onClick={() => setActiveIndex(null)}>
          <div className="lightbox-card" onClick={(event) => event.stopPropagation()}>
            <img src={activeIndex} alt={getTitle(images.find((img) => img.image === activeIndex))} />
            <div className="lightbox-copy">
              <h3>{getTitle(images.find((img) => img.image === activeIndex))}</h3>
              <button type="button" onClick={() => setActiveIndex(null)}>
                {closeButton}
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

export default GallerySection
