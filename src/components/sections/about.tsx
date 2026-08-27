"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { AnimatedCounter } from "@/components/ui/animated-counter"

export function About() {
  return (
    <section id="about" className="py-24 bg-paper relative border-t border-ink/20">
      <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
        <ScrollReveal>
          <SectionLabel number="03" subtitle="THE OPERIX STORY">ABOUT THE STUDIO</SectionLabel>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-start mt-16">
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter text-ink leading-[0.9] mb-8">
              LOGIC SHOULD NEVER BE A BOTTLENECK.
            </h2>
            
            <div className="flex flex-col gap-6 text-ink/80 text-lg leading-relaxed font-body">
              <p>
                Operix was founded by engineers who were tired of watching businesses struggle with sluggish, unreliable software at the point of transaction. When a customer is waiting, every millisecond counts.
              </p>
              <p>
                We don't do fluff. We don't use generic templates. We build bespoke SaaS platforms and POS systems from the ground up, prioritizing robust architecture, low-latency performance, and absolute reliability.
              </p>
              <p>
                Our mission is simple: provide businesses with software that feels invisible because it works exactly as it should, every single time.
              </p>
            </div>
          </ScrollReveal>

          <div className="lg:justify-self-end w-full">
            <ScrollReveal delay={0.3} className="bg-ink border-2 border-ink p-8 flex flex-col gap-8 font-mono shadow-brutal">
              <div className="flex justify-between items-center border-b border-paper/20 pb-4">
                <span className="text-paper/50 uppercase tracking-widest text-[10px] sm:text-xs font-bold">YEARS ACTIVE</span>
                <span className="text-signal text-3xl sm:text-4xl font-black">
                  <AnimatedCounter value={12} />+
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-paper/20 pb-4">
                <span className="text-paper/50 uppercase tracking-widest text-[10px] sm:text-xs font-bold">PROJECTS DELIVERED</span>
                <span className="text-signal text-3xl sm:text-4xl font-black">
                  <AnimatedCounter value={150} />+
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-paper/20 pb-4">
                <span className="text-paper/50 uppercase tracking-widest text-[10px] sm:text-xs font-bold">AVERAGE UPTIME</span>
                <span className="text-signal text-3xl sm:text-4xl font-black">
                  <AnimatedCounter value={99.99} format={(val) => val.toFixed(2)} />%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-paper/50 uppercase tracking-widest text-[10px] sm:text-xs font-bold">LINES OF CODE</span>
                <span className="text-signal text-2xl sm:text-4xl font-black uppercase tracking-tighter">CLASSIFIED</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
