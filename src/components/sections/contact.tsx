"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().min(2, "Company is required"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function Contact() {
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Form data:", data)
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-paper relative">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <SectionLabel number="06" className="text-graphite">System Access</SectionLabel>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16">
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-ink mb-6">
              Ready to upgrade your infrastructure?
            </h2>
            <p className="text-ink/80 text-lg mb-12 max-w-md">
              Connect with our engineering team to discuss your specific requirements. We build systems that perform under pressure.
            </p>

            <div className="flex flex-col gap-8 font-mono text-sm text-ink">
              <div>
                <p className="text-steel uppercase tracking-widest mb-2 text-xs">Direct Line</p>
                <a href="tel:+18005550199" className="text-lg hover:text-signal transition-colors font-semibold">+1 (800) 555-0199</a>
              </div>
              <div>
                <p className="text-steel uppercase tracking-widest mb-2 text-xs">Secure Comm</p>
                <a href="mailto:systems@operix.com" className="text-lg hover:text-signal transition-colors font-semibold">systems@operix.com</a>
              </div>
              <div>
                <p className="text-steel uppercase tracking-widest mb-2 text-xs">Headquarters</p>
                <address className="text-base not-italic">
                  1044 Tech Node Blvd<br />
                  Suite 900<br />
                  San Francisco, CA 94107
                </address>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="bg-ink p-8 shadow-xl border border-steel/20 relative">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center font-mono">
                  <div className="w-16 h-16 rounded-full bg-signal/10 flex items-center justify-center mb-6">
                    <span className="text-signal text-3xl">✓</span>
                  </div>
                  <h3 className="text-2xl font-bold text-paper mb-2">TRANSACTION COMPLETE</h3>
                  <p className="text-steel text-sm max-w-xs mx-auto mb-8">
                    Your request has been logged. An engineer will be assigned to your case shortly.
                  </p>
                  
                  {/* Receipt styled confirmation */}
                  <div className="w-full bg-slate p-6 text-left border-y border-dashed border-steel/30 text-xs text-steel">
                    <div className="flex justify-between mb-2">
                      <span>TIMESTAMP:</span>
                      <span>{new Date().toISOString().slice(0, 19).replace('T', ' ')}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>STATUS:</span>
                      <span className="text-green-400">ACKNOWLEDGED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>REQ_ID:</span>
                      <span>OPX-{Math.floor(Math.random() * 10000)}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-mono text-steel uppercase tracking-widest">Full Name</label>
                    <Input id="name" {...register("name")} placeholder="Jane Doe" className="text-paper border-steel/30 focus-visible:border-signal" />
                    {errors.name && <span className="text-xs text-red-400 font-mono">{errors.name.message}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-mono text-steel uppercase tracking-widest">Work Email</label>
                    <Input id="email" type="email" {...register("email")} placeholder="jane@company.com" className="text-paper border-steel/30 focus-visible:border-signal" />
                    {errors.email && <span className="text-xs text-red-400 font-mono">{errors.email.message}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className="text-xs font-mono text-steel uppercase tracking-widest">Company</label>
                    <Input id="company" {...register("company")} placeholder="Acme Corp" className="text-paper border-steel/30 focus-visible:border-signal" />
                    {errors.company && <span className="text-xs text-red-400 font-mono">{errors.company.message}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="service" className="text-xs font-mono text-steel uppercase tracking-widest">Service Interest</label>
                    <select 
                      id="service" 
                      {...register("service")}
                      className="flex h-10 w-full rounded-sm border border-steel/30 bg-ink px-3 py-2 text-sm text-paper ring-offset-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 transition-colors"
                    >
                      <option value="">Select a service...</option>
                      <option value="pos">POS Systems</option>
                      <option value="saas">Custom SaaS Development</option>
                      <option value="integration">System Integration</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.service && <span className="text-xs text-red-400 font-mono">{errors.service.message}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-mono text-steel uppercase tracking-widest">Project Details</label>
                    <Textarea id="message" {...register("message")} placeholder="Tell us about your requirements..." className="text-paper border-steel/30 focus-visible:border-signal min-h-[120px]" />
                    {errors.message && <span className="text-xs text-red-400 font-mono">{errors.message.message}</span>}
                  </div>

                  <Button type="submit" size="lg" className="w-full mt-2 font-mono uppercase tracking-widest font-bold" disabled={isSubmitting}>
                    {isSubmitting ? "Processing..." : "Submit Request"}
                  </Button>
                </form>
              )}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
