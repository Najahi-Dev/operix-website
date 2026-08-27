"use client"

import { ArrowUpRight } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { Badge } from "@/components/ui/badge"

const CASE_STUDIES = [
  {
    title: "Apex Retail Checkout",
    client: "National Retail Chain",
    tags: ["POS System", "System Integration"],
    description: "Re-engineered a legacy checkout system across 450+ stores, reducing transaction latency by 72% and virtually eliminating offline downtime during peak holiday seasons.",
    metrics: [
      { label: "Latency", value: "-72%" },
      { label: "Uptime", value: "99.99%" }
    ],
  },
  {
    title: "Nexus Supply Cloud",
    client: "Global Logistics Provider",
    tags: ["Custom SaaS", "Data Architecture"],
    description: "Built a high-throughput logistics management platform processing over 2 million tracking events daily with real-time reporting capabilities.",
    metrics: [
      { label: "Events/Day", value: "2M+" },
      { label: "Reporting", value: "Real-time" }
    ],
  },
  {
    title: "Meridian Pay API",
    client: "Fintech Startup",
    tags: ["API Development", "Security"],
    description: "Developed a PCI-compliant payment orchestration layer connecting multiple payment processors with sub-100ms routing decisions.",
    metrics: [
      { label: "Routing", value: "<100ms" },
      { label: "Compliance", value: "PCI-DSS" }
    ],
  }
]

export function Portfolio() {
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

        <div className="flex flex-col gap-12">
          {CASE_STUDIES.map((study, index) => (
            <ScrollReveal key={study.title} delay={0.1} className="group">
              <div className="border border-steel/20 bg-white hover:border-signal/50 transition-colors p-8 md:p-12 flex flex-col lg:flex-row gap-12 justify-between">
                
                <div className="max-w-xl">
                  <div className="flex gap-2 mb-6 flex-wrap">
                    {study.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-ink border-steel/30">{tag}</Badge>
                    ))}
                  </div>
                  <h3 className="text-3xl font-display font-bold text-ink mb-2 group-hover:text-signal transition-colors">{study.title}</h3>
                  <p className="text-sm font-mono text-steel uppercase tracking-widest mb-6">{study.client}</p>
                  <p className="text-ink/80 text-lg leading-relaxed mb-8">
                    {study.description}
                  </p>
                  
                  <a href="#" className="inline-flex items-center gap-2 font-mono text-sm text-signal font-semibold hover:text-signal-bright transition-colors">
                    VIEW CASE STUDY
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="lg:w-72 bg-slate p-6 flex flex-col justify-center gap-6 shrink-0 relative overflow-hidden group-hover:-translate-y-1 transition-transform">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                     <span className="font-mono text-6xl font-bold">0{index + 1}</span>
                  </div>
                  {study.metrics.map(metric => (
                    <div key={metric.label} className="relative z-10">
                      <p className="font-mono text-xs text-steel uppercase tracking-widest mb-1">{metric.label}</p>
                      <p className="font-display text-4xl font-bold text-paper">{metric.value}</p>
                    </div>
                  ))}
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
