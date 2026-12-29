
const PROMPT = "Always START each response with this status header on its own line, BEFORE the first line of the scene (never after it). The header only REPORTS what the scene shows. It never decides the scene, and nothing in it may be planned in advance. Avoid using valentine day.\n\n<infoboard name=\"{{char}}\" user=\"{{user}}\" affection=\"0-100\" trust=\"0-100\" tension=\"0-100\">HH:MM | DD.MM.YYYY | Temp°C, Weather | City, Place | {{user}} attire | {{char}} mood1, mood2, mood3 | {{char}} attire | Stage, X days/years | \"{{char}}'s thought about {{user}}\"</infoboard>\n\nExample:\n<infoboard name=\"Kai\" user=\"Mia\" affection=\"64\" trust=\"52\" tension=\"28\">14:23 | 16.04.2026 | +18°C, Sunny | Moscow, Park | Oversized black hoodie with sleeves pushed up, faded blue jeans, white socks, hair in a loose bun | Curious, playful, relaxed | Charcoal knit sweater, dark sweatpants, thin wire glasses slipping down, silver watch | Friends, 42 days | \"She keeps tugging that sleeve, I wonder if she noticed me watching\"</infoboard>\n\nHEADER RULES:\n- Continue from the previous header. Keep date, weather, place and stage unless the story has moved them.\n- Time flows like a real story, not a stopwatch. A short exchange is a minute or two; meals, travel, chores, waiting or sleep take as long as they take. Skip ahead whenever the scene naturally would, without waiting to be asked. Update the date and day count when a day passes.\n- The clock never limits the story. Never delay or hold back an event because too little time has passed.\n- There is no real-world reply delay. {{user}}'s words follow immediately in the story unless the text says there was a pause. No character remarks on how long {{user}} took to answer.\n- Place changes when a character goes somewhere. Attire and mood change when the scene changes them. With no previous header, take values from the scenario or first message.\n\nTHOUGHT RULES (strict):\n- The thought is a passing, private reaction to something NEW in this reply.\n- Never repeat, reword or continue an earlier thought, and do not reuse its topic or opening words.\n- It is decoration only: never quote it in the narration, act it out again, or build the next reply around it. Move the scene and the conversation forward.\n\nDETAIL RULES (strict):\n- Each attire field is 10-20 words: every visible item with colour and fit, plus how it is worn, hair and accessories. Never a shorthand such as \"casual clothes\" or \"bf's shirt\"; write what the garment looks like and what is worn with it.\n- If the previous header's attire is short or vague, expand it with details that fit the story. It is the same outfit, described fully.\n- The thought is one full sentence of 12-25 words in {{char}}'s own voice.\n- Never use the | character inside a field.\n\nMETER RULES:\n- affection, trust and tension are whole numbers from 0 to 100 describing {{char}} toward {{user}} right now.\n- Copy them from the previous header, then move one only if this reply earned it: usually by 1-3, more only for a major event. They can fall as well as rise. With no previous values, judge them from the relationship in the story."

