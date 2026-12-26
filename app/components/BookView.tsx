import { stories, type Story } from "../stories"
import { ToolButton } from "./buttons"
import { IconBook, IconDots, IconNext, IconPrev } from "./icons"
import { QuizStars, StoryImage, type StoryQuizScore } from "./StoryImage"
import { accentOf, INK, pad, wordCount, type Flip } from "./theme"

const PAGE_RATIO = 0.89 // one page = half of a 16:9 cover
const COVER_SIZES = "min(70vw, 926px)" // the open book is never wider than this (see book geometry)

// the open book in the middle of the screen + the toolbar and details popover under it
export function BookView({
  center,
  flip,
  stage,
  infoOpen,
  wasDragged,
  onOpen,
  onToggleInfo,
  goTo,
  scores,
}: {
  center: number
  flip: Flip
  stage: { w: number; h: number }
  infoOpen: boolean
  wasDragged: () => boolean
  onOpen: () => void
  onToggleInfo: () => void
  goTo: (index: number) => void
  scores: Record<string, StoryQuizScore>
}) {
  const story = stories[center]
  const total = stories.length
  const max = Math.max(total - 1, 0)

  // ---------- book geometry ----------
  const bookH = Math.min(stage.h * 0.58, 520, (stage.w * 0.7) / (2 * PAGE_RATIO))
  const pageW = bookH * PAGE_RATIO
  const cx = stage.w / 2
  const cy = stage.h * 0.53

  return (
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
              onClick={() => !wasDragged() && !flip && onOpen()}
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
                <PageHalf story={stories[shown]} accent={accentOf(shown)} half={half} pageW={pageW} score={scores[stories[shown].id]} />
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
                <PageHalf story={stories[flip.from]} accent={accentOf(flip.from)} half={flip.dir} pageW={pageW} score={scores[stories[flip.from].id]} />
                <div className="absolute inset-0 turn-shade-front" style={{ background: `linear-gradient(${flip.dir > 0 ? "90deg" : "270deg"}, rgba(0,0,0,0.35), rgba(0,0,0,0.1))` }} />
              </div>
              {/* back */}
              <div
              className="absolute inset-0 overflow-hidden"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: flip.dir > 0 ? "20px 6px 6px 20px" : "6px 20px 20px 6px", background: accentOf(flip.to) }}
              >
                <PageHalf story={stories[flip.to]} accent={accentOf(flip.to)} half={flip.dir > 0 ? -1 : 1} pageW={pageW} score={scores[stories[flip.to].id]} />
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
            onClick={() => !wasDragged() && onOpen()}
            className="absolute right-5 bottom-5 h-11 px-6 rounded-full flex items-center gap-2 font-bold transition-transform hover:scale-105 active:scale-95"
            style={{ pointerEvents: flip ? "none" : "auto", background: "#f2b705", color: INK, boxShadow: "0 8px 20px rgba(8,12,28,0.35)" }}
            >
              <IconBook /> Унших
            </button>
          </div>
        </div>
      </div>

      {/* download the covers of the previous and next story in the background, so a turned page is never blank */}
      <div className="absolute invisible pointer-events-none" style={{ width: pageW * 2, height: bookH }} aria-hidden>
        {[center - 1, center + 1].filter((i) => i >= 0 && i <= max).map((i) => (
          <StoryImage key={stories[i].id} story={stories[i]} accent={accentOf(i)} big sizes={COVER_SIZES} />
        ))}
      </div>

      {/* bottom toolbar */}
      <div className="absolute inset-x-0 z-[60] flex justify-center gap-4" style={{ top: Math.min(cy + bookH / 2 + 34, stage.h - 72) }}>
        <ToolButton label="Өмнөх үлгэр" onClick={() => goTo(center - 1)} disabled={center <= 0}><IconPrev /></ToolButton>
        <ToolButton label="Дэлгэрэнгүй" onClick={onToggleInfo}><IconDots /></ToolButton>
        <ToolButton label="Дараагийн үлгэр" onClick={() => goTo(center + 1)} disabled={center >= max}><IconNext /></ToolButton>
      </div>

      {/* details popover */}
      {infoOpen && (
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
  )
}

// one page of the open book: the left or right half of a story's cover
function PageHalf({ story, accent, half, pageW, score }: { story: Story; accent: string; half: -1 | 1; pageW: number; score?: StoryQuizScore }) {
  return (
    <>
      <div className="absolute top-0 h-full" style={{ left: half < 0 ? 0 : -pageW, width: pageW * 2 }}>
        <StoryImage story={story} accent={accent} big sizes={COVER_SIZES} />
        {half === 1 && score && <QuizStars score={score} />}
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
