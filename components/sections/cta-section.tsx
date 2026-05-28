"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[100px] rounded-full" />
      </div>
      
      <div className="relative max-w-4xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* Terminal-style text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-sm text-muted-foreground mb-8"
          >
            <TypeWriter text="SISTEMA PRONTO." />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-12"
          >
            Deseja iniciar aquisição<br />
            <span className="text-primary neon-text">de clientes?</span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2 }}
          >
            <a
              href="#contato"
              className="group relative inline-flex items-center justify-center gap-4 px-12 py-6 font-mono text-base md:text-lg uppercase tracking-wider bg-primary text-primary-foreground neon-glow transition-all hover:scale-105"
            >
              <span className="relative z-10">Ativar Noctus</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              
              {/* Animated border */}
              <div className="absolute inset-0 border-2 border-primary opacity-50" />
              <div className="absolute inset-[-4px] border border-primary/30" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function TypeWriter({ text }: { text: string }) {
  return (
    <motion.span
      initial={{ opacity: 1 }}
      className="inline-block"
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.08 }}
        >
          {char}
        </motion.span>
      ))}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="text-primary"
      >
        _
      </motion.span>
    </motion.span>
  )
}
