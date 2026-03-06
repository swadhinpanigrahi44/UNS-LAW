import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import About from './components/About'
import PracticeAreas from './components/PracticeAreas'
import Affiliations from './components/Affiliations'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <PracticeAreas />
      <Affiliations />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
