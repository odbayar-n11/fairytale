import type { Story } from "../stories"
import { RoundButton } from "./buttons"
import { IconClose } from "./icons"
import { PictureBook } from "./PictureBook"
import { StoryImage } from "./StoryImage"
import { StoryText } from "./StoryText"
import { BG, INK, PAPER, type ActiveWord, type SetActiveWord } from "./theme"

// full-screen Унших: picture book when the story has pages, otherwise the whole text + word list
export function Reader({
  story,
  accent,
  activeWord,
  setActiveWord,
  onClose,
  onPrev,
  onNext,
}: {
  story: Story
  accent: string
  activeWord: ActiveWord
  setActiveWord: SetActiveWord
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="absolute inset-0 z-[90] overflow-y-auto overscroll-contain fade-in" style={{ background: BG }} onClick={() => setActiveWord(null)}>
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5" style={{ background: "rgba(39,48,77,0.85)", backdropFilter: "blur(12px)" }}>
        <RoundButton onClick={onClose} label="Ном руу буцах"><IconClose /></RoundButton>
        <div className="font-title text-2xl">{story.title}</div>
        <div className="flex gap-3">
          <RoundButton onClick={onPrev} label="Өмнөх үлгэр"><span className="text-xl leading-none">‹</span></RoundButton>
          <RoundButton onClick={onNext} label="Дараагийн үлгэр"><span className="text-xl leading-none">›</span></RoundButton>
        </div>
      </div>
      {story.pages ? (
        <PictureBook key={story.id} story={story} accent={accent} activeWord={activeWord} setActiveWord={setActiveWord} />
      ) : (
        <TextReader key={story.id} story={story} accent={accent} activeWord={activeWord} setActiveWord={setActiveWord} />
      )}
    </div>
  )
}

// a story without pictures: cover on top, text on the left, clickable word list on the right
function TextReader({ story, accent, activeWord, setActiveWord }: { story: Story; accent: string; activeWord: ActiveWord; setActiveWord: SetActiveWord }) {
  return (
    <div className="max-w-4xl mx-auto px-6 pb-20 fade-up">
      <div className="rounded-[28px] overflow-hidden" style={{ background: PAPER, color: INK, boxShadow: "0 40px 80px rgba(8,12,28,0.5)" }}>
        <div className="relative aspect-[16/8]" style={{ background: accent }}>
          <StoryImage story={story} accent={accent} big />
        </div>
        <div className="p-8 md:p-12 grid lg:grid-cols-[1fr_260px] gap-10">
          <div>
            <h2 className="font-title text-5xl leading-none">{story.title}</h2>
            <StoryText story={story} accent={accent} activeWord={activeWord} setActiveWord={setActiveWord} className="font-hand text-[32px] leading-[1.9] mt-6" bubbleUp />
          </div>
          <aside>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-50">Үгийн сан</p>
            <div className="mt-3 flex flex-col gap-2">
              {story.words.map((w) => {
                const on = activeWord?.word === w.word
                return (
                  <button key={w.word} onClick={(e) => { e.stopPropagation(); setActiveWord(on ? null : { index: -1, word: w.word }) }} className="rounded-2xl px-4 py-2.5 text-left transition-colors" style={{ background: on ? accent : "#ebe4d6", color: on ? "#fff" : INK }}>
                    <div className="font-bold">{w.word}</div>
                    <div className="text-sm opacity-75">{w.meaning}</div>
                  </button>
                )
              })}
              {story.words.length === 0 && <p className="opacity-60 text-sm">Үгийн утга нэмэгдээгүй байна.</p>}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
