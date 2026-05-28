"use client"

import FlowArt, { FlowSection } from "@/components/ui/story-scroll"

export function ServicesSection() {
  return (
    <div id="servicos">
      <FlowArt aria-label="Serviços Noctus">
        {/* Seção 1 - Tráfego Pago */}
        <FlowSection 
          aria-label="Tráfego Pago" 
          style={{ backgroundColor: '#8B5CF6', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em]">01 — Tráfego Pago</p>
          <hr className="my-[2vw] border-none border-t border-white/30" />
          <div>
            <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
              Leads
              <br />
              Qualificados
              <br />
              Sempre
            </h2>
          </div>
          <hr className="my-[2vw] border-none border-t border-white/30" />
          <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
            Meta Ads, Google Ads, captação de leads e estratégia de campanhas para atrair clientes qualificados que realmente convertem.
          </p>
          <hr className="my-[2vw] border-none border-t border-white/30" />
          <div className="flex flex-wrap gap-[3vw]">
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Meta Ads</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Campanhas otimizadas para Instagram e Facebook com segmentação precisa.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Google Ads</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Apareça no momento certo quando seu cliente está buscando solução.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Estratégia</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Planejamento completo de campanhas focadas em ROI positivo.
              </p>
            </div>
          </div>
        </FlowSection>

        {/* Seção 2 - Automação */}
        <FlowSection 
          aria-label="Automação Inteligente" 
          style={{ backgroundColor: '#000', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em]">02 — Automação</p>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <div>
            <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
              Venda
              <br />
              No
              <br />
              Piloto
              <br />
              Auto
            </h2>
          </div>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
            Fluxos no n8n, bots de WhatsApp, recuperação de clientes e integrações automáticas que trabalham 24/7.
          </p>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <div className="flex flex-wrap gap-[3vw]">
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Fluxos n8n</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Automatize processos repetitivos e ganhe tempo para o que importa.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Bots WhatsApp</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Atendimento instantâneo que qualifica e converte leads automaticamente.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Recuperação</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Sequências automáticas para recuperar clientes que abandonaram o carrinho.
              </p>
            </div>
          </div>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <div className="flex flex-wrap gap-[3vw]">
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">CRM Integrado</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Todos os dados de clientes centralizados e organizados.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Follow-up</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Nunca mais esqueça de um lead com lembretes automáticos.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Relatórios</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Dados em tempo real para tomar decisões inteligentes.
              </p>
            </div>
          </div>
        </FlowSection>

        {/* Seção 3 - Sites e Landing Pages */}
        <FlowSection 
          aria-label="Sites e Landing Pages" 
          style={{ backgroundColor: '#0A0A0A', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em]">03 — Desenvolvimento</p>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <div>
            <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
              Sites
              <br />
              Que
              <br />
              Vendem
            </h2>
          </div>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
            Landing pages modernas, sites rápidos, páginas focadas em conversão com integrações API de alta performance.
          </p>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <div className="flex flex-wrap gap-[3vw]">
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Landing Pages</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Páginas otimizadas para converter visitantes em clientes.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Performance</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Sites ultra-rápidos que carregam em menos de 2 segundos.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Integrações</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                APIs conectadas com CRM, pagamentos e automações.
              </p>
            </div>
          </div>
        </FlowSection>

        {/* Seção 4 - Estratégia Digital */}
        <FlowSection 
          aria-label="Estratégia Digital" 
          style={{ backgroundColor: '#7C3AED', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em]">04 — Estratégia</p>
          <hr className="my-[2vw] border-none border-t border-white/30" />
          <div>
            <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
              Plano
              <br />
              De
              <br />
              Ataque
            </h2>
          </div>
          <hr className="my-[2vw] border-none border-t border-white/30" />
          <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
            Planejamento de crescimento, funil de vendas, estrutura comercial e posicionamento online para dominar seu mercado.
          </p>
          <hr className="my-[2vw] border-none border-t border-white/30" />
          <div className="flex flex-wrap gap-[3vw]">
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Funil de Vendas</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Estrutura completa do primeiro contato até a venda fechada.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Posicionamento</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Destaque-se da concorrência com uma marca forte e memorável.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider">Crescimento</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-75">
                Roadmap claro para escalar seu negócio de forma sustentável.
              </p>
            </div>
          </div>
          <hr className="my-[2vw] border-none border-t border-white/30" />
          <p className="mt-auto ml-auto max-w-[50ch] text-right text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
            Cada estratégia que criamos começa com uma pergunta — isso vai trazer resultado real?
          </p>
        </FlowSection>

        {/* Seção 5 - CTA */}
        <FlowSection 
          aria-label="Começar agora" 
          style={{ backgroundColor: '#000', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em]">05 — Próximo Passo</p>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <div>
            <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
              Pronto
              <br />
              Para
              <br />
              Começar?
            </h2>
          </div>
          <hr className="my-[2vw] border-none border-t border-white/20" />
          <p className="mt-auto max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed">
            Assuma o controle do seu crescimento digital. Entre em contato agora e descubra como a Noctus pode transformar seus resultados.
          </p>
        </FlowSection>
      </FlowArt>
    </div>
  )
}
