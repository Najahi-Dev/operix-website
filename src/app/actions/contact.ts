"use server"

import prisma from "@/lib/prisma"

export async function submitContact(data: { name: string; email: string; company: string; service: string; message: string }) {
  await prisma.contactMessage.create({ data })
  return { success: true }
}
