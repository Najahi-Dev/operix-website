import Link from "next/link"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"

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
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate border-r border-steel/20 flex flex-col p-6 font-mono text-sm">
        <div className="mb-12">
          <Link href="/admin" className="font-display font-bold text-2xl text-paper tracking-tight block">
            Operix<span className="text-signal">Admin</span>
          </Link>
          <p className="text-xs text-steel mt-2">System Management</p>
        </div>

        <nav className="flex flex-col gap-4 flex-grow">
          <Link href="/admin/services" className="text-paper/80 hover:text-signal transition-colors uppercase tracking-widest">
            [ Services ]
          </Link>
          <Link href="/admin/portfolio" className="text-paper/80 hover:text-signal transition-colors uppercase tracking-widest">
            [ Portfolio ]
          </Link>
          <Link href="/admin/team" className="text-paper/80 hover:text-signal transition-colors uppercase tracking-widest">
            [ Team ]
          </Link>
          <Link href="/admin/testimonials" className="text-paper/80 hover:text-signal transition-colors uppercase tracking-widest">
            [ Testimonials ]
          </Link>
          <Link href="/admin/contacts" className="text-paper/80 hover:text-signal transition-colors uppercase tracking-widest">
            [ Contacts ]
          </Link>
        </nav>

        <div className="mt-auto pt-8 border-t border-steel/20 text-xs text-steel">
          User: {session.user?.email}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-auto">
        {children}
      </main>
    </div>
  )
}
