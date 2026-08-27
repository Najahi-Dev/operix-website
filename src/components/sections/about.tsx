"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { AnimatedCounter } from "@/components/ui/animated-counter"

export function About() {
  return (
    <section id="about" className="py-24 bg-ink relative border-t border-steel/20">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <SectionLabel number="03">About Operix</SectionLabel>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-paper leading-tight mb-8">
              We believe business logic should never be a bottleneck.
            </h2>
            
            <div className="flex flex-col gap-6 text-paper/80 text-lg leading-relaxed">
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
            <ScrollReveal delay={0.3} className="bg-slate border border-steel/30 p-8 flex flex-col gap-8 font-mono">
              <div className="flex justify-between items-center border-b border-steel/20 pb-4">
                <span className="text-steel uppercase tracking-widest text-sm">Years Active</span>
                <span className="text-signal text-3xl font-bold">
                  <AnimatedCounter value={12} />+
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-steel/20 pb-4">
                <span className="text-steel uppercase tracking-widest text-sm">Projects Delivered</span>
                <span className="text-signal text-3xl font-bold">
                  <AnimatedCounter value={150} />+
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-steel/20 pb-4">
                <span className="text-steel uppercase tracking-widest text-sm">Average Uptime</span>
                <span className="text-signal text-3xl font-bold">
                  <AnimatedCounter value={99.99} format={(val) => val.toFixed(2)} />%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-steel uppercase tracking-widest text-sm">Lines of Code</span>
                <span className="text-signal text-3xl font-bold">Classified</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
