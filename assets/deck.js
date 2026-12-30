/* Deck engine, shared by every deck since 30 Dec 2026. A deck page holds its own
   prompts (P_), drawings (F), icons and slides (S), then loads this file.
   Styles are in assets/deck.css. A fix here reaches every deck. */
const deck = document.getElementById('deck');
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const flow=t=>{const out=[];for(const raw of t.split('\n')){const l=raw.replace(/\s+$/,'');const prev=out.length?out[out.length-1]:'';const item=x=>/^\s*([-•*]|\d+[.)])\s/.test(x)||/^[A-Z][A-Z0-9 ]{2,}:/.test(x);const indented=/^\s+\S/.test(raw);if(l===''){out.push('');}else if(prev!==''&&(indented||/^[a-z]/.test(l)||(!item(l)&&!item(prev)))){out[out.length-1]=prev+' '+l.trim();}else{out.push(l);}}return out.join('\n');};

/* Fill in the blanks. A bracket in capitals, like [CHECK], is an answer
   marker and never becomes a blank. Answers are keyed by the blank's own
   words, so one answer fills that blank in every prompt in the deck.
   Nothing typed means the authored text, byte for byte. */
const FKEY='magnum-'+(location.pathname.split('/').filter(x=>x&&x!=='index.html').pop()||'deck')+'-fill';
let FV={};try{FV=JSON.parse(localStorage.getItem(FKEY)||'{}');}catch(e){}
const fsave=()=>{try{localStorage.setItem(FKEY,JSON.stringify(FV));}catch(e){}};
const blanks=p=>{const out=[];(p.match(/\[[^\]]+\]/g)||[]).forEach(b=>{const l=b.slice(1,-1);if(/[a-z]/.test(l)&&!out.includes(l))out.push(l);});return out;};
const fk=l=>l.replace(/\s+/g,' ');
const filled=i=>{let t=S[i].prompt;blanks(t).forEach(l=>{const v=(FV[fk(l)]||'').trim();if(v)t=t.split('['+l+']').join(v);});return t;};

const NAME=document.title.split(' · ')[0];
const LAST=S.length-1;
const NPROMPTS=S.filter(x=>x.prompt).length;
const two=n=>String(n).padStart(2,'0');
const pnum=i=>S.slice(0,i+1).filter(x=>x.prompt).length;
const plain=h=>h.replace(/<[^>]+>/g,'');
const kickText=(s,i)=>s.prompt?`${s.sec} · Prompt ${pnum(i)}`:(s.sec||'');
const icon=k=>DSI[k]||ICONS[k]||'';

/* The prompt on screen: lever labels marked, blanks as chips you tap to
   fill. Display only. Copy always reads S[i].prompt through filled(). */
function promptHTML(i){
  return esc(flow(S[i].prompt))
    .replace(/^(Role|Context|Constraints|Tone|Format|Output):/gm,'<span class="lv">$1:</span>')
    .replace(/\[([^\]]+)\]/g,(m,l)=>{
      if(!/[a-z]/.test(l))return `<span class="mk">${m}</span>`;
      const v=(FV[fk(l)]||'').trim();
      return `<span class="bl${v?' on':''}" data-i="${i}" data-l="${l.replace(/"/g,'&quot;')}" title="Tap to fill in">${v?esc(v):l}</span>`;
    });
}
function paintPrompt(i){document.querySelectorAll(`pre[data-p="${i}"]`).forEach(pre=>{pre.innerHTML=promptHTML(i);});}

/* Content blocks, shared by both renderers */
const ptsH=s=>s.pts&&s.pts.length?`<ul class="points">${s.pts.map(p=>`<li>${p.replace(/Talk-It-Out/g,'<span style="white-space:nowrap">Talk-It-Out</span>')}</li>`).join('')}</ul>`:'';
const noteH=s=>s.note?`<p class="note">${s.note}</p>`:'';
const lookH=s=>s.look&&s.look.length?`<div class="look"><div class="lk">${s.lookhead||'What to look for'}</div><ol${s.look.length===2?' class="two"':''}>${s.look.map(a=>`<li>${a}</li>`).join('')}</ol></div>`:'';
const metaH=s=>s.meta?`<div class="meta">${s.meta.map(m=>`<div><b>${m[0]}</b>${m[1]}</div>`).join('')}</div>`:'';
const illH=s=>`<figure class="ill"><img src="${s.ill[0]}" alt="${s.ill[1]}" width="1376" height="768" decoding="async"><figcaption>Illustration: Magnum AI</figcaption></figure>`;
const artH=s=>s.ill?illH(s):figH(s);
/* Drawings: labels are read like everything else, so tiny mono capitals become
   sentence case in the reading face, a quarter larger. Capitals only change
   when the whole label is in capitals. */
