export type QuizScore = {
  correct: number
  total: number
}

type QuizData = {
  best: Record<string, QuizScore>
  mistakes: Record<string, string[]>
}

const KEY = "fi-grammar-quiz-v1"

function empty(): QuizData {
  return { best: {}, mistakes: {} }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

export function readQuizStore(): QuizData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return empty()
    const best: Record<string, QuizScore> = {}
    const mistakes: Record<string, string[]> = {}
    if (isRecord(parsed.best)) {
      for (const [id, score] of Object.entries(parsed.best)) {
        if (!isRecord(score)) continue
        if (typeof score.correct !== "number" || typeof score.total !== "number") continue
        if (score.total <= 0) continue
        best[id] = { correct: score.correct, total: score.total }
      }
    }
    if (isRecord(parsed.mistakes)) {
      for (const [id, list] of Object.entries(parsed.mistakes)) {
        if (!Array.isArray(list)) continue
        mistakes[id] = list.filter((item): item is string => typeof item === "string")
      }
    }
    return { best, mistakes }
  } catch {
    return empty()
  }
}

export function isBetterScore(next: QuizScore, prev: QuizScore | undefined): boolean {
  if (!prev) return true
  return next.correct / next.total > prev.correct / prev.total
}

/**
 * Write immediately. Call this from the tap handler, not from an effect:
 * iOS can drop a write that waits until after the gesture.
 */
export function writeAnswer(options: { key: string; mistakes: string[]; best?: QuizScore }): boolean {
  try {
    const data = readQuizStore()
    data.mistakes[options.key] = options.mistakes
    if (options.best && isBetterScore(options.best, data.best[options.key])) {
      data.best[options.key] = options.best
    }
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
