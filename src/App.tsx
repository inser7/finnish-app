import { useEffect, useState } from "react"
import { MIXED_KEY } from "./data/quiz.ts"
import { topics, type Mistake, type RuleTable, type Topic } from "./data/rules.ts"
import { QuizScreen, TopicQuizLinks } from "./QuizScreen.tsx"
import { filterTopics } from "./search.ts"
import { readQuizStore } from "./quizStore.ts"
import { speakFinnish, spokenPhrase, watchVoices } from "./speech.ts"

type Route =
  | { name: "home" }
  | { name: "topic"; id: string }
  | { name: "quiz"; id: string; retry: boolean }
  | { name: "missing" }

function parseRoute(): Route {
  const raw = window.location.hash.replace(/^#\/?/, "").replace(/\/$/, "")
  if (!raw) return { name: "home" }
  if (raw === "quiz" || raw.startsWith("quiz/")) {
    const rest = raw.startsWith("quiz/") ? raw.slice("quiz/".length) : ""
    const [id, extra] = rest.split("/")
    if (!id) return { name: "missing" }
    if (id !== MIXED_KEY && !topics.some((topic) => topic.id === id)) return { name: "missing" }
    return { name: "quiz", id, retry: extra === "retry" }
  }
  if (topics.some((topic) => topic.id === raw)) return { name: "topic", id: raw }
  return { name: "missing" }
}

function useRoute(): Route {
  const [route, setRoute] = useState(parseRoute)
  useEffect(() => {
    const onChange = () => setRoute(parseRoute())
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
  }, [])
  return route
}

function topicWord(count: number): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return "тема"
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "темы"
  return "тем"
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

function FinnishLine({ text, colloquial = false }: { text: string; colloquial?: boolean }) {
  return (
    <div className={colloquial ? "say-line colloquial" : "say-line"}>
      <p>
        {colloquial ? <span className="badge">разг.</span> : null}
        <span className="fi" lang="fi" translate="no">
          {text}
        </span>
      </p>
      <SpeakButton text={text} />
    </div>
  )
}

function RuleTableView({ table, labelledBy }: { table: RuleTable; labelledBy: string }) {
  return (
    <div className="table-block">
      <h3 id={labelledBy}>{table.title}</h3>
      <div className="table-scroll">
        <table aria-labelledby={labelledBy}>
          <thead>
            <tr>
              {table.columns.map((column) => (
                <th key={column.header} scope="col">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, index) => {
                  const column = table.columns[index]
                  if (!column) return null
                  return (
                    <td key={`${column.header}-${cell}`} className={column.speak ? undefined : "wrap"}>
                      {column.speak ? (
                        <div className="say-line">
                          <span className="fi" lang="fi" translate="no">
                            {cell}
                          </span>
                          <SpeakButton text={cell} />
                        </div>
                      ) : (
                        cell
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function MistakeCard({ mistake }: { mistake: Mistake }) {
  return (
    <article className="mistake">
      <p className="mistake-pair">
        <span className="bad">
          <span className="tag tag-bad">не так</span>
          <span className="fi" lang="fi" translate="no">
            {mistake.wrong}
          </span>
        </span>
        <span className="arrow" aria-hidden="true">
          →
        </span>
        <span className="good">
          <span className="tag tag-good">так</span>
          <span className="fi" lang="fi" translate="no">
            {mistake.right}
          </span>
        </span>
      </p>
      <p>{mistake.note}</p>
    </article>
  )
}

function HomeScreen({ query, onQuery }: { query: string; onQuery: (value: string) => void }) {
  const results = filterTopics(topics, query)
  const trimmed = query.trim()
  const status = trimmed
    ? results.length === 0
      ? "Ничего не нашлось"
      : `Нашлось ${results.length} ${topicWord(results.length)}`
    : `${topics.length} ${topicWord(topics.length)}`

  return (
    <>
      <header className="header">
        <a className="brand" href={import.meta.env.BASE_URL}>
          <span className="brand-title">Финская грамматика</span>
          <span className="brand-sub">Учебный язык и разговорный. Карманный справочник.</span>
        </a>
        <label className="search">
          <span className="sr-only">Поиск по темам, формам и примерам</span>
          <input
            type="search"
            enterKeyHint="search"
            placeholder="Поиск: olla, minulla, партитив…"
            value={query}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            onChange={(event) => onQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") onQuery("")
            }}
          />
          {query ? (
            <button type="button" className="clear" aria-label="Очистить поиск" onClick={() => onQuery("")}>
              ×
            </button>
          ) : null}
        </label>
      </header>
      <main className="main" id="content">
        <p className="meta-line" aria-live="polite">
          {status}
        </p>
        <div className="quiz-links">
          <a className="quiz-go" href={`#quiz/${MIXED_KEY}`}>
            Смешанный тест
          </a>
          {readQuizStore().best[MIXED_KEY] ? (
            <p className="quiz-best">
              Лучший результат: {readQuizStore().best[MIXED_KEY]?.correct} из {readQuizStore().best[MIXED_KEY]?.total}
            </p>
          ) : (
            <p className="quiz-best">Вопросы по всем темам, вперемешку.</p>
          )}
        </div>
        {results.length === 0 ? (
          <p className="empty">Попробуйте minä, olla, koira или слово «вопрос».</p>
        ) : (
          <ul className="topics">
            {results.map(({ topic, hint }) => (
              <li key={topic.id}>
                <a className="topic-card" href={`#${topic.id}`}>
                  <span className="num">{topic.number}</span>
                  <span className="card-text">
                    <span className="card-title">{topic.title}</span>
                    <span className="card-summary">{hint ?? topic.summary}</span>
                    {readQuizStore().best[topic.id] ? (
                      <span className="card-score">
                        Лучший {readQuizStore().best[topic.id]?.correct}/{readQuizStore().best[topic.id]?.total}
                      </span>
                    ) : null}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <details className="install">
          <summary>На экран «Домой»</summary>
          <p>
            Откройте сайт в Safari, нажмите «Поделиться» и «На экран Домой». После первого открытия справочник
            открывается и без сети. Кнопка 🔊 говорит по-фински.
          </p>
        </details>
        <footer className="footer">
          <a href="https://inser7.github.io/finnish-cards/">Карточки слов</a>
          <span>{__BUILD_LABEL__}</span>
        </footer>
      </main>
    </>
  )
}

function TopicScreen({ topic }: { topic: Topic }) {
  return (
    <>
      <header className="header">
        <div className="header-row">
          <a className="back" href={import.meta.env.BASE_URL}>
            ← Темы
          </a>
          <h1>{topic.title}</h1>
        </div>
      </header>
      <main className="main" id="content">
        <p className="kicker">Тема {topic.number}</p>
        <div className="fi-title">
          <p className="fi" lang="fi" translate="no">
            {topic.fiTitle}
          </p>
          <SpeakButton text={topic.fiTitle} />
        </div>
        <p className="lead">{topic.lead}</p>
        <TopicQuizLinks topicId={topic.id} />
        {topic.notes.length > 0 ? (
          <div className="prose">
            {topic.notes.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
        {topic.vowelGroups ? (
          <div className="groups">
            {topic.vowelGroups.map((group) => (
              <article className="group" key={group.name}>
                <p className="group-letters" lang="fi" translate="no">
                  {group.letters}
                </p>
                <p className="group-name">{group.name}</p>
                <p className="group-detail">{group.detail}</p>
              </article>
            ))}
          </div>
        ) : null}
        <section className="section" aria-label="Таблицы">
          <p className="scroll-hint">Если таблица шире экрана, листайте её вбок.</p>
          {topic.tables.map((table, index) => (
            <RuleTableView key={table.title} table={table} labelledBy={`${topic.id}-table-${index}`} />
          ))}
        </section>
        <section className="section">
          <h2>Примеры</h2>
          <div className="examples">
            {topic.examples.map((example) => (
              <article className="example" key={example.fi + example.ru}>
                <FinnishLine text={example.fi} />
                <FinnishLine text={example.colloquial} colloquial />
                <p className="ru">{example.ru}</p>
              </article>
            ))}
          </div>
        </section>
        {topic.mistakes && topic.mistakes.length > 0 ? (
          <section className="section">
            <h2>Частые ошибки</h2>
            <div className="mistakes">
              {topic.mistakes.map((mistake) => (
                <MistakeCard key={mistake.wrong} mistake={mistake} />
              ))}
            </div>
          </section>
        ) : null}
        {topic.seeAlso && topic.seeAlso.length > 0 ? (
          <section className="section">
            <h2>Дальше</h2>
            <nav className="see-also" aria-label="Связанные темы">
              {topic.seeAlso.map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  {link.label}
                </a>
              ))}
            </nav>
          </section>
        ) : null}
      </main>
    </>
  )
}

function NotFound() {
  return (
    <>
      <header className="header">
        <a className="back" href={import.meta.env.BASE_URL}>
          ← Темы
        </a>
      </header>
      <main className="main not-found" id="content">
        <h1>Такой темы нет</h1>
        <p className="prose">Вернитесь к списку и выберите тему оттуда.</p>
      </main>
    </>
  )
}

export default function App() {
  const route = useRoute()
  const topic = route.name === "topic" ? (topics.find((item) => item.id === route.id) ?? null) : null
  const [query, setQuery] = useState("")

  useEffect(() => watchVoices(), [])

  useEffect(() => {
    const quizTitle =
      route.name === "quiz" ? (route.id === MIXED_KEY ? "Смешанный тест" : topics.find((item) => item.id === route.id)?.title) : null
    document.title = topic
      ? `${topic.title} — финская грамматика`
      : quizTitle
        ? `${quizTitle} — тест`
        : route.name === "missing"
          ? "Тема не найдена — финская грамматика"
          : "Финская грамматика"
    window.scrollTo(0, 0)
  }, [route, topic])

  let screen = <HomeScreen query={query} onQuery={setQuery} />
  if (route.name === "topic" && topic) screen = <TopicScreen topic={topic} />
  if (route.name === "quiz") screen = <QuizScreen key={`${route.id}-${route.retry}`} topicKey={route.id} retry={route.retry} />
  if (route.name === "missing" || (route.name === "topic" && !topic)) screen = <NotFound />

  return (
    <div className="app">
      <a className="skip" href="#content">
        К содержанию
      </a>
      {screen}
    </div>
  )
}