const PROPER={ai:'AI',claude:'Claude',duet:'Duet',buffer:'Buffer',faqs:'FAQs',mon:'Mon',tue:'Tue',wed:'Wed',thu:'Thu',fri:'Fri',sat:'Sat',sun:'Sun',nov:'Nov'};
function figText(svg){
  const box=document.createElement('div');box.innerHTML=svg;let last=null;
  box.querySelectorAll('text').forEach(t=>{
    const at=n=>{const e=t.closest('['+n+']');return e?e.getAttribute(n):'';};
    const mono=/Mono/.test(at('font-family')),z=parseFloat(at('font-size'))||12,raw=t.textContent;
    const here={x:t.getAttribute('x'),y:+t.getAttribute('y'),z};
    const cont=last&&last.x===here.x&&last.z===z&&here.y-last.y>0&&here.y-last.y<=20;last=here;
    if(raw===raw.toUpperCase()&&/[A-Z]/.test(raw)&&!t.children.length){
      let v=raw.toLowerCase().replace(/[a-z]+/g,w=>PROPER[w]||w);
      if(!cont)v=v.replace(/(^|[.?:·]\s+|^[“"])([a-z])/g,(m,p,c)=>p+c.toUpperCase());
      t.textContent=v;
    }
    if(mono){t.setAttribute('font-family','IBM Plex Sans');t.setAttribute('font-weight','600');t.setAttribute('font-size',Math.max(13,z*1.25));}
    if(!/Oswald/.test(at('font-family')))t.setAttribute('letter-spacing','0');
  });
  return box.innerHTML;
}
const figH=s=>{
  if(!s.fig)return '';
  const [art,cap]=F[s.fig],pic=/<image /.test(art);
  return `<div class="fig${pic?' pic':''}">${pic?art.replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" '):figText(art)}<div class="cap">${cap.split('<br>').pop()}</div></div>`;
};
const splitH=s=>s.split?`<div class="split"><div class="b"><h3>${s.split[0][0]}</h3>${s.split[0].slice(1).map(t=>`<p>${t}</p>`).join('')}</div><div class="a"><h3>${s.split[1][0]}</h3>${s.split[1].slice(1).map(t=>`<p>${t}</p>`).join('')}</div></div>`:'';
const bandsH=s=>{
  if(!s.rows)return '';
  const hd=s.rowhead||["Step","What we do","Why it matters"], num=!s.rowhead;
  return `<div class="bands${num?' num':''}"><div class="bhead">${num?'<span></span>':''}<span>${hd[0]}</span><span>${hd[1]}</span><span>${hd[2]}</span></div>${s.rows.map((r,k)=>`<div class="band">${num?`<span class="bi" data-n="${k+1}" aria-hidden="true"></span>`:''}<div class="bn">${num?'':`<small>${hd[0]}</small>`}${r[0]}</div><div class="bl1"><small>${hd[1]}</small>${r[1]}</div><div class="bl2"><small>${hd[2]}</small>${r[2]}</div></div>`).join('')}</div>`;
};
const GO=/<br>\s*(<a class="goto"[\s\S]*?<\/a>)\s*$/;
const tilesH=s=>{
  if(!s.tiles)return '';
  return `<div class="grid ${s.tiles.length>3?'many':'three'}${s.tiles.some(t=>t[3]&&ICONS[t[3]])?' cards':''}">${s.tiles.map(t=>{
    let body=t[2],go='';const m=body.match(GO);if(m){go=m[1];body=body.replace(GO,'');}
    return `<div class="tile ${t[0]}">${t[3]?icon(t[3]):''}<h3>${t[1]}</h3><p>${body}</p>${go}</div>`;}).join('')}</div>`;
};
const icoH=s=>s.ic&&DSI[s.ic[0]]?`<div class="icorow"><span>${s.ic[1]}</span>${DSI[s.ic[0]]}</div>`:'';
const kickH=(s,i)=>`<div class="kick"><span class="kn" data-n="${two(i)}" aria-hidden="true"></span><span class="kt">${kickText(s,i)}</span></div>`;

/* ---------- laptop: one slide per section, four layouts ---------- */
S.forEach((s,i)=>{
  const el=document.createElement('section');
  const L=s.cover?'cover':s.prompt?'prompt':s.tiles?'tiles':s.rows?'rows':'statement';
  el.className=`slide L-${L}`+(s.cover?' cover':'');
  el.dataset.layout=L;
  let h='';
  if(s.cover){
    h=`<div class="ctop"><img class="badge" src="../assets/logos/magnum-badge-ring-navy-red-ai.svg" alt="Magnum AI"><div class="clabel"><b>${s.sub||''}</b>${LAST} slides · ${NPROMPTS} prompts</div></div>
      <div class="bd${s.ill?' has-ill':''}"><div><h1${plain(s.h).length>40?' class="long"':''}>${s.h}</h1>${noteH(s)}</div>${artH(s)}</div>`;
  }else{
    h=`<div class="hd">${kickH(s,i)}<div class="hrow"><h1>${s.h}</h1>${icoH(s)}</div></div>`;
    if(L==='prompt'){
      const nb=blanks(s.prompt).length;
      h+=`<div class="bd"><div class="railwrap"><div class="rail">${s.pts&&s.pts.length?`<ul>${s.pts.map(p=>`<li>${p}</li>`).join('')}</ul>`:''}<div><div class="rk">Where</div><p>${s.where}</p></div>${s.after&&s.after.length?`<div><div class="rk">Then</div><ol>${s.after.map(a=>`<li>${a}</li>`).join('')}</ol></div>`:''}</div></div>
        ${s.look?'<div class="panecol">':''}<div class="pane"><div class="pane-head"><div><span class="pl">The prompt</span><span class="ps">${nb?'Tap a blank to fill it, then copy':'Copy it, then paste it in'}</span></div><div class="btns">${nb?`<button class="pbtn" data-fill="${i}">Fill in</button>`:''}<button class="pbtn" data-expand="${i}">Expand</button><button class="pbtn copy" data-copy="${i}">Copy</button></div></div><div class="prewrap"><pre data-p="${i}"></pre></div></div>${lookH(s)}${s.look?'</div>':''}</div>`;
    }else if(s.fig){
      h+=`<div class="bd two"><div class="col">${ptsH(s)}${splitH(s)}${noteH(s)}${metaH(s)}</div>${figH(s)}</div>`;
    }else{
      h+=`<div class="bd${s.pts&&s.pts.length&&!s.rows&&!s.tiles&&!s.split?' big':''}">${bandsH(s)}${tilesH(s)}${splitH(s)}${ptsH(s)}${noteH(s)}${metaH(s)}</div>`;
    }
  }
  el.innerHTML=h;
  deck.appendChild(el);
});

/* ---------- phone: the same slides as one page ---------- */
const page=document.getElementById('page');
(function(){
  let ph=`<div class="pbar"><a class="pmark" href="../" aria-label="Magnum AI members area"><img src="../assets/logos/magnum-mark.svg" alt=""></a><span class="ptitle">${NAME}</span><button type="button" onclick="toggleMenu()">Sections</button></div>`;
  S.forEach((s,i)=>{
    if(s.cover){ph+=`<section class="pcover" id="p0"><div class="clabel">${s.sub?s.sub+' · ':''}${LAST} slides · ${NPROMPTS} prompts</div><h2>${s.h}</h2>${s.note?`<p>${s.note}</p>`:''}${artH(s)}</section>`;return;}
    let b=`<section class="psec" id="p${i}">${kickH(s,i)}<h2>${s.h}</h2>${icoH(s)}`;
    if(s.prompt){
      const nb=blanks(s.prompt).length;
      b+=`${ptsH(s)}<p class="pwhere"><b>Where</b>${s.where}</p><div class="ppc${s.prompt.length>700?' fold long':''}"><div class="phd"><div><div class="pl">The prompt</div><div class="ps">${nb?'Tap a blank to fill it, then copy':'Copy it, then paste it in'}</div></div><div class="btns${nb?'':' one'}">${nb?`<button class="pbtn" data-fill="${i}">Fill in</button>`:''}<button class="pbtn copy" data-copy="${i}">Copy</button></div></div><pre data-p="${i}"></pre><button class="pmore" type="button">Read the whole prompt</button></div>${lookH(s)}${s.after&&s.after.length?`<div class="pthen"><div class="rk">Then</div><ol>${s.after.map(a=>`<li>${a}</li>`).join('')}</ol></div>`:''}`;
    }else{
      b+=bandsH(s)+tilesH(s)+splitH(s)+ptsH(s)+figH(s)+noteH(s)+metaH(s);
    }
    ph+=b+'</section>';
  });
  ph+=`<div class="pend"></div><nav class="pnext" aria-label="Where you are"><span id="pcount"></span><span class="pline"><i id="pfill"></i></span><button type="button" id="pnext"></button></nav>`;
  page.innerHTML=ph;
})();
S.forEach((s,i)=>{if(s.prompt)paintPrompt(i);});

const slides=[...deck.querySelectorAll('.slide')];
const phoneMQ=matchMedia('(max-width:760px)');
const isPhone=()=>phoneMQ.matches;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let cur=0;

/* One type scale for every slide. A crowded slide steps the whole scale down
   together, to .9 or .8, so a deck only ever shows three sets of sizes. */
const STEPS=[1,.9,.8];
function grow(i){
  const sl=slides[i];if(!sl||isPhone())return;
  sl.removeAttribute('data-tight');const bd=sl.querySelector('.bd'); /* the body must fit without eating the bottom margin */
  for(const g of STEPS){sl.style.setProperty('--g',g);if(sl.scrollHeight<=sl.clientHeight+1&&(!bd||bd.scrollHeight<=bd.clientHeight+1))return;}
  sl.setAttribute('data-tight','');
}

function remember(i){if(i<1)return;try{localStorage.setItem('magnum-last',JSON.stringify({p:location.pathname,n:NAME,i:i,t:LAST,h:plain(S[i].h)}));var P=JSON.parse(localStorage.getItem('magnum-progress')||'{}'),k=location.pathname.replace(/index\.html$/,''),o=P[k]||{};P[k]={i:Math.max(o.i||0,i),t:LAST};localStorage.setItem('magnum-progress',JSON.stringify(P));}catch(e){}}
function show(n){
  cur=Math.max(0,Math.min(slides.length-1,n));
  if(isPhone()){scrollToSec(cur,true);return;}
  slides.forEach((s,i)=>s.classList.toggle('on',i===cur));
  document.getElementById('sec').textContent=S[cur].sec||'';
  document.getElementById('count').textContent=cur===0?'':`${cur} / ${LAST}`;
  document.getElementById('fill').style.width=(cur/LAST*100)+'%';
  history.replaceState(null,'',cur?('#'+cur):location.pathname);
  remember(cur);
  slides[cur].scrollTop=0;
  grow(cur);
  checkMore();
}
function nav(i){if(isPhone())scrollToSec(i);else show(i);}
function goTo(id){const n=S.findIndex(x=>x.id===id);if(n>=0)nav(n);return false;}

// Skip basics: slides marked basic:true drop out of Next and Back when the
// switch is on, so one deck serves a room that already knows the basics.
let skip=/[?&]short\b/.test(location.search);
const hasBasics=S.some(s=>s.basic);
function step(d){let n=cur+d;while(skip&&n>0&&n<slides.length&&S[n].basic)n+=d;if(n<0||n>slides.length-1)return;show(n);}
function toggleSkip(){skip=!skip;paintSkip();if(skip&&S[cur].basic)step(1);}
function paintSkip(){const b=document.getElementById('skipbtn');b.hidden=!hasBasics;b.classList.toggle('on',skip);b.textContent=skip?'Basics off':'Skip basics';document.getElementById('menu').classList.toggle('skip',skip);}
document.getElementById('next').onclick=()=>step(1);
document.getElementById('prev').onclick=()=>step(-1);
document.addEventListener('keydown',e=>{
  if(isPhone())return;
  if(document.getElementById('reader').classList.contains('on')){if(e.key==='Escape')closeReader();return;}
  if(document.getElementById('menu').classList.contains('on')&&e.key==='Escape'){toggleMenu();return;}
  if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();step(1);}
  if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();step(-1);}
  if(e.key==='m'||e.key==='M'){toggleMenu();}
  if(e.key==='b'||e.key==='B'){toggleSkip();}
});

/* sections: a short list to jump between parts of the deck, not every slide */
const ml=document.getElementById('menulist');
const SECS=[];
S.forEach((s,i)=>{if(i===0)return;const L=SECS[SECS.length-1];if(L&&L.name===s.sec)L.n++;else SECS.push({name:s.sec||NAME,start:i,n:1});});
SECS.forEach((g,k)=>{
  const li=document.createElement('li');const b=document.createElement('button');b.type='button';
  b.innerHTML=`<span class="n" data-n="${two(k+1)}" aria-hidden="true"></span><span class="t">${esc(g.name)}</span><span class="c">${g.n===1?'1 slide':g.n+' slides'}</span>`;
  b.onclick=()=>{toggleMenu();nav(g.start);};li.appendChild(b);ml.appendChild(li);g.li=li;
});
function toggleMenu(){
  const m=document.getElementById('menu');const open=m.classList.toggle('on');
  if(open){SECS.forEach(g=>g.li.classList.toggle('cur',cur>=g.start&&cur<g.start+g.n));const c=ml.querySelector('.cur button')||ml.querySelector('button');if(c)c.focus();}
}
document.getElementById('menu').addEventListener('click',e=>{if(e.target.id==='menu')toggleMenu();});
paintSkip();

/* "More below" on the prompt and on the rail beside it */
function checkMore(){
  const sl=slides[cur];if(!sl)return;
  sl.querySelectorAll('.panecol').forEach(c=>{const pre=c.querySelector('pre'),lk=c.querySelector('.look');const over=()=>pre.scrollHeight-pre.clientHeight>8||lk.scrollHeight-lk.clientHeight>4;c.classList.remove('norm','tight');if(over()){c.classList.add('norm');if(over())c.classList.add('tight');}});
  sl.querySelectorAll('.pane').forEach(p=>{const pre=p.querySelector('.prewrap pre');p.classList.toggle('more',pre.scrollHeight-pre.clientHeight-pre.scrollTop>8);});
  sl.querySelectorAll('.railwrap').forEach(w=>{const r=w.firstElementChild;w.classList.toggle('more',r.scrollHeight-r.clientHeight-r.scrollTop>8);});
}
deck.querySelectorAll('.prewrap pre,.rail').forEach(el=>el.addEventListener('scroll',checkMore));

/* copy, fill in, expand: one handler for both renderers */
async function copyPrompt(i,b){
  const t=filled(i);
  try{await navigator.clipboard.writeText(t);}
  catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();}
  if(!b.dataset.lab)b.dataset.lab=b.textContent;
  b.textContent='Copied';b.classList.add('done');
  clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent=b.dataset.lab;b.classList.remove('done');},1800);
}
function openReader(i){document.getElementById('rwhere').textContent=S[i].where;document.getElementById('rpre').textContent=flow(filled(i));document.getElementById('rcopy').dataset.copy=i;document.getElementById('reader').classList.add('on');document.getElementById('rpre').scrollTop=0;}
function closeReader(){document.getElementById('reader').classList.remove('on');}
let fCur=0;
function openFill(i,focusLabel){
  fCur=i;const box=document.getElementById('ffields');box.innerHTML='';
  let focusEl=null;
  blanks(S[i].prompt).forEach((l,k)=>{
    const lab=document.createElement('label');lab.htmlFor='fb'+k;lab.textContent=fk(l);
    const ta=document.createElement('textarea');ta.id='fb'+k;ta.value=FV[fk(l)]||'';
    ta.oninput=()=>{FV[fk(l)]=ta.value;fsave();document.getElementById('fpre').textContent=filled(i);};
    box.appendChild(lab);box.appendChild(ta);
    if(focusLabel&&fk(l)===fk(focusLabel))focusEl=ta;
  });
  document.getElementById('fpre').textContent=filled(i);
  document.getElementById('fcopy').dataset.copy=i;
  document.getElementById('filler').classList.add('on');
  (focusEl||box.querySelector('textarea')||{focus(){}}).focus();
}
function closeFill(){document.getElementById('filler').classList.remove('on');S.forEach((s,i)=>{if(s.prompt)paintPrompt(i);});checkMore();}
document.getElementById('fclose').onclick=closeFill;
document.getElementById('fclear').onclick=()=>{blanks(S[fCur].prompt).forEach(l=>delete FV[fk(l)]);fsave();openFill(fCur);};
document.addEventListener('keydown',e=>{if(!document.getElementById('filler').classList.contains('on'))return;e.stopImmediatePropagation();if(e.key==='Escape')closeFill();},true);
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-copy]');if(c){copyPrompt(+c.dataset.copy,c);return;}
  const f=e.target.closest('[data-fill]');if(f){openFill(+f.dataset.fill);return;}
  const x=e.target.closest('[data-expand]');if(x){openReader(+x.dataset.expand);return;}
  const bl=e.target.closest('pre .bl');if(bl){openFill(+bl.dataset.i,bl.dataset.l);return;}
  const mo=e.target.closest('.pmore');
  if(mo){const card=mo.closest('.ppc');const folded=card.classList.toggle('fold');mo.textContent=folded?'Read the whole prompt':'Fold it away';if(folded)card.scrollIntoView({block:'start'});}
});

