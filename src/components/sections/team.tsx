"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"

const TEAM = [
  {
    name: "Elena Rostova",
    role: "Chief Technology Officer",
    bio: "Former Lead Architect at major fintech. Specializes in distributed systems and low-latency data processing.",
  },
  {
    name: "Marcus Chen",
    role: "Head of POS Engineering",
    bio: "15 years building resilient checkout systems for global retail brands. Hardware integration expert.",
  },
  {
    name: "Sarah Jenkins",
    role: "VP of Product Strategy",
    bio: "Bridges the gap between complex engineering capabilities and intuitive business workflows.",
  },
  {
    name: "David Kim",
    role: "Lead Security Architect",
    bio: "Ensures every system we deploy meets the strictest compliance and data protection standards.",
  },
]

export function Team() {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, index) => (
            <ScrollReveal key={member.name} delay={0.2 + index * 0.1}>
              <div className="group border border-steel/20 bg-white p-6 transition-all hover:border-signal/50 h-full flex flex-col">
                <div className="w-full aspect-square bg-slate/10 mb-6 relative overflow-hidden">
                  {/* Abstract placeholder for photo */}
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(201,129,46,0.1)_50%,transparent_75%)] bg-[length:200%_200%] animate-[gradient_3s_ease_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-4xl text-steel/20 uppercase">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                
                <h3 className="font-display font-bold text-xl text-ink mb-1">{member.name}</h3>
                <p className="font-mono text-xs text-signal uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-sm text-ink/70 leading-relaxed mt-auto">
                  {member.bio}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
