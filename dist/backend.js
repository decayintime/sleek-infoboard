spindle.frontendCapabilities.declare('message_tag_interceptor')

const PROMPT = "Always START each response with this status header on its own line, BEFORE the first line of the scene (never after it). The header only REPORTS what the scene shows. It never decides the scene, and nothing in it may be planned in advance. Avoid using valentine day.\n\n<infoboard name=\"{{char}}\" user=\"{{user}}\">HH:MM | DD.MM.YYYY | Temp°C, Weather | City, Place | {{user}} attire | {{char}} mood1, mood2, mood3 | {{char}} attire | Stage, X days/years | \"{{char}}'s thought about {{user}}\"</infoboard>\n\nExample:\n<infoboard name=\"Kai\" user=\"Mia\">14:23 | 16.04.2026 | +18°C, Sunny | Moscow, Park | Oversized black hoodie with sleeves pushed up, faded blue jeans, white socks, hair in a loose bun | Curious, playful, relaxed | Charcoal knit sweater, dark sweatpants, thin wire glasses slipping down, silver watch | Friends, 42 days | \"She keeps tugging that sleeve, I wonder if she noticed me watching\"</infoboard>\n\nHEADER RULES (strict):\n- Start from the previous header in the chat. Copy its date, weather, City/Place and Stage verbatim.\n- Time = previous time + only the minutes that passed in THIS reply (usually 1-5; 0 is fine).\n- Place changes only if a character visibly travelled there during this reply. Date/weather/'X days' change only if {{user}} explicitly skipped time or a day boundary was played.\n- Never write the scene to match a new time or place; the scene comes first, the header records it.\n- Attire and mood change only when the scene changed them. With no previous header, take values from the scenario/first message.\n\nDETAIL RULES (strict):\n- Each attire field is 10-20 words: every visible item with colour and fit, plus how it is worn, hair and accessories. Never a shorthand such as \"casual clothes\" or \"bf's shirt\"; write what the garment looks like and what is worn with it.\n- If the previous header's attire is short or vague, expand it with details that fit the story. It is the same outfit, described fully.\n- The thought is one full sentence of 12-25 words in {{char}}'s own voice.\n- Never use the | character inside a field."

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
spindle.onFrontendMessage((m, userId) => { if (m?.type === 'name') sendName(m.chatId, userId) })

spindle.registerInterceptor(async (messages, context) => {
  if (context.generationType === 'quiet') return messages
  messages = messages.map(clean)
  sendName(context.chatId, context.userId)
  let content = PROMPT
  try {
    content = (await spindle.macros.resolve(PROMPT, { chatId: context.chatId, userId: context.userId, commit: false })).text
  } catch (e) {
    spindle.log.info('Infoboard: could not fill in names: ' + e.message)
  }
  const at = Math.max(0, messages.length - 1)
  return {
    messages: [...messages.slice(0, at), { role: 'system', content }, ...messages.slice(at)],
    breakdown: [{ messageIndex: at, name: 'Infoboard header' }],
  }
})
