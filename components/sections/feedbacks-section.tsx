"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { TestimonialStack, Testimonial } from "@/components/ui/glass-testimonial-swiper"
import { TrendingUp, Clock, Target, Users } from "lucide-react"

const feedbacks: Testimonial[] = [
  {
    id: 1,
    initials: "CM",
    name: "Carlos Mendes",
    role: "CEO, TechFlow Solutions",
    quote: "A Noctus transformou completamente nossa presença digital. Em 3 meses, triplicamos nossos leads qualificados e o ROI das campanhas superou todas as expectativas.",
    tags: [{ text: "+312% ROI", type: "featured" }, { text: "Tráfego Pago", type: "default" }],
    stats: [{ icon: TrendingUp, text: "Hoje às 09:41" }],
    avatarGradient: "linear-gradient(135deg, #a855f7, #6b21a8)"
  },
  {
    id: 2,
    initials: "AS",
    name: "Amanda Silva",
    role: "Diretora de Marketing, Startup Hub",
    quote: "A automação que implementaram mudou nosso jogo. Antes perdíamos 70% dos leads por demora no atendimento. Agora convertemos em minutos, não dias.",
    tags: [{ text: "5min resposta", type: "featured" }, { text: "Automação", type: "default" }],
    stats: [{ icon: Clock, text: "Ontem às 14:23" }],
    avatarGradient: "linear-gradient(135deg, #a855f7, #6b21a8)"
  },
  {
    id: 3,
    initials: "RA",
    name: "Roberto Alves",
    role: "Fundador, E-commerce Prime",
    quote: "Profissionalismo e resultados reais. A equipe entende de verdade como funciona o funil de vendas digital. Recomendo de olhos fechados.",
    tags: [{ text: "+180% vendas", type: "featured" }, { text: "E-commerce", type: "default" }],
    stats: [{ icon: Target, text: "Ontem às 11:05" }],
    avatarGradient: "linear-gradient(135deg, #a855f7, #6b21a8)"
  },
  {
    id: 4,
    initials: "JC",
    name: "Juliana Costa",
    role: "Head de Growth, FinTech Brasil",
    quote: "O diferencial da Noctus é a visão estratégica. Não vendem apenas anúncios, constroem máquinas de aquisição de clientes que funcionam no piloto automático.",
    tags: [{ text: "47 leads/dia", type: "featured" }, { text: "Estratégia", type: "default" }],
    stats: [{ icon: Users, text: "Segunda às 16:30" }],
    avatarGradient: "linear-gradient(135deg, #a855f7, #6b21a8)"
  }
]

export function FeedbacksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-mono mb-6">
            // DEPOIMENTOS
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
              Quem confia
            </span>
            <br />
            na Noctus
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Resultados reais de empresas que escolheram crescer com estratégia
          </p>
        </motion.div>

        {/* Feedbacks Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <TestimonialStack testimonials={feedbacks} />
        </motion.div>
      </div>
    </section>
  )
}
