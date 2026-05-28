"use client"

import { motion } from "framer-motion"

const team = [
  {
    name: "Mateus",
    role: "Estratégia, Automação & Comercial",
    responsibilities: ["Prospecção", "Estratégia de Anúncios", "Fluxos n8n", "Vendas"],
    initial: "M"
  },
  {
    name: "Davi",
    role: "Tecnologia, Desenvolvimento & Infraestrutura",
    responsibilities: ["Landing Pages", "APIs", "Backend", "Infraestrutura"],
    initial: "D"
  },
  {
    name: "Vitor",
    role: "Visual & Tráfego",
    responsibilities: ["Criativos", "Vídeos", "Reels", "Gestão de Tráfego"],
    initial: "V"
  }
]

export function TeamSection() {
  return (
    <section className="relative py-32 overflow-hidden" id="equipe">
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="font-mono text-xs md:text-sm text-primary tracking-widest">
            [ EQUIPE ]
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Quem faz<br />
            <span className="text-primary neon-text">acontecer.</span>
          </h2>
        </motion.div>
        
        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-card/50 backdrop-blur-sm border border-primary/10 rounded-lg p-8 hover:border-primary/30 transition-all h-full neon-border">
                {/* Avatar */}
                <div className="mb-6 relative inline-block">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 flex items-center justify-center border border-primary/30">
                    <span className="text-3xl font-bold text-primary neon-text">
                      {member.initial}
                    </span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-background" />
                </div>
                
                {/* Info */}
                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                <p className="text-sm text-primary mb-4">{member.role}</p>
                
                {/* Responsibilities */}
                <div className="space-y-2">
                  {member.responsibilities.map((resp) => (
                    <div key={resp} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {resp}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
