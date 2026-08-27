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

export async function deleteContactMessage(id: string) {
  await checkAuth()
  await prisma.contactMessage.delete({ where: { id } })
  revalidatePath("/admin/contacts")
}

export async function updateContactStatus(id: string, status: string) {
  await checkAuth()
  await prisma.contactMessage.update({ where: { id }, data: { status } })
  revalidatePath("/admin/contacts")
}
