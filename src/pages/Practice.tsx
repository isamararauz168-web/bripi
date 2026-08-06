import React, { useState } from 'react'
import ProblemCard from '../components/ProblemCard'
import { generateProblem } from '../utils/problemGenerator'

export default function Practice() {
  const [problem, setProblem] = useState(() => generateProblem('primaria', 'facil'))

  function next() {
    setProblem(generateProblem('primaria', 'facil'))
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Sesión de práctica</h2>
      <ProblemCard problem={problem} onNext={next} />
    </div>
  )
}
