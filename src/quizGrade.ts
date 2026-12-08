import type { QuizQuestion } from "./data/quiz.ts"

export type Grade = {
  ok: boolean
  /** Spoken form was accepted. The textbook answer is still shown. */
  via: "standard" | "colloquial" | null
  hint: string | null
}

/** Lowercase, ignore extra spaces and punctuation. ä and ö stay different from a and o. */
export function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLocaleLowerCase("fi")
    .replace(/[«»"'“”]/g, "")
    .replace(/[—–\-.,!?;:…]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function foldVowels(value: string): string {
  return value.replace(/ä/g, "a").replace(/ö/g, "o")
}

/** Also treat a long vowel written short: hyvää and hyva, after ä→a. */
function softenVowels(value: string): string {
  return foldVowels(value).replace(/aa/g, "a").replace(/oo/g, "o")
}

function vowelHint(user: string, expected: readonly string[]): string | null {
  const foldedUser = foldVowels(user)
  let needsA = false
  let needsO = false
  let matched = false
  for (const item of expected) {
    const target = normalizeAnswer(item)
    if (!target || target === user) continue
    const sameFold = foldVowels(target) === foldedUser
    const sameSoft = softenVowels(target) === softenVowels(user)
    if (!sameFold && !sameSoft) continue
    if (!target.includes("ä") && !target.includes("ö")) continue
    matched = true
    if (target.includes("ä") && !user.includes("ä")) needsA = true
    if (target.includes("ö") && !user.includes("ö")) needsO = true
  }
  if (!matched) return null
  if (needsA && needsO) return "Почти. Здесь нужны буквы ä и ö, не a и o."
  if (needsA) return "Почти. Здесь нужна буква ä, не a."
  if (needsO) return "Почти. Здесь нужна буква ö, не o."
  return "Почти. Проверьте точки: ä и ö — не то же самое, что a и o."
}

export function gradeAnswer(question: QuizQuestion, raw: string): Grade {
  const user = normalizeAnswer(raw)
  const accepted = question.answers.map(normalizeAnswer).filter(Boolean)
  const colloquial = (question.alsoAccept ?? []).map(normalizeAnswer).filter(Boolean)
  if (!user) return { ok: false, via: null, hint: null }
  if (accepted.includes(user)) return { ok: true, via: "standard", hint: null }
  if (colloquial.includes(user)) return { ok: true, via: "colloquial", hint: null }
  return { ok: false, via: null, hint: vowelHint(user, [...question.answers, ...(question.alsoAccept ?? [])]) }
}

export function selfCheckGrade(): void {
  const sample: QuizQuestion = {
    id: "check",
    topicId: "greetings",
    kind: "translate",
    prompt: "",
    answers: ["Hyvää päivää"],
    alsoAccept: ["Päivää"],
    explanation: "",
    colloquial: "Päivää",
  }
  const good = gradeAnswer(sample, "  hyvää   päivää! ")
  if (!good.ok || good.via !== "standard") throw new Error("Оценка не приняла учебный ответ")
  const spoken = gradeAnswer(sample, "Päivää.")
  if (!spoken.ok || spoken.via !== "colloquial") throw new Error("Оценка не приняла разговорный ответ")
  const vowel = gradeAnswer(sample, "hyvaa paivaa")
  if (vowel.ok || !vowel.hint?.includes("ä")) throw new Error("Нет подсказки про ä")
  const wrong = gradeAnswer(sample, "huomenta")
  if (wrong.ok || wrong.hint) throw new Error("Чужой ответ засчитан")
}
