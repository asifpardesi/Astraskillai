import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Courses from './components/Courses'
import WhyChooseUs from './components/WhyChooseUs'
import HowItWorks from './components/HowItWorks'
import EnrollForm from './components/EnrollForm'
import EnrollModal from './components/EnrollModal'
import Footer from './components/Footer'
import WhatsAppChat from './components/WhatsAppChat'

function App() {
  const [selectedCourse, setSelectedCourse] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // Open modal popup when any Enroll button is clicked
  const handleOpenEnroll = useCallback((courseId = '') => {
    if (courseId) {
      setSelectedCourse(courseId)
    }
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
  }, [])

  return (
    <>
      <Navbar 
        onNavigate={scrollTo} 
        onOpenEnroll={handleOpenEnroll} 
      />
      <main>
        <Hero 
          onNavigate={scrollTo} 
          onOpenEnroll={handleOpenEnroll} 
        />
        <AboutUs 
          onOpenEnroll={handleOpenEnroll} 
        />
        <Courses 
          onSelectCourse={handleOpenEnroll} 
        />
        <WhyChooseUs />
        <HowItWorks />
        <EnrollForm 
          selectedCourse={selectedCourse} 
        />
      </main>
      <Footer 
        onOpenEnroll={handleOpenEnroll} 
      />

      <WhatsAppChat />

      {/* Modern Pop-up Enrollment Modal */}
      <EnrollModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selectedCourse={selectedCourse}
      />
    </>
  )
}

export default App
