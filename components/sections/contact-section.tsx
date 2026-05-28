"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Send, Loader2 } from "lucide-react"

const services = [
  "Tráfego Pago",
  "Automação",
  "Sites e Landing Pages",
  "Estratégia Digital",
  "Pacote Completo"
]

const investments = [
  "Não invisto ainda",
  "Até R$ 1.000/mês",
  "R$ 1.000 - R$ 5.000/mês",
  "R$ 5.000 - R$ 10.000/mês",
  "Acima de R$ 10.000/mês"
]

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setSubmitted(true)
  }
  
  return (
    <section className="relative py-32 overflow-hidden" id="contato">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="relative max-w-4xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs md:text-sm text-primary tracking-widest">
            [ CONTATO ]
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Pronto para<br />
            <span className="text-primary neon-text">crescer?</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Preencha o formulário e receba um diagnóstico gratuito do seu negócio.
          </p>
        </motion.div>
        
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-primary/10 blur-3xl" />
          
          <div className="relative bg-card/80 backdrop-blur-sm border border-primary/20 rounded-lg p-8 md:p-12 neon-border">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Mensagem enviada!</h3>
                <p className="text-muted-foreground">Entraremos em contato em breve.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField label="Nome" name="name" placeholder="Seu nome completo" required />
                  <FormField label="Empresa" name="company" placeholder="Nome da empresa" required />
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField label="WhatsApp" name="whatsapp" placeholder="(00) 00000-0000" required />
                  <FormField label="Instagram" name="instagram" placeholder="@suaempresa" />
                </div>
                
                <FormSelect label="Serviço desejado" name="service" options={services} required />
                
                <FormSelect label="Investimento atual em marketing" name="investment" options={investments} required />
                
                <FormTextarea label="Mensagem" name="message" placeholder="Conte um pouco sobre seu negócio e seus objetivos..." />
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative inline-flex items-center justify-center gap-3 px-8 py-4 font-mono text-sm uppercase tracking-wider bg-primary text-primary-foreground neon-glow transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Quero crescer minha empresa
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function FormField({ 
  label, 
  name, 
  placeholder, 
  required 
}: { 
  label: string
  name: string
  placeholder: string
  required?: boolean 
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        type="text"
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 bg-secondary/50 border border-primary/10 rounded text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
      />
    </div>
  )
}

function FormSelect({ 
  label, 
  name, 
  options, 
  required 
}: { 
  label: string
  name: string
  options: string[]
  required?: boolean 
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        className="w-full px-4 py-3 bg-secondary/50 border border-primary/10 rounded text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
      >
        <option value="">Selecione uma opção</option>
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

function FormTextarea({ 
  label, 
  name, 
  placeholder 
}: { 
  label: string
  name: string
  placeholder: string 
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-2">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={4}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-secondary/50 border border-primary/10 rounded text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
      />
    </div>
  )
}
