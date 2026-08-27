import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Portfolio } from "@/components/sections/portfolio"
import { About } from "@/components/sections/about"
import { Team } from "@/components/sections/team"
import { Testimonials } from "@/components/sections/testimonials"
import { Contact } from "@/components/sections/contact"
import { Preloader } from "@/components/ui/preloader"

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
