"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { Quote } from "lucide-react"

const TESTIMONIALS = [
  {
    quote: "Operix didn't just build us a POS; they engineered a fail-safe system that processed $4M in transactions during our peak weekend without a single dropped connection.",
    name: "James Harrington",
    role: "COO",
    company: "Lumina Retail Group",
  },
  {
    quote: "The sheer speed of their deployment was staggering. What normally takes six months, they achieved in eight weeks, with absolute precision in the data migration.",
    name: "Aisha Patel",
    role: "Director of IT",
    company: "Global Logistics Network",
  },
  {
    quote: "Working with Operix feels different. There's no marketing fluff. They looked at our architecture, identified the bottlenecks, and shipped code that fixed it permanently.",
    name: "Michael Chen",
    role: "Founder",
    company: "Finserve Tech",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-ink relative border-t border-steel/20">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <SectionLabel number="05">Client Outcomes</SectionLabel>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {TESTIMONIALS.map((testimonial, index) => (
            <ScrollReveal key={index} delay={0.1 + index * 0.1}>
              <div className="h-full border border-steel/30 bg-slate p-8 relative flex flex-col">
                <Quote className="text-signal/20 w-12 h-12 absolute top-6 right-6" />
                
                <div className="mb-8 relative z-10 flex-grow">
                  <div className="w-8 h-[2px] bg-signal mb-6" />
                  <p className="text-paper/90 text-lg leading-relaxed font-body">
                    "{testimonial.quote}"
                  </p>
                </div>
                
                <div className="mt-auto pt-6 border-t border-steel/20">
                  <p className="font-display font-bold text-paper text-lg">{testimonial.name}</p>
                  <p className="font-mono text-xs text-steel uppercase tracking-widest mt-1">
                    {testimonial.role} <span className="text-signal px-1">&mdash;</span> {testimonial.company}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
