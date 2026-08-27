import Link from "next/link"
import Image from "next/image"

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "About", href: "#about" },
  { name: "Team", href: "#team" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="bg-ink border-t border-steel/20 py-12 md:py-16">
      <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity">
              <Image 
                src="/Operix.svg" 
                alt="Operix Logo" 
                width={32} 
                height={32} 
                className="h-8 w-auto object-contain"
              />
              <span className="font-display font-bold text-2xl tracking-tight text-paper">Operix</span>
            </Link>
            <p className="text-steel text-sm max-w-sm mb-6">
              Software that runs your business at the speed of a transaction. Precision engineering for POS and SaaS.
            </p>
            <a href="mailto:hello@operix.com" className="text-paper hover:text-signal transition-colors font-mono text-sm block">
              hello@operix.com
            </a>
          </div>

          <div>
            <h4 className="font-mono text-xs text-steel uppercase tracking-widest mb-4">Navigation</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-paper/80 hover:text-signal transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-steel uppercase tracking-widest mb-4">Connect</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a href="#" className="text-paper/80 hover:text-signal transition-colors">LinkedIn</a>
              </li>
              <li>
                <a href="#" className="text-paper/80 hover:text-signal transition-colors">Twitter (X)</a>
              </li>
              <li>
                <a href="#" className="text-paper/80 hover:text-signal transition-colors">GitHub</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-steel/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-steel font-mono">
          <p>&copy; {new Date().getFullYear()} Operix Systems. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-paper transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-paper transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
