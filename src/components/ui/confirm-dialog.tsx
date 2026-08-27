"use client"

import { Button } from "./button"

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
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-slate border border-steel/20 p-6 rounded-sm shadow-xl max-w-sm w-full mx-4">
        <h2 className="text-xl font-display font-bold text-paper mb-2">{title}</h2>
        {description && (
          <p className="text-steel font-mono text-xs mb-6">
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
      </div>
    </div>
  )
}
