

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
    <section id="portfolio" className="py-24 bg-paper relative">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <SectionLabel number="02" className="text-graphite">Selected Work</SectionLabel>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <ScrollReveal delay={0.1} className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-ink mb-6">
              Systems built for scale, speed, and precision.
            </h2>
          </ScrollReveal>
        </div>

        <StaggerContainer className="flex flex-col gap-12">
          {caseStudies.map((study, index) => {
            const parsedMetrics = JSON.parse(study.metrics || "[]") as {label: string, value: string}[]
            return (
            <StaggerItem key={study.id} className="group">
              <SpotlightCard className="bg-white border-steel/20 p-8 md:p-12">
                <div className="flex flex-col lg:flex-row gap-12 justify-between w-full h-full">
                  <div className="max-w-xl">
                    <h3 className="text-3xl font-display font-bold text-ink mb-2 group-hover:text-signal transition-colors">{study.title}</h3>
                    <p className="text-ink/80 text-lg leading-relaxed mb-8">
                      {study.description}
                    </p>
                    
                    <a href="#" className="inline-flex items-center gap-2 font-mono text-sm text-signal font-semibold hover:text-signal-bright transition-colors">
                      VIEW CASE STUDY
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="lg:w-72 bg-slate p-6 flex flex-col justify-center gap-6 shrink-0 relative overflow-hidden group-hover:-translate-y-1 transition-transform rounded-sm">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                       <span className="font-mono text-6xl font-bold">0{index + 1}</span>
                    </div>
                    {parsedMetrics.map(metric => (
                      <div key={metric.label} className="relative z-10">
                        <p className="font-mono text-xs text-steel uppercase tracking-widest mb-1">{metric.label}</p>
                        <p className="font-display text-4xl font-bold text-paper">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          )})}
        </StaggerContainer>
      </div>
    </section>
  )
}
