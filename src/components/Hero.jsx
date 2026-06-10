import { motion } from 'framer-motion'
import { FiMail, FiPhone } from 'react-icons/fi'
import { FaWhatsapp, FaLinkedinIn } from 'react-icons/fa'
import profileImg from '../profile.svg'
import './Hero.css'

const Hero = ({ hero, heroTranslations, language, onLanguageChange }) => {
  const translatedData = heroTranslations?.[language] || heroTranslations?.en || {}
  const locationLabel = language === 'en' ? 'Location' : 'સ્થાન'
  
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" />
      <div className="hero-shapes">
        <span className="shape shape-1" />
        <span className="shape shape-2" />
        <span className="shape shape-3" />
      </div>

      <div className="language-toggle">
        <button 
          className={`lang-btn ${language === 'en' ? 'active' : ''}`}
          onClick={() => onLanguageChange('en')}
        >
          English
        </button>
        <button 
          className={`lang-btn ${language === 'gu' ? 'active' : ''}`}
          onClick={() => onLanguageChange('gu')}
        >
          ગુજરાતી
        </button>
      </div>

      <motion.div
        className="hero-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className="hero-content">
          <p className="eyebrow">Luxury Biodata</p>
          <h1>{translatedData.name || hero.name}</h1>
          <p className="hero-tagline">{hero.tagline}</p>
          <p className="hero-description">{hero.description}</p>

          <div className="hero-meta">
            <div>
              <span>{locationLabel}</span>
              <strong>{translatedData.location || hero.location}</strong>
            </div>
          
          </div>

          <div className="hero-actions">
          
            <a href={`tel:${hero.phone}`} className="button button-secondary">
              <FiPhone /> 80003 35134
            </a>
          </div>

        </div>

        <div className="hero-portrait" data-aos="zoom-in">
          <div className="portrait-glass" />
          <img src="/5E2A9479-01.jpeg" alt={translatedData.name || hero.name} />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
