import { INK, PAPER } from "./theme"

// shown when app/stories.ts has no stories
export function EmptyLibrary() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="text-center">
        <div className="mx-auto rounded-[22px] grid place-items-center text-6xl" style={{ width: 220, height: 300, background: PAPER, color: INK, boxShadow: "0 30px 60px rgba(8,12,28,0.45)" }}>
          <span className="font-title">동화</span>
        </div>
        <p className="mt-8 text-white/75">Ном хоосон байна. app/stories.ts файлд үлгэр нэмнэ үү.</p>
      </div>
    </div>
  )
}
