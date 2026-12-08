import type { Topic } from "./data/rules.ts"

function fold(value: string): string {
  return value.toLocaleLowerCase()
}

function fieldsOf(topic: Topic): string[] {
  const fields = [topic.title, topic.fiTitle, topic.summary, topic.lead, ...topic.notes]
  for (const group of topic.vowelGroups ?? []) {
    fields.push(`${group.letters} ${group.name} ${group.detail}`)
  }
  for (const table of topic.tables) {
    fields.push(table.title)
    for (const column of table.columns) fields.push(column.header)
    for (const row of table.rows) fields.push(row.join(" · "))
  }
  for (const example of topic.examples) {
    fields.push(`${example.fi} ${example.colloquial} ${example.ru}`)
  }
  for (const mistake of topic.mistakes ?? []) {
    fields.push(`${mistake.wrong} ${mistake.right} ${mistake.note}`)
  }
  for (const link of topic.seeAlso ?? []) fields.push(link.label)
  return fields
}

function snippet(text: string, term: string): string {
  const clean = text.replace(/\s+/g, " ").trim()
  if (clean.length <= 96) return clean
  const at = fold(clean).indexOf(term)
  if (at < 0) return `${clean.slice(0, 93)}…`
  let start = Math.max(0, at - 24)
  if (start > 0) {
    const space = clean.lastIndexOf(" ", start + 10)
    if (space >= 0 && space < at) start = space + 1
  }
  let end = Math.min(clean.length, at + term.length + 36)
  if (end < clean.length) {
    const space = clean.lastIndexOf(" ", end)
    if (space > at) end = space
  }
  const slice = clean.slice(start, end).trim()
  return `${start > 0 ? "…" : ""}${slice}${end < clean.length ? "…" : ""}`
}

export type SearchHit = {
  topic: Topic
  hint: string | null
}

export function filterTopics(topics: readonly Topic[], query: string): SearchHit[] {
  const terms = fold(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return topics.map((topic) => ({ topic, hint: null }))

  return topics.flatMap((topic) => {
    const fields = fieldsOf(topic)
    const containsAll = (field: string) => terms.every((term) => fold(field).includes(term))
    const matched = fields.filter(containsAll)
    const covered = terms.every((term) => fields.some((field) => fold(field).includes(term)))
    if (matched.length === 0 && !covered) return []
    const source =
      matched.find((field) => field !== topic.title && field !== topic.summary) ??
      fields.find((field) => field !== topic.title && field !== topic.summary && terms.some((term) => fold(field).includes(term))) ??
      ""
    const hint = source ? snippet(source, terms[0] ?? "") : null
    return [{ topic, hint }]
  })
}
