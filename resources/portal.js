(function(){const key='zc_site_language';function lang(){try{return localStorage.getItem(key)==='hi'?'hi':'en'}catch(e){return 'en'}}function update(l){document.documentElement.lang=l;document.querySelectorAll('[data-en][data-hi]').forEach(e=>e.textContent=e.dataset[l]);document.getElementById('language').textContent=l==='hi'?'English':'हिंदी';try{localStorage.setItem(key,l)}catch(e){}window.dispatchEvent(new Event('zc-language'))}document.getElementById('language').addEventListener('click',()=>update(document.documentElement.lang==='hi'?'en':'hi'));update(lang());})();

(function(){
  'use strict';
  const id='G-X21YMZMC01', key='zc_analytics_choice_v1', panel=document.getElementById('zc-analytics-choice');
  const read=()=>{try{return localStorage.getItem(key)}catch(_){return null}};
  const save=v=>{try{localStorage.setItem(key,v)}catch(_){}};
  let enabled=false, started=false;
  const safePage=location.origin+location.pathname;
  function start(){
    enabled=true;window['ga-disable-'+id]=false;
    if(started)return;started=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());
    let ref='';try{if(document.referrer)ref=new URL(document.referrer).origin}catch(_){}
    window.gtag('config',id,{page_location:safePage,page_referrer:ref,allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:true});
    const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(tag);
  }
  function stop(){
    enabled=false;window['ga-disable-'+id]=true;
    for(const c of document.cookie.split(';')){const n=c.trim().split('=')[0];if(n==='_ga'||n.startsWith('_ga_')){for(const domain of ['',location.hostname,'.zeroconsultancy.in']){document.cookie=n+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'')}}}
  }
  function track(event,params={}){
    if(!enabled||typeof window.gtag!=='function')return;
    window.gtag('event',event,{...params,site_language:document.documentElement.lang==='hi'?'hi':'en',page_location:safePage});
  }
  function context(el){
    const out={};const card=el.closest('.zc-scheme,.zc-approval');
    if(card){
      const title=card.querySelector('h3');
      if(card.classList.contains('zc-scheme')){out.scheme_id=card.id;out.scheme_name=(title?.dataset.en||'').slice(0,100)}
      else out.approval_name=(title?.dataset.en||'').slice(0,100);
    }
    const section=el.closest('section[id]');if(section)out.section_id=section.id;
    return out;
  }
  document.getElementById('zc-analytics-allow').addEventListener('click',()=>{save('yes');panel.hidden=true;start()});
  document.getElementById('zc-analytics-deny').addEventListener('click',()=>{save('no');panel.hidden=true;stop()});
  document.getElementById('zc-analytics-settings').addEventListener('click',()=>{panel.hidden=false;document.getElementById('zc-analytics-allow').focus()});
  if(read()==='yes')start();else if(read()==='no')stop();else panel.hidden=false;
  document.addEventListener('click',e=>{
    const el=e.target.closest('a,button');if(!el)return;
    const href=el.getAttribute('href')||'',p=context(el);
    if(el.hasAttribute('data-channel'))track('whatsapp_channel_click',p);
    else if(el.id==='waLink'||/^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(href))track('whatsapp_click',p);
    else if(/^tel:/i.test(href))track('call_click',p);
    if(el.hasAttribute('data-service'))track('apply_click',{...p,service_name:el.dataset.service.slice(0,100)});
    if(el.matches('.zc-detail-link')&&!/^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//i.test(href))track('official_portal_click',p);
  },true);
  document.addEventListener('toggle',e=>{
    if(e.target.tagName!=='DETAILS'||!e.target.open)return;
    if(e.target.closest('.zc-scheme'))track('scheme_detail_view',context(e.target));
    else if(e.target.closest('.zc-approval'))track('approval_detail_view',context(e.target));
  },true);
  // Invoked by the existing validated form handler; no personal details are sent.
  window.zcTrackEnquiry=function(){track('enquiry_whatsapp_open')};
})();

