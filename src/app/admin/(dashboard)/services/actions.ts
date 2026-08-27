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

export async function createService(data: { title: string; description: string; iconName: string; order: number }) {
  await checkAuth()
  await prisma.service.create({ data })
  revalidatePath("/")
  revalidatePath("/admin/services")
}

export async function updateService(id: string, data: { title: string; description: string; iconName: string; order: number }) {
  await checkAuth()
  await prisma.service.update({ where: { id }, data })
  revalidatePath("/")
  revalidatePath("/admin/services")
}

export async function deleteService(id: string) {
  await checkAuth()
  await prisma.service.delete({ where: { id } })
  revalidatePath("/")
  revalidatePath("/admin/services")
}
