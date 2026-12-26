import { useEffect, useState } from "react"
import { API_URL, useAuth } from "../AuthProvider"
import { stories } from "../stories"
import { INK } from "./theme"

type QuizResult = {
  storyId: string
  totalQuestions: number
  correctAnswers: number
  incorrectAnswers: number
  createdAt: string
}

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
  const { token } = useAuth()
  const [results, setResults] = useState<QuizResult[]>([])
  const [resultsState, setResultsState] = useState<"loading" | "ready" | "failed">("loading")

  useEffect(() => {
    if (!token) return

    let active = true
    fetch(`${API_URL}/quiz-results`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load quiz results")
        return response.json() as Promise<QuizResult[]>
      })
      .then((data) => {
        if (active) {
          setResults(data)
          setResultsState("ready")
        }
      })
      .catch(() => {
        if (active) setResultsState("failed")
      })

    return () => {
      active = false
    }
  }, [token])

  const latestResults = results.filter(
    (result, index, all) => all.findIndex((item) => item.storyId === result.storyId) === index
  )

  return (
    <div className="absolute inset-0 z-[80]" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="pop absolute right-6 top-20 w-80 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl p-2 shadow-2xl" style={{ background: "rgba(255,255,255,0.96)", color: INK }}>
        <div className="px-3 py-2">
          <div className="font-bold">{user?.username}</div>
          <div className="text-xs opacity-60 truncate">{user?.email}</div>
        </div>
        <div className="h-px my-1 bg-black/10" />
        <button onClick={onShowAll} className="w-full text-left rounded-2xl px-3 py-2.5 font-semibold hover:bg-black/5">Бүх үлгэр</button>
        <div className="px-3 pt-2 pb-1">
          <h2 className="text-sm font-bold">Миний quiz дүн</h2>
          {resultsState === "loading" && <p className="mt-2 text-sm opacity-60">Дүнг ачаалж байна…</p>}
          {resultsState === "failed" && <p className="mt-2 text-sm text-red-600">Дүнг ачаалж чадсангүй.</p>}
          {(!token || resultsState === "ready") && latestResults.length === 0 && (
            <p className="mt-2 text-sm opacity-60">Одоогоор хадгалсан дүн алга.</p>
          )}
          {(!token || resultsState === "ready") && latestResults.length > 0 && (
            <ul className="mt-2 space-y-2">
              {latestResults.map((result) => {
                const story = stories.find((item) => item.id === result.storyId)
                return (
                  <li key={result.storyId} className="rounded-xl bg-black/5 px-3 py-2 text-sm">
                    <div className="font-semibold">{story?.title ?? result.storyId}</div>
                    <div className="mt-1 opacity-70">
                      {result.totalQuestions} асуултаас {result.correctAnswers} зөв, {result.incorrectAnswers} буруу
                    </div>
                    <div className="mt-1 text-xs opacity-50">
                      {new Date(result.createdAt).toLocaleDateString("mn-MN")}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <button onClick={onLogout} className="w-full text-left rounded-2xl px-3 py-2.5 font-semibold text-red-600 hover:bg-red-50">Гарах</button>
      </div>
    </div>
  )
}
