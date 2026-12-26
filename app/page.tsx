"use client"


import { useCallback, useEffect, useRef, useState } from "react"
import { API_URL, useAuth } from "./AuthProvider"
import { stories } from "./stories"
import { BookView } from "./components/BookView"
import { RoundButton } from "./components/buttons"
import { EmptyLibrary } from "./components/EmptyLibrary"
import { GridView } from "./components/GridView"
import { IconBook, IconGrid, IconMenu, IconSearch } from "./components/icons"
import { MenuPanel } from "./components/MenuPanel"
import { Reader } from "./components/Reader"
import { SearchPanel } from "./components/SearchPanel"
import type { StoryQuizScore } from "./components/StoryImage"
import { accentOf, BG, clamp, FLIP_MS, type ActiveWord, type Flip, type Panel } from "./components/theme"

// the home screen: holds the state and puts the pieces from ./components together
export default function Page() {
  const { user, token, loading, logout } = useAuth()

  const [page, setPage] = useState(0) // which story the book is open at
  const [flip, setFlip] = useState<Flip>(null) // page being turned
  const [view, setView] = useState<"book" | "grid">("book")
  const [panel, setPanel] = useState<Panel>("none")
  const [query, setQuery] = useState("")
  const [activeWord, setActiveWord] = useState<ActiveWord>(null)
  const [stage, setStage] = useState({ w: 1200, h: 800 })
  const [quizScores, setQuizScores] = useState<Record<string, StoryQuizScore>>({})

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

  useEffect(() => {
    if (!token) return

    let active = true
    fetch(`${API_URL}/quiz-results`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load quiz results")
        return response.json() as Promise<Array<StoryQuizScore & { storyId: string }>>
      })
      .then((results) => {
        if (!active) return
        const latest: Record<string, StoryQuizScore> = {}
        for (const result of results) {
          if (!latest[result.storyId]) {
            latest[result.storyId] = {
              correctAnswers: result.correctAnswers,
              totalQuestions: result.totalQuestions,
            }
          }
        }
        setQuizScores(latest)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [token])

  useEffect(() => {
    const onQuizResultSaved = (event: Event) => {
      const result = (event as CustomEvent<StoryQuizScore & { storyId: string }>).detail
      if (!result) return
      setQuizScores((current) => ({
        ...current,
        [result.storyId]: {
          correctAnswers: result.correctAnswers,
          totalQuestions: result.totalQuestions,
        },
      }))
    }

    window.addEventListener("quiz-result-saved", onQuizResultSaved)
    return () => window.removeEventListener("quiz-result-saved", onQuizResultSaved)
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

  // open a story from the grid or search and show it in the book
  const pick = (index: number) => {
    goTo(index)
    setView("book")
    setPanel("none")
  }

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

    {view === "book" && story && (
      <BookView
      center={center}
      flip={flip}
      stage={stage}
      infoOpen={panel === "info"}
      scores={quizScores}
      wasDragged={() => !!drag.current?.moved}
      onOpen={() => setPanel("read")}
      onToggleInfo={() => setPanel(panel === "info" ? "none" : "info")}
      goTo={goTo}
      />
    )}

    {view === "book" && !story && <EmptyLibrary />}

    {view === "grid" && <GridView center={center} onPick={pick} scores={quizScores} />}

    {panel === "search" && <SearchPanel query={query} setQuery={setQuery} onPick={pick} onClose={() => setPanel("none")} />}

    {panel === "menu" && (
      <MenuPanel
      user={user}
      onShowAll={() => { setView("grid"); setPanel("none") }}
      onLogout={logout}
      onClose={() => setPanel("none")}
      />
    )}

    {panel === "read" && story && (
      <Reader
      story={story}
      accent={accentOf(center)}
      activeWord={activeWord}
      setActiveWord={setActiveWord}
      onClose={() => setPanel("none")}
      onPrev={() => goTo(center - 1)}
      onNext={() => goTo(center + 1)}
      />
    )}

  </div>
)
}
