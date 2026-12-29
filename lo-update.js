/* 1.639: Update-Hinweis im Lernordner der Schüler – wie in der App: Liegt auf dem Server eine neuere Version, erscheint oben
   „Neue Version des Lernordners – Jetzt aktualisieren“. Beim Öffnen, beim Zurückkehren in die App und alle 30 Minuten. */
(()=>{
 if(location.protocol==='file:'||!('fetch' in window)||!('serviceWorker' in navigator))return;
 const num=t=>{const m=/classroom-manager-v(\d+)/.exec(String(t||''));return m?Number(m[1]):0};
 const label=n=>n>1612?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0'):String(n);
 async function mine(){const c=navigator.serviceWorker.controller;if(!c)return 0;return await new Promise(res=>{const ch=new MessageChannel(),t=setTimeout(()=>res(0),3000);ch.port1.onmessage=e=>{clearTimeout(t);res(num(e.data?.cacheName))};try{c.postMessage({type:'GET_CACHE_NAME'},[ch.port2])}catch{clearTimeout(t);res(0)}})}
 async function remote(){const r=await fetch('sw.js?update-check='+Date.now(),{cache:'no-store'});return r.ok?num(await r.text()):0}
 const st=document.createElement('style');st.textContent='.lo-upd{position:sticky;top:0;z-index:50;display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:center;padding:10px 14px;background:#2f5f9b;color:#fff;font:600 15px/1.3 -apple-system,system-ui,sans-serif}.lo-upd button{border:0;border-radius:10px;padding:8px 14px;font:inherit;cursor:pointer}.lo-upd .now{background:#fff;color:#2f5f9b}.lo-upd .lat{background:transparent;color:#fff;border:1px solid #ffffff88}';document.head.append(st);
 let busy=false,last=0;
 async function check(){if(busy||document.visibilityState!=='visible'||Date.now()-last<60000)return;busy=true;last=Date.now();
  try{const [a,b]=await Promise.all([mine(),remote()]);if(a&&b&&b>a)show(b)}catch{}finally{busy=false}}
 function show(n){try{if(sessionStorage.getItem('lo-upd-later')===String(n))return}catch{}if(document.querySelector('.lo-upd'))return;
  const d=document.createElement('div');d.className='lo-upd';d.setAttribute("role","status");d.innerHTML='<span>Neue Version des Lernordners ('+label(n)+') – deine Aufgaben und dein Fortschritt bleiben erhalten.</span><button type="button" class="now">Jetzt aktualisieren</button><button type="button" class="lat">Später</button>';
  d.querySelector('.lat').onclick=()=>{try{sessionStorage.setItem('lo-upd-later',String(n))}catch{}d.remove()};
  d.querySelector('.now').onclick=async()=>{d.querySelector('span').textContent='Neue Version wird geladen …';try{const reg=await navigator.serviceWorker.getRegistration();if(reg){await reg.update();const sw=reg.installing||reg.waiting;if(sw)await new Promise(res=>{const t=setTimeout(res,8000);navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(t);res()},{once:true})})}}catch{}location.reload()};
  document.body.prepend(d)}
 
 setTimeout(check,4000);setInterval(check,30*60000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
})();
