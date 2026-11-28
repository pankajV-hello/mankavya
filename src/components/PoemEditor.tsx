import { useState, useCallback, useRef, useEffect } from 'react'
import { Save, Clock, Languages, Info } from 'lucide-react'
import { LANGUAGES, POEM_STATUSES } from '../config'
import type { Poem } from '../lib/types'
import { api } from '../lib/api'

interface Props {
  poem?: Poem
  onSave?: (poem: Poem) => void
  autoSaveIntervalMs?: number
}

type SaveState = 'idle' | 'saving' | 'saved' | 'error'

export default function PoemEditor({ poem, onSave, autoSaveIntervalMs = 30_000 }: Props) {
  const [title,    setTitle]    = useState(poem?.title    ?? '')
  const [content,  setContent]  = useState(poem?.content  ?? '')
  const [language, setLanguage] = useState(poem?.language ?? 'hi')
  const [genre,    setGenre]    = useState(poem?.genre    ?? '')
  const [notes,    setNotes]    = useState(poem?.editorNotes ?? '')
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [wordCount, setWordCount] = useState(0)
  const [lineCount, setLineCount] = useState(0)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const poemIdRef    = useRef<string | null>(poem?.id ?? null)
  const isDirty      = useRef(false)

  const isHindi = language === 'hi' || language === 'mr'

  useEffect(() => {
    const lines = content.split('\n')
    setLineCount(lines.length)
    setWordCount(content.trim() === '' ? 0 : content.trim().split(/\s+/).length)
  }, [content])

  const save = useCallback(async (force = false) => {
    if (!isDirty.current && !force) return
    if (!title.trim() && !content.trim()) return

    setSaveState('saving')
    try {
      let saved: Poem
      const payload = { title: title || 'Untitled', content, language, genre, editorNotes: notes }
      if (poemIdRef.current) {
        saved = await api.updatePoem(poemIdRef.current, payload) as Poem
      } else {
        saved = await api.createPoem(payload) as Poem
        poemIdRef.current = saved.id
      }
      isDirty.current = false
      setSaveState('saved')
      setLastSaved(new Date())
      onSave?.(saved)
    } catch {
      setSaveState('error')
    }
  }, [title, content, language, genre, notes, onSave])

  // Auto-save
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    if (isDirty.current) {
      saveTimerRef.current = setTimeout(() => save(), autoSaveIntervalMs)
    }
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current) }
  }, [title, content, language, genre, notes, save, autoSaveIntervalMs])

  function handleChange(setter: (v: string) => void) {
    return (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>) => {
      setter(e.target.value)
      isDirty.current = true
      setSaveState('idle')
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault()
      save(true)
    }
  }

  const statusStyle: Record<SaveState, string> = {
    idle:   'text-muted',
    saving: 'text-terra',
    saved:  'text-green-600',
    error:  'text-red-500',
  }
  const statusLabel: Record<SaveState, string> = {
    idle:   'Unsaved changes',
    saving: 'Saving…',
    saved:  `Saved ${lastSaved ? lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}`,
    error:  'Save failed — retry with ⌘S',
  }

  return (
    <div className="flex flex-col h-full bg-ivory">
      {/* Editor toolbar */}
      <div className="border-b border-parchment-border px-4 py-3 flex flex-wrap items-center gap-3 bg-parchment/50">
        {/* Language */}
        <div className="flex items-center gap-1.5">
          <Languages size={14} className="text-muted" />
          <select
            className="font-sans text-xs text-charcoal bg-transparent border border-parchment-border px-2 py-1 focus:outline-none focus:border-burgundy"
            value={language}
            onChange={handleChange(setLanguage)}
          >
            {LANGUAGES.filter(l => l.active).map(l => (
              <option key={l.code} value={l.code}>{l.labelEn}</option>
            ))}
          </select>
        </div>

        {/* Genre */}
        <input
          className="font-sans text-xs text-charcoal bg-transparent border border-parchment-border px-2 py-1 focus:outline-none focus:border-burgundy placeholder:text-muted/50 w-32"
          value={genre}
          onChange={handleChange(setGenre)}
          placeholder="Genre / Theme"
        />

        <div className="flex-1" />

        {/* Word / line count */}
        <span className="font-sans text-xs text-muted">
          {lineCount} {lineCount === 1 ? 'line' : 'lines'} · {wordCount} words
        </span>

        {/* Save status */}
        <span className={`font-sans text-xs ${statusStyle[saveState]} flex items-center gap-1`}>
          <Clock size={12} />
          {statusLabel[saveState]}
        </span>

        {/* Save button */}
        <button
          onClick={() => save(true)}
          className="flex items-center gap-1.5 font-sans text-xs font-medium text-burgundy border border-burgundy/30 px-3 py-1.5 hover:bg-burgundy/5 transition-colors"
        >
          <Save size={13} /> Save <span className="hidden sm:inline text-muted">(⌘S)</span>
        </button>
      </div>

      {/* Title */}
      <div className="px-6 md:px-10 pt-10 pb-4">
        <input
          className={`w-full bg-transparent border-none outline-none font-display text-2xl md:text-3xl text-charcoal placeholder:text-muted/40 ${
            isHindi ? 'font-devanagari text-2xl' : ''
          }`}
          value={title}
          onChange={handleChange(setTitle)}
          onKeyDown={handleKeyDown}
          placeholder={isHindi ? 'कविता का शीर्षक…' : 'Poem title…'}
        />
        <div className="border-b border-parchment-border mt-4 mb-2" />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 md:px-10 pb-6 relative">
        <textarea
          className={`w-full h-full min-h-[400px] bg-transparent border-none resize-none focus:outline-none ${
            isHindi
              ? 'font-devanagari text-poem-base text-charcoal leading-[2.8]'
              : 'font-serif text-poem-base text-charcoal leading-[2.4]'
          }`}
          value={content}
          onChange={handleChange(setContent)}
          onKeyDown={handleKeyDown}
          placeholder={isHindi ? 'यहाँ अपनी कविता लिखें…\n\nहर पंक्ति के बाद Enter दबाएँ।' : 'Begin your poem here…\n\nPress Enter at the end of each line.'}
          spellCheck={false}
        />
      </div>

      {/* Editor notes */}
      <div className="border-t border-parchment-border px-6 md:px-10 py-4 bg-parchment/30">
        <div className="flex items-center gap-1.5 mb-2">
          <Info size={12} className="text-muted" />
          <span className="font-sans text-xs text-muted">Private note to editor (optional)</span>
        </div>
        <textarea
          className="w-full text-xs font-sans text-charcoal bg-transparent border-none focus:outline-none resize-none placeholder:text-muted/40"
          rows={2}
          value={notes}
          onChange={handleChange(setNotes)}
          placeholder="Any context you'd like to share with the editorial team when submitting…"
        />
      </div>
    </div>
  )
}
