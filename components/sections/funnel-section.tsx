"use client"

import { useRef } from "react"

const funnelSteps = [
  { 
    num: "01", 
    title: "Atração Cirúrgica", 
    desc: "Não buscamos cliques, buscamos intenção de compra. Mapeamos o comportamento do seu cliente ideal e colocamos sua oferta exatamente onde ele já está olhando."
  },
  { 
    num: "02", 
    title: "Conversão Focada", 
    desc: "Esqueça sites institucionais confusos. Construímos ambientes de alta performance onde a única rota possível para o usuário é a ação de compra."
  },
  { 
    num: "03", 
    title: "Qualificação Implacável", 
    desc: "Filtramos os curiosos antes mesmo de chegarem ao seu time. Automações invisíveis preparam o lead e entregam ele quente para fechamento."
  },
  { 
    num: "04", 
    title: "Escala Matemática", 
    desc: "Com o método validado, injetamos tráfego com precisão. Você passa a ter controle exato do seu Custo de Aquisição e do Retorno sobre Investimento."
  }
]

export function FunnelSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  return (
    <section ref={containerRef} className="relative py-32 bg-background overflow-hidden" id="funil">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header - Bold Typography */}
        <div className="mb-24 md:mb-32">
          <span className="font-mono text-xs md:text-sm text-primary tracking-[0.2em] uppercase">
            // O Método Noctus
          </span>
          <h2 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            Não é mágica.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-800">
              É engenharia de vendas.
            </span>
          </h2>
        </div>
        
        {/* Sticky Cards Layout */}
        <div className="relative pb-24">
          {funnelSteps.map((step, i) => (
            <div 
              key={step.num}
              className="sticky top-24 md:top-32 mb-8 md:mb-16 last:mb-0 transition-all duration-500"
              style={{
                // Optional subtle scale down effect for cards behind can be done with framer-motion, 
                // but standard CSS sticky stacking looks incredibly clean on its own.
                zIndex: i + 1,
              }}
            >
              {/* The Card */}
              <div className="relative bg-neutral-900/60 backdrop-blur-2xl border border-white/5 rounded-3xl p-8 md:p-16 shadow-2xl overflow-hidden group hover:border-primary/30 transition-colors duration-500">
                
                {/* Glow effect behind the number */}
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-30 group-hover:opacity-60 transition-opacity duration-700" />
                
                <div className="grid lg:grid-cols-[auto_1fr] gap-8 lg:gap-20 items-start relative z-10">
                  
                  {/* Huge Outline Typography instead of icons */}
                  <div className="text-[5rem] md:text-[8rem] font-black leading-none tracking-tighter"
                       style={{
                         WebkitTextStroke: '2px var(--primary)',
                         color: 'transparent'
                       }}>
                    {step.num}
                  </div>
                  
                  {/* Content */}
                  <div className="lg:pt-6">
                    <h3 className="text-3xl md:text-5xl font-semibold text-white mb-6 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-lg md:text-2xl text-neutral-400 leading-relaxed font-light">
                      {step.desc}
                    </p>
                  </div>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  )
}
