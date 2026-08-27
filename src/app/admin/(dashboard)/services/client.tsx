"use client"

import { useState } from "react"
import { createService, deleteService, updateService } from "./actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type Service = {
  id: string
  title: string
  description: string
  iconName: string
  order: number
}

export function ServicesClient({ initialData }: { initialData: Service[] }) {
  const [items, setItems] = useState<Service[]>(initialData)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ title: "", description: "", iconName: "", order: 0 })
  const [loading, setLoading] = useState(false)

  const handleEdit = (t: Service) => {
    setEditingId(t.id)
    setForm({ title: t.title, description: t.description, iconName: t.iconName, order: t.order })
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm({ title: "", description: "", iconName: "", order: 0 })
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    if (editingId) {
      await updateService(editingId, form)
    } else {
      await createService(form)
    }
    window.location.reload()
  }

  const handleDelete = async (id: string) => {
    if (confirm("Delete this service?")) {
      await deleteService(id)
      window.location.reload()
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSave} className="bg-slate p-6 border border-steel/30 rounded-sm space-y-4">
        <h2 className="text-xl font-display font-bold text-paper mb-4">
          {editingId ? "Edit Service" : "Add New Service"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-mono text-paper/70 uppercase">Title</label>
            <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required className="focus-visible:border-signal" />
          </div>
          <div>
            <label className="text-xs font-mono text-paper/70 uppercase">Icon Name (lucide-react)</label>
            <Input value={form.iconName} onChange={e => setForm({...form, iconName: e.target.value})} required className="focus-visible:border-signal" />
          </div>
          <div>
            <label className="text-xs font-mono text-paper/70 uppercase">Order</label>
            <Input type="number" value={form.order} onChange={e => setForm({...form, order: parseInt(e.target.value)})} required className="focus-visible:border-signal" />
          </div>
        </div>
        <div>
          <label className="text-xs font-mono text-paper/70 uppercase">Description</label>
          <Textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} required className="focus-visible:border-signal" />
        </div>
        <div className="flex gap-4">
          <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Service"}</Button>
          {editingId && <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>}
        </div>
      </form>

      <div className="space-y-4">
        {items.map(t => (
          <div key={t.id} className="bg-ink border border-steel/20 p-6 flex justify-between items-start gap-4">
            <div>
              <p className="font-bold text-paper">{t.title} <span className="text-steel font-normal">(Icon: {t.iconName})</span></p>
              <p className="text-sm text-steel mt-2">{t.description}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={() => handleEdit(t)}>Edit</Button>
              <Button size="sm" variant="outline" className="text-red-400 hover:text-red-300" onClick={() => handleDelete(t.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
