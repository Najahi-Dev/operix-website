const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash('password123', 10)
  
  await prisma.user.upsert({
    where: { email: 'admin@operix.com' },
    update: {},
    create: {
      email: 'admin@operix.com',
      password,
      name: 'Operix Admin',
      role: 'ADMIN',
    },
  })

  // Seed Services
  const servicesCount = await prisma.service.count()
  if (servicesCount === 0) {
    await prisma.service.createMany({
      data: [
        {
          title: "POS Systems",
          description: "Lightning-fast, highly reliable point of sale solutions designed to handle high transaction volumes without breaking a sweat.",
          iconName: "Smartphone",
          order: 1
        },
        {
          title: "Custom SaaS Development",
          description: "Scalable, secure, and modern SaaS platforms tailored precisely to your operational and business needs.",
          iconName: "Server",
          order: 2
        },
        {
          title: "System Integration",
          description: "Seamlessly connect disparate legacy systems, payment gateways, and modern APIs into a unified data flow.",
          iconName: "Cpu",
          order: 3
        },
        {
          title: "Ongoing Support & Maintenance",
          description: "24/7 proactive monitoring and rapid response to ensure your mission-critical software never goes offline.",
          iconName: "ShieldCheck",
          order: 4
        },
      ]
    })
  }

  // Seed Portfolio (Case Studies)
  const caseCount = await prisma.caseStudy.count()
  if (caseCount === 0) {
    await prisma.caseStudy.createMany({
      data: [
        {
          title: "Apex Retail Checkout",
          description: "Re-engineered a legacy checkout system across 450+ stores, reducing transaction latency by 72% and virtually eliminating offline downtime during peak holiday seasons.",
          metrics: JSON.stringify([{ label: "Latency", value: "-72%" }, { label: "Uptime", value: "99.99%" }]),
          order: 1
        },
        {
          title: "Nexus Supply Cloud",
          description: "Built a high-throughput logistics management platform processing over 2 million tracking events daily with real-time reporting capabilities.",
          metrics: JSON.stringify([{ label: "Events/Day", value: "2M+" }, { label: "Reporting", value: "Real-time" }]),
          order: 2
        },
        {
          title: "Meridian Pay API",
          description: "Developed a PCI-compliant payment orchestration layer connecting multiple payment processors with sub-100ms routing decisions.",
          metrics: JSON.stringify([{ label: "Routing", value: "<100ms" }, { label: "Compliance", value: "PCI-DSS" }]),
          order: 3
        }
      ]
    })
  }

  // Seed Team
  const teamCount = await prisma.teamMember.count()
  if (teamCount === 0) {
    await prisma.teamMember.createMany({
      data: [
        {
          name: "Elena Rostova",
          role: "Chief Technology Officer",
          bio: "Former Lead Architect at major fintech. Specializes in distributed systems and low-latency data processing.",
          order: 1
        },
        {
          name: "Marcus Chen",
          role: "Head of POS Engineering",
          bio: "15 years building resilient checkout systems for global retail brands. Hardware integration expert.",
          order: 2
        },
        {
          name: "Sarah Jenkins",
          role: "VP of Product Strategy",
          bio: "Bridges the gap between complex engineering capabilities and intuitive business workflows.",
          order: 3
        },
        {
          name: "David Kim",
          role: "Lead Security Architect",
          bio: "Ensures every system we deploy meets the strictest compliance and data protection standards.",
          order: 4
        }
      ]
    })
  }

  // Seed testimonials
  const count = await prisma.testimonial.count()
  if (count === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          quote: "Operix didn't just build us a POS; they engineered a fail-safe system that processed $4M in transactions during our peak weekend without a single dropped connection.",
          name: "James Harrington",
          role: "COO",
          company: "Lumina Retail Group",
          order: 1
        },
        {
          quote: "The sheer speed of their deployment was staggering. What normally takes six months, they achieved in eight weeks, with absolute precision in the data migration.",
          name: "Aisha Patel",
          role: "Director of IT",
          company: "Global Logistics Network",
          order: 2
        },
        {
          quote: "Working with Operix feels different. There's no marketing fluff. They looked at our architecture, identified the bottlenecks, and shipped code that fixed it permanently.",
          name: "Michael Chen",
          role: "Founder",
          company: "Finserve Tech",
          order: 3
        },
      ]
    })
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
