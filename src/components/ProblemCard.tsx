import React, { useState } from 'react'
import type { Problem } from '../utils/problemGenerator'
import 'katex/dist/katex.min.css'
import { BlockMath } from 'react-katex'

export default function ProblemCard({ problem, onNext }: { problem: Problem; onNext: () => void }) {
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)

  function check() {
    const correct = String(problem.solution)
    if (answer.trim() === correct.trim()) {
      setFeedback('¡Correcto!')
    } else {
      setFeedback(`Incorrecto — respuesta correcta: ${correct}`)
    }
  }

  return (
    <div className="p-6 bg-white rounded shadow">
      <div className="mb-4">
        <div className="text-lg font-medium">Enunciado:</div>
        <div className="mt-2 text-2xl">
          <BlockMath math={problem.statement} />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <input value={answer} onChange={(e) => setAnswer(e.target.value)} className="border p-2 rounded flex-1" placeholder="Tu respuesta" />
        <button onClick={check} className="px-4 py-2 bg-indigo-600 text-white rounded">Comprobar</button>
      </div>

      {feedback && <div className="mt-2 p-3 rounded bg-gray-100">{feedback}</div>}

      <div className="mt-4">
        <button onClick={onNext} className="px-4 py-2 border rounded">Siguiente problema</button>
      </div>
    </div>
  )
}
