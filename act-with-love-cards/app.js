'use strict';
const icons={
 cards:'<path d="M6 16 3 6l9-3 1 3M8 7l10-2 3 14-10 2z"/><path d="m12 12 2.5-1.5L17 12l-1.7 3z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6Zm0 0v14"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.7 2.5Q12 12.4 12 14m0 3v.1"/>',
 solo:'<circle cx="12" cy="7" r="3.7"/><path d="M4.6 20c.2-9 14.6-9 14.8 0"/>',
 couple:'<circle cx="9" cy="7.3" r="3.5"/><path d="M1.7 20c.2-9 14.2-9 14.4 0m-.9-16a3.5 3.5 0 0 1 0 6.8M17.3 14Q22 15 22 20"/>',
 group:'<circle cx="12" cy="7.8" r="3"/><path d="M6.2 20c0-8.2 11.6-8.2 11.6 0M5.4 6a2.6 2.6 0 1 0 0 5.2M1 18q0-4 4.5-4.5M18.6 6a2.6 2.6 0 1 1 0 5.2M23 18q0-4-4.5-4.5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',back:'<path d="M20 12H4m7 7-7-7 7-7"/>',
 shuffle:'<path d="M3 6h2C11 6 13 18 19 18h2m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-4q3-4 5-4h2m-3-3 3 3-3 3"/>',
 spark:'<path d="M10 4c.8 6 1.8 7.2 7.5 8C12 13 11 14 10 20c-.9-6-2-7-7.5-8C8 11.1 9 10 10 4Z"/><path d="M18.5 2v5m-2.5-2.5h5M19 16v4m-2-2h4"/>',
 heart:'<path d="M12 21S2 14 2 8a5.3 5.3 0 0 1 10-2 5.3 5.3 0 0 1 10 2c0 6-10 13-10 13Z"/>',
 save:'<path d="M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5z"/>',
 edit:'<path d="m15 5 4 4M3 21l4.5-1L21 6.5Q22 5.5 20 3t-3.5-.5L3.8 16.3 3 21z"/>',
 share:'<path d="M12 15V2m-4 4 4-4 4 4M7 10H4v11h16V10h-3"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/>',
 cross:'<path d="m5 5 14 14M19 5 5 19"/>',check:'<path d="m4 12 5 5L20 6"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 link:'<path d="M9 15l6-6m-4-3 2-2c5-5 12 2 7 7l-3 3m-4 4-2 2c-5 5-12-2-7-7l3-3"/>'
};
const ico=(k,s=19)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`;
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const main=$('main'),pop=$('#popup');
const topics={
 L:['놓아주기','Letting go','익숙한 판단이나 이야기가 떠오를 때, 내가 그 생각을 어떻게 따르고 있는지 살핍니다.'],
 O:['마음 열기','Opening up','지금 느끼는 감정과 몸의 신호를 알아차리고 그 마음이 머물 자리를 내어 줍니다.'],
 V:['소중히 여기기','Valuing','관계에서 소중히 여기는 것과 내가 어떤 사람이 되고 싶은지 돌아봅니다.'],
 E:['함께하기','Engaging','곁에 있는 사람에게 주의를 돌리고, 소중한 마음을 작은 행동으로 표현합니다.']
};
const modes=['solo','couple','group'],modeNames=['개인 성찰','커플 대화','모임 대화'];
const nav=[['draw','카드 뽑기','cards'],['library','카드 모음','grid'],['journal','실천 기록','book'],['guide','사용 안내','help']];
const pad=n=>String(n).padStart(2,'0'), pic=i=>`<span aria-hidden="true" class="picture" style="--x:${i%3*50}%;--y:${Math.floor(i/3)*50}%"></span>`;
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const key='bookclub.love.cards.v1.';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(key+k))??f}catch{return f}};
let timer;
function notify(s){
 const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('on'),2900);
}
function persist(k,v){
 try{localStorage.setItem(key+k,JSON.stringify(v));return true}
 catch{notify('이 브라우저에서는 저장할 수 없어요. 저장 공간과 설정을 확인해 주세요.');return false}
}
let mode=Math.max(0,modes.indexOf(read('mode','solo'))),topic='all',onlySaved=false,query='',chapter='',current=null,prevPage='draw',view='draw';
let saved=new Set(read('saved',[])), entries=read('entries',[]),dealt=[],libScroll=0;
const chooseMode=()=>`<div role="group" class="modes" aria-label="카드 모드">${modes.map((m,i)=>`<button data-mode="${i}" aria-pressed="${i===mode}">${ico(m)}${modeNames[i]}</button>`).join('')}</div>`;
function setMode(n){mode=n;persist('mode',modes[mode]);$$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mode===mode)))}
const cardHref=(c,n=mode)=>'#card/'+pad(c.id)+'/'+modes[n];
const uid=()=>crypto.randomUUID?.()||[4,2,2,2,6].map(len=>Array.from(crypto.getRandomValues(new Uint8Array(len)),b=>b.toString(16).padStart(2,'0')).join('')).join('-');
const modeTitle=()=>['오늘의 실천','둘이 함께','모임에서'][mode];
const mark=(c)=>`<button class="mark tool ${saved.has(c.id)?'saved':''}" data-save="${c.id}" aria-pressed="${saved.has(c.id)}" aria-label="${saved.has(c.id)?'보관 취소':'카드 보관'}" title="${saved.has(c.id)?'보관 취소':'카드 보관'}">${ico('save',21)}</button>`;
const topicSelect=(all='전체 주제')=>`<label class="select">${ico('layers',17)}<select aria-label="카드 주제" data-filter="topic"><option value="all">${all}</option>${Object.entries(topics).map(([t,v])=>`<option value="${t}" ${t===topic?'selected':''}>${v[0]}</option>`).join('')}</select>${ico('down',15)}</label>`;
const topicTag=c=>`<span class="topic t${c.topic}"><b>${c.topic}</b>${topics[c.topic][0]}</span>`;
const wave=`<svg class="wave" viewBox="0 0 1600 225" fill="none" preserveAspectRatio="none" aria-hidden="true"><g vector-effect="non-scaling-stroke" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-8 132 C74 138 116 89 182 106 C248 123 224 203 193 151 C154 84 294 65 402 113 S630 191 850 126 S1136 89 1248 137 C1338 177 1443 89 1404 79 C1376 71 1372 140 1487 146 C1542 149 1573 120 1610 122"/></g></svg>`;
const diamond=`<svg class="orn" viewBox="0 0 72 16" fill="currentColor" aria-hidden="true"><path d="M36 1q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7M0 8l23-.55 3 .55-3 .55zM72 8l-23-.55-3 .55 3 .55z"/></svg>`;
function drawPage(){
 const pics=[0,1,2,3,6];
 main.innerHTML=`<div class="landing">
  <div class="intro">
   <h1><img class="wordmark" src="./wordmark.svg" alt="ACT with Love Card" width="590" height="147"></h1>
   <p>사랑을 행동으로 옮기는 52장의 실천 카드</p>
  </div>
  ${chooseMode()}
  <div class="stage">${wave}
   <div class="deck" role="group" aria-label="마음이 가는 카드 한 장을 고르세요">
    ${pics.map((i,n)=>`<button class="playing p${n}" aria-label="${['꽃','약속하는 손','포옹','두 마리 새','편지'][n]} 그림 카드 뽑기" data-deal="${n}"><span class="back design${n}"><span class="rim"></span>${diamond}${pic(i)}${n===2?'<img draggable="false" alt="" src="./wordmark.svg">':'<i class="dots" aria-hidden="true"></i>'}</span></button>`).join('')}
   </div>
  </div>
  <div class="deal-actions">
   <button class="primary draw" data-deal="random">${ico('shuffle',22)}오늘의 카드 뽑기</button>
   <div class="scope">${topicSelect()}<span id="nCards">${pool().length}장</span></div>
  </div>
 </div>`;
}
function pool(){return CARDS.filter(c=>topic==='all'||c.topic===topic)}
let dealing=false;
function deal(btn){
 if(dealing)return;
 const group=pool();let left=group.filter(c=>!dealt.includes(c.id)&&c.id!==current?.id);
 if(!left.length){dealt=dealt.filter(id=>!group.some(c=>c.id===id));left=group.filter(c=>c.id!==current?.id)}
 const random=list=>list[Math.floor(Math.random()*list.length)];
 const c=random(left);dealt.push(c.id);
 const button=btn?.classList.contains('playing')?btn:random($$('.playing').filter(el=>el.offsetWidth));
 if(button){dealing=true;button.classList.add('picked');$('.deck').classList.add('choosing')}
 const origin=location.hash;
 setTimeout(()=>{dealing=false;if(origin===location.hash)location.hash=cardHref(c)},button&&!matchMedia('(prefers-reduced-motion:reduce)').matches?370:0)
}
function detail(c){
 const [q,a]=c.prompts[mode];
 main.innerHTML=`<div class="detailPage">
  <div class="detailTop"><button class="plain" data-go="return">${ico('back',17)}${prevPage==='library'?'카드 모음':prevPage==='journal'?'실천 기록':'카드 뽑기'}</button>${chooseMode()}<button class="plain" data-do="share">${ico('share',18)}공유하기</button></div>
  <section class="opened" aria-label="선택한 카드"><div class="artpane">${pic(c.art)}<img src="./wordmark.svg" alt="ACT with Love"></div>
   <div class="reading"><div class="readhead">${topicTag(c)}<span>${pad(c.id)} / 52</span>${mark(c)}</div>
    <h1>${c.title}</h1><p class="scene">${c.scene}</p>
    <div id="prompts" aria-live="polite"><p class="question">${q}</p><div class="practice"><h2>${ico('spark',17)}${modeTitle()}</h2><p>${a}</p></div></div>
    <div class="readfoot"><span>함께 읽기　『행동으로 사랑하라』 ${c.chapter}장</span></div>
   </div>
  </section>
  <div class="rowActions"><button class="primary" data-do="write">${ico('edit',18)}실천 기록하기</button><button class="outline" data-deal="random">${ico('shuffle')}다른 카드 뽑기</button><button class="outline" data-do="image">${ico('download')}이미지 저장</button></div>
 </div>`;
}
function library(){
 main.innerHTML=`<div class="page"><div class="sectionHead"><h1>카드 모음</h1>${chooseMode()}</div>
 <div class="filters"><label class="search">${ico('search')}<input type="search" id="q" placeholder="제목이나 내용 검색" aria-label="카드 검색" value="${text(query)}"></label>
 ${topicSelect()}<label class="select"><select data-filter="chapter" aria-label="한글판 장 선택"><option value="">전체 장</option>${Array.from({length:26},(_,i)=>`<option value="${i+1}" ${chapter==i+1?'selected':''}>${i+1}장</option>`).join('')}</select>${ico('down',15)}</label>
 <button class="outline savedOnly" data-do="saved" aria-pressed="${onlySaved}">${ico('save',16)}보관한 카드</button></div>
 <div id="matches"></div></div>`;
 results();
}
function results(){
 const norm=s=>s.normalize('NFC').replace(/\s/g,'').toLowerCase();
 const found=pool().filter(c=>(!chapter||+chapter===c.chapter)&&(!onlySaved||saved.has(c.id))&&norm([c.title,c.scene,c.chapter+'장',topics[c.topic][0],...c.prompts.flat()].join(' ')).includes(norm(query)));
 $('#matches').innerHTML=`<div class="count"><span role="status">${found.length}장</span>${chapter||query||onlySaved||topic!=='all'?'<button class="plain" data-do="reset">전체 보기</button>':''}</div>${found.length?`<div class="tiles">${found.map(c=>`<article class="tile"><a href="${cardHref(c)}"><small>${pad(c.id)}</small>${pic(c.art)}<b>${c.title}</b><span>${topics[c.topic][0]}　·　${c.chapter}장</span></a>${mark(c)}</article>`).join('')}</div>`:`<p class="empty">${onlySaved&&!saved.size?'마음에 드는 카드의 책갈피를 누르면 여기에 모여요.':'조건에 맞는 카드가 없어요.'}</p>`}`;
}

