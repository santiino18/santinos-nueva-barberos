import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {registerHooks} from 'node:module';
import {staffThemeUI} from './theme.js';
registerHooks({load(url,context,nextLoad){
 if(url.endsWith('.html'))return {format:'module',source:'export default '+JSON.stringify(readFileSync(new URL(url),'utf8')),shortCircuit:true};
 return nextLoad(url,context);
}});
const {default:worker}=await import('./worker.js');
const original=readFileSync(new URL('./barberos-fotos.html',import.meta.url),'utf8');
const result=staffThemeUI(original);
const themeCode=result.match(/<script id="santino-theme-js">([\s\S]*?)<\/script>/)[1];
function harness({systemLight=false,saved='auto',blocked=false,legacy=false}={}){
 const docListeners={},winListeners={},mediaListeners={},selectListeners={},stored=new Map();
 if(saved)stored.set('santino-staff-theme-v2',saved);
 const root={setAttribute:(k,v)=>root[k]=v},meta={setAttribute:(k,v)=>meta[k]=v};
 const select={value:'',addEventListener:(k,fn)=>selectListeners[k]=fn};
 let ready=false;
 const media={matches:systemLight,[legacy?'addListener':'addEventListener']:(...args)=>mediaListeners.change=args.at(-1)};
 const document={documentElement:root,querySelector:()=>meta,getElementById:()=>ready?select:null,addEventListener:(k,fn)=>docListeners[k]=fn};
 const window={matchMedia:()=>media,addEventListener:(k,fn)=>winListeners[k]=fn};
 const localStorage={getItem:k=>{if(blocked)throw Error('denied');return stored.get(k)},setItem:(k,v)=>{if(blocked)throw Error('denied');stored.set(k,v)}};
 vm.runInNewContext(themeCode,{document,window,localStorage});ready=true;docListeners.DOMContentLoaded();
 return {root,meta,select,stored,change:v=>{select.value=v;selectListeners.change()},system:v=>{media.matches=v;mediaListeners.change()},storage:v=>winListeners.storage({key:'santino-staff-theme-v2',newValue:v})};
}
test('staff routes serve one selector before login/app, preserve all existing HTML and script content',async()=>{
 for(const path of ['/','/equipo','/barberos']){
  const res=await worker.fetch(new Request('https://fixture.invalid'+path),{});
  assert.equal(res.status,200);assert.equal(await res.text(),result);
 }
 for(const id of ['santino-theme-style','santino-theme-js','santino-theme-select','login','sessionbar','app','login-form','santino-ai','mp-alerts'])assert.equal(result.split('id="'+id+'"').length,2,id);
 assert.ok(result.indexOf('id="santino-theme-select"')<result.indexOf('id="login-form"'));
 assert.equal(staffThemeUI(result),result);
 assert.equal(staffThemeUI('<html/>'),'<html/>');
 const reverted=result.replace(/<style id="santino-theme-style">[\s\S]*?<\/style>/,'').replace(/<script id="santino-theme-js">[\s\S]*?<\/script>/,'').replace(/<div class="theme-row">[\s\S]*?<\/div>/,'');
 assert.equal(reverted,original);
 assert.doesNotMatch(themeCode,/\bfetch\s*\(|\/api\/|clear\(|removeItem\(/);
 assert.equal((await worker.fetch(new Request('https://fixture.invalid/barberos',{method:'HEAD'}),{})).body,null);
});
test('system, explicit selection, cross-tab, reload and invalid saved value',()=>{
 const h=harness({systemLight:true});
 assert.equal(h.root['data-santino-theme'],'light');assert.equal(h.meta.content,'#d9dddf');assert.equal(h.select.value,'auto');
 h.system(false);assert.equal(h.root['data-santino-theme'],'dark');assert.equal(h.meta.content,'#100c09');
 h.change('light');h.system(false);assert.equal(h.root['data-santino-theme'],'light');assert.equal(h.stored.get('santino-staff-theme-v2'),'light');
 h.change('dark');h.system(true);assert.equal(h.root['data-santino-theme'],'dark');
 h.storage('auto');assert.equal(h.root['data-santino-theme'],'light');assert.equal(h.select.value,'auto');
 assert.equal(harness({saved:'dark',systemLight:true}).root['data-santino-theme'],'dark');
 assert.equal(harness({saved:'bogus',systemLight:true}).root['data-santino-theme'],'light');
});
test('disabled storage and older media query API remain functional',()=>{
 const h=harness({blocked:true,legacy:true,systemLight:true});
 assert.equal(h.root['data-santino-theme'],'light');h.change('auto');h.system(false);assert.equal(h.root['data-santino-theme'],'dark');h.change('light');assert.equal(h.root['data-santino-theme'],'light');
});
test('staff API routing, role, origin restrictions and forwarding are not modified',async()=>{
 let seen;const fixture={AGENDA:{idFromName:n=>n,get:id=>({fetch:r=>{seen=r;return Response.json({ok:true})}})}};
 assert.equal((await worker.fetch(new Request('https://fixture.invalid/api/dashboard',{headers:{'x-santino-internal-site':'owner'}}),fixture)).status,200);
 assert.equal(seen.headers.get('x-santino-internal-site'),'staff');
 assert.equal((await worker.fetch(new Request('https://fixture.invalid/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}),fixture)).status,403);
 assert.equal((await worker.fetch(new Request('https://fixture.invalid/api/staff',{method:'POST',headers:{'Origin':'https://fixture.invalid','Content-Type':'application/json'},body:'{}'}),fixture)).status,404);
});

test('light palette uses neutral grays while maintaining green accents and dark originals',()=>{
 const css=result.match(/<style id="santino-theme-style">([\s\S]*?)<\/style>/)[1];
 const vars=css.match(/html\[data-santino-theme="light"\]\{([^}]*)\}/)[1];
 for(const [name,value] of Object.entries({'bg':'#d9dddf','outer':'#cdd2d4','card':'#e5e8ea','field':'#dfe3e5','line':'#b7bfc2','soft-line':'#c3cace','hover':'#d3d8da','selected':'#eaf5d1','highlight':'#c8ff3d'}))assert.match(vars,new RegExp('--'+name+':'+value+';'));
 assert.match(css,/:hover\{background:var\(--hover\)\}/);
});

test('first visit defaults to light even when the device uses dark mode',()=>{
 const h=harness({saved:null,systemLight:false});
 assert.equal(h.root['data-santino-theme'],'light');
 assert.equal(h.select.value,'light');
 h.system(false);assert.equal(h.root['data-santino-theme'],'light');
 h.change('dark');assert.equal(h.root['data-santino-theme'],'dark');
 h.change('auto');assert.equal(h.root['data-santino-theme'],'dark');
});

test('critical light text and action colors meet contrast targets',()=>{
 const css=result.match(/<style id="santino-theme-style">([\s\S]*?)<\/style>/)[1];
 const luminance=hex=>{let v=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]};
 const ratio=(a,b)=>{let [x,y]=[luminance(a),luminance(b)].sort((a,b)=>a-b);return (y+0.05)/(x+0.05)};
 for(const bg of ['#d9dddf','#e5e8ea','#dfe3e5','#eaf5d1'])assert.ok(ratio('#365600',bg)>=4.5);
 assert.ok(ratio('#111111','#b5e928')>=4.5);
 assert.ok(ratio('#687277','#d9dddf')>=3);
 assert.ok(css.includes('#234b91'));
 assert.ok(css.includes('2px solid #111'));
});
