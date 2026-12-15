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
clips.forEach(clip=>{
 const root=clip.closest('.listen'),panel=root.querySelector('details'),lines=[...panel.querySelectorAll('.utterance')];
 const toggle=panel.querySelector('.stop');
 const state=()=>{toggle.textContent=clip.paused?(clip.currentTime?'계속 듣기':'재생'):'일시 정지'};
 const start=()=>clip.play().catch(()=>{toggle.textContent='다시 듣기'});
 clip.addEventListener('play',()=>{for(const other of clips)if(clip!==other&&!other.paused)other.pause();state()});
 clip.addEventListener('pause',state);
 toggle.onclick=()=>clip.paused?start():clip.pause();state();
 let current;
 const mark=()=>{
  if(!panel.open)return;
  const line=lines.findLast(row=>Number(row.firstElementChild.dataset.at)<=clip.currentTime+.08);
  if(line===current)return;
  if(current)current.classList.remove('now');
  if(line)line.classList.add('now');
  current=line;
 };
 panel.ontoggle=mark;
 clip.addEventListener('timeupdate',mark);
 clip.addEventListener('seeked',mark);
 // A full response without byte ranges cannot be sought reliably in every browser.
 const url=clip.src;
 let cached=null, playID=0;
 panel.addEventListener('click',async e=>{
  const stamp=e.target.closest('button[data-at]');
  if(!stamp)return;
  const at=Number(stamp.dataset.at), request=++playID;
  if(!clip.src.startsWith('blob:')&&(!clip.seekable.length||clip.seekable.end(0)<at)){
   clip.pause();
   toggle.textContent='불러오는 중';
   try{
    cached??=fetch(url).then(r=>{if(!r.ok)throw new Error();return r.blob()}).then(data=>URL.createObjectURL(data));
    const objectURL=await cached;
    if(request!==playID||clip.closest('article').hidden){state();return}
    if(clip.src!==objectURL)clip.src=objectURL;
   }catch{cached=null}
  }
  clip.currentTime=at;
  start();
  mark();
 });
 panel.querySelector('.fold').onclick=()=>{
  panel.open=false;
  const summary=panel.querySelector('summary');
  summary.focus({preventScroll:true});summary.scrollIntoView({block:'center'});
 };
});
