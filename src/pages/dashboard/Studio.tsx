import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell'
import PoemEditor from '../../components/PoemEditor'
import type { Poem } from '../../lib/types'

export default function Studio() {
  const navigate          = useNavigate()
  const [saved, setSaved] = useState<Poem | null>(null)

  function handleSave(poem: Poem) {
    setSaved(poem)
    // Update URL to include poem ID without navigating away
    if (!window.location.pathname.includes(poem.id)) {
      window.history.replaceState({}, '', `/dashboard/poems/${poem.id}`)
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col h-full">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-parchment-border bg-parchment/30">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 font-sans text-sm text-muted hover:text-charcoal transition-colors"
          >
            <ArrowLeft size={15} /> Back to Dashboard
          </button>
          {saved && (
            <span className="font-sans text-xs text-muted">
              Poem saved to your private library
            </span>
          )}
        </div>

        {/* Editor */}
        <div className="flex-1 overflow-y-auto">
          <PoemEditor onSave={handleSave} />
        </div>
      </div>
    </DashboardShell>
  )
}
