// Appearance only. This module must not touch appointment records,
// logged-in accounts, payments, or any existing request handlers.
const themeStyle = `<style id="santino-theme-style">
.theme-row{display:flex;justify-content:flex-end;align-items:center;padding:4px 17px 8px;gap:8px}
.theme-control{display:inline-flex;align-items:center;flex-wrap:nowrap;gap:7px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--white);padding:4px 12px;min-height:44px;max-width:100%}
.theme-control svg{width:17px;height:17px;flex:none;color:var(--lime)}
.theme-control>span{font-size:.86rem;font-weight:600}
#santino-theme-select{border:0;background:transparent;color:inherit;font:600 .9rem/1.35 var(--sans);min-height:36px;max-width:100%;cursor:pointer}
#santino-theme-select:focus-visible{outline:2px solid var(--lime);outline-offset:2px;border-radius:6px}
#santino-theme-select option{background:var(--card);color:var(--white)}
html[data-santino-theme="light"]{
  color-scheme:light;
  --bg:#d9dddf;--outer:#cdd2d4;--card:#e5e8ea;--field:#dfe3e5;--selected:#eaf5d1;--line:#b7bfc2;--soft-line:#c3cace;--hover:#d3d8da;
  --lime:#365600;--white:#182013;--muted:#4e5947;
  --highlight:#c8ff3d;--outline:#668b16;--primary-text:#141a09;
}
html[data-santino-theme="light"] .shell{box-shadow:0 14px 50px #18201315}
/* The original photographic header remains deliberately cinematic; the
   light gradient below it and the visible selector give the panel its mode. */
/* Match the customer panel's light photographic fade and dark readable headings. */
html[data-santino-theme="light"] .hero{color:#182013}
html[data-santino-theme="light"] .hero::after{background:linear-gradient(180deg,#d9dddf33 0%,#d9dddf80 42%,#d9dddff2 85%,#d9dddf 100%)}
html[data-santino-theme="light"] .hero h1{color:#182013;text-shadow:none}
html[data-santino-theme="light"] :is(.hero h1 span,.hero .kicker){color:#466500;text-shadow:none}
html[data-santino-theme="light"] .hero .sub{color:#4e5947;text-shadow:none}

html[data-santino-theme="light"] .live{background:var(--field);border-color:#b1c88e;color:#365600}
html[data-santino-theme="light"] .live[data-state="offline"],html[data-santino-theme="light"] .live[data-state="error"]{color:#922f25;border-color:#cf9a90;background:#fce7e3}
html[data-santino-theme="light"] .live[data-state="offline"]::before,html[data-santino-theme="light"] .live[data-state="error"]::before{background:#ad3e30}
html[data-santino-theme="light"] .live[data-state="poll"],html[data-santino-theme="light"] .live[data-state="connecting"]{color:#764a00;border-color:#ccaa63;background:#fff1d5}
html[data-santino-theme="light"] .live[data-state="poll"]::before,html[data-santino-theme="light"] .live[data-state="connecting"]::before{background:#a16f12}
html[data-santino-theme="light"] .metric.wide,html[data-santino-theme="light"] .next-card{background:radial-gradient(ellipse at 90% 0%,#eff8df,var(--card) 68%);border-color:#9cb76f;box-shadow:0 10px 26px #1820130e}
html[data-santino-theme="light"] .btn.primary{background:#c8ff3d;color:#141a09;border-color:#9cbd33;box-shadow:0 5px 20px #9cbd3320}
html[data-santino-theme="light"] .tab[aria-pressed="true"],html[data-santino-theme="light"] .btn.active{background:#eaf5d1;color:#365600;border-color:#668b16;box-shadow:inset 0 0 0 1px #668b1618}
html[data-santino-theme="light"] .btn.danger{background:#fce7e3;color:#8b241a;border-color:#cf9a90}
@media(hover:hover){html[data-santino-theme="light"] :is(.btn:not(.primary,.active,.danger),.tab:not([aria-pressed="true"]),.chip-btn,.sai-chip,.sai-tool,.sai-mode,.sai-msg-actions button:not([aria-pressed="true"])):hover{background:var(--hover)}}
html[data-santino-theme="light"] .control input::placeholder{color:#465143}
html[data-santino-theme="light"] .control input:focus,html[data-santino-theme="light"] .control select:focus{border-color:#668b16;box-shadow:0 0 0 3px #668b1620}
html[data-santino-theme="light"] .control select option{background:var(--card);color:#182013}
html[data-santino-theme="light"] .slot-photo,html[data-santino-theme="light"] .rank-row img{border-color:#b1c88e}
html[data-santino-theme="light"] .state{color:#365600;background:#eaf5d1;border-color:#9cb76f}
html[data-santino-theme="light"] .state[data-status="pending"]{color:#764a00;background:#fff1d5;border-color:#ccaa63}
html[data-santino-theme="light"] :is(.state[data-status="cancelled"],.state[data-status="absent"],.state[data-status="expired"]){color:#8b241a;background:#fce7e3;border-color:#cf9a90}
html[data-santino-theme="light"] .state[data-status="done"]{color:#225d36;background:#e7f5e9;border-color:#acd1b0}
html[data-santino-theme="light"] :is(.avatar,.photo-preview){background:#eaf5d1;color:#365600;border-color:#9cb76f}
html[data-santino-theme="light"] .empty{border-color:var(--soft-line)}
html[data-santino-theme="light"] .msg{color:#764a00;background:#fff1d5;border-color:#ccaa63}
html[data-santino-theme="light"] .msg.good{color:#365600;background:#eaf5d1;border-color:#b1c88e}
html[data-santino-theme="light"] .msg.bad{color:#8b241a;background:#fce7e3;border-color:#cf9a90}
html[data-santino-theme="light"] :is(.notice,.photo-help){color:#4e5947}
html[data-santino-theme="light"] .photo-picker::file-selector-button{border-color:#668b16;background:#eaf5d1;color:#365600}
html[data-santino-theme="light"] .progress-track{background:var(--soft-line)}
html[data-santino-theme="light"] .progress-fill{background:linear-gradient(90deg,#668b16,#a8d426)}
html[data-santino-theme="light"] .metric.updated{animation-name:santino-light-metric-update}
html[data-santino-theme="light"] .slot.new-update{animation-name:santino-light-new-turn;border-color:#668b16}
@keyframes santino-light-metric-update{0%{background-color:#eaf5d1;box-shadow:0 0 15px #9cbd3340}100%{box-shadow:none}}
@keyframes santino-light-new-turn{from{box-shadow:0 0 0 0 #9cbd3355;background:#eaf5d1}to{box-shadow:0 0 0 12px #c8ff3d00}}
html[data-santino-theme="light"] .sai{--ai-lime:#466500;--ai-line:#b1c88e;background:radial-gradient(ellipse at 100% 0%,#eaf5d1,transparent 48%),var(--card);color:#182013;box-shadow:0 12px 24px #18201310}
html[data-santino-theme="light"] :is(.sai-mark,.sai-msg.mine,.sai-params,.sai-facts){background:#eaf5d1;border-color:#b1c88e;color:#26331a}
html[data-santino-theme="light"] .sai-mark{box-shadow:none}
html[data-santino-theme="light"] .sai-mark::after{background:#668b16;box-shadow:0 0 0 3px var(--card)}
html[data-santino-theme="light"] :is(.sai-arrow,.sai-library,.sai-msg,.sai-chip,.sai-reserve,.sai-mode,.sai-cat,.sai-tool,.sai-aux button,.sai-msg-actions button){background:var(--field);border-color:var(--line);color:#182013}
html[data-santino-theme="light"] :is(.sai-context,.sai-tag,.sai-meta,.sai-wait,.sai-disclaimer,.sai-status,.sai-quota,.sai-params p,.sai-field,.sai-compose-meta,.sai-no-results,.sai-factnote){color:#4e5947}
html[data-santino-theme="light"] :is(.sai-library-toggle,.sai-library-toggle span,.sai-tool small,.sai-facts summary,.sai-factrow b,.sai-model-badge,.sai-copy-status,.sai-overline){color:#365600}
html[data-santino-theme="light"] .sai-clear{background:transparent;color:#365600}
html[data-santino-theme="light"] :is(.sai-input,.sai-search,.sai-field input,.sai-field select){background:var(--card);color:#182013;border-color:var(--line)}
html[data-santino-theme="light"] :is(.sai-input,.sai-search)::placeholder{color:#465143}
html[data-santino-theme="light"] .sai-send,html[data-santino-theme="light"] .sai-cat[aria-pressed=true]{background:#c8ff3d;color:#141a09;border-color:#9cbd33}
html[data-santino-theme="light"] :is(.sai-chip,.sai-clear,.sai-reserve):active{background:#eaf5d1}
html[data-santino-theme="light"] .sai-msg-actions button[aria-pressed=true]{background:#eaf5d1;color:#365600;border-color:#668b16}
html[data-santino-theme="light"] .sai-stop{color:#764a00!important;border-color:#ccaa63!important;background:#fff1d5}
html[data-santino-theme="light"] .sai-status::before{background:#668b16;box-shadow:none}
html[data-santino-theme="light"] .sai-status[data-state=offline]{color:#922f25}
html[data-santino-theme="light"] .sai-status[data-state=offline]::before{background:#ad3e30}
html[data-santino-theme="light"] .mp-row-badge,html[data-santino-theme="light"] .mp-row-badge[data-state=paid]{color:#365600;background:#eaf5d1;border-color:#b1c88e}
html[data-santino-theme="light"] :is(.mp-row-badge[data-state=review],.mp-row-badge[data-state=refunded],.mp-row-badge[data-state=charged_back]){color:#764a00;background:#fff1d5;border-color:#ccaa63}
html[data-santino-theme="light"] .mp-panel-alert{background:#fff1d5;border-color:#ccaa63}
html[data-santino-theme="light"] .mp-panel-alert :is(p,h3){color:#764a00}
html[data-santino-theme="light"] .mp-panel-alert article{border-color:#d9be83}
@media(max-width:350px){.theme-row{padding-inline:11px}.theme-control{max-width:100%}}

/* Keep primary actions distinct from the surface in both themes. */
.btn.primary{border:2px solid #111;box-shadow:none}
html[data-santino-theme="light"] .btn.primary{border-color:#111}
html[data-santino-theme="light"] :is(.control input,.control select,.tab,.btn:not(.primary,.danger),.chip-btn){border-color:#687277}
html[data-santino-theme="light"] :is(.tab[aria-pressed="true"],.btn.active){border-color:#365600}
html[data-santino-theme="light"] :is(button,a,input,select,textarea):focus-visible{outline:2px solid #234b91;outline-offset:3px}

/* Photo-to-page transition: Santino's lime tint, neutral endpoints for legibility. */
.hero::after {
  background:linear-gradient(180deg,rgba(16,12,9,.12) 0%,rgba(25,32,12,.35) 38%,rgba(81,105,24,.48) 66%,#15180d 100%) !important;
  pointer-events:none;
}
html[data-santino-theme="light"] .hero::after {
  background:linear-gradient(180deg,transparent 0%,rgba(200,255,61,.12) 43%,rgba(180,207,112,.40) 68%,#d9dddf 100%) !important;
}
/* Selected controls use explicit foreground/background pairs, not --lime:
   that token is dark green in the light theme. Keep focus distinct from selection. */
html[data-santino-theme] :is(.tab[aria-pressed="true"],.btn.active){
 background:#eaf5d1!important;color:#243b00!important;-webkit-text-fill-color:#243b00!important;
 border:2px solid #52730e!important;box-shadow:inset 0 0 0 1px #fff!important;
 animation:none!important;opacity:1!important;
}
html[data-santino-theme="dark"] :is(.tab[aria-pressed="true"],.btn.active){
 background:#c8ff3d!important;color:#101508!important;-webkit-text-fill-color:#101508!important;
 border-color:#101508!important;box-shadow:0 0 0 1px #c8ff3d!important;
}
html[data-santino-theme] .checkdays label:has(input:checked){
 background:#eaf5d1!important;color:#243b00!important;border-color:#52730e!important;
}
html[data-santino-theme="dark"] .checkdays label:has(input:checked){
 background:#c8ff3d!important;color:#101508!important;border-color:#101508!important;
}
html[data-santino-theme] .checkdays input{accent-color:#52730e}
html[data-santino-theme="dark"] .checkdays input{accent-color:#c8ff3d}
html[data-santino-theme="light"] :is(button,a,input,select,textarea):focus-visible{outline:3px solid #234b91!important;outline-offset:3px}
html[data-santino-theme="dark"] :is(button,a,input,select,textarea):focus-visible{outline:3px solid #a8caff!important;outline-offset:3px}
</style>`;
const themeScript=`<script id="santino-theme-js">
(()=> {
 const key="santino-staff-theme-v2",valid=v=>["auto","light","dark"].includes(v);
 let choice="light";try{const v=localStorage.getItem(key);if(valid(v))choice=v}catch{}
 const system=window.matchMedia("(prefers-color-scheme: light)");
 function apply(){const light=choice==="light"||(choice==="auto"&&system.matches);document.documentElement.setAttribute("data-santino-theme",light?"light":"dark");const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",light?"#d9dddf":"#100c09");const select=document.getElementById("santino-theme-select");if(select)select.value=choice}
 apply();
 const changed=()=>{if(choice==="auto")apply()};
 if(system.addEventListener)system.addEventListener("change",changed);else system.addListener?.(changed);
 document.addEventListener("DOMContentLoaded",()=>{const select=document.getElementById("santino-theme-select");if(!select)return;select.value=choice;select.addEventListener("change",()=>{choice=valid(select.value)?select.value:"light";try{localStorage.setItem(key,choice)}catch{}apply()})},{once:true});
 window.addEventListener("storage",e=>{if(e.key===key||e.key===null){choice=valid(e.newValue)?e.newValue:"light";apply()}});
})();
</script>`;
const control=`<div class="theme-row"><label class="theme-control" for="santino-theme-select"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5m0-14.2-1.5 1.5M6.4 17.6l-1.5 1.5"/></svg><span>Tema</span><select id="santino-theme-select" aria-label="Tema del panel"><option value="auto">Automático</option><option value="light">Claro</option><option value="dark">Oscuro</option></select></label></div>`;
export function staffThemeUI(page){
 if(typeof page!=="string"||page.includes('id="santino-theme-style"'))return page;
 const marker='</header>';
 if(!page.includes(marker)||!page.includes('</head>')||page.indexOf(marker)!==page.lastIndexOf(marker))return page;
 return roleLiquidUI(page.replace(marker,marker+control).replace('</head>',themeStyle+themeScript+'</head>'));
}

