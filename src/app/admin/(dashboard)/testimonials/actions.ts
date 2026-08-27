"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

async function checkAuth() {
  const session = await getServerSession(authOptions)
  if (!session || session.user?.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }
}

export async function createTestimonial(data: { quote: string; name: string; role: string; company: string; order: number }) {
  await checkAuth()
  await prisma.testimonial.create({ data })
  revalidatePath("/")
  revalidatePath("/admin/testimonials")
}

export async function updateTestimonial(id: string, data: { quote: string; name: string; role: string; company: string; order: number }) {
  await checkAuth()
  await prisma.testimonial.update({ where: { id }, data })
  revalidatePath("/")
  revalidatePath("/admin/testimonials")
}

export async function deleteTestimonial(id: string) {
  await checkAuth()
  await prisma.testimonial.delete({ where: { id } })
  revalidatePath("/")
  revalidatePath("/admin/testimonials")
}
