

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
    <section id="testimonials" className="py-24 bg-paper relative border-t border-ink/20">
      <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
        <ScrollReveal>
          <SectionLabel number="05" subtitle="CLIENT OUTCOMES">TESTIMONIALS</SectionLabel>
        </ScrollReveal>

        <div className="relative w-full overflow-hidden whitespace-nowrap mt-24">
          {/* Fading Edges matching bg-paper */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-paper to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-paper to-transparent z-10 pointer-events-none" />
          
          <div className="flex gap-6 animate-marquee w-max hover:[animation-play-state:paused]">
            {scrollingTestimonials.map((testimonial, index) => (
              <div key={`${testimonial.id}-${index}`} className="w-[85vw] md:w-[450px] shrink-0 whitespace-normal">
                <div className="h-full border-2 border-ink bg-paper p-8 relative flex flex-col transition-transform hover:-translate-y-1 hover:shadow-brutal-ink">
                  <Quote className="text-signal/20 w-16 h-16 absolute top-6 right-6" />
                  
                  <div className="mb-8 relative z-10 flex-grow">
                    <p className="text-ink text-xl leading-relaxed font-body font-medium italic">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  
                  <div className="mt-auto pt-6 border-t border-ink/20">
                    <p className="font-display font-black uppercase tracking-tighter text-ink text-2xl mb-1">{testimonial.name}</p>
                    <p className="font-mono text-[10px] font-bold text-ink/70 uppercase tracking-widest mt-1">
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
