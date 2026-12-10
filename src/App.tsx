import { lazy, Suspense } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Publications from './components/Publications'
import Talks from './components/Talks'
import Education from './components/Education'
import Teaching from './components/Teaching'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

const CosmicWeb = lazy(() => import('./three/CosmicWeb'))

export default function App() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Suspense fallback={null}>
          <CosmicWeb />
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-r from-void/70 via-void/20 to-transparent md:via-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_40%,transparent_35%,rgb(5_6_10/0.8)_100%)]" />
      </div>
      <Nav />
      <main>
        <Hero />
        <About />
        <Publications />
        <Talks />
        <Education />
        <Teaching />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
