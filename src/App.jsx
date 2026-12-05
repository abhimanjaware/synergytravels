import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
          <TrustBar />
          <Services />

      </main>
    </>
  )
}