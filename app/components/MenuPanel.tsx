import { INK } from "./theme"

// account menu: who is logged in, all stories, log out
export function MenuPanel({
  user,
  onShowAll,
  onLogout,
  onClose,
}: {
  user: { username: string; email: string } | null
  onShowAll: () => void
  onLogout: () => void
  onClose: () => void
}) {
  return (
    <div className="absolute inset-0 z-[80]" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="pop absolute right-6 top-20 w-64 rounded-3xl p-2 shadow-2xl" style={{ background: "rgba(255,255,255,0.96)", color: INK }}>
        <div className="px-3 py-2">
          <div className="font-bold">{user?.username}</div>
          <div className="text-xs opacity-60 truncate">{user?.email}</div>
        </div>
        <div className="h-px my-1 bg-black/10" />
        <button onClick={onShowAll} className="w-full text-left rounded-2xl px-3 py-2.5 font-semibold hover:bg-black/5">Бүх үлгэр</button>
        <button onClick={onLogout} className="w-full text-left rounded-2xl px-3 py-2.5 font-semibold text-red-600 hover:bg-red-50">Гарах</button>
      </div>
    </div>
  )
}
