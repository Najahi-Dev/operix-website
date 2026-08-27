import { SectionLabel } from "@/components/ui/section-label"

export default function AdminDashboard() {
  return (
    <div>
      <SectionLabel number="00" className="text-paper/50">Admin Overview</SectionLabel>
      <h1 className="text-3xl md:text-5xl font-display font-bold text-paper mt-6 mb-8">
        System Status
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-slate border border-steel/30 p-6 rounded-sm">
          <h2 className="text-steel font-mono text-xs uppercase tracking-widest mb-4">Database</h2>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            <span className="text-paper font-semibold">Online & Connected</span>
          </div>
        </div>

        <div className="bg-slate border border-steel/30 p-6 rounded-sm">
          <h2 className="text-steel font-mono text-xs uppercase tracking-widest mb-4">Authentication</h2>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            <span className="text-paper font-semibold">Secure Session Active</span>
          </div>
        </div>

        <div className="bg-slate border border-steel/30 p-6 rounded-sm">
          <h2 className="text-steel font-mono text-xs uppercase tracking-widest mb-4">Environment</h2>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-signal" />
            <span className="text-paper font-semibold">{process.env.NODE_ENV}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
