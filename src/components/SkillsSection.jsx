import { motion } from 'framer-motion'
import './SkillsSection.css'

const SkillsSection = ({ skills, language = 'en' }) => {
  const skillsLabel = language === 'en' ? 'Skills' : 'કુશળતા'
  const skillsSubtitle = language === 'en' ? 'Progress bars show strengths' : 'પ્રગતિ બાર શક્તિ દર્શાવે છે'

  return (
    <article className="skills-card glass-card" data-aos="fade-up">
      <div className="card-head">
        <div>
          <h2>{skillsLabel}</h2>
          <p>{skillsSubtitle}</p>
        </div>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <motion.div
            className="skill-item"
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="skill-header">
              <span>{skill.name}</span>
              <strong>{skill.level}%</strong>
            </div>
            <div className="skill-track">
              <div className="skill-fill" style={{ width: `${skill.level}%` }} />
            </div>
          </motion.div>
        ))}
      </div>
    </article>
  )
}

export default SkillsSection
