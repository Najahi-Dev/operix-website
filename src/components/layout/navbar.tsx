"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "About", href: "#about" },
  { name: "Team", href: "#team" },
  { name: "Testimonials", href: "#testimonials" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-ink/70 backdrop-blur-xl border-b border-steel/20 py-4 shadow-lg shadow-black/5"
            : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6 flex items-center justify-between">
          <Link href="/" className="hover:opacity-80 transition-opacity flex items-center gap-3">
            <Image 
              src="/Operix.svg" 
              alt="Operix Logo" 
              width={32} 
              height={32} 
              className="h-8 w-auto object-contain"
              priority
            />
            <span className="font-display font-bold text-2xl tracking-tight text-paper">Operix</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6 text-sm font-medium text-paper/80">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-signal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink rounded-sm px-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild>
              <Link href="#contact">Book a Demo</Link>
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-paper hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink rounded-sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu (Full Screen Brutalist) */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-ink z-[40] flex flex-col pt-[100px] px-6 overflow-y-auto pb-6">
          <ul className="flex flex-col gap-6 text-4xl font-display font-black uppercase tracking-tighter text-paper">
            {NAV_LINKS.map((link, i) => (
              <li key={link.name} className="border-b border-paper/20 pb-6 flex items-baseline gap-4">
                <span className="font-mono text-sm tracking-widest text-signal">0{i + 1}</span>
                <Link
                  href={link.href}
                  className="hover:text-signal transition-colors block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <Button asChild className="w-full h-16 text-lg font-mono tracking-widest uppercase rounded-none border-2 border-paper bg-signal hover:bg-paper hover:text-ink text-paper shadow-[8px_8px_0_var(--color-paper)]">
              <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Book a Demo</Link>
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
