

import { ArrowUpRight } from "lucide-react"
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal"
import { SpotlightCard } from "@/components/ui/spotlight-card"
import { SectionLabel } from "@/components/ui/section-label"
import { Badge } from "@/components/ui/badge"

import prisma from "@/lib/prisma"

export async function Portfolio() {
  const caseStudies = await prisma.caseStudy.findMany({
    orderBy: { order: "asc" }
  })
  return (
    <section id="portfolio" className="py-24 bg-paper relative border-t border-ink/20">
      <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
        <ScrollReveal>
          <SectionLabel number="02" subtitle="SELECTED WORK">CASE FILES</SectionLabel>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row md:items-start justify-between mb-24 gap-8">
          <ScrollReveal delay={0.1} className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter text-ink leading-[0.9] mb-8">
              SYSTEMS BUILT FOR<br/>SCALE AND PRECISION.
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer className="flex flex-col gap-0 border-t border-ink/20">
          {caseStudies.map((study, index) => {
            const parsedMetrics = JSON.parse(study.metrics || "[]") as {label: string, value: string}[]
            return (
            <StaggerItem key={study.id} className="group border-b border-ink/20 py-16">
              <div className="flex flex-col lg:flex-row gap-12 justify-between w-full h-full">
                <div className="max-w-2xl flex gap-8">
                  <div className="font-mono text-xs text-ink/50 tracking-widest font-bold pt-2 shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase tracking-tighter text-ink mb-6 group-hover:text-signal transition-colors leading-[0.9]">{study.title}</h3>
                    <p className="text-ink/80 text-lg leading-relaxed mb-8 font-body">
                      {study.description}
                    </p>
                    
                    <a href="#" className="inline-flex items-center gap-2 font-mono text-xs text-signal font-bold tracking-widest uppercase hover:text-signal-bright transition-colors border border-signal/20 hover:border-signal px-4 py-2">
                      OPEN CASE FILE
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="w-full lg:w-80 bg-ink p-8 flex flex-col justify-center gap-8 shrink-0 relative overflow-hidden transition-transform shadow-brutal border-2 border-ink">
                  {parsedMetrics.map(metric => (
                    <div key={metric.label} className="relative z-10">
                      <p className="font-mono text-[10px] text-paper/50 uppercase tracking-widest mb-1 font-bold">{metric.label}</p>
                      <p className="font-display text-5xl font-black uppercase tracking-tighter text-paper leading-none">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          )})}
        </StaggerContainer>
      </div>
    </section>
  )
}
