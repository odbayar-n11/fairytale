"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import type { Story } from "../stories"
import { IconNext, IconPrev } from "./icons"
import { StoryText } from "./StoryText"
import { clamp, INK, PAPER, type ActiveWord, type SetActiveWord } from "./theme"

// picture book is at most the screen width (minus the turn buttons) and the pictures are 1664px wide
const BOOK_SIZES = "(min-width: 1800px) 1664px, calc(100vw - 112px)"

// Унших for a story with pictures: one picture + one sentence per page
export function PictureBook({
  story,
  accent,
  activeWord,
  setActiveWord,
}: {
  story: Story
  accent: string
  activeWord: ActiveWord
  setActiveWord: SetActiveWord
}) {
  const pages = story.pages ?? []
  const lines = story.content.split("\n")
  const [at, setAt] = useState(0)
  const [dir, setDir] = useState<1 | -1>(1)
  const last = pages.length - 1

  const turn = (step: 1 | -1) => {
    setAt((current) => clamp(current + step, 0, last))
    setDir(step)
    setActiveWord(null)
  }

  // ← → turn the pages of the picture book
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
      if (!step) return
      setAt((current) => clamp(current + step, 0, last))
      setDir(step)
      setActiveWord(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [last, setActiveWord])

  const line = lines[at] ?? ""

  return (
    <div className="pb-10 fade-up">
      {/* as big as the screen allows, keeping the 16:9 picture shape */}
      <div className="relative mx-auto" style={{ width: "min(calc(100vw - 112px), calc((100vh - 150px) * 16 / 9))" }}>
        {/* the page */}
        <div className="relative aspect-[16/9] rounded-[28px] overflow-hidden" style={{ background: PAPER, color: INK, boxShadow: "0 40px 80px rgba(8,12,28,0.5)", containerType: "inline-size" }}>
          <div key={at} className={`absolute inset-0 ${dir > 0 ? "page-in-next" : "page-in-prev"}`}>
            <Image src={pages[at]} alt="" fill sizes={BOOK_SIZES} loading="eager" fetchPriority="high" className="object-contain pointer-events-none" draggable={false} />
            <div className="absolute inset-y-0 flex items-center" style={{ left: "50%", right: "6%" }}>
              <StoryText
              story={story}
              text={line}
              accent={accent}
              activeWord={activeWord}
              setActiveWord={setActiveWord}
              className="font-hand break-keep leading-[1.7] text-[clamp(20px,3.4cqw,64px)]"
              bubbleUp
              />
            </div>
          </div>
          <div className="absolute right-6 bottom-5 text-sm font-bold opacity-40">{at + 1} / {pages.length}</div>
          {/* download the nearby pages in the background so turning is instant */}
          <div className="absolute inset-0 invisible pointer-events-none" aria-hidden>
            {[at - 1, at + 1, at + 2].filter((i) => i >= 0 && i <= last).map((i) => (
              <Image key={pages[i]} src={pages[i]} alt="" fill sizes={BOOK_SIZES} loading="eager" fetchPriority="low" className="object-contain" />
            ))}
          </div>
        </div>

        {/* turn buttons */}
        <button onClick={(e) => { e.stopPropagation(); turn(-1) }} disabled={at === 0} aria-label="Өмнөх хуудас" title="Өмнөх хуудас" className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full grid place-items-center bg-white shadow-xl transition-opacity disabled:opacity-0" style={{ color: INK }}><IconPrev /></button>
        <button onClick={(e) => { e.stopPropagation(); turn(1) }} disabled={at === last} aria-label="Дараагийн хуудас" title="Дараагийн хуудас" className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full grid place-items-center bg-white shadow-xl transition-opacity disabled:opacity-0" style={{ color: INK }}><IconNext /></button>
      </div>

      {/* page dots */}
      <div className="mt-6 flex justify-center gap-2">
        {pages.map((_, i) => (
          <button
          key={i}
          onClick={(e) => { e.stopPropagation(); setDir(i > at ? 1 : -1); setAt(i); setActiveWord(null) }}
          aria-label={`${i + 1}-р хуудас`}
          className="h-2.5 rounded-full transition-all"
          style={{ width: i === at ? 28 : 10, background: i === at ? "#f2b705" : "rgba(255,255,255,0.35)" }}
          />
        ))}
      </div>

    </div>
  )
}
