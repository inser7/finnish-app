import { useEffect, useState } from "react"
import { MIXED_KEY, type QuizQuestion } from "./data/quiz.ts"
import { topics } from "./data/rules.ts"
import { gradeAnswer, normalizeAnswer, type Grade } from "./quizGrade.ts"
import { buildFullQuiz, buildRetryQuiz, type QuizPack } from "./quizSession.ts"
import { isBetterScore, readQuizStore, writeAnswer, type QuizScore } from "./quizStore.ts"
import { speakFinnish, spokenPhrase } from "./speech.ts"

function topicTitle(topicKey: string): string {
  if (topicKey === MIXED_KEY) return "Смешанный тест"
  return topics.find((topic) => topic.id === topicKey)?.title ?? "Тест"
}

function backHref(topicKey: string): string {
  if (topicKey === MIXED_KEY) return import.meta.env.BASE_URL
  return `#${topicKey}`
}

function SpeakButton({ text }: { text: string }) {
  const phrase = spokenPhrase(text)
  if (!phrase) return null
  return (
    <button
      type="button"
      className="speak"
      aria-label={`Произнести по-фински: ${phrase}`}
      onClick={() => speakFinnish(text)}
    >
      <span aria-hidden="true">🔊</span>
    </button>
  )
}

function isRussian(text: string): boolean {
  return /[а-яё]/i.test(text)
}

export function TopicQuizLinks({ topicId }: { topicId: string }) {
  const store = readQuizStore()
  const best = store.best[topicId]
  const mistakeCount = store.mistakes[topicId]?.length ?? 0
  return (
    <div className="quiz-links">
      {best ? (
        <p className="quiz-best">
          Лучший результат: {best.correct} из {best.total}
        </p>
      ) : (
        <p className="quiz-best">Короткий тест по этой теме.</p>
      )}
      <a className="quiz-go" href={`#quiz/${topicId}`}>
        Пройти тест
      </a>
      {mistakeCount > 0 ? (
        <a className="quiz-go quiz-go-secondary" href={`#quiz/${topicId}/retry`}>
          Повторить ошибки ({mistakeCount})
        </a>
      ) : null}
    </div>
  )
}

export function QuizScreen({ topicKey, retry }: { topicKey: string; retry: boolean }) {
  const [pack, setPack] = useState<QuizPack>(() =>
    retry ? buildRetryQuiz(topicKey, readQuizStore().mistakes[topicKey] ?? []) : buildFullQuiz(topicKey),
  )
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<"ask" | "feedback" | "done">("ask")
  const [draft, setDraft] = useState("")
  const [picked, setPicked] = useState<string | null>(null)
  const [result, setResult] = useState<Grade | null>(null)
  const [correct, setCorrect] = useState(0)
  const [missed, setMissed] = useState<string[]>([])
  const [emptyNote, setEmptyNote] = useState("")
  const [improved, setImproved] = useState(false)
  const [saved, setSaved] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [index, phase])

  function reset(next: QuizPack) {
    setPack(next)
    setIndex(0)
    setPhase("ask")
    setDraft("")
    setPicked(null)
    setResult(null)
    setCorrect(0)
    setMissed([])
    setEmptyNote("")
    setImproved(false)
    setSaved(true)
  }

  function commit(raw: string) {
    if (phase !== "ask") return
    const current = pack.questions[index]
    if (!current) return
    if (current.question.kind !== "choice" && !normalizeAnswer(raw)) {
      setEmptyNote("Впишите ответ")
      return
    }
    const graded = gradeAnswer(current.question, raw)
    const nextCorrect = correct + (graded.ok ? 1 : 0)
    const withoutCurrent = missed.filter((id) => id !== current.question.id)
    const nextMissed = graded.ok ? withoutCurrent : [...withoutCurrent, current.question.id]
    const finished = index + 1 === pack.questions.length
    let best: QuizScore | undefined
    let didImprove = false
    if (finished && pack.countsForBest) {
      best = { correct: nextCorrect, total: pack.questions.length }
      didImprove = isBetterScore(best, readQuizStore().best[topicKey]) && readQuizStore().best[topicKey] !== undefined
    }
    const wrote = writeAnswer({
      key: topicKey,
      mistakes: nextMissed,
      best: finished && pack.countsForBest ? best : undefined,
    })
    setCorrect(nextCorrect)
    setMissed(nextMissed)
    setResult(graded)
    setPicked(raw)
    setPhase("feedback")
    setEmptyNote("")
    setSaved(wrote)
    if (didImprove) setImproved(true)
  }

  if (pack.questions.length === 0) {
    return (
      <>
        <header className="header">
          <div className="header-row">
            <a className="back" href={backHref(topicKey)}>
              ← Назад
            </a>
            <h1>{topicTitle(topicKey)}</h1>
          </div>
        </header>
        <main className="main" id="content">
          <p className="lead">Сейчас нет ошибок для повтора. Можно пройти тест целиком.</p>
          <button type="button" className="quiz-next" onClick={() => reset(buildFullQuiz(topicKey))}>
            Пройти тест
          </button>
        </main>
      </>
    )
  }

  if (phase === "done") {
    const total = pack.questions.length
    const best = readQuizStore().best[topicKey]
    return (
      <>
        <header className="header">
          <div className="header-row">
            <a className="back" href={backHref(topicKey)}>
              ← Назад
            </a>
            <h1>Результат</h1>
          </div>
        </header>
        <main className="main" id="content">
          <p className="score-count">
            {correct} из {total}
          </p>
          <p className="lead">
            {correct === total ? "Всё верно." : `Верно ${Math.round((correct / total) * 100)}%.`}
            {improved ? " Это лучше прошлого результата." : ""}
          </p>
          {best ? (
            <p className="quiz-best">
              Лучший результат: {best.correct} из {best.total}
            </p>
          ) : null}
          {saved ? null : <p className="quiz-best">Этот браузер не сохранил результат. Он пропадёт, когда закроете страницу.</p>}
          <div className="quiz-links">
            {missed.length > 0 ? (
              <button type="button" className="quiz-next" onClick={() => reset(buildRetryQuiz(topicKey, missed))}>
                Повторить ошибки ({missed.length})
              </button>
            ) : null}
            <button type="button" className="quiz-next quiz-next-secondary" onClick={() => reset(buildFullQuiz(topicKey))}>
              Ещё раз
            </button>
            <a className="quiz-go quiz-go-secondary" href={backHref(topicKey)}>
              {topicKey === MIXED_KEY ? "К темам" : "К теме"}
            </a>
          </div>
        </main>
      </>
    )
  }

  const current = pack.questions[index]
  if (!current) return null
  const question = current.question
  const last = index + 1 === pack.questions.length
  const topicName = topics.find((topic) => topic.id === question.topicId)?.title

  return (
    <>
      <header className="header">
        <div className="header-row">
          <a className="back" href={backHref(topicKey)}>
            ← Назад
          </a>
          <h1>{topicTitle(topicKey)}</h1>
        </div>
      </header>
      <main className="main" id="content">
        <p className="kicker">
          Вопрос {index + 1} из {pack.questions.length}
          {topicKey === MIXED_KEY && topicName ? ` · ${topicName}` : ""}
        </p>
        <QuestionBody
          question={question}
          choices={current.choices}
          phase={phase}
          picked={picked}
          draft={draft}
          emptyNote={emptyNote}
          onDraft={setDraft}
          onCommit={commit}
        />
        {phase === "feedback" && result ? (
          <Feedback question={question} result={result} last={last} onNext={() => (last ? setPhase("done") : advance())} />
        ) : null}
      </main>
    </>
  )

  function advance() {
    setIndex((value) => value + 1)
    setPhase("ask")
    setDraft("")
    setPicked(null)
    setResult(null)
    setEmptyNote("")
  }
}