// Presentation-only liquid navigation for the owner and staff panels.
const roleLiquidOld="function setTab(v){tab=v;for(const b of q(\"[data-tab]\"))b.setAttribute(\"aria-pressed\",String(b.dataset.tab===v));for(const name of [\"agenda\",\"summary\",\"team\",\"attendance\"])show(name+\"-pane\",v===name);play($(v+\"-pane\"),\"pane-enter\")}";
const roleLiquidNew="function setTab(v){tab=v;for(const b of q(\"[data-tab]\"))b.setAttribute(\"aria-pressed\",String(b.dataset.tab===v));if(window.santinoRoleNav){window.santinoRoleNav.go(v);return}for(const name of [\"agenda\",\"summary\",\"team\",\"attendance\"])show(name+\"-pane\",v===name);play($(v+\"-pane\"),\"pane-enter\")}";
const roleLiquidStyle="/* Shared private-panel navigation; existing theme, typography and content stay intact. */\n#app .tabs.santino-role-nav{\n position:sticky;top:calc(env(safe-area-inset-top,0px) + 6px);z-index:30;\n display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;\n padding:3px 0;margin:12px auto;width:100%;max-width:520px;\n border:1px solid #ffffffb0;border-radius:32px;background:#e4eae7;\n box-shadow:0 6px 20px #17230e30,inset 0 1px 1px #ffffffaa;\n isolation:isolate;\n}\n@supports ((backdrop-filter:blur(18px)) or (-webkit-backdrop-filter:blur(18px))){\n #app .tabs.santino-role-nav{\n  background:linear-gradient(145deg,rgba(239,246,237,.86),rgba(197,214,199,.77));\n  -webkit-backdrop-filter:blur(22px) saturate(155%);backdrop-filter:blur(22px) saturate(155%);\n }\n}\n.santino-role-drop{\n position:absolute;left:0;top:3px;bottom:3px;z-index:-1;border-radius:28px;pointer-events:none;\n background:linear-gradient(155deg,#ffffffaa,transparent 42%),#c0fe34;\n border:1px solid #ffffffcc;box-shadow:inset 0 -2px 5px #456a1633,0 2px 6px #29420c24;\n will-change:transform;transform-origin:center;\n}\n#app .santino-role-nav .tab,#app .santino-role-nav .tab[aria-pressed=true]{\n position:relative;z-index:1;border:0!important;background:transparent!important;\n color:#182013!important;border-radius:27px;min-height:49px;padding:5px 2px;\n display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;\n box-shadow:none!important;scale:1!important;transform:scale(var(--role-mag,1));transform-origin:center;\n font-size:.83rem;line-height:1.2;overflow:visible;\n}\n#app .santino-role-nav .tab::after{display:none!important}\n#app .santino-role-nav .tab::before{\n content:\"\";width:20px;height:20px;background:currentColor;display:block;\n -webkit-mask:var(--role-icon) center/contain no-repeat;mask:var(--role-icon) center/contain no-repeat;\n}\n#app .santino-role-nav .tab:focus-visible{outline:2px solid #334c0d;outline-offset:1px}\n.santino-role-track{\n position:relative;overflow:hidden;isolation:isolate;width:100%;\n height:min(76vh,850px);height:min(76dvh,850px);min-height:320px;\n touch-action:pan-y;\n}\n.santino-role-pane{\n position:absolute;inset:0;overflow-x:hidden;overflow-y:auto;\n touch-action:pan-y;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;\n padding:0 2px 16px;will-change:transform;scrollbar-width:thin;\n}\n.santino-role-pane .pane-enter{animation:none!important}\n.santino-role-pane > .section{margin:10px 0 18px}\n#app .btn.primary{\n background-image:linear-gradient(150deg,#ffffff55,transparent 45%,#52750a22)!important;\n background-color:#c0fe34!important;color:#182013!important;\n box-shadow:inset 0 1px 1px #ffffffaa,0 3px 9px #26390c25;\n transition:transform .16s ease,box-shadow .16s ease;\n}\n#app .btn.primary:active{transform:scale(.97)}\n@media(prefers-reduced-transparency:reduce){\n #app .tabs.santino-role-nav{background:#e4eae7;-webkit-backdrop-filter:none;backdrop-filter:none}\n .santino-role-drop{background:#c0fe34;box-shadow:none}\n}\n@media(prefers-reduced-motion:reduce){\n .santino-role-pane,#app .santino-role-nav .tab,#app .btn.primary{animation:none!important;transition:none!important}\n}\n\n#app .santino-role-nav [data-tab=\"agenda\"]{--role-icon:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%225%22%20width%3D%2218%22%20height%3D%2216%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M7%203v4m10-4v4M3%2010h18%22%2F%3E%3C%2Fsvg%3E\")}\n\n#app .santino-role-nav [data-tab=\"summary\"]{--role-icon:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2020V10m8%2010V4m8%2016v-7%22%2F%3E%3C%2Fsvg%3E\")}\n\n#app .santino-role-nav [data-tab=\"team\"]{--role-icon:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%229%22%20cy%3D%228%22%20r%3D%223%22%2F%3E%3Cpath%20d%3D%22M2%2021v-3a7%207%200%200%201%2014%200v3M16%205a3%203%200%200%201%200%206m3%203a6%206%200%200%201%203%206%22%2F%3E%3C%2Fsvg%3E\")}\n\n#app .santino-role-nav [data-tab=\"attendance\"]{--role-icon:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%229%22%2F%3E%3Cpath%20d%3D%22M12%206v6l4%203%22%2F%3E%3C%2Fsvg%3E\")}\n";
const roleLiquidScript="function installRoleLiquid(){\n const nav=document.querySelector(\"#app nav.tabs\"), names=[\"agenda\",\"summary\",\"team\",\"attendance\"];\n const sections=names.map(n=>document.getElementById(n+\"-pane\"));\n if(!nav||sections.some(s=>!s)||document.querySelector(\".santino-role-track\"))return;\n const buttons=names.map(n=>nav.querySelector('[data-tab=\"'+n+'\"]'));\n if(buttons.some(b=>!b))return;\n const reduce=matchMedia(\"(prefers-reduced-motion: reduce)\");\n const track=document.createElement(\"div\");track.className=\"santino-role-track\";\n sections[0].before(track);\n const panes=sections.map((section,i)=>{\n  const p=document.createElement(\"div\");p.className=\"santino-role-pane\";\n  p.setAttribute(\"role\",\"region\");p.setAttribute(\"aria-label\",buttons[i].textContent.trim());\n  section.hidden=false;section.classList.remove(\"pane-enter\");p.append(section);track.append(p);return p;\n });\n const drop=document.createElement(\"span\");drop.className=\"santino-role-drop\";drop.setAttribute(\"aria-hidden\",\"true\");nav.prepend(drop);\n nav.classList.add(\"santino-role-nav\");\n let active=Math.max(0,buttons.findIndex(b=>b.getAttribute(\"aria-pressed\")===\"true\")),pos=active,vel=0,raf=0,last=0,drag=null,blockClick=0;\n const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));\n function paint(){\n  panes.forEach((p,i)=>p.style.transform=\"translate3d(\"+((i-pos)*100)+\"%,0,0)\");\n  const w=nav.clientWidth/4;\n  drop.style.width=Math.max(0,w-6)+\"px\";\n  drop.style.transform=\"translate3d(\"+(pos*w+3)+\"px,0,0) scaleX(\"+(1+Math.min(.18,Math.abs(vel)*.025))+\")\";\n  buttons.forEach((b,i)=>b.style.setProperty(\"--role-mag\",String(1+Math.max(0,1-Math.abs(pos-i))*.09)));\n }\n function select(i){\n  active=clamp(i,0,3);\n  buttons.forEach((b,n)=>{b.setAttribute(\"aria-pressed\",String(n===active));if(n===active)b.setAttribute(\"aria-current\",\"page\");else b.removeAttribute(\"aria-current\");});\n  panes.forEach((p,n)=>{p.inert=n!==active;p.setAttribute(\"aria-hidden\",String(n!==active));});\n }\n function go(name,v=0,instant=false){\n  const i=typeof name===\"number\"?name:names.indexOf(name);if(i<0||i>3)return;\n  cancelAnimationFrame(raf);raf=0;select(i);vel=clamp(v,-8,8);\n  if(instant||reduce.matches){pos=active;vel=0;paint();return;}\n  const start=performance.now();last=start;\n  const tick=now=>{\n   const dt=clamp((now-last)/1000,.001,.032);last=now;\n   vel+=(180*(active-pos)-25*vel)*dt;pos+=vel*dt;\n   if(now-start>=400||(Math.abs(active-pos)<.001&&Math.abs(vel)<.015)){pos=active;vel=0;raf=0;paint();return;}\n   paint();raf=requestAnimationFrame(tick);\n  };\n  if(Math.abs(pos-active)<.001&&Math.abs(vel)<.015){pos=active;paint();return;}\n  raf=requestAnimationFrame(tick);\n }\n function nested(el){\n  for(let n=el;n&&n!==track;n=n.parentElement){\n   if(n.matches?.(\"input,textarea,select,[contenteditable=true],[role=slider],[data-no-page-swipe]\"))return true;\n   const s=getComputedStyle(n);if(/auto|scroll/.test(s.overflowX)&&n.scrollWidth>n.clientWidth+2)return true;\n  }return false;\n }\n track.addEventListener(\"pointerdown\",e=>{\n  if(!e.isPrimary||(e.pointerType===\"mouse\"&&e.button!==0)||nested(e.target))return;\n  cancelAnimationFrame(raf);drag={id:e.pointerId,x:e.clientX,y:e.clientY,p:pos,base:clamp(Math.round(pos),0,3),lastX:e.clientX,lastT:e.timeStamp,v:0,mode:\"pending\"};\n });\n track.addEventListener(\"pointermove\",e=>{\n  if(!drag||e.pointerId!==drag.id)return;\n  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;\n  if(drag.mode===\"pending\"){\n   if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;\n   if(Math.abs(dy)>Math.abs(dx)*.8){drag=null;go(active);return;}\n   drag.mode=\"x\";try{track.setPointerCapture(e.pointerId);}catch{}\n  }\n  const w=Math.max(1,track.clientWidth),raw=drag.p-dx/w,lo=Math.max(0,drag.base-1),hi=Math.min(3,drag.base+1);\n  const bound=clamp(raw,lo,hi),extra=raw-bound;\n  pos=bound+Math.sign(extra)*.17*(1-Math.exp(-Math.abs(extra)*2));\n  const dt=Math.max(8,e.timeStamp-drag.lastT);\n  drag.v=drag.v*.55-(e.clientX-drag.lastX)/w*1000/dt*.45;vel=drag.v;\n  drag.lastX=e.clientX;drag.lastT=e.timeStamp;if(e.cancelable)e.preventDefault();paint();\n },{passive:false});\n function release(e,cancel=false){\n  if(!drag||e.pointerId!==drag.id)return;\n  const d=drag;drag=null;\n  if(d.mode!==\"x\"){go(active);return;}\n  blockClick=performance.now()+350;\n  const v=e.timeStamp-d.lastT>90?0:d.v,delta=pos-d.base;\n  let next=d.base;\n  if(!cancel&&(Math.abs(delta)>.22||Math.abs(v)>.65))next=clamp(d.base+(Math.abs(v)>.65?Math.sign(v):Math.sign(delta)),0,3);\n  // The existing panel handler owns the selected tab state.\n  pendingV=cancel?0:v;buttons[next].click();pendingV=0;\n }\n let pendingV=0;\n window.addEventListener(\"pointerup\",e=>release(e));\n window.addEventListener(\"pointercancel\",e=>release(e,true));\n track.addEventListener(\"lostpointercapture\",e=>{if(e.target===track&&drag?.mode===\"x\")release(e,true);});\n track.addEventListener(\"click\",e=>{if(performance.now()<blockClick){e.preventDefault();e.stopImmediatePropagation();}},true);\n buttons.forEach((b,i)=>{\n  b.addEventListener(\"keydown\",e=>{\n   if(![\"ArrowLeft\",\"ArrowRight\",\"Home\",\"End\"].includes(e.key))return;\n   e.preventDefault();const n=e.key===\"Home\"?0:e.key===\"End\"?3:clamp(i+(e.key===\"ArrowRight\"?1:-1),0,3);\n   buttons[n].focus();buttons[n].click();\n  });\n });\n if(\"ResizeObserver\" in window)new ResizeObserver(paint).observe(nav);\n window.addEventListener(\"resize\",paint);\n window.santinoRoleNav={\n  go:name=>go(name,pendingV),\n  reveal:name=>{\n   const i=names.indexOf(name);if(i<0)return;\n   buttons[i].click();\n   panes[i].scrollTop=0;\n   nav.scrollIntoView({block:\"start\",behavior:reduce.matches?\"auto\":\"smooth\"});\n  }\n };\n select(active);paint();\n}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",installRoleLiquid,{once:true});\nelse installRoleLiquid();\n";
function roleLiquidUI(html){
 if(typeof html!=="string"||html.includes('id="santino-role-liquid-script"'))return html;
 if(!html.includes('</head>')||!html.includes('</body>'))return html;
 // Hook only the function entry. Full-body string matching used to fail after bundling.
 let out=html.replace('function setTab(v){','function setTab(v){tab=v;if(window.santinoRoleNav){window.santinoRoleNav.go(v);return}');
 out=out.replace('</head>',()=>'<style id="santino-role-liquid-style">'+roleLiquidStyle+roleGlassExtra+'</style></head>');
 const end=out.lastIndexOf('</body>');
 return out.slice(0,end)+'<script id="santino-role-liquid-script">'+roleLiquidScript+'</script>'+out.slice(end);
}

