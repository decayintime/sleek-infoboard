const STYLES = { circuit: 'Circuit', branch: 'Branch', glass: 'Glass trace', hairline: 'Hairline', signal: 'Signal path', horizon: 'Horizon', orbit: 'Orbit', lock: 'Lock screen', island: 'Island', heart: 'Heart meter', dash: 'Dashboard', gothic: 'Gothic', botanic: 'Botanical', scifi: 'Sci-fi' }
const CSS = `@import url('https://fonts.googleapis.com/css2?family=Cinzel&family=Orbitron:wght@600&family=Playfair+Display:ital@1&display=swap');
@font-face{font-family:'SibGoth';src:url(data:font/woff2;base64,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) format('woff2')}
.sib-ag{--a:var(--sib-accent,var(--lumiverse-accent,#ff9ec0));position:relative;max-width:420px;margin:12px 0;padding:10px 12px;font-size:.88em;line-height:1.45;text-align:left;border-radius:24px;border:1px solid rgba(255,255,255,.16);background:linear-gradient(135deg,rgba(255,255,255,.09),rgba(255,255,255,0) 35%,rgba(255,255,255,0) 70%,rgba(255,255,255,.05));-webkit-backdrop-filter:blur(8px) saturate(180%);backdrop-filter:blur(8px) saturate(180%);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.04)}
.sib-ag summary{cursor:pointer;list-style:none;display:flex;align-items:baseline;gap:10px;padding:4px 4px 6px}
.sib-ag summary::-webkit-details-marker{display:none}
.sib-ag summary:after{content:'+';margin-left:auto;color:var(--a)}.sib-ag[open] summary:after{content:'−'}
.sib-ag em,.sib-ag b,.sib-ag dt{font-family:Georgia,'Times New Roman',serif;font-style:italic}
.sib-ag summary em{color:var(--a);font-size:1.1em}.sib-ag small{opacity:.6}
.sib-ag .who{border-top:2px dotted color-mix(in srgb,var(--a) 50%,transparent);padding:8px 8px 10px}
.sib-ag .grp{border-top:2px dotted color-mix(in srgb,var(--a) 50%,transparent);padding:8px 8px 0;font:italic .95em Georgia,serif;color:var(--a)}.sib-ag .grp+.who{border-top:0;padding-top:2px}
.sib-ag svg{display:block;width:100%;max-width:340px;margin:0 auto;fill:none;stroke:var(--a);stroke-width:.8;stroke-linecap:round;stroke-linejoin:round}.sib-ag svg .f{fill:var(--a)}.sib-ag svg .t{fill:var(--a);fill-opacity:.2}
.sib-ag.ticket{border:0;border-radius:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);--h:radial-gradient(circle at 50% 0,#0000 7px,#000 7.5px) top/22px 51% repeat-x,radial-gradient(circle at 50% 100%,#0000 7px,#000 7.5px) bottom/22px 51% repeat-x;-webkit-mask:var(--h);mask:var(--h)}
.sib-ag.scifi{border-radius:0;clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,22px 100%,0 calc(100% - 22px));box-shadow:inset 3px 0 0 var(--a),inset 0 0 26px -10px var(--a)}
.sib-ag.scifi summary em,.sib-ag.scifi b,.sib-ag.scifi dt{font-family:'Orbitron',monospace;font-style:normal;letter-spacing:.04em}.sib-ag.scifi b{font-size:.98em}.sib-ag.scifi dt{font-size:.75em;align-self:center}.sib-ag.scifi .who{border-top:1px solid color-mix(in srgb,var(--a) 45%,transparent)}.sib-ag.scifi .moons i{border-radius:0;transform:rotate(45deg);width:7px;height:7px}
.sib-ag header{display:flex;justify-content:space-between;align-items:center;gap:8px}.sib-ag b{font-weight:400;font-size:1.15em}
.sib-ag p{margin:2px 0 6px!important}
.sib-ag dl{display:grid;grid-template-columns:62px 1fr;gap:3px 8px;margin:0}.sib-ag dt{color:var(--a)}.sib-ag dd{margin:0;opacity:.85}
.sib-ag dd.fib{justify-self:start;text-decoration:underline wavy color-mix(in srgb,var(--a) 55%,transparent);text-underline-offset:4px}
.sib-ag .moons{display:flex;gap:4px}.sib-ag .moons i{width:9px;height:9px;border-radius:50%;border:1px solid var(--a)}.sib-ag .moons .on{background:var(--a)}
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
.sib-ch.minimal small{opacity:.5;font-family:inherit}.sib-ch.minimal h2{font:300 1.3em/1.3 sans-serif}
.sib-ch{--l:var(--sib-accent,var(--lumiverse-accent,#ff9ec0))}.sib-ch svg{display:block;width:100%;max-width:340px;margin:0 auto;fill:none;stroke:var(--l);stroke-width:1.4;stroke-linecap:round}.sib-ch svg .f{fill:var(--l)}.sib-ch svg .t{fill:var(--l);fill-opacity:.2}
.sib-ch.baroque small{font:italic 1em Georgia,serif;letter-spacing:.15rem}.sib-ch.baroque h2{font:italic 400 1.6em/1.3 'Playfair Display',Georgia,serif}
.sib-ch.gothic small{font:1em 'Cinzel',serif}.sib-ch.gothic h2{font:400 2.1em/1.2 'SibGoth',serif}.sib-ch.gothic small{font:1.3em 'SibGoth',serif;letter-spacing:.08em}
.sib-ch.botanic small{font:1.05em 'Cinzel',Georgia,serif;text-transform:uppercase}.sib-ch.botanic h2{font:400 .95em/1.5 'Cinzel',Georgia,serif;letter-spacing:.14em;text-transform:uppercase}
div.sib-ch.scifi{text-align:left;max-width:360px;margin-inline:auto}.sib-ch.scifi .hud{padding:12px 18px;background:linear-gradient(var(--l),var(--l)) left/3px 100% no-repeat,rgba(255,255,255,.05);clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,22px 100%,0 calc(100% - 22px))}.sib-ch.scifi small{font:.8em monospace;color:var(--l)}.sib-ch.scifi h2{font:600 1.25em/1.3 'Orbitron',monospace;text-transform:uppercase;letter-spacing:.06em}
.sib-ch svg.fine{stroke-width:.8;stroke-linejoin:round}
.sib.themed svg.wx.wx{filter:none}div.sib.themed{text-align:center;margin-inline:auto;padding:8px 10px}.sib.themed svg.fine{display:block;width:100%;fill:none;stroke:var(--l);stroke-width:.8;stroke-linecap:round;stroke-linejoin:round}.sib.themed svg.fine .f{fill:var(--l)}.sib.themed svg.fine .t{fill:var(--l);fill-opacity:.2}
.sib.themed .th{display:block;width:100%}.sib.themed .th b{display:block;font-size:2.6em;font-weight:400;line-height:1.1}.sib.themed .th small{display:block;opacity:.75}
.sib.themed .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.sib.themed .st s{display:block;text-decoration:none;height:4px;margin-top:3px;background:rgba(255,255,255,.12)}.sib.themed .st u{display:block;height:100%;background:var(--l)}
.sib.themed .sec{padding:8px 4px}.sib.themed .sec>b{display:block;color:var(--l)}
.sib.gothic{border:1px solid var(--l);border-radius:150px 150px 6px 6px;outline:1px solid var(--e);outline-offset:4px;background:var(--g)}.sib.gothic .th b,.sib.gothic b{font-family:'SibGoth',serif;font-weight:400}.sib.gothic .sec>b{font-size:1.4em}
.sib.botanic{border-block:1px solid var(--l);font-family:'Cinzel',Georgia,serif}
.sib.scifi{text-align:left;font-family:monospace;background:var(--g);clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))}.sib.scifi .th b{font-family:'Orbitron',monospace}.sib.scifi .sec{border-left:2px solid var(--l);padding-left:10px;margin-top:8px}.sib.scifi .st s{height:8px}.sib.scifi .st u{background:repeating-linear-gradient(90deg,var(--l) 0 5px,transparent 5px 8px)}
[data-sib-hidden]{display:none!important}div.sib-ch.sib-brk{text-align:center;opacity:.9;margin:1.4em 0}
.sib-toc{display:flex;flex-direction:column;gap:4px;max-height:300px;overflow-y:auto;margin:6px 0}.sib-toc button{text-align:left;background:none;color:inherit;font:inherit;border:0;border-bottom:1px solid rgba(128,128,128,.35);padding:9px 2px}.sib-toc small{opacity:.6;margin-right:8px}
div.sib-ch.sib-end small{display:block;margin-top:6px;font:italic .95em Georgia,serif;opacity:.7}
[data-sib-drop]::first-letter{float:left!important;font:400 3.3em/.95 Georgia,serif!important;padding:2px 8px 0 0!important;color:var(--sib-accent,var(--lumiverse-accent,#ff9ec0))!important;-webkit-text-fill-color:currentColor!important}[data-sib-drop=gothic]::first-letter{font-family:'SibGoth',serif!important}.sib-page p{margin:8px 0;font-size:.85em;line-height:1.55}
.sib-panel{padding:14px}.sib-row{border-bottom:1px solid rgba(255,255,255,.12)}.sib-sec{display:flex;width:100%;align-items:baseline;gap:12px;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:13px 2px;text-align:left}.sib-sec i{font:400 .95em Georgia,serif;font-style:normal;opacity:.55}.sib-sec span{letter-spacing:.14em;text-transform:uppercase;font-size:.82em}.sib-row .sib-sec:after{content:'+';margin-left:auto;opacity:.6}.sib-row .sib-sec[aria-expanded=true]:after{content:'−'}.sib-sec[aria-expanded=true]{color:var(--sib-accent,var(--lumiverse-accent,#ff9ec0))}
.sib-body{padding:6px 0 12px}.sib-body h4{margin:4px 0 8px;font:400 1em Georgia,serif;letter-spacing:.14em;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,.12);padding-bottom:4px}
.sib-pillars{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:5px;margin-bottom:8px}.sib-pillars .sib-sec{flex-direction:column;align-items:center;justify-content:flex-start;gap:8px;height:148px;padding:10px 0;border:1px solid rgba(255,255,255,.14);border-radius:99px 99px 6px 6px;background:linear-gradient(rgba(255,255,255,.11),rgba(255,255,255,.01))}.sib-pillars i{border-bottom:1px solid;line-height:1.3}.sib-pillars span{writing-mode:vertical-rl;font-size:.72em}.sib-pillars [aria-expanded=true]{border-color:currentColor}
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
const CHAPTERS = { off: 'Off', classic: 'Classic', web: 'Web novel', baroque: 'Baroque', gothic: 'Gothic', botanic: 'Botanical', scifi: 'Sci-fi', minimal: 'Minimal' }
// display only: the AI and the day/night icons keep using what was written
const units = { clock: '24', temp: 'C' }
const clock = t => String(t).replace(/^\s*(\d{1,2}):(\d{2})(\s*[ap]\.?m\.?)?/i, (m, h, min, ap) => {
  h = +h
  if (ap) h = h % 12 + (/p/i.test(ap) ? 12 : 0)
  return units.clock === '12' ? `${h % 12 || 12}:${min} ${h < 12 ? 'AM' : 'PM'}` : `${String(h).padStart(2, '0')}:${min}`
})
const temp = w => String(w).replace(/([+\-−]?\d+(?:\.\d+)?)\s*°\s*([CF])/gi, (m, v, u) => {
  u = u.toUpperCase()
  if (u === units.temp) return m
  const n = +v.replace('−', '-'), out = Math.round(u === 'C' ? n * 9 / 5 + 32 : (n - 32) * 5 / 9)
  return `${units.temp === 'C' && out > 0 ? '+' : ''}${out}°${units.temp}`
})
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

// character agendas: one "Name | doing | 1/3 | aware | fib" per line
const weekday = v => { const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(v); return m ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(+m[3], m[2] - 1, +m[1]).getDay()] + ' ' + v : v }
function agendas(text, f, others) {
  const x = v => String(v || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const lines = t => String(t || '').split('\n').map(l => l.split('|').map(s => s.trim()))
  const has = v => v && !/^(none|nothing|-)\.?$/i.test(v)
  const key = n => n.split(' ')[0].toLowerCase()
  const away = f.on ? lines(text).filter(p => p.length >= 5).map(p => p.length === 5 ? [...p.slice(0, 4), '', p[4]] : p) : []
  const here = f.npc ? lines(others).filter(p => p.length >= 3) : []
  if (!f.foot || (!away.length && !here.length)) return ''
  const moons = v => { const [a, b] = v.split('/').map(Number); return b > 0 && b <= 8 ? `<span class="moons">${Array.from({ length: b }, (_, i) => `<i${i < a ? ' class="on"' : ''}></i>`).join('')}</span>` : '' }
  const dl = (k, v) => has(v) ? `<dt>${k}</dt><dd class="${k}">${x(v)}</dd>` : ''
  const row = (k, v) => f[k] ? dl(k, v) : ''
  const card = (n, a, h) => `<div class="who"><header><b>${x(n)}</b>${a && f.dots ? moons(a[2]) : ''}</header>${a ? `<p>${x(a[1])}</p>` : ''}<dl>${h ? dl('mood', h[1]) + dl('wears', h.slice(2).join('|')) : ''}${a ? row('where', a[6]) + row('knows', a[3]) + row('missed', a[4]) + row('fib', a[5]) : ''}</dl></div>`
  // one entry per person: someone who is here keeps their agenda on the same card
  const near = here.map(h => card(h[0], away.find(a => key(a[0]) === key(h[0])), h))
  const far = away.filter(a => !here.some(h => key(h[0]) === key(a[0]))).map(a => card(a[0], a))
  const group = (t, list) => list.length ? `<div class="grp">${t}</div>` + list.join('') : ''
  const names = [...new Set([...here, ...away].map(p => p[0].split(' ')[0]))].join(', ')
  const skin = ['ticket', 'scifi'].includes(f.skin) ? f.skin : 'glass', [top = '', bottom = ''] = ART[skin] || []
  return `<details class="sib-ag ${skin}"${f.open ? ' open' : ''}>${top}<summary><em>✦ Meanwhile</em><small>${x(names)}</small></summary>${near.length ? group('✧ also here', near) + group('☾ elsewhere', far) : far.join('')}${bottom}</details>`
}

function parse(text) {
  const p = text.trim().replace(/^\{|\}$/g, '').split('|').map(s => s.trim())
  if (p.length < 9) return null
  const [time, date, weather, place, mine, mood, theirs, bond] = p
  return { time, date, weather, place, mine, mood, theirs, bond, thought: p.slice(8).join('|').replace(/^["“]|["”]$/g, '') }
}

const glides = new Map()
function special(d, style, open, tab, name) {
  const wx = icon(d.weather, d.time), t = esc(clock(d.time)), place = esc(d.place), n = esc(name)
  const btn = (cls, html) => `<button class="${cls}" data-open aria-expanded="${open}">${html}</button>`
  const chips = v => `<div class="chips">${String(v || '').split(',').map(x => `<span>${esc(x.trim())}</span>`).join('')}</div>`
  const me = esc(d.user || 'User')
  const who = [[me, esc(d.mine)], [n, chips(d.mood) + esc(d.theirs)], ['Bond', chips(d.bond) + `<em>“${esc(d.thought)}”</em>`]]
  const ini = [me[0], n[0], '♥']
  if (style === 'signal') return btn('sg-head', `<i>${wx}</i><span><b>${t}</b> <small>${esc(d.date)}</small><em>${esc(temp(d.weather))}</em><small>${svg('pin')} ${place}</small></span><u>${open ? '×' : '⌄'}</u>`)
    + (open ? who.map(([w, v], i) => `${i ? `<div class="wire w${i}"></div>` : ''}<div class="node n${i}"><div class="who"><i>${ini[i]}</i><b>${w}</b></div><div class="card">${v}</div></div>`).join('') : '')
  if (style === 'horizon') {
    const h = parseInt(d.time, 10) + parseInt(d.time.split(':')[1], 10) / 60, day = h >= 6 && h < 18, f = ((h + (day ? 18 : 6)) % 24) / 12
    // glide along the arc once; later redraws resume instead of restarting
    const key = `${d.date} ${d.time} ${open}`
    if (!glides.has(key)) glides.set(key, Date.now())
    const go = `offset-distance:${(f * 100).toFixed(1)}%;animation-delay:-${((Date.now() - glides.get(key)) / 1000).toFixed(2)}s`
    return btn('hz', `<svg viewBox="0 0 300 80"><path class="arc" d="M16 72Q150 -36 284 72"/><path class="land" d="M0 72H300"/><g class="orb" style="${go}"><circle r="13"/>${icon(d.weather, d.time, 'x="-9" y="-9" width="18" height="18"')}</g></svg><b>${t}</b><span>${esc(temp(d.weather))}</span><small>${place} · ${esc(d.date)}</small>`)
      + (open ? `<div class="seg">${who.map(([w], i) => `<button data-tab="${i}" aria-pressed="${i === tab}">${w}</button>`).join('')}</div><div class="card">${who[tab][1]}</div>` : '')
  }
  if (style === 'heart' || style === 'dash') {
    const st = d.stats || [], names = ['Affection', 'Trust', 'Tension'], val = i => st[i] == null ? '–' : st[i] + '%'
    const path = '<svg viewBox="0 0 24 22"><path d="M12 21C5 16 1.500 12.500 1.500 7.500A5.500 5.500 0 0 1 12 5a5.500 5.500 0 0 1 10.500 2.500C22.500 12.500 19 16 12 21z"/></svg>'
    const hearts = `<span class="hearts">${[...Array(10)].map((_, i) => `<i>${path}<u style="width:${Math.max(0, Math.min(1, (st[0] || 0) / 10 - i)) * 100}%">${path}</u></i>`).join('')}</span>`
    const note = st[0] == null ? '<small class="dim">Meters fill in from your next reply</small>' : ''
    const head = btn('tile top', `<span>${icon(d.weather, d.time)}</span><span><b>${t}</b> <small>${esc(d.date)}</small><br><small>${esc(temp(d.weather))} · ${place}</small></span>`)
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
      <div class="cap">${esc(temp(d.weather))} · ${place} · ${esc(d.date)}</div>${open ? `<div class="card">${who[tab][1]}</div>` : ''}`
  }
  if (style === 'lock') return btn('clock', `<small>${esc(d.date)}</small><b>${t}</b><span>${wx} ${esc(temp(d.weather))}</span><small>${place}</small>`)
    + (open ? who.map(([w, v], i) => `<div class="note"><i>${ini[i]}</i><div><b>${w}</b>${v}</div></div>`).join('') : '')
  return btn('isle', `<span>${wx}</span><b>${t}</b><span>${esc(temp(d.weather).split(',')[0])}</span>`)
    + (open ? `<div class="sheet"><small>${esc(temp(d.weather))} · ${place} · ${esc(d.date)}</small>${who.map(([w, v], i) => `<div class="line"><i>${ini[i]}</i><div><b>${w}</b>${v}</div></div>`).join('')}</div>` : '')
}

