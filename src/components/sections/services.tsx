"use client"

import { Server, Smartphone, Cpu, ShieldCheck } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

const SERVICES = [
  {
    title: "POS Systems",
    description: "Lightning-fast, highly reliable point of sale solutions designed to handle high transaction volumes without breaking a sweat.",
    icon: Smartphone,
  },
  {
    title: "Custom SaaS Development",
    description: "Scalable, secure, and modern SaaS platforms tailored precisely to your operational and business needs.",
    icon: Server,
  },
  {
    title: "System Integration",
    description: "Seamlessly connect disparate legacy systems, payment gateways, and modern APIs into a unified data flow.",
    icon: Cpu,
  },
  {
    title: "Ongoing Support & Maintenance",
    description: "24/7 proactive monitoring and rapid response to ensure your mission-critical software never goes offline.",
    icon: ShieldCheck,
  },
]

export function Services() {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.title} delay={0.2 + index * 0.1}>
              <Card className="h-full group">
                <CardHeader>
                  <div className="h-12 w-12 rounded-sm bg-ink border border-steel/30 flex items-center justify-center mb-4 group-hover:border-signal/50 transition-colors">
                    <service.icon className="h-6 w-6 text-signal" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-steel group-hover:text-paper/80 transition-colors">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
