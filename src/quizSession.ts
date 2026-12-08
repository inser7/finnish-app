import { MIXED_KEY, MIXED_SIZE, questions, type QuizQuestion } from "./data/quiz.ts"

export type PreparedQuestion = {
  question: QuizQuestion
  choices: string[]
}

export type QuizPack = {
  questions: PreparedQuestion[]
  countsForBest: boolean
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    const current = copy[index] as T
    const other = copy[swap] as T
    copy[index] = other
    copy[swap] = current
  }
  return copy
}

function prepare(question: QuizQuestion): PreparedQuestion {
  return {
    question,
    choices: question.kind === "choice" ? shuffle(question.choices ?? []) : [],
  }
}

export function buildFullQuiz(topicKey: string): QuizPack {
  if (topicKey === MIXED_KEY) {
    const picked: QuizQuestion[] = []
    const used = new Set<string>()
    const topicIds = [...new Set(questions.map((question) => question.topicId))]
    for (const topicId of topicIds) {
      const pool = questions.filter((question) => question.topicId === topicId)
      const one = pool[Math.floor(Math.random() * pool.length)]
      if (!one) continue
      picked.push(one)
      used.add(one.id)
    }
    const rest = shuffle(questions.filter((question) => !used.has(question.id)))
    while (picked.length < MIXED_SIZE && rest.length > 0) {
      const next = rest.pop()
      if (next) picked.push(next)
    }
    return { questions: shuffle(picked).map(prepare), countsForBest: true }
  }
  const pool = questions.filter((question) => question.topicId === topicKey)
  return { questions: shuffle(pool).map(prepare), countsForBest: true }
}

export function buildRetryQuiz(topicKey: string, ids: readonly string[]): QuizPack {
  const wanted = new Set(ids)
  const pool =
    topicKey === MIXED_KEY ? questions : questions.filter((question) => question.topicId === topicKey)
  const picked = pool.filter((question) => wanted.has(question.id))
  return { questions: shuffle(picked).map(prepare), countsForBest: false }
}
