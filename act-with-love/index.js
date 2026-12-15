const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const kind=$$('.tabs button'), q=$('input'), ch=$('#chapter'), dialog=$('dialog');
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[’'\s.?!·:,\-]/g,'');
const sections=$$('section').map(el=>({el,label:norm(el.querySelector('h2').textContent),rows:[...el.querySelectorAll('article')].map(item=>({item,key:norm(item.querySelector(".detail").textContent)}))}));
let active='all';
function filter(){
 let count=0;
 const find=norm(q.value);const chapterOnly=find.match(/^(?:제)?([0-9]+)장$/);const englishOnly=find.match(/^chapter([0-9]+)$/);
 for(const b of kind)b.setAttribute('aria-pressed',String(b.dataset.kind===active));
 for(const {el,label,rows} of sections){
  let total=0;
  for(const {item,key} of rows){
   const yes=(!ch.value||ch.value===el.dataset.ch)&&(active==='all'||active===item.dataset.type)&&(!find||(chapterOnly?el.dataset.ch===chapterOnly[1]:englishOnly?new RegExp("chapter"+englishOnly[1]+"(?![0-9])").test(label+key):key.includes(find)||label.includes(find)));
   item.hidden=!yes;
   if(yes)total++;else item.querySelector("audio")?.pause();
  }
  count+=total;el.hidden=!total;
 }
 $('.status').hidden=active==='all'&&!q.value&&!ch.value;
 $('#result').textContent=(ch.value?ch.selectedOptions[0].textContent+' · ':'')+'자료 '+count+'개';
 $('#none').hidden=!!count;
}
kind.forEach(b=>b.onclick=()=>{active=b.dataset.kind;filter()});
q.oninput=ch.onchange=filter;
$('.reset').onclick=()=>{q.value=ch.value='';active='all';filter();kind[0].focus({preventScroll:true})};
$('.bundle').onclick=()=>dialog.showModal();
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
filter();

const clips=$$('audio');
const clock=seconds=>[Math.floor(seconds/60),Math.floor(seconds%60)].map(n=>String(n).padStart(2,'0')).join(':');
const cancelSeek=new WeakMap();
clips.forEach(clip=>{
 const root=clip.closest('.listen'),panel=root.querySelector('details'),lines=[...panel.querySelectorAll('.utterance')];
 const article=clip.closest('article'),picker=root.querySelector('.voice-switch');
 const toggle=panel.querySelector('.stop');
 let url=clip.src,pending=null,current;
 const cache=new Map();
 const state=()=>{toggle.textContent=pending?'불러오는 중':clip.paused?(clip.currentTime?'계속 듣기':'재생'):'일시 정지'};
 const start=()=>clip.play().catch(error=>{if(error.name!=='AbortError')toggle.textContent='다시 듣기'});
 const stopSeek=()=>{pending=null;state()};
 cancelSeek.set(clip,stopSeek);
 clip.addEventListener('play',()=>{
  for(const other of clips)if(clip!==other){
   cancelSeek.get(other)?.();
   if(!other.paused)other.pause();
  }
  state();
 });
 clip.addEventListener('pause',state);
 toggle.onclick=()=>pending?stopSeek():clip.paused?start():clip.pause();state();
 const lineIndex=()=>pending?.index??lines.findLastIndex(row=>Number(row.firstElementChild.dataset.at)<=clip.currentTime+.08);
 const mark=()=>{
  if(!panel.open)return;
  const line=lines[lineIndex()];
  if(line===current)return;
  if(current)current.classList.remove('now');
  if(line)line.classList.add('now');
  current=line;
 };
 panel.ontoggle=mark;
 clip.addEventListener('timeupdate',mark);
 clip.addEventListener('seeked',mark);
 async function jump(index,play){
  const at=Number(lines[index].firstElementChild.dataset.at);
  const request=pending={index,play},src=url;
  // Keep a separate seekable copy for each voice on servers without range support.
  if(at>0&&!clip.src.startsWith('blob:')&&(!clip.seekable.length||clip.seekable.end(0)<at)){
   clip.pause();
   state();
   try{
    if(!cache.has(src))cache.set(src,fetch(src).then(r=>{if(!r.ok)throw new Error();return r.blob()}).then(data=>URL.createObjectURL(data)));
    const objectURL=await cache.get(src);
    if(request!==pending)return;
    if(article.hidden){stopSeek();return}
    if(clip.src!==objectURL)clip.src=objectURL;
   }catch{
    cache.delete(src);
    if(request!==pending)return;
    stopSeek();toggle.textContent='다시 듣기';return;
   }
  }
  pending=null;
  clip.currentTime=at;
  if(play)start();
  mark();state();
 }
 panel.addEventListener('click',e=>{
  const stamp=e.target.closest('button[data-at]');
  if(stamp)jump(lines.indexOf(stamp.parentElement),true);
 });
 if(picker){
  const choices=[...picker.querySelectorAll('[data-voice]')],download=article.querySelector('.dl');
  const key='act-with-love:'+article.id+':voice';
  function choose(button){
   if(button.getAttribute('aria-pressed')==='true')return;
   const index=clip.ended?0:Math.max(0,lineIndex()),play=pending?.play??!clip.paused;
   pending=null;
   clip.pause();
   const {voice,label,url:path,starts,download:filename}=button.dataset;
   for(const choice of choices)choice.setAttribute('aria-pressed',String(choice===button));
   url=new URL(path,document.baseURI).href;
   clip.src=path;
   clip.setAttribute('aria-label',picker.dataset.title+' '+label);
   download.href=path;download.download=filename;
   download.firstChild.textContent=label+' MP3';
   download.setAttribute('aria-label',filename+' 다운로드');
   JSON.parse(starts).forEach((time,i)=>{
    const stamp=lines[i].firstElementChild;
    stamp.dataset.at=Math.max(0,time-Number(picker.dataset.lead)).toFixed(2);
    stamp.textContent=clock(time);
    stamp.setAttribute('aria-label',clock(time)+'부터 '+label+'로 재생');
   });
   try{localStorage.setItem(key,voice)}catch{}
   if(index||play)jump(index,play);
   else{mark();state()}
  }
  choices.forEach(button=>button.onclick=()=>choose(button));
  try{
   const saved=localStorage.getItem(key);
   const button=choices.find(b=>b.dataset.voice===saved);
   if(button)choose(button);
  }catch{}
 }
 panel.querySelector('.fold').onclick=()=>{
  panel.open=false;
  const summary=panel.querySelector('summary');
  summary.focus({preventScroll:true});summary.scrollIntoView({block:'center'});
 };
});
