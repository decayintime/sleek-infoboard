const CSS = `:host{display:block!important;aspect-ratio:auto!important;height:auto!important}
details{margin:6px 0;font-size:.86em;line-height:1.45;text-align:left}
summary{list-style:none;cursor:pointer;display:flex;align-items:baseline;gap:10px;padding:10px 2px;border-bottom:1px solid rgba(255,255,255,.13)}
summary::-webkit-details-marker{display:none}
b{font-weight:300;font-size:1.35em}.s{flex:1;min-width:0;opacity:.65}.p{opacity:.6;font-size:1.3em;font-weight:300}
details[open] .p{transform:rotate(45deg)}
.r{display:flex;gap:12px;padding:9px 2px;border-bottom:1px solid rgba(255,255,255,.13)}
.r small{width:52px;flex:none;opacity:.5;overflow-wrap:anywhere}.r div{flex:1;min-width:0}.d{opacity:.55}
summary.h .p{margin-left:auto}
.A{font-size:.86em;margin:6px 0}.A .h{display:flex;align-items:baseline;gap:10px;padding:8px 16px;border:1px solid rgba(255,255,255,.13);border-radius:99px}.A svg{display:block}
.tabs{display:flex}.tabs button{flex:1;background:none;border:0;color:inherit;font:inherit;opacity:.55;cursor:pointer;padding:4px}.tabs button:before{content:'○';display:block}.tabs button.on{opacity:1}.tabs button.on:before{content:'◉'}
.pane{margin-top:6px;padding:10px 14px;border:1px solid rgba(255,255,255,.13);border-radius:12px}
.B summary{border:1px solid rgba(255,255,255,.13);border-radius:99px;padding:8px 16px}
.B .r{position:relative;margin:8px 0 0 34px;padding:9px 12px;border:1px solid rgba(255,255,255,.13);border-radius:4px 14px}
.B .r i{position:absolute;left:-30px;top:calc(50% - 14px);height:20px}.B .r svg{display:block;opacity:.6}
.B .r:before{content:'';position:absolute;left:-30px;top:-9px;bottom:0;width:1px;background:currentColor;opacity:.35}.B .r:last-child:before{bottom:calc(50% + 14px)}`

const WEATHER = [[/snow|sleet|blizzard|hail/, '❄️'], [/thunder|storm/, '⛈️'], [/rain|drizzl|shower/, '🌧️'], [/fog|mist|haz/, '🌫️'], [/wind|breez/, '🌬️'], [/partly|scattered/, '⛅'], [/cloud|overcast/, '☁️'], [/clear|sun|fair/, '☀️']]

function icon(weather, time) {
  const hit = WEATHER.find(([re]) => re.test(weather.toLowerCase()))
  if (!hit) return '🌡️'
  const h = parseInt(time, 10)
  return hit[1] === '☀️' && (h >= 19 || h < 6) ? '🌙' : hit[1]
}

function el(tag, cls, text) {
  const n = document.createElement(tag)
  if (cls) n.className = cls
  if (text) n.textContent = text
  return n
}

