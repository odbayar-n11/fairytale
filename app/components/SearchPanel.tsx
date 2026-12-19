import { stories } from "../stories"
import { StoryImage } from "./StoryImage"
import { accentOf, INK } from "./theme"

// search popup: finds stories by title, text or Mongolian meaning
export function SearchPanel({
  query,
  setQuery,
  onPick,
  onClose,
}: {
  query: string
  setQuery: (q: string) => void
  onPick: (index: number) => void
  onClose: () => void
}) {
  const q = query.trim().toLowerCase()
  const filtered = stories
    .map((s, index) => ({ s, index }))
    .filter(({ s }) => !q || (s.title + " " + s.content + " " + s.words.map((w) => w.meaning).join(" ")).toLowerCase().includes(q))

  return (
    <div className="absolute inset-0 z-[80]" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="pop absolute right-6 top-20 w-96 rounded-3xl p-3 shadow-2xl" style={{ background: "rgba(255,255,255,0.96)", color: INK }}>
        <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Гарчиг, текст эсвэл утгаар хайх…" className="w-full rounded-2xl px-4 py-3 outline-none" style={{ background: "#eef0f6" }} />
        <div className="mt-2 max-h-[55vh] overflow-y-auto">
          {filtered.map(({ s, index }) => (
            <button key={s.id} onClick={() => onPick(index)} className="w-full flex items-center gap-3 rounded-2xl px-2 py-2 text-left hover:bg-black/5">
              <span className="relative w-9 h-12 rounded-lg overflow-hidden shrink-0" style={{ background: accentOf(index) }}><StoryImage story={s} accent={accentOf(index)} /></span>
              <span className="min-w-0">
                <span className="block font-bold truncate">{s.title}</span>
                <span className="block text-xs opacity-60 truncate">{s.content}</span>
              </span>
            </button>
          ))}
          {filtered.length === 0 && <p className="px-3 py-4 text-sm opacity-60">Үлгэр олдсонгүй.</p>}
        </div>
      </div>
    </div>
  )
}
