const FINNISH = "fi-FI"
const RATE = 0.9

const heldUtterances: SpeechSynthesisUtterance[] = []

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined"
}

/** First alternative of "a / b", so a table cell speaks one clear phrase. */
export function spokenPhrase(text: string): string {
  const first = text.split(/\s*\/\s*/)[0] ?? text
  return first.replace(/\s+/g, " ").trim()
}

function isFinnishVoice(voice: SpeechSynthesisVoice): boolean {
  return voice.lang.toLowerCase().replace("_", "-").startsWith("fi")
}

export function watchVoices(): () => void {
  if (!speechSupported()) return () => {}
  const synth = window.speechSynthesis
  const prime = () => {
    synth.getVoices()
  }
  try {
    prime()
    synth.addEventListener("voiceschanged", prime)
  } catch {
    // getVoices can throw if speech is blocked.
  }
  return () => {
    try {
      synth.removeEventListener("voiceschanged", prime)
    } catch {
      // ignore
    }
  }
}

function hold(utterance: SpeechSynthesisUtterance): void {
  heldUtterances.push(utterance)
  const release = () => {
    const index = heldUtterances.indexOf(utterance)
    if (index >= 0) heldUtterances.splice(index, 1)
  }
  utterance.onend = () => {
    release()
  }
  utterance.onerror = () => {
    release()
  }
}

/**
 * Speak Finnish. Call this synchronously inside the tap handler.
 *
 * On iOS, speechSynthesis.cancel() immediately before speak() drops the
 * utterance, so this function never calls cancel(). A second tap queues.
 */
export function speakFinnish(text: string): void {
  if (!speechSupported()) return
  const phrase = spokenPhrase(text)
  if (!phrase) return
  try {
    const synth = window.speechSynthesis
    const utterance = new SpeechSynthesisUtterance(phrase)
    utterance.lang = FINNISH
    utterance.rate = RATE
    const voices = synth.getVoices()
    const voice = voices.find(isFinnishVoice)
    if (voice) {
      try {
        utterance.voice = voice
      } catch {
        // lang fi-FI still selects a Finnish voice when assignment fails.
      }
    }
    hold(utterance)
    try {
      if (synth.paused) synth.resume()
    } catch {
      // resume() throws if the engine was never started.
    }
    synth.speak(utterance)
  } catch (error) {
    console.error("speechSynthesis", error)
  }
}
