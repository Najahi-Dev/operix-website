"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Sidebar({ userEmail }: { userEmail: string | undefined | null }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/admin/services", label: "Services" },
    { href: "/admin/portfolio", label: "Portfolio" },
    { href: "/admin/team", label: "Team" },
    { href: "/admin/testimonials", label: "Testimonials" },
    { href: "/admin/contacts", label: "Contacts" },
  ]

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden w-full bg-slate p-6 flex justify-between items-center border-b border-steel/20 shrink-0">
        <Link href="/admin" className="font-display font-bold text-xl text-paper tracking-tight">
          Operix<span className="text-signal">Admin</span>
        </Link>
        <button onClick={() => setIsOpen(!isOpen)} className="text-paper hover:text-signal transition-colors">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Content */}
      <aside className={`w-full md:w-64 bg-slate md:border-r border-steel/20 flex-col p-6 font-mono text-sm shrink-0 md:flex ${isOpen ? "flex border-b border-steel/20" : "hidden"}`}>
        <div className="mb-12 hidden md:block">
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
                onClick={() => setIsOpen(false)}
                className={`uppercase tracking-widest transition-colors ${isActive ? "text-signal font-bold" : "text-paper/80 hover:text-signal"}`}
              >
                {isActive ? `> ${item.label} <` : `[ ${item.label} ]`}
              </Link>
            )
          })
          }
        </nav>

        <div className="mt-12 pt-8 border-t border-steel/20 flex flex-col gap-4">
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
    </>
  )
}
