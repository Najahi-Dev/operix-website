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

export async function createCaseStudy(data: { title: string; description: string; metrics: string; order: number }) {
  await checkAuth()
  await prisma.caseStudy.create({ data })
  revalidatePath("/")
  revalidatePath("/admin/portfolio")
}

export async function updateCaseStudy(id: string, data: { title: string; description: string; metrics: string; order: number }) {
  await checkAuth()
  await prisma.caseStudy.update({ where: { id }, data })
  revalidatePath("/")
  revalidatePath("/admin/portfolio")
}

export async function deleteCaseStudy(id: string) {
  await checkAuth()
  await prisma.caseStudy.delete({ where: { id } })
  revalidatePath("/")
  revalidatePath("/admin/portfolio")
}
