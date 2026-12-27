spindle.frontendCapabilities?.declare('message_tag_interceptor')

const RULES = `Start each response with one status header on its own line, before the scene, exactly in this form:
<infoboard>{HH:MM | DD.MM.YY | Temp°C, Weather | City, Place | user's attire | CharacterName: mood1, mood2, mood3 | character's attire | Stage, X days | "character's thought about the user"}</infoboard>
The header only reports the scene and never decides it. Avoid using Valentine's Day.
Copy date, weather, place and stage from the previous header. Advance time only by the minutes that pass in this reply (usually 1-5). Change place only if someone visibly travels, date/weather/days only if the user skips time or a day boundary is played, attire and mood only when the scene changes them.`

// tagged headers, plus bare {HH:MM | ...} ones left from the old regex setup
const BOARD = /<infoboard>[\s\S]*?<\/infoboard>\s*|\{\s*\d{1,2}:\d{2}\s*\|[^{}\n]*\}\s*/gi

// only edits the outgoing prompt: saved chat is never touched
export function scrub(messages) {
  let kept = false
  const out = messages.slice()
  for (let i = out.length - 1; i >= 0; i--) {
    const m = out[i]
    if (m.role !== 'assistant' || typeof m.content !== 'string') continue
    const found = m.content.match(BOARD)
    if (!found) continue
    let n = kept ? 0 : found.length
    kept = true
    out[i] = { ...m, content: m.content.replace(BOARD, (b) => (--n === 0 ? b : '')) }
  }
  return out
}

spindle.registerInterceptor(async (messages) => {
  const out = scrub(messages)
  const at = Math.max(out.length - 1, 0)
  out.splice(at, 0, { role: 'system', content: RULES })
  return { messages: out, breakdown: [{ messageIndex: at, name: 'Infoboard rules' }] }
}, 150)
