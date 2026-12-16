'use strict';
const siteName=document.querySelector('meta[property="og:title"]').content;
const siteDescription=document.querySelector('meta[name="description"]').content;
const contactEmail='thomas@questionschool.net';
const icons={
 mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6 8.5 7 8.5-7"/>',
 chat:'<path fill="currentColor" stroke="none" d="M12 2.7c-5.8 0-10.5 3.65-10.5 8.1 0 2.83 1.89 5.29 4.77 6.76l-1.05 3.85c-.11.4.24.63.55.42l4.66-3.02c.51.06 1.04.1 1.57.1 5.8 0 10.5-3.63 10.5-8.11S17.8 2.7 12 2.7Z"/>',
 cards:'<path d="M6 16 3 6l9-3 1 3M8 7l10-2 3 14-10 2z"/><path d="m12 12 2.5-1.5L17 12l-1.7 3z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6Zm0 0v14"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.7 2.5Q12 12.4 12 14m0 3v.1"/>',
 solo:'<circle cx="12" cy="7" r="3.7"/><path d="M4.6 20c.2-9 14.6-9 14.8 0"/>',
 couple:'<circle cx="9" cy="7.3" r="3.5"/><path d="M1.7 20c.2-9 14.2-9 14.4 0m-.9-16a3.5 3.5 0 0 1 0 6.8M17.3 14Q22 15 22 20"/>',
 group:'<circle cx="12" cy="7.8" r="3"/><path d="M6.2 20c0-8.2 11.6-8.2 11.6 0M5.4 6a2.6 2.6 0 1 0 0 5.2M1 18q0-4 4.5-4.5M18.6 6a2.6 2.6 0 1 1 0 5.2M23 18q0-4-4.5-4.5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',back:'<path d="M20 12H4m7 7-7-7 7-7"/>',
 shuffle:'<path d="M3 6h2C11 6 13 18 19 18h2m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-4q3-4 5-4h2m-3-3 3 3-3 3"/>',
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
 L:['붙잡지 않기','Letting go','‘상대가 먼저 사과해야 해’라는 생각이 들어도 그 말에 끌려가기 전에 내가 할 일을 고릅니다.'],
 O:['마음을 열기','Opening up','속상한 마음이 올라올 때 몸의 어느 곳에서 느껴지는지 살피고 그 감정이 잠시 머물 자리를 내줍니다.'],
 V:['소중히 여기기','Valuing','어떤 동반자가 되고 싶은지 묻고, 연결과 배려 같은 가치를 오늘의 작은 행동으로 표현합니다.'],
 E:['함께 실천하기','Engaging','다음 대답을 준비하다가도 지금 함께 있는 사람의 표정과 목소리로 주의를 되돌립니다.']
};
const topicName=t=>topics[t][1]+' · '+topics[t][0];
const actionLabel='ACT with LOVE';
const credit='함께 읽기　러스 해리스 『행동으로 사랑하라』';
const chapterLabel=c=>c.chapter+'장 '+c.chapterTitle;
const schoolMark='./question-school.png';
const modes=['solo','couple','group'],modeNames=['개인 성찰','커플 대화','그룹 대화'];
const nav=[['draw','카드 뽑기','cards'],['library','카드 모음','grid'],['journal','실천 기록','book'],['guide','사용 안내','help']];
const pad=n=>String(n).padStart(2,'0');
const artFile=i=>i<9?'motifs.webp':`motifs-${Math.floor(i/9)+1}.webp`;
const pic=i=>`<span aria-hidden="true" class="picture" data-art="${i}" style="--art:url('./${artFile(i)}');--x:${(i%3)*50}%;--y:${Math.floor(i%9/3)*50}%"></span>`;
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
const mark=(c)=>`<button class="mark tool ${saved.has(c.id)?'saved':''}" data-save="${c.id}" aria-pressed="${saved.has(c.id)}" aria-label="${saved.has(c.id)?'보관 취소':'카드 보관'}" title="${saved.has(c.id)?'보관 취소':'카드 보관'}">${ico('save',21)}</button>`;
const topicSelect=(all='전체 주제')=>`<label class="select">${ico('layers',17)}<select aria-label="카드 주제" data-filter="topic"><option value="all">${all}</option>${Object.entries(topics).map(([t,v])=>`<option value="${t}" ${t===topic?'selected':''}>${topicName(t)}</option>`).join('')}</select>${ico('down',15)}</label>`;
const topicTag=c=>`<span class="topic t${c.topic}"><b aria-hidden="true">${c.topic}</b><span>${topics[c.topic][0]}<i lang="en">${topics[c.topic][1]}</i></span></span>`;
const wave=`<svg class="wave" viewBox="0 0 1600 225" fill="none" preserveAspectRatio="none" aria-hidden="true"><g vector-effect="non-scaling-stroke" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-8 132 C74 138 116 89 182 106 C248 123 224 203 193 151 C154 84 294 65 402 113 S630 191 850 126 S1136 89 1248 137 C1338 177 1443 89 1404 79 C1376 71 1372 140 1487 146 C1542 149 1573 120 1610 122"/></g></svg>`;
const diamond=`<svg class="orn" viewBox="0 0 72 16" fill="currentColor" aria-hidden="true"><path d="M36 1q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7M0 8l23-.55 3 .55-3 .55zM72 8l-23-.55-3 .55 3 .55z"/></svg>`;
function drawPage(){
 const pics=[0,1,2,3,6];
 main.innerHTML=`<div class="landing">
  <div class="intro">
   <h1><img class="wordmark" src="./wordmark.svg" alt="ACT with Love Card" width="590" height="147"></h1>
   <p class="subtitle"><span>사랑을 향해 다가서는 대화를 위한</span> <span>52장의 질문 카드</span></p>
  </div>
  ${chooseMode()}
  <div class="stage">${wave}
   <div class="deck" role="group" aria-label="마음이 가는 카드 한 장을 고르세요">
    ${pics.map((i,n)=>`<button class="playing p${n}" aria-label="${['꽃','약속하는 손','포옹','두 마리 새','편지'][n]} 그림 카드 뽑기" data-deal="${n}"><span class="back design${n}"><span class="rim"></span>${diamond}${pic(i)}${n===2?'<img draggable="false" alt="" src="./wordmark.svg">':'<i class="dots" aria-hidden="true"></i>'}</span></button>`).join('')}
   </div>
  </div>
  <div class="deal-actions">
   <button class="primary draw" data-deal="random">${ico('shuffle',22)}${topic==='all'?'오늘의 카드 뽑기':topics[topic][0]+' 카드 뽑기'}</button>
   <div class="topicSwitch" role="group" aria-label="뽑을 주제 선택"><button data-scope="all" aria-pressed="${topic==='all'}">전체<small>52장</small></button>${Object.keys(topics).map(t=>`<button data-scope="${t}" aria-pressed="${topic===t}">${topicTag({topic:t})}</button>`).join('')}</div>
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
const terms={
 'DRAIN':'drain','NAME':'name','LOVE':'love','ACT':'act','탈융합':'defusion','마음 읽기':'mindreading',
 '가치':'values','수용':'acceptance','자기 온정':'compassion','닻':'anchor','단절':'drain','회피':'drain'
};
const termPattern=new RegExp(Object.keys(terms).join('|'),'g');
function explain(str){
 return text(str).replace(termPattern,t=>`<a class="gloss" href="#guide/${terms[t]}" title="${t} 뜻 보기">${t}</a>`);
}
let guideOrigin=null;
function promptsFor(c){
 const [question,activity]=c.prompts[mode];
 return `<p class="question">${explain(question)}</p><div class="practice"><h2 lang="en"><span class="practiceMark"><img src="${schoolMark}" alt="질문예술학교" lang="ko" width="349" height="323"></span><a class="actInfo" href="#guide/act" title="ACT와 LOVE 뜻 보기">${actionLabel}</a></h2><p>${explain(activity)}</p></div>`;
}
function detail(c){
 main.innerHTML=`<div class="detailPage">
  <div class="detailTop"><button class="plain" data-go="return">${ico('back',17)}${prevPage==='library'?'카드 모음':prevPage==='journal'?'실천 기록':'카드 뽑기'}</button>${chooseMode()}<button class="plain" data-do="share">${ico('share',18)}공유하기</button></div>
  <section class="opened" aria-label="선택한 카드"><div class="artpane">${pic(c.art)}<img src="./wordmark.svg" alt="ACT with Love"></div>
   <div class="reading"><div class="readhead">${topicTag(c)}<span>${pad(c.id)} / 52</span>${mark(c)}</div>
    <h1>${explain(c.title)}</h1><p class="scene">${explain(c.scene)}</p>
    <div id="prompts" aria-live="polite">${promptsFor(c)}</div>
    <div class="readfoot"><span>${credit}</span> <span class="chapterTitle">${chapterLabel(c)}</span></div>
   </div>
  </section>
  <div class="rowActions"><button class="primary" data-do="write">${ico('edit',18)}실천 기록하기</button><button class="outline" data-deal="random">${ico('shuffle')}다른 카드 뽑기</button><button class="outline" data-do="image">${ico('download')}이미지 저장</button></div>
 </div>`;
}
const chapters=Array.from(new Map(CARDS.map(c=>[c.chapter,c.chapterTitle])));
function library(){
 main.innerHTML=`<div class="page"><div class="sectionHead"><h1>카드 모음</h1>${chooseMode()}</div>
 <div class="filters"><label class="search">${ico('search')}<input type="search" id="q" placeholder="질문, 제목, 내용 검색" aria-label="카드 검색" value="${text(query)}"></label>
 ${topicSelect()}<label class="select"><select data-filter="chapter" aria-label="한글판 장 선택"><option value="">전체 장</option>${chapters.map(([num,title])=>`<option value="${num}" ${chapter===String(num)?'selected':''}>${num}장 ${title}</option>`).join('')}</select>${ico('down',15)}</label>
 <button class="outline savedOnly" data-do="saved" aria-pressed="${onlySaved}">${ico('save',16)}보관한 카드</button></div>
 <div id="matches"></div></div>`;
 results();
}
function results(){
 const norm=s=>s.normalize('NFC').replace(/\s/g,'').toLowerCase();
 const found=pool().filter(c=>(!chapter||+chapter===c.chapter)&&(!onlySaved||saved.has(c.id))&&norm([c.title,c.scene,c.chapter+'장',c.chapterTitle,topicName(c.topic),...c.prompts[mode]].join(' ')).includes(norm(query)));
 $('#matches').innerHTML=`<div class="count"><span role="status">${found.length}장</span>${chapter||query||onlySaved||topic!=='all'?'<button class="plain" data-do="reset">전체 보기</button>':''}</div>${found.length?`<div class="tiles">${found.map(c=>`<article class="tile"><a href="${cardHref(c)}">${pic(c.art)}<b class="tileQuestion">${c.prompts[mode][0]}</b></a>${mark(c)}</article>`).join('')}</div>`:`<p class="empty">${onlySaved&&!saved.size?'마음에 드는 카드의 책갈피를 누르면 여기에 모여요.':'조건에 맞는 카드가 없어요.'}</p>`}`;
}

const safety='개인적인 이야기는 편한 만큼만 나누세요. 누구든 질문을 건너뛰거나 대화를 멈출 수 있습니다.';
function recorded(entry,c,n){
 if(entry&&(entry.edition??1)===1)return [V1[c.id-1][0],V1[c.id-1][n+1]];
 if(entry?.edition===2&&n===2&&V2_GROUP[c.id])return [c.title,V2_GROUP[c.id]];
 return [c.title,c.prompts[n][0]];
}
function journal(){
 main.innerHTML=`<div class="page narrow">
  <div class="sectionHead"><h1>실천 기록</h1><button class="outline" data-do="backup">${ico('download',17)}기록 관리</button></div>
  <p class="lede">이 브라우저에만 보관돼요. 카드 공유에는 기록이 포함되지 않아요.</p>
  <div class="count">총 ${entries.length}개 기록</div>
  ${entries.length?entries.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.updated-a.updated).map(e=>{
   const c=CARDS[e.card-1];
   return `<article class="entry"><div class="entryhead"><a href="${cardHref(c,e.mode)}">${pic(c.art)}<div><small>${e.date.replaceAll('-','. ')}　·　${modeNames[e.mode]}</small><h2>${recorded(e,c,e.mode)[0]} ${ico('arrow',16)}</h2></div></a><button class="plain" data-edit="${e.id}">${ico('edit',16)}수정</button></div>
    <div class="entryBody"><p class="muted">${recorded(e,c,e.mode)[1]}</p><p>${text(e.body)}</p>${e.next?`<p><b>다음 한 걸음</b>　${text(e.next)}</p>`:''}</div></article>`}).join(''):
  `<div class="empty paper">${pic(6)}<h2>아직 기록이 없어요.</h2><p>카드를 읽고 떠오른 마음이나 해 본 일을 적어 보세요.</p><a href="#draw" class="primary">${ico('cards')}카드 뽑으러 가기</a></div>`}
 </div>`
}
const drain=[
 ['단절','Disconnection','소중한 사람이 말을 건네는데 휴대폰을 보느라 목소리의 떨림을 놓쳐요.'],
 ['반응하기','Reactivity','서운함이 치밀자 생각할 틈도 없이 “넌 항상 그래”라고 쏘아붙여요.'],
 ['회피','Avoidance','어색해질까 봐 꼭 나누고 싶던 이야기를 꺼낼 때마다 다른 화제로 돌려요.'],
 ['생각에 빠지기','Inside your mind','답장이 늦었을 뿐인데 ‘나를 피하는 게 분명해’라는 생각을 사실로 받아들여요.'],
 ['가치를 소홀히 하기','Neglecting values','평소에는 존중을 중요하게 여기면서도 말싸움에서 이기려고 상대를 비웃어요.']
];
const nameSteps=[
 ['알아차리기','Notice','목이 답답하고 어깨가 굳어 있는 걸 느껴요.'],
 ['인정하기','Acknowledge','“지금 서운한 마음이 있구나” 하고 이름을 붙여요.'],
 ['공간 만들기','Make space','숨을 쉬면서 그 느낌이 잠시 머물러도 괜찮다고 스스로에게 말해요.'],
 ['알아차림 넓히기','Expand awareness','그 느낌과 함께 발바닥의 감각, 주변의 소리, 눈앞의 사람까지 다시 느껴 봐요.']
];
const wordRows=list=>`<dl class="examples">${list.map(([ko,en,eg])=>`<div><dt><b aria-hidden="true">${en[0]}</b>${ko} <i lang="en">${en}</i></dt><dd>${eg}</dd></div>`).join('')}</dl>`;
const hexProcesses=[
 ['현재 순간에 머물기','Contact with the Present Moment','지금 보고 듣고 느끼는 것에 주의를 돌려요. 마음이 다른 곳으로 가면 몇 번이든 돌아와도 돼요.','화면에 보이는 건 내가 보낸 메시지와 보낸 시각이에요. 휴대폰을 쥔 손에 힘이 들어가 있네요.','지금 내 눈에 보이는 것과 몸에서 느껴지는 것은 무엇인가요?',3],
 ['가치','Values','내가 관계에서 어떤 태도로 살아가고 싶은지 정해요. 가치는 매 순간 다시 선택할 수 있는 방향이에요.','나는 속마음을 솔직히 말하고 싶어요. 상대에게도 답할 시간을 주고 싶고요.','기다리는 이 시간에 어떤 태도를 지키고 싶은가요?',14],
 ['전념 행동','Committed Action','가치에 맞는 구체적인 행동을 정하고 실천해요. 해 보니 잘 맞지 않으면 방법을 조정해요.','저녁까지 기다려 본 뒤, 여전히 대화가 필요하면 “나한테 중요한 이야기라서 그래. 언제 통화하면 좋을까?”라고 물어봐요.','내가 고른 태도를 오늘 어떤 말이나 행동으로 보여 줄 수 있을까요?',31],
 ['맥락으로서의 자기','Self-as-Context','생각과 감정이 변하는 동안에도 그 변화를 알아차릴 수 있는 나의 관점을 경험해요.','아까는 서운했고 지금은 걱정이 돼요. 두 마음이 오고 가는 걸 내가 바라보고 있어요.','아까부터 지금까지 내 안에 어떤 마음들이 다녀갔나요?',48],
 ['인지적 탈융합','Cognitive Defusion','떠오른 생각을 생각으로 바라봐요. 그 말을 얼마나 믿고 어떻게 행동할지 선택할 여지가 생겨요.','“나를 무시하네”라는 말 앞에 “지금 내 마음에 이런 생각이 떠올랐어”를 붙여서 천천히 읽어 봐요.','내가 상대의 의도라고 단정한 생각은 무엇인가요?',18],
 ['수용','Acceptance','불편한 감정과 몸의 감각이 잠시 머물 자리를 내줘요. 그러면서도 원하는 것을 말하거나 필요한 선을 그을 수 있어요.','가슴이 답답해요. “답장을 기다리는 게 참 서운하구나” 하고 인정하며 숨을 천천히 내쉬어요.','이 마음을 잠깐 그대로 느껴 본다면 어디에서 가장 또렷한가요?',24]
];
function hexPanel(i){
 const [ko,en,meaning,scene,question,card]=hexProcesses[i], c=CARDS[card-1];
 return `<h3>${ko} <i lang="en">${en}</i></h3><p>${meaning}</p><p class="hexScene">${scene}</p><p class="hexQuestion">${question}</p><a href="${cardHref(c)}">${pad(c.id)}　${c.title} ${ico('arrow',16)}</a>`;
}
function hexModel(){
 return `<h2 id="hexaflex" tabindex="-1">ACT의 여섯 가지 핵심 과정</h2>
 <p><b>심리적 유연성</b>은 지금 내 마음을 알아차리고, 상황에 맞게 행동을 선택해 내가 소중히 여기는 방향으로 나아가는 힘이에요. <b>헥사플렉스</b>(<span lang="en">Hexaflex</span>)는 이 힘을 기르는 여섯 가지 과정이 어떻게 이어지는지 보여 주는 모형이에요.</p>
 <div class="hexIntro"><b>답장을 기다리는 동안</b><p>소중한 사람에게 마음을 담은 메시지를 보냈는데 아직 답이 없어요. 육각형에서 마음이 가는 말을 눌러 보세요. 어느 쪽에서 시작해도 좋아요.</p></div>
 <div class="hexModel" role="group" aria-label="헥사플렉스의 여섯 가지 과정">
  <svg viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true" fill="none">
   <path d="M300 40 498 120 498 280 300 360 102 280 102 120Z" stroke="#9fb9d6" stroke-width="2.5"/>
   <path d="M300 40 498 280 102 280Z M300 360 102 120 498 120Z M300 40V360 M102 120 498 280 M102 280 498 120" stroke="#c5d8ec" stroke-width="1.7"/>
  </svg>
  <div class="hexHeart"><b>심리적 유연성</b><i lang="en">Psychological<br> Flexibility</i></div>
  ${hexProcesses.map(([ko],i)=>`<button type="button" data-hex="${i}" aria-controls="hexPanel" aria-pressed="${i===0}">${ko}</button>`).join('')}
 </div>
 <div id="hexPanel" aria-live="polite" aria-atomic="true">${hexPanel(0)}</div>
 <p class="hexRef">더 알아보기　<a href="https://contextualscience.org/six_core_processes_act" target="_blank" rel="noopener noreferrer">맥락행동과학회의 ACT 여섯 가지 핵심 과정 ↗</a></p>`;
}
const words=[
 ['mindfulness','Mindfulness','마음챙김','지금 일어나는 일에 호기심을 갖고 주의를 기울이는 태도예요. 상대의 말을 들으며 반박할 문장을 준비하고 있었다면 그걸 알아차리고 다시 상대의 목소리에 귀를 기울여 봐요.'],
 ['fusion','Cognitive Fusion','인지적 융합','머릿속 말이 사실처럼 느껴져 그대로 행동하는 상태예요. “또 싸울 거야”라는 생각 하나로 대화할 기회마저 닫아 버릴 때를 떠올려 보세요.'],
 ['avoidance','Experiential Avoidance','경험 회피','불편한 감정이나 기억을 피하려는 노력이 중요한 일을 가로막을 때가 있어요. 미안함을 느끼기 싫어서 사과를 미룰수록 서로 멀어지는 경우예요.'],
 ['choice','Choice Point','선택 지점','어떤 행동을 할지 고를 수 있는 순간이에요. 비꼬는 답장을 보내기 직전, 한 번 멈추고 내가 원하는 관계에 가까워지는 쪽을 찾아봐요.'],
 ['workability','Workability','효과성','지금 하는 행동이 원하는 관계를 만드는 데 실제로 도움이 되는지 살피는 거예요. “큰 소리를 내면 당장은 조용해지지만, 나중에도 서로 마음을 털어놓을 수 있을까?”라고 물어보세요.'],
 ['values','Values','가치','관계에서 내가 어떤 사람으로 행동하고 싶은지를 가리켜요. “오늘 꼭 화해하기”가 목표라면, 의견이 다를 때도 상대의 말을 끝까지 들어 주는 존중은 가치예요.'],
 ['acceptance','Acceptance','수용','지금 느끼는 감정이나 당장 바꾸기 어려운 현실을 있는 그대로 인정하는 일이에요. 속상함을 인정하면서도 “그런 말은 멈춰 줘”라고 선을 그을 수 있어요.'],
 ['defusion','Cognitive Defusion','탈융합','마음에 떠오른 생각을 한 걸음 떨어져 바라보는 연습이에요. “날 무시해”를 “지금 무시당했다는 생각이 드네”로 바꿔 말하면 실제로 무슨 일이 있었는지 물어볼 틈이 생겨요.'],
 ['mindreading','Mind Reading','마음 읽기','확인하기 전에 상대의 속마음을 이미 안다고 여기는 습관이에요. “내 얘기가 지루한가 봐”라는 생각이 들면 “지금 더 이야기해도 괜찮아?”라고 물어볼 수 있어요.'],
 ['anchor','Dropping Anchor','닻 내리기','감정이 크게 일 때 발바닥이 바닥에 닿는 느낌, 숨의 움직임, 주변 소리에 주의를 돌리는 연습이에요. 여전히 화가 나 있어도 다음 말을 고를 수 있어요.'],
 ['compassion','Self-Compassion','자기 온정','힘든 순간에 소중한 친구에게 하듯 나 자신을 대하는 태도예요. 실수한 날에는 “많이 당황했지. 누구나 그럴 수 있어. 지금 바로잡을 수 있는 일부터 해 보자”라고 말해 보세요.']
];
function guide(){
 main.innerHTML=`<div class="page narrow"><div class="sectionHead"><h1>사용 안내</h1><div class="guideActions"><a class="plain jumpContact" href="#guide/contact">${ico('mail',17)}제작자 문의</a><a class="plain" href="#draw">카드 뽑기 ${ico('arrow')}</a></div></div>
 ${guideOrigin?`<div class="guideBack"><a class="outline" href="${guideOrigin.hash}">${ico('back',16)}보던 카드로 돌아가기</a></div>`:''}
 <div class="paper guide">
 <div class="wordNav" role="group" aria-label="용어 바로가기"><strong>용어 바로가기</strong>${[['act','ACT'],['hexaflex','헥사플렉스'],['love','LOVE'],['drain','DRAIN'],['name','NAME'],['words','낯선 말 풀이']].map(([key,label])=>`<a href="#guide/${key}">${label}</a>`).join('')}</div>
 <h2 class="firstGuide">한 장을 세 가지 방식으로</h2>
 <p>먼저 모드를 고르고, 마음이 가는 그림을 누르세요. 어떤 그림을 눌러도 선택한 주제 안에서 무작위로 한 장을 뽑습니다. 펼친 카드에서도 모드를 바꿀 수 있어요.</p>
 <ul><li><b>개인 성찰</b>　질문에 답한 뒤 ‘${actionLabel}’에서 제안하는 일을 시도해 보세요.</li>
 <li><b>커플 대화</b>　한 사람씩 번갈아 말하고, 상대의 말을 들은 그대로 되짚어 보세요.</li>
 <li><b>그룹 대화</b>　친구, 가족, 처음 만난 사람들과도 사랑에 관해 이야기할 수 있어요. 책을 미리 읽을 필요는 없습니다. 같은 카드를 열고 마음에 남는 장면을 하나씩 나눠 보세요.</li></ul>
 <p>사랑 대화 모임에서는 한 사람이 이야기를 마칠 때까지 기다려 주세요. 조언을 건네기 전에 어떤 말이 마음에 남았는지 먼저 들려주세요. 자신의 경험 대신 상상한 인물의 이야기로 참여해도 좋습니다.</p>
 <p class="notice">${safety} 위협이나 폭력이 있는 상황에서는 함께하는 연습을 멈추고 자신의 안전을 먼저 살피세요.</p>
 <h2 id="act" tabindex="-1">ACT란 무엇인가요?</h2>
 <p><b>ACT</b>는 수용전념치료(<span lang="en">Acceptance and Commitment Therapy</span>)의 줄임말로 ‘액트’라고 읽어요. 이 카드에서는 마음이 불편한 순간에도 그 감정을 알아차리고, 내가 소중히 여기는 방향으로 행동하는 연습을 합니다.</p>
 <p>예를 들어 서운한 마음이 남아 있어도, 상대를 존중하고 싶다면 “내가 제대로 이해했는지 한번 말해 봐도 될까?”라고 물을 수 있어요. 카드의 <b>ACT with LOVE</b>에는 이렇게 직접 해 볼 일을 담았습니다.</p>
 ${hexModel()}
 <h2 id="love" tabindex="-1">LOVE의 네 가지 실천</h2>
 <p>러스 해리스는 관계에서 연습할 네 가지 행동의 영어 첫 글자를 모아 LOVE라고 부릅니다. 한 장면에서도 네 가지를 함께 연습할 수 있어요. 카드 모음에서 장 제목을 고르면 해당 장의 질문을 찾을 수 있어요. 아래에서 주제를 고르면 그 실천에 초점을 맞춘 카드 13장을 볼 수 있습니다.</p>
 ${Object.entries(topics).map(([t,v])=>`<button class="topicline" data-topic="${t}">${topicTag({topic:t})}<div><p>${v[2]}</p></div>${ico('arrow',16)}</button>`).join('')}
 <aside class="wordNote"><h3>책과 카드의 표현이 조금 달라요</h3>
 <p>누구나 일상적인 말로 사랑을 이야기할 수 있도록 한글판 4장에 나오는 번역어를 조금 풀어 썼습니다. 영어 표현은 그대로 두었습니다.</p>
 <table><thead><tr><th>LOVE</th><th>한글판</th><th>사랑 대화 질문 카드</th></tr></thead><tbody>
 ${Object.entries(topics).map(([t,v],i)=>`<tr><th scope="row" lang="en">${v[1]}</th><td>${['그대로 놔두기','개방하기','가치 부여하기','전념하기'][i]}</td><td>${v[0]}</td></tr>`).join('')}
 </tbody></table></aside>
 <h2 id="drain" tabindex="-1">DRAIN이란 무엇인가요?</h2>
 <p>영어 <i lang="en">drain</i>은 ‘기운을 빼다’라는 뜻이 있어요. 러스 해리스는 관계에서 친밀감과 활력을 조금씩 앗아가는 다섯 가지 습관을 영어 첫 글자로 묶어 <b>DRAIN</b>이라고 불렀습니다.</p>
 ${wordRows(drain)}
 <p class="notice"><b>내가 바꿀 수 있는 한 가지</b><br>답장이 없어 ‘날 피하네’라는 생각에 빠지고(I) 따지는 문자를 보내려는 순간(R)을 떠올려 보세요. 잠시 멈춰 서운함을 알아차리고 “언제 통화하면 좋을까?”라고 물을 수 있어요. 이처럼 내 습관을 발견한 자리에서 <a href="#guide/love">LOVE의 네 가지 실천</a>을 시작할 수 있습니다.</p>
 <h2 id="name" tabindex="-1">NAME으로 감정 살피기</h2>
 <p>NAME은 감정이 올라올 때 차례로 해 볼 네 가지 행동의 첫 글자입니다. 가까운 사람이 중요한 약속을 잊어버린 순간을 예로 들어 볼게요.</p>
 ${wordRows(nameSteps)}
 <h2 id="words" tabindex="-1">낯선 말 풀이</h2>
 <dl class="definitions">${words.map(([key,en,title,desc])=>`<div><dt id="${key}" tabindex="-1">${title} <i lang="en">${en}</i></dt><dd>${desc}</dd></div>`).join('')}</dl>
 <h2>카드와 기록 보관하기</h2>
 <p>카드의 책갈피를 눌러 보관하거나 이미지로 저장할 수 있습니다. 실천 기록과 책갈피는 현재 기기의 이 브라우저에만 저장됩니다. 공용 기기에 민감한 내용을 남기지 마세요. 브라우저 데이터를 지우기 전에는 ‘실천 기록’의 ‘기록 관리’에서 백업을 받아 두세요.</p>
 <h2 id="creators">이 카드를 만든 사람들</h2>
 <p>사랑 대화 질문 카드는 러스 해리스의 『행동으로 사랑하라』를 바탕으로 합니다.</p>
 <p>모두의 심리상담사 <strong>농담</strong>과 질문술사 <strong>지평</strong>이 <strong>모두의 새벽 + 낭만북클럽</strong> 낭독모임 멤버들과 대화하며 함께 만들어 가고 있습니다.</p>
 <p>다양한 관계에서 겪는 일을 함께 나눌 수 있도록 장면과 질문, 실천을 새로 썼습니다. 이 카드는 비공식 대화 자료이며 전문적인 상담을 대신하지 않습니다.</p>
 <p class="credits">AI를 활용해 카드마다 다른 그림을 그렸습니다. 글꼴은 <a href="./OFL.txt" target="_blank" rel="noopener">Noto Serif KR</a>을 사용했습니다.</p>
 <h2 id="contact" tabindex="-1">제작자에게 문의하기</h2>
 <div class="contactButtons">
  <a class="byMail" href="mailto:${contactEmail}">${ico('mail',20)}이메일로 문의하기</a>
  <a class="byKakao" href="https://pf.kakao.com/_XGbin/chat" target="_blank" rel="noopener noreferrer">${ico('chat',21)}카카오톡 채널로 문의하기</a>
 </div>
 <div class="contactEmail"><span id="creatorEmail">${contactEmail}</span><button type="button" data-do="copyEmail" aria-label="이메일 주소 복사">${ico('copy',15)}주소 복사</button></div>
 <div class="guideLinks"><a href="https://questionschool.net/" target="_blank" rel="noopener noreferrer">질문예술학교 ↗</a><a href="https://bookclub.questionschool.net/" target="_blank" rel="noopener">모두의 새벽 + 낭만북클럽 ↗</a><a href="https://www.actmindfully.com.au/" target="_blank" rel="noopener">ACT Mindfully ↗</a></div>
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
 <small>${modeNames[n]}　·　${recorded(entry,c,n)[0]}</small><p class="journalQ">${recorded(entry,c,n)[1]}</p>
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
  const item={edition:entry?(entry.edition||1):3,id:entry?.id||uid(),card:c.id,mode:n,date:data.date,body:data.body.trim(),next:data.next.trim(),updated:Date.now()};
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
   for(const {id,card,mode,date,body,next,updated,edition} of data.entries){
    if(typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id)||!valid(card)||![0,1,2].includes(mode)||typeof date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(date)||typeof body!=='string'||body.length>3000||typeof next!=='string'||next.length>300||!Number.isSafeInteger(updated))throw Error();
    if(!combined.has(id)||combined.get(id).updated<updated)combined.set(id,{id,card,mode,date,body,next,updated,edition:[2,3].includes(edition)?edition:1});
   }
   const notes=Array.from(combined.values()),stars=new Set([...saved,...data.saved]);
   if(!persist('entries',notes)||!persist('saved',[...stars])){pop.close();return}
   entries=notes;saved=stars;pop.close();journal();notify('기록과 보관한 카드를 합쳤어요.')
  }catch{$('#warn').textContent='사랑 대화 질문 카드 백업 파일인지 확인해 주세요.'}
 }
}
function share(){
 const href=new URL(cardHref(current),location.origin+location.pathname).href;

 modal('카드 공유하기',`<p>${modeNames[mode]} 모드로 이 카드를 열 수 있어요. 실천 기록과 보관 목록은 공유되지 않아요.</p><label class="urlbox"><small>${pad(current.id)}　${current.title}</small><input readonly id="shareUrl" aria-label="카드 링크" value="${text(href)}"></label>
 <button class="opt" id="copy">${ico('copy')}링크 복사</button>
 ${navigator.share?`<button class="opt" id="nativeShare">${ico('share')}공유 메뉴 열기</button>`:''}
 <button class="opt" data-do="image">${ico('download')}카드 이미지 저장</button><div class="fine" id="shareHint"></div>`);
 $('#shareUrl').onclick=e=>e.target.select();
 $('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(href);pop.close();notify('카드 링크를 복사했어요.');window.addCardShare?.()}
  catch{$('#shareUrl').select();$('#shareHint').textContent='위 주소를 복사해 주세요.'}
 };
 if($('#nativeShare'))$('#nativeShare').onclick=async()=>{
  try{await navigator.share({title:siteName,text:siteDescription,url:href});pop.close();window.addCardShare?.()}catch(e){if(e.name!=='AbortError')$('#shareHint').textContent='링크 복사를 이용해 주세요.'}
 };
}

