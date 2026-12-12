import Nav from './components/Nav'
import Hero from './components/Hero'
import {
  Services,
  Sectors,
  Work,
  Process,
  About,
  Engagements,
  FAQ,
  FinalCTA,
  Footer,
} from './components/Sections'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Sectors />
        <Work />
        <Process />
        <About />
        <Engagements />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
