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
 return page.replace(marker,marker+control).replace('</head>',themeStyle+themeScript+'</head>');
}
