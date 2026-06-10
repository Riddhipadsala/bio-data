import { useEffect, useState } from 'react'
import AOS from 'aos'
import Hero from './components/Hero'
import InfoCard from './components/InfoCard'
import TimelineCard from './components/TimelineCard'
import SkillsSection from './components/SkillsSection'
import GallerySection from './components/GallerySection'
import biodata from './data/biodata'
import { translations } from './data/translations'
import './App.css'
import 'aos/dist/aos.css'

function App() {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' })
  }, [])

  const {
    hero,
    personalDetails,
    familyDetails,
    educationDetails,
    professionalInfo,
    skills,
    addressInfo,
    contactDetails,
    gallery,
  } = biodata

  return (
    <div className="app-shell">
      <Hero hero={biodata.hero} heroTranslations={translations.hero} language={language} onLanguageChange={setLanguage} />

      <main className="page-content">
        <div className="content-column">
          <InfoCard
            title={translations.sectionTitles[language].personalDetails}
            subtitle={translations.sectionTitles[language].personalDetailsSubtitle}
            items={translations.personalDetails[language]}
          />
          
          <InfoCard
            title={translations.sectionTitles[language].familyDetails}
            subtitle={translations.sectionTitles[language].familyDetailsSubtitle}
            items={translations.familyDetails[language]}
          />
          
          <InfoCard
            title={translations.sectionTitles[language].maternalDetails}
            subtitle={translations.sectionTitles[language].maternalDetailsSubtitle}
            items={translations.professionalInfo[language]}
          />
          <TimelineCard
            title={translations.sectionTitles[language].educationDetails}
            subtitle={translations.sectionTitles[language].educationDetailsSubtitle}
            entries={translations.educationDetails[language]}
            language={language}
          />
         
        </div>

        <div className="content-column">
          <GallerySection images={biodata.gallery} language={language} />
          <SkillsSection skills={translations.skills[language]} language={language} />
        </div>
      </main>

    </div>
  )
}

export default App
