import Nav from './components/Nav'
import Hero from './components/Hero'
import {
  Problems,
  Solution,
  Services,
  Work,
  Engagements,
  Municipal,
  FinalCTA,
  Footer,
} from './components/Sections'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-lg focus:bg-hivis focus:px-4 focus:py-2 focus:font-semibold focus:text-nightyard"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Problems />
        <Solution />
        <Services />
        <Work />
        <Engagements />
        <Municipal />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
