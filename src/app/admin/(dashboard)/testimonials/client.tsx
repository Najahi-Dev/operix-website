"use client"

import { useState } from "react"
import { createTestimonial, deleteTestimonial, updateTestimonial } from "./actions"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { toast } from "sonner"
import { Loader2, Pencil, Trash2, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type Testimonial = {
  id: string
  quote: string
  name: string
  role: string
  company: string
  order: number
}

export function TestimonialsClient({ initialData }: { initialData: Testimonial[] }) {
  const [items, setItems] = useState<Testimonial[]>(initialData)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ quote: "", name: "", role: "", company: "", order: 0 })
  const [loading, setLoading] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const handleEdit = (t: Testimonial) => {
    setEditingId(t.id)
    setForm({ quote: t.quote, name: t.name, role: t.role, company: t.company, order: t.order })
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm({ quote: "", name: "", role: "", company: "", order: 0 })
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    if (editingId) {
      await updateTestimonial(editingId, form)
      toast.success("Item updated successfully")
    } else {
      await createTestimonial(form)
      toast.success("Item created successfully")
    }
    // Simple page reload to get fresh server data for now
    window.location.reload()
  }

  const handleDelete = (id: string) => {
    setDeleteId(id)
  }

  const confirmDelete = async () => {
    if (deleteId) {
      await deleteTestimonial(deleteId)
      toast.success("Item deleted successfully")
      setDeleteId(null)
      window.location.reload()
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSave} className={`bg-slate p-6 border border-steel/30 rounded-sm space-y-4 transition-opacity ${loading ? "opacity-50 pointer-events-none" : ""}`}>
        <h2 className="text-xl font-display font-bold text-paper mb-4">
          {editingId ? "Edit Testimonial" : "Add New Testimonial"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-mono text-paper/70 uppercase">Name</label>
            <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="focus-visible:border-signal" />
          </div>
          <div>
            <label className="text-xs font-mono text-paper/70 uppercase">Company</label>
            <Input value={form.company} onChange={e => setForm({...form, company: e.target.value})} required className="focus-visible:border-signal" />
          </div>
          <div>
            <label className="text-xs font-mono text-paper/70 uppercase">Role</label>
            <Input value={form.role} onChange={e => setForm({...form, role: e.target.value})} required className="focus-visible:border-signal" />
          </div>
          <div>
            <label className="text-xs font-mono text-paper/70 uppercase">Order</label>
            <Input type="number" value={form.order} onChange={e => setForm({...form, order: parseInt(e.target.value)})} required className="focus-visible:border-signal" />
          </div>
        </div>
        <div>
          <label className="text-xs font-mono text-paper/70 uppercase">Quote</label>
          <Textarea value={form.quote} onChange={e => setForm({...form, quote: e.target.value})} required className="focus-visible:border-signal" />
        </div>
        <div className="flex gap-4">
          <Button type="submit" disabled={loading}>{loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</> : "Save Testimonial"}</Button>
          {editingId && <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>}
        </div>
      </form>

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
        {items.map(t => (
          <div key={t.id} className="bg-ink border border-steel/20 p-6 flex justify-between items-start gap-4 hover:border-signal/50 hover:shadow-[0_0_15px_rgba(201,129,46,0.1)] transition-all">
            <div>
              <p className="font-bold text-paper">{t.name} <span className="text-steel font-normal">({t.role} at {t.company})</span></p>
              <p className="text-sm text-steel mt-2 italic">"{t.quote}"</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={() => handleEdit(t)}><Pencil className="w-4 h-4 mr-2" />Edit</Button>
              <Button size="sm" variant="outline" className="text-red-400 hover:text-red-300" onClick={() => handleDelete(t.id)}><Trash2 className="w-4 h-4 mr-2" />Delete</Button>
            </div>
          </div>
        ))}
      </div>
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
