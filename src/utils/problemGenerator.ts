export type Problem = {
  id: string
  statement: string // LaTeX
  solution: string
  topic: string
  difficulty: string
}

export function generateProblem(topic: string, difficulty: string): Problem {
  // Simple generator for MVP: aritmética básica
  const a = Math.floor(Math.random() * 20) + 1
  const b = Math.floor(Math.random() * 20) + 1
  const ops = ['+', '-', '×', '÷']
  const op = ops[Math.floor(Math.random() * ops.length)]
  let statement = ''
  let solution = ''

  switch (op) {
    case '+':
      statement = `${a} + ${b}`
      solution = String(a + b)
      break
    case '-':
      statement = `${a} - ${b}`
      solution = String(a - b)
      break
    case '×':
      statement = `${a} \times ${b}`
      solution = String(a * b)
      break
    case '÷':
      statement = `${a} \div ${b}`
      solution = (a / b).toFixed(2)
      break
  }

  return {
    id: String(Date.now()),
    statement,
    solution,
    topic,
    difficulty,
  }
}
