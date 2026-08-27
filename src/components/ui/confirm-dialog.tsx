"use client"

import { Button } from "./button"
import { motion, AnimatePresence } from "framer-motion"
import { TriangleAlert } from "lucide-react"

interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  isDestructive?: boolean
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDestructive = true
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="bg-slate border border-steel/20 p-6 rounded-sm shadow-xl max-w-sm w-full mx-4"
          >
            <div className="flex gap-3 mb-2">
              {isDestructive && <TriangleAlert className="w-6 h-6 text-red-400 shrink-0" />}
              <h2 className="text-xl font-display font-bold text-paper">{title}</h2>
            </div>
            {description && (
              <p className="text-steel font-mono text-xs mb-6 mt-2">
                {description}
              </p>
            )}
            
            <div className="flex justify-end gap-3">
              <Button 
                variant="outline" 
                onClick={onClose}
                className="font-mono text-xs uppercase tracking-widest border-steel/30 text-paper/70 hover:text-paper"
              >
                {cancelText}
              </Button>
              <Button 
                onClick={() => {
                  onConfirm()
                  onClose()
                }}
                className={`font-mono text-xs uppercase tracking-widest ${isDestructive ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300' : 'bg-signal text-ink hover:bg-signal/90'}`}
              >
                {confirmText}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
