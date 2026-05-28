"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

interface BootSequenceProps {
  onComplete: () => void
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [phase, setPhase] = useState(0)
  const [text, setText] = useState("")
  const fullText = "NOCTUS_"
  
  useEffect(() => {
    if (phase === 0) {
      let i = 0
      const interval = setInterval(() => {
        if (i <= fullText.length) {
          setText(fullText.slice(0, i))
          i++
        } else {
          clearInterval(interval)
          setTimeout(() => setPhase(1), 500)
        }
      }, 150)
      return () => clearInterval(interval)
    }
    
    if (phase === 1) {
      setTimeout(() => setPhase(2), 1000)
    }
    
    if (phase === 2) {
      setTimeout(() => setPhase(3), 1500)
    }
    
    if (phase === 3) {
      setTimeout(() => onComplete(), 800)
    }
  }, [phase, onComplete])
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
      >
        {/* Logo typing */}
        <motion.div className="relative">
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-8xl font-mono font-bold tracking-tighter text-foreground"
          >
            {text}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-primary"
            >
              |
            </motion.span>
          </motion.h1>
          
          {phase >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 font-mono text-sm md:text-base text-muted-foreground"
            >
              Inicializando sistema de crescimento...
            </motion.div>
          )}
        </motion.div>
        
        {/* Loading lines */}
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 pointer-events-none overflow-hidden"
          >
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ 
                  x: "100vw", 
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.05,
                  ease: "easeOut"
                }}
                className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                style={{ top: `${5 + i * 5}%` }}
              />
            ))}
          </motion.div>
        )}
        
        {/* Particle effect */}
        {phase >= 2 && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0,
                  scale: 0,
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800)
                }}
                animate={{ 
                  opacity: [0, 0.6, 0],
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.03,
                  ease: "easeOut"
                }}
                className="absolute w-1 h-1 rounded-full bg-primary"
              />
            ))}
          </div>
        )}
        
        {/* System ready */}
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-20 font-mono text-xs text-primary"
          >
            [SISTEMA PRONTO]
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
