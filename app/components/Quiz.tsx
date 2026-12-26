
"use client"

import type { StoryQuestion } from "../stories"
import { useState } from "react"
import { API_URL, useAuth } from "../AuthProvider"

type QuizProps = { storyId: string; questions: StoryQuestion[] }
type SaveState = "idle" | "saving" | "saved" | "failed"

export default function Quiz({ storyId, questions }: QuizProps) {
  const { token } = useAuth()
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [saveState, setSaveState] = useState<SaveState>("idle")

  const saveResult = async (correctAnswers: number) => {
    if (!token) {
      setSaveState("failed")
      return
    }

    setSaveState("saving")
    try {
      const response = await fetch(`${API_URL}/quiz-results`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          storyId,
          totalQuestions: questions.length,
          correctAnswers,
          incorrectAnswers: questions.length - correctAnswers,
        }),
      })

      if (!response.ok) throw new Error("Could not save quiz result")
      window.dispatchEvent(new CustomEvent("quiz-result-saved", {
        detail: {
          storyId,
          correctAnswers,
          totalQuestions: questions.length,
        },
      }))
      setSaveState("saved")
    } catch {
      setSaveState("failed")
    }
  }

  if (questions.length === 0) {
  return (
    <div className="absolute inset-0 grid place-items-center p-8 text-slate-900">
      Энэ үлгэрт асуулт нэмээгүй байна.
    </div>
  )
}

  const currentQuestion = questions[questionIndex]
  const isCorrect = selected === currentQuestion.answer

  return (
    <div className="absolute inset-0 grid place-items-center bg-white p-8 text-slate-900">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-xl">
        {finished ? (
          <div className="text-center">
            <h2 className="text-3xl font-bold">Асуултаа дуусгалаа!</h2>
            <p className="mt-4 text-xl font-bold">
              Зөв: {score} · Буруу: {questions.length - score} · Нийт: {questions.length}
            </p>
            <p className="mt-3 text-sm" role="status">
              {saveState === "saving" && "Үр дүнг хадгалж байна…"}
              {saveState === "saved" && "Үр дүн хадгалагдлаа."}
              {saveState === "failed" && "Үр дүнг хадгалж чадсангүй."}
            </p>
            {saveState === "failed" && (
              <button
                onClick={() => void saveResult(score)}
                className="mt-4 rounded-xl bg-white px-6 py-3 font-bold ring-1 ring-slate-200 hover:bg-slate-50"
              >
                Дахин хадгалах
              </button>
            )}
          </div>
        ) : (
          <>
            <p className="mb-3 text-center font-bold">
              Асуулт {questionIndex + 1} / {questions.length}
            </p>

            <h2 className="mb-6 rounded-2xl bg-white px-6 py-4 text-center text-2xl font-bold">
              {currentQuestion.text}
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {currentQuestion.choices.map((choice, index) => (
                <button
                  key={choice}
                  onClick={() => setSelected(index)}
                  disabled={selected !== null}
                  className={`rounded-xl px-5 py-3 transition-colors ${
                    selected === index
                      ? isCorrect
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                      : "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>

            {selected !== null && (
              <div className="mt-5 text-center">
                <p className="mb-4 font-bold">
                  {isCorrect
                    ? "Зөв хариуллаа!"
                    : `Буруу. Зөв хариулт: ${currentQuestion.choices[currentQuestion.answer]}`}
                </p>

                <button
                  onClick={() => {
                    const nextScore = score + (isCorrect ? 1 : 0)
                    setScore(nextScore)
                    if (questionIndex + 1 === questions.length) {
                      setFinished(true)
                      void saveResult(nextScore)
                    } else {
                      setQuestionIndex(questionIndex + 1)
                      setSelected(null)
                    }
                  }}
                  className="rounded-xl bg-white px-6 py-3 font-bold ring-1 ring-slate-200 hover:bg-slate-50"
                >
                  {questionIndex + 1 === questions.length
                    ? "Дуусгах"
                    : "Дараагийн асуулт"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
