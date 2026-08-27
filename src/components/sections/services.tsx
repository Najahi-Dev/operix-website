

import { Server, Smartphone, Cpu, ShieldCheck } from "lucide-react"
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal"
import { SpotlightCard } from "@/components/ui/spotlight-card"
import { SectionLabel } from "@/components/ui/section-label"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

import * as LucideIcons from "lucide-react"
import prisma from "@/lib/prisma"

export async function Services() {
  const services = await prisma.service.findMany({
    orderBy: { order: "asc" }
  })
  return (
    <section id="services" className="py-24 bg-ink relative">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <SectionLabel number="01">Core Capabilities</SectionLabel>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <ScrollReveal delay={0.1} className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-paper mb-6">
              Engineering solutions for physical and digital commerce.
            </h2>
            <p className="text-lg text-paper/80">
              We do not build generic software. We engineer systems that power real-time transactions, manage complex data architectures, and run businesses flawlessly.
            </p>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = (LucideIcons as any)[service.iconName] || LucideIcons.CheckCircle
            
            return (
            <StaggerItem key={service.id}>
              <SpotlightCard className="h-full group hover:-translate-y-1 transition-all duration-300">
                <CardHeader>
                  <div className="h-12 w-12 rounded-sm bg-ink border border-steel/30 flex items-center justify-center mb-4 group-hover:border-signal/50 transition-colors">
                    <Icon className="h-6 w-6 text-signal" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-steel group-hover:text-paper/80 transition-colors">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </SpotlightCard>
            </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
