import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Services } from '@/components/sections/Services'
import { Team } from '@/components/sections/Team'
import { Portfolio } from '@/components/sections/Portfolio'
import { Process } from '@/components/sections/Process'
import { Features } from '@/components/sections/Features'
import { Contact } from '@/components/sections/Contact'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <About />
        <Services />
        <Team />
        <Portfolio />
        <Process />
        <Features />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App