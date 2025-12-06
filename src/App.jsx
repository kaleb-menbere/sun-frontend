import Header from './components/Header'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ProductsSection from './components/ProductsSection'
import PartnershipSection from './components/PartnershipSection'
import AccreditationSection from './components/AccreditationSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <PartnershipSection />
        <AccreditationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App