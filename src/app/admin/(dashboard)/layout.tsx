import Link from "next/link"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import { Sidebar } from "./sidebar"
import { PageTransition } from "@/components/ui/page-transition"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/admin/login")
  }

  return (
    <div className="min-h-screen bg-ink flex flex-col md:flex-row">
      <Sidebar userEmail={session.user?.email} />

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-auto">
        <PageTransition>
          {children}
        </PageTransition>
      </main>
    </div>
  )
}