function build(raw, style) {
  const f = raw.trim().replace(/^\{|\}$/g, '').split('|').map((s) => s.trim())
  if (f.length < 9) return el('div', 'd', raw)
  const [time, date, weather, place, mine, mood, theirs, stage, ...rest] = f
  const named = mood.match(/^([^:]+):\s*(.*)$/)
  const groups = [
    ['You', [[mine]]],
    [named ? named[1] : 'Them', [[named ? named[2] : mood, 'd'], [theirs]]],
    ['Bond', [[stage, 'd'], [rest.join('|').replace(/^["“]|["”]$/g, '')], [`${date} · ${weather}`, 'd']]],
  ]
  const fill = (box, lines) => lines.forEach(([text, cls]) => box.append(el('div', cls, text)))
  const head = el(style === 'A' ? 'div' : 'summary', 'h')
  head.title = date
  head.append(el('b', '', time), el('span', 's', `${icon(weather, time)} ${weather.split(',')[0]} · ${place}`))
  if (style !== 'A') head.append(el('span', 'p', '+'))
  if (style === 'A') {
    const root = el('div', 'A'), tabs = el('div', 'tabs'), pane = el('div', 'pane')
    const art = el('div')
    art.innerHTML = '<svg viewBox="0 0 300 40" width="100%" fill="none" stroke="currentColor" opacity=".45"><path d="M150 0V12H50V36M150 12V36M150 12H250V36"/></svg>'
    pane.hidden = true
    let open = -1
    groups.forEach(([label, lines], i) => {
      const t = el('button', '', label)
      t.type = 'button'
      t.onclick = () => {
        open = open === i ? -1 : i
        ;[...tabs.children].forEach((c, n) => c.classList.toggle('on', n === open))
        pane.hidden = open < 0
        pane.replaceChildren()
        if (open >= 0) fill(pane, lines)
      }
      tabs.append(t)
    })
    root.append(head, art, tabs, pane)
    return root
  }
  const box = el('details', style)
  box.append(head)
  groups.forEach(([label, lines]) => {
    const r = el('div', 'r'), inner = el('div')
    fill(inner, lines)
    r.append(el('small', '', label), inner)
    if (style === 'B') {
      const t = el('i')
      t.innerHTML = '<svg width="30" height="20" fill="none" stroke="currentColor"><path d="M.5 0L14 14H26"/><circle cx="26" cy="14" r="2.5" fill="currentColor"/></svg>'
      r.append(t)
    }
    box.append(r)
  })
  return box
}

const saved = () => { try { return localStorage.getItem('hairline-style') || 'C' } catch { return 'C' } }

export function setup(ctx) {
  if (!((ctx.host?.capabilities?.['message-tag-display-slot-v1'] ?? 0) >= 1)) {
    console.warn('Hairline Infoboard: update Lumiverse (needs message-tag-display-slot-v1)')
    return () => {}
  }
  const boards = new Map()
  let style = saved()
  const panel = ctx.ui?.mount?.('settings_extensions')
  if (panel) {
    const wrap = el('div'), names = { A: 'A · branching nodes', B: 'B · circuit traces', C: 'C · hairlines' }
    wrap.append(el('div', '', 'Hairline Infoboard style'))
    for (const [k, name] of Object.entries(names)) {
      const b = el('button', '', name)
      b.type = 'button'
      b.style.cssText = 'margin:4px 6px 4px 0;padding:6px 10px;border-radius:8px;cursor:pointer'
      b.dataset.k = k
      b.setAttribute('aria-pressed', String(k === style))
      b.style.opacity = k === style ? '1' : '.5'
      b.onclick = () => {
        style = k
        try { localStorage.setItem('hairline-style', k) } catch {}
        for (const c of wrap.querySelectorAll('button')) {
          c.style.opacity = c.dataset.k === k ? '1' : '.5'
          c.setAttribute('aria-pressed', String(c.dataset.k === k))
        }
        mount()
      }
      wrap.append(b)
    }
    panel.append(wrap)
  }
  const mount = () => {
    for (const a of document.querySelectorAll('[data-spindle-tag-display-key^="ib-"]')) {
      const key = a.getAttribute('data-spindle-tag-display-key')
      const root = a.shadowRoot || a.attachShadow({ mode: 'open' })
      if (root.ibKey === key + style || !boards.has(key)) continue
      root.ibKey = key + style
      root.replaceChildren(el('style', '', CSS), build(boards.get(key), style))
    }
  }
  const watch = new MutationObserver(mount)
  watch.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-spindle-tag-display-key'] })
  const off = ctx.messages.registerTagInterceptor({
    tagName: 'infoboard',
    removeFromMessage: true,
    displaySlot: ({ content }) => {
      let h = 0
      for (const c of content) h = (h * 31 + c.charCodeAt(0)) | 0
      const key = 'ib-' + (h >>> 0)
      boards.set(key, content)
      queueMicrotask(mount)
      return { key, aspectRatio: 8 }
    },
  }, () => {})
  mount()
  return () => { off(); watch.disconnect(); boards.clear(); panel?.replaceChildren() }
}
