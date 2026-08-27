import prisma from "@/lib/prisma"
import { TeamClient } from "./client"
import { SectionLabel } from "@/components/ui/section-label"

export const dynamic = "force-dynamic"

export default async function TeamAdminPage() {
  const team = await prisma.teamMember.findMany({
    orderBy: { order: "asc" }
  })

  return (
    <div>
      <SectionLabel number="03" className="text-paper/50">Manage Team</SectionLabel>
      <h1 className="text-3xl font-display font-bold text-paper mt-6 mb-8">
        Leadership Team
      </h1>
      
      <TeamClient initialData={team} />
    </div>
  )
}
