import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  number?: string
  subtitle?: string
  children: React.ReactNode
}

export function SectionLabel({ number, subtitle, children, className, ...props }: SectionLabelProps) {
  return (
    <div 
      className={cn("flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-mono tracking-widest text-ink font-bold uppercase mb-16", className)} 
      {...props}
    >
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <span className="text-ink">CH</span>
        {number && <span className="text-signal">{number}</span>}
      </div>
      <span className="shrink-0 text-ink">{children}</span>
      <div className="flex-1 min-w-[20px] h-px bg-ink/30 mx-2 sm:mx-4" />
      {subtitle && <span className="shrink-0 text-ink/70">{subtitle}</span>}
    </div>
  )
}
