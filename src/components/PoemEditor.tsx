import { useState, useCallback, useRef, useEffect } from 'react'
import { Save, Clock, Languages, Info, Mic, MicOff, Square } from 'lucide-react'
import { LANGUAGES, POEM_STATUSES } from '../config'
import { poemFontClass } from '../lib/types'
import type { Poem } from '../lib/types'
import { api } from '../lib/api'

// BCP-47 locale per ManKavya language code
const SPEECH_LOCALES: Record<string, string> = {
  hi: 'hi-IN', en: 'en-IN', bn: 'bn-IN', mr: 'mr-IN',
  gu: 'gu-IN', pa: 'pa-IN', ta: 'ta-IN', te: 'te-IN', kn: 'kn-IN', ml: 'ml-IN',
}

// Minimal Web Speech API typings (SpeechRecognition absent from some TS DOM lib versions)
interface SRResultItem { readonly transcript: string }
interface SRResult { readonly isFinal: boolean; readonly 0: SRResultItem }
interface SRResultList { readonly length: number; readonly [i: number]: SRResult }
interface SREvent extends Event { readonly resultIndex: number; readonly results: SRResultList }
interface SRec {
  lang: string; continuous: boolean; interimResults: boolean
  onresult: ((e: SREvent) => void) | null
  onend: (() => void) | null
  onerror: ((e: Event) => void) | null
  start(): void; stop(): void
}

type SpeechState = 'idle' | 'listening' | 'unsupported'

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

  // Speech-to-text
  const [speechState, setSpeechState] = useState<SpeechState>(() =>
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) ? 'idle' : 'unsupported'
  )
  const [interimText, setInterimText] = useState('')
  const recognizerRef = useRef<SRec | null>(null)
  const contentRef    = useRef(content)

  const isDevanagari = language === 'hi' || language === 'mr'
  const fontClass = poemFontClass(language)

  // Keep ref in sync for speech handler closure
  useEffect(() => { contentRef.current = content }, [content])

  function startListening() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition as (new () => SRec) | undefined
    if (!SR) return
    const rec: SRec = new SR()
    rec.lang = SPEECH_LOCALES[language] ?? 'hi-IN'
    rec.continuous = true
    rec.interimResults = true
    rec.onresult = (e: SREvent) => {
      let interim = '', final = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript
        if (e.results[i].isFinal) final += t
        else interim += t
      }
      setInterimText(interim)
      if (final) {
        const sep = contentRef.current.endsWith('\n') || contentRef.current === '' ? '' : '\n'
        const updated = contentRef.current + sep + final
        setContent(updated)
        isDirty.current = true
        setSaveState('idle')
      }
    }
    rec.onend = () => { setSpeechState('idle'); setInterimText('') }
    rec.onerror = () => { setSpeechState('idle'); setInterimText('') }
    recognizerRef.current = rec
    rec.start()
    setSpeechState('listening')
  }

  function stopListening() {
    recognizerRef.current?.stop()
    recognizerRef.current = null
    setSpeechState('idle')
    setInterimText('')
  }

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

        {/* Speech-to-text button */}
        {speechState !== 'unsupported' && (
          <button
            onClick={speechState === 'listening' ? stopListening : startListening}
            title={speechState === 'listening' ? 'Stop recording' : `Dictate in ${LANGUAGES.find(l => l.code === language)?.label ?? language}`}
            className={`flex items-center gap-1.5 font-sans text-xs font-medium px-3 py-1.5 border transition-colors ${
              speechState === 'listening'
                ? 'text-red-600 border-red-300 bg-red-50 hover:bg-red-100 animate-pulse'
                : 'text-muted border-parchment-border hover:text-charcoal hover:border-charcoal/30'
            }`}
          >
            {speechState === 'listening' ? <><Square size={12} /> Stop</> : <><Mic size={13} /> Dictate</>}
          </button>
        )}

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
            isDevanagari ? 'font-devanagari text-2xl' : ''
          }`}
          value={title}
          onChange={handleChange(setTitle)}
          onKeyDown={handleKeyDown}
          placeholder={isDevanagari ? 'कविता का शीर्षक…' : 'Poem title…'}
        />
        <div className="border-b border-parchment-border mt-4 mb-2" />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 md:px-10 pb-6 relative">
        <textarea
          className={`w-full h-full min-h-[400px] bg-transparent border-none resize-none focus:outline-none ${fontClass} leading-[2.6]`}
          value={content}
          onChange={handleChange(setContent)}
          onKeyDown={handleKeyDown}
          placeholder={isDevanagari ? 'यहाँ अपनी कविता लिखें…\n\nहर पंक्ति के बाद Enter दबाएँ।' : 'Begin your poem here…\n\nPress Enter at the end of each line.'}
          spellCheck={false}
        />
        {/* Interim speech text preview */}
        {interimText && (
          <p className={`${fontClass} text-muted/60 leading-[2.6] mt-1 italic pointer-events-none`}>
            {interimText}
          </p>
        )}
        {/* Listening indicator */}
        {speechState === 'listening' && (
          <div className="absolute bottom-6 right-0 flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 text-red-600 font-sans text-xs">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Listening · {LANGUAGES.find(l => l.code === language)?.label ?? language}
          </div>
        )}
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
