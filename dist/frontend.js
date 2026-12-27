const STYLES = { circuit: 'Circuit', branch: 'Branch', glass: 'Glass trace', hairline: 'Hairline', signal: 'Signal path', horizon: 'Horizon', orbit: 'Orbit', lock: 'Lock screen', island: 'Island', heart: 'Heart meter', dash: 'Dashboard' }
const CSS = `
.sib-btn{position:fixed;z-index:40;width:34px;height:34px;background:none;border:0;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}.sib-btn[hidden],.sib-menu[hidden]{display:none}
.sib-menu{position:fixed;top:52px;right:8px;z-index:1000;width:min(330px,calc(100vw - 16px));max-height:68vh;overflow-y:auto;border-radius:20px;background:rgba(30,14,22,.62);-webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);border:1px solid rgba(255,255,255,.18);color:#eee}
.sib-colours{display:flex;gap:7px;align-items:center;margin-bottom:9px}.sib-colours button{width:22px;height:22px;padding:0;border-radius:50%;border:2px solid transparent;color:#2a101b;font-size:11px;cursor:pointer}.sib-colours [aria-pressed=true]{border-color:#fff}.sib-colours input{width:30px;height:24px;padding:0;border:0;background:none}
.sib-pick{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}
.sib-pick button{font:inherit;font-size:.76em;line-height:1.3;color:inherit;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.13);border-radius:99px;padding:3px 10px;cursor:pointer}
.sib-pick [aria-pressed=true]{border-color:var(--lumiverse-accent,#ff9ec0);color:var(--lumiverse-accent,#ff9ec0)}
.sib{--l:var(--sib-accent,var(--lumiverse-accent,#ff9ec0));--g:rgba(255,255,255,.035);--e:rgba(255,255,255,.12);margin:4px 0 14px;font-size:.88em;line-height:1.45;text-align:left;max-width:420px}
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
.sib .who{display:flex;gap:9px;align-items:center;margin-bottom:7px}.sib.signal .n1 .who{flex-direction:row-reverse}.sib .who i,.sib .line>i,.sib .note>i{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;border:1px solid var(--l);color:var(--l);font-style:normal}
.sib.signal .card,.sib.orbit .card{background:var(--g);border:1px solid var(--e);border-radius:18px;padding:10px 14px}
.sib .wire{position:relative;height:40px;margin:0 8px;opacity:.55}.sib .wire:before,.sib .wire:after{content:'';position:absolute;box-sizing:border-box;width:calc(50% + .5px);height:calc(50% + .75px);border:0 solid var(--l)}
.sib .w1:before{left:0;top:0;border-width:0 0 1.5px 1.5px;border-radius:0 0 0 20px}.sib .w1:after{right:0;bottom:0;border-width:1.5px 1.5px 0 0;border-radius:0 20px 0 0}
.sib .w2:before{right:0;top:0;border-width:0 1.5px 1.5px 0;border-radius:0 0 20px 0}.sib .w2:after{left:0;bottom:0;border-width:1.5px 0 0 1.5px;border-radius:20px 0 0 0}
@keyframes sib-spin{to{transform:rotate(360deg)}}
.sib .hz{display:flex;flex-direction:column;align-items:center;width:100%;padding:8px 10px;border-radius:20px;background:var(--g);border:1px solid var(--e)}.sib .hz svg{width:100%;fill:none}.sib .hz .arc{stroke:var(--l);stroke-dasharray:2 5}.sib .hz .land{stroke:var(--e)}.sib .hz circle{fill:rgba(255,255,255,.1);stroke:var(--l)}.sib .hz text{fill:#fff;font-size:14px}.sib .hz b{font-size:1.7em;font-weight:300;margin-top:6px}
.sib .seg{display:flex;gap:4px;margin:6px 0;padding:3px;border-radius:99px;border:1px solid var(--e)}.sib .seg button{flex:1;padding:4px;border-radius:99px}.sib .seg [aria-pressed=true]{background:rgba(255,255,255,.13)}
.sib.horizon .card{background:var(--g);border:1px solid var(--e);border-radius:18px;padding:10px 14px}
.sib .dial{position:relative;width:130px;height:130px;margin:0 auto}.sib .dial.big{width:260px;height:260px}.sib .track{position:absolute;border:1px solid var(--e);border-radius:50%}
.sib .core{position:absolute;inset:29%;border-radius:50%;background:var(--g);border:1px solid var(--l);box-shadow:0 0 18px var(--l)}.sib .core b,.sib .core small{display:block;font-size:1.25em}
.sib .ring{position:absolute;inset:0;pointer-events:none;animation:sib-spin linear infinite}.sib .sat{position:absolute;left:50%;pointer-events:auto;translate:-50% -50%;width:48px;height:48px;border-radius:50%;font-size:.85em;background:#2a101b;color:#eee;border:1px solid var(--l);box-shadow:0 0 10px var(--l);animation:sib-spin linear infinite}.sib .sat[aria-pressed=true]{background:var(--l);color:#2a101b}
.sib .cap{text-align:center;opacity:.7;margin:4px 0 8px}
.sib .clock{display:flex;flex-direction:column;align-items:center;width:100%;padding:4px}.sib .clock b{font-size:3.8em;font-weight:200;line-height:1.1}
.sib .note{display:flex;gap:10px;margin-top:7px;padding:10px 12px;border-radius:20px;background:rgba(255,255,255,.11);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);animation:sib-drop .25s ease-out}.sib .note b{display:block}@keyframes sib-drop{from{opacity:0;transform:translateY(-10px)}}
.sib .isle{display:flex;gap:10px;align-items:center;margin:0 auto;padding:7px 18px;border-radius:99px;background:var(--g);border:1px solid var(--e);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.sib .sheet{margin-top:6px;padding:10px 14px;border-radius:24px;background:var(--g);border:1px solid var(--e);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);animation:sib-drop .25s ease-out}.sib .sheet>small{display:block;text-align:center;opacity:.6}.sib .line{display:flex;gap:10px;padding:9px 0;border-top:1px solid var(--e);margin-top:6px}.sib .line b{display:block}
div.sib-ch{text-align:center;margin:1.6em 0}.sib-ch small{display:block;font:.85em "Courier New",monospace;letter-spacing:.2rem}.sib-ch h2{margin:.4em 0;font:400 1.5em/1.3 serif}
.sib-ch.classic:before,.sib-ch.classic:after{content:'';display:block;height:1px;background:linear-gradient(90deg,transparent,rgba(128,128,128,.75),transparent)}
div.sib-ch.web{text-align:left;border-bottom:1px solid rgba(128,128,128,.4)}.sib-ch.web small{font:.85em sans-serif;letter-spacing:0;opacity:.6}.sib-ch.web h2{font:700 1.5em/1.3 sans-serif}
.sib-ch.ornate small{font:italic 1em serif;letter-spacing:.05rem}.sib-ch.ornate:before{content:'───  ❦  ───';white-space:pre;opacity:.6}.sib-ch.ornate:after{content:'◇ ◆ ◇';opacity:.6}
div.sib-ch.fan{border-block:3px double rgba(128,128,128,.6);padding:.7em 0}.sib-ch.fan small:before{content:'✦ '}.sib-ch.fan small:after{content:' ✦'}
.sib-ch.minimal small{opacity:.5;font-family:inherit}.sib-ch.minimal h2{font:300 1.3em/1.3 sans-serif}
@media(prefers-reduced-motion:reduce){.sib *{animation:none!important}}
.sib.circuit .head{border-radius:28px 28px 28px 0}.sib.circuit circle{fill:var(--l)}
.sib.signal{background:linear-gradient(135deg,rgba(255,255,255,.11),rgba(255,255,255,.015) 45%,rgba(255,255,255,.06));border-color:rgba(255,255,255,.22);-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),inset 0 -1px 1px rgba(255,255,255,.14),0 10px 30px rgba(0,0,0,.22)}
.sib.signal .card,.sib.signal .sg-head i{background:linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.015));box-shadow:inset 0 1px 1px rgba(255,255,255,.28)}
.sib.signal{position:relative;border-radius:32px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(7px) saturate(200%) brightness(1.12);backdrop-filter:blur(7px) saturate(200%) brightness(1.12);box-shadow:inset 2px 2px 3px rgba(255,255,255,.35),inset -2px -2px 3px rgba(255,255,255,.18),inset 0 0 26px rgba(255,255,255,.08),0 12px 32px rgba(0,0,0,.28)}
.sib.signal:before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(125deg,rgba(255,255,255,.2),transparent 24%,transparent 72%,rgba(255,255,255,.1))}
.sib.signal .card,.sib.signal .sg-head i{background:rgba(255,255,255,.035);border-color:rgba(255,255,255,.22);box-shadow:inset 1px 1px 2px rgba(255,255,255,.35),inset -1px -1px 2px rgba(255,255,255,.14)}
.sib svg.wx.wx{position:static;display:inline-block;width:1.25em;height:1.25em;vertical-align:-.25em;filter:drop-shadow(0 0 3px var(--l))}
.sib svg.wx.wx *{fill:none;stroke:var(--l);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.sib svg.wx.wx .f{fill:var(--l);fill-opacity:.22}
.sib .sg-head i svg.wx.wx{width:32px;height:32px}.sib .hz svg.wx.wx{width:18px;height:18px}.sib .core small svg.wx.wx{width:24px;height:24px}
.sib .hz .orb{offset-path:path('M16 72Q150 -36 284 72');offset-rotate:0deg;animation:sib-glide 2.2s ease-in-out both}@keyframes sib-glide{from{offset-distance:0%}}
.sib.orbit .card,.sib.horizon .card,.sib.branch .box{text-align:center}.sib.orbit .chips,.sib.horizon .chips{justify-content:center}
.sib .dial:not(.big) .core{inset:12%}
.sib .tile{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px 12px;border-radius:18px;background:var(--g);border:1px solid var(--e);text-align:center}.sib .tile>b{display:block;margin-bottom:4px}
.sib .tile.top{display:flex;gap:12px;align-items:center;text-align:left;margin:0}.sib .tile.top b{font-size:1.4em}.sib .top svg.wx.wx{width:34px;height:34px}.sib .tile .chips{justify-content:center}
.sib .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.sib .grid.two{grid-template-columns:1fr 1fr}
.sib .hearts{display:flex;justify-content:center;gap:3px;margin-bottom:4px}.sib .hearts i{position:relative;width:21px;height:19px}.sib .hearts svg{width:21px;height:19px;fill:rgba(255,255,255,.1);stroke:#5a1f2b;stroke-width:1.8}.sib .hearts u{position:absolute;left:0;top:0;height:100%;overflow:hidden}.sib .hearts u svg{fill:#ff5d73}
.sib .m0{--c:var(--l)}.sib .m1{--c:#9fc8ff}.sib .m2{--c:#ffb86b}
.sib .meter{display:flex;flex-wrap:wrap;justify-content:space-between;margin:5px 0}.sib .meter s{width:100%;height:9px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.sib .meter u{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,rgba(255,255,255,.15),var(--c));box-shadow:0 0 8px var(--c)}
.sib .gauge s{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 4px;border-radius:50%;text-decoration:none;background:conic-gradient(var(--c) calc(var(--v)*1%),rgba(255,255,255,.1) 0)}.sib .gauge s span{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:#24101a;color:#fff}
.sib.hairline .head{border-width:0 0 1px;border-radius:0;background:none;padding:8px 2px}
.sib.hairline .row{display:flex;gap:12px;padding:9px 2px;border-bottom:1px solid var(--e)}
.sib.hairline .row>b{width:54px;flex:none;font-weight:400;opacity:.55;overflow-wrap:anywhere}
`
const CHAPTERS = { off: 'Off', classic: 'Classic', web: 'Web novel', ornate: 'Ornate', fan: 'Fan TL', minimal: 'Minimal' }
const esc = s => String(s || '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';')

const CLOUD = '<path class="f" d="M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.600-1A4.500 4.500 0 0 1 17 18z"/>'
const SMALL = '<path class="f" d="M7 15a3.500 3.500 0 0 1 0-7 5 5 0 0 1 9.500-.5 3.800 3.800 0 0 1 .5 7.500z"/>'
const MOON = '<path class="f" d="M19 14.500A8 8 0 0 1 9.500 5a8 8 0 1 0 9.500 9.500z"/>'
const ICONS = {
  sun: '<circle class="f" cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200L19 19M19 5l-1.800 1.800M6.800 17.200L5 19"/>',
  moon: MOON + '<path d="M17 3v4M15 5h4"/>',
  partly: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.500M2 8h1.500M3.800 3.800l1 1M12.200 3.800l-1 1"/><path class="f" d="M9 20a3.500 3.500 0 0 1 0-7 4.500 4.500 0 0 1 8.500.5 3.300 3.300 0 0 1 0 6.500z"/>',
  cloud: CLOUD,
  rain: SMALL + '<path d="M8 18l-1 3M13 18l-1 3M18 18l-1 3"/>',
  storm: SMALL + '<path d="M13 14l-3 5h4l-2 4"/>',
  snow: SMALL + '<path d="M8 19h.01M12 21h.01M16 19h.01M10 17h.01M14 17h.01"/>',
  fog: SMALL + '<path d="M4 18h16M7 21h10"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7"/>',
  temp: '<path class="f" d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/>',
  pin: '<path class="f" d="M12 21s-6-5.500-6-11a6 6 0 0 1 12 0c0 5.500-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>'
}
const svg = (k, extra = '') => `<svg class="wx" viewBox="0 0 24 24" ${extra}>${ICONS[k]}</svg>`

function icon(weather, time, extra) {
  const h = parseInt(time, 10), night = h < 6 || h >= 20
  const hit = [[/thunder|storm/, 'storm'], [/snow|sleet|blizzard|hail|flurr/, 'snow'], [/rain|drizzle|shower/, 'rain'],
    [/fog|mist|haze/, 'fog'], [/partly|mostly (sunny|clear)/, night ? 'cloud' : 'partly'], [/cloud|overcast/, 'cloud'],
    [/wind|breez|gale/, 'wind'], [/sun|clear|hot/, night ? 'moon' : 'sun']].find(([r]) => r.test(weather.toLowerCase()))
  return svg(hit ? hit[1] : night ? 'moon' : 'temp', extra)
}

function parse(text) {
  const p = text.trim().replace(/^\{|\}$/g, '').split('|').map(s => s.trim())
  if (p.length < 9) return null
  const [time, date, weather, place, mine, mood, theirs, bond] = p
  return { time, date, weather, place, mine, mood, theirs, bond, thought: p.slice(8).join('|').replace(/^["“]|["”]$/g, '') }
}

const glides = new Map()
function special(d, style, open, tab, name) {
  const wx = icon(d.weather, d.time), t = esc(d.time), place = esc(d.place), n = esc(name)
  const btn = (cls, html) => `<button class="${cls}" data-open aria-expanded="${open}">${html}</button>`
  const chips = v => `<div class="chips">${String(v || '').split(',').map(x => `<span>${esc(x.trim())}</span>`).join('')}</div>`
  const me = esc(d.user || 'User')
  const who = [[me, esc(d.mine)], [n, chips(d.mood) + esc(d.theirs)], ['Bond', chips(d.bond) + `<em>“${esc(d.thought)}”</em>`]]
  const ini = [me[0], n[0], '♥']
  if (style === 'signal') return btn('sg-head', `<i>${wx}</i><span><b>${t}</b> <small>${esc(d.date)}</small><em>${esc(d.weather)}</em><small>${svg('pin')} ${place}</small></span><u>${open ? '×' : '⌄'}</u>`)
    + (open ? who.map(([w, v], i) => `${i ? `<div class="wire w${i}"></div>` : ''}<div class="node n${i}"><div class="who"><i>${ini[i]}</i><b>${w}</b></div><div class="card">${v}</div></div>`).join('') : '')
  if (style === 'horizon') {
    const h = parseInt(d.time, 10) + parseInt(d.time.split(':')[1], 10) / 60, day = h >= 6 && h < 18, f = ((h + (day ? 18 : 6)) % 24) / 12
    // glide along the arc once; later redraws resume instead of restarting
    const key = `${d.date} ${d.time} ${open}`
    if (!glides.has(key)) glides.set(key, Date.now())
    const go = `offset-distance:${(f * 100).toFixed(1)}%;animation-delay:-${((Date.now() - glides.get(key)) / 1000).toFixed(2)}s`
    return btn('hz', `<svg viewBox="0 0 300 80"><path class="arc" d="M16 72Q150 -36 284 72"/><path class="land" d="M0 72H300"/><g class="orb" style="${go}"><circle r="13"/>${icon(d.weather, d.time, 'x="-9" y="-9" width="18" height="18"')}</g></svg><b>${t}</b><span>${esc(d.weather)}</span><small>${place} · ${esc(d.date)}</small>`)
      + (open ? `<div class="seg">${who.map(([w], i) => `<button data-tab="${i}" aria-pressed="${i === tab}">${w}</button>`).join('')}</div><div class="card">${who[tab][1]}</div>` : '')
  }
  if (style === 'heart' || style === 'dash') {
    const st = d.stats || [], names = ['Affection', 'Trust', 'Tension'], val = i => st[i] == null ? '–' : st[i] + '%'
    const path = '<svg viewBox="0 0 24 22"><path d="M12 21C5 16 1.500 12.500 1.500 7.500A5.500 5.500 0 0 1 12 5a5.500 5.500 0 0 1 10.500 2.500C22.500 12.500 19 16 12 21z"/></svg>'
    const hearts = `<span class="hearts">${[...Array(10)].map((_, i) => `<i>${path}<u style="width:${Math.max(0, Math.min(1, (st[0] || 0) / 10 - i)) * 100}%">${path}</u></i>`).join('')}</span>`
    const note = st[0] == null ? '<small class="dim">Meters fill in from your next reply</small>' : ''
    const head = btn('tile top', `<span>${icon(d.weather, d.time)}</span><span><b>${t}</b> <small>${esc(d.date)}</small><br><small>${esc(d.weather)} · ${place}</small></span>`)
    if (style === 'heart') return head + `<div class="tile">${hearts}<div class="dim">${esc(d.bond)} · ${val(0)}</div>${note}</div>`
      + (open ? `<div class="tile">${names.map((k, i) => `<div class="meter m${i}"><span>${k}</span><span>${val(i)}</span><s><u style="width:${st[i] || 0}%"></u></s></div>`).join('')}</div>${who.map(([w, v]) => `<div class="tile"><b>${w}</b>${v}</div>`).join('')}` : '')
    return head + (open ? `<div class="grid">${names.map((k, i) => `<div class="tile gauge m${i}"><s style="--v:${st[i] || 0}"><span>${val(i)}</span></s><small>${k}</small></div>`).join('')}</div>
      <div class="tile">${hearts}${note}</div><div class="grid two">${who.slice(0, 2).map(([w, v]) => `<div class="tile"><b>${w}</b>${v}</div>`).join('')}</div><div class="tile"><b>Bond</b>${who[2][1]}</div>` : '')
  }
  if (style === 'orbit') {
    const spin = [[14, 31, ''], [23, 39, 'reverse'], [34, 46, '']]
    return `<div class="dial${open ? ' big' : ''}">${(open ? spin : [[0, 48]]).map(([, r]) => `<div class="track" style="inset:${50 - r}%"></div>`).join('')}${btn('core', `<b>${t}</b><small>${wx}</small>`)}
      ${open ? who.map(([w], i) => { const [sec, r, dir] = spin[i], at = `-${(Date.now() / 1000 % sec).toFixed(2)}s`, back = dir ? 'normal' : 'reverse'
        return `<div class="ring" style="animation-duration:${sec}s;animation-direction:${dir || 'normal'};animation-delay:${at};rotate:${i * 120}deg"><button class="sat" style="top:${50 - r}%;rotate:${-i * 120}deg;animation-duration:${sec}s;animation-direction:${back};animation-delay:${at}" data-tab="${i}" aria-pressed="${i === tab}">${w.split(' ')[0]}</button></div>` }).join('') : ''}</div>
      <div class="cap">${esc(d.weather)} · ${place} · ${esc(d.date)}</div>${open ? `<div class="card">${who[tab][1]}</div>` : ''}`
  }
  if (style === 'lock') return btn('clock', `<small>${esc(d.date)}</small><b>${t}</b><span>${wx} ${esc(d.weather)}</span><small>${place}</small>`)
    + (open ? who.map(([w, v], i) => `<div class="note"><i>${ini[i]}</i><div><b>${w}</b>${v}</div></div>`).join('') : '')
  return btn('isle', `<span>${wx}</span><b>${t}</b><span>${esc(d.weather.split(',')[0])}</span>`)
    + (open ? `<div class="sheet"><small>${esc(d.weather)} · ${place} · ${esc(d.date)}</small>${who.map(([w, v], i) => `<div class="line"><i>${ini[i]}</i><div><b>${w}</b>${v}</div></div>`).join('')}</div>` : '')
}

function heading(c, look) {
  if (!c || look === 'off') return ''
  return `<div class="sib-ch ${look}"><small>Chapter ${esc(c.n)}</small><h2>${esc(c.title)}</h2></div>`
}

function render(d, style, open, tab, name) {
  if (['signal', 'horizon', 'orbit', 'lock', 'island', 'heart', 'dash'].includes(style)) return `<div class="sib ${style}">${special(d, style, open, tab, name)}</div>`
  const rows = [
    [esc(d.user || 'User'), esc(d.mine)],
    [esc(name), `<div class="dim">${esc(d.mood)}</div>${esc(d.theirs)}`],
    ['Bond', `<div class="dim">${esc(d.bond)}</div><em>“${esc(d.thought)}”</em>`]]
  const head = `<button class="head" data-open aria-expanded="${open}"><span class="time">${esc(d.time)}</span>
    <span class="sum">${icon(d.weather, d.time)} ${esc(d.weather)}<small>${esc(d.place)}, ${esc(d.date)}</small></span><span>${open ? '−' : '+'}</span></button>`
  let body = ''
  if (style === 'circuit') body = rows.map(([n, v], i) => {
    const x = 26.5 - i * 10
    const rails = [16, 6].slice(i).map(r => `<i style="left:${r}px"></i>`).join('')
    return `<div class="row">${rails}<svg viewBox="0 0 42 34"><path d="M${x} 0V16L${x + 10} 26H42"/><circle cx="40" cy="26" r="2.5"/></svg><div class="box"><div class="dim">${n}</div>${v}</div></div>`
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
  let style = 'circuit', user = '', asked = '', chapter = 'classic'
  try { const c = localStorage.getItem('sib-chapter'); if (CHAPTERS[c]) chapter = c } catch {}
  const sendChapter = () => ctx.sendToBackend({ type: 'chapter', on: chapter !== 'off' })
  sendChapter()
  const save = (k, v) => { try { localStorage.setItem(k, v) } catch {} }
  let opened = new Set()
  try { user = localStorage.getItem('sib-user') || ''; opened = new Set(JSON.parse(localStorage.getItem('sib-open') || '[]')) } catch {}
  try { const s = localStorage.getItem('sib-style'); if (STYLES[s]) style = s } catch {}
  const removeStyle = ctx.dom.addStyle(CSS)

  const draw = b => { if (b.el) b.el.innerHTML = heading(b.chapter, chapter) + (b.data ? render(b.data, style, b.open, b.tab, b.name) : '') }
  let generating = false, stuck
  // every visible block of the message in reading order, including HTML islands (shadow DOM)
  function blocks(bubble) {
    const hidden = p => {
      for (let el = p; el && el !== bubble; el = el.parentElement)
        if (/reason|think|thought/i.test([...el.attributes].map(a => a.value).join(' ')) || /auto|scroll/.test(getComputedStyle(el).overflowY)) return true
      return false
    }
    return [...bubble.querySelectorAll('*')].filter(el =>
      (el.matches('p,h1,h2,h3,h4,h5,h6,blockquote,ul,ol,pre,hr') || el.shadowRoot?.textContent.trim()) &&
      !el.closest('[data-sib],details') && !hidden(el))
  }
  // an HTML chapter heading written by an older prompt: the board goes right under it
  const isHeading = el => {
    const root = el.shadowRoot || el
    return /^\s*chapter\s*\d+/i.test(root.textContent) && (el.matches('h1,h2,h3') || !!root.querySelector?.('h1,h2,h3') || root.textContent.trim().length < 80)
  }
  function mount(id, b) {
    if (generating && id === ctx.messages.getLatestMessageId()) return
    const bubble = ctx.dom.findMessageElement(id)
    if (!bubble) return
    const list = blocks(bubble)
    // nothing rendered yet: wait for the next change instead of dropping to the bottom
    if (!list.length) return
    let at = list.findIndex((el, i) => i < 5 && isHeading(el)), after = at >= 0
    if (after) { if (list[at + 1]?.matches('h1,h2,h3')) at++; if (list[at + 1]?.matches('hr')) at++ }
    const ref = list[after ? at : 0]
    const fresh = !b.el
    if (fresh) {
      b.el = document.createElement('div')
      b.el.setAttribute('data-sib', '')
      b.el.addEventListener('click', e => {
        const t = e.target.closest('button')
        if (!t) return
        e.stopPropagation()
        if (t.dataset.tab) b.tab = +t.dataset.tab
        else {
          b.open = !b.open
          b.open ? opened.add(id) : opened.delete(id)
          save('sib-open', JSON.stringify([...opened].slice(-200)))
        }
        draw(b)
      })
      draw(b)
    }
    // re-check the position every time, so a board that landed wrong gets moved
    if ((after ? ref.nextElementSibling : ref.previousElementSibling) !== b.el) ref[after ? 'after' : 'before'](b.el)
  }

  function setStyle(v) {
    style = v
    try { localStorage.setItem('sib-style', v) } catch {}
    boards.forEach(draw)
    paint()
  }
  function askName() {
    try { const c = ctx.getActiveChat?.(); if (c?.chatId) ctx.sendToBackend({ type: 'name', chatId: c.chatId }) } catch (e) { console.warn('Infoboard name', e) }
  }
  const sample = parse('14:23 | 16.04.2026 | +18°C, Sunny | Moscow, Park | Black hoodie, jeans | Curious, playful, relaxed | Grey sweater, glasses | Friends, 42 days | "I wonder if she noticed me"')
  sample.user = user
  sample.stats = [64, 52, 28]
  let tab = null, previewTab = 1, previewOpen = true
  const COLORS = { Theme: '', Rose: '#ff9ec0', Cherry: '#ff5d73', Lavender: '#c4a7ff', Ice: '#8fd3ff', Mint: '#8fe3bd', Gold: '#f2c879' }
  let colour = ''
  try { colour = localStorage.getItem('sib-colour') || '' } catch {}
  const tint = c => c ? document.documentElement.style.setProperty('--sib-accent', c) : document.documentElement.style.removeProperty('--sib-accent')
  tint(colour)
  const swatches = () => `<div class="sib-colours">${Object.entries(COLORS).map(([n, c]) => `<button data-colour="${c}" title="${n}" aria-label="${n}" aria-pressed="${c === colour}" style="background:${c || 'var(--lumiverse-accent,#ff9ec0)'}">${c ? '' : 'T'}</button>`).join('')}<input type="color" aria-label="Custom colour" value="${colour || '#ff9ec0'}"></div>`
  const setColour = c => { colour = c; tint(c); save('sib-colour', c) }
  function panel() {
    const last = [...boards.values()].filter(b => b.data).pop()
    return `<div style="padding:14px">${swatches()}<div class="sib-pick">${Object.entries(STYLES).map(([k, v]) => `<button data-style="${k}" aria-pressed="${k === style}">${v}</button>`).join('')}</div><small>Chapter heading</small><div class="sib-pick">${Object.entries(CHAPTERS).map(([k, v]) => `<button data-chapter="${k}" aria-pressed="${k === chapter}">${v}</button>`).join('')}</div>${heading({ n: 6, title: 'The Grocery Challenge' }, chapter)}${render(last?.data || sample, style, previewOpen, previewTab, last?.name || 'Kai')}</div>`
  }
  function pick(e) {
    e.stopPropagation()
    const t = e.target.closest('button')
    if (t && 'colour' in t.dataset) { setColour(t.dataset.colour); paint() }
    else if (t?.dataset.chapter) { chapter = t.dataset.chapter; save('sib-chapter', chapter); sendChapter(); boards.forEach(draw); paint() }
    else if (t?.dataset.style) { previewOpen = t.dataset.style !== 'lock'; setStyle(t.dataset.style) }
    else if (t && 'open' in t.dataset) { previewOpen = !previewOpen; paint() }
    else if (t?.dataset.tab) { previewTab = +t.dataset.tab; paint() }
  }
  document.querySelectorAll('.sib-btn,.sib-menu').forEach(el => el.remove())
  const btn = document.createElement('button'), menu = document.createElement('div')
  btn.type = 'button'; btn.className = 'sib-btn'; btn.title = 'Infoboard look'; btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M7 13h10M7 17h6"/></svg>'
  menu.className = 'sib-menu'; menu.hidden = true
  menu.addEventListener('click', pick)
  menu.addEventListener('change', e => { if (e.target.type === 'color') { setColour(e.target.value); paint() } })
  btn.addEventListener('click', e => { e.stopPropagation(); askName(); menu.hidden = !menu.hidden; paint() })
  const close = () => { menu.hidden = true }
  document.addEventListener('click', close)
  document.body.append(btn, menu)
  function paint() {
    if (tab) tab.root.innerHTML = panel()
    if (!menu.hidden) menu.innerHTML = panel()
  }
  // sit just left of the top-right icons, and only while a chat is actually on screen
  let misses = 0, anchor = null
  const hide = () => { btn.hidden = true; menu.hidden = true }
  const onTop = el => {
    const r = el.getBoundingClientRect()
    return r.width > 0 && el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))
  }
  function place() {
    if ((anchor?.isConnected && !onTop(anchor)) || (tab?.root && onTop(tab.root))) return hide()
    const inChat = [0.3, 0.5, 0.7].some(f => {
      const el = document.elementsFromPoint(innerWidth / 2, innerHeight * f).find(e => e !== btn && !menu.contains(e))
      return el && ctx.dom.getMessageId(el)
    })
    const icons = !(inChat || generating) ? [] : [...document.querySelectorAll('button,[role="button"]')].filter(el => {
      if (el === btn || menu.contains(el) || el.textContent.trim() || !el.querySelector('svg') || ctx.dom.getMessageId(el)) return false
      const r = el.getBoundingClientRect()
      if (!r.width || r.width > 64 || r.top < 0 || r.bottom > 90 || r.left < innerWidth / 2) return false
      return el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))
    }).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)
    if (icons.length < 2) {
      if (anchor && !anchor.isConnected && ++misses < 4) return
      return hide()
    }
    misses = 0
    anchor = icons[0]
    btn.hidden = false
    const [a, b] = icons.map(el => el.getBoundingClientRect())
    const svg = icons[0].querySelector('svg'), look = getComputedStyle(svg)
    let fade = 1
    for (let el = svg; el && el !== document.body; el = el.parentElement) fade *= +getComputedStyle(el).opacity
    Object.assign(btn.style, { color: look.color, opacity: fade, left: a.left + a.width / 2 - (b.left - a.left) - 17 + 'px', top: a.top + a.height / 2 - 17 + 'px' })
    Object.assign(btn.firstChild.style, { width: svg.getBoundingClientRect().width + 'px', height: svg.getBoundingClientRect().height + 'px' })
  }
  btn.hidden = true
  const recheck = () => { setTimeout(place, 60); setTimeout(place, 400) }
  document.addEventListener('click', recheck, true)
  const timer = setInterval(place, 800)
  place()
  try {
    tab = ctx.ui.registerDrawerTab({ id: 'looks', title: 'Infoboard', shortName: 'Board' })
    tab.root.addEventListener('click', pick)
    tab.root.addEventListener('change', e => { if (e.target.type === 'color') { setColour(e.target.value); paint() } })
    tab.onActivate?.(paint)
    paint()
  } catch (e) { console.warn('Infoboard tab failed', e) }

  const off = ctx.messages.registerTagInterceptor({ tagName: 'infoboard', removeFromMessage: true }, p => {
    const data = parse(p.content)
    if (!data || p.isUser || !p.messageId) return
    const b = boards.get(p.messageId) || { open: opened.has(p.messageId), tab: 1 }
    if (p.chatId && p.chatId !== asked) { asked = p.chatId; ctx.sendToBackend({ type: 'name', chatId: p.chatId }) }
    const before = JSON.stringify([b.data, b.name])
    data.stats = ['affection', 'trust', 'tension'].map(k => { const n = parseInt(p.attrs[k], 10); return isNaN(n) ? null : Math.max(0, Math.min(100, n)) })
    data.user = p.attrs.user && !p.attrs.user.includes('{{') ? p.attrs.user : user
    b.data = data
    b.name = p.attrs.name || 'Them'
    boards.set(p.messageId, b)
    if (b.el && before !== JSON.stringify([b.data, b.name])) draw(b)
    later()
  })
  const offChapter = ctx.messages.registerTagInterceptor({ tagName: 'chaptertitle', removeFromMessage: true }, p => {
    if (p.isUser || !p.messageId) return
    const b = boards.get(p.messageId) || { open: opened.has(p.messageId), tab: 1 }
    const next = { n: p.attrs.n || '?', title: p.content.trim() }
    const changed = JSON.stringify(b.chapter) !== JSON.stringify(next)
    b.chapter = next
    boards.set(p.messageId, b)
    if (b.el && changed) draw(b)
    later()
  })
  const offName = ctx.onBackendMessage(m => {
    if (m?.type !== 'name' || !m.name) return
    user = m.name
    save('sib-user', user)
    sample.user = user
    boards.forEach(b => { if (b.data) b.data.user = user; draw(b) })
    paint()
  })
  let pending
  function later(ms = 250) {
    clearTimeout(pending)
    pending = setTimeout(() => boards.forEach((b, id) => mount(id, b)), ms)
  }
  const done = () => { generating = false; clearTimeout(stuck); later(400); setTimeout(later, 1500) }
  const gen = [ctx.events.on('GENERATION_STARTED', () => { generating = true; clearTimeout(stuck); stuck = setTimeout(done, 180000) }),
    ctx.events.on('GENERATION_ENDED', done), ctx.events.on('GENERATION_STOPPED', done)]
  askName()
  const watch = new MutationObserver(() => later())
  watch.observe(document.body, { childList: true, subtree: true })

  return () => { off(); offChapter(); offName?.(); gen.forEach(f => f?.()); clearTimeout(pending); clearTimeout(stuck); boards.forEach(b => b.el?.remove()); document.removeEventListener('click', recheck, true); watch.disconnect(); removeStyle(); tab?.destroy(); clearInterval(timer); btn.remove(); menu.remove(); document.removeEventListener('click', close); ctx.dom.cleanup() }
}
