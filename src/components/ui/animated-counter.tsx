"use client"

import { useEffect, useRef } from "react"
import { motion, useInView, useSpring, useTransform } from "framer-motion"

export function AnimatedCounter({
  value,
  duration = 2,
  format = (val: number) => val.toString(),
}: {
  value: number
  duration?: number
  format?: (val: number) => string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })
  
  // Spring handles the smooth counting
  const springValue = useSpring(0, {
    bounce: 0,
    duration: duration * 1000,
  })

  // Set the target value when it comes into view
  useEffect(() => {
    if (inView) {
      springValue.set(value)
    }
  }, [inView, springValue, value])

  // Reactively format the spring's output
  const display = useTransform(springValue, (current) => format(Math.floor(current)))

  return (
    <motion.span ref={ref}>
      {display}
    </motion.span>
  )
}
