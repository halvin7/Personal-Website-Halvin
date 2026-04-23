import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import ExperienceTestimonials from './sections/ExperienceTestimonials'
import Blog from './sections/Blog'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0d1a] text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceTestimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