const safety='개인적인 이야기는 편한 만큼만 나누세요. 누구든 질문을 건너뛰거나 대화를 멈출 수 있습니다.';
function journal(){
 main.innerHTML=`<div class="page narrow">
  <div class="sectionHead"><h1>실천 기록</h1><button class="outline" data-do="backup">${ico('download',17)}기록 관리</button></div>
  <p class="lede">이 브라우저에만 보관돼요. 카드 공유에는 기록이 포함되지 않아요.</p>
  <div class="count">총 ${entries.length}개 기록</div>
  ${entries.length?entries.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.updated-a.updated).map(e=>{
   const c=CARDS[e.card-1];
   return `<article class="entry"><div class="entryhead"><a href="${cardHref(c,e.mode)}">${pic(c.art)}<div><small>${e.date.replaceAll('-','. ')}　·　${modeNames[e.mode]}</small><h2>${c.title} ${ico('arrow',16)}</h2></div></a><button class="plain" data-edit="${e.id}">${ico('edit',16)}수정</button></div>
    <div class="entryBody"><p class="muted">${c.prompts[e.mode][0]}</p><p>${text(e.body)}</p>${e.next?`<p><b>다음 한 걸음</b>　${text(e.next)}</p>`:''}</div></article>`}).join(''):
  `<div class="empty paper">${pic(6)}<h2>아직 기록이 없어요.</h2><p>카드를 읽고 떠오른 마음이나 해 본 일을 적어 보세요.</p><a href="#draw" class="primary">${ico('cards')}카드 뽑으러 가기</a></div>`}
 </div>`
}
function guide(){
 main.innerHTML=`<div class="page narrow"><div class="sectionHead"><h1>사용 안내</h1><a class="plain" href="#draw">카드 뽑기 ${ico('arrow')}</a></div>
 <div class="paper guide"><h2>한 장을 세 가지 방식으로</h2>
 <p>먼저 모드를 고르고, 마음이 가는 그림을 누르세요. 어떤 그림을 눌러도 선택한 주제 안에서 무작위로 한 장을 뽑습니다. 펼친 카드에서도 모드를 바꿀 수 있어요.</p>
 <ul><li><b>개인 성찰</b>　내 마음에 질문을 건네고 오늘 할 수 있는 행동 하나를 적어 보세요.</li>
 <li><b>커플 대화</b>　한 사람씩 번갈아 말하고, 상대의 말을 들은 그대로 되짚어 보세요.</li>
 <li><b>모임 대화</b>　링크로 같은 카드를 열고 질문을 읽으세요. 돌아가며 한마디씩 나누거나 가상의 상황으로 이야기해도 됩니다.</li></ul>
 <p class="notice">${safety} 위협이나 폭력이 있는 상황에서는 함께하는 연습을 멈추고 자신의 안전을 먼저 살피세요.</p>
 <h2>LOVE로 만나는 네 가지 주제</h2>
 <p>수용전념치료(ACT)에서 말하는 알아차림과 가치에 따른 행동을 일상의 관계에 적용해 봅니다. 한글판 26개 장과 연결되는 카드가 두 장씩 있어요. 아래에서 주제를 고르면 해당 카드 13장을 볼 수 있습니다.</p>
 ${Object.entries(topics).map(([t,v])=>`<button class="topicline" data-topic="${t}">${topicTag({topic:t})}<div><i>${v[1]}</i><p>${v[2]}</p></div>${ico('arrow',16)}</button>`).join('')}
 <h2>카드와 기록 보관하기</h2>
 <p>카드의 책갈피를 눌러 보관하거나 이미지로 저장할 수 있습니다. 실천 기록과 책갈피는 현재 기기의 이 브라우저에만 저장됩니다. 공용 기기에 민감한 내용을 남기지 마세요. 브라우저 데이터를 지우기 전에는 ‘실천 기록’의 ‘기록 관리’에서 백업을 받아 두세요.</p>
 <h2>이 카드를 만든 사람들</h2>
 <p>낭만북클럽에서 함께 읽는 러스 해리스의 『행동으로 사랑하라』(이영호 옮김, 학지사, 2018)를 참고해 만든 독립적인 독서 활동입니다. 카드의 문장, 질문, 실천은 모임을 위해 새로 썼으며 삽화는 AI를 활용해 새로 제작했습니다.</p>
 <p>저자나 출판사의 공식 카드가 아니며 전문적인 상담을 대신하지 않습니다. 글꼴은 <a href="./OFL.txt" target="_blank" rel="noopener">Noto Serif KR</a>을 사용했습니다.</p>
 <div class="guideLinks"><a href="https://bookclub.questionschool.net/" target="_blank" rel="noopener">낭만북클럽 ↗</a><a href="https://www.actmindfully.com.au/" target="_blank" rel="noopener">ACT Mindfully ↗</a></div>
 </div></div>`;
}
function modal(title,content){
 pop.innerHTML=`<div class="popHead"><h2 id="popTitle">${title}</h2><button data-do="close" class="tool" aria-label="닫기">${ico('cross',22)}</button></div>${content}`;
 if(!pop.open)pop.showModal();
 pop.scrollTop=0;
}
function record(entry){
 const c=entry?CARDS[entry.card-1]:current,n=entry?.mode??mode;
 modal(entry?'실천 기록 수정':'실천 기록하기',`<form id="editor">
 <small>${modeNames[n]}　·　${c.title}</small><p class="journalQ">${c.prompts[n][0]}</p>
 <label>날짜<input type="date" name="date" value="${entry?.date||today()}" required></label>
 <label>오늘의 기록<textarea name="body" rows="4" placeholder="떠오른 마음이나 해 본 일을 적어 보세요." maxlength="3000" required>${text(entry?.body||'')}</textarea></label>
 <label>다음 한 걸음 <small>선택</small><input name="next" value="${text(entry?.next||'')}" maxlength="300" placeholder="다음에 시도하고 싶은 일"></label>
 <p class="fine">기록은 이 브라우저에만 남아요. 다른 사람의 개인정보는 적지 마세요.</p>
 <div class="dialogActions">${entry?'<button class="plain red" type="button" id="delete">기록 삭제</button>':'<button class="plain" data-do="close" type="button">취소</button>'}<button class="primary" type="submit">${ico('check')}저장하기</button></div></form>`);
 const form=$('#editor');
 form.onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form));
  if(!data.body.trim()){form.elements.body.focus();notify('기록할 내용을 적어 주세요.');return}
  const item={id:entry?.id||uid(),card:c.id,mode:n,date:data.date,body:data.body.trim(),next:data.next.trim(),updated:Date.now()};
  const copy=entries.filter(x=>x.id!==item.id).concat(item);
  if(!persist('entries',copy)){form.querySelector('.fine').textContent='저장할 수 없어요. 기록을 복사해 별도로 보관하세요.';return}
  entries=copy;pop.close();if(view==='journal')journal();notify('실천 기록에 저장했어요.')
 };
 if(entry)$('#delete').onclick=()=>{
  modal('이 기록을 지울까요?',`<p>삭제한 기록은 되돌릴 수 없어요.</p><div class="dialogActions"><button class="plain" data-do="close">취소</button><button class="primary" id="erase">삭제하기</button></div>`);
  $('#erase').onclick=()=>{
   const copy=entries.filter(v=>v.id!==entry.id);
   if(!persist('entries',copy)){pop.close();return}
   entries=copy;pop.close();journal();notify('기록을 지웠어요.')
  }
 }
}
function storeFile(blob,name){
 const src=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=src;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),60000)
}
function backup(){
 modal('기록 관리',`<p>실천 기록과 보관한 카드 목록을 파일로 저장할 수 있어요. 개인적인 내용이 담기므로 파일을 안전한 곳에 보관하세요.</p><button class="opt" id="export">${ico('download')}백업 파일 받기</button>
 <p>백업을 불러오면 다른 기기에서 쓴 기록과 합쳐집니다. 같은 기록이 두 번 있을 때는 더 최근에 수정한 내용을 남깁니다.</p>
 <button class="opt" id="import">${ico('book')}백업 불러오기</button><input hidden id="file" type="file" accept="application/json,.json"><p class="fine" role="alert" id="warn"></p>`);
 $('#export').onclick=()=>storeFile(new Blob([JSON.stringify({format:'ACTlove-1',entries,saved:Array.from(saved)},null,2)],{type:'application/json'}),'ACT-love-'+today()+'.json');
 $('#import').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{
  try{
   const f=e.target.files[0]; if(!f)return;
   if(f.size>15000000)throw Error();
   const data=JSON.parse(await f.text()),valid=n=>Number.isInteger(n)&&n>=1&&n<=52;
   if(data.format!=='ACTlove-1'||!Array.isArray(data.entries)||!Array.isArray(data.saved)||!data.saved.every(valid))throw Error();
   const combined=new Map(entries.map(x=>[x.id,x]));
   for(const {id,card,mode,date,body,next,updated} of data.entries){
    if(typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id)||!valid(card)||![0,1,2].includes(mode)||typeof date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(date)||typeof body!=='string'||body.length>3000||typeof next!=='string'||next.length>300||!Number.isSafeInteger(updated))throw Error();
    if(!combined.has(id)||combined.get(id).updated<updated)combined.set(id,{id,card,mode,date,body,next,updated});
   }
   const notes=Array.from(combined.values()),stars=new Set([...saved,...data.saved]);
   if(!persist('entries',notes)||!persist('saved',[...stars])){pop.close();return}
   entries=notes;saved=stars;pop.close();journal();notify('기록과 보관한 카드를 합쳤어요.')
  }catch{$('#warn').textContent='ACT with LOVE Card 백업 파일인지 확인해 주세요.'}
 }
}
function share(){
 const href=new URL(cardHref(current),location.origin+location.pathname).href;
 const title='ACT with LOVE Card · '+current.title;
 modal('카드 공유하기',`<p>${modeNames[mode]} 모드로 이 카드를 열 수 있어요. 실천 기록과 보관 목록은 공유되지 않아요.</p><label class="urlbox"><small>${pad(current.id)}　${current.title}</small><input readonly id="shareUrl" aria-label="카드 링크" value="${text(href)}"></label>
 <button class="opt" id="copy">${ico('copy')}링크 복사</button>
 ${navigator.share?`<button class="opt" id="nativeShare">${ico('share')}공유 메뉴 열기</button>`:''}
 <button class="opt" data-do="image">${ico('download')}카드 이미지 저장</button><div class="fine" id="shareHint"></div>`);
 $('#shareUrl').onclick=e=>e.target.select();
 $('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(href);pop.close();notify('카드 링크를 복사했어요.')}
  catch{$('#shareUrl').select();$('#shareHint').textContent='위 주소를 복사해 주세요.'}
 };
 if($('#nativeShare'))$('#nativeShare').onclick=async()=>{
  try{await navigator.share({title,text:title+' · '+modeNames[mode],url:href});pop.close()}catch(e){if(e.name!=='AbortError')$('#shareHint').textContent='링크 복사를 이용해 주세요.'}
 };
}

