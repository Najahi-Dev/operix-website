"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"

export function Sidebar({ userEmail }: { userEmail: string | undefined | null }) {
  const pathname = usePathname()

  const navItems = [
    { href: "/admin/services", label: "Services" },
    { href: "/admin/portfolio", label: "Portfolio" },
    { href: "/admin/team", label: "Team" },
    { href: "/admin/testimonials", label: "Testimonials" },
    { href: "/admin/contacts", label: "Contacts" },
  ]

  return (
    <aside className="w-full md:w-64 bg-slate border-r border-steel/20 flex flex-col p-6 font-mono text-sm shrink-0">
      <div className="mb-12">
        <Link href="/admin" className="font-display font-bold text-2xl text-paper tracking-tight block">
          Operix<span className="text-signal">Admin</span>
        </Link>
        <p className="text-xs text-steel mt-2">System Management</p>
      </div>

      <nav className="flex flex-col gap-4 flex-grow">
        {navItems.map(item => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link 
              key={item.href} 
              href={item.href} 
              className={`uppercase tracking-widest transition-colors ${isActive ? "text-signal font-bold" : "text-paper/80 hover:text-signal"}`}
            >
              {isActive ? `> ${item.label} <` : `[ ${item.label} ]`}
            </Link>
          )
        })
        }
      </nav>

      <div className="mt-auto pt-8 border-t border-steel/20 flex flex-col gap-4">
        <div className="text-xs text-steel break-all">
          User: {userEmail}
        </div>
        <button 
          onClick={() => signOut({ callbackUrl: '/' })}
          className="text-left text-xs text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest font-bold"
        >
          [ Terminate Session ]
        </button>
      </div>
    </aside>
  )
}
