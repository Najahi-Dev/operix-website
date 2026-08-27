import prisma from "@/lib/prisma"
import { PortfolioClient } from "./client"
import { SectionLabel } from "@/components/ui/section-label"

export const dynamic = "force-dynamic"

export default async function PortfolioAdminPage() {
  const caseStudies = await prisma.caseStudy.findMany({
    orderBy: { order: "asc" }
  })

  return (
    <div>
      <SectionLabel number="02" className="text-paper/50">Manage Portfolio</SectionLabel>
      <h1 className="text-3xl font-display font-bold text-paper mt-6 mb-8">
        Portfolio / Case Studies
      </h1>
      
      <PortfolioClient initialData={caseStudies} />
    </div>
  )
}