async function saveImage(c,n){
 const [q,a]=c.prompts[n],images=['motifs.webp','paper.webp','wordmark.svg'].map(file=>{let i=new Image();i.src=file;return i});
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1440;
 const ctx=canvas.getContext('2d'),navy='#27284f',red='#c72a39';
 try{
  await Promise.all([...images.map(i=>i.decode()),document.fonts.load('600 56px LoveSerif',c.title),document.fonts.load('450 40px LoveSerif',q)]);
  ctx.fillStyle='white';ctx.fillRect(0,0,1080,1440);
  ctx.drawImage(images[1],0,0,1080,1440);
  ctx.fillStyle='rgba(255,254,250,.89)';ctx.strokeStyle='#aeb6cb';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(44,44,992,1352,40);ctx.fill();ctx.stroke();
  ctx.textAlign='center';ctx.fillStyle=navy;
  const put=(s,y,font,color=navy)=>{ctx.font=font;ctx.fillStyle=color;ctx.fillText(s,540,y)};
  const para=(s,y,w,size,step,serif=false)=>{
   ctx.font=serif?'500 '+size+'px LoveSerif':'400 '+size+'px sans-serif';
   ctx.fillStyle=serif?navy:'#464e66';
   const words=s.split(' '),lines=[];
   let line='';
   for(const word of words){
    const next=line?line+' '+word:word;
    if(line&&ctx.measureText(next).width>w){lines.push(line);line=word}else line=next
   }
   lines.push(line);
   if(lines.length===2){
    let best=Infinity;
    for(let k=1;k<words.length;k++){
     const one=words.slice(0,k).join(' '),two=words.slice(k).join(' ');
     const x=ctx.measureText(one).width,z=ctx.measureText(two).width;
     const score=Math.abs(x-z)+(x<z?35:0)+(/[,.!?]$/.test(one)?0:50);
     if(x<=w&&z<=w&&score<best){best=score;lines[0]=one;lines[1]=two}
    }
   }
   lines.forEach((t,i)=>ctx.fillText(t,540,y+i*step));
   return y+(lines.length-1)*step;
  };
  ctx.drawImage(images[2],381,80,318,79);
  put(pad(c.id)+' / 52     ·     '+topics[c.topic][0]+'     ·     '+modeNames[n],221,'500 30px sans-serif','#565e7b');
  const cell=images[0].naturalWidth/3;
  ctx.globalCompositeOperation='multiply';ctx.drawImage(images[0],c.art%3*cell,Math.floor(c.art/3)*cell,cell,cell,373,244,334,334);ctx.globalCompositeOperation='source-over';
  put(c.title,660,'650 57px LoveSerif');
  para(c.scene,743,850,34,51);
  para(q,905,850,42,64,true);
  put(['오늘의 실천','둘이 함께','모임에서'][n],1094,'600 32px sans-serif',red);
  para(a,1166,846,36,53);
  put('『행동으로 사랑하라』 '+c.chapter+'장과 함께    ·    낭만북클럽',1343,'400 26px sans-serif','#647082');
  const img=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!img)throw Error();
  storeFile(img,'ACT with LOVE '+pad(c.id)+' - '+c.title+' - '+modeNames[n]+'.png');
  if(pop.open)pop.close();
  notify('카드 이미지를 만들었어요.')
 }catch{if(pop.open)pop.close();notify('이미지를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.')}
}
function render(){
 dealing=false;
 if(pop.open)pop.close();
 let [page,id,m]=location.hash.slice(1).split('/');
 let c=CARDS.find(x=>x.id===Number(id));
 if(page==='card'&&c){
  prevPage=['library','journal','draw'].includes(view)?view:prevPage;
  if(view==='library')libScroll=window.scrollY;
  if(modes.includes(m))mode=modes.indexOf(m);
  current=c;detail(c);
 }else{
  const old=view;current=null;
  if(!nav.some(x=>x[0]===page))page='draw';
  ({draw:drawPage,library,journal,guide})[page]();
  if(page==='library'&&old!=='card')libScroll=0;
 }
 view=page;
 document.title=(current?current.title+' · ':'')+'ACT with LOVE Card · 행동으로 사랑하라';
 $('nav').innerHTML=nav.map(([path,label,k])=>`<a href="#${path}" ${(current?'draw':view)===path?'aria-current="page"':''}>${ico(k,18)}${label}</a>`).join('');
 window.scrollTo(0,view==='library'?libScroll:0);
 main.focus({preventScroll:true});
}
function resetLib(){query='';chapter='';onlySaved=false;topic='all'}
document.addEventListener('click',e=>{
 if(e.target.closest('a.skip')){e.preventDefault();main.focus();return}
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if(d.mode!=null){
  if(mode===+d.mode)return;
  setMode(+d.mode);
  if(view==='card'){
   history.replaceState(null,'',cardHref(current));
   const [q,a]=current.prompts[mode];
   $('#prompts').innerHTML=`<p class="question">${q}</p><div class="practice"><h2>${ico('spark',17)}${modeTitle()}</h2><p>${a}</p></div>`;
  }
  if(view==='library')results()
 }
 if(d.deal!=null)deal(b);
 if(d.go==='return')location.hash=prevPage;
 if(d.topic){resetLib();topic=d.topic;location.hash='library'}
 if(d.save){
  const id=Number(d.save),adding=!saved.has(id);
  const copy=new Set(saved);
  if(adding)copy.add(id);else copy.delete(id);
  if(persist('saved',Array.from(copy))){
   saved=copy;b.classList.toggle('saved',adding);b.setAttribute('aria-pressed',String(adding));
   b.title=adding?'보관 취소':'카드 보관';b.setAttribute('aria-label',b.title);
   if(view==='library'&&onlySaved)results();notify(adding?'카드 모음에 보관했어요.':'보관을 취소했어요.')
  }
 }
 if(d.edit)record(entries.find(x=>x.id===d.edit));
 if(d.do==='saved'){onlySaved=!onlySaved;b.setAttribute('aria-pressed',String(onlySaved));results()}
 if(d.do==='reset'){resetLib();library()}
 if(d.do==='share')share();
 if(d.do==='write')record();
 if(d.do==='backup')backup();
 if(d.do==='image')saveImage(current,mode);
 if(d.do==='close')pop.close();
});
document.addEventListener('input',e=>{if(e.target.id==='q'){query=e.target.value;results()}});
document.addEventListener('change',e=>{
 const el=e.target;
 if(!el.dataset.filter)return;
 if(el.dataset.filter==='topic')topic=el.value;
 if(el.dataset.filter==='chapter')chapter=el.value;
 if(view==='library')results();else if(view==='draw')$('#nCards').textContent=pool().length+'장';
});
window.addEventListener('hashchange',render);
history.scrollRestoration='manual';
render();
