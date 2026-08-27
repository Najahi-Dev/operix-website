

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { Quote } from "lucide-react"

import prisma from "@/lib/prisma"

export async function Testimonials() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { order: "asc" }
  })
  
  // Duplicate array to ensure it fills the screen and divides by 2 for the -50% translation loop
  const scrollingTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials]
  return (
    <section id="testimonials" className="py-24 bg-ink relative border-t border-steel/20">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <SectionLabel number="05">Client Outcomes</SectionLabel>
        </ScrollReveal>

        <div className="relative w-full overflow-hidden whitespace-nowrap mt-16">
          {/* Fading Edges matching bg-ink */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />
          
          <div className="flex gap-6 animate-marquee w-max hover:[animation-play-state:paused]">
            {scrollingTestimonials.map((testimonial, index) => (
              <div key={`${testimonial.id}-${index}`} className="w-[450px] shrink-0 whitespace-normal">
                <div className="h-full border border-steel/30 bg-slate p-8 relative flex flex-col transition-colors hover:border-signal/50">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
