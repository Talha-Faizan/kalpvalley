import React from 'react'
import AdmissionsHero from '@/Components/Admissions/AdmissionsHero'
import Nav from '@/Components/Nav/Nav'
import EnrollmentJourney from '@/Components/Admissions/EnrollmentJourney'
import ElegibilityAndDocuments from '@/Components/Admissions/ElegibilityAndDocuments'
import AdmissionsCTA from '@/Components/Admissions/AdmissionsCTA'
import Footer from '@/Components/Footer/Footer'

const page = () => {
  return (
    <div>
        <Nav />
      <AdmissionsHero />
        <EnrollmentJourney />
        <ElegibilityAndDocuments />
        <AdmissionsCTA />
        <Footer />
    </div>
  )
}

export default page