import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  number?: string
  children: React.ReactNode
}

export function SectionLabel({ number, children, className, ...props }: SectionLabelProps) {
  return (
    <div 
      className={cn("flex items-center gap-4 text-sm font-mono tracking-widest text-steel uppercase mb-8", className)} 
      {...props}
    >
      <div className="flex items-center gap-2">
        <span>//</span>
        {number && <span>{number}</span>}
      </div>
      <span>{children}</span>
    </div>
  )
}
