const STYLES = { circuit: 'Circuit', branch: 'Branch', glass: 'Glass trace', hairline: 'Hairline', cassette: 'Cassette', tags: 'Dog tags', file: 'Case file', ticket: 'Ticket' }
const CSS = `
.sib-btn{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;background:none;border:0;color:var(--lumiverse-text-muted,#ccc);cursor:pointer}
.sib-btn.float{position:fixed;top:6px;right:96px;z-index:50}
.sib-menu{position:fixed;right:8px;z-index:1000;width:min(350px,calc(100vw - 16px));max-height:70vh;overflow-y:auto;box-sizing:border-box;padding:10px;border-radius:16px;background:rgba(30,14,22,.96);border:1px solid rgba(255,255,255,.14);color:#eee}
.sib-menu[hidden]{display:none}
.sib-pick{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px}
.sib-pick button{font:inherit;color:inherit;background:none;border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:7px;cursor:pointer}
.sib-pick [aria-pressed=true]{border-color:var(--lumiverse-accent,#ff9ec0);color:var(--lumiverse-accent,#ff9ec0)}
.sib{--l:var(--lumiverse-accent,#ff9ec0);--g:rgba(255,255,255,.035);--e:rgba(255,255,255,.12);margin:4px 0 14px;font-size:.88em;line-height:1.45;text-align:left;max-width:420px}
.sib button,.sib select{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.sib .box,.sib .head{background:var(--g);border:1px solid var(--e);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.sib .head{display:flex;width:100%;align-items:center;gap:12px;padding:9px 16px;border-radius:99px;text-align:left}
.sib .time{font-size:1.45em;font-weight:300}.sib .sum{flex:1;min-width:0;opacity:.7}.sib .sum small{display:block;opacity:.75}
.sib .dim{opacity:.6;font-size:.9em}.sib em{display:block}
.sib select{display:block;margin:6px 0 0 auto;opacity:.5;font-size:.85em}.sib option{color:#000}
.sib.circuit .row{position:relative;padding:8px 0 0 42px}
.sib.circuit .box{padding:9px 13px;border-radius:4px 16px 4px 16px}
.sib.circuit svg{position:absolute;left:0;top:0;width:42px;height:34px;fill:none;stroke:var(--l)}
.sib.circuit i{position:absolute;top:0;bottom:0;width:1px;background:var(--l)}
.sib.branch .fork{display:block;width:100%;height:28px;fill:none;stroke:var(--l);opacity:.7}
.sib.branch .tabs{display:grid;grid-template-columns:repeat(3,1fr)}
.sib.branch .tabs button:before{content:'';display:block;width:11px;height:11px;margin:0 auto 4px;border:1px solid var(--l);border-radius:50%}
.sib.branch .tabs [aria-pressed=true]:before{background:var(--l);box-shadow:0 0 8px var(--l)}
.sib.branch .box{margin-top:8px;padding:10px 16px;border-radius:16px}
.sib.glass .box{margin-top:6px;padding:8px 16px 12px;border-radius:18px}
.sib.glass .row{position:relative;margin-left:6px;padding:6px 0 6px 22px;border-left:1px solid var(--l)}
.sib.glass .row:nth-child(2){margin-left:18px}
.sib.glass .row:before{content:'';position:absolute;left:-4px;top:13px;width:7px;height:7px;border-radius:50%;background:var(--l);box-shadow:0 0 8px var(--l)}
.sib.cassette .box{margin-top:6px;padding:12px 16px;border-radius:10px 10px 22px 22px;border-top:6px solid var(--l)}
.sib.cassette .head{border-radius:14px}
.sib .reels{display:flex;align-items:center;justify-content:center;margin-bottom:8px}
.sib .reels i{width:26px;height:26px;border:4px dotted var(--l);border-radius:50%}
.sib .reels span{width:90px;height:1px;background:var(--e)}
.sib.cassette .row,.sib.ticket .row,.sib.file .row{padding:7px 0;border-bottom:1px solid var(--e)}
.sib.tags .row{position:relative;margin:14px 0 0 16px;padding:9px 16px 10px 36px;border:2px solid var(--e);border-radius:28px;background:linear-gradient(135deg,rgba(255,255,255,.12),var(--g))}
.sib.tags .row:before{content:'';position:absolute;left:14px;top:16px;width:9px;height:9px;border:2px solid var(--l);border-radius:50%}
.sib.tags .row:after{content:'';position:absolute;left:18px;top:-16px;height:32px;border-left:2px dotted var(--l)}
.sib.file .head{border-radius:4px 14px 0 0;border-left:4px solid var(--l)}
.sib.file .box{padding:4px 16px 10px;border-left:4px solid var(--l);border-radius:0 0 4px 4px}
.sib.file .row>b{font:600 .95em monospace;color:var(--l)}
.sib.ticket .head{border-radius:16px 16px 0 0;border-bottom:2px dashed var(--l)}
.sib.ticket .box{padding:4px 18px 12px;border-top:0;border-radius:0 0 16px 16px}
.sib.hairline .head{border-width:0 0 1px;border-radius:0;background:none;padding:8px 2px}
.sib.hairline .row{display:flex;gap:12px;padding:9px 2px;border-bottom:1px solid var(--e)}
.sib.hairline .row>b{width:54px;flex:none;font-weight:400;opacity:.55;overflow-wrap:anywhere}
`
const esc = s => String(s || '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';')

function emoji(weather, time) {
  const h = parseInt(time, 10), night = h < 6 || h >= 20
  const hit = [[/thunder|storm/, '⛈️'], [/snow|sleet|blizzard|hail|flurr/, '🌨️'], [/rain|drizzle|shower/, '🌧️'],
    [/fog|mist|haze/, '🌫️'], [/partly|mostly (sunny|clear)/, night ? '☁️' : '⛅'], [/cloud|overcast/, '☁️'],
    [/wind|breez|gale/, '💨'], [/sun|clear|hot/, night ? '🌙' : '☀️']].find(([r]) => r.test(weather.toLowerCase()))
  return hit ? hit[1] : night ? '🌙' : '🌡️'
}

function parse(text) {
  const p = text.trim().replace(/^\{|\}$/g, '').split('|').map(s => s.trim())
  if (p.length < 9) return null
  const [time, date, weather, place, mine, mood, theirs, bond] = p
  return { time, date, weather, place, mine, mood, theirs, bond, thought: p.slice(8).join('|').replace(/^["“]|["”]$/g, '') }
}

function render(d, style, open, tab, name) {
  const rows = [
    ['You', esc(d.mine)],
    [esc(name), `<div class="dim">${esc(d.mood)}</div>${esc(d.theirs)}`],
    ['Bond', `<div class="dim">${esc(d.bond)}</div><em>“${esc(d.thought)}”</em>`]]
  const head = `<button class="head" data-open aria-expanded="${open}"><span class="time">${esc(d.time)}</span>
    <span class="sum">${emoji(d.weather, d.time)} ${esc(d.weather)}<small>${esc(d.place)}, ${esc(d.date)}</small></span><span>${open ? '−' : '+'}</span></button>`
  let body = ''
  if (style === 'circuit') body = rows.map(([n, v], i) => {
    const x = 26 - i * 10
    const rails = [16, 6].slice(i).map(r => `<i style="left:${r}px"></i>`).join('')
    return `<div class="row">${rails}<svg viewBox="0 0 42 34"><path d="M${x} 0V16L${x + 10} 26H40"/><circle cx="39" cy="26" r="2.5"/></svg><div class="box"><div class="dim">${n}</div>${v}</div></div>`
  }).join('')
  else if (style === 'branch') body = `<svg class="fork" viewBox="0 0 300 28" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M150 0V14M50 28V14H250V28M150 14V28"/></svg>
    <div class="tabs">${rows.map(([n], i) => `<button data-tab="${i}" aria-pressed="${i === tab}">${n}</button>`).join('')}</div><div class="box">${rows[tab][1]}</div>`
  else {
    const list = rows.map(([n, v]) => `<div class="row"><b>${n}</b><div>${v}</div></div>`).join('')
    body = style === 'hairline' ? list : style === 'cassette' ? `<div class="box"><div class="reels"><i></i><span></span><i></i></div>${list}</div>`
      : ['glass', 'ticket', 'file'].includes(style) ? `<div class="box">${list}</div>` : list
  }
  return `<div class="sib ${style}">${head}${open ? body : ''}</div>`
}

export function setup(ctx) {
  const boards = new Map()
  let style = 'circuit'
  try { const s = localStorage.getItem('sib-style'); if (STYLES[s]) style = s } catch {}
  const removeStyle = ctx.dom.addStyle(CSS)

  const draw = b => { if (b.el) b.el.innerHTML = render(b.data, style, b.open, b.tab, b.name) }
  function mount(id, b) {
    const bubble = ctx.dom.findMessageElement(id)
    if (!bubble) return
    // first real story paragraph, so the board sits under the chapter title
    const ps = [...bubble.querySelectorAll('p')].filter(p => !p.closest('.sib,details,[class*="easoning"],[class*="hinking"]'))
    const story = ps.find(p => p.textContent.trim().length > 80) || ps[0]
    if (b.el && bubble.contains(b.el) && (!story || b.el.nextElementSibling === story)) return
    if (b.el) ctx.dom.uninject(b.el)
    b.el = ctx.dom.inject(story || bubble, '<div></div>', story ? 'beforebegin' : 'beforeend')
    b.el.addEventListener('click', e => {
      const t = e.target.closest('button')
      if (!t) return
      e.stopPropagation()
      if (t.dataset.tab) b.tab = +t.dataset.tab
      else b.open = !b.open
      draw(b)
    })
    draw(b)
  }

  function setStyle(v) {
    style = v
    try { localStorage.setItem('sib-style', v) } catch {}
    boards.forEach(draw)
    paint()
  }
  const btn = document.createElement('button')
  btn.type = 'button'; btn.className = 'sib-btn'; btn.title = 'Infoboard look'
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4v6l5 5v5M19 4v6l-5 5M12 4v7"/><circle cx="10" cy="20" r="1.6"/><circle cx="12" cy="12" r="1.6"/></svg>'
  const menu = document.createElement('div')
  menu.className = 'sib-menu'; menu.hidden = true
  const sample = parse('14:23 | 16.04.2026 | +18°C, Sunny | Moscow, Park | Black hoodie, jeans | Curious, playful, relaxed | Grey sweater, glasses | Friends, 42 days | "I wonder if she noticed me"')
  let previewTab = 1
  function paint() {
    const last = [...boards.values()].pop()
    menu.innerHTML = `<div class="sib-pick">${Object.entries(STYLES).map(([k, v]) => `<button data-style="${k}" aria-pressed="${k === style}">${v}</button>`).join('')}</div>${render(last?.data || sample, style, true, previewTab, last?.name || 'Kai')}`
  }
  btn.addEventListener('click', e => {
    e.stopPropagation()
    menu.hidden = !menu.hidden
    menu.style.top = btn.getBoundingClientRect().bottom + 8 + 'px'
    paint()
  })
  menu.addEventListener('click', e => {
    e.stopPropagation()
    const t = e.target.closest('button')
    if (t?.dataset.style) setStyle(t.dataset.style)
    else if (t?.dataset.tab) { previewTab = +t.dataset.tab; paint() }
  })
  const close = () => { menu.hidden = true }
  document.addEventListener('click', close)
  document.body.append(menu)

  // the chat's top bar: visible icon buttons in the top right, outside any message
  function topBarButton() {
    return [...document.querySelectorAll('button')].filter(el => {
      if (el === btn || menu.contains(el) || !el.querySelector('svg') || ctx.dom.getMessageId(el)) return false
      const r = el.getBoundingClientRect()
      if (!r.width || r.width > 60 || r.top < 0 || r.bottom > 80 || r.left < innerWidth / 2) return false
      return el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))
    }).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)[0]
  }
  function placeButton() {
    if (!ctx.dom.listMessageElements().length) { btn.remove(); menu.hidden = true; return }
    if (btn.isConnected && !btn.classList.contains('float')) return
    const next = topBarButton()
    btn.classList.toggle('float', !next)
    if (next) next.before(btn)
    else if (!btn.isConnected) document.body.append(btn)
  }
  placeButton()

  const off = ctx.messages.registerTagInterceptor({ tagName: 'infoboard', removeFromMessage: true }, p => {
    const data = parse(p.content)
    if (!data || p.isUser || !p.messageId) return
    const b = boards.get(p.messageId) || { open: false, tab: 1 }
    b.data = data
    b.name = p.attrs.name || 'Them'
    boards.set(p.messageId, b)
    mount(p.messageId, b)
    draw(b)
  })
  let queued = false
  const watch = new MutationObserver(() => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => { queued = false; placeButton(); boards.forEach((b, id) => mount(id, b)) })
  })
  watch.observe(document.body, { childList: true, subtree: true })

  return () => { off(); watch.disconnect(); removeStyle(); btn.remove(); menu.remove(); document.removeEventListener('click', close); ctx.dom.cleanup() }
}