// left half is drawn once and mirrored for the right
const twin = (h, d) => `<svg viewBox="-12 -2 344 ${h}" aria-hidden="true"><g>${d}</g><g transform="matrix(-1 0 0 1 320 0)">${d}</g></svg>`
const leaf = (x, y, r) => `<path class="t" transform="translate(${x} ${y}) rotate(${r})" d="M0 0Q10 -9 24 0Q10 9 0 0ZM2 0H18"/>`
const bloom = (x, y) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(r => `<path class="t" transform="rotate(${r})" d="M0 0C-9 -8-6 -17 0 -13C6 -17 9 -8 0 0Z"/>`).join('')}<circle class="f" r="2.500"/></g>`
// engraving helpers: fine double-lined scrolls, veined leaves and layered blooms
const at = (x, y, r, k, d) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${d}</g>`
const spiral = (() => { const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 10, r = 20 * (1 - i / 46); p.push([(r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1)]) } return 'M' + p.join('L') })()
const curl = (x, y, r, k) => at(x, y, r, k, `<path d="${spiral}"/><path d="${spiral}" transform="scale(.84) rotate(9)"/>` + [0, 45, 90, 135, 180].map(q => `<path class="t" transform="rotate(${q}) translate(20 0)" d="M-1 -5C5 -7 11 -2 12 5C8 1 4 3 4 8C2 3 -1 3 -2 6Z"/>`).join(''))
const vein = (x, y, r, k = 1) => at(x, y, r, k, '<path class="t" d="M0 0C6 -6 11 -13 19 -10C26 -12 32 -5 38 0C30 3 27 11 18 9C10 12 7 5 0 0Z"/><path d="M0 0Q19 -3 35 0M9 -1L15 -8M17 -2L24 -8M25 -1L30 -5M9 -1L14 6M17 -2L23 6M25 -1L30 3"/>')
const flower = (x, y, r, k) => at(x, y, r, k, [-64, -32, 0, 32, 64].map(q => `<path class="t" transform="rotate(${q})" d="M0 0C-3 -8-13 -17-6 -27C-3 -24-1 -30 0 -32C1 -30 3 -24 6 -27C13 -17 3 -8 0 0Z"/><path transform="rotate(${q})" d="M0 -4V-22M-2 -8Q-6 -15-4 -21M2 -8Q6 -15 4 -21"/>`).join('') + [-24, -8, 8, 24].map(q => `<g transform="rotate(${q})"><path d="M0 -6Q4 -24 0 -40"/><circle class="f" cy="-41" r="1.300"/></g>`).join('') + '<path class="t" d="M-6 0Q0 10 6 0Q0 -5-6 0Z"/>')
const art = (h, d) => `<svg class="fine" viewBox="-12 -2 344 ${h}" aria-hidden="true">${d}</svg>`
const rays = [-160, -148, -132, -116, -100, -82, -66, -48, -34, -20].map((q, i) => at(176, 55, q, 1, `<path class="f" d="M16 -1.500L${i % 2 ? 40 : 54} 0L16 1.500Z"/>`)).join('')