const roleGlassExtra="\n/* Glass is confined to interactive surfaces; status colors and content stay intact. */\n:is(button:not(:disabled),.hero-pill,.visual-service-card,.barber-card,.slot-btn,.day-pill,.btn-reservar-fixed,.app-next){\n box-shadow:inset 0 1px 1px rgba(255,255,255,.40),0 2px 7px rgba(24,32,19,.10);\n}\n:is(input,select,textarea):focus-visible{\n outline:2px solid #678913;outline-offset:2px;\n box-shadow:0 0 0 4px rgba(192,254,52,.18);\n}\n:is(.visual-service-card,.barber-card,.slot-btn,.day-pill)[aria-checked=\"true\"]{\n box-shadow:inset 0 1px 2px rgba(255,255,255,.7),0 0 0 1px rgba(126,165,35,.6);\n}\n\n:root{--glass-lime:#C0FE34;--glass-ink:#182013;--glass-edge:rgba(255,255,255,.68)}\n:is(button,.hero-pill,.visual-service-card,.barber-card,.slot-btn,.day-pill,.app-next,.btn-reservar-fixed){\n -webkit-tap-highlight-color:transparent;\n}\n@media(prefers-reduced-motion:no-preference){\n :is(button:not(:disabled),.hero-pill,.visual-service-card,.barber-card,.slot-btn,.day-pill,.app-next,.btn-reservar-fixed):active{\n  scale:.975;\n  box-shadow:inset 0 1px 2px rgba(255,255,255,.55),0 2px 8px rgba(30,40,20,.14);\n  transition:scale .12s ease,box-shadow .12s ease;\n }\n}\n:is(button,.hero-pill,.visual-service-card,.barber-card,.slot-btn,.day-pill):focus-visible{\n outline:2px solid #557209;outline-offset:3px\n}\n@media(prefers-reduced-motion:reduce){\n :is(button,.hero-pill,.visual-service-card,.barber-card,.slot-btn,.day-pill){scale:none!important;transition:none!important;animation:none!important}\n}\n\n#app .tabs.santino-role-nav{\n border-radius:999px!important;\n background:linear-gradient(155deg,rgba(250,252,249,.88),rgba(211,219,212,.76))!important;\n -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);\n box-shadow:0 6px 20px #18201324,inset 0 1px 1px #fff!important;\n border:1px solid #ffffffb0!important;\n}\n#app .santino-role-nav .santino-role-drop{\n z-index:0!important;border-radius:999px!important;\n background:linear-gradient(155deg,#ffffffa3,#c0fe3445 65%,#617d2920),#9ba69240!important;\n border:1px solid #ffffffb0!important;box-shadow:inset 0 1px 2px #ffffffaa,0 1px 4px #26390c25!important;\n}\n#app .santino-role-nav button{position:relative;z-index:1;background:transparent!important;color:#182013!important}\nhtml[data-santino-theme=\"dark\"] #app .tabs.santino-role-nav{background:#292f24!important;border-color:#748264!important}\nhtml[data-santino-theme=\"dark\"] #app .santino-role-nav button{color:#f5f5ee!important}\n@media(prefers-reduced-transparency:reduce){\n #app .tabs.santino-role-nav{background:#e4eae7!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n html[data-santino-theme=\"dark\"] #app .tabs.santino-role-nav{background:#252b20!important}\n}\n";
