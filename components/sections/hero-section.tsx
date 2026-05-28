"use client"

import { motion } from "framer-motion"
import { useEffect, useRef } from "react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-8">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(168, 85, 247, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Typography */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="font-mono text-xs md:text-sm text-primary tracking-widest">
                [ SISTEMA DE CRESCIMENTO ]
              </span>
            </motion.div>
            
            <div className="space-y-2">
              {["CLIENTES", "NÃO", "CAEM", "DO CÉU."].map((word, i) => (
                <motion.h1
                  key={word}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter leading-[0.85]"
                >
                  {word}
                </motion.h1>
              ))}
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-xl md:text-2xl text-primary neon-text font-light"
            >
              Eles são construídos.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              A Noctus Company une marketing, tecnologia e automação para trazer mais clientes, agendamentos e vendas para seu negócio.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 font-mono text-sm uppercase tracking-wider border border-primary/30 text-foreground hover:bg-primary/10 transition-all neon-border"
              >
                Falar no WhatsApp
              </a>
            </motion.div>
          </div>
          
          {/* Right - 3D Parallax Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative"
          >
            <ParallaxDashboard />
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function ParallaxDashboard() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const layersRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleMouseMove = (e: MouseEvent) => {
      const x = (window.innerWidth / 2 - e.pageX) / 25
      const y = (window.innerHeight / 2 - e.pageY) / 25

      canvas.style.transform = `rotateX(${55 + y / 2}deg) rotateZ(${-25 + x / 2}deg)`

      layersRef.current.forEach((layer, index) => {
        if (!layer) return
        const depth = (index + 1) * 15
        const moveX = x * (index + 1) * 0.2
        const moveY = y * (index + 1) * 0.2
        layer.style.transform = `translateZ(${depth}px) translate(${moveX}px, ${moveY}px)`
      })
    }

    canvas.style.opacity = '0'
    canvas.style.transform = 'rotateX(90deg) rotateZ(0deg) scale(0.8)'
    
    const timeout = setTimeout(() => {
      canvas.style.transition = 'all 2.5s cubic-bezier(0.16, 1, 0.3, 1)'
      canvas.style.opacity = '1'
      canvas.style.transform = 'rotateX(55deg) rotateZ(-25deg) scale(1)'
    }, 300)

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(timeout)
    }
  }, [])

  return (
    <div className="relative" style={{ perspective: '2000px' }}>
      {/* Glow effect */}
      <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
      
      <div 
        ref={canvasRef}
        className="relative w-[280px] h-[200px] md:w-[350px] md:h-[250px] lg:w-[400px] lg:h-[280px] mx-auto"
        style={{ transformStyle: 'preserve-3d', transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Layer 1 - Base Dashboard */}
        <div 
          ref={(el) => { if (el) layersRef.current[0] = el }}
          className="absolute inset-0 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-lg p-3 md:p-4 lg:p-5 neon-border"
          style={{ transition: 'transform 0.5s ease' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-2 md:mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-mono text-[10px] md:text-xs text-muted-foreground">SISTEMA ATIVO</span>
            </div>
            <span className="font-mono text-[10px] md:text-xs text-primary">NOCTUS_</span>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-2 md:gap-3 mb-2 md:mb-4">
            <StatCard label="Leads Hoje" value="47" trend="+12%" />
            <StatCard label="Conversão" value="23%" trend="+5%" />
          </div>
          
          {/* Graph */}
          <div className="h-10 md:h-14 lg:h-16 relative overflow-hidden rounded border border-primary/10">
            <div className="absolute inset-0 flex items-end gap-1 p-2">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.5, delay: 1.5 + i * 0.05 }}
                  className="flex-1 bg-gradient-to-t from-primary/80 to-primary/20 rounded-sm"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Layer 2 - Stats Overlay */}
        <div 
          ref={(el) => { if (el) layersRef.current[1] = el }}
          className="absolute inset-0 pointer-events-none hidden md:block"
          style={{ transition: 'transform 0.5s ease' }}
        >
          <div className="absolute -top-3 -right-3 lg:-top-4 lg:-right-4 bg-card/95 border border-primary/20 rounded-lg p-2 lg:p-3 shadow-lg neon-border">
            <div className="font-mono text-[10px] lg:text-xs text-muted-foreground">Campanhas</div>
            <div className="flex items-baseline gap-1">
              <span className="text-base lg:text-xl font-bold">8</span>
              <span className="text-[10px] lg:text-xs text-primary">Ativas</span>
            </div>
          </div>
          
          <div className="absolute -bottom-3 -left-3 lg:-bottom-4 lg:-left-4 bg-card/95 border border-primary/20 rounded-lg p-2 lg:p-3 shadow-lg neon-border">
            <div className="font-mono text-[10px] lg:text-xs text-muted-foreground">Automacoes</div>
            <div className="flex items-baseline gap-1">
              <span className="text-base lg:text-xl font-bold">156</span>
              <span className="text-[10px] lg:text-xs text-primary">Disparos</span>
            </div>
          </div>
        </div>

        {/* Layer 3 - Activity Feed */}
        <div 
          ref={(el) => { if (el) layersRef.current[2] = el }}
          className="absolute inset-0 pointer-events-none hidden lg:block"
          style={{ transition: 'transform 0.5s ease' }}
        >
          <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-card/95 border border-primary/20 rounded-lg p-3 shadow-lg neon-border w-48">
            <div className="font-mono text-[10px] text-muted-foreground mb-2">ATIVIDADE RECENTE</div>
            <div className="space-y-2">
              <ActivityItem type="lead" text="Novo lead capturado" time="agora" />
              <ActivityItem type="whatsapp" text="Mensagem enviada" time="2min" />
              <ActivityItem type="conversion" text="Lead convertido" time="5min" />
            </div>
          </div>
        </div>

        {/* Contour Lines */}
        <div 
          className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] pointer-events-none opacity-30"
          style={{ 
            backgroundImage: 'repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(168, 85, 247, 0.1) 41px, transparent 42px)',
            transform: 'translateZ(120px)'
          }}
        />
      </div>
    </div>
  )
}

function StatCard({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="bg-secondary/50 rounded p-2 md:p-3 border border-primary/10">
      <div className="font-mono text-[8px] md:text-[10px] text-muted-foreground mb-1">{label}</div>
      <div className="flex items-baseline gap-1 md:gap-2">
        <span className="text-sm md:text-lg font-bold text-foreground">{value}</span>
        <span className="text-[10px] md:text-xs text-primary">{trend}</span>
      </div>
    </div>
  )
}

function ActivityItem({ type, text, time }: { type: string; text: string; time: string }) {
  const colors = {
    lead: "bg-green-500",
    whatsapp: "bg-primary",
    conversion: "bg-yellow-500",
    campaign: "bg-blue-500"
  }
  
  return (
    <div className="flex items-center gap-2 text-[10px]">
      <div className={`w-1.5 h-1.5 rounded-full ${colors[type as keyof typeof colors]}`} />
      <span className="text-muted-foreground flex-1">{text}</span>
      <span className="font-mono text-muted-foreground/60">{time}</span>
    </div>
  )
}
