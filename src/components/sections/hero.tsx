"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { VoxelBackground } from "@/components/ui/voxel-background"

export function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1000], [0, 200])
  const y2 = useTransform(scrollY, [0, 1000], [0, -100])

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* 3D Voxel Background */}
      <VoxelBackground />

      {/* Grid Pattern Overlay (Optional subtle detail on top of 3D) */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] opacity-20 pointer-events-none z-0" />

      <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="max-w-2xl">
            <ScrollReveal delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-steel/30 bg-slate mb-6 text-xs font-mono tracking-wide text-steel">
                <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
                SYSTEMS ONLINE
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.9] tracking-tighter uppercase text-paper mb-6">
                SYSTEMS THAT RUN AT THE SPEED OF <span className="text-signal">TRANSACTION.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-lg text-paper/80 mb-10 max-w-lg leading-relaxed">
                Operix builds reliable, professional software for POS systems and SaaS. 
                We engineer scalable solutions that handle your operations without fail.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <a href="#contact">Book a Demo</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#portfolio">View Our Work</a>
              </Button>
            </ScrollReveal>
            
            <ScrollReveal delay={0.6} className="mt-12 pt-8 border-t border-steel/20">
              <p className="text-sm font-mono text-steel uppercase tracking-widest mb-4">Trusted by 200+ Businesses</p>
              <div className="flex gap-8 opacity-50 grayscale">
                {/* Placeholder logos as simple text for now */}
                <span className="font-display font-bold text-xl">ACME Corp</span>
                <span className="font-display font-bold text-xl">GlobalTech</span>
                <span className="font-display font-bold text-xl">RetailPro</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Content - Receipt Signature Element */}
          <div className="lg:justify-self-end w-full max-w-sm">
            <motion.div
              style={{ y: y2 }}
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              className="bg-paper text-ink p-8 shadow-2xl relative"
            >
              {/* Receipt top zig-zag edge effect */}
              <div className="absolute top-0 left-0 w-full h-2 bg-[radial-gradient(circle,transparent_50%,#F7F5F1_50%)] bg-[length:10px_20px] bg-repeat-x -mt-1 transform rotate-180" />
              
              <div className="font-mono text-sm leading-relaxed whitespace-pre font-medium">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 0.6 }}
                >
                  OPERIX SYSTEMS
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 0.8 }}
                  className="mb-4 text-graphite/50"
                >
                  ------------------------
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 1.0 }}
                  className="flex justify-between"
                >
                  <span>UPTIME</span>
                  <span>99.98%</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 1.2 }}
                  className="flex justify-between"
                >
                  <span>TRANSACTIONS/SEC</span>
                  <span>12,400</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 1.4 }}
                  className="flex justify-between"
                >
                  <span>CLIENTS LIVE</span>
                  <span>240+</span>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 1.6 }}
                  className="flex justify-between"
                >
                  <span>DEPLOY TIME</span>
                  <span>3.2s</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 1.8 }}
                  className="mt-4 text-graphite/50"
                >
                  ------------------------
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 2.0 }}
                  className="mt-4 font-bold text-signal"
                >
                  STATUS: OPERATIONAL ✓
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 2.2 }}
                  className="mt-8 flex justify-center opacity-80"
                >
                  <svg width="100%" height="40" preserveAspectRatio="none" viewBox="0 0 100 40" className="text-ink">
                    <rect x="0" y="0" width="3" height="40" fill="currentColor" />
                    <rect x="5" y="0" width="1" height="40" fill="currentColor" />
                    <rect x="8" y="0" width="4" height="40" fill="currentColor" />
                    <rect x="14" y="0" width="2" height="40" fill="currentColor" />
                    <rect x="18" y="0" width="1" height="40" fill="currentColor" />
                    <rect x="22" y="0" width="5" height="40" fill="currentColor" />
                    <rect x="29" y="0" width="2" height="40" fill="currentColor" />
                    <rect x="33" y="0" width="3" height="40" fill="currentColor" />
                    <rect x="38" y="0" width="1" height="40" fill="currentColor" />
                    <rect x="42" y="0" width="4" height="40" fill="currentColor" />
                    <rect x="48" y="0" width="2" height="40" fill="currentColor" />
                    <rect x="52" y="0" width="5" height="40" fill="currentColor" />
                    <rect x="59" y="0" width="1" height="40" fill="currentColor" />
                    <rect x="62" y="0" width="3" height="40" fill="currentColor" />
                    <rect x="67" y="0" width="2" height="40" fill="currentColor" />
                    <rect x="71" y="0" width="4" height="40" fill="currentColor" />
                    <rect x="77" y="0" width="1" height="40" fill="currentColor" />
                    <rect x="81" y="0" width="3" height="40" fill="currentColor" />
                    <rect x="86" y="0" width="2" height="40" fill="currentColor" />
                    <rect x="90" y="0" width="5" height="40" fill="currentColor" />
                    <rect x="97" y="0" width="3" height="40" fill="currentColor" />
                  </svg>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: 2.3 }}
                  className="mt-2 text-center text-[10px] tracking-[0.3em] text-graphite/70"
                >
                  OPX-9982-114
                </motion.div>
              </div>

              {/* Receipt bottom zig-zag edge effect */}
              <div className="absolute bottom-0 left-0 w-full h-2 bg-[radial-gradient(circle,transparent_50%,#F7F5F1_50%)] bg-[length:10px_20px] bg-repeat-x -mb-1" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
