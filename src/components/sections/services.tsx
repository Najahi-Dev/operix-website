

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
    <section id="services" className="py-24 bg-paper relative text-ink border-t border-ink/20">
      <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
        <ScrollReveal>
          <SectionLabel number="01" subtitle="FOR BUSINESSES THAT CANNOT FAIL">CORE CAPABILITIES</SectionLabel>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row md:items-start justify-between mb-24 gap-12">
          <ScrollReveal delay={0.1} className="max-w-3xl">
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase tracking-tighter text-ink leading-[0.9] mb-8">
              ENGINEERING.<br />PROPER SCALE.
            </h2>
            <p className="text-lg md:text-xl text-ink/80 max-w-xl font-body">
              We do not build generic software. We engineer systems that power real-time transactions, manage complex data architectures, and run businesses flawlessly.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2} className="w-full md:w-96 shrink-0 mt-8 md:mt-0">
             {/* Brutalist Callout Card mimicking the screenshot's price card */}
             <div className="border-2 border-ink bg-ink text-paper p-8 shadow-brutal relative">
               <p className="font-mono text-xs text-signal uppercase tracking-widest font-bold mb-4">THE OPERIX STANDARD</p>
               <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tighter mb-6 leading-none text-paper">FLAWLESS<br />EXECUTION</h3>
               <p className="text-paper/80 text-sm leading-relaxed mb-8">
                 Full-stack engineering, from physical POS hardware integration to robust cloud architectures. We build for the long run.
               </p>
               <div className="border border-paper/20 px-4 py-2 font-mono text-xs uppercase tracking-widest inline-block hover:bg-paper hover:text-ink transition-colors cursor-pointer">
                 SEE OUR PROCESS &rarr;
               </div>
             </div>
          </ScrollReveal>
        </div>

        {/* Swiss Minimalist 4-Column Grid */}
        <div className="border-t border-b border-ink/20 pt-12 pb-12">
          <p className="font-mono text-xs font-bold tracking-widest uppercase mb-12 text-ink">A SYSTEM WITH A JOB TO DO</p>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-0 gap-y-12">
            {services.map((service, index) => {
              return (
              <StaggerItem key={service.id} className="lg:border-r border-ink/20 lg:pr-8 lg:px-8 first:pl-0 last:border-r-0">
                <div className="flex flex-col h-full">
                  <div className="font-mono text-xs text-ink/50 mb-4 tracking-widest font-bold">
                    {String(index + 1).padStart(2, '0')} / {service.title.toUpperCase()}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-black uppercase tracking-tighter text-ink mb-4 leading-tight">
                    {service.title}.
                  </h3>
                  <p className="text-base text-ink/70 leading-relaxed font-body">
                    {service.description}
                  </p>
                </div>
              </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
