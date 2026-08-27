"use client"

import { deleteContactMessage, updateContactStatus } from "./actions"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { toast } from "sonner"
import { useState } from "react"
import { Loader2, Pencil, Trash2, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

type ContactMessage = {
  id: string
  name: string
  email: string
  company: string
  service: string
  message: string
  status: string
  createdAt: Date
}

export function ContactsClient({ items }: { items: ContactMessage[] }) {
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    setDeleteId(id)
  }

  const confirmDelete = async () => {
    if (deleteId) {
      await deleteContactMessage(deleteId)
      toast.success("Item deleted successfully")
      setDeleteId(null)
      window.location.reload()
    }
  }

  const handleStatusChange = async (id: string, status: string) => {
    await updateContactStatus(id, status)
    window.location.reload()
  }

  if (items.length === 0) {
    return <div className="text-steel font-mono">No contact submissions found.</div>
  }

  return (
    <div className="space-y-4">
        {items.length === 0 && (
          <div className="bg-ink border border-dashed border-steel/40 rounded-sm p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-slate rounded-full flex items-center justify-center mb-4">
              <FolderOpen className="w-8 h-8 text-steel" />
            </div>
            <h3 className="text-lg font-bold font-display text-paper mb-2">No Data Found</h3>
            <p className="text-sm font-mono text-steel max-w-sm">This section is currently empty. Add a new item above to get started.</p>
          </div>
        )}
        {items.map(msg => (
        <div key={msg.id} className={`p-6 border flex flex-col md:flex-row justify-between items-start gap-6 ${msg.status === 'UNREAD' ? 'bg-slate border-signal/50' : 'bg-ink border-steel/20'}`}>
          <div className="w-full">
            <div className="flex flex-wrap justify-between gap-4 mb-4">
              <div>
                <p className="font-bold text-paper text-lg">{msg.name} <span className="text-steel font-normal">({msg.company})</span></p>
                <a href={`mailto:${msg.email}`} className="text-signal hover:underline text-sm font-mono mt-1 block">{msg.email}</a>
              </div>
              <div className="text-right">
                <span className={`inline-block px-2 py-1 text-xs font-mono uppercase tracking-widest rounded-sm ${msg.status === 'UNREAD' ? 'bg-signal/20 text-signal' : msg.status === 'RESOLVED' ? 'bg-green-500/20 text-green-400' : 'bg-steel/20 text-steel'}`}>
                  {msg.status}
                </span>
                <p className="text-xs text-steel font-mono mt-2">{new Date(msg.createdAt).toLocaleString()}</p>
              </div>
            </div>
            
            <div className="bg-ink/50 p-4 rounded-sm border border-steel/10">
              <p className="text-xs text-steel font-mono uppercase tracking-widest mb-2">Service Interest: {msg.service}</p>
              <p className="text-paper/80 whitespace-pre-wrap">{msg.message}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap md:flex-col gap-2 shrink-0 w-full md:w-auto">
            {msg.status === 'UNREAD' && <Button size="sm" variant="outline" onClick={() => handleStatusChange(msg.id, 'READ')}>Mark Read</Button>}
            {msg.status !== 'RESOLVED' && <Button size="sm" variant="outline" onClick={() => handleStatusChange(msg.id, 'RESOLVED')}>Resolve</Button>}
            <Button size="sm" variant="outline" className="text-red-400 hover:text-red-300" onClick={() => handleDelete(msg.id)}><Trash2 className="w-4 h-4 mr-2" />Delete</Button>
          </div>
        </div>
      ))}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Are you sure?"
        description="This action cannot be undone. This item will be permanently deleted."
        confirmText="Delete"
      />
    </div>
  )
}
