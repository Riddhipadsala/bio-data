import { useEffect } from 'react'
import AOS from 'aos'
import Hero from './components/Hero'
import InfoCard from './components/InfoCard'
import TimelineCard from './components/TimelineCard'
import SkillsSection from './components/SkillsSection'
import GallerySection from './components/GallerySection'
import biodata from './data/biodata'
import './App.css'
import 'aos/dist/aos.css'

function App() {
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
      <Hero hero={hero} />

      <main className="page-content">
        <div className="content-column">
          <InfoCard
            title="Personal Details"
            subtitle="Fast facts about me"
            items={personalDetails}
          />
          
          <InfoCard
            title="Maternal Details"
            subtitle="mosar's information"
            items={professionalInfo}
          />
          <TimelineCard
            title="Education Details"
            subtitle="Academic milestones"
            entries={educationDetails}
          />
         
        </div>

        <div className="content-column">
        <InfoCard
            title="Family Details"
            subtitle="Close family background"
            items={familyDetails}
          />
          <InfoCard
            title="Academic & Address Information"
            items={addressInfo}
          />
          <GallerySection images={gallery} />
          <SkillsSection skills={skills} />
        </div>
      </main>

    </div>
  )
}

export default App