function QuestionBody({
  question,
  choices,
  phase,
  picked,
  draft,
  emptyNote,
  onDraft,
  onCommit,
}: {
  question: QuizQuestion
  choices: string[]
  phase: "ask" | "feedback" | "done"
  picked: string | null
  draft: string
  emptyNote: string
  onDraft: (value: string) => void
  onCommit: (raw: string) => void
}) {
  const detailLang = question.kind === "translate" ? "ru" : "fi"
  return (
    <section className="quiz-card" aria-labelledby="quiz-prompt">
      <h2 id="quiz-prompt">{question.prompt}</h2>
      {question.detail ? (
        <p className="quiz-detail" lang={detailLang} translate={detailLang === "fi" ? "no" : undefined}>
          {question.kind === "mistake" ? <span className="tag tag-bad">не так</span> : null}
          {question.detail}
        </p>
      ) : null}
      {question.kind === "choice" ? (
        <div className="choices">
          {choices.map((choice) => {
            const chosen = picked !== null && normalizeAnswer(choice) === normalizeAnswer(picked)
            const right = phase !== "ask" && normalizeAnswer(choice) === normalizeAnswer(question.answers[0] ?? "")
            const className = right ? "choice choice-right" : chosen ? "choice choice-wrong" : "choice"
            return (
              <button
                key={choice}
                type="button"
                className={className}
                lang={isRussian(choice) ? "ru" : "fi"}
                translate={isRussian(choice) ? undefined : "no"}
                disabled={phase !== "ask"}
                onClick={() => onCommit(choice)}
              >
                {choice}
              </button>
            )
          })}
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (phase !== "ask") return
            onCommit(draft)
          }}
        >
          <label className="quiz-field">
            <span className="sr-only">Ответ по-фински</span>
            <input
              className="quiz-input"
              value={draft}
              lang="fi"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="done"
              disabled={phase !== "ask"}
              onChange={(event) => onDraft(event.target.value)}
            />
          </label>
          {emptyNote ? <p className="empty-note">{emptyNote}</p> : null}
          {phase === "ask" ? (
            <button type="submit" className="quiz-next">
              Проверить
            </button>
          ) : null}
        </form>
      )}
    </section>
  )
}

function Feedback({
  question,
  result,
  last,
  onNext,
}: {
  question: QuizQuestion
  result: Grade
  last: boolean
  onNext: () => void
}) {
  const title = result.ok
    ? result.via === "colloquial"
      ? "Верно. Так говорят в разговоре."
      : "Верно."
    : "Неверно."
  return (
    <section className={result.ok ? "feedback feedback-ok" : "feedback feedback-bad"} aria-live="polite">
      <h2>{title}</h2>
      {result.hint ? <p>{result.hint}</p> : null}
      <p>
        Правильно:{" "}
        <span className="fi" lang="fi" translate="no">
          {question.answers[0]}
        </span>
      </p>
      <p>{question.explanation}</p>
      <div className="say-line colloquial">
        <p>
          <span className="badge">разг.</span>{" "}
          <span className="fi" lang="fi" translate="no">
            {question.colloquial}
          </span>
        </p>
        <SpeakButton text={question.colloquial} />
      </div>
      <button type="button" className="quiz-next" onClick={onNext}>
        {last ? "Результат" : "Дальше"}
      </button>
    </section>
  )
}
