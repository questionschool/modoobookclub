// One registration per browser storage, independent of reading activity.
(() => {
  'use strict';
  const endpoint = 'https://script.google.com/macros/s/AKfycbwmQQjrAZsSBCsb7B23etwh2NjV9L20DirCGCMJXSRDLDZpsxZ_dO0-IQKwb8Uz2opT/exec';
  const prefix='bookclub.love.stats.v1.', visitKey=prefix+'visit', cacheKey=prefix+'last', pending=prefix+'pending.';
  const numbers=document.querySelectorAll('[data-total]'), status=document.querySelector('#countsStatus');
  const live=location.hostname==='bookclub.questionschool.net' && location.pathname.startsWith('/act-with-love-cards/');
  const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const set=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
  const remove=k=>{try{localStorage.removeItem(k)}catch{}};
  const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('');
  const valid=v=>v && v.ok===true && ['visitors','shares'].every(k=>Number.isSafeInteger(v[k])&&v[k]>=0);
  let last=null;
  function show(v){
    if(!valid(v))return;
    if(last && (v.visitors<last.visitors||v.shares<last.shares))return;
    last={ok:true,visitors:v.visitors,shares:v.shares};
    for(const n of numbers)n.textContent=last[n.dataset.total].toLocaleString('ko-KR');
  }
  try{show(JSON.parse(get(cacheKey)))}catch{}
  const busy=new Set();
  async function request(event,token,attempt=0){
    if(!live || busy.has(token))return;
    busy.add(token);
    let timer;
    try{
      const controller=new AbortController();
      timer=setTimeout(()=>controller.abort(),18000);
      const options={cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal};
      if(event)Object.assign(options,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({event,id:token}),keepalive:true});
      const response=await fetch(endpoint,options);
      if(!response.ok)throw Error();
      const result=await response.json();
      if(!valid(result))throw Error();
      if(event==='visit')set(visitKey,'done');
      if(event==='share')remove(pending+token);
      show(result);set(cacheKey,JSON.stringify(last));
      status.textContent='';
    }catch{
      status.textContent=last?'최근 확인한 집계입니다.':'집계를 잠시 불러올 수 없습니다.';
      if(!attempt)setTimeout(()=>request(event,token,1),6500);
    }finally{clearTimeout(timer);busy.delete(token)}
  }
  function visits(){
    let token=get(visitKey);
    if(token==='done')return request();
    if(!/^[a-f0-9]{24}$/.test(token||'')){
      token=id();
      if(!set(visitKey,token))return request();
    }
    return request('visit',token);
  }
  function retryShares(){
    try{
      const keys=Object.keys(localStorage).filter(k=>k.startsWith(pending));
      for(const k of keys){
        const token=k.slice(pending.length);
        if(Date.now()-Number(get(k))>3600000 || !/^[a-f0-9]{24}$/.test(token)){remove(k);continue}
        request('share',token);
      }
    }catch{}
  }
  const info=document.querySelector('.totals details');
  info.addEventListener('toggle',()=>{if(info.open)info.scrollIntoView({block:'nearest'})});
  function start(){
    if(!live || document.visibilityState!=='visible')return;
    document.removeEventListener('visibilitychange',start);
    if(navigator.locks?.request)navigator.locks.request(prefix+'first',visits).catch(()=>request());
    else visits();
    retryShares();
    window.addEventListener('online',()=>{visits();retryShares()});
    window.addEventListener('storage',e=>{if(e.key===cacheKey){try{show(JSON.parse(e.newValue))}catch{}}});
  }
  window.addCardShare=()=>{
    if(!live)return;
    const token=id();set(pending+token,String(Date.now()));request('share',token);
  };
  if(document.visibilityState==='visible')start();
  else document.addEventListener('visibilitychange',start);
})();
