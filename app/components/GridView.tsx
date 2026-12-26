import { stories } from "../stories"
import { QuizStars, StoryImage, type StoryQuizScore } from "./StoryImage"
import { accentOf, pad } from "./theme"

// all stories as cover cards; clicking one opens it in the book
export function GridView({ center, onPick, scores }: { center: number; onPick: (index: number) => void; scores: Record<string, StoryQuizScore> }) {
  return (
    <div className="absolute inset-x-0 bottom-0 top-36 overflow-y-auto overscroll-contain px-8 pb-12 fade-up">
      <div className="mx-auto max-w-6xl grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))" }}>
        {stories.map((s, index) => (
          <button key={s.id} onClick={() => onPick(index)} className="group text-left">
            <div className="relative aspect-[0.62] rounded-[18px] overflow-hidden transition-transform group-hover:-translate-y-1" style={{ background: accentOf(index), boxShadow: "0 16px 36px rgba(8,12,28,0.4)", outline: index === center ? "3px solid white" : "none", outlineOffset: 3 }}>
              <StoryImage story={s} accent={accentOf(index)} big sizes="600px" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent 50%)" }} />
              {scores[s.id] && <QuizStars score={scores[s.id]} />}
              <span className="absolute left-3 bottom-3 right-3 font-title text-xl leading-tight">{s.title}</span>
            </div>
            <p className="mt-2 text-xs text-white/60 font-semibold">{pad(index + 1)} · {s.words.length} meanings</p>
          </button>
        ))}
      </div>
    </div>
  )
}
