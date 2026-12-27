const STYLES = { circuit: 'Circuit', branch: 'Branch', glass: 'Glass trace', hairline: 'Hairline', signal: 'Signal path', cassette: 'Mixtape', orbit: 'Orbit', lock: 'Lock screen', polaroid: 'Polaroids' }
const CSS = `
.sib-btn{position:fixed;z-index:40;width:34px;height:34px;background:none;border:0;font-size:20px;color:var(--lumiverse-accent,#ff9ec0);cursor:pointer}.sib-btn[hidden],.sib-menu[hidden]{display:none}
.sib-menu{position:fixed;top:52px;right:8px;z-index:1000;width:min(350px,calc(100vw - 16px));max-height:72vh;overflow-y:auto;border-radius:16px;background:rgba(30,14,22,.97);border:1px solid rgba(255,255,255,.14);color:#eee}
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
.sib b{font-weight:600}.sib .chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px}.sib .chips span{border:1px solid var(--e);border-radius:99px;padding:1px 10px;font-size:.88em}
.sib .sg-head{display:flex;gap:12px;align-items:center;text-align:left;padding:8px 0}.sib .sg-head i{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;border:1px solid var(--l);box-shadow:0 0 14px var(--l);font-size:1.8em;font-style:normal}.sib .sg-head b{font-size:1.6em}
.sib.signal .node{width:86%}.sib.signal .n1{margin-left:auto;text-align:right}.sib.signal .n1 .chips{justify-content:flex-end}.sib.signal .card,.sib.orbit .card{background:var(--g);border:1px solid var(--e);border-radius:16px;padding:10px 14px}
.sib.signal .wire{height:22px;margin:0 7%;border:2px solid var(--l);border-top:0;border-radius:0 0 18px 18px;transform:skewX(32deg)}.sib.signal .w2{transform:skewX(-32deg)}
.sib .tape{display:block;width:100%;padding:10px 14px 8px;text-align:center;border-radius:12px;background:linear-gradient(160deg,rgba(255,255,255,.16),var(--g));border:2px solid var(--e)}
.sib .tape .label{display:block;background:#f3e6e9;color:#4a1426;border-radius:4px;padding:4px;font:italic 1.05em cursive;border-bottom:6px solid var(--l)}
.sib .win{display:flex;justify-content:space-between;align-items:center;margin:8px 8%;padding:6px 10px;border-radius:99px;background:rgba(0,0,0,.45)}.sib .win i{width:24px;height:24px;border:5px dashed #ddd;border-radius:50%}
.sib .tape[aria-expanded=true] i{animation:sib-spin 4s linear infinite}@keyframes sib-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.sib .tape i{animation:none!important}}
.sib .tracks>div{display:flex;gap:12px;padding:8px 6px;border-bottom:1px dashed var(--e)}.sib .tracks small{color:var(--l);font:1em monospace}
.sib .dial{position:relative;width:130px;height:130px;margin:0 auto}.sib .dial.big{width:260px;height:260px}.sib .dial svg{width:100%;height:100%;fill:none;stroke:var(--e)}.sib .dial .sun{fill:var(--l);stroke:none;filter:drop-shadow(0 0 4px var(--l))}
.sib .core{position:absolute;inset:27%;border-radius:50%;background:var(--g);border:1px solid var(--l)}.sib .core b,.sib .core small{display:block;font-size:1.25em}
.sib .sat{position:absolute;padding:4px 10px;border-radius:99px;background:#2a101b;color:#eee;border:1px solid var(--l);white-space:nowrap}.sib .sat[aria-pressed=true]{background:var(--l);color:#2a101b}.sib .s0{left:0;top:18%}.sib .s1{right:0;top:18%}.sib .s2{left:50%;bottom:4%;transform:translateX(-50%)}
.sib .cap{text-align:center;opacity:.7;margin:4px 0 8px}
.sib .clock{display:flex;flex-direction:column;align-items:center;width:100%;padding:4px}.sib .clock b{font-size:3.8em;font-weight:200;line-height:1.1}
.sib .note{display:flex;gap:10px;margin-top:7px;padding:10px 12px;border-radius:20px;background:rgba(255,255,255,.11);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}.sib .note i{font-style:normal}.sib .note b{display:block}
.sib .pola{display:block;position:relative;width:78%;margin:10px auto;padding:9px 9px 12px;box-sizing:border-box;background:#f6eef0;color:#2c1119;text-align:center;box-shadow:0 8px 18px rgba(0,0,0,.45);transform:rotate(-2deg)}
.sib .pola:before{content:'';position:absolute;top:-8px;left:36%;width:28%;height:17px;background:var(--l);opacity:.65}.sib button.pola{background:#f6eef0;color:#2c1119}.sib .p0,.sib .p2{transform:rotate(3deg)}.sib .p1{transform:rotate(-3deg)}
.sib .photo{display:grid;place-items:center;height:74px;margin-bottom:8px;background:linear-gradient(150deg,#4b1a2c,#14080d);font-size:2.2em}.sib .pola .chips span{border-color:#b98a97}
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

function special(d, style, open, tab, name) {
  const wx = emoji(d.weather, d.time), t = esc(d.time), place = esc(d.place), n = esc(name)
  const btn = (cls, html) => `<button class="${cls}" data-open aria-expanded="${open}">${html}</button>`
  const chips = v => `<div class="chips">${String(v || '').split(',').map(x => `<span>${esc(x.trim())}</span>`).join('')}</div>`
  const who = [['You', esc(d.mine)], [n, chips(d.mood) + esc(d.theirs)], ['Bond', chips(d.bond) + `<em>“${esc(d.thought)}”</em>`]]
  if (style === 'signal') return btn('sg-head', `<i>${wx}</i><span><b>${t}</b> <small>${esc(d.date)}</small><br>${esc(d.weather)}<br><small>📍 ${place}</small></span>`)
    + (open ? who.map(([w, v], i) => `${i ? `<div class="wire w${i}"></div>` : ''}<div class="node n${i}"><b>${w}</b><div class="card">${v}</div></div>`).join('') : '')
  if (style === 'cassette') return btn('tape', `<span class="label">${t} · ${place}</span><span class="win"><i></i><span>${wx} ${esc(d.weather)}</span><i></i></span><small>${esc(d.date)}</small>`)
    + (open ? `<div class="tracks">${who.map(([w, v], i) => `<div><small>${['A1', 'A2', 'B1'][i]}</small><div><b>${w}</b><br>${v}</div></div>`).join('')}</div>` : '')
  if (style === 'orbit') {
    const a = (parseInt(d.time, 10) + parseInt(d.time.split(':')[1], 10) / 60) / 24 * 2 * Math.PI
    return `<div class="dial${open ? ' big' : ''}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38"/><circle class="sun" cx="${50 + 38 * Math.sin(a)}" cy="${50 - 38 * Math.cos(a)}" r="3.5"/></svg>${btn('core', `<b>${t}</b><small>${wx}</small>`)}
      ${open ? who.map(([w], i) => `<button class="sat s${i}" data-tab="${i}" aria-pressed="${i === tab}">${w}</button>`).join('') : ''}</div>
      <div class="cap">${esc(d.weather)} · ${place} · ${esc(d.date)}</div>${open ? `<div class="card">${who[tab][1]}</div>` : ''}`
  }
  if (style === 'lock') return btn('clock', `<small>${esc(d.date)}</small><b>${t}</b><span>${wx} ${esc(d.weather)}</span><small>${place}</small>`)
    + (open ? who.map(([w, v], i) => `<div class="note"><i>${['👕', '🖤', '💬'][i]}</i><div><b>${w}</b>${v}</div></div>`).join('') : '')
  return btn('pola', `<span class="photo">${wx}</span><span>${t} · ${place}<br><small>${esc(d.weather)}, ${esc(d.date)}</small></span>`)
    + (open ? who.map(([w, v], i) => `<div class="pola p${i}"><span class="photo">${['👕', '🖤', '💌'][i]}</span><div><b>${w}</b><br>${v}</div></div>`).join('') : '')
}

function render(d, style, open, tab, name) {
  if (['signal', 'cassette', 'orbit', 'lock', 'polaroid'].includes(style)) return `<div class="sib ${style}">${special(d, style, open, tab, name)}</div>`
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
    body = style === 'glass' ? `<div class="box">${list}</div>` : list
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
  const sample = parse('14:23 | 16.04.2026 | +18°C, Sunny | Moscow, Park | Black hoodie, jeans | Curious, playful, relaxed | Grey sweater, glasses | Friends, 42 days | "I wonder if she noticed me"')
  let tab = null, previewTab = 1
  function panel() {
    const last = [...boards.values()].pop()
    return `<div style="padding:14px"><div class="sib-pick">${Object.entries(STYLES).map(([k, v]) => `<button data-style="${k}" aria-pressed="${k === style}">${v}</button>`).join('')}</div>${render(last?.data || sample, style, true, previewTab, last?.name || 'Kai')}</div>`
  }
  function pick(e) {
    e.stopPropagation()
    const t = e.target.closest('button')
    if (t?.dataset.style) setStyle(t.dataset.style)
    else if (t?.dataset.tab) { previewTab = +t.dataset.tab; paint() }
  }
  const btn = document.createElement('button'), menu = document.createElement('div')
  btn.type = 'button'; btn.className = 'sib-btn'; btn.title = 'Infoboard look'; btn.textContent = '✦'
  menu.className = 'sib-menu'; menu.hidden = true
  menu.addEventListener('click', pick)
  btn.addEventListener('click', e => { e.stopPropagation(); menu.hidden = !menu.hidden; paint() })
  const close = () => { menu.hidden = true }
  document.addEventListener('click', close)
  document.body.append(btn, menu)
  function paint() {
    if (tab) tab.root.innerHTML = panel()
    if (!menu.hidden) menu.innerHTML = panel()
  }
  // sit just left of the chat's top-right icons, without touching the host's own DOM
  let anchored = false
  function place() {
    const icons = [...document.querySelectorAll('button,[role="button"]')].filter(el => {
      if (el === btn || menu.contains(el) || el.textContent.trim() || ctx.dom.getMessageId(el)) return false
      const r = el.getBoundingClientRect()
      if (!r.width || r.width > 64 || r.top < 0 || r.bottom > 90 || r.left < innerWidth / 2) return false
      return el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))
    }).map(el => el.getBoundingClientRect()).sort((a, b) => a.left - b.left)
    const chat = ctx.dom.listMessageElements().length > 0
    const found = icons.length > 1
    anchored ||= found
    btn.hidden = !chat || (anchored && !found)
    if (btn.hidden) menu.hidden = true
    btn.style.left = (found ? icons[0].left - 40 : innerWidth - 170) + 'px'
    btn.style.top = (found ? icons[0].top + icons[0].height / 2 - 17 : 6) + 'px'
  }
  const timer = setInterval(place, 800)
  place()
  try {
    tab = ctx.ui.registerDrawerTab({ id: 'looks', title: 'Infoboard', shortName: 'Board' })
    tab.root.addEventListener('click', pick)
    tab.onActivate?.(paint)
    paint()
  } catch (e) { console.warn('Infoboard tab failed', e) }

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
    requestAnimationFrame(() => { queued = false; boards.forEach((b, id) => mount(id, b)) })
  })
  watch.observe(document.body, { childList: true, subtree: true })

  return () => { off(); watch.disconnect(); removeStyle(); tab?.destroy(); clearInterval(timer); btn.remove(); menu.remove(); document.removeEventListener('click', close); ctx.dom.cleanup() }
}
