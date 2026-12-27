const STYLES = { circuit: 'Circuit', branch: 'Branch', glass: 'Glass trace', hairline: 'Hairline', signal: 'Signal path', cassette: 'Mixtape', orbit: 'Orbit', lock: 'Lock screen', island: 'Island' }
const CSS = `
.sib-btn{position:fixed;z-index:40;width:34px;height:34px;background:none;border:0;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}.sib-btn[hidden],.sib-menu[hidden]{display:none}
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
.sib b{font-weight:600}.sib .chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px}.sib .chips span{border:1px solid var(--e);background:var(--g);border-radius:99px;padding:1px 10px;font-size:.88em}
.sib.signal{padding:16px 14px;border-radius:26px;border:1px solid var(--e);background:linear-gradient(160deg,rgba(255,150,190,.13),rgba(90,50,140,.2));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 var(--e)}
.sib .sg-head{display:flex;width:100%;gap:12px;align-items:center;text-align:left;padding:0 0 14px}.sib .sg-head>span{flex:1}.sib .sg-head i{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--g);border:1px solid var(--e);font:normal 1.8em/1 sans-serif}.sib .sg-head b{font-size:1.55em}.sib .sg-head em{color:var(--l);font-style:normal;font-weight:600}.sib .sg-head u{text-decoration:none;font-size:1.3em;opacity:.7}
.sib.signal .node{position:relative;padding:0 8px 0 30px;margin:0 8px}.sib.signal .node:before{content:'';position:absolute;left:0;top:0;bottom:0;border-left:1.5px solid var(--l);opacity:.55}.sib.signal .node:after{content:'';position:absolute;left:-3px;top:10px;width:8px;height:8px;border-radius:50%;background:var(--l);box-shadow:0 0 10px 3px var(--l)}
.sib.signal .n1{padding:0 30px 0 8px;text-align:right}.sib.signal .n1:before{left:auto;right:0}.sib.signal .n1:after{left:auto;right:-3px}.sib.signal .n1 .chips{justify-content:flex-end}
.sib .who{display:flex;gap:9px;align-items:center;margin-bottom:7px}.sib.signal .n1 .who{flex-direction:row-reverse}.sib .who i,.sib .line>i{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;border:1px solid var(--l);color:var(--l);font-style:normal}
.sib.signal .card,.sib.orbit .card{background:var(--g);border:1px solid var(--e);border-radius:18px;padding:10px 14px}
.sib .wire{position:relative;height:40px;margin:0 8px;opacity:.55}.sib .wire:before,.sib .wire:after{content:'';position:absolute;width:50%;height:20px;border:0 solid var(--l)}
.sib .w1:before{left:0;top:0;border-width:0 0 1.5px 1.5px;border-radius:0 0 0 20px}.sib .w1:after{right:0;bottom:0;border-width:1.5px 1.5px 0 0;border-radius:0 20px 0 0}
.sib .w2:before{right:0;top:0;border-width:0 1.5px 1.5px 0;border-radius:0 0 20px 0}.sib .w2:after{left:0;bottom:0;border-width:1.5px 0 0 1.5px;border-radius:20px 0 0 0}
.sib .tape{display:block;width:100%;padding:0}.sib .tape svg{display:block;width:100%}.sib .tape .shell{fill:#1c0d13;stroke:#6d4654;stroke-width:2}.sib .tape .label{fill:#efe3e6}.sib .tape .stripe{fill:var(--l)}.sib .tape text{fill:#3a1220;font:10px sans-serif}.sib .tape text.big{font:700 22px sans-serif}
.sib .tape .win,.sib .tape .gap{fill:#12070b}.sib .tape .gap{fill:#3d242d}.sib .tape .wound{fill:#4a2a22}.sib .tape .hub{fill:#eee;stroke:#1c0d13;stroke-width:2.5}.sib .tape .foot{fill:#2b151e;stroke:#6d4654}.sib .tape .screw{fill:#8d6a76}
.sib .tape[aria-expanded=true] .hub{animation:sib-spin 3s linear infinite}@keyframes sib-spin{to{transform:rotate(360deg)}}
.sib .tracks>div{display:flex;gap:12px;padding:8px 6px;border-bottom:1px dashed var(--e)}.sib .tracks small{color:var(--l);font:1em monospace}
.sib .dial{position:relative;width:130px;height:130px;margin:0 auto}.sib .dial.big{width:260px;height:260px}.sib .track{position:absolute;inset:12%;border:1px solid var(--e);border-radius:50%}
.sib .core{position:absolute;inset:29%;border-radius:50%;background:var(--g);border:1px solid var(--l);box-shadow:0 0 18px var(--l)}.sib .core b,.sib .core small{display:block;font-size:1.25em}
.sib .ring{position:absolute;inset:0;pointer-events:none;animation:sib-spin 36s linear infinite}.sib .sat{position:absolute;pointer-events:auto;translate:-50% -50%;width:58px;height:58px;border-radius:50%;font-size:.85em;background:#2a101b;color:#eee;border:1px solid var(--l);box-shadow:0 0 10px var(--l);animation:sib-spin 36s linear infinite reverse}.sib .sat[aria-pressed=true]{background:var(--l);color:#2a101b}
.sib .s0{left:50%;top:12%}.sib .s1{left:83%;top:69%}.sib .s2{left:17%;top:69%}.sib .cap{text-align:center;opacity:.7;margin:4px 0 8px}
.sib .clock{display:flex;flex-direction:column;align-items:center;width:100%;padding:4px}.sib .clock b{font-size:3.8em;font-weight:200;line-height:1.1}
.sib .note{display:flex;gap:10px;margin-top:7px;padding:10px 12px;border-radius:20px;background:rgba(255,255,255,.11);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);animation:sib-drop .25s ease-out}.sib .note i{font-style:normal}.sib .note b{display:block}@keyframes sib-drop{from{opacity:0;transform:translateY(-10px)}}
.sib .isle{display:flex;gap:10px;align-items:center;margin:0 auto;padding:7px 18px;border-radius:99px;background:#09050a;color:#f3e9ee;border:1px solid var(--e)}
.sib .sheet{margin-top:6px;padding:10px 14px;border-radius:24px;background:rgba(9,5,10,.72);color:#f3e9ee;animation:sib-drop .25s ease-out}.sib .sheet>small{display:block;text-align:center;opacity:.6}.sib .line{display:flex;gap:10px;padding:9px 0;border-top:1px solid var(--e);margin-top:6px}.sib .line b{display:block}
@media(prefers-reduced-motion:reduce){.sib *{animation:none!important}}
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
  const ini = ['Y', n[0], '♥']
  if (style === 'signal') return btn('sg-head', `<i>${wx}</i><span><b>${t}</b> <small>${esc(d.date)}</small><em>${esc(d.weather)}</em><small>📍 ${place}</small></span><u>${open ? '×' : '⌄'}</u>`)
    + (open ? who.map(([w, v], i) => `${i ? `<div class="wire w${i}"></div>` : ''}<div class="node n${i}"><div class="who"><i>${ini[i]}</i><b>${w}</b></div><div class="card">${v}</div></div>`).join('') : '')
  if (style === 'cassette') {
    const cut = (v, m) => esc(v.length > m ? v.slice(0, m - 1) + '…' : v)
    const reel = (x, r) => `<circle class="wound" cx="${x}" cy="102" r="${r}"/><g class="hub" style="transform-origin:${x}px 102px"><circle cx="${x}" cy="102" r="11"/><path d="M${x - 11} 102h22M${x} 91v22M${x - 8} 94l16 16M${x + 8} 94l-16 16"/></g>`
    return btn('tape', `<svg viewBox="0 0 300 184"><rect class="shell" x="2" y="2" width="296" height="180" rx="14"/><rect class="label" x="18" y="16" width="264" height="126" rx="8"/><path class="stripe" d="M18 64h264v10H18zM18 130h264v5H18z"/>
      <text class="big" x="30" y="42">${t}</text><text x="270" y="35" text-anchor="end">${cut(d.weather, 24)} ${wx}</text><text x="30" y="57">${cut(d.place, 40)}</text><text x="270" y="49" text-anchor="end">${esc(d.date)}</text>
      <rect class="win" x="58" y="80" width="184" height="44" rx="22"/>${reel(86, 20)}${reel(214, 14)}<rect class="gap" x="124" y="90" width="52" height="24" rx="3"/><path class="foot" d="M70 182l12-32h136l12 32"/>
      ${[[12, 12], [288, 12], [12, 172], [288, 172]].map(([x, y]) => `<circle class="screw" cx="${x}" cy="${y}" r="3.5"/>`).join('')}</svg>`)
      + (open ? `<div class="tracks">${who.map(([w, v], i) => `<div><small>${['A1', 'A2', 'B1'][i]}</small><div><b>${w}</b><br>${v}</div></div>`).join('')}</div>` : '')
  }
  if (style === 'orbit') {
    const delay = `animation-delay:-${(Date.now() / 1000 % 36).toFixed(2)}s`
    return `<div class="dial${open ? ' big' : ''}"><div class="track"></div>${btn('core', `<b>${t}</b><small>${wx}</small>`)}
      ${open ? `<div class="ring" style="${delay}">${who.map(([w], i) => `<button class="sat s${i}" style="${delay}" data-tab="${i}" aria-pressed="${i === tab}">${w.split(' ')[0]}</button>`).join('')}</div>` : ''}</div>
      <div class="cap">${esc(d.weather)} · ${place} · ${esc(d.date)}</div>${open ? `<div class="card">${who[tab][1]}</div>` : ''}`
  }
  if (style === 'lock') return btn('clock', `<small>${esc(d.date)}</small><b>${t}</b><span>${wx} ${esc(d.weather)}</span><small>${place}</small>`)
    + (open ? who.map(([w, v], i) => `<div class="note"><i>${['👕', '🖤', '💬'][i]}</i><div><b>${w}</b>${v}</div></div>`).join('') : '')
  return btn('isle', `<span>${wx}</span><b>${t}</b><span>${esc(d.weather.split(',')[0])}</span>`)
    + (open ? `<div class="sheet"><small>${esc(d.weather)} · ${place} · ${esc(d.date)}</small>${who.map(([w, v], i) => `<div class="line"><i>${ini[i]}</i><div><b>${w}</b>${v}</div></div>`).join('')}</div>` : '')
}

function render(d, style, open, tab, name) {
  if (['signal', 'cassette', 'orbit', 'lock', 'island'].includes(style)) return `<div class="sib ${style}">${special(d, style, open, tab, name)}</div>`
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
  let tab = null, previewTab = 1, previewOpen = true
  function panel() {
    const last = [...boards.values()].pop()
    return `<div style="padding:14px"><div class="sib-pick">${Object.entries(STYLES).map(([k, v]) => `<button data-style="${k}" aria-pressed="${k === style}">${v}</button>`).join('')}</div>${render(last?.data || sample, style, previewOpen, previewTab, last?.name || 'Kai')}</div>`
  }
  function pick(e) {
    e.stopPropagation()
    const t = e.target.closest('button')
    if (t?.dataset.style) { previewOpen = t.dataset.style !== 'lock'; setStyle(t.dataset.style) }
    else if (t && 'open' in t.dataset) { previewOpen = !previewOpen; paint() }
    else if (t?.dataset.tab) { previewTab = +t.dataset.tab; paint() }
  }
  document.querySelectorAll('.sib-btn,.sib-menu').forEach(el => el.remove())
  const btn = document.createElement('button'), menu = document.createElement('div')
  btn.type = 'button'; btn.className = 'sib-btn'; btn.title = 'Infoboard look'; btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M7 13h10M7 17h6"/></svg>'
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
  // sit just left of the top-right icons, and only while a chat is actually on screen
  function place() {
    const inChat = [0.3, 0.5, 0.7].some(f => {
      const el = document.elementsFromPoint(innerWidth / 2, innerHeight * f).find(e => e !== btn && !menu.contains(e))
      return el && ctx.dom.getMessageId(el)
    })
    const icons = !inChat ? [] : [...document.querySelectorAll('button,[role="button"]')].filter(el => {
      if (el === btn || menu.contains(el) || el.textContent.trim() || !el.querySelector('svg') || ctx.dom.getMessageId(el)) return false
      const r = el.getBoundingClientRect()
      if (!r.width || r.width > 64 || r.top < 0 || r.bottom > 90 || r.left < innerWidth / 2) return false
      return el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))
    }).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)
    btn.hidden = icons.length < 2
    if (btn.hidden) { menu.hidden = true; return }
    const [a, b] = icons.map(el => el.getBoundingClientRect())
    const svg = icons[0].querySelector('svg'), look = getComputedStyle(svg)
    let fade = 1
    for (let el = svg; el && el !== document.body; el = el.parentElement) fade *= +getComputedStyle(el).opacity
    Object.assign(btn.style, { color: look.color, opacity: fade, left: a.left + a.width / 2 - (b.left - a.left) - 17 + 'px', top: a.top + a.height / 2 - 17 + 'px' })
    Object.assign(btn.firstChild.style, { width: svg.getBoundingClientRect().width + 'px', height: svg.getBoundingClientRect().height + 'px' })
  }
  btn.hidden = true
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
