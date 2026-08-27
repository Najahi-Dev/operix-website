"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

export function Preloader() {
  const [isLoading, setIsLoading] = React.useState(true)
  const [loadingText, setLoadingText] = React.useState("Initializing system...")
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden"

    const sequence = [
      { text: "Initializing core modules...", delay: 200, progress: 20 },
      { text: "Establishing secure connection...", delay: 600, progress: 50 },
      { text: "Loading interface assets...", delay: 1000, progress: 80 },
      { text: "SYSTEM READY", delay: 1400, progress: 100 },
    ]

    sequence.forEach(({ text, delay, progress }) => {
      setTimeout(() => {
        setLoadingText(text)
        setProgress(progress)
      }, delay)
    })

    const timer = setTimeout(() => {
      setIsLoading(false)
      document.body.style.overflow = ""
    }, 2000) // Total duration 2s

    return () => {
      clearTimeout(timer)
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
        >
          {/* Abstract Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4A5A721a_1px,transparent_1px),linear-gradient(to_bottom,#4A5A721a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] opacity-20 pointer-events-none" />

          <div className="relative z-10 w-full max-w-md px-6 flex flex-col items-center">
            {/* Logo or Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <div className="font-display font-bold text-4xl tracking-tight text-paper">
                Operix<span className="text-signal animate-pulse">_</span>
              </div>
            </motion.div>

            {/* Progress Bar */}
            <div className="w-full h-[2px] bg-steel/20 relative overflow-hidden mb-6">
              <motion.div
                className="absolute top-0 left-0 bottom-0 bg-signal"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            {/* Terminal Text */}
            <div className="w-full flex justify-between font-mono text-xs uppercase tracking-widest text-steel">
              <motion.div
                key={loadingText}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={progress === 100 ? "text-signal font-bold" : ""}
              >
                {progress === 100 ? "[ OK ] " : "[ .. ] "}
                {loadingText}
              </motion.div>
              <div className="text-right">
                {progress}%
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