async function saveImage(c,n){
 const [q,a]=c.prompts[n],images=[artFile(c.art),'paper.webp','wordmark.svg',schoolMark].map(file=>{let i=new Image();i.src=file;return i});
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1440;
 const ctx=canvas.getContext('2d'),navy='#27284f';
 const palette=getComputedStyle(document.documentElement);
 const questionInk=palette.getPropertyValue('--question-ink').trim(),actionInk=palette.getPropertyValue('--action-ink').trim();
 try{
  await Promise.all([...images.map(i=>i.decode()),document.fonts.load('600 56px LoveSerif',c.title),document.fonts.load('450 40px LoveSerif',q)]);
  ctx.fillStyle='white';ctx.fillRect(0,0,1080,1440);
  ctx.drawImage(images[1],0,0,1080,1440);
  ctx.fillStyle='rgba(255,254,250,.89)';ctx.strokeStyle='#aeb6cb';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(44,44,992,1352,40);ctx.fill();ctx.stroke();
  ctx.textAlign='center';ctx.fillStyle=navy;
  const put=(s,y,font,color=navy)=>{ctx.font=font;ctx.fillStyle=color;ctx.fillText(s,540,y)};
  const lines=(str,font)=>{
   ctx.font=font;
   const words=str.split(' '),set=[];
   const width=x=>ctx.measureText(x).width;
   for(const w of words){
    const i=set.length-1;
    if(i<0||width(set[i]+' '+w)>869)set.push(w);
    else set[i]+=' '+w;
   }
   // Keep whole Korean words together and balance adjacent lines.
   for(let pass=0;pass<set.length;pass++)for(let i=set.length-1;i>0;i--){
    const parts=(set[i-1]+' '+set[i]).split(' ');
    let best=Infinity;
    for(let k=1;k<parts.length;k++){
     const l=parts.slice(0,k).join(' '),r=parts.slice(k).join(' ');
     const x=width(l),z=width(r);
     const score=Math.abs(x-z)+(x<z?33:0)+(/[,.!?]$/.test(l)?0:54);
     if(x<=869&&z<=869&&score<best){best=score;set[i-1]=l;set[i]=r}
    }
   }
   return set;
  };
  const bodyFont='400 34px sans-serif',questionFont='560 41px LoveSerif',actFont='400 35px sans-serif';
  const scene=lines(c.scene,bodyFont),question=lines(q,questionFont),steps=lines(a,actFont);
  const h=scene.length*50+question.length*62+steps.length*52;
  const artwork=Math.max(170,Math.min(322,824-h));
  const extra=Math.max(0,(824-h-artwork)/3);
  ctx.drawImage(images[2],396,66,288,72);
  put(pad(c.id)+' / 52     ·     '+topicName(c.topic)+'     ·     '+modeNames[n],190,'500 30px sans-serif','#4b5b78');
  const cell=images[0].naturalWidth/3;
  ctx.globalCompositeOperation='multiply';ctx.drawImage(images[0],c.art%3*cell,Math.floor(c.art%9/3)*cell,cell,cell,540-artwork/2,210,artwork,artwork);ctx.globalCompositeOperation='source-over';
  let y=210+artwork+68;
  ctx.font='650 55px LoveSerif';
  const size=Math.min(55,Math.floor(55*880/ctx.measureText(c.title).width));
  put(c.title,y,'650 '+size+'px LoveSerif');
  y+=72;
  for(const t of scene){put(t,y,bodyFont,'#464e66');y+=50}
  y+=43+extra;
  for(const t of question){put(t,y,questionFont,questionInk);y+=62}
  y+=30+extra;
  ctx.save();
  ctx.font='700 34px sans-serif';
  const markSize=44,gap=13,markLeft=(canvas.width-ctx.measureText(actionLabel).width-markSize-gap)/2;
  const markTop=y-35;
  ctx.beginPath();ctx.arc(markLeft+22,markTop+22,22,0,Math.PI*2);ctx.clip();
  ctx.drawImage(images[3],42,36,271,261,markLeft,markTop,markSize,markSize);
  ctx.restore();
  ctx.font='700 34px sans-serif';ctx.fillStyle=actionInk;
  ctx.fillText(actionLabel,(canvas.width+markSize+gap)/2,y);
  y+=62;
  for(const t of steps){put(t,y,actFont,'#404861');y+=52}
  const source=credit+' '+chapterLabel(c);
  ctx.font='400 28px sans-serif';
  const refSize=Math.min(28,Math.floor(28*900/ctx.measureText(source).width));
  put(source,1343,'400 '+refSize+'px sans-serif','#586880');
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
 const prior=guideOrigin;
 if(page==='guide'&&current)guideOrigin={hash:cardHref(current),scroll:window.scrollY};
 if(page!=='guide')guideOrigin=null;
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
 document.title=siteName;
 $('nav').innerHTML=nav.map(([path,label,k])=>`<a href="#${path}" ${(current?'draw':view)===path?'aria-current="page"':''}>${ico(k,18)}${label}</a>`).join('');
 const toTerm=view==='guide'&&id&&document.getElementById(id);
 if(toTerm&&toTerm.closest('.guide')){
  toTerm.focus({preventScroll:true});
  const position=()=>{if(toTerm.isConnected)toTerm.scrollIntoView({block:'start'})};
  position();document.fonts.ready.then(position);
 }else{
  window.scrollTo(0,view==='library'?libScroll:prior?.hash===location.hash?prior.scroll:0);
  main.focus({preventScroll:true});
 }
}
function resetLib(){query='';chapter='';onlySaved=false;topic='all'}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#guide/"]');
 if(link&&link.hash===location.hash){e.preventDefault();render();return}
 if(e.target.closest('a.skip')){e.preventDefault();main.focus();return}
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if(d.hex!==undefined){
  $$('[data-hex]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  const panel=$('#hexPanel');
  panel.innerHTML=hexPanel(+d.hex);
  if(panel.getBoundingClientRect().top>innerHeight-165){
   $('.hexModel').scrollIntoView({block:'start'});
  }
  return;
 }
 if(d.do==='copyEmail'){
  const selectEmail=()=>{
   const el=$('#creatorEmail');if(!el)return;
   const selection=window.getSelection(),range=document.createRange();
   range.selectNodeContents(el);selection.removeAllRanges();selection.addRange(range);
   notify('선택된 이메일 주소를 복사해 주세요.');
  };
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(contactEmail).then(()=>notify('이메일 주소를 복사했어요.'),selectEmail);
  else selectEmail();
  return;
 }
 if(d.mode!=null){
  if(mode===+d.mode)return;
  setMode(+d.mode);
  if(view==='card'){
   history.replaceState(null,'',cardHref(current));
   $('#prompts').innerHTML=promptsFor(current);
  }
  if(view==='library')results()
 }
 if(d.scope){
  topic=d.scope;
  $$('[data-scope]').forEach(el=>el.setAttribute('aria-pressed',String(topic===el.dataset.scope)));
  $('.draw').innerHTML=ico('shuffle',22)+(topic==='all'?'오늘의 카드 뽑기':topics[topic][0]+' 카드 뽑기');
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
 if(view==='library')results();
});
window.addEventListener('hashchange',render);
history.scrollRestoration='manual';
render();
