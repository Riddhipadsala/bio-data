import { useState } from 'react'
import './GallerySection.css'

const GallerySection = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <article className="gallery-card glass-card" data-aos="fade-up">
      <div className="card-head">
        <div>
          <h2>Gallery</h2>
          <p>Lightbox preview for photos</p>
        </div>
      </div>

      <div className="gallery-grid">
        {images.map((item, index) => (
          <button
            key={item.title}
            className="gallery-thumb"
            type="button"
            onClick={() => setActiveIndex(item.image)}
          >
            <img src={item.image} alt={item.title} />
            <span>{item.title}</span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="lightbox" onClick={() => setActiveIndex(null)}>
          <div className="lightbox-card" onClick={(event) => event.stopPropagation()}>
            <img src={activeIndex} alt={images.find((img) => img.image === activeIndex)?.title} />
            <div className="lightbox-copy">
              <h3>{images.find((img) => img.image === activeIndex)?.title}</h3>
              <button type="button" onClick={() => setActiveIndex(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

export default GallerySection
