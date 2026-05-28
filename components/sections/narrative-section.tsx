"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const statements = [
  "Empresas desperdiçam atenção.",
  "Cliques não significam vendas.",
  "Sistemas convertem.",
  "Marketing sem tecnologia é barulho."
]

export function NarrativeSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  return (
    <section ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Background line */}
      <motion.div
        style={{ scaleY: scrollYProgress }}
        className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent origin-top"
      />
      
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        {statements.map((statement, i) => (
          <StatementBlock key={i} text={statement} index={i} />
        ))}
      </div>
    </section>
  )
}

function StatementBlock({ text, index }: { text: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"]
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 1, 1])
  const x = useTransform(
    scrollYProgress, 
    [0, 0.5, 1], 
    [index % 2 === 0 ? -50 : 50, 0, 0]
  )
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1])
  
  return (
    <motion.div
      ref={ref}
      style={{ opacity, x, scale }}
      className={`py-20 md:py-32 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}
    >
      <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight">
        {text}
      </h2>
      
      {index === statements.length - 1 && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-xl md:text-2xl text-primary neon-text"
        >
          Estruturas geram clientes.
        </motion.p>
      )}
    </motion.div>
  )
}