const ART = {
  baroque: [
    twin(62, '<path d="M160 50C130 50 128 22 100 22C70 22 62 52 38 50C16 48 16 20 36 20C50 20 52 38 40 38C33 38 32 30 38 29M100 22C112 4 140 8 142 24C143 34 130 34 130 26M70 39C66 56 46 62 30 56M38 50C24 54 10 46 4 32"/><path class="t" d="M160 4C150 18 140 24 146 34C151 42 158 40 160 50ZM84 26C82 14 70 10 62 14C72 16 70 30 84 26Z"/><circle class="f" cx="118" cy="40" r="2.500"/>'),
    twin(34, '<path d="M160 10C146 10 142 28 124 26C110 24 112 10 122 12C129 14 126 21 121 19M124 26C90 30 66 4 20 14"/><path class="t" d="M160 10L153 20L160 32Z"/><circle class="f" cx="14" cy="15" r="2.500"/>')],
  gothic: [
    art(112, rays + curl(64, 46, 190, .8) + curl(112, 70, 20, 1) + curl(218, 72, 150, .9) + curl(266, 62, -30, .55) + curl(158, 88, 80, .6) + vein(128, 66, 40, .8) + vein(206, 64, 130, .8) + vein(244, 54, -10, .9)
      + '<circle cx="176" cy="55" r="15"/><path d="M82 55C110 20 140 88 176 70S240 30 300 48M70 55C90 90 120 40 150 40"/><g style="fill:#1a0a10"><path d="M80 51H276L312 55L276 59H80Z"/><path d="M76 28Q84 55 76 84Q72 55 76 28ZM34 51H72V59H34Z"/><circle cx="26" cy="55" r="8"/></g><circle class="f" cx="26" cy="55" r="3.500"/><circle class="f" cx="76" cy="26" r="2"/><circle class="f" cx="76" cy="86" r="2"/><path d="M40 51l5 8M48 51l5 8M56 51l5 8M64 51l5 8M86 55H270M100 55q6 -4 12 0t12 0t12 0t12 0"/>'),
    art(34, '<path d="M24 12H296M60 16H260"/>' + curl(142, 16, 0, .5) + at(320, 0, 0, 1, `<g transform="scale(-1 1)">${curl(142, 16, 0, .5)}</g>`) + '<path class="f" d="M160 4L167 14L160 30L153 14Z"/>')],
  botanic: [
    art(142, '<path d="M14 122C28 66 84 42 160 40S272 44 300 104M20 118C40 76 90 52 160 47M58 68C40 48 22 52 16 40M250 60C272 40 296 46 306 34M110 44C104 20 84 16 76 20M210 43C218 20 236 14 248 18"/>'
      + [[26, 96, 190], [30, 88, -20], [52, 72, 130], [66, 62, -60], [96, 49, 110], [126, 43, -130], [134, 42, 55], [186, 41, 125], [200, 43, -55], [236, 52, 70], [252, 58, -90], [282, 78, 20], [288, 86, 150]].map(([x, y, r]) => vein(x, y, r)).join('')
      + flower(74, 58, -35, .9) + flower(160, 44, 0, 1.050) + flower(246, 56, 35, .9) + flower(300, 104, 160, .7) + flower(18, 40, -20, .55) + curl(108, 66, 100, .45) + curl(214, 66, 60, .45)),
    art(20, '<path d="M84 10H146M174 10H236M100 14H140M180 14H220"/>' + vein(150, 10, 180, .5) + vein(170, 10, 0, .5) + '<path class="f" d="M160 3L166 10L160 17L154 10Z"/>')],
  scifi: [
    '<svg class="fine" viewBox="0 0 320 24" aria-hidden="true"><path d="M2 20H60L74 6H200M262 6H318"/><path class="f" d="M208 2h8l-8 8h-8zM224 2h8l-8 8h-8zM240 2h8l-8 8h-8z"/><circle cx="318" cy="6" r="2"/></svg>',
    '<svg class="fine" viewBox="0 0 320 24" aria-hidden="true"><path d="M2 4H120L134 18H286"/><circle cx="300" cy="18" r="5"/><path d="M300 9v4M300 23v1M291 18h4M305 18h5"/><path class="f" d="M2 12h50v4H2zM58 12h6v4h-6zM70 12h6v4h-6z"/></svg>']
}
const roman = n => { let v = +n, out = ''; if (!(v > 0 && v < 4000)) return n; for (const [k, x] of [['M', 1000], ['CM', 900], ['D', 500], ['CD', 400], ['C', 100], ['XC', 90], ['L', 50], ['XL', 40], ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]]) while (v >= x) { out += k; v -= x } return out }

