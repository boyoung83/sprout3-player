
{
const $=(s,r=document)=>r.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CFG=window.APP_CONFIG||{};
if(CFG.accent){document.documentElement.style.setProperty('--sky',CFG.accent);document.documentElement.style.setProperty('--skyd',CFG.accentDark||CFG.accent)}
if(CFG.hues&&CFG.hues.length)window.__HUES=CFG.hues;
const LS={get(k,d){try{const v=localStorage.getItem(CFG.ls+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(CFG.ls+k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const IC={
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 4.5v15l12-7.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.6 5H18v14h-2.4zM4 5v14l10.5-7z"/></svg>',
 fwd5:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 3v4h-4"/><text x="12" y="15.5" font-size="8" text-anchor="middle" fill="currentColor" stroke="none" font-family="Nunito" font-weight="800">5</text></svg>',
 back5:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 3v4h4"/><text x="12" y="15.5" font-size="8" text-anchor="middle" fill="currentColor" stroke="none" font-family="Nunito" font-weight="800">5</text></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
 speak:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 turtle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15a7 6 0 0 1 14 0z"/><path d="M18 13h2.5a1.5 1.5 0 0 0 0-3H19M6 15l-1 3M15 15l1 3"/></svg>'
};
const LT=CFG.lessons||{};
const CT=CFG.books||{};
const HUES=window.__HUES||['#2b86d9','#ff6b4a','#2fa84a','#9b59d0','#e0a000','#e0487a','#16a5a5','#7a6cf0'];

//PARSE-START
function parseName(path){
  const f=String(path).split('/').pop().replace(/\s*\(\d+\)(?=\.[a-z0-9]+$)/i,'');const base=f.replace(/\.[a-z0-9]+$/i,'');
  let m=f.match(/lesson\s*0*(\d+)[_\- ]+0*(\d+)(?:[_\- ]+([a-z]+))?(?:[_\- ]+([a-z0-9]+))?/i);
  if(m){let lab=[m[3]||'',m[4]||''].join(' ').trim();if(/^song$/i.test(lab))lab='노래';return{unit:'L'+(+m[1]),ord:+m[2],label:lab||('트랙 '+(+m[2])),f}}
  m=f.match(/lesson\s*0*(\d+)[_\- ]+([a-z]+)/i);
  if(m){const w=m[2];return{unit:'L'+(+m[1]),ord:/^passage$/i.test(w)?0:800,label:/^passage$/i.test(w)?'본문':w,f}}
  m=f.match(/creative[_\- ]?reading.*?b(?:oo)?k\s*0*(\d+)/i);
  if(m)return{unit:'C'+(+m[1]),ord:1,label:'이야기',f};
  m=f.match(/lesson\s*0*(\d+)/i);
  if(m)return{unit:'L'+(+m[1]),ord:900,label:base,f};
  return{unit:'X',ord:0,label:base,f};
}
function parseWords(text,fallback){
  const out={};let cur=fallback||null;
  for(const raw of String(text).split(/\r?\n/)){
    const line=raw.replace(/^\s*\d+[.)]\s*/,'').trim();if(!line)continue;
    const h=line.match(/lesson\s*0*(\d+)/i);
    if(h&&!/[=\t]/.test(line)){cur='L'+(+h[1]);out[cur]=out[cur]||[];continue}
    const m=line.match(/^(.+?)\s*(?:=|\t|:|\s-\s)\s*(.+)$/);
    if(m&&cur){out[cur]=out[cur]||[];const en=m[1].trim(),ko=m[2].trim();if(en&&ko)out[cur].push({en,ko})}
  }
  return out;
}
//PARSE-END

const MIME={mp3:'audio/mpeg',m4a:'audio/mp4',wav:'audio/wav',ogg:'audio/ogg',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',txt:'text/plain'};
const mimeOf=n=>MIME[(n.split('.').pop()||'').toLowerCase()]||'audio/mpeg';
async function readZip(file){
  const size=file.size,tl=Math.min(size,65557),tail=new DataView(await file.slice(size-tl).arrayBuffer());
  let e=-1;for(let i=tl-22;i>=0;i--){if(tail.getUint32(i,true)===0x06054b50){e=i;break}}
  if(e<0)throw new Error('zip 파일이 아니거나 손상됐어요');
  const count=tail.getUint16(e+10,true),cdSize=tail.getUint32(e+12,true),cdOff=tail.getUint32(e+16,true);
  const cd=new DataView(await file.slice(cdOff,cdOff+cdSize).arrayBuffer()),dec=new TextDecoder('utf-8'),out=[];let p=0;
  for(let n=0;n<count&&p+46<=cd.byteLength;n++){
    if(cd.getUint32(p,true)!==0x02014b50)break;
    const nl=cd.getUint16(p+28,true),xl=cd.getUint16(p+30,true),cl=cd.getUint16(p+32,true);
    out.push({name:dec.decode(new Uint8Array(cd.buffer,cd.byteOffset+p+46,nl)),method:cd.getUint16(p+10,true),comp:cd.getUint32(p+20,true),off:cd.getUint32(p+42,true)});
    p+=46+nl+xl+cl;
  }
  return out;
}
async function entryBlob(file,en){
  const h=new DataView(await file.slice(en.off,en.off+30).arrayBuffer());
  const start=en.off+30+h.getUint16(26,true)+h.getUint16(28,true),raw=file.slice(start,start+en.comp),type=mimeOf(en.name);
  if(en.method===0)return new Blob([raw],{type});
  if(en.method===8){const b=await new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();return new Blob([b],{type})}
  throw new Error('지원하지 않는 압축 방식이에요');
}

/* storage */
let db=null;
function openDB(){return new Promise((res,rej)=>{let r;try{r=indexedDB.open(CFG.db,1)}catch(e){rej(e);return}r.onupgradeneeded=()=>{for(const s of['audio','photos','meta'])r.result.createObjectStore(s)};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function tx(store,mode,fn){return new Promise((res,rej)=>{const t=db.transaction(store,mode),q=fn(t.objectStore(store));let v;if(q)q.onsuccess=()=>v=q.result;t.oncomplete=()=>res(v);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
let lib=[],words={},photos={},passages={};
const saveMeta=(k,v)=>tx('meta','readwrite',s=>s.put(v,k));
let heard=new Set(LS.get('heard',[])),pos=LS.get('pos',{}),wdone=new Set(LS.get('wdone',[])),tests=LS.get('tests',{}),wrong=LS.get('wrong',{}),lastU=LS.get('lastU',null),slow=LS.get('slow',false);
const saveP=()=>{LS.set('heard',[...heard]);LS.set('wdone',[...wdone]);LS.set('tests',tests);LS.set('wrong',wrong);LS.set('pos',pos)};

/* units */
const unitName=u=>u[0]==='L'?`Lesson ${u.slice(1)}`:u[0]==='C'?`Book ${u.slice(1)}`:'기타';
const unitTitle=u=>u[0]==='L'?(LT[u.slice(1)]||''):u[0]==='C'?(CT[u.slice(1)]||''):'기타 음원';
const unitKind=u=>u[0]==='L'?'Class Book':u[0]==='C'?'Creative Reading':'기타';
const hue=u=>HUES[((parseInt(u.slice(1))||1)-1)%HUES.length];
const tracks=u=>lib.filter(x=>x.unit===u).sort((a,b)=>a.ord-b.ord||a.f.localeCompare(b.f));
function units(kind){
  const s=new Set(lib.map(x=>x.unit));if(kind==='L')for(const k of Object.keys(words))if(words[k].length)s.add(k);
  return[...s].filter(u=>u[0]===kind).sort((a,b)=>parseInt(a.slice(1))-parseInt(b.slice(1)));
}
const listenDone=u=>{const t=tracks(u);return t.length>0&&t.every(x=>heard.has(x.id))};
const best=u=>(tests[u]||[]).reduce((m,r)=>r.s/r.n>(m?m.s/m.n:-1)?r:m,null);

function seedSVG(st){
  const pot='<path d="M14 40 L42 40 L38 54 Q28 56 18 54Z" fill="#c9773f"/><rect x="11" y="36" width="34" height="6" rx="2" fill="#de8a4f"/>';
  if(st===0)return pot+'<ellipse cx="28" cy="35" rx="5" ry="3.5" fill="#8a5a33"/>';
  const top=st===1?26:st===2?16:10;
  let g=`<path d="M28 38 Q27 ${(38+top)/2} 28 ${top}" stroke="#2fa84a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M28 30 Q20 22 15 28 Q21 33 28 30Z" fill="#7ad96f"/><path d="M28 30 Q36 22 41 28 Q35 33 28 30Z" fill="#4fb64f"/>`;
  if(st===3){for(let k=0;k<6;k++)g+=`<ellipse cx="28" cy="${top-6}" rx="3.5" ry="6" fill="#ffc21a" transform="rotate(${k*60} 28 ${top})"/>`;g+=`<circle cx="28" cy="${top}" r="4" fill="#8a4b14"/>`}
  return g+pot;
}
function packet(u){
  const L=u[0]==='L',a=listenDone(u),w=wdone.has(u),b=best(u),t=!!b;
  const n=(a?1:0)+(L?(w?1:0)+(t?1:0):0),st=L?n:(a?3:0);
  return `<button class="pk" data-go="${u}-listen" style="--c:${hue(u)}"><span class="hd"><span class="n">${esc(unitName(u))}</span><svg class="sd" viewBox="0 0 56 56" aria-hidden="true">${seedSVG(st)}</svg></span><span class="t">${esc(unitTitle(u))}</span>
  <span class="stamps"><span class="stp${a?' on':''}">듣기</span>${L?`<span class="stp${w?' on':''}">단어</span><span class="stp${t?' on':''}">${t?`${b.s}/${b.n}`:'시험'}</span>`:''}</span></button>`;
}

/* routing */
const app=$('#app');
function go(h){if(location.hash==='#'+h)render();else location.hash=h}
window.addEventListener('hashchange',render);
function fitH(){
  if(!app.classList.contains('fit')){app.style.height='';return}
  const vv=window.visualViewport,H=Math.round(Math.min(window.innerHeight,vv?vv.height:1e9,document.documentElement.clientHeight||1e9));
  app.style.height=H+'px';
  // last-resort: if controls still overflow, shrink the picture area
  requestAnimationFrame(()=>{const c=app.querySelector('.ctl')||app.querySelector('.note');if(!c)return;const over=c.getBoundingClientRect().bottom-H+4;if(over>0)app.style.height=(H-over)+'px'});
}
window.addEventListener('resize',fitH);try{window.visualViewport.addEventListener('resize',fitH)}catch(e){}
app.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){go(g.dataset.go)}});
let cleanup=[];
function leave(){app.classList.remove('fit');app.style.height='';for(const f of cleanup)try{f()}catch(e){}cleanup=[];try{speechSynthesis.cancel()}catch(e){}}

function render(){
  leave();
  const h=location.hash.slice(1);
  if(h==='parent')return renderParent();
  const m=h.match(/^([LCX]\d*)-(listen|words|test)$/);
  if(m&&(tracks(m[1]).length||(words[m[1]]||[]).length))return renderUnit(m[1],m[2]);
  renderHome();
}

function renderHome(){
  const Ls=units('L'),Cs=units('C'),Xs=units('X');
  const has=Ls.length+Cs.length+Xs.length>0;
  app.innerHTML=`<header class="top"><div class="tbar">${CFG.back?`<a class="ib" href="${esc(CFG.back)}" aria-label="처음 화면">${IC.back}</a>`:''}<h1 class="h">${esc(CFG.title)}<small>${esc(CFG.sub||'듣고, 단어 익히고, 시험 연습해요')}</small></h1>
  <button class="ib lockring" id="lock" aria-label="부모 메뉴 (길게 누르기)">${IC.lock}</button></div></header>
  <main class="wrap">
  ${lastU&&(tracks(lastU).length||(words[lastU]||[]).length)?`<button class="resume" data-go="${lastU}-listen">${IC.play}<span><b>이어서 하기</b>${esc(unitName(lastU))} · ${esc(unitTitle(lastU))}</span></button>`:''}
  ${has?'':`<div class="empty"><p class="h" style="font-size:24px;margin:0 0 6px">아직 아무것도 없어요</p>엄마나 아빠에게 자물쇠 버튼을 길게 눌러 음원을 넣어 달라고 해요.</div>`}
  ${Ls.length?`<h2 class="h sec">Class Book</h2><div class="grid">${Ls.map(packet).join('')}</div>`:''}
  ${Cs.length?`<h2 class="h sec" style="margin-top:22px">Creative Reading</h2><div class="grid">${Cs.map(packet).join('')}</div>`:''}
  ${Xs.length?`<h2 class="h sec" style="margin-top:22px">기타</h2><div class="grid">${Xs.map(packet).join('')}</div>`:''}
  </main>`;
  holdToOpen($('#lock'));
}
function holdToOpen(el){
  let t=null;
  const start=e=>{e.preventDefault();el.classList.add('hold');t=setTimeout(()=>{el.classList.remove('hold');go('parent')},1400)};
  const stop=()=>{clearTimeout(t);el.classList.remove('hold')};
  el.addEventListener('pointerdown',start);for(const ev of['pointerup','pointerleave','pointercancel'])el.addEventListener(ev,stop);
  el.addEventListener('contextmenu',e=>e.preventDefault());
}

function renderUnit(u,tab){
  lastU=u;LS.set('lastU',u);
  const L=u[0]==='L';if(!L&&tab!=='listen')tab='listen';
  app.innerHTML=`<header class="top unit" style="background:${hue(u)}"><div class="uhead"><button class="ib" data-go="home" aria-label="처음 화면">${IC.back}</button>
  <div class="tt"><div class="k">${esc(unitKind(u))} · ${esc(unitName(u))}</div><div class="nm">${esc(unitTitle(u))}</div></div></div>
  <div class="tabs" role="tablist"><button class="tab" role="tab" data-go="${u}-listen" aria-selected="${tab==='listen'}">듣기</button>${L?`<button class="tab" role="tab" data-go="${u}-words" aria-selected="${tab==='words'}">단어</button><button class="tab" role="tab" data-go="${u}-test" aria-selected="${tab==='test'}">시험</button>`:''}</div></header>
  <main class="wrap" id="pane"></main>`;
  app.classList.toggle('fit',tab==='listen');fitH();
  const pane=$('#pane');
  if(tab==='listen')listenView(u,pane);else if(tab==='words')wordsMenu(u,pane);else testMenu(u,pane);
}

/* ---------- listen ---------- */
const au=new Audio();au.preload='auto';
let PL={u:null,list:[],i:0,url:null};
function fmtPassage(s){
  let h=esc(s).replace(/&#39;/g,'’').replace(/(^|[\s(|])&quot;/g,'$1“').replace(/&quot;/g,'”');
  return h.replace(/\[(.+?)\]/g,'<mark>$1</mark>').replace(/\|/g,'<br>');
}
async function listenView(u,pane){
  const list=tracks(u),ph=photos[u]||[],P=passages[u];
  let mode=LS.get('lmode',CFG.listenMode||'pic');if(mode==='txt'&&!P)mode='pic';if(mode==='pic'&&!ph.length&&P)mode='txt';
  const urls=[];
  for(const k of ph){try{const b=await tx('photos','readonly',s=>s.get(k));if(b)urls.push(URL.createObjectURL(b))}catch(e){}}
  cleanup.push(()=>urls.forEach(x=>URL.revokeObjectURL(x)));
  pane.innerHTML=`<div class="seg" role="tablist"><button data-m="pic" aria-selected="${mode==='pic'}">그림 보며 듣기</button><button data-m="txt" aria-selected="${mode==='txt'}"${P?'':' disabled'}>본문 보며 듣기</button></div>
  <div class="stage" id="stage"></div>
  ${list.length?`<div class="tlab" id="trk"></div>
  <div class="bar"><span class="tm" id="t1">0:00</span><div class="prog" id="pbar"><i id="pfill"></i></div><span class="tm" id="t2">0:00</span></div>
  <div class="ctl"><span aria-hidden="true"></span><button class="cb" id="b5" aria-label="5초 뒤로">${IC.back5}</button><button class="cb main" id="bp" aria-label="재생">${IC.play}</button><button class="cb" id="bn" aria-label="5초 앞으로">${IC.fwd5}</button><button class="cb${slow?' on':''}" id="bs" aria-label="느리게">${IC.turtle}</button></div>
  <p class="note" id="lnote">${slow?'느리게 듣는 중':''}</p>`:`<p class="note">이 Lesson은 음원이 아직 없어요. 단어와 시험은 할 수 있어요.</p>`}`;
  const stage=$('#stage');let pg=null,autoPage=-1,ro=null;
  const nob=`<div class="nob"><b class="h" style="font-size:24px;color:var(--ink)">책을 펴고 들어요</b><span>엄마·아빠가 자료를 넣어 주면 여기에 보여요</span></div>`;
  const cnt=()=>pg?Math.round(pg.scrollLeft/pg.clientWidth):0;
  const goPage=(n,smooth=true)=>{if(!pg)return;n=Math.max(0,Math.min(n,urls.length-1));pg.scrollTo({left:n*pg.clientWidth,behavior:smooth?'smooth':'auto'})};
  function drawStage(){
    if(ro){ro.disconnect();ro=null}
    if(mode==='pic'){
      if(!urls.length){stage.innerHTML=nob;pg=null;return}
      stage.innerHTML=`<div class="pages" id="pages">${urls.map((x,i)=>`<div class="pg"><img src="${x}" alt="그림 ${i+1}"></div>`).join('')}</div>
       ${urls.length>1?`<div class="pgn"><button id="pl" aria-label="이전 그림">${IC.left}</button><span id="pc">1 / ${urls.length}</span><button id="pr" aria-label="다음 그림">${IC.right}</button></div>`:''}`;
      pg=$('#pages');autoPage=-1;
      if(urls.length>1){const upd=()=>{const c=$('#pc');if(c)c.textContent=`${cnt()+1} / ${urls.length}`};
        pg.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
        $('#pl').onclick=()=>goPage(cnt()-1);$('#pr').onclick=()=>goPage(cnt()+1)}
      syncPage(false);
    }else{
      pg=null;
      stage.innerHTML=`<div class="ptxt" id="ptxt"><h2>${fmtPassage(P.t)}</h2>${P.p.map(x=>`<p>${fmtPassage(x)}</p>`).join('')}
       ${P.d&&P.d.length?`<div class="dlg">${P.d.map((x,i)=>`<div><b>${'AB'[i%2]}:</b><span>${fmtPassage(x)}</span></div>`).join('')}</div>`:''}</div>`;
      const t=$('#ptxt');
      const fit=()=>{let lo=9,hi=40;for(let k=0;k<14;k++){const m=(lo+hi)/2;t.style.fontSize=m+'px';if(t.scrollHeight<=t.clientHeight&&t.scrollWidth<=t.clientWidth)lo=m;else hi=m}const mf=CFG.minFont||9;t.style.fontSize=Math.max(mf,lo*0.97)+'px'};
      fit();ro=new ResizeObserver(()=>fit());ro.observe(stage);
      try{document.fonts.ready.then(()=>{if(t.isConnected)fit()});document.fonts.addEventListener('loadingdone',()=>{if(t.isConnected)fit()})}catch(e){}
      for(const ms of[150,600,1500])setTimeout(()=>{if(t.isConnected)fit()},ms);
    }
  }
  cleanup.push(()=>{if(ro)ro.disconnect()});
  // page that the passage narration is on (by share of text on page 1)
  function syncPage(smooth=true){
    if(mode!=='pic'||!pg||urls.length<2||!list.length)return;
    const tr=list[PL.i];if(!tr||!/^본문$/.test(tr.label)||!P||!(P.s<P.p.length)||!au.duration)return;
    const a=P.p.slice(0,P.s).join('').length,b=P.p.join('').length;
    const n=au.currentTime>=au.duration*(a/b)?1:0;
    if(n!==autoPage){autoPage=n;goPage(n,smooth)}
  }
  pane.querySelector('.seg').onclick=e=>{const b=e.target.closest('[data-m]');if(!b||b.disabled)return;mode=b.dataset.m;LS.set('lmode',mode);
    pane.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-selected',x===b));drawStage()};
  drawStage();
  if(!list.length)return;
  PL={u,list,i:0,url:null};
  const start=Math.max(0,list.findIndex(x=>!heard.has(x.id)));
  const drawTrk=()=>{const tr=list[PL.i],el=$('#trk');el.hidden=list.length<2;el.textContent=tr&&list.length>1?`${tr.label}  ${PL.i+1} / ${list.length}`:''};
  const drawBtn=()=>{const p=!au.paused&&!au.ended;$('#bp').innerHTML=p?IC.pause:IC.play;$('#bp').setAttribute('aria-label',p?'멈추기':'재생')};
  const fmt=s=>{s=Math.max(0,Math.floor(s||0));return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
  const tick=()=>{$('#t1').textContent=fmt(au.currentTime);$('#t2').textContent=fmt(au.duration);$('#pfill').style.width=(au.duration?au.currentTime/au.duration*100:0)+'%';
    const tr=PL.list[PL.i];if(tr&&au.duration>60&&au.currentTime>5)pos[tr.id]=au.currentTime;syncPage()};
  async function load(i,play){
    PL.i=Math.max(0,Math.min(i,list.length-1));const tr=list[PL.i];let b=null;autoPage=-1;
    try{b=await tx('audio','readonly',s=>s.get(tr.id))}catch(e){}
    if(!b){$('#lnote').textContent='음원 파일을 찾을 수 없어요';return}
    if(PL.url)URL.revokeObjectURL(PL.url);PL.url=URL.createObjectURL(b);au.src=PL.url;
    au.defaultPlaybackRate=au.playbackRate=slow?0.8:1;
    const resume=pos[tr.id];
    if(resume){au.addEventListener('loadedmetadata',()=>{if(resume<au.duration-5){au.currentTime=resume;$('#lnote').textContent='지난번에 멈춘 곳부터 들어요'}},{once:true})}
    drawTrk();tick();
    try{navigator.mediaSession.metadata=new MediaMetadata({title:`${unitName(u)} · ${tr.label}`,artist:unitTitle(u),album:CFG.title})}catch(e){}
    if(play){try{await au.play()}catch(e){}}drawBtn();
  }
  const onEnd=()=>{const tr=list[PL.i];heard.add(tr.id);delete pos[tr.id];saveP();if(PL.i<list.length-1)load(PL.i+1,true);else{drawTrk();drawBtn();$('#lnote').textContent=listenDone(u)?'다 들었어요! 듣기 도장 꽝':'끝까지 들었어요'}};
  const onTime=()=>tick(),onPP=()=>{drawBtn();saveP()};
  au.addEventListener('ended',onEnd);au.addEventListener('timeupdate',onTime);au.addEventListener('play',onPP);au.addEventListener('pause',onPP);
  cleanup.push(()=>{au.pause();saveP();au.removeEventListener('ended',onEnd);au.removeEventListener('timeupdate',onTime);au.removeEventListener('play',onPP);au.removeEventListener('pause',onPP)});
  $('#bp').onclick=()=>{if(au.paused){if(au.ended||(au.currentTime>=au.duration&&au.duration))au.currentTime=0;au.play().catch(()=>{})}else au.pause()};
  $('#b5').onclick=()=>{au.currentTime=Math.max(0,au.currentTime-5);autoPage=-1};
  $('#bn').onclick=()=>{if(au.duration){au.currentTime=Math.min(au.duration-0.2,au.currentTime+5);autoPage=-1}};
  $('#bs').onclick=()=>{slow=!slow;LS.set('slow',slow);au.playbackRate=slow?0.8:1;$('#bs').classList.toggle('on',slow);$('#lnote').textContent=slow?'느리게 듣는 중':''};
  $('#pbar').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();if(au.duration){au.currentTime=(e.clientX-r.left)/r.width*au.duration;autoPage=-1}};
  try{const ms=navigator.mediaSession;ms.setActionHandler('play',()=>au.play());ms.setActionHandler('pause',()=>au.pause());ms.setActionHandler('nexttrack',()=>{if(PL.i<list.length-1)load(PL.i+1,true)});ms.setActionHandler('seekforward',()=>$('#bn')&&$('#bn').click());ms.setActionHandler('seekbackward',()=>{au.currentTime=Math.max(0,au.currentTime-5)})}catch(e){}
  load(start,false);
}

/* ---------- speech ---------- */
let voices=[];
const loadV=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}
function say(text,lang='en-US'){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=lang.startsWith('en')?0.8:0.95;
    const pre=lang.slice(0,2),v=voices.filter(v=>v.lang.replace('_','-').startsWith(pre));
    u.voice=v.find(x=>/google/i.test(x.name)&&x.lang.replace('_','-')===lang)||v.find(x=>x.lang.replace('_','-')===lang)||v[0]||null;
    speechSynthesis.speak(u)}catch(e){}
}
const firstKo=ko=>ko.split(/[,/]/)[0].trim();

/* ---------- words ---------- */
function noWords(pane){pane.innerHTML=`<div class="empty"><p class="h" style="font-size:24px;margin:0 0 6px">단어가 아직 없어요</p>엄마나 아빠에게 단어를 넣어 달라고 해요.</div>`}
function wordsMenu(u,pane){
  const W=words[u]||[];if(!W.length)return noWords(pane);
  const wr=(wrong[u]||[]).filter(en=>W.some(w=>w.en===en));
  pane.innerHTML=`<div class="menu">
   <button class="mb" id="m1"><span class="ic" style="background:var(--sky)">1</span><span><b>단어 익히기</b><span>${W.length}개 단어 카드</span></span></button>
   <button class="mb" id="m2"><span class="ic" style="background:var(--coral)">2</span><span><b>듣고 뜻 고르기</b><span>소리를 듣고 뜻을 골라요</span></span></button>
   <button class="mb" id="m3"><span class="ic" style="background:var(--good)">3</span><span><b>철자 맞추기</b><span>알파벳 카드로 단어를 만들어요</span></span></button>
   ${wr.length?`<button class="mb" id="m4" style="border-color:var(--bad)"><span class="ic" style="background:var(--bad)">${wr.length}</span><span><b>다시 볼 단어</b><span>틀렸던 단어만 연습해요</span></span></button>`:''}
  </div>${wdone.has(u)?'<p class="note">단어 도장을 받았어요!</p>':'<p class="note">2번과 3번을 끝까지 하면 단어 도장을 받아요</p>'}`;
  $('#m1').onclick=()=>flash(u,pane,W);
  $('#m2').onclick=()=>choose(u,pane,shuffle(W));
  $('#m3').onclick=()=>spell(u,pane,shuffle(W));
  if(wr.length)$('#m4').onclick=()=>choose(u,pane,shuffle(W.filter(w=>wr.includes(w.en))),true);
}
function addWrong(u,en){wrong[u]=wrong[u]||[];if(!wrong[u].includes(en))wrong[u].push(en);saveP()}
function fixWrong(u,en){if(wrong[u]){wrong[u]=wrong[u].filter(x=>x!==en);saveP()}}
function dots(n,i,res){return `<div class="dots">${Array.from({length:n},(_,k)=>`<i class="${k<i?(res[k]?'g':'b'):k===i?'c':''}"></i>`).join('')}</div>`}
function flash(u,pane,W){
  let i=0,show=false;
  const draw=()=>{const w=W[i];pane.innerHTML=`<div class="card">${dots(W.length,i,W.map(()=>1))}<div class="word">${esc(w.en)}</div>
   <button class="spk" id="sp" aria-label="듣기">${IC.speak}</button>
   ${show?`<div class="mean">${esc(w.ko)}</div>`:`<button class="btn sky" id="sh">뜻 보기</button>`}
   <div class="row"><button class="btn gh" id="pv">이전</button><button class="btn" id="nx">${i<W.length-1?'다음':'다 봤어요'}</button></div></div>`;
   $('#sp').onclick=()=>say(w.en);if(!show)$('#sh').onclick=()=>{show=true;draw()};
   $('#pv').onclick=()=>{if(i>0){i--;show=false;draw();say(W[i].en)}};
   $('#nx').onclick=()=>{if(i<W.length-1){i++;show=false;draw();say(W[i].en)}else wordsMenu(u,pane)}};
  draw();say(W[0].en);
}
function finishPractice(u,pane,kind,res,W){
  const ok=res.filter(Boolean).length;LS.set('pr.'+u+'.'+kind,1);
  if(LS.get('pr.'+u+'.c',0)&&LS.get('pr.'+u+'.s',0)){wdone.add(u);saveP()}
  pane.innerHTML=`<div class="card"><div class="h" style="font-size:30px">다 했어요!</div><div class="score">${ok}/${W.length}</div>
   <p style="margin:0">한 번에 맞힌 단어 ${ok}개</p>${wdone.has(u)?'<p class="fb g" style="margin:0">단어 도장 꽝!</p>':''}
   <div class="row"><button class="btn" id="ag">한 번 더</button><button class="btn gh" id="bk">단어 메뉴</button></div></div>`;
  $('#ag').onclick=()=>(kind==='c'?choose:spell)(u,pane,shuffle(W));$('#bk').onclick=()=>wordsMenu(u,pane);
}
function choose(u,pane,W,review){
  let i=0,miss=false;const res=[];
  const pool=[...new Set([...(words[u]||[]),...Object.values(words).flat()].map(w=>firstKo(w.ko)))];
  const draw=()=>{const w=W[i],right=firstKo(w.ko);
   const opts=shuffle([right,...shuffle(pool.filter(k=>k!==right)).slice(0,3)]);
   pane.innerHTML=`<div class="card">${dots(W.length,i,res)}<div class="qn">잘 듣고 뜻을 골라요</div>
    <button class="spk" id="sp" aria-label="다시 듣기">${IC.speak}</button><div class="fb" id="fb"></div>
    <div class="opts">${opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
   $('#sp').onclick=()=>say(w.en);say(w.en);
   pane.querySelector('.opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;
    if(b.dataset.o===right){b.classList.add('right');$('#fb').className='fb g';$('#fb').textContent=`딩동댕! ${w.en}`;res[i]=!miss;if(!miss)fixWrong(u,w.en);
      pane.querySelectorAll('.opt').forEach(x=>x.disabled=true);setTimeout(()=>{i++;miss=false;if(i<W.length)draw();else if(review)wordsMenu(u,pane);else finishPractice(u,pane,'c',res,W)},1100)}
    else{b.classList.add('wrong');b.disabled=true;miss=true;addWrong(u,w.en);$('#fb').className='fb b';$('#fb').textContent='다시 들어 볼까요?';say(w.en)}}};
  draw();
}
function spell(u,pane,W){
  let i=0,miss=false;const res=[];
  const draw=()=>{const w=W[i],chars=[...w.en];const need=chars.map((c,k)=>/[a-z]/i.test(c)?k:-1).filter(k=>k>=0);
   const tiles=shuffle(need.map(k=>chars[k].toLowerCase()));let fill=[];
   const ans=chars.map(c=>c.toLowerCase());
   const paint=()=>{let f=0;$('#sl').innerHTML=chars.map((c,k)=>/[a-z]/i.test(c)?`<span class="slot${fill[f]!=null?' f':''}" data-s="${f}">${fill[f]!=null?esc(tiles[fill[f++]]):(f++,'')}</span>`:`<span class="slot sp">${c===' '?'':esc(c)}</span>`).join('');
     $('#tl').innerHTML=tiles.map((t,k)=>`<button class="tile" data-t="${k}"${fill.includes(k)?' disabled':''}>${esc(t)}</button>`).join('')};
   pane.innerHTML=`<div class="card">${dots(W.length,i,res)}<div class="qn">뜻을 보고 단어를 만들어요</div><div class="mean">${esc(w.ko)}</div>
    <button class="spk" id="sp" aria-label="듣기">${IC.speak}</button><div class="slots" id="sl"></div><div class="fb" id="fb"></div><div class="tiles" id="tl"></div>
    <div class="row"><button class="btn gh" id="clr">지우기</button></div></div>`;
   paint();$('#sp').onclick=()=>say(w.en);
   $('#clr').onclick=()=>{fill=[];$('#sl').className='slots';paint()};
   $('#sl').onclick=e=>{const s=e.target.closest('.slot.f');if(!s)return;fill.splice(+s.dataset.s,1);$('#sl').className='slots';paint()};
   $('#tl').onclick=e=>{const t=e.target.closest('.tile');if(!t||t.disabled)return;fill.push(+t.dataset.t);paint();
    if(fill.length===need.length){const got=fill.map(k=>tiles[k]).join(''),want=need.map(k=>ans[k]).join('');
     if(got===want){$('#sl').className='slots good';$('#fb').className='fb g';$('#fb').textContent='딩동댕!';say(w.en);res[i]=!miss;if(!miss)fixWrong(u,w.en);setTimeout(()=>{i++;miss=false;if(i<W.length)draw();else finishPractice(u,pane,'s',res,W)},1200)}
     else{$('#sl').className='slots bad';miss=true;addWrong(u,w.en);$('#fb').className='fb b';$('#fb').textContent='조금 달라요. 틀린 칸을 눌러 빼 봐요'}}};
  };
  draw();
}

/* ---------- test ---------- */
function testMenu(u,pane){
  const W=words[u]||[];if(!W.length)return noWords(pane);
  const H=(tests[u]||[]).slice(-6).reverse();
  pane.innerHTML=`<div class="menu">
   <button class="mb" id="t1"><span class="ic" style="background:var(--sky)">A</span><span><b>듣고 뜻 쓰기</b><span>영어를 보고 들으며 한글 뜻을 써요</span></span></button>
   <button class="mb" id="t2"><span class="ic" style="background:var(--coral)">B</span><span><b>뜻 보고 영어 쓰기</b><span>한글 뜻을 보고 영어 단어를 써요</span></span></button></div>
   <p class="note">${Math.min(10,W.length)}문제예요. 다 쓰면 앱이 채점해 줘요.</p>
   ${H.length?`<div class="hist"><b class="h" style="font-size:20px">지난 시험</b>${H.map(r=>`<div><span>${esc(r.d)} · ${r.m==='a'?'듣고 뜻':'뜻 보고 영어'}</span><b>${r.s}/${r.n}</b></div>`).join('')}</div>`:''}`;
  $('#t1').onclick=()=>exam(u,pane,'a');$('#t2').onclick=()=>exam(u,pane,'b');
}
const normKo=s=>String(s).replace(/\(.*?\)/g,'').replace(/[~\s.,!?'"’“”]/g,'');
const stemKo=s=>s.replace(/(해요|해|하다|다|요)$/,m=>m.startsWith('해')||m==='하다'?'하':'');
function gradeKo(ans,ko){
  const a=normKo(ans);if(!a)return false;
  const vs=String(ko).split(/[,/]/).map(normKo).filter(Boolean);vs.push(normKo(ko));
  return vs.some(v=>a===v||stemKo(a)===stemKo(v)||(a.length>=2&&(v.includes(a)||a.includes(v))));
}
const normEn=s=>String(s).toLowerCase().replace(/[^a-z' ]/g,'').replace(/\s+/g,' ').trim();
function exam(u,pane,mode,only){
  const W=only||shuffle(words[u]).slice(0,10);let i=0;const ans=[];
  const ask=w=>{if(mode==='a')say(w.en);else say(firstKo(w.ko),'ko-KR')};
  const draw=()=>{const w=W[i];
   pane.innerHTML=`<form class="card" id="qf" autocomplete="off">${dots(W.length,i,[])}<div class="qn">${i+1} / ${W.length}</div>
    ${mode==='a'?`<div class="word">${esc(w.en)}</div><button type="button" class="spk" id="sp" aria-label="다시 듣기">${IC.speak}</button><label class="ql" for="ai">한글 뜻을 써요</label>`
    :`<div class="mean">${esc(w.ko)}</div><button type="button" class="spk" id="sp" aria-label="다시 듣기">${IC.speak}</button><label class="ql" for="ai">영어 단어를 써요</label>`}
    <input class="ain" id="ai" ${mode==='b'?'lang="en" autocapitalize="off" autocorrect="off" spellcheck="false"':'lang="ko"'} value="${esc(ans[i]||'')}">
    <div class="row">${i>0?'<button type="button" class="btn gh" id="pv">이전</button>':''}<button class="btn" id="nx">${i<W.length-1?'다음':'다 했어요, 채점!'}</button></div></form>`;
   const inp=$('#ai');setTimeout(()=>inp.focus(),50);
   $('#sp').onclick=()=>ask(w);
   if($('#pv'))$('#pv').onclick=()=>{ans[i]=inp.value;i--;draw()};
   $('#qf').onsubmit=e=>{e.preventDefault();ans[i]=inp.value.trim();i++;if(i<W.length){draw();ask(W[i])}else done()};
  };
  let rec=null;
  const done=()=>{
   const res=W.map((w,k)=>mode==='a'?gradeKo(ans[k]||'',w.ko):normEn(ans[k]||'')===normEn(w.en));
   const d=new Date(),ds=`${d.getMonth()+1}/${d.getDate()}`;
   if(!only){tests[u]=tests[u]||[];rec={d:ds,m:mode,s:0,n:W.length};tests[u].push(rec);tests[u]=tests[u].slice(-30)}
   const paint=()=>{const s=res.filter(Boolean).length;if(rec)rec.s=s;
    W.forEach((w,k)=>res[k]?fixWrong(u,w.en):addWrong(u,w.en));saveP();
    pane.innerHTML=`<div class="card"><div class="qn">${only?'틀린 것 다시 보기':'채점 결과'}</div><div class="score">${s}/${W.length}</div>
     <div class="fb ${s===W.length?'g':''}">${s===W.length?'만점이에요!':s>=W.length*.8?'아주 잘했어요!':'틀린 단어를 다시 연습해요'}</div>
     <ul class="rl">${W.map((w,k)=>`<li class="${res[k]?'ok':'no'}"><div><b>${esc(w.en)}</b><span>${esc(w.ko)}</span><small>내 답: ${esc(ans[k]||'(빈칸)')}</small></div><button class="ox" data-k="${k}" aria-label="채점 바꾸기">${res[k]?'O':'X'}</button></li>`).join('')}</ul>
     <p class="note" style="margin:0">채점이 이상하면 O·X를 눌러 바꿀 수 있어요</p>
     <div class="row">${res.some(r=>!r)?`<button class="btn" id="rb">틀린 것만 다시</button>`:''}<button class="btn gh" id="bk">시험 메뉴</button></div></div>`;
    pane.querySelector('.rl').onclick=e=>{const b=e.target.closest('.ox');if(!b)return;res[+b.dataset.k]=!res[+b.dataset.k];paint()};
    if($('#rb'))$('#rb').onclick=()=>exam(u,pane,mode,shuffle(W.filter((w,k)=>!res[k])));$('#bk').onclick=()=>testMenu(u,pane)};
   paint();
  };
  draw();ask(W[0]);
}

/* ---------- parent ---------- */
function allUnits(){const s=new Set([...units('L'),...units('C'),...units('X')]);for(let k=1;k<=8;k++)s.add('L'+k);if(Object.keys(CT).length)for(let k=1;k<=3;k++)s.add('C'+k);return[...s].sort((a,b)=>a[0]===b[0]?parseInt(a.slice(1))-parseInt(b.slice(1)):a<b?1:-1)}
function renderParent(){
  const us=allUnits(),Ls=us.filter(u=>u[0]==='L');
  const opt=(arr,sel)=>arr.map(u=>`<option value="${u}"${u===sel?' selected':''}>${esc(unitName(u))}${unitTitle(u)?' · '+esc(unitTitle(u)):''}</option>`).join('');
  const pu=LS.get('pu',lastU||'L1');
  app.innerHTML=`<header class="top"><div class="tbar"><button class="ib" data-go="home" aria-label="처음 화면">${IC.back}</button><h1 class="h">부모 메뉴<small>아이에게는 보이지 않는 설정이에요</small></h1></div></header>
  <main class="wrap pp">
   <section class="box"><h2 class="h">1. 음원 넣기</h2><p>학원 사이트에서 받은 mp3를 모두 골라요. 파일 이름(Lesson4_02_WP_A, Creative_Reading_SD1_BK1 등)을 보고 자동으로 나눠요. zip도 돼요.</p>
    <label class="pbtn"><input type="file" id="fa" accept="audio/*,.mp3,.m4a,.zip" multiple>mp3 파일 고르기</label><div class="msg" id="ma"></div></section>
   <section class="box"><h2 class="h">2. 자료 zip 넣기</h2><p>받은 자료 zip(${esc(CFG.pack||'자료 zip')})을 고르면 그림, 본문, 단어가 Lesson별로 한 번에 들어가요. 다시 넣으면 새것으로 바뀌어요.</p>
    <label class="pbtn"><input type="file" id="fz" accept=".zip,application/zip">자료 zip 고르기</label><div class="msg" id="mz"></div></section>
   <section class="box"><h2 class="h">3. 들어간 내용</h2><p>Lesson마다 무엇이 들어 있는지 보여 줘요.</p><div class="scroll"><table class="st"><thead><tr><th></th><th>음원</th><th>그림</th><th>본문</th><th>단어</th></tr></thead><tbody id="st"></tbody></table></div></section>
   <section class="box"><h2 class="h">4. 시험 기록</h2><div class="tbl" id="tr"></div></section>
   <details class="box"><summary class="h">직접 고치기 (필요할 때만)</summary>
   <section class="sub"><h3 class="h">단어 고치기</h3><p>자료 zip으로 이미 다 들어가 있어요. 학원 단어가 바뀌었을 때만 Lesson을 고르고 "불러오기"로 확인한 뒤 고쳐서 저장하세요. 한 줄에 "영어 = 뜻"이에요.</p>
    <select id="wl" aria-label="단어 넣을 Lesson">${opt(Ls,pu[0]==='L'?pu:'L1')}</select>
    <textarea id="wt" placeholder="# Lesson 1&#10;want = 원하다&#10;say = 말하다"></textarea>
    <div class="row" style="justify-content:flex-start"><button class="pbtn" id="ws">저장</button><button class="pbtn gh" id="wv">이 Lesson 단어 불러오기</button></div><div class="msg" id="mw"></div></section>
   <section class="sub"><h3 class="h">그림 고치기</h3><p>Lesson을 고르고 그림을 직접 추가하거나 지울 수 있어요.</p>
    <select id="pu" aria-label="사진 넣을 단원">${opt(us,pu)}</select>
    <div class="row" style="justify-content:flex-start"><label class="pbtn"><input type="file" id="fp" accept="image/*" multiple>그림 추가</label><button class="pbtn gh" id="pdel">이 단원 그림 모두 지우기</button></div>
    <div class="msg" id="mp"></div><div class="thumbs" id="thumbs"></div></section></details>
   <section class="box"><h2 class="h">5. 정리</h2><div class="row" style="justify-content:flex-start"><button class="pbtn gh" id="c1">학습 기록 지우기</button><button class="pbtn gh" id="c2">모든 데이터 지우기</button></div><p id="stor"></p></section>
  </main>`;
  const drawS=()=>{const rows=allUnits().filter(u=>u[0]!=='X');$('#st').innerHTML=rows.map(u=>{const a=tracks(u).length,ph=(photos[u]||[]).length,ps=passages[u]?'✓':'—',w=(words[u]||[]).length;
    return `<tr><th>${esc(unitName(u))}</th><td>${a||'—'}</td><td>${ph?ph+'장':'—'}</td><td>${u[0]==='L'?ps:'—'}</td><td>${u[0]==='L'?(w||'—'):'—'}</td></tr>`}).join('')};
  const drawA=()=>drawS();
  const drawW=()=>drawS();
  const drawT=()=>{const rows=[];for(const u of Object.keys(tests))for(const r of tests[u])rows.push(`<div><span>${esc(r.d)} · ${esc(unitName(u))} · ${r.m==='a'?'듣고 뜻':'뜻 보고 영어'}</span><b>${r.s}/${r.n}</b></div>`);$('#tr').innerHTML=rows.reverse().slice(0,20).join('')||'<div><span>아직 없음</span></div>'};
  let thumbURLs=[];
  const drawP=async()=>{thumbURLs.forEach(x=>URL.revokeObjectURL(x));thumbURLs=[];const u=$('#pu').value,ks=photos[u]||[];let h='';
    for(let k=0;k<ks.length;k++){let b=null;try{b=await tx('photos','readonly',s=>s.get(ks[k]))}catch(e){}if(!b)continue;const x=URL.createObjectURL(b);thumbURLs.push(x);h+=`<div class="th"><img src="${x}" alt=""><span>${k+1}</span><button data-del="${esc(ks[k])}" aria-label="사진 지우기">×</button></div>`}
    $('#thumbs').innerHTML=h;$('#mp').textContent=ks.length?`${ks.length}장`:''};
  cleanup.push(()=>thumbURLs.forEach(x=>URL.revokeObjectURL(x)));
  drawS();drawT();drawP();
  $('#fz').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('#mz');m.className='msg';m.textContent='넣는 중…';
    try{const r=await importPack(f,m);m.textContent=r.np||r.nw?`그림 ${r.np}장, 단어 ${r.nw}개를 넣었어요`:'zip 안에서 자료를 찾지 못했어요';drawS();drawP()}catch(err){m.className='msg e';m.textContent=err.message||'넣지 못했어요'}};
  try{navigator.storage.estimate().then(e=>{$('#stor').textContent=`이 폰에 저장된 용량: 약 ${Math.round((e.usage||0)/1048576)}MB`})}catch(e){}
  $('#fa').onchange=async e=>{const fs=[...e.target.files];e.target.value='';const m=$('#ma');m.className='msg';let n=0,extra='';
    try{const map=new Map(lib.map(x=>[x.id,x]));
      for(const f of fs){
        if(/\.zip$/i.test(f.name)){const ents=(await readZip(f)).filter(x=>/\.(mp3|m4a|wav|ogg)$/i.test(x.name)&&!/(^|\/)(__MACOSX|\._)/.test(x.name));
          for(const en of ents){const info=parseName(en.name),id=info.f;m.textContent=`${info.f} 넣는 중…`;const b=await entryBlob(f,en);await tx('audio','readwrite',s=>s.put(b,id));map.set(id,{id,...info});n++}
          const r=await importPack(f,m);extra+=(r.np?` · 사진 ${r.np}장`:'')+(r.nw?` · 단어 ${r.nw}개`:'')}
        else{const info=parseName(f.name),id=info.f;m.textContent=`${info.f} 넣는 중…`;await tx('audio','readwrite',s=>s.put(f,id));map.set(id,{id,...info});n++}
      }
      lib=[...map.values()];await saveMeta('lib',lib);try{await navigator.storage?.persist?.()}catch(e){}
      m.textContent=`음원 ${n}개${extra} 넣었어요`;drawA();drawW();drawP();
    }catch(err){m.className='msg e';m.textContent=err.message||'넣지 못했어요'}};
  $('#ws').onclick=async()=>{const fb=$('#wl').value,parsed=parseWords($('#wt').value,fb),ks=Object.keys(parsed).filter(k=>parsed[k].length);
    if(!ks.length){$('#mw').className='msg e';$('#mw').textContent='"영어 = 뜻" 형식의 줄을 찾지 못했어요';return}
    for(const k of ks)words[k]=parsed[k];await saveMeta('words',words);$('#mw').className='msg';$('#mw').textContent=ks.map(k=>`${unitName(k)} ${parsed[k].length}개`).join(', ')+' 저장했어요';drawW()};
  $('#wv').onclick=()=>{const u=$('#wl').value;$('#wt').value=`# ${unitName(u)}\n`+(words[u]||[]).map(w=>`${w.en} = ${w.ko}`).join('\n')};
  $('#pu').onchange=()=>{LS.set('pu',$('#pu').value);drawP()};
  $('#fp').onchange=async e=>{const fs=[...e.target.files];e.target.value='';const u=$('#pu').value;photos[u]=photos[u]||[];$('#mp').textContent='사진 넣는 중…';
    for(const f of fs){if(/\.zip$/i.test(f.name)){try{const r=await importPack(f,$('#mp'));drawW();$('#mw').className='msg';$('#mw').textContent=r.nw?`자료 zip에서 단어 ${r.nw}개를 넣었어요`:''}catch(err){$('#mp').textContent=err.message}continue}
      try{const b=await shrink(f);const k=`${u}/${Date.now()}-${Math.random().toString(36).slice(2,7)}`;await tx('photos','readwrite',s=>s.put(b,k));photos[u].push(k)}catch(err){}}
    await saveMeta('photos',photos);drawP()};
  $('#thumbs').onclick=async e=>{const b=e.target.closest('[data-del]');if(!b)return;const k=b.dataset.del,u=$('#pu').value;await tx('photos','readwrite',s=>s.delete(k));photos[u]=(photos[u]||[]).filter(x=>x!==k);await saveMeta('photos',photos);drawP()};
  twoTap($('#pdel'),'이 단원 사진 모두 지우기',async()=>{const u=$('#pu').value;for(const k of photos[u]||[])await tx('photos','readwrite',s=>s.delete(k));photos[u]=[];await saveMeta('photos',photos);drawP()});
  twoTap($('#c1'),'학습 기록 지우기',()=>{heard=new Set();pos={};wdone=new Set();tests={};wrong={};saveP();for(const k of Object.keys(localStorage))if(k.startsWith(CFG.ls+'pr.'))try{localStorage.removeItem(k)}catch(e){}drawT()});
  twoTap($('#c2'),'모든 데이터 지우기',async()=>{for(const s of['audio','photos','meta'])await tx(s,'readwrite',x=>x.clear());lib=[];words={};photos={};passages={};heard=new Set();pos={};wdone=new Set();tests={};wrong={};saveP();go('home')});
}
async function importPack(f,msg){
  const ents=await readZip(f),imgs=[],touched=new Set();let np=0,nw=0;
  for(const en of ents){const name=en.name.split('/').pop();
    const m=name.match(/^([LC])(\d+)[-_](\d+)\.(jpe?g|png|webp)$/i);
    if(m){imgs.push({en,u:m[1].toUpperCase()+(+m[2]),p:+m[3]});continue}
    if(/passages\.json$/i.test(name)){try{const b=await entryBlob(f,en),o=JSON.parse(await b.text());for(const k of Object.keys(o))if(/^[LC]\d+$/.test(k))passages[k]=o[k];await saveMeta('passages',passages)}catch(e){}continue}
    if(/\.txt$/i.test(name)&&!name.startsWith('._')){const b=await entryBlob(f,en),parsed=parseWords(await b.text());for(const k of Object.keys(parsed))if(parsed[k].length){words[k]=parsed[k];nw+=parsed[k].length}}}
  imgs.sort((a,b)=>a.u.localeCompare(b.u)||a.p-b.p);
  for(const it of imgs){
    if(!touched.has(it.u)){touched.add(it.u);for(const k of photos[it.u]||[])await tx('photos','readwrite',s=>s.delete(k));photos[it.u]=[]}
    if(msg)msg.textContent=`${unitName(it.u)} 사진 넣는 중…`;
    const b=await entryBlob(f,it.en),k=`${it.u}/${Date.now()}-${it.p}-${Math.random().toString(36).slice(2,6)}`;
    await tx('photos','readwrite',s=>s.put(b,k));photos[it.u].push(k);np++}
  if(np)await saveMeta('photos',photos);if(nw)await saveMeta('words',words);
  return{np,nw};
}
function twoTap(btn,label,fn){let armed=false,t;btn.onclick=()=>{if(!armed){armed=true;btn.textContent='한 번 더 누르면 지워져요';btn.classList.add('warn');t=setTimeout(()=>{armed=false;btn.textContent=label;btn.classList.remove('warn')},4000);return}clearTimeout(t);armed=false;btn.textContent=label;btn.classList.remove('warn');fn()}}
async function shrink(file){
  try{const bmp=await createImageBitmap(file);const sc=Math.min(1,1800/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    return await new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',0.85))}catch(e){return file}
}

(async()=>{
  try{db=await openDB();lib=(await tx('meta','readonly',s=>s.get('lib')))||[];words=(await tx('meta','readonly',s=>s.get('words')))||{};photos=(await tx('meta','readonly',s=>s.get('photos')))||{};passages=(await tx('meta','readonly',s=>s.get('passages')))||{}}
  catch(e){app.innerHTML='<div class="wrap"><div class="empty">이 브라우저에서는 저장 공간을 쓸 수 없어요. 크롬에서 열어 주세요.</div></div>';return}
  render();
})();
if(CFG.sw&&'serviceWorker' in navigator&&location.protocol==='https:')window.addEventListener('load',()=>navigator.serviceWorker.register(CFG.sw).catch(()=>{}));
}
