import Image from "next/image"
import type { Story } from "../stories"

// a story's cover picture, or a coloured cover with the first letter when it has none
export function StoryImage({ story, accent, big }: { story: Story; accent: string; big?: boolean }) {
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