function heading(c, look) {
  if (!c || look === 'off') return ''
  const num = look === 'botanic' || look === 'gothic' ? roman(c.n) : c.n
  const text = `<small>Chapter ${esc(num)}</small><h2>${esc(c.title)}</h2>`
  const [top = '', bottom = ''] = ART[look] || []
  return `<div class="sib-ch ${look}">${top}${look === 'scifi' ? `<div class="hud">${text}</div>` : text}${bottom}</div>`
}

function themed(d, style, open, name) {
  const st = d.stats || []
  const crown = style === 'gothic'
    ? art(102, [0, 1].map(i => `<g${i ? ' transform="matrix(-1 0 0 1 320 0)"' : ''}><path d="M70 90C74 46 112 16 160 4M82 90C86 54 118 28 160 18M160 30C142 36 140 56 160 58M160 58C136 52 126 78 148 82C156 83 160 76 160 70"/>${curl(108, 64, 150, .9)}${curl(58, 76, 20, .6)}</g>`).join('') + '<circle cx="160" cy="44" r="6"/><circle class="f" cx="160" cy="44" r="2"/>')
    : style === 'botanic'
      ? art(70, [0, 1].map(i => `<g${i ? ' transform="matrix(-1 0 0 1 320 0)"' : ''}><path d="M4 68C20 30 70 12 150 30"/>${vein(20, 46, 200, .8)}${vein(52, 27, -40, .8)}${vein(78, 22, 60, .8)}${vein(112, 24, -55, .7)}${flower(34, 36, -40, .7)}${curl(124, 40, 90, .4)}</g>`).join('') + flower(160, 46, 0, .9))
      : ART.scifi[0]
  const sec = (t, v) => `<div class="sec"><b>${t}</b>${v}</div>`
  const meters = `<div class="st">${['Affection', 'Trust', 'Tension'].map((k, i) => `<div><small>${k} ${st[i] ?? '–'}</small><s><u style="width:${st[i] || 0}%"></u></s></div>`).join('')}</div>`
  return `${crown}<button class="th" data-open aria-expanded="${open}"><b>${esc(clock(d.time))}</b><span>${icon(d.weather, d.time)} ${esc(temp(d.weather))}</span><small>${esc(d.place)} · ${esc(d.date)}</small></button>${meters}<small>${esc(d.bond)}</small>`
    + (open ? sec(esc(d.user || 'User'), esc(d.mine)) + sec(esc(name), `<div class="dim">${esc(d.mood)}</div>${esc(d.theirs)}`) + sec('Thought', `<em>“${esc(d.thought)}”</em>`) : '') + ART[style][1]
}

