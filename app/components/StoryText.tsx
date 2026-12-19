import type { Story } from "../stories"
import { cleanWord, INK, type ActiveWord, type SetActiveWord } from "./theme"

// story text where every word with a meaning is clickable and shows its Mongolian meaning
export function StoryText({
  story,
  accent,
  activeWord,
  setActiveWord,
  className,
  bubbleUp,
  text,
}: {
  text?: string
  story: Story
  accent: string
  activeWord: ActiveWord
  setActiveWord: SetActiveWord
  className: string
  bubbleUp: boolean
}) {
  const meanings = Object.fromEntries(story.words.map((w) => [w.word, w.meaning]))
  return (
    <div className={`whitespace-pre-wrap ${className}`}>
      {(text ?? story.content).split(/(\s+)/).map((part, index) => {
        const word = cleanWord(part)
        const meaning = meanings[word]
        if (!meaning) return <span key={index}>{part}</span>
        const open = activeWord?.index === index
        const same = activeWord?.word === word
        return (
          <span
          key={index}
          onClick={(event) => {
            event.stopPropagation()
            setActiveWord(open ? null : { index, word })
          }}
          style={{ borderBottom: `2px dashed ${accent}`, background: same ? accent : undefined, color: same ? "#fff" : undefined }}
          className="relative cursor-pointer rounded-md px-0.5 transition-colors"
          >
            {part}
            {open && (
              <span className={`pop absolute left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-2xl px-3.5 py-1.5 font-korean text-base font-bold leading-snug text-white shadow-xl ${bubbleUp ? "bottom-full mb-2" : "top-full mt-2"}`} style={{ background: INK }}>
                {meaning}
                <span className={`absolute left-1/2 -translate-x-1/2 border-[7px] border-transparent ${bubbleUp ? "top-full" : "bottom-full"}`} style={bubbleUp ? { borderTopColor: INK } : { borderBottomColor: INK }} />
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
}
