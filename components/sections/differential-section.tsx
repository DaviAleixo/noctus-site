"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { 
  FaWhatsapp, 
  FaGoogle, 
  FaInstagram, 
  FaFacebook 
} from "react-icons/fa"
import { 
  SiMeta, 
  SiGoogleads, 
  SiN8N, 
  SiWordpress 
} from "react-icons/si"

const differentials = [
  "Automação avançada",
  "Tecnologia própria",
  "Integrações completas",
  "Landing pages otimizadas",
  "Estratégia personalizada",
  "Infraestrutura robusta"
]

const iconConfigs = [
  { Icon: SiMeta, color: "#0081FB" },
  { Icon: FaGoogle, color: "#4285F4" },
  { Icon: FaInstagram, color: "#E1306C" },
  { Icon: FaFacebook, color: "#1877F2" },
  { Icon: SiGoogleads, color: "#FBBC04" },
  { Icon: FaWhatsapp, color: "#25D366" },
  { Icon: SiN8N, color: "#EA4B71" },
  { Icon: SiWordpress, color: "#21759B" },
]

function OrbitLogos() {
  const orbitCount = 3
  const iconsPerOrbit = Math.ceil(iconConfigs.length / orbitCount)

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-[20rem] h-[20rem] sm:w-[26rem] sm:h-[26rem] lg:w-[34rem] lg:h-[34rem] flex items-center justify-center">
        {/* Center Circle */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-card border border-primary/30 shadow-lg flex items-center justify-center neon-border z-10">
          <span className="font-mono text-xl sm:text-2xl lg:text-3xl font-bold text-primary neon-text">N_</span>
        </div>

        {/* Generate Orbits */}
        {[...Array(orbitCount)].map((_, orbitIdx) => {
          const baseSize = 7 + (orbitIdx + 1) * 4.5
          const angleStep = (2 * Math.PI) / iconsPerOrbit

          return (
            <div
              key={orbitIdx}
              className="absolute rounded-full border border-dashed border-primary/20"
              style={{
                width: `${baseSize}rem`,
                height: `${baseSize}rem`,
                animation: `spin ${15 + orbitIdx * 8}s linear infinite ${orbitIdx % 2 === 0 ? '' : 'reverse'}`,
              }}
            >
              {iconConfigs
                .slice(orbitIdx * iconsPerOrbit, orbitIdx * iconsPerOrbit + iconsPerOrbit)
                .map((cfg, iconIdx) => {
                  const angle = iconIdx * angleStep
                  const x = 50 + 50 * Math.cos(angle)
                  const y = 50 + 50 * Math.sin(angle)

                  return (
                    <div
                      key={iconIdx}
                      className="absolute bg-card border border-primary/20 rounded-full p-1 sm:p-1.5 lg:p-2 shadow-lg"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: "translate(-50%, -50%)",
                        animation: `counter-spin ${15 + orbitIdx * 8}s linear infinite ${orbitIdx % 2 === 0 ? '' : 'reverse'}`,
                      }}
                    >
                      <cfg.Icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" style={{ color: cfg.color }} />
                    </div>
                  )
                })}
            </div>
          )
        })}
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes counter-spin {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(-360deg);
          }
        }
      `}</style>
    </div>
  )
}

export function DifferentialSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-mono text-xs md:text-sm text-primary tracking-widest">
              [ DIFERENCIAL ]
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Por que a<br />
              <span className="text-primary neon-text">Noctus?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Enquanto agências tradicionais apenas gerenciam redes sociais, a Noctus cria uma 
              <span className="text-foreground"> estrutura completa de aquisição e conversão</span> de clientes.
            </p>
            
            {/* Differentials list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {differentials.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-sm md:text-base text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Right - Orbit Logos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full h-[18rem] sm:h-[22rem] lg:h-[28rem] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full" />
            <OrbitLogos />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
