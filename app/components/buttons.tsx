import { INK } from "./theme"

// see-through round button (top bar, reader header)
export function RoundButton({ children, onClick, label, active }: { children: React.ReactNode; onClick: () => void; label: string; active?: boolean }) {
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

// white round button (toolbar under the book)
export function ToolButton({ children, onClick, label, disabled }: { children: React.ReactNode; onClick: () => void; label: string; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} title={label} className="w-12 h-12 rounded-full grid place-items-center bg-white/85 hover:bg-white transition-colors disabled:opacity-40 disabled:hover:bg-white/85" style={{ color: INK }}>
      {children}
    </button>
  )
}