function render(d, style, open, tab, name) {
  if (['gothic', 'botanic', 'scifi'].includes(style)) return `<div class="sib themed ${style}">${themed(d, style, open, name)}</div>`
  if (['signal', 'horizon', 'orbit', 'lock', 'island', 'heart', 'dash'].includes(style)) return `<div class="sib ${style}">${special(d, style, open, tab, name)}</div>`
  const rows = [
    [esc(d.user || 'User'), esc(d.mine)],
    [esc(name), `<div class="dim">${esc(d.mood)}</div>${esc(d.theirs)}`],
    ['Bond', `<div class="dim">${esc(d.bond)}</div><em>“${esc(d.thought)}”</em>`]]
  const head = `<button class="head" data-open aria-expanded="${open}"><span class="time">${esc(clock(d.time))}</span>
    <span class="sum">${icon(d.weather, d.time)} ${esc(temp(d.weather))}<small>${esc(d.place)}, ${esc(d.date)}</small></span><span>${open ? '−' : '+'}</span></button>`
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
  let breaks = true
  try { breaks = localStorage.getItem('sib-breaks') !== 'off' } catch {}
  let flags = { where: true, on: true, day: true, knows: true, missed: true, fib: true, dots: true, open: true, npc: true, npcOpen: false, foot: true, skin: 'ticket' }
  try { flags = { ...flags, ...JSON.parse(localStorage.getItem('sib-flags') || '{}') } } catch {}
  const dated = d => flags.day ? { ...d, date: weekday(d.date) } : d
  const switches = () => `<div class="sib-pick">${Object.entries({ on: 'Meanwhile', where: 'Where', npc: 'NPCs', knows: 'Knows', missed: 'Missed', fib: 'Fibs', dots: 'Moons' }).map(([k, v]) => `<button data-flip="${k}" aria-pressed="${flags[k]}">${v} ${flags[k] ? 'on' : 'off'}</button>`).join('')}</div>`
  const flip = (k, v) => `<button data-flip="${k}" aria-pressed="${flags[k]}">${v} ${flags[k] ? 'on' : 'off'}</button>`
  const sendAg = () => ctx.sendToBackend({ type: 'agendas', on: flags.foot && flags.on, npc: flags.foot && flags.npc })
  sendAg()
  const sendBreaks = () => ctx.sendToBackend({ type: 'breaks', on: breaks })
  sendBreaks()
  const SETS = { gothic: 'Gothic', botanic: 'Botanical', scifi: 'Sci-fi' }
  const pickSets = () => `<small>One-tap sets</small><div class="sib-pick">${Object.entries(SETS).map(([k, v]) => `<button data-set="${k}" aria-pressed="${k === style && k === chapter && breaks}">${v}</button>`).join('')}</div>`
  const pickBreaks = () => `<small>Scene breaks</small><div class="sib-pick">${[['on', 'On'], ['off', 'Off']].map(([k, v]) => `<button data-breaks="${k}" aria-pressed="${(k === 'on') === breaks}">${v}</button>`).join('')}</div>`
  for (const k in units) try { const v = localStorage.getItem('sib-' + k); if (v) units[k] = v } catch {}
  const pickUnits = () => [['Time', 'clock', [['24', '24-hour'], ['12', 'AM / PM']]], ['Temperature', 'temp', [['C', '°C'], ['F', '°F']]]]
    .map(([label, k, opts]) => `<small>${label}</small><div class="sib-pick">${opts.map(([v, text]) => `<button data-unit="${k}:${v}" aria-pressed="${units[k] === v}">${text}</button>`).join('')}</div>`).join('')
  const save = (k, v) => { try { localStorage.setItem(k, v) } catch {} }
  let opened = new Set()
  try { user = localStorage.getItem('sib-user') || ''; opened = new Set(JSON.parse(localStorage.getItem('sib-open') || '[]')) } catch {}
  try { const s = localStorage.getItem('sib-style'); if (STYLES[s]) style = s } catch {}
  const removeStyle = ctx.dom.addStyle(CSS)

  const draw = b => { if (b.el) b.el.innerHTML = heading(b.chapter, chapter) + (b.data ? render(dated(b.data), style, b.open, b.tab, b.name) : ''); if (b.foot) b.foot.innerHTML = agendas(b.agendas, flags, b.npcs) }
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
  // replies built from other HTML may have no paragraphs at all: take anything with its own text
  function loose(bubble) {
    const thinking = p => { for (let el = p; el && el !== bubble; el = el.parentElement) if (/reason|think|thought/i.test([...el.attributes].map(a => a.value).join(' '))) return true; return false }
    return [...bubble.querySelectorAll('*')].filter(el =>
      !el.closest('[data-sib],[data-sib-hidden],style,script') && !thinking(el) &&
      (el.matches('iframe,img,svg') || [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())))
  }
  // never put our cards inside someone else's HTML box, where they can be clipped or collapsed
  function outside(el, bubble) {
    while (el.parentElement && el.parentElement !== bubble && el.parentElement.matches('[style],details,summary,table,thead,tbody,tr,td,th,figure,center,ul,ol,li,blockquote')) el = el.parentElement
    return el
  }
  // the reply's outer edges: our cards go around the whole thing, never between pieces of someone's HTML
  function edges(bubble, list) {
    let box = list[0].parentElement
    while (box !== bubble && !list.every(el => box.contains(el))) box = box.parentElement
    // climb out of anyone else's HTML
    for (let el = box; el && el !== bubble; el = el.parentElement)
      if (el.matches('[style*="max-width"],[style*="background"],[style*="border"],table,details,figure,blockquote,ul,ol')) box = el.parentElement
    const kids = [...box.children].filter(k => !k.matches('[data-sib],style,script') && !/reason|think|thought/i.test([...k.attributes].map(a => a.value).join(' ')) && (k.textContent.trim() || k.shadowRoot || k.matches('img,iframe,svg') || k.querySelector('img,iframe,svg')))
    return [kids[0] || list[0], kids.at(-1) || list.at(-1)]
  }
  // Lumiverse redraws what is inside the content element, so anything we add in there shifts its HTML around
  function contentOf(bubble, list) {
    // themes have their own paragraphs in the header, so anchor on the Thought box and the longest paragraph
    const toggle = [...bubble.querySelectorAll('*')].filter(el => !el.closest('[data-sib],p') && /^\s*(thought for|thinking|reasoning)\b/i.test(el.textContent) && el.textContent.trim().length < 40).pop()
    const follows = el => !toggle || (toggle.compareDocumentPosition(el) & 4 && !toggle.contains(el))
    const reply = list.filter(follows)
    const main = reply.reduce((a, b) => b.matches('p') && b.textContent.length > (a?.textContent.length || 0) ? b : a, null) || reply[0]
    if (toggle && main) {
      let box = toggle
      while (box !== bubble && !box.contains(main)) box = box.parentElement
      const kids = [...box.children].filter(k => !k.matches('[data-sib]'))
      const thought = kids.find(k => k.contains(toggle))
      const end = kids.filter(k => k !== thought && reply.some(el => k === el || k.contains(el))).pop()
      if (thought && end) return [thought, end, true]
    }
    // "chrome" is everything on the card that is not the reply: reasoning box, avatar, name, buttons
    const chrome = el => /reason|think|thought/i.test([...el.attributes].map(a => a.value).join(' ')) || el.matches('[data-part="header"],[data-part="avatar"],[data-part="meta"],[data-part="actions"]') ||
      [el, ...el.querySelectorAll('img')].some(i => i.matches('img') && !i.closest('p,table,div[style*="background"],div[style*="border"],div[style*="max-width"]'))
    // the outermost box around the text that holds no chrome; our cards go right before and after it
    const rootOf = el => {
      while (el.parentElement && el.parentElement !== bubble && ![...el.parentElement.children].some(k => k !== el && !k.matches('[data-sib]') && chrome(k))) el = el.parentElement
      return el
    }
    const top = rootOf(main || list[0])
    return [top, rootOf(list.at(-1))]
  }
  const customHtml = bubble => [...bubble.querySelectorAll('[data-part="content"] *, div, table')].some(el => !el.closest('[data-sib]') && (el.shadowRoot || el.matches('table,div[style*="background"],div[style*="max-width"],div[style*="border"]')))
  // an HTML chapter heading written by an older prompt: the board goes right under it
  const isHeading = el => {
    const root = el.shadowRoot || el
    return /^\s*chapter\s*\d+/i.test(root.textContent) && (el.matches('h1,h2,h3') || !!root.querySelector?.('h1,h2,h3') || root.textContent.trim().length < 80)
  }
  // swaps the plain * * * (or ---) between scenes for an ornament that matches the chapter look
  const opts = { brk: 'match', end: 'off', drop: 'off' }
  for (const k in opts) try { const v = localStorage.getItem('sib-' + k); if (v) opts[k] = v } catch {}
  const brkLook = () => opts.brk === 'match' ? chapter : opts.brk
  // drop cap on the first narration paragraph, and the ending under the last block
  function extras(bubble) {
    const list = blocks(bubble).filter(el => !el.hasAttribute('data-sib-hidden'))
    const first = opts.drop === 'on' ? list.find(el => el.matches('p') && !el.closest('div[style] div[style]') && /^[A-Za-z]/.test(el.textContent.trim()) && el.textContent.trim().length > 60) : null
    bubble.querySelectorAll('[data-sib-drop]').forEach(el => { if (el !== first) el.removeAttribute('data-sib-drop') })
    const kind = chapter === 'gothic' ? 'gothic' : 'serif'
    if (first && first.getAttribute('data-sib-drop') !== kind) first.setAttribute('data-sib-drop', kind)
    const last = list.filter(el => !list.some(o => o !== el && o.contains(el))).pop()
    const old = bubble.querySelector('.sib-end'), look = brkLook()
    const after = last && contentOf(bubble, list)[1]
    if (opts.end === 'on' && last && old && after.nextElementSibling === old && old.dataset.look === look) return
    old?.remove()
    if (opts.end !== 'on' || !last) return
    const x = document.createElement('div')
    x.className = `sib-ch sib-brk sib-end ${ART[look] ? look : ''}`
    x.setAttribute('data-sib', ''); x.dataset.look = look
    x.innerHTML = (ART[look]?.[1] || '◇ ◆ ◇') + '<small>To be continued</small>'
    after.after(x)
  }
  function sceneBreaks(bubble) {
    const want = breaks ? brkLook() : ''
    bubble.querySelectorAll('.sib-brk:not(.sib-end)').forEach(x => {
      const old = x.nextElementSibling
      if (x.dataset.look === want && old?.hasAttribute('data-sib-hidden')) return
      old?.removeAttribute('data-sib-hidden'); x.remove()
    })
    if (!breaks || customHtml(bubble)) return
    for (const el of blocks(bubble)) {
      if (el.closest('[style]:not([data-message-id]) [style]')) continue
      if (!(el.matches('hr') || (el.matches('p') && /^\s*([*◇◆⁂~]\s*){3,}$/.test(el.textContent)))) continue
      if (el.hasAttribute('data-sib-hidden')) continue
      const x = document.createElement('div')
      const look = brkLook()
      x.className = `sib-ch sib-brk ${ART[look] ? look : ''}`
      x.setAttribute('data-sib', ''); x.dataset.look = look
      x.innerHTML = ART[look]?.[1] || '◇ ◆ ◇'
      el.setAttribute('data-sib-hidden', ''); el.before(x)
    }
  }
  let toc = { list: null }, jumping = 0
  const askList = () => { const c = ctx.getActiveChat?.(); if (c?.chatId) ctx.sendToBackend({ type: 'list', chatId: c.chatId }) }
  const chips = (label, k, list) => `<small>${label}</small><div class="sib-pick">${list.map(([v, t]) => `<button data-opt="${k}:${v}" aria-pressed="${opts[k] === v}">${t}</button>`).join('')}</div>`
  const pickExtras = () => chips('Break style', 'brk', [['match', 'Match chapter'], ['simple', 'Simple'], ['baroque', 'Baroque'], ['gothic', 'Gothic'], ['botanic', 'Botanical'], ['scifi', 'Sci-fi']])
    + chips('Chapter ending', 'end', [['on', 'On'], ['off', 'Off']]) + chips('Drop cap', 'drop', [['on', 'On'], ['off', 'Off']])
  const pickToc = () => `<small>Chapters</small><div class="sib-pick"><button data-toc>Refresh list</button></div>` + (
    toc.error ? `<p>Couldn't read the chat. Allow the chat permission for this extension, then refresh.<br><small>${esc(toc.error)}</small></p>`
    : !toc.list ? '' : !toc.list.length ? '<p>No chapters in this chat yet.</p>'
    : `<div class="sib-toc">${toc.list.map(c => `<button data-jump="${esc(c.id)}"><small>${esc(c.n)}</small> ${esc(c.title)}</button>`).join('')}</div>`)
  // messages far away aren't on the page yet, so scroll toward the target until it appears
  async function jump(id) {
    const run = ++jumping, target = toc.ids.indexOf(id)
    for (let step = 0; step < 300 && run === jumping; step++) {
      const el = ctx.dom.findMessageElement(id)
      if (el) return el.scrollIntoView({ block: 'start', behavior: 'smooth' })
      const shown = [...document.querySelectorAll('[data-message-id]')]
      let box = shown[0]?.parentElement
      while (box && !(box.scrollHeight > box.clientHeight + 5 && /auto|scroll/.test(getComputedStyle(box).overflowY))) box = box.parentElement
      if (!box) return
      const first = toc.ids.indexOf(shown[0].getAttribute('data-message-id'))
      box.scrollBy(0, (target < first ? -1 : 1) * box.clientHeight * .8)
      await new Promise(r => setTimeout(r, 120))
    }
  }
  function mount(id, b) {
    if (generating && id === ctx.messages.getLatestMessageId()) return
    const bubble = ctx.dom.findMessageElement(id)
    if (!bubble) return
    sceneBreaks(bubble)
    extras(bubble)
    let list = blocks(bubble).filter(el => !el.hasAttribute('data-sib-hidden'))
    if (!list.length) list = loose(bubble)
    // nothing rendered yet: wait for the next change instead of dropping to the bottom
    if (!list.length) return
    const [top, bottom, below] = contentOf(bubble, list)
    // drop leftover copies from before an edit
    bubble.querySelectorAll('[data-sib-card]').forEach(x => { if (x !== b.el && x !== b.foot) x.remove() })
    const fresh = !b.el
    if (fresh) {
      b.el = document.createElement('div')
      b.el.setAttribute('data-sib', ''); b.el.setAttribute('data-sib-card', '')
      b.el.addEventListener('click', e => {
        const s = e.target.closest('.sib-npc summary')
        if (s) { flags.npcOpen = !s.parentElement.open; save('sib-flags', JSON.stringify(flags)); e.stopPropagation(); return }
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
    if (!b.foot) {
      b.foot = document.createElement('div')
      b.foot.setAttribute('data-sib', ''); b.foot.setAttribute('data-sib-card', '')
      b.foot.addEventListener('click', e => {
        e.stopPropagation()
        if (!e.target.closest('summary')) return
        flags.open = !e.target.closest('details').open
        save('sib-flags', JSON.stringify(flags))
      })
      draw(b)
    }
    const ending = bubble.querySelector('.sib-end')
    const end = ending && bottom.nextElementSibling === ending ? ending : bottom
    if (end.nextElementSibling !== b.foot) end.after(b.foot)
    // re-check the position every time, so a board that landed wrong gets moved
    if ((below ? top.nextElementSibling : top.previousElementSibling) !== b.el) top[below ? 'after' : 'before'](b.el)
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
  let layout = 'drop', sec = ''
  try { layout = localStorage.getItem('sib-layout') || layout } catch {}
  const chipsFor = (map, key, current) => `<div class="sib-pick">${Object.entries(map).map(([k, v]) => `<button data-${key}="${k}" aria-pressed="${k === current}">${v}</button>`).join('')}</div>`
  let hidden = []
  try { hidden = (localStorage.getItem('sib-hidden') || '').split(',').filter(Boolean) } catch {}
  function sample_page() {
    const look = brkLook(), orn = `<div class="sib-ch sib-brk ${ART[look] ? look : ''}">${ART[look]?.[1] || '◇ ◆ ◇'}`
    const drop = opts.drop === 'on' ? ` data-sib-drop="${chapter === 'gothic' ? 'gothic' : 'serif'}"` : ''
    return `<small>Preview</small><div class="sib-page">${heading({ n: 6, title: 'The Grocery Challenge' }, chapter)}<p${drop}>The rain had not let up since noon, and the kettle was already on its second round.</p>${breaks ? orn + '</div>' : ''}<p>Later, the list was still on the counter.</p>${opts.end === 'on' ? orn.replace('sib-brk', 'sib-brk sib-end') + '<small>To be continued</small></div>' : ''}</div>`
  }
  function panel() {
    const last = [...boards.values()].filter(b => b.data).pop()
    const sections = [
      ['Theme', () => pickSets() + '<small>Colour</small>' + swatches()],
      ['Board', () => chipsFor(STYLES, 'style', style) + render(dated(last?.data || sample), style, previewOpen, previewTab, last?.name || 'Kai') + `<div class="sib-pick">${flip('day', 'Weekday')}</div><small>Bottom ticket</small><div class="sib-pick">${flip('foot', 'Ticket')}</div>` + (flags.foot ? '<small>Ticket style</small>' + chipsFor({ ticket: 'Punched ticket', glass: 'Liquid glass', scifi: 'Sci-fi glass' }, 'skin', flags.skin) + '<small>Show on ticket</small>' + switches() + agendas(last?.agendas || 'Kai | Buying milk | 1/3 | She is home | The list changed | Says he is at work | Corner shop', flags, last?.npcs || 'Noa | calm, curious | Green cardigan, jeans') : '')],
      ['Chapter', () => '<small>Heading</small>' + chipsFor(CHAPTERS, 'chapter', chapter) + pickBreaks() + pickExtras() + sample_page()],
      ['Units', () => pickUnits()],
      ['Story', () => pickToc()],
      ['Menu', () => '<small>Menu style</small>' + chipsFor({ drop: 'Drop-down', pillar: 'Pillars', flat: 'All open' }, 'layout', layout)
        + '<small>Show in menu (tap to hide)</small><div class="sib-pick">' + ['Theme', 'Board', 'Chapter', 'Units', 'Story'].map(n => `<button data-show="${n}" aria-pressed="${!hidden.includes(n)}">${n}</button>`).join('') + '</div>']
    ].filter(x => !hidden.includes(x[0]))
    const num = i => String(i + 1).padStart(2, '0')
    const head = ([name], i) => `<button class="sib-sec" data-sec="${name}" aria-expanded="${sec === name}"><i>${num(i)}</i><span>${name}</span></button>`
    let body
    if (layout === 'pillar') body = `<div class="sib-pillars">${sections.map(head).join('')}</div>` + (sections.filter(x => x[0] === sec).map(x => `<div class="sib-body">${x[1]()}</div>`)[0] || '')
    else if (layout === 'flat') body = sections.map(([name, content]) => `<div class="sib-body"><h4>${name}</h4>${content()}</div>`).join('')
    else body = sections.map((x, i) => `<div class="sib-row">${head(x, i)}${sec === x[0] ? `<div class="sib-body">${x[1]()}</div>` : ''}</div>`).join('')
    return `<div class="sib-panel">${body}</div>`
  }
  function pick(e) {
    e.stopPropagation()
    const t = e.target.closest('button')
    if (t && 'colour' in t.dataset) { setColour(t.dataset.colour); paint() }
    else if (t?.dataset.sec) { sec = sec === t.dataset.sec ? '' : t.dataset.sec; if (sec === 'Story') askList(); paint() }
    else if (t?.dataset.show) { const n = t.dataset.show; hidden = hidden.includes(n) ? hidden.filter(x => x !== n) : [...hidden, n]; save('sib-hidden', hidden.join(',')); paint() }
    else if (t?.dataset.layout) { layout = t.dataset.layout; save('sib-layout', layout); paint() }
    else if (t?.dataset.skin) { flags.skin = t.dataset.skin; save('sib-flags', JSON.stringify(flags)); boards.forEach(draw); paint() }
    else if (t?.dataset.flip) { const k = t.dataset.flip; flags[k] = !flags[k]; if (k === 'npc') sendAg(); save('sib-flags', JSON.stringify(flags)); sendAg(); boards.forEach(draw); later(); paint() }
    else if (t?.dataset.opt) { const [k, v] = t.dataset.opt.split(':'); opts[k] = v; save('sib-' + k, v); boards.forEach(draw); later(); paint() }
    else if (t && 'toc' in t.dataset) askList()
    else if (t?.dataset.jump) jump(t.dataset.jump)
    else if (t?.dataset.breaks) { breaks = t.dataset.breaks === 'on'; save('sib-breaks', t.dataset.breaks); sendBreaks(); boards.forEach(draw); later(); paint() }
    else if (t?.dataset.set) { const k = t.dataset.set; chapter = k; breaks = true; save('sib-chapter', k); save('sib-breaks', 'on'); sendChapter(); sendBreaks(); setStyle(k); boards.forEach(draw); later(); paint() }
    else if (t?.dataset.unit) { const [k, v] = t.dataset.unit.split(':'); units[k] = v; save('sib-' + k, v); boards.forEach(draw); paint() }
    else if (t?.dataset.chapter) { chapter = t.dataset.chapter; save('sib-chapter', chapter); sendChapter(); boards.forEach(draw); later(); paint() }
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
  btn.addEventListener('click', e => { e.stopPropagation(); askName(); menu.hidden = !menu.hidden; if (!menu.hidden) askList(); paint() })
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
    askList()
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
  const offAg = ctx.messages.registerTagInterceptor({ tagName: 'agendas', removeFromMessage: true }, p => {
    if (p.isUser || !p.messageId) return
    const b = boards.get(p.messageId) || { open: opened.has(p.messageId), tab: 1 }
    const changed = b.agendas !== p.content.trim()
    b.agendas = p.content.trim()
    boards.set(p.messageId, b)
    if (b.el && changed) draw(b)
    later()
  })
  const offNpc = ctx.messages.registerTagInterceptor({ tagName: 'npcs', removeFromMessage: true }, p => {
    if (p.isUser || !p.messageId) return
    const b = boards.get(p.messageId) || { open: opened.has(p.messageId), tab: 1 }
    const changed = b.npcs !== p.content.trim()
    b.npcs = p.content.trim()
    boards.set(p.messageId, b)
    if (b.el && changed) draw(b)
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
    if (m?.type === 'list') { toc = m; paint(); return }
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
  const done = () => { generating = false; clearTimeout(stuck); later(400); setTimeout(later, 1500); setTimeout(askList, 1000) }
  const gen = [ctx.events.on('GENERATION_STARTED', () => { generating = true; clearTimeout(stuck); stuck = setTimeout(done, 180000) }),
    ctx.events.on('GENERATION_ENDED', done), ctx.events.on('GENERATION_STOPPED', done)]
  askName()
  const watch = new MutationObserver(() => later())
  watch.observe(document.body, { childList: true, subtree: true })

  return () => { off(); offAg(); offNpc(); offChapter(); offName?.(); gen.forEach(f => f?.()); clearTimeout(pending); clearTimeout(stuck); boards.forEach(b => { b.el?.remove(); b.foot?.remove() }); document.removeEventListener('click', recheck, true); watch.disconnect(); removeStyle(); tab?.destroy(); clearInterval(timer); btn.remove(); menu.remove(); document.removeEventListener('click', close); ctx.dom.cleanup() }
}