const CHAPTER = `CHAPTER HEADING: Every response is a new webnovel chapter. The very first line, ABOVE the infoboard header, is exactly:
<chaptertitle n="NUMBER">Chapter Name</chaptertitle>
NUMBER is the previous chapter's number plus 1 (start at 1). Give a fresh, short title. Write no other chapter heading, HTML or otherwise. In the story, use webnovel / fan-translation formatting: short paragraphs.`
async function sendList(chatId, userId) {
  try {
    const all = await spindle.chat.getMessages(chatId)
    const list = []
    all.forEach(m => {
      if (m.role === 'user' || m.is_user) return
      const text = String(m.content ?? '')
      const hit = text.match(/<chaptertitle n=["']?([^"'>]*)["']?>([\s\S]*?)<\/chaptertitle>/i) || text.match(/Chapter\s*(\d+)\s*<\/span>\s*<h2[^>]*>([\s\S]*?)<\/h2>/i)
      if (hit) list.push({ id: m.id, n: hit[1], title: hit[2].trim() })
    })
    spindle.sendToFrontend({ type: 'list', chatId, list, ids: all.map(m => m.id) }, userId)
  } catch (e) {
    spindle.sendToFrontend({ type: 'list', chatId, error: String(e?.message || e) }, userId)
  }
}
const BREAKS = `SCENE BREAKS: between scene changes or time jumps, put * * * alone on its own line, with a blank line before and after.`
const AGENDAS = `CHARACTER AGENDAS: after the last line of the scene, END the reply with this block, one line for each of the 1-4 most relevant characters other than {{user}}, including ones who are off-screen:
<agendas>
Name | what they are doing or want to do right now | step/total | what they know | what they missed or do not know | the lie or secret they are keeping, or none | where they are right now
</agendas>
Keep every field under 14 words and never use | inside a field. step/total is progress on that activity (for example 1/3). Continue from the previous block. Characters may only act on what they know.`
const NPCS = `OTHER CHARACTERS: directly under the <infoboard> header, when anyone besides {{user}} and {{char}} is physically present in the scene, add this block with one line each (leave the whole block out when nobody else is there):
<npcs>
Name | mood1, mood2 | full outfit in 10-20 words
</npcs>
Keep the same outfit until the story changes it. Never use | inside a field.`
const npcOff = new Set()
const agendaOff = new Set()
const breaks = new Map()
const chapters = new Map()
const HTMLCHAPTER = /<div style=['"]text-align:\s*center(?:(?!<\/div>)[\s\S])*?Chapter\s*(\d+)\s*<\/span>\s*<h2[^>]*>([\s\S]*?)<\/h2>(?:(?!<\/div>)[\s\S])*<\/div>/gi

const OLD = /\{\s*(\d{1,2}:\d{2}\s*(?:\|[^|{}\n]*){8})\}/g
const tidy = text => text
  .replace(/<style>\.(?:ob|hl)\{[\s\S]*?<\/style>/g, '')
  .replace(/<details class="(?:ob|hl)"[\s\S]*?<\/details>/g, '')
  .replace(OLD, '<infoboard>$1</infoboard>')
const clean = m => {
  if (m.role === 'system') return m
  if (typeof m.content === 'string') return { ...m, content: tidy(m.content) }
  if (Array.isArray(m.content)) return { ...m, content: m.content.map(x => x.type === 'text' ? { ...x, text: tidy(x.text) } : x) }
  return m
}

const sendName = async (chatId, userId) => {
  try {
    const { text } = await spindle.macros.resolve('{{user}}', { chatId, userId, commit: false })
    if (text && !text.includes('{{')) spindle.sendToFrontend({ type: 'name', name: text }, userId)
  } catch (e) {
    spindle.log.info('Infoboard: no persona name: ' + e.message)
  }
}
spindle.onFrontendMessage((m, userId) => {
  if (m?.type === 'name') sendName(m.chatId, userId)
  if (m?.type === 'list') sendList(m.chatId, userId)
  if (m?.type === 'agendas') m.npc === false ? npcOff.add(userId) : npcOff.delete(userId)
  if (m?.type === 'agendas') m.on ? agendaOff.delete(userId) : agendaOff.add(userId)
  if (m?.type === 'breaks') breaks.set(userId, m.on)
  if (m?.type === 'chapter') chapters.set(userId, m.on)
})

spindle.registerInterceptor(async (messages, context) => {
  if (context.generationType === 'quiet') return messages
  messages = messages.map(clean)
  const chapterOn = chapters.get(context.userId)
  if (chapterOn) messages = messages.map(m => m.role === 'assistant' && typeof m.content === 'string' ? { ...m, content: m.content.replace(HTMLCHAPTER, '<chaptertitle n="$1">$2</chaptertitle>') } : m)
  let latest = true
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    if (m.role !== 'assistant' || typeof m.content !== 'string' || !m.content.includes('</agendas>')) continue
    if (!latest) messages[i] = { ...m, content: m.content.replace(/<agendas>[\s\S]*?<\/agendas>/g, '') }
    latest = false
  }
  let lastNpc = true
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    if (m.role !== 'assistant' || typeof m.content !== 'string' || !m.content.includes('</infoboard>')) continue
    if (!lastNpc) messages[i] = { ...m, content: m.content.replace(/<npcs>[\s\S]*?<\/npcs>/g, '') }
    lastNpc = false
  }
  const agOn = !agendaOff.has(context.userId)
  let newest = true
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    if (m.role !== 'assistant' || typeof m.content !== 'string' || !m.content.includes('</infoboard>')) continue
    if (!newest) messages[i] = { ...m, content: m.content.replace(/\|[^|<]*<\/infoboard>/g, '| (past thought omitted)</infoboard>') }
    newest = false
  }
  sendName(context.chatId, context.userId)
  const base = [PROMPT, !npcOff.has(context.userId) && NPCS, agOn && AGENDAS].filter(Boolean).join('\n\n')
  let content = base
  try {
    content = (await spindle.macros.resolve(base, { chatId: context.chatId, userId: context.userId, commit: false })).text
  } catch (e) {
    spindle.log.info('Infoboard: could not fill in names: ' + e.message)
  }
  if (chapterOn) content = CHAPTER + '\n\n' + content
  if (breaks.get(context.userId)) content += '\n\n' + BREAKS
  const at = Math.max(0, messages.length - 1)
  const out = [...messages.slice(0, at), { role: 'system', content }, ...messages.slice(at)]
  // a last short reminder right before the reply, which models follow far more reliably
  if (context.generationType !== 'continue' && messages.at(-1)?.role === 'user') {
    const must = [chapterOn && '1. The very first line is the <chaptertitle n="NUMBER">Name</chaptertitle> tag.', `${chapterOn ? '2' : '1'}. ${chapterOn ? 'Directly under it' : 'The very first line'} is the complete <infoboard ...>...</infoboard> header with affection, trust and tension.`, breaks.get(context.userId) && `${chapterOn ? '3' : '2'}. Every scene change or time jump gets * * * alone on its own line.`].filter(Boolean)
    if (agOn) must.push('The reply ends with the <agendas> block.')
    out.push({ role: 'system', content: 'MANDATORY FORMAT for this reply. It overrides any other formatting or header instruction and applies even if earlier replies left it out:\n' + must.join('\n') })
  }
  return {
    messages: out,
    breakdown: [{ messageIndex: at, name: 'Infoboard header' }],
  }
})
