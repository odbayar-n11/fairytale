import Image from "next/image"
import type { Story } from "../stories"

export type StoryQuizScore = { correctAnswers: number; totalQuestions: number }

export function QuizStars({ score }: { score: StoryQuizScore }) {
  const stars = score.totalQuestions > 0
    ? Math.round((score.correctAnswers / score.totalQuestions) * 5)
    : 0

  return (
    <div
      className="absolute right-3 top-3 z-10 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-bold shadow-md backdrop-blur-sm"
      aria-label={`Quiz-ийн оноо: ${score.correctAnswers} / ${score.totalQuestions}`}
      title={`Quiz: ${score.correctAnswers} / ${score.totalQuestions} зөв`}
    >
      <span aria-hidden="true" className="tracking-wide text-amber-300">
        {"★".repeat(stars)}{"☆".repeat(5 - stars)}
      </span>
      <span className="ml-1.5 text-white">{score.correctAnswers}/{score.totalQuestions}</span>
    </div>
  )
}

// a story's cover picture, or a coloured cover with the first letter when it has none
// sizes = how wide the picture is shown, so the browser downloads one that is just big enough
export function StoryImage({ story, accent, big, sizes }: { story: Story; accent: string; big?: boolean; sizes?: string }) {
  if (story.image) {
    // big = book cover / reading page, small = list thumbnail (no need to download the full picture)
    return <Image src={story.image} alt="" fill sizes={sizes ?? (big ? "(min-width: 1800px) 1672px, 100vw" : "64px")} loading={big ? "eager" : "lazy"} draggable={false} className="object-cover" />
  }
  // no picture: soft gingham paper with the first letter
  return (
    <div className="absolute inset-0" style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0 14px, transparent 14px 28px), repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 14px, transparent 14px 28px), ${accent}` }}>
      <span className={`absolute inset-0 grid place-items-center font-title text-white/85 ${big ? "text-[120px]" : "text-4xl"}`}>{story.title[0]}</span>
    </div>
  )
}
