import prisma from "@/lib/prisma"
import { TestimonialsClient } from "./client"
import { SectionLabel } from "@/components/ui/section-label"

export const dynamic = "force-dynamic"

export default async function TestimonialsAdminPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { order: "asc" }
  })

  return (
    <div>
      <SectionLabel number="04" className="text-paper/50">Manage Testimonials</SectionLabel>
      <h1 className="text-3xl font-display font-bold text-paper mt-6 mb-8">
        Testimonials
      </h1>
      
      <TestimonialsClient initialData={testimonials} />
    </div>
  )
}
