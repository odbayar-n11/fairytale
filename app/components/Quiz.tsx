
"use client"

import type { StoryQuestion } from "../stories"
import { useState } from "react"

export default function Quiz({ questions }: { questions: StoryQuestion[] }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)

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
          <h2 className="text-center text-3xl font-bold">
            Нийт {questions.length} асуултаас {score}-д нь зөв хариуллаа!
          </h2>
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
                    if (isCorrect) setScore(score + 1)
                    if (questionIndex + 1 === questions.length) {
                      setFinished(true)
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
