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

export async function createTeamMember(data: { name: string; role: string; bio: string; order: number }) {
  await checkAuth()
  await prisma.teamMember.create({ data })
  revalidatePath("/")
  revalidatePath("/admin/team")
}

export async function updateTeamMember(id: string, data: { name: string; role: string; bio: string; order: number }) {
  await checkAuth()
  await prisma.teamMember.update({ where: { id }, data })
  revalidatePath("/")
  revalidatePath("/admin/team")
}

export async function deleteTeamMember(id: string) {
  await checkAuth()
  await prisma.teamMember.delete({ where: { id } })
  revalidatePath("/")
  revalidatePath("/admin/team")
}
