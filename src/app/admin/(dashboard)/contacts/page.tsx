import prisma from "@/lib/prisma"
import { ContactsClient } from "./client"
import { SectionLabel } from "@/components/ui/section-label"

export const dynamic = "force-dynamic"

export default async function ContactsAdminPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" }
  })

  return (
    <div>
      <SectionLabel number="05" className="text-paper/50">Manage Inquiries</SectionLabel>
      <h1 className="text-3xl font-display font-bold text-paper mt-6 mb-8">
        Contact Submissions
      </h1>
      
      <ContactsClient items={messages} />
    </div>
  )
}
