import { useState } from 'react'
import { COLLECTIONS_CATALOG } from './data/samerickData'
import Header from './components/Header'
import ProductModal from './components/ProductModal'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'
import HeroSection from './sections/HeroSection'
import CollectionsSection from './sections/CollectionsSection'
import AtelierSection from './sections/AtelierSection'
import PersonalizedServiceSection from './sections/PersonalizedServiceSection'
import RingSizerSection from './sections/RingSizerSection'
import CustomInquirySection from './sections/CustomInquirySection'
import ReviewsSection from './sections/ReviewsSection'
import LocationSection from './sections/LocationSection'

export default function App() {
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [inquiry, setInquiry] = useState({
    material: 'Ouro 18k',
    model: COLLECTIONS_CATALOG[0].title,
    aro1: 'nao-sei',
    aro2: 'nao-aplica',
    notes: '',
  })

  const scrollToSection = (id) => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectPieceForInquiry = (piece) => {
    const materialMap = {
      ouro: 'Ouro 18k',
      prata: 'Prata 950',
      'moeda-antiga': 'Moeda Antiga',
    }
    setInquiry((prev) => ({
      ...prev,
      material: materialMap[piece.category] || prev.material,
      model: piece.title,
    }))
    scrollToSection('consulta')
  }

  const handleApplyAroToInquiry = (aro, slot = 1) => {
    setInquiry((prev) => ({
      ...prev,
      ...(slot === 2 ? { aro2: String(aro) } : { aro1: String(aro) }),
    }))
    scrollToSection('consulta')
  }

  return (
    <div className="min-h-screen surface-espresso text-[#F0E6D7]">
      <Header />

      <main>
        <HeroSection />
        <CollectionsSection onOpenPiece={setSelectedPiece} />
        <AtelierSection />
        <PersonalizedServiceSection />
        <RingSizerSection onApplyAroToInquiry={handleApplyAroToInquiry} />
        <CustomInquirySection inquiry={inquiry} setInquiry={setInquiry} />
        <ReviewsSection />
        <LocationSection />
      </main>

      <Footer />
      <MobileActionBar />

      <ProductModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onSelectForInquiry={handleSelectPieceForInquiry}
      />
    </div>
  )
}
