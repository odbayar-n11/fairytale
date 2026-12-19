"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useAuth } from "./AuthProvider"
import { stories, type Story } from "./stories"

const cleanWord = (word: string) => word.replace(/[^\p{L}\p{N}]/gu, "")
const ACCENTS = ["#6d5dfc", "#2f7bff", "#ff5d9e", "#34c759", "#ff8a3d", "#e5484d", "#12b5a5", "#f2b705"]
const accentOf = (index: number) => ACCENTS[index % ACCENTS.length]
const pad = (n: number) => String(n).padStart(2, "0")
const wordCount = (story: Story) => new Set(story.content.split(/\s+/).map(cleanWord).filter(Boolean)).size
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

const BG = "linear-gradient(180deg, #27304d 0%, #36426a 48%, #2a3352 100%)"
const PAPER = "#f6f1e7"
const INK = "#2a2f45"
const FLIP_MS = 800 // how long one page turn takes

export default function Page() {
  const { user, loading, logout } = useAuth()

  const [page, setPage] = useState(0) // which story the book is open at
  const [flip, setFlip] = useState<{ from: number; to: number; dir: 1 | -1 } | null>(null) // page being turned
  const [view, setView] = useState<"book" | "grid">("book")
  const [panel, setPanel] = useState<"none" | "info" | "search" | "menu" | "read">("none")
  const [query, setQuery] = useState("")
  const [activeWord, setActiveWord] = useState<{ index: number; word: string } | null>(null)
  const [stage, setStage] = useState({ w: 1200, h: 800 })

  const flipping = useRef(false)
  const wheel = useRef({ sum: 0, timer: null as ReturnType<typeof setTimeout> | null })
  const drag = useRef<{ x: number; moved: boolean } | null>(null)

  const total = stories.length

  useEffect(() => {
    const resize = () => setStage({ w: window.innerWidth, h: window.innerHeight })
    resize()
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  // no page scrolling / bouncing, background matches so no white edge
  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    root.style.background = "#2a3352"
    body.style.background = "#2a3352"
    root.style.overscrollBehavior = "none"
    body.style.overscrollBehavior = "none"
    root.style.overflow = "hidden"
    body.style.overflow = "hidden"
    return () => {
      root.style.overflow = ""
      body.style.overflow = ""
    }
  }, [])

  const max = Math.max(total - 1, 0)

  // turn the page to another story (one turn, even when jumping several stories)
  const goTo = useCallback(
    (index: number) => {
      const to = clamp(index, 0, max)
      if (flipping.current || to === page) return
      flipping.current = true
      setActiveWord(null)
      setFlip({ from: page, to, dir: to > page ? 1 : -1 })
      setTimeout(() => {
        setPage(to)
        setFlip(null)
        flipping.current = false
      }, FLIP_MS)
    },
    [page, max]
  )

  const center = total ? clamp(page, 0, max) : 0
  const story = stories[center]

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return setPanel("none")
      if (panel === "search" || view !== "book") return
      if (panel === "read" && stories[center]?.pages) return
      if (event.key === "ArrowRight") goTo(center + 1)
      if (event.key === "ArrowLeft") goTo(center - 1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [panel, view, goTo, center])

  if (loading) {
    return <div style={{ background: BG }} className="h-screen grid place-items-center text-white/60 text-sm tracking-widest uppercase">Үлгэр ачаалж байна…</div>
  }

  // ---------- book geometry ----------
  const PAGE_RATIO = 0.89 // one page = half of a 16:9 cover
  const bookH = Math.min(stage.h * 0.58, 520, (stage.w * 0.7) / (2 * PAGE_RATIO))
  const pageW = bookH * PAGE_RATIO
  const cx = stage.w / 2
  const cy = stage.h * 0.53

  const filtered = stories
    .map((s, index) => ({ s, index }))
    .filter(({ s }) => !query.trim() || (s.title + " " + s.content + " " + s.words.map((w) => w.meaning).join(" ")).toLowerCase().includes(query.trim().toLowerCase()))

  return (
  <div
  style={{ background: BG }}
  className="relative h-screen w-full overflow-hidden select-none text-white"
  onWheel={(event) => {
    if (view !== "book" || panel !== "none") return
    const scroller = (event.target as HTMLElement).closest("[data-scroll]") as HTMLElement | null
    if (scroller && scroller.scrollHeight > scroller.clientHeight + 2 && Math.abs(event.deltaY) > Math.abs(event.deltaX)) return
    const w = wheel.current
    w.sum += Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    if (w.timer) clearTimeout(w.timer)
    w.timer = setTimeout(() => (w.sum = 0), 250)
    if (Math.abs(w.sum) > 70 && !flipping.current) {
      goTo(center + Math.sign(w.sum))
      w.sum = 0
    }
  }}
  onPointerDown={(event) => {
    if (view !== "book" || panel !== "none") return
    drag.current = { x: event.clientX, moved: false }
  }}
  onPointerMove={(event) => {
    if (drag.current && Math.abs(event.clientX - drag.current.x) > 8) drag.current.moved = true
  }}
  onPointerUp={(event) => {
    if (drag.current?.moved) {
      const dx = event.clientX - drag.current.x
      if (Math.abs(dx) > 60) goTo(center + (dx < 0 ? 1 : -1)) // drag left = next page
    }
    setTimeout(() => (drag.current = null), 0)
  }}
  onPointerLeave={() => (drag.current = null)}
  >
    {/* top bar */}
    <div className="absolute top-0 inset-x-0 z-[60] flex items-center justify-between px-6 pt-5">
      <div className="flex gap-3">
        <RoundButton active={view === "book"} onClick={() => setView("book")} label="Ном хэлбэрээр"><IconBook /></RoundButton>
        <RoundButton active={view === "grid"} onClick={() => setView("grid")} label="Бүх үлгэр"><IconGrid /></RoundButton>
      </div>
      <div className="flex gap-3">
        <RoundButton active={panel === "search"} onClick={() => setPanel(panel === "search" ? "none" : "search")} label="Хайх"><IconSearch /></RoundButton>
        <RoundButton active={panel === "menu"} onClick={() => setPanel(panel === "menu" ? "none" : "menu")} label="Цэс"><IconMenu /></RoundButton>
      </div>
    </div>

    {/* title */}
    <div className="absolute top-14 inset-x-0 z-[50] text-center pointer-events-none">
      <h1 className="text-[40px] font-extrabold tracking-tight">Үлгэр</h1>
      <p className="mt-1 text-sm font-semibold text-white/75 flex items-center justify-center gap-1.5">
        <IconBook small /> {total} үлгэр
      </p>
    </div>

    {/* ---------------- book view ---------------- */}
    {view === "book" && story && (
      <>
        {/* floor shadow + reflection */}
        <div className="absolute pointer-events-none" style={{ left: cx - pageW * 1.6, top: cy + bookH / 2 - 10, width: pageW * 3.2, height: 90, background: "radial-gradient(ellipse at center, rgba(10,14,30,0.55), transparent 70%)", filter: "blur(6px)" }} />

        <div className="absolute inset-0" style={{ perspective: 1800, perspectiveOrigin: `${cx}px ${cy}px` }}>
          {/* open book: the cover picture spread over two pages with a fold in the middle */}
          <div
          className="absolute"
          style={{ left: cx - pageW, top: cy - bookH / 2, width: pageW * 2, height: bookH, zIndex: 60, perspective: 1300 }}
          >
            {/* paper edges under the pages (book thickness) */}
            {[3, 2, 1].map((n) => (
              <div key={n} className="absolute rounded-[20px]" style={{ left: -n * 3, right: -n * 3, top: n * 2, bottom: -n * 3, background: n % 2 ? "#e9e2d4" : "#d9d1c1", boxShadow: n === 3 ? "0 30px 60px rgba(8,12,28,0.55)" : undefined }} />
            ))}

            {/* the two open pages. While turning, they show what is underneath the turning page */}
            {([-1, 1] as const).map((half) => {
              const shown = !flip ? center : (half === flip.dir ? flip.to : flip.from)
              const revealed = flip && half === flip.dir
              return (
                <button
                key={half}
                onClick={() => !drag.current?.moved && !flip && setPanel("read")}
                aria-label={`${stories[shown].title} нээх`}
                className="absolute top-0 h-full overflow-hidden"
                style={{
                  left: half < 0 ? 0 : pageW,
                  width: pageW,
                  transformOrigin: half < 0 ? "right center" : "left center",
                  transform: `rotateY(${half < 0 ? 11 : -11}deg)`,
                  borderRadius: half < 0 ? "20px 6px 6px 20px" : "6px 20px 20px 6px",
                  background: accentOf(shown),
                }}
                >
                  <PageHalf story={stories[shown]} accent={accentOf(shown)} half={half} pageW={pageW} />
                  {/* the page being uncovered starts in the turning page's shadow */}
                  {revealed && <div className="absolute inset-0 pointer-events-none turn-reveal" />}
                </button>
              )
            })}

            {/* the page that turns: front = current story, back = the story it turns to */}
            {flip && (
              <div
              key={`${flip.from}-${flip.to}`}
              className={`absolute top-0 h-full pointer-events-none ${flip.dir > 0 ? "turn-next" : "turn-prev"}`}
              style={{
                left: flip.dir > 0 ? pageW : 0,
                width: pageW,
                transformOrigin: flip.dir > 0 ? "left center" : "right center",
                transformStyle: "preserve-3d",
                zIndex: 5,
              }}
              >
                {/* front */}
                <div
                className="absolute inset-0 overflow-hidden"
                style={{ backfaceVisibility: "hidden", borderRadius: flip.dir > 0 ? "6px 20px 20px 6px" : "20px 6px 6px 20px", background: accentOf(flip.from) }}
                >
                  <PageHalf story={stories[flip.from]} accent={accentOf(flip.from)} half={flip.dir} pageW={pageW} />
                  <div className="absolute inset-0 turn-shade-front" style={{ background: `linear-gradient(${flip.dir > 0 ? "90deg" : "270deg"}, rgba(0,0,0,0.35), rgba(0,0,0,0.1))` }} />
                </div>
                {/* back */}
                <div
                className="absolute inset-0 overflow-hidden"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: flip.dir > 0 ? "20px 6px 6px 20px" : "6px 20px 20px 6px", background: accentOf(flip.to) }}
                >
                  <PageHalf story={stories[flip.to]} accent={accentOf(flip.to)} half={flip.dir > 0 ? -1 : 1} pageW={pageW} />
                  <div className="absolute inset-0 turn-shade-back" style={{ background: `linear-gradient(${flip.dir > 0 ? "270deg" : "90deg"}, rgba(0,0,0,0.35), rgba(0,0,0,0.1))` }} />
                </div>
              </div>
            )}

            {/* spine crease */}
            <div className="absolute top-0 h-full pointer-events-none" style={{ left: pageW - 1, width: 2, background: "rgba(0,0,0,0.16)", boxShadow: "0 0 4px 1px rgba(0,0,0,0.08)" }} />

            {/* Унших: sits on the right page and bends with it; hidden while a page turns */}
            <div
            className="absolute top-0 h-full pointer-events-none transition-opacity duration-200"
            style={{ left: pageW, width: pageW, transformOrigin: "left center", transform: "rotateY(-11deg)", opacity: flip ? 0 : 1, zIndex: 6 }}
            >
              <button
              onClick={() => !drag.current?.moved && setPanel("read")}
              className="absolute right-5 bottom-5 h-11 px-6 rounded-full flex items-center gap-2 font-bold transition-transform hover:scale-105 active:scale-95"
              style={{ pointerEvents: flip ? "none" : "auto", background: "#f2b705", color: INK, boxShadow: "0 8px 20px rgba(8,12,28,0.35)" }}
              >
                <IconBook /> Унших
              </button>
            </div>
          </div>
        </div>

        {/* bottom toolbar */}
        <div className="absolute inset-x-0 z-[60] flex justify-center gap-4" style={{ top: Math.min(cy + bookH / 2 + 34, stage.h - 72) }}>
          <ToolButton label="Өмнөх үлгэр" onClick={() => goTo(center - 1)} disabled={center <= 0}><IconPrev /></ToolButton>
          <ToolButton label="Дэлгэрэнгүй" onClick={() => setPanel(panel === "info" ? "none" : "info")}><IconDots /></ToolButton>
          <ToolButton label="Дараагийн үлгэр" onClick={() => goTo(center + 1)} disabled={center >= max}><IconNext /></ToolButton>
        </div>

        {/* details popover */}
        {panel === "info" && (
          <div className="pop absolute z-[70] left-1/2 -translate-x-1/2 w-80 rounded-3xl p-5 shadow-2xl" style={{ bottom: stage.h - Math.min(cy + bookH / 2 + 24, stage.h - 82), background: "rgba(255,255,255,0.95)", color: INK }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-50">Үлгэр {pad(center + 1)} / {pad(total)}</p>
            <h3 className="font-title text-2xl mt-1">{story.title}</h3>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-2xl p-3" style={{ background: "#eef0f6" }}><div className="font-title text-3xl">{wordCount(story)}</div><div className="text-xs opacity-60">нийт үг</div></div>
              <div className="rounded-2xl p-3" style={{ background: "#eef0f6" }}><div className="font-title text-3xl">{story.words.length}</div><div className="text-xs opacity-60">орчуулгатай үг</div></div>
            </div>
            <div className="mt-4 text-sm space-y-2">
              <div className="flex justify-between"><span className="opacity-60">Хэл</span><b>Солонгос → Монгол</b></div>
              <div className="flex justify-between"><span className="opacity-60">Жишээ үгс</span><b className="truncate ml-4">{story.words.slice(0, 3).map((w) => w.word).join(" · ") || "-"}</b></div>
            </div>
          </div>
        )}
      </>
    )}

    {/* empty library */}
    {view === "book" && !story && (
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="mx-auto rounded-[22px] grid place-items-center text-6xl" style={{ width: 220, height: 300, background: PAPER, color: INK, boxShadow: "0 30px 60px rgba(8,12,28,0.45)" }}>
            <span className="font-title">동화</span>
          </div>
          <p className="mt-8 text-white/75">Ном хоосон байна. app/stories.ts файлд үлгэр нэмнэ үү.</p>
        </div>
      </div>
    )}

    {/* ---------------- grid view ---------------- */}
    {view === "grid" && (
      <div className="absolute inset-x-0 bottom-0 top-36 overflow-y-auto overscroll-contain px-8 pb-12 fade-up">
        <div className="mx-auto max-w-6xl grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))" }}>
          {stories.map((s, index) => (
            <button key={s.id} onClick={() => { goTo(index); setView("book") }} className="group text-left">
              <div className="relative aspect-[0.62] rounded-[18px] overflow-hidden transition-transform group-hover:-translate-y-1" style={{ background: accentOf(index), boxShadow: "0 16px 36px rgba(8,12,28,0.4)", outline: index === center ? "3px solid white" : "none", outlineOffset: 3 }}>
                <StoryImage story={s} accent={accentOf(index)} big />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent 50%)" }} />
                <span className="absolute left-3 bottom-3 right-3 font-title text-xl leading-tight">{s.title}</span>
              </div>
              <p className="mt-2 text-xs text-white/60 font-semibold">{pad(index + 1)} · {s.words.length} meanings</p>
            </button>
          ))}
        </div>
      </div>
    )}

    {/* ---------------- search ---------------- */}
    {panel === "search" && (
      <div className="absolute inset-0 z-[80]" onClick={() => setPanel("none")}>
        <div onClick={(e) => e.stopPropagation()} className="pop absolute right-6 top-20 w-96 rounded-3xl p-3 shadow-2xl" style={{ background: "rgba(255,255,255,0.96)", color: INK }}>
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Гарчиг, текст эсвэл утгаар хайх…" className="w-full rounded-2xl px-4 py-3 outline-none" style={{ background: "#eef0f6" }} />
          <div className="mt-2 max-h-[55vh] overflow-y-auto">
            {filtered.map(({ s, index }) => (
              <button key={s.id} onClick={() => { goTo(index); setView("book"); setPanel("none") }} className="w-full flex items-center gap-3 rounded-2xl px-2 py-2 text-left hover:bg-black/5">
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
    )}

    {/* ---------------- menu ---------------- */}
    {panel === "menu" && (
      <div className="absolute inset-0 z-[80]" onClick={() => setPanel("none")}>
        <div onClick={(e) => e.stopPropagation()} className="pop absolute right-6 top-20 w-64 rounded-3xl p-2 shadow-2xl" style={{ background: "rgba(255,255,255,0.96)", color: INK }}>
          <div className="px-3 py-2">
            <div className="font-bold">{user?.username}</div>
            <div className="text-xs opacity-60 truncate">{user?.email}</div>
          </div>
          <div className="h-px my-1 bg-black/10" />
          <button onClick={() => { setView("grid"); setPanel("none") }} className="w-full text-left rounded-2xl px-3 py-2.5 font-semibold hover:bg-black/5">Бүх үлгэр</button>
          <button onClick={logout} className="w-full text-left rounded-2xl px-3 py-2.5 font-semibold text-red-600 hover:bg-red-50">Гарах</button>
        </div>
      </div>
    )}

    {/* ---------------- full page reader ---------------- */}
    {panel === "read" && story && (
      <div className="absolute inset-0 z-[90] overflow-y-auto overscroll-contain fade-in" style={{ background: BG }} onClick={() => setActiveWord(null)}>
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5" style={{ background: "rgba(39,48,77,0.85)", backdropFilter: "blur(12px)" }}>
          <RoundButton onClick={() => setPanel("none")} label="Ном руу буцах"><IconClose /></RoundButton>
          <div className="font-title text-2xl">{story.title}</div>
          <div className="flex gap-3">
            <RoundButton onClick={() => goTo(center - 1)} label="Өмнөх үлгэр"><span className="text-xl leading-none">‹</span></RoundButton>
            <RoundButton onClick={() => goTo(center + 1)} label="Дараагийн үлгэр"><span className="text-xl leading-none">›</span></RoundButton>
          </div>
        </div>
        {story.pages ? (
          <PictureBook key={story.id} story={story} accent={accentOf(center)} activeWord={activeWord} setActiveWord={setActiveWord} />
        ) : (
        <div key={story.id} className="max-w-4xl mx-auto px-6 pb-20 fade-up">
          <div className="rounded-[28px] overflow-hidden" style={{ background: PAPER, color: INK, boxShadow: "0 40px 80px rgba(8,12,28,0.5)" }}>
            <div className="relative aspect-[16/8]" style={{ background: accentOf(center) }}>
              <StoryImage story={story} accent={accentOf(center)} big />
            </div>
            <div className="p-8 md:p-12 grid lg:grid-cols-[1fr_260px] gap-10">
              <div>
                <h2 className="font-title text-5xl leading-none">{story.title}</h2>
                <StoryText story={story} accent={accentOf(center)} activeWord={activeWord} setActiveWord={setActiveWord} className="font-hand text-[32px] leading-[1.9] mt-6" bubbleUp />
              </div>
              <aside>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-50">Үгийн сан</p>
                <div className="mt-3 flex flex-col gap-2">
                  {story.words.map((w) => {
                    const on = activeWord?.word === w.word
                    return (
                      <button key={w.word} onClick={(e) => { e.stopPropagation(); setActiveWord(on ? null : { index: -1, word: w.word }) }} className="rounded-2xl px-4 py-2.5 text-left transition-colors" style={{ background: on ? accentOf(center) : "#ebe4d6", color: on ? "#fff" : INK }}>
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
        )}
      </div>
    )}

    <style>{animations}</style>
  </div>
)
}

// ---------- pieces ----------

// picture book is at most the screen width (minus the turn buttons) and the pictures are 1664px wide
const BOOK_SIZES = "(min-width: 1800px) 1664px, calc(100vw - 112px)"

// Унших for a story with pictures: one picture + one sentence per page
function PictureBook({
  story,
  accent,
  activeWord,
  setActiveWord,
}: {
  story: Story
  accent: string
  activeWord: { index: number; word: string } | null
  setActiveWord: (w: { index: number; word: string } | null) => void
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

// one page of the open book: the left or right half of a story's cover
function PageHalf({ story, accent, half, pageW }: { story: Story; accent: string; half: -1 | 1; pageW: number }) {
  return (
    <>
      <div className="absolute top-0 h-full" style={{ left: half < 0 ? 0 : -pageW, width: pageW * 2 }}>
        <StoryImage story={story} accent={accent} big />
        {!story.image && (
          <>
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent 45%)" }} />
            <h2 className="absolute left-8 bottom-7 font-title text-white text-5xl leading-[1.05]" style={{ right: pageW + 24, textShadow: "0 2px 16px rgba(0,0,0,0.45)" }}>
              {story.title}
            </h2>
          </>
        )}
      </div>
      {/* soft shading into the fold + light on the outer edge */}
      <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: half < 0
          ? "linear-gradient(90deg, rgba(255,255,255,0.08), transparent 18%, transparent 88%, rgba(0,0,0,0.05) 95%, rgba(0,0,0,0.14))"
          : "linear-gradient(90deg, rgba(0,0,0,0.14), rgba(0,0,0,0.05) 5%, transparent 12%, transparent 82%, rgba(255,255,255,0.08))",
      }}
      />
    </>
  )
}

function StoryText({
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
  activeWord: { index: number; word: string } | null
  setActiveWord: (w: { index: number; word: string } | null) => void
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

function StoryImage({ story, accent, big }: { story: Story; accent: string; big?: boolean }) {
  if (story.image) {
    // big = book cover / reading page, small = list thumbnail (no need to download the full picture)
    return <Image src={story.image} alt="" fill sizes={big ? "(min-width: 1800px) 1672px, 100vw" : "64px"} loading={big ? "eager" : "lazy"} draggable={false} className="object-cover" />
  }
  // no picture: soft gingham paper with the first letter
  return (
    <div className="absolute inset-0" style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0 14px, transparent 14px 28px), repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 14px, transparent 14px 28px), ${accent}` }}>
      <span className={`absolute inset-0 grid place-items-center font-title text-white/85 ${big ? "text-[120px]" : "text-4xl"}`}>{story.title[0]}</span>
    </div>
  )
}

function RoundButton({ children, onClick, label, active }: { children: React.ReactNode; onClick: () => void; label: string; active?: boolean }) {
  return (
    <button
    onClick={onClick}
    aria-label={label}
    title={label}
    className="w-12 h-12 rounded-full grid place-items-center transition-colors"
    style={{ background: active ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.08)", border: `1.5px solid ${active ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.18)"}`, backdropFilter: "blur(10px)" }}
    >
      {children}
    </button>
  )
}

function ToolButton({ children, onClick, label, disabled }: { children: React.ReactNode; onClick: () => void; label: string; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} title={label} className="w-12 h-12 rounded-full grid place-items-center bg-white/85 hover:bg-white transition-colors disabled:opacity-40 disabled:hover:bg-white/85" style={{ color: INK }}>
      {children}
    </button>
  )
}

const svg = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
const IconBook = ({ small }: { small?: boolean }) => (
  <svg {...svg} width={small ? 15 : 20} height={small ? 15 : 20}><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z" /><path d="M12 6v13" /></svg>
)
const IconGrid = () => <svg {...svg}><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>
const IconSearch = () => <svg {...svg}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /></svg>
const IconMenu = () => <svg {...svg}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
const IconDots = () => <svg {...svg}><circle cx="5" cy="12" r="1.3" fill="currentColor" /><circle cx="12" cy="12" r="1.3" fill="currentColor" /><circle cx="19" cy="12" r="1.3" fill="currentColor" /></svg>
const IconPrev = () => <svg {...svg} width={22} height={22}><path d="m15 5-7 7 7 7" /></svg>
const IconNext = () => <svg {...svg} width={22} height={22}><path d="m9 5 7 7-7 7" /></svg>
const IconClose = () => <svg {...svg}><path d="M6 6l12 12M18 6 6 18" /></svg>

const animations = `
@keyframes turnNext { from { transform: rotateY(-11deg) } to { transform: rotateY(-169deg) } }
@keyframes turnPrev { from { transform: rotateY(11deg) } to { transform: rotateY(169deg) } }
@keyframes pageInNext { from { opacity: 0; transform: translateX(40px) } to { opacity: 1; transform: none } }
@keyframes pageInPrev { from { opacity: 0; transform: translateX(-40px) } to { opacity: 1; transform: none } }
@keyframes shadeIn { from { opacity: 0 } to { opacity: 1 } }
@keyframes shadeOut { from { opacity: 1 } to { opacity: 0 } }
@keyframes reveal { from { background: rgba(0,0,0,0.35) } to { background: rgba(0,0,0,0) } }
@keyframes fadeUp { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
@keyframes pop { from { opacity: 0; transform: translateY(8px) scale(0.97) } to { opacity: 1 } }
.page-in-next { animation: pageInNext 0.45s cubic-bezier(.2,.7,.2,1) both }
.page-in-prev { animation: pageInPrev 0.45s cubic-bezier(.2,.7,.2,1) both }
.turn-next { animation: turnNext 0.8s cubic-bezier(.45,.05,.25,1) both }
.turn-prev { animation: turnPrev 0.8s cubic-bezier(.45,.05,.25,1) both }
.turn-shade-front { animation: shadeIn 0.8s ease-in both }
.turn-shade-back { animation: shadeOut 0.8s ease-out both }
.turn-reveal { animation: reveal 0.8s ease-out both }
.fade-up { animation: fadeUp 0.45s cubic-bezier(.2,.7,.2,1) both }
.fade-in { animation: fadeIn 0.25s ease both }
.pop { animation: pop 0.25s cubic-bezier(.2,.7,.2,1) both }
`
