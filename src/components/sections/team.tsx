

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"

import prisma from "@/lib/prisma"

export async function Team() {
  const team = await prisma.teamMember.findMany({
    orderBy: { order: "asc" }
  })
  
  // Duplicate array 4 times to ensure it fills ultra-wide screens and divides evenly by 2 for the -50% translation
  const scrollingTeam = [...team, ...team, ...team, ...team]
  return (
    <section id="team" className="py-24 bg-paper relative">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <SectionLabel number="04" className="text-graphite">Leadership</SectionLabel>
        </ScrollReveal>

        <div className="mb-16">
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-ink mb-6 max-w-2xl">
              Engineered by experts who understand the stakes.
            </h2>
          </ScrollReveal>
        </div>

        <div className="relative w-full overflow-hidden whitespace-nowrap">
          {/* Fading Edges */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-paper to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-paper to-transparent z-10 pointer-events-none" />
          
          <div className="flex gap-6 animate-marquee-reverse w-max hover:[animation-play-state:paused]">
            {scrollingTeam.map((member, index) => (
              <div key={`${member.id}-${index}`} className="w-[350px] shrink-0 whitespace-normal">
                <div className="group border border-steel/20 bg-white p-6 transition-all hover:border-signal/50 h-full flex flex-col">
                  <div className="w-full aspect-square bg-slate/10 mb-6 relative overflow-hidden">
                    {/* Abstract placeholder for photo */}
                    {member.imageUrl ? (
                      <img src={member.imageUrl} alt={member.name} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(201,129,46,0.1)_50%,transparent_75%)] bg-[length:200%_200%] animate-[gradient_3s_ease_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute inset-0 flex items-center justify-center font-mono text-4xl text-steel/20 uppercase">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </>
                    )}
                  </div>
                  
                  <h3 className="font-display font-bold text-xl text-ink mb-1">{member.name}</h3>
                  <p className="font-mono text-xs text-signal uppercase tracking-widest mb-4">{member.role}</p>
                  <p className="text-sm text-ink/70 leading-relaxed mt-auto">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
