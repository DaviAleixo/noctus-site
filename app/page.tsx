"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BootSequence } from "@/components/boot-sequence"
import { ParticleField } from "@/components/particle-field"
import { HeroSection } from "@/components/sections/hero-section"
import { NarrativeSection } from "@/components/sections/narrative-section"
import { ServicesSection } from "@/components/sections/services-section"
import { DifferentialSection } from "@/components/sections/differential-section"
import { FeedbacksSection } from "@/components/sections/feedbacks-section"
import { ContactSection } from "@/components/sections/contact-section"
import { CTASection } from "@/components/sections/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  const [showBoot, setShowBoot] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)
  
  useEffect(() => {
    // Skip boot sequence if already visited
    const hasVisited = sessionStorage.getItem("noctus-visited")
    if (hasVisited) {
      setShowBoot(false)
      setIsLoaded(true)
    }
  }, [])
  
  const handleBootComplete = () => {
    sessionStorage.setItem("noctus-visited", "true")
    setShowBoot(false)
    setTimeout(() => setIsLoaded(true), 100)
  }
  
  return (
    <>
      <AnimatePresence mode="wait">
        {showBoot && (
          <BootSequence onComplete={handleBootComplete} />
        )}
      </AnimatePresence>
      
      {!showBoot && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <ParticleField />
          
          <main className="relative z-10">
            <HeroSection />
            <NarrativeSection />
            <ServicesSection />
            <DifferentialSection />
            <FeedbacksSection />
            <ContactSection />
            <CTASection />
          </main>
          
          <Footer />
          <WhatsAppButton />
        </motion.div>
      )}
    </>
  )
}