/* phone: where you are, and what is next */
let pcur=-1;
function scrollToSec(i,instant){
  const el=document.getElementById('p'+i);if(!el)return;
  const top=i?el.getBoundingClientRect().top+window.scrollY-58:0;
  window.scrollTo({top,behavior:(instant||calm.matches)?'auto':'smooth'});
}
function pTrack(){
  if(!isPhone())return;
  const y=window.innerHeight*.35;let k=0;
  for(let i=1;i<S.length;i++){const el=document.getElementById('p'+i);if(el&&el.getBoundingClientRect().top<=y)k=i;else break;}
  if(k===pcur)return;
  pcur=k;cur=k;
  document.getElementById('pcount').textContent=`${two(k)} / ${LAST}`;
  document.getElementById('pfill').style.width=(k/LAST*100)+'%';
  document.getElementById('pnext').innerHTML=k<LAST?`Next <b>${plain(S[k+1].h)}</b>`:'Back to <b>the top</b>';
  history.replaceState(null,'',k?('#'+k):location.pathname);
  remember(k);
}
document.getElementById('pnext').onclick=()=>scrollToSec(pcur<LAST?pcur+1:0);
window.addEventListener('scroll',pTrack,{passive:true});

/* Fit every slide to the screen. Slides are laid out for a box of FIT_W
   by FIT_H and zoomed to the deck area. Prompt text and the rail beside it
   hold a real-pixel floor through --z, so a small window scrolls them
   rather than shrinking them. */
const FIT_W=1340, FIT_H=770;
function fit(){
  if(isPhone())return;
  const r=deck.getBoundingClientRect();
  const z=Math.max(0.4,Math.min(r.width/FIT_W,r.height/FIT_H,1.6));
  slides.forEach(s=>{s.style.zoom=z;});
  document.documentElement.style.setProperty('--z',z);
  grow(cur);
  checkMore();
}
window.addEventListener('resize',fit);
phoneMQ.addEventListener('change',()=>{if(isPhone()){pcur=-1;scrollToSec(cur,true);pTrack();}else{fit();show(cur);}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fit();});

const start=parseInt(location.hash.slice(1))||0;
fit();
if(isPhone()){cur=start;requestAnimationFrame(()=>{scrollToSec(start,true);pTrack();});}
else show(start);
