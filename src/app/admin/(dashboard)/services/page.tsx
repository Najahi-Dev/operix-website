import prisma from "@/lib/prisma"
import { ServicesClient } from "./client"
import { SectionLabel } from "@/components/ui/section-label"

export const dynamic = "force-dynamic"

export default async function ServicesAdminPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: "asc" }
  })

  return (
    <div>
      <SectionLabel number="01" className="text-paper/50">Manage Services</SectionLabel>
      <h1 className="text-3xl font-display font-bold text-paper mt-6 mb-8">
        Services
      </h1>
      
      <ServicesClient initialData={services} />
    </div>
  )
}
