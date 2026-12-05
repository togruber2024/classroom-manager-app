/* ==== device.js ==== */
/* 9.10: Gemeinsame Geräteerkennung für alle Bereiche (statt verstreuter Einzelprüfungen).
   touch(): Gerät mit Touch (iPhone, iPad, Android) – Mac und PC mit Maus: false.
   ios: iPhone/iPad (auch iPadOS, das sich als Mac meldet). mobile: iOS oder Android. */
(()=>{if(window.classroomDevice)return;const ua=navigator.userAgent||'',tp=navigator.maxTouchPoints||0;
 const ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&tp>1)||(/Mac/i.test(navigator.platform||'')&&tp>1);
 window.classroomDevice={ios,mobile:ios||/Android/i.test(ua),touch:()=>tp>0||matchMedia('(pointer:coarse)').matches};
})();
/* 9.14: Ein gemeinsamer Beobachter je Seite statt vieler einzelner. Module melden sich mit classroomOnDomChange(fn) an;
   nach Änderungen im Dokument laufen alle angemeldeten Funktionen gebündelt einmal vor dem nächsten Bild.
   Schutz vor Endlosschleifen (vgl. 9.06): Ändern die Funktionen selbst über viele Bilder hinweg ständig das Dokument,
   wird auf ruhige 2-mal pro Sekunde gedrosselt und ein Eintrag ins Fehlerprotokoll geschrieben. */
(()=>{if(window.classroomOnDomChange)return;const fns=[];let planned=false,busy=false,streak=0,slow=false,warned=false,obs=null;
 const note=()=>{if(warned)return;warned=true;try{const k='classroom-error-log-v1',l=JSON.parse(localStorage.getItem(k)||'[]');l.push({t:new Date().toISOString(),w:document.body?.dataset.module||'App',m:'Darstellung: Dauer-Änderungsschleife erkannt – gedrosselt ('+culprits.join(' | ').slice(0,300)+')',s:'device.js'});localStorage.setItem(k,JSON.stringify(l.slice(-50)))}catch{}};
 /* 9.75: merkt sich, welche Funktion das Dokument bei jedem Lauf erneut ändert (für Fehlerprotokoll und Ruhe-Test) */
 const name=f=>(f.name&&f.name!=='fn'?f.name+': ':'')+String(f).replace(/\s+/g,' ').slice(0,90);let culprits=[];
 window.classroomDomChangeStats={runs:0,changes:0,get culprits(){return culprits.slice()}};
 const ms=new Map();window.classroomDomChangeStats.time=()=>[...ms].map(([f,t])=>[name(f),Math.round(t)]).sort((a,b)=>b[1]-a[1]);
 const run=()=>{planned=false;obs?.takeRecords();busy=true;const by=[];for(const f of fns){const t0=performance.now();try{f()}catch(e){console.error(e)}ms.set(f,(ms.get(f)||0)+performance.now()-t0);if(obs&&obs.takeRecords().length)by.push(f)}busy=false;
  const stats=window.classroomDomChangeStats;stats.runs++;const changed=by.length>0;if(changed){stats.changes++;culprits=by.map(name);streak++;if(streak>40&&!slow){slow=true;note()}schedule()}else{streak=0;slow=false}};
 const schedule=()=>{if(planned)return;planned=true;if(slow)setTimeout(()=>requestAnimationFrame(run),500);else requestAnimationFrame(run)};
 const start=()=>{if(obs)return;obs=new MutationObserver(()=>{if(!busy)schedule()});obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true})};
 window.classroomOnDomChange=fn=>{fns.push(fn);start();schedule()};
})();
/* 9.75: Zeilen einer (evtl. umsortierten) Tabelle in Datenreihenfolge – für Stellen, die Zeile i der Schüler:in i zuordnen.
   Die Sortierung (perf-sort.js) merkt sich die ursprüngliche Position je Zeile in data-ps-idx. */
window.classroomDataOrder=list=>{const a=[...(list||[])];if(!a.some(r=>r?.parentElement?.dataset?.psSorted==='1'))return a;if(a.some(r=>r.dataset?.psIdx===undefined))return a;return a.sort((x,y)=>Number(x.dataset.psIdx)-Number(y.dataset.psIdx))};
;

/* ==== shortcuts.js ==== */
/* 1.639: Tastaturkürzel – Mac ⌘S / ⌘P, Windows Strg+S / Strg+P: S = „Jetzt sichern“, P = Drucken der aktuellen Seite (Noten: Druckmenü, Sitzplan: Sitzplan drucken). Funktioniert auch, wenn der Fokus im Noten- oder Sitzplan-Fenster liegt. */
(()=>{
 const vis=b=>b&&b.offsetParent!==null&&!b.disabled;
 window.classroomPrintShortcut=()=>{
  const B=[...document.querySelectorAll('button')];
  const b=B.find(x=>vis(x)&&x.matches('[data-page-print]'))||B.find(x=>vis(x)&&x.textContent.trim()==='Drucken'&&x.closest('.exam-combined-page,.test-detail-panel'))||B.find(x=>vis(x)&&/(^|\s)Drucken(\s|$)/.test((x.textContent||'')+' '+(x.title||'')+' '+(x.getAttribute('aria-label')||'')));
  if(b){b.click();return true}window.focus();window.print();return true};
 if(window.parent===window){
  window.classroomShortcut=k=>{
   if(k==='s'){const q=document.getElementById('classroomQuickBackup');if(q){q.click();return}document.querySelector('[data-a="save"]')?.click();return}
   if(document.querySelector('dialog.wk-dialog[open]')&&window.classroomPrintWeek)return window.classroomPrintWeek();
   const f=['view-noten','view-sitzplan'].map(id=>document.getElementById(id)).find(x=>x&&!x.hidden);
   try{if(f?.contentWindow?.classroomPrintShortcut)return f.contentWindow.classroomPrintShortcut()}catch{}window.print()}}
 addEventListener('keydown',e=>{if(!(e.metaKey||e.ctrlKey)||e.altKey||e.shiftKey)return;const k=String(e.key||'').toLowerCase();if(k!=='s'&&k!=='p')return;
  if(document.querySelector('dialog[open] textarea:focus'))return;
  e.preventDefault();e.stopPropagation();let h=null;try{h=window.parent!==window&&window.parent.classroomShortcut}catch{}try{if(h)h(k);else if(window.classroomShortcut)window.classroomShortcut(k);else if(k==='p')window.classroomPrintShortcut()}catch{}},true);
})();
;

/* ==== print-icons.js ==== */
/* 1.643: Drucken-Knöpfe überall nur als Druckersymbol. Der Text bleibt unsichtbar im Knopf (Vorlesen, Tastaturkürzel und
   Programmteile, die den Knopf am Text „Drucken“ finden), sichtbar ist nur das Symbol; der Hinweis erscheint beim Darüberfahren. */
(()=>{
 const SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 8V4.5h9V8"/><path d="M6.5 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-.5"/><path d="M7.5 13.5h9v6h-9z"/></svg>';
 const RX=/^Drucken(\s*…)?$/;
 function fix(b){if(b.dataset.pi||b.closest('.pi-skip'))return;const t=(b.textContent||'').replace(/\s+/g,' ').trim();if(!RX.test(t))return;b.dataset.pi='1';
  const own=b.querySelector('svg');const svg=own?own.outerHTML:SVG;b.innerHTML=svg+'<span class="pi-t">'+t+'</span>';if(!b.title)b.title=t.replace(/\s*…$/,'');if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',t.replace(/\s*…$/,''));b.classList.add('pi-only')}
 function scan(root){(root.querySelectorAll?root:document).querySelectorAll('button').forEach(fix);if(root.matches?.('button'))fix(root)}
 const st=document.createElement('style');st.textContent='button.pi-only{display:inline-flex!important;align-items:center;justify-content:center;min-width:36px;padding-left:9px!important;padding-right:9px!important;gap:0!important}button.pi-only svg{width:18px;height:18px;flex:none;margin:0!important}button.pi-only .pi-t{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;margin:-1px!important;padding:0!important;border:0!important}@media print{button.pi-only{display:none!important}}';
 const start=()=>{document.head.append(st);scan(document);new MutationObserver(ms=>{for(const m of ms){for(const n of m.addedNodes)if(n.nodeType===1)scan(n);if(m.type==='characterData'||m.type==='childList'){const b=m.target.closest?.('button')||m.target.parentElement?.closest?.('button');if(b&&b.dataset.pi&&!b.querySelector('svg'))delete b.dataset.pi;if(b&&!b.dataset.pi)fix(b)}}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
;

/* ==== outside-close.js ==== */
/* 1.645: Grundregel – ein Klick (Tipp) irgendwo außerhalb eines offenen Kontextmenüs schließt es. Gilt auch über die Grenze
   zwischen Kopfzeile und Sitzplan/Noten hinweg (eigene Fenster im Fenster): ein Tipp im einen Bereich schließt offene Menüs im anderen.
   1.649: Dieser Tipp schließt NUR das Menü – er löst nichts anderes aus (kein anderes Menü, keine Stunde, kein Knopf).
   Menüs, die unten aus dem sichtbaren Bereich ragen würden, klappen nach oben bzw. rücken in den sichtbaren Bereich. */
(()=>{
 const POP='.vk-menu,.ein-tmenu,.od-menu,.sr-pop,.tw-pop,.hw-symbol-pop,.cx-menu,.vt-smenu,.vt-phmenu,.pl-menu';
 const HID='.nav-add-menu,.sy-menu,.cm-theme-menu,.vt-prmenu,.cb-menu';
 const vis=e=>!!(e&&e.isConnected&&!e.hidden&&e.getClientRects().length);
 function closeHere(target,foreign){let n=0,c=0;const lay=target?target.closest?.('dialog[open]')||null:null,same=m=>(m.closest('dialog[open]')||null)===lay;
  for(const m of document.querySelectorAll(POP)){if(!vis(m))continue;if(target&&(m.contains(target)||m._b?.contains?.(target)))continue;try{m._b?.classList?.remove('on')}catch{}if(same(m))n++;c++;m.remove()}
  for(const m of document.querySelectorAll(HID)){if(!vis(m)||m.closest('dialog:not([open])'))continue;if(target){const ob=target.closest?.('button,[role=button]');if(m.contains(target)||(ob&&ob.parentElement===m.parentElement))continue}if(same(m))n++;c++;m.hidden=true;try{m.parentElement?.querySelector('[aria-expanded="true"]')?.setAttribute('aria-expanded','false')}catch{}}
  if(foreign&&c)for(const t of ['pointerdown','mousedown','click'])try{document.documentElement.dispatchEvent(new (t==='pointerdown'?PointerEvent:MouseEvent)(t,{bubbles:true,cancelable:true}))}catch{}
  return n}
 let relaying=false;
 window.__cmOutside=from=>{if(relaying)return 0;relaying=true;let n=0;try{n+=closeHere(null,true);if(window.parent===window)for(const f of document.querySelectorAll('iframe')){try{if(f.contentWindow!==from)n+=f.contentWindow.__cmOutside?.(window)||0}catch{}}}finally{relaying=false}return n};
 let swallow=0;
 addEventListener('pointerdown',e=>{if(!e.isTrusted)return;let n=closeHere(e.target,false),f0=0;
  try{if(window.parent!==window)f0+=window.parent.__cmOutside?.(window)||0;else for(const f of document.querySelectorAll('iframe'))try{f0+=f.contentWindow.__cmOutside?.(window)||0}catch{}}catch{}
  /* Menüs hinter einem offenen Fenster (anderer Ebene) werden geschlossen, der Tipp im Fenster wirkt aber normal */
  if(!e.target.closest?.('dialog[open]'))n+=f0;
  swallow=n?Date.now():0;if(n){e.preventDefault?.()}},true);
 /* der Klick, der zum schließenden Tipp gehört, wird verschluckt */
 for(const t of ['mousedown','mouseup','click','dblclick','contextmenu'])addEventListener(t,e=>{if(!swallow)return;if(Date.now()-swallow>900){swallow=0;return}if(t==='click'||t==='contextmenu')setTimeout(()=>{swallow=0},0);e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()},true);
 /* Menüs im sichtbaren Bereich halten */
 function scrollBox(el){for(let p=el.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(/(auto|scroll)/.test(s.overflowY)&&p.scrollHeight>p.clientHeight)return p;if(p.tagName==='DIALOG')return p}return null}
 function fit(m){if(m._fit||!vis(m))return;m._fit=1;requestAnimationFrame(()=>{const r=m.getBoundingClientRect(),box=scrollBox(m),lim=Math.min(innerHeight,box?box.getBoundingClientRect().bottom:innerHeight)-8,top=Math.max(8,box?box.getBoundingClientRect().top+8:8);
  if(r.bottom<=lim)return;const a=m._a?.getBoundingClientRect?.();let dy;
  if(a&&a.top-r.height-4>=top)dy=(a.top-r.height-4)-r.top;else dy=-Math.min(r.bottom-lim,r.top-top);
  if(dy){const cs=getComputedStyle(m);if(cs.position==='absolute'||cs.position==='fixed'){m.style.top=(parseFloat(cs.top)||0)+dy+'px'}else m.style.transform='translateY('+dy+'px)'}})}
 new MutationObserver(ms=>{for(const x of ms)for(const n of x.addedNodes){if(n.nodeType!==1)continue;if(n.matches?.(POP))fit(n);else n.querySelectorAll?.(POP).forEach(fit)}}).observe(document.documentElement,{childList:true,subtree:true});
})();
;

/* ==== glyph-icons.js ==== */
/* 12.38: Strich-Symbole statt Textzeichen.
   Ersetzt in sichtbarem Text die Zeichen ☰ ▾ ▸ › ‹ ✕ 🔒 🔓 ▶ ⠿ ✓ ⋯ ··· ⭐ ⚠ durch Strich-Symbole (24er-Raster, Strichstärke 2, runde Enden).
   Das Zeichen bleibt unsichtbar im Text erhalten – textContent, Kopieren und Vergleiche im Code ändern sich nicht.
   Ausgenommen: Eingabefelder, Auswahllisten, Skripte, Druckseiten-Text in Attributen (title, aria-label). */
(()=>{if(window.__glyphIcons)return;window.__glyphIcons=true;
 const S=(p,extra='')=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'+extra+'>'+p+'</svg>';
 const dot=(x,y,r=1.4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor" stroke="none"/>';
 const I={
  '☰':S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  '▾':S('<path d="M6 9l6 6 6-6"/>'),'▴':S('<path d="M6 15l6-6 6 6"/>'),
  '▸':S('<path d="M9 6l6 6-6 6"/>'),'›':S('<path d="M9 6l6 6-6 6"/>'),'‹':S('<path d="M15 6l-6 6 6 6"/>'),
  '✕':S('<path d="M6 6l12 12M18 6L6 18"/>'),
  '🔒':S('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  '🔓':S('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.9-.9"/>'),/* 14.16: offenes Schloss */
  '▶':S('<path d="M7 5l12 7-12 7z"/>'),
  '⠿':S(dot(9,6)+dot(15,6)+dot(9,12)+dot(15,12)+dot(9,18)+dot(15,18)),
  '✓':S('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  '⋯':S(dot(5,12,1.6)+dot(12,12,1.6)+dot(19,12,1.6)),'···':S(dot(5,12,1.6)+dot(12,12,1.6)+dot(19,12,1.6)),
  '⭐':S('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>'),
  '⚠':S('<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>')};
 const RX=/···|⚠[︎️]?|[☰▾▴▸›‹✕▶⠿✓⋯]|🔒|🔓|⭐️?/;const RXG=new RegExp(RX.source,'g');
 const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','SELECT','OPTION','TITLE','NOSCRIPT','CODE','PRE','svg','SVG']);
 const css=document.createElement('style');css.textContent='.gi{display:inline-flex;align-items:center;justify-content:center;vertical-align:-.14em;line-height:1}.gi>svg{width:1.05em;height:1.05em;flex:none}.gi-t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.gi-star>svg{color:#e0a020}.gi-grip>svg{width:1.1em;height:1.1em}';(document.head||document.documentElement).append(css);
 const ok=t=>{for(let e=t.parentNode;e&&e.nodeType===1;e=e.parentNode){if(SKIP.has(e.nodeName)||e.isContentEditable||e.classList?.contains('gi')||e.hasAttribute?.('data-no-glyph'))return false}return true};
 function conv(t){const s=t.nodeValue;if(!s||!RX.test(s)||!ok(t))return;const f=document.createDocumentFragment();let last=0;s.replace(RXG,(m,i)=>{if(i>last)f.append(s.slice(last,i));const k=m.startsWith('⚠')?'⚠':m.startsWith('⭐')?'⭐':m;const sp=document.createElement('span');sp.className='gi'+(k==='⭐'?' gi-star':k==='⠿'?' gi-grip':'');sp.innerHTML=I[k];const tx=document.createElement('span');tx.className='gi-t';tx.textContent=m;sp.append(tx);f.append(sp);last=i+m.length;return m});if(last<s.length)f.append(s.slice(last));t.replaceWith(f)}
 function scan(root){if(!root)return;if(root.nodeType===3){conv(root);return}if(root.nodeType!==1&&root.nodeType!==11)return;if(root.nodeType===1&&SKIP.has(root.nodeName))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>RX.test(n.nodeValue||'')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(conv)}
 let pend=new Set(),planned=false;const flush=()=>{planned=false;const L=[...pend];pend.clear();for(const n of L)if(n.isConnected)scan(n)};
 const mo=new MutationObserver(recs=>{for(const r of recs){if(r.type==='characterData')pend.add(r.target);else r.addedNodes.forEach(n=>pend.add(n))}if(!planned&&pend.size){planned=true;queueMicrotask(flush)}});
 const start=()=>{scan(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
;

/* ==== ui-dialogs.js ==== */
/* 8.29: Kein Hineinzoomen per Zwei-Finger-Geste oder Doppeltippen (iPad/iPhone) – die App ist für den Bildschirm fertig gelayoutet.
   Scrollen bleibt erlaubt; der Sitzplan-Zoom läuft weiter über seine Tasten. */
(()=>{const stop=e=>{if(e.cancelable)e.preventDefault()};for(const t of ['gesturestart','gesturechange','gestureend'])document.addEventListener(t,stop,{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)stop(e)},{passive:false});
 const s=document.createElement('style');s.textContent='html,body{touch-action:pan-x pan-y}';document.head.append(s)})();
/* Speicher-Schutz für Anzeige-Einstellungen: Ist der Browserspeicher voll, merken sich Schalter wie Fortschritt, Schraffur/Rahmen,
   „1. Quartal“ oder Notengrenzen-Aufklappen ihren Zustand im Arbeitsspeicher, statt still zu scheitern. Noten und andere Daten sind
   ausdrücklich NICHT betroffen – dort bleibt die Fehlermeldung bestehen, damit nichts unbemerkt verloren geht. */
(()=>{try{const P=Storage.prototype;if(P.__classroomGuard)return;P.__classroomGuard=true;const set=P.setItem,get=P.getItem,rem=P.removeItem,mem=new Map();
 const ui=k=>/^classroom-(previous-quarter:|next-quarter:|progress-v1$|ng-open-v1$|ov-mean-v1$|hatch-style-v1$|manager-hatching-v1$|manager-theme-v1$|mm-last-v1$)/.test(String(k));
 P.setItem=function(k,v){try{/* 11.99: unveränderte Werte nicht erneut schreiben (laut Standard ohnehin ohne Wirkung – spart beim Start Zeit) */if(get.call(this,k)===String(v)){if(this===window.localStorage)mem.delete(String(k));return}set.call(this,k,v);if(this===window.localStorage)mem.delete(String(k))}catch(e){if(this===window.localStorage&&ui(k)){mem.set(String(k),String(v));return}throw e}};
 P.getItem=function(k){if(this===window.localStorage&&mem.has(String(k)))return mem.get(String(k));return get.call(this,k)};
 P.removeItem=function(k){if(this===window.localStorage)mem.delete(String(k));return rem.call(this,k)}}catch{}})();
/* Fehlerprotokoll auf dem Gerät (App, Noten-Manager, Unterrichts-Manager): nur Fehlermeldung, Datei/Zeile und Zeitpunkt,
   keine Schülerdaten. Höchstens 30 Einträge; sichtbar unter Backup → Daten prüfen. */
(()=>{
 if(window.classroomLogError)return;
 const key='classroom-error-log-v1';
 const where=()=>window.parent===window?'App':/noten/.test(location.pathname)||document.body?.dataset.module==='noten'?'Noten-Manager':'Unterrichts-Manager';
 window.classroomLogError=(message,source)=>{try{
  const list=JSON.parse(localStorage.getItem(key)||'[]');const m=String(message||'Unbekannter Fehler').replace(/\s+/g,' ').slice(0,180);
  const last=list.at(-1);if(last&&last.m===m&&Date.now()-Date.parse(last.t)<5000)return;
  list.push({t:new Date().toISOString(),w:where(),m,s:String(source||'').split('/').pop().replace(/\?v=\d+/,'').slice(0,60)});
  localStorage.setItem(key,JSON.stringify(list.slice(-30)));
 }catch{}};
 window.addEventListener('error',e=>{if(e.message)window.classroomLogError(e.message,(e.filename||'')+(e.lineno?':'+e.lineno:''))});
 window.addEventListener('unhandledrejection',e=>{const r=e.reason;window.classroomLogError(r&&r.message||r,'Promise')});
})();
/* Eigene Dialoge im Stil der App statt der grauen Browserfenster.
   classroomAlert(text) · classroomConfirm(text, {ok, cancel, danger}) · classroomPrompt(text, vorgabe)
   liefern jeweils ein Promise. window.alert wird auf den eigenen Hinweisdialog umgeleitet. */
(()=>{
 if(window.classroomConfirm)return;
 const nativeAlert=window.alert.bind(window);
 let queue=Promise.resolve();
 const css=document.createElement('style');css.textContent=
  '.ui-dialog{width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 32px);overflow:auto;padding:22px 24px 20px;border:1px solid #dce3ef;border-radius:18px;color:#243247;background:#fff;box-shadow:0 18px 60px #1c2b4630;font:16px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}'
  +'.ui-dialog::backdrop{background:#1c2b4638}'
  +'.ui-dialog h2{margin:0 0 8px;font-size:1.15rem;line-height:1.3}'
  +'.ui-dialog .ui-dialog-text{margin:0;white-space:pre-line;color:#4a5b73;font-size:.95rem;line-height:1.5}'
  +'.ui-dialog input{box-sizing:border-box;width:100%;min-height:38px;margin-top:14px;padding:7px 11px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:#243247;font:inherit}'
  +'.ui-dialog input:focus{outline:2px solid var(--primary,#2f5f9b);outline-offset:1px}'
  +'.ui-dialog-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:20px}'
  +'.ui-dialog-actions button{min-height:38px;padding:8px 16px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:var(--primary,#2f5f9b);font:inherit;font-size:.95rem;font-weight:600;cursor:pointer}'
  +'.ui-dialog-actions button:hover{background:#f3f6fb}'
  +'.ui-dialog-actions button.ui-primary{border-color:var(--primary,#2f5f9b);background:var(--primary,#2f5f9b);color:#fff}'
  +'.ui-dialog-actions button.ui-primary:hover{background:var(--primary-hover,#244c80)}'
  +'.ui-dialog-actions button.ui-danger{border-color:#c4372b;background:#c4372b;color:#fff}'
  +'.ui-dialog-actions button.ui-danger:hover{background:#a82c22}';
 (document.head||document.documentElement).append(css);
 function okLabel(text){const t=String(text).toLowerCase();if(/zurücksetzen/.test(t))return ['Zurücksetzen',true];if(/löschen|gelöscht/.test(t))return ['Löschen',true];if(/entfernen|entfernt/.test(t))return ['Entfernen',true];if(/ersetzt|überschreib/.test(t))return ['Ersetzen',true];return ['OK',false]}
 function open(kind,text,opts={}){
  const run=()=>new Promise(resolve=>{
   const d=document.createElement('dialog');d.className='ui-dialog';d.setAttribute('aria-modal','true');
   /* 13.16: erster Absatz = Überschrift, der Rest = Erklärung (einheitlicher Dialog-Stil) */
   {const T=String(text??'').trim(),i=T.indexOf('\n\n');let h='',b=T;if(i>0&&i<=160){h=T.slice(0,i).trim();b=T.slice(i+2).trim()}else if(kind!=='alert'&&T.length<=110&&!T.includes('\n')){h=T;b=''}else if(kind==='alert'){h='Hinweis'}
    if(h){const h2=document.createElement('h2');h2.textContent=h;d.append(h2)}if(b){const p=document.createElement('p');p.className='ui-dialog-text';p.textContent=b;d.append(p)}}
   let input=null;if(kind==='prompt'){input=document.createElement('input');input.type='text';input.autocomplete='off';input.value=opts.value??'';input.setAttribute('aria-label',String(text||'Eingabe'));d.append(input)}
   const actions=document.createElement('div');actions.className='ui-dialog-actions';d.append(actions);
   const [defOk,defDanger]=kind==='confirm'?okLabel(text):kind==='prompt'?['Speichern',false]:['OK',false];
   const ok=document.createElement('button');ok.type='button';ok.textContent=opts.ok||defOk;ok.className=(opts.danger??defDanger)?'ui-danger':'ui-primary';
   let cancel=null;if(kind!=='alert'){cancel=document.createElement('button');cancel.type='button';cancel.textContent=opts.cancel||'Abbrechen';actions.append(cancel)}
   actions.append(ok);
   let done=false;const finish=value=>{if(done)return;done=true;try{d.close()}catch{}d.remove();resolve(value)};
   ok.onclick=()=>finish(kind==='prompt'?input.value:kind==='confirm'?true:undefined);
   if(cancel)cancel.onclick=()=>finish(kind==='prompt'?null:false);
   d.addEventListener('cancel',e=>{e.preventDefault();finish(kind==='prompt'?null:kind==='confirm'?false:undefined)});
   d.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.target===input||kind==='alert')){e.preventDefault();ok.click()}});
   (document.body||document.documentElement).append(d);
   try{d.showModal()}catch{d.setAttribute('open','')}
   setTimeout(()=>{if(input){input.focus();input.select()}else (cancel&&(opts.danger??defDanger)?cancel:ok).focus()},0);
  });
  const result=queue.then(run,run);queue=result.catch(()=>{});return result;
 }
 /* 12.42: kurze Hinweise als Einblendung unten statt OK-Fenster. Erfolg: dunkel, verschwindet nach ca. 3 s. Problem: rot umrandet, bleibt bis zum Wegklicken.
    Lange oder mehrzeilige Texte bleiben ein Dialog ({dialog:true} erzwingt ihn). */
 const isErr=t=>/(nicht|fehler|ungültig|kein[e ]?|bitte|fehlt|konnte|unmöglich|zu groß|abgebrochen|gesperrt|leer|falsch|achtung|warnung)/i.test(t);
 const tcss=document.createElement('style');tcss.textContent='.cm-toasts{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483000;display:flex;flex-direction:column-reverse;align-items:center;gap:8px;pointer-events:none;max-width:calc(100vw - 24px)}'
  +'.cm-toast{pointer-events:auto;display:flex;align-items:center;gap:10px;max-width:640px;background:#1f2f47;color:#fff;border-radius:12px;padding:10px 14px 10px 16px;box-shadow:0 10px 26px rgba(10,20,40,.3);font:600 14.5px/1.35 Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;opacity:0;transform:translateY(8px);transition:opacity .18s,transform .18s}'
  +'.cm-toast.in{opacity:1;transform:none}.cm-toast svg{flex:none;width:18px;height:18px}.cm-toast span{white-space:pre-line}'
  +'.cm-toast.err{background:#fff;color:#a3261b;border:1px solid #f0c4bf}.cm-toast button{flex:none;border:0;background:none;color:inherit;opacity:.75;cursor:pointer;padding:2px;display:grid;place-items:center;font:inherit}.cm-toast button:hover{opacity:1}.cm-toast .u{color:#9cc0f0;font-weight:700;opacity:1}';
 (document.head||document.documentElement).append(tcss);
 const OKI='<svg viewBox="0 0 24 24" fill="none" stroke="#7fd39a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',ERI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg>',XI='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 function toastHere(text,o={}){const err=o.type?o.type==='error':isErr(text);let box=document.querySelector('.cm-toasts');if(!box){box=document.createElement('div');box.className='cm-toasts';box.setAttribute('role','status');box.setAttribute('aria-live','polite');(document.body||document.documentElement).append(box)}
  const t=document.createElement('div');t.className='cm-toast'+(err?' err':'');t.innerHTML=(err?ERI:OKI)+'<span></span>';t.querySelector('span').textContent=String(text??'');
  const close=()=>{t.classList.remove('in');setTimeout(()=>t.remove(),200)};
  if(o.undo){const u=document.createElement('button');u.type='button';u.className='u';u.textContent=o.undoLabel||'Rückgängig';u.onclick=()=>{close();try{o.undo()}catch{}};t.append(u)}
  if(err||o.sticky){const x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Schließen');x.innerHTML=XI;x.onclick=close;t.append(x)}
  box.append(t);while(box.children.length>3)box.firstChild.remove();requestAnimationFrame(()=>t.classList.add('in'));
  if(!(err||o.sticky))setTimeout(close,Math.min(6000,2600+String(text).length*35));return t}
 window.classroomToast=(text,o={})=>{try{if(window.top!==window&&window.top.classroomToast&&window.top.document.body)return window.top.classroomToast(text,o)}catch{}return toastHere(text,o)};
 const short=t=>{t=String(t??'');return t.length<=170&&t.split('\n').filter(Boolean).length<=2&&!/\n\s*\n/.test(t)};
 window.classroomAlert=(text,opts={})=>{if(!opts.dialog&&short(text)){window.classroomToast(text,opts);return Promise.resolve()}return open('alert',text,opts)};
 window.classroomConfirm=(text,opts)=>open('confirm',text,opts);
 window.classroomPrompt=(text,value='',opts={})=>open('prompt',text,{...opts,value});
 window.alert=text=>{if(!document.body){nativeAlert(text);return}window.classroomAlert(text)};
})();
/* Datenschutzmodus (zum Vorführen): Namen unscharf, Bewertungen unleserlich mit Zufallsfarben ohne Bezug zur echten Bewertung.
   Gilt für App, Noten- und Unterrichts-Manager; endet mit dem Schließen der App (sessionStorage). Ändert keine Daten.
   Drucken, Export, Backup und Abgleich sind gesperrt, Kopieren ebenfalls; Bewertungs- und Namensfelder sind nicht bedienbar. */
(()=>{
 if(window.classroomPrivacy)return;
 const KEY='classroom-privacy-v1',top=window.parent===window;
 const read=()=>{try{const v=JSON.parse(sessionStorage.getItem(KEY)||'null');return v&&v.on?v:null}catch{return null}};
 const PAL=['#5fcf91','#b9e08f','#fff36b','#f6d36b','#e6877d','#c8635e'];
 // Namen: Text unscharf (Schatten statt Schrift), Felder bleiben scharf umrandet.
 const NAME='html.classroom-privacy :is(input[type=text],input:not([type]),input[type=search],textarea):not(.lu-q):not(.task-name-input):not(.task-label-input):not([data-exam-topic-field]):not(.help-search):not([data-test-name]):not([name=testPass]):not(.ui-dialog input):not(.est-note)';
 const T=':is(.task-table,.homework-table,.compact-entry-table,.test-detail-results)';
 const CELL=':is(span,input,select,button,label):not(.task-remove):not(.student-remove-button):not(.task-add-button):not(:has(*))';
 const GRADE='html.classroom-privacy '+T+' tbody td:not(:first-child) '+CELL+',html.classroom-privacy '+T+' tbody .task-end-grade,html.classroom-privacy .so-val';
 function css(seed){
  /* 8.21: echte Zufallsfarben je Einschalten (Zufallsgenerator mit großem Startwert statt nur 5 verschobener Muster) */
  let t=(seed>>>0)||1;const rnd=()=>{t+=0x6D2B79F5;let x=Math.imul(t^t>>>15,t|1);x^=x+Math.imul(x^x>>>7,x|61);return ((x^x>>>14)>>>0)/4294967296},pick=()=>PAL[Math.floor(rnd()*5)];
  let rules=NAME+','+NAME+'::placeholder,html.classroom-privacy '+T+' tbody :is(td,th):first-child,html.classroom-privacy .room-grid .cell,html.classroom-privacy .classroom-quick-heading,html.classroom-privacy .student-finder-list,html.classroom-privacy #randomStudentStatus,html.classroom-privacy .student-overview .so-list ol,html.classroom-privacy .student-overview .so-list ol *,html.classroom-privacy .student-overview .so-profile :is(h2,h3,p,span,td,th,li,strong,em),html.classroom-privacy [data-parent-mail-student]{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:0 0 7px rgba(36,51,71,.75)!important;-webkit-user-select:none!important;user-select:none!important}'
  +'html.classroom-privacy '+T+' tbody :is(td,th):first-child :is(input,button),html.classroom-privacy [data-student-name]{pointer-events:none!important}'
  +GRADE+'{box-shadow:none!important;outline:0!important;color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:0 0 8px rgba(36,51,71,.6)!important;background-image:none!important;border-color:transparent!important;pointer-events:none!important;filter:saturate(.8)}'
  +'html.classroom-privacy '+T+' tbody td{color:transparent!important;text-shadow:0 0 7px rgba(36,51,71,.6)!important;background-color:transparent!important;background-image:none!important}'
  /* 9.88: auch gesperrte („Zurückgegeben“) und farblose Felder – dort setzt eine eigene Regel Text- und Füllfarbe; Platzhalter ebenso */
  +'html.classroom-privacy body[data-module] [class*=participation-between-]:not(#_):not(#__){box-shadow:none!important;background-image:none!important}'
  +'html.classroom-privacy '+T+' tbody td:not(:first-child) :is(input,select)::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important}'
  +'html.classroom-privacy .test-rating-symbol svg,html.classroom-privacy '+T+' tbody td:not(:first-child) svg{opacity:0!important}'
  +'html.classroom-privacy .room-grid .cell{background-image:none!important}html.classroom-privacy .room-grid .cell::after,html.classroom-privacy .room-grid .cell::before{display:none!important}'
  +'html.classroom-privacy .room-grid .cell.besetzt{pointer-events:none!important}';
  // Zufallsfarben: Muster aus Zeilen- und Spaltenposition, je Einschalten neu gemischt.
  for(let r=0;r<7;r++)for(let c=0;c<4;c++)rules+='html.classroom-privacy '+T+' tbody tr:nth-child(7n+'+(r+1)+') td:nth-child(4n+'+(c+1)+'):not(:first-child) '+CELL+',html.classroom-privacy '+T+' tbody tr:nth-child(7n+'+(r+1)+') td:nth-child(4n+'+(c+1)+'):not(:first-child) .task-end-grade{background-color:'+pick()+'!important}';
  // Sitzplan: jeder besetzte Tisch eine Zufallsfarbe (aus Reihe, Spalte und Mischwert), unabhängig von Bewertung, Hausaufgaben-Rahmen und Hinweisen;
  // Namen auch auf bewerteten Tischen unscharf.
  rules+='html.classroom-privacy body .room-grid .cell.cell.besetzt,html.classroom-privacy body .room-grid .cell.cell.besetzt *{color:transparent!important;text-shadow:0 0 8px rgba(36,51,71,.75)!important;text-decoration:none!important}'
   +'html.classroom-privacy body .room-grid .cell.cell.besetzt{background-image:none!important;border:1px solid transparent!important;box-shadow:none!important;outline:0!important}';
  for(let r=0;r<10;r++)for(let c=0;c<10;c++){let h=Math.imul(((r+1)*73856093)^((c+1)*19349663)^((seed+1)*83492791),2654435761);h=(h^(h>>>15))>>>0;h=(h>>>7)%5;rules+='html.classroom-privacy body .room-grid .cell.cell.besetzt[data-row="'+r+'"][data-col="'+c+'"]{background:'+PAL[h%5]+'!important}'}
  for(let j=0;j<3;j++)for(let k=0;k<5;k++)rules+='html.classroom-privacy .so-section:nth-of-type(3n+'+(j+1)+') :nth-child(5n+'+(k+1)+')>.so-val,html.classroom-privacy .so-section:nth-of-type(3n+'+(j+1)+') .so-val:nth-child(5n+'+(k+1)+'){background-color:'+pick()+'!important}';
  // iPhone-Karten und Detailblatt (Noten): Namen unscharf, Noten unkenntlich mit Zufallsfarben
  rules+='html.classroom-privacy :is(.qs-name,.qd-title b,.qs-note,.tt-row b,.tt-last b){color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:0 0 7px rgba(36,51,71,.75)!important;-webkit-user-select:none!important;user-select:none!important}'
   +'html.classroom-privacy :is(.qs-big,.qs-val i,.qs-sq i,.qs-q1chip i,.qs-miss-n,.qs-chip i){color:transparent!important;text-shadow:0 0 8px rgba(36,51,71,.6)!important;background-image:none!important;box-shadow:none!important;border-color:transparent!important}'
   +'html.classroom-privacy :is(.qs-card,.qd-panel){pointer-events:none!important}html.classroom-privacy .qd-head{pointer-events:auto!important}'
   /* 11.25: iPhone quer – Namensliste links und Übersicht rechts (.qsl) ebenfalls unkenntlich */
   +'html.classroom-privacy :is(.qsl-it b,.qsl-sec h4 b){color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:0 0 7px rgba(36,51,71,.75)!important;-webkit-user-select:none!important;user-select:none!important}'
   +'html.classroom-privacy .qsl-m{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:0 0 8px rgba(36,51,71,.6)!important;background-image:none!important;box-shadow:none!important;border-color:transparent!important}'
   +'html.classroom-privacy :is(.qsl-it,.qsl-sec){pointer-events:none!important}';
  for(let a=0;a<5;a++)for(let c=0;c<4;c++)rules+='html.classroom-privacy .qsl-sec:nth-of-type(5n+'+(a+1)+') .qsl-row:nth-child(4n+'+(c+1)+') .qsl-m{background-color:'+pick()+'!important}';
  for(let a=0;a<7;a++)rules+='html.classroom-privacy .qsl-it:nth-child(7n+'+(a+1)+') .qs-big,html.classroom-privacy .qsl-sec:nth-of-type(7n+'+(a+1)+') h4 .qs-big{background-color:'+pick()+'!important;box-shadow:none!important;border-color:transparent!important}';
  for(let a=0;a<5;a++){rules+='html.classroom-privacy .qs-card:nth-child(5n+'+(a+1)+') .qs-big,html.classroom-privacy .qs-card:nth-child(5n+'+(a+1)+') .qs-q1chip i{background-color:'+pick()+'!important}';
   for(let c=0;c<4;c++)rules+='html.classroom-privacy .qs-card:nth-child(5n+'+(a+1)+') .qs-sect:nth-child(4n+'+(c+1)+') .qs-val i:not(.qs-none){background-color:'+pick()+'!important}'
    +'html.classroom-privacy .qs-card:nth-child(5n+'+(a+1)+') .qs-sq:nth-child(4n+'+(c+1)+') i:not(.qs-x){background-color:'+pick()+'!important}'}
  return rules;
 }
 let style=null;
 function apply(state){
  const on=!!state;document.documentElement.classList.toggle('classroom-privacy',on);
  if(on){if(!style){style=document.createElement('style');style.dataset.privacy='';document.head.append(style)}style.textContent=css(state.seed||0)}else if(style){style.textContent=''}
  if(top)renderTop(on);
 }
 const BLOCK=/^(drucken|drucken …|backup|excel.*|export.*|abgleich senden|abgleich einlesen|jetzt teilen|als excel.*|pdf.*|word.*)$/i;
 const say=()=>{(window.classroomAlert||alert)('Im Datenschutzmodus nicht verfügbar. Bitte den Datenschutzmodus zuerst ausschalten.')};
 document.addEventListener('click',e=>{if(!document.documentElement.classList.contains('classroom-privacy'))return;const b=e.target.closest?.('button,a,[role=menuitem]');if(!b)return;const t=(b.textContent||'').replace(/\s+/g,' ').trim();if(BLOCK.test(t)||b.id==='classroomBackupButton'||b.id==='classroomQuickBackup'||b.id==='classroomQuickRestore'||b.id==='classroomRestoreUndoButton'||b.matches('.cr-undo')||b.matches('.page-print-button,[data-print],#exportButton')){e.preventDefault();e.stopImmediatePropagation();say()}},true);
 document.addEventListener('copy',e=>{if(document.documentElement.classList.contains('classroom-privacy'))e.preventDefault()},true);
 const nativePrint=window.print?.bind(window);window.print=function(){if(document.documentElement.classList.contains('classroom-privacy'))return say();return nativePrint?.()};
 window.addEventListener('message',e=>{if(e.data?.type==='classroom:privacy')apply(e.data.state)});
 // Oberfläche nur im Hauptfenster: Button neben „?“ und Hinweis oben.
 let button=null,banner=null;
 function renderTop(on){
  const actions=document.querySelector('.classroom-global-actions');
  if(actions&&!button){button=document.createElement('button');button.type='button';button.className='classroom-privacy-button';button.title='Datenschutzmodus: Namen unscharf, Bewertungen unkenntlich (zum Vorführen)';button.setAttribute('aria-pressed','false');
   button.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="privacy-slash" d="M3 21L21 3"/></svg>';button.setAttribute('aria-label','Datenschutzmodus');
   button.onclick=()=>toggle();}
  if(actions&&button){const help=actions.querySelector('.classroom-help-button');if(help&&help.nextElementSibling!==button)help.after(button);else if(!help&&!button.isConnected)actions.prepend(button)}
  if(button){/* 9.75: nur bei Änderung schreiben */if(button.getAttribute('aria-pressed')!==String(on))button.setAttribute('aria-pressed',String(on));button.classList.toggle('is-on',on);const slash=button.querySelector('.privacy-slash'),disp=on?'':'none';if(slash&&slash.style.display!==disp)slash.style.display=disp;const t=on?'Datenschutzmodus ist aktiv – klicken zum Beenden':'Datenschutzmodus: Namen unscharf, Bewertungen unkenntlich (zum Vorführen)';if(button.title!==t)button.title=t}
  if(on&&!banner){banner=document.createElement('div');banner.className='classroom-privacy-banner';banner.setAttribute('role','status');banner.textContent='Datenschutzmodus aktiv – Namen unscharf, Farben zufällig';document.body.append(banner)}
  if(!on&&banner){banner.remove();banner=null}
 }
 function broadcast(state){for(const f of document.querySelectorAll('iframe'))try{f.contentWindow.postMessage({type:'classroom:privacy',state},'*')}catch{}}
 function toggle(force){const now=read(),on=force===undefined?!now:!!force;const state=on?{on:true,seed:(()=>{let v;do{v=1+Math.floor(Math.random()*2147483646)}while(v===read()?.seed);return v})()}:null;try{state?sessionStorage.setItem(KEY,JSON.stringify(state)):sessionStorage.removeItem(KEY)}catch{}apply(state);broadcast(state)}
 window.classroomPrivacy={toggle,active:()=>!!read()};
 const start=()=>{apply(read());if(top){renderTop(!!read());let tries=0;const iv=setInterval(()=>{renderTop(!!read());const a=document.querySelector('.classroom-global-actions');if(a&&!a.__privacyWatch){a.__privacyWatch=true;new MutationObserver(()=>renderTop(!!read())).observe(a,{childList:true})}if(++tries>20)clearInterval(iv)},500);document.querySelectorAll('iframe').forEach(f=>f.addEventListener('load',()=>{const s=read();if(s)try{f.contentWindow.postMessage({type:'classroom:privacy',state:s},'*')}catch{}}))}};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
 if(top){const st=document.createElement('style');st.textContent='.classroom-global-actions>.classroom-privacy-button{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:40px;min-width:40px;padding:0!important;flex:none}.classroom-global-actions>.classroom-privacy-button svg{width:20px;height:20px}.classroom-global-actions>.classroom-privacy-button.is-on{background:#2f5f9b!important;color:#fff!important;border-color:#2f5f9b!important}'
  +'.classroom-privacy-banner{position:fixed;left:50%;top:6px;transform:translateX(-50%);z-index:9000;max-width:calc(100vw - 24px);box-sizing:border-box;padding:5px 14px;border-radius:999px;background:#2f5f9b;color:#fff;font:600 13px/1.3 ui-sans-serif,system-ui,-apple-system,sans-serif;text-align:center;box-shadow:0 4px 12px #233d6033;pointer-events:none}'
  +'@media screen and (max-width:540px) and (orientation:portrait){.app-header .classroom-global-actions:has(>.classroom-privacy-button){grid-template-columns:42px 42px minmax(0,1fr) minmax(0,1fr)!important}.app-header .classroom-global-actions>.classroom-privacy-button{order:-1;width:42px!important;padding:0!important}.app-header .classroom-global-actions>.classroom-help-button{order:-2}}'
  /* iPhone: Hinweis über der unteren Leiste statt hinter der Kopfzeile */
  +'@media (max-width:540px) and (orientation:portrait) and (pointer:coarse),(max-height:500px) and (orientation:landscape) and (pointer:coarse){.classroom-privacy-banner{top:auto;bottom:calc(84px + env(safe-area-inset-bottom));font-size:11px;white-space:nowrap;padding:5px 12px}}'
  /* 11.25: iPhone quer – die Leiste ist links, der Hinweis gehört ganz nach unten (nicht über den Inhalt) */+'@media (max-height:500px) and (orientation:landscape) and (pointer:coarse){.classroom-privacy-banner{bottom:calc(6px + env(safe-area-inset-bottom))}}'
  +'@media print{.classroom-privacy-banner{display:none}}';(document.head||document.documentElement).append(st)}
})();
/* 13.16: Ein Dialog-Stil für alle Fenster – Kopf mit Titel (Teil nach dem ersten „ · “ als Unterzeile) und ×,
   Fußleiste mit Trennlinie über die ganze Breite: links Neben-Aktionen, rechts Abbrechen + Hauptaktion (dunkelblau, Löschen rot). */
(()=>{
 if(window.__cmDlgStyle)return;window.__cmDlgStyle=1;const P=window.HTMLDialogElement&&HTMLDialogElement.prototype;if(!P||!P.showModal)return;
 const SKIP='.settings-dialog,.cn-dialog,.ew-dialog,#einOrd,.rdr,.vt-full,.vt-big-dlg,[data-nocmd]';
 const css=document.createElement('style');css.textContent=
  'dialog.cmd{position:fixed;overflow:auto}dialog.cmd .cmd-x{position:absolute;top:14px;right:14px;width:34px;height:34px;min-height:0;padding:0;border:0;border-radius:999px;background:#eef2f8;color:#66758a;display:grid;place-items:center;cursor:pointer;z-index:3;box-shadow:none}'
  +'dialog.cmd .cmd-x:hover{background:#e2e8f2;color:#243247}dialog.cmd .cmd-x svg{width:16px;height:16px}'
  +'dialog.cmd .cmd-t{padding-right:44px!important;font-size:1.15rem!important;font-weight:750!important;line-height:1.3!important;color:#243247}dialog.cmd .cmd-t small{display:block;font-size:.86rem;font-weight:500;color:#66758a;margin-top:3px}'
  +'dialog.cmd .cmd-f{display:flex!important;flex-wrap:wrap;align-items:center;gap:8px;border-top:1px solid #e6ebf3;background:#fafbfd;box-sizing:border-box}'
  +'dialog.cmd .cmd-f>button,dialog.cmd .cmd-f>a{min-height:40px}dialog.cmd .cmd-f .cmd-pri{background:#2f5f9b!important;border-color:#2f5f9b!important;color:#fff!important}';
 (document.head||document.documentElement).append(css);
 const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 const PRI=/(^|\s)(pri|ui-primary|ui-danger|primary|vt-pri|btn-primary|danger|del|vt-danger)(\s|$)/;
 function deco(d){if(!d||d.matches(SKIP)||d.closest(SKIP))return;const root=d.querySelector(':scope>form')||d;
  const head=[...root.children].find(e=>/^H[23]$/.test(e.tagName));const foot=root.lastElementChild;
  const isFoot=foot&&foot!==head&&(foot.matches('.dialog-actions,.acts,.ui-dialog-actions,.row')||(foot.querySelectorAll(':scope>button').length>=1&&foot.children.length===foot.querySelectorAll(':scope>button,:scope>span,:scope>a').length));
  if(!head)return;d.__cmdBusy=1;d.classList.add('cmd');
  if(!head.classList.contains('cmd-t')){head.classList.add('cmd-t');const t=head.textContent,i=t.indexOf(' · ');if(i>0&&!head.querySelector('*')){head.textContent=t.slice(0,i);const sm=document.createElement('small');sm.textContent=t.slice(i+3);head.append(sm)}}
  if(!d.querySelector(':scope>.cmd-x')){const b=document.createElement('button');b.type='button';b.className='cmd-x';b.setAttribute('aria-label','Schließen');b.title='Schließen (Esc)';b.innerHTML=X;
   b.onclick=e=>{e.preventDefault();e.stopPropagation();/* 14.06: ein ausgeblendetes „Schließen“ übernimmt seine Aufgabe (eigene Logik beim Schließen) */const hc=d.querySelector('button.cmd-hid');if(hc){hc.click();return}const ev=new Event('cancel',{cancelable:true});d.dispatchEvent(ev);if(!ev.defaultPrevented&&d.open)d.close()};d.prepend(b)}
  /* 14.06: „Schließen“ unten ist doppelt zum ✕ oben rechts – ausblenden (Ausnahme: Backup-Fenster) */
  if(!d.querySelector('#classroomExportBackup'))for(const c of root.querySelectorAll('button')){if(c.classList.contains('cmd-x')||c.classList.contains('cmd-hid'))continue;if(c.textContent.trim()==='Schließen'){c.classList.add('cmd-hid');c.style.display='none';const f=c.parentElement;if(f&&f!==root&&f!==d&&![...f.children].some(x=>x.style.display!=='none'&&!x.hidden&&(x.textContent.trim()||x.querySelector('svg,img,input'))))f.style.display='none'}}
  if(isFoot&&getComputedStyle(foot).position!=='sticky'&&foot.style.display!=='none'){const cs=getComputedStyle(d),fs=getComputedStyle(root),pl=(parseFloat(cs.paddingLeft)||0)+(root!==d?parseFloat(fs.paddingLeft)||0:0),pr=(parseFloat(cs.paddingRight)||0)+(root!==d?parseFloat(fs.paddingRight)||0:0),pb=(parseFloat(cs.paddingBottom)||0)+(root!==d?parseFloat(fs.paddingBottom)||0:0);
   foot.classList.add('cmd-f');Object.assign(foot.style,{marginLeft:-pl+'px',marginRight:-pr+'px',marginBottom:-pb+'px',paddingLeft:Math.max(pl,18)+'px',paddingRight:Math.max(pr,18)+'px',paddingTop:'14px',paddingBottom:Math.max(14,pb>0?14:14)+'px',marginTop:foot.style.marginTop||'18px'});
   const bs=[...foot.querySelectorAll(':scope>button')];if(bs.length&&!bs.some(b=>PRI.test(b.className))){const last=bs[bs.length-1];if(/^(Schließen|Fertig|OK|Übernehmen|Speichern)$/.test(last.textContent.trim()))last.classList.add('cmd-pri')}}
  setTimeout(()=>{d.__cmdBusy=0},0)}
 const watch=d=>{if(d.__cmdObs)return;d.__cmdObs=new MutationObserver(()=>{if(d.__cmdBusy||!d.open)return;clearTimeout(d.__cmdT);d.__cmdT=setTimeout(()=>deco(d),0)});d.__cmdObs.observe(d,{childList:true,subtree:false});const f=d.querySelector(':scope>form');if(f)d.__cmdObs.observe(f,{childList:true})};
 const sm=P.showModal;P.showModal=function(){const r=sm.apply(this,arguments);try{deco(this);watch(this)}catch(e){}return r};
 window.classroomDialogStyle=deco;
})();
/* 14.64: Überall ✕ oben rechts statt „Schließen“ unten – ein Fenster mit einem Text-Knopf „Schließen“ bekommt oben rechts ein ✕,
   das denselben Knopf auslöst; der Text-Knopf verschwindet. Fenster mit eigenem ✕ bleiben unverändert. */
(()=>{const X='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 const st=document.createElement('style');st.textContent='dialog.cm-hasx{position:fixed}dialog .cm-x:not(#_){position:absolute;top:12px;right:12px;z-index:5;width:40px!important;height:40px!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;display:inline-grid!important;}/* 15.94: ✕ klebt oben rechts (sticky) statt beim Scrollen per Skript nachzurücken – kein Wippen am iPad */dialog.cm-hasx>.cm-x:not(#_):not(#__){position:sticky!important;top:calc(12px - var(--cmx-dpt,22px))!important;right:auto!important;float:right;margin:calc(12px - var(--cmx-dpt,22px)) calc(var(--cmx-r,12px) - var(--cmx-dpr,24px)) -40px 8px!important;transform:none!important;}/* 15.98: in Fenstern mit Flex-Spalte (z. B. Abgabe eines Schülers) rechts statt links */dialog.cm-hasx.cm-xcol>.cm-x:not(#_):not(#__){align-self:flex-end;flex:none}dialog .cm-x:not(#_){place-items:center;border:1px solid #cbd6e5!important;border-radius:999px!important;background:#fff!important;color:var(--primary,#2f5f9b)!important;cursor:pointer;box-shadow:none!important}dialog .cm-x:hover{background:#f3f6fb!important}dialog.cm-hasx .cm-xh{display:none!important}html body dialog.vt-dialog:not(:has(>form.lu2)):not(#_){padding-top:22px!important}dialog.cm-hasx{padding-top:max(var(--cmx-pt,0px),0px)}';document.head.append(st);
 const txt=b=>(b.textContent||'').replace(/\s+/g,' ').trim();
 const hasOwnX=d=>[...d.querySelectorAll('button,[role=button]')].some(b=>!b.classList.contains('cm-x')&&b.offsetParent!==null&&(/^[✕×✖]$/.test(txt(b))||(!txt(b)&&/schließen/i.test(b.getAttribute('aria-label')||b.title||''))));
 function fix(d){if(!d.open||d.dataset.cmxOff!=null)return;const btns=[...d.querySelectorAll('button')].filter(b=>!b.classList.contains('cm-x')&&/^(Schließen|Schliessen)$/.test(txt(b)));
  let x=d.querySelector(':scope>.cm-x');if(!btns.length){if(x&&!d.querySelector('.cm-xh')){x.remove();d.classList.remove('cm-hasx')}return}
  if(!x&&hasOwnX(d))return;
  for(const b of btns)b.classList.add('cm-xh');
  if(!x){x=document.createElement('button');x.type='button';x.className='cm-x';x.title='Schließen';x.setAttribute('aria-label','Schließen');x.innerHTML=X;d.prepend(x)}
  /* 14.95: scrollt das Fenster selbst, bleibt das ✕ oben rechts sichtbar */if(!d.__cmxs){d.__cmxs=1;const fx=()=>{const xx=d.querySelector(':scope>.cm-x');if(!xx)return;/* 15.94: Abstände für das klebende ✕ aus dem Innenabstand des Fensters */const cs=getComputedStyle(d);d.classList.toggle('cm-xcol',/flex/.test(cs.display)&&/column/.test(cs.flexDirection));d.style.setProperty('--cmx-dpt',cs.paddingTop);d.style.setProperty('--cmx-dpr',cs.paddingRight);d.style.setProperty('--cmx-r',(parseFloat(xx.style.right)||12)+'px')};d.__cmxfx=fx;d.addEventListener('scroll',fx,{passive:true});requestAnimationFrame(fx)}requestAnimationFrame(()=>{/* 15.98: erst Lage des ✕ festlegen, dann Platz schaffen */d.__cmxfx?.();clear(d,x);d.__cmxfx?.()});x.onclick=e=>{e.preventDefault();e.stopPropagation();const t=[...d.querySelectorAll('button.cm-xh')].find(b=>d.contains(b));if(t)t.click();else d.close()};d.classList.add('cm-hasx')}
 /* Was oben rechts unter dem ✕ liegt (z. B. „Am Smartboard zeigen“), rückt nach links */
 function clear(d,x){if(!x.isConnected)return;let r=x.getBoundingClientRect(),D=d.getBoundingClientRect();if(!r.width)return;const seen=new Set();
  for(const [px,py] of [[r.left+4,r.top+r.height/2],[r.left+r.width/2,r.top+4],[r.left+r.width/2,r.bottom-4],[r.left+4,r.bottom-4],[r.left+4,r.top+4]]){for(let el of document.elementsFromPoint(px,py)){if(el===x||x.contains(el)||el===d||!d.contains(el))continue;
    while(el.parentElement&&el.parentElement!==d&&el.parentElement.getBoundingClientRect().width<D.width*0.5)el=el.parentElement;if((el.getBoundingClientRect().width>=D.width*0.5&&!el.matches('input,select,textarea')&&(el.getBoundingClientRect().height>r.height*2||el.querySelector('input,select,textarea')))||seen.has(el))continue;/* 14.79: auch flache breite Leisten (z. B. Assistent-Banner) rücken vor das ✕ */seen.add(el)}}/* 14.76: breite Eingabefelder (z. B. Suche in der Hilfe) rücken ebenfalls vor das ✕ */
  /* 14.79: rückt eine ganze Leiste (z. B. Assistent-Banner), ihre Knöpfe darin nicht zusätzlich verschieben */for(const el of [...seen])if([...seen].some(o=>o!==el&&o.contains(el)))seen.delete(el);
  /* 14.79: ✕ rechtsbündig mit dem Inhalt (innerstes breites Element unter dem ✕), nicht darüber hinaus */{let cr=0;for(const el of document.elementsFromPoint(r.left+r.width/2,r.top+r.height/2)){if(el===x||x.contains(el)||el===d||!d.contains(el))continue;const R=el.getBoundingClientRect();if(R.width>=D.width*0.5){cr=R.right;break}}if(cr>r.left&&cr<r.right-1){x.style.right=Math.round(D.right-cr)+'px';r=x.getBoundingClientRect()}}
  for(const el of seen){const cur=parseFloat(getComputedStyle(el).marginRight)||0,need=el.getBoundingClientRect().right-(r.left-12);if(need>0)el.style.setProperty('margin-right',(cur+need)+'px','important')}
  /* 14.65: ✕ auf eine Linie mit dem Knopf daneben (gleiche Mitte) */const near=[...seen].map(el=>el.matches('button,a')?el:el.querySelector('button,a')||el)[0];if(near){const al=()=>{const R=near.getBoundingClientRect(),xr=x.getBoundingClientRect(),cur=parseFloat(x.style.top||getComputedStyle(x).top)||0,dy=(R.top+R.height/2)-(xr.top+xr.height/2);/* 14.95: nie über den Fensterrand hinaus (sonst kaum sichtbar) */if(Math.abs(dy)>.5)x.style.top=Math.max(8,cur+dy)+'px'};al();requestAnimationFrame(al)}}
 let tm=0;const run=()=>{clearTimeout(tm);tm=setTimeout(()=>document.querySelectorAll('dialog[open]').forEach(fix),30)};
 new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});})();
;

/* ==== index.html (eingebettet) ==== */
/* 12.31: Kurzform im Kopf – erste drei Ziffern: 12.30 → 1.23 */(()=>{const e=document.querySelector(".app-version[data-app-version]");if(!e)return;const d=(e.textContent||"").replace(/\D/g,"");if(d.length<3)return;const k=document.createElement("span");k.className="app-version";k.setAttribute("data-no-decimal","");k.title="Version "+e.textContent.trim();/* 13.43: Kopf ohne letzte Ziffer – 13.42 → 13.4 */k.textContent=((e.textContent.match(/\d+\.\d+/)||[d[0]+"."+d.slice(1,3)])[0]).replace(/^(\d+\.)(\d+)$/,(_,a,b)=>a+(b.length>2?b.slice(0,2):b.slice(0,1)))/* 1.615: neues Schema 1.615 → 1.61, altes 13.42 → 13.4 */;e.hidden=true;e.after(k);/* 14.95: nach einem Update 2 s die volle Nummer zeigen */try{const v=e.textContent.trim(),K="classroom-seen-version",o=localStorage.getItem(K)||localStorage.getItem("classroom-last-version-v1");localStorage.setItem(K,v);if(o&&o!==v){const s=k.textContent;/* 14.97: nur die letzte Ziffer blendet aus */if(v.startsWith(s)&&v.length>s.length){k.textContent=s;const t=document.createElement("span");t.textContent=v.slice(s.length);/* 15.01: normale Textzeile – gleiche Grundlinie wie die übrigen Ziffern */k.append(t)}else k.textContent=v;const go=()=>setTimeout(()=>{const t=k.querySelector("span");if(!t){k.textContent=s;return}/* 15.05: langsam ausblenden */t.style.transition="opacity 1.6s ease-in-out";t.style.opacity="0";setTimeout(()=>{k.textContent=s},1650)},2000);document.readyState==="complete"?go():addEventListener("load",go,{once:true})}}catch(_){}})();
;

/* ==== index.html (eingebettet) ==== */

/* „Alle Daten löschen“: nach dem Neuladen zuerst alles entfernen – bevor ein Skript Speicher oder Datenbanken öffnet. */
try{if(sessionStorage.getItem('classroom-reset-all')==='1'){sessionStorage.clear();localStorage.clear();for(const name of ['classroom-manager-sync','classroom-manager-auto-backup','classroom-manager-backup-crypto'])indexedDB.deleteDatabase(name);/* leer starten statt mit Beispieldaten */localStorage.setItem('notenrechner-klassen-v1','{}');localStorage.setItem('sitzplan_beispielklassen_v1','1');sessionStorage.setItem('classroom-reset-done','1')}}catch{}
const tabs=[...document.querySelectorAll('[data-view]')];/* 11.23: drei Bereiche – Sitzplan · Unterricht · Noten. „Unterricht“ nutzt den Sitzplan-Rahmen (ganz ausgefüllt, siehe sitzplan/einheiten.js). */function selectView(view){const u=view==='unterricht',fv=u||view==='sitzplan'?'sitzplan':'noten',v=u?'unterricht':fv;try{localStorage.setItem('classroom-manager-last-view-v1',v)}catch{}if(fv==='sitzplan'&&typeof classroomRequestRosters==='function')classroomRequestRosters();for(const tab of tabs){const active=tab.dataset.view===v;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1}for(const id of ['noten','sitzplan']){const frame=document.getElementById('view-'+id),active=id===fv;frame.hidden=!active;if(active&&frame.dataset.src){frame.src=frame.dataset.src;delete frame.dataset.src;}}const sf=document.getElementById('view-sitzplan');sf.dataset.mode=u?'unterricht':'';try{sf.contentWindow?.classroomEinheiten?.mode(u)}catch{}document.documentElement.classList.toggle('view-unterricht',u)}for(const tab of tabs){tab.addEventListener('click',()=>selectView(tab.dataset.view));tab.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(tabs.indexOf(tab)+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectView(tabs[index].dataset.view);tabs[index].focus();}});}
/* Start: zuletzt benutzter Manager, wenn die App vor weniger als 2 Stunden noch offen war – sonst Unterrichts-Manager. */
const resumeKey='classroom-manager-last-active-v1',resumeWindow=2*60*60*1000;
function markActive(){try{localStorage.setItem(resumeKey,String(Date.now()))}catch{}}
document.addEventListener('DOMContentLoaded',()=>{let view='sitzplan';try{const last=localStorage.getItem('classroom-manager-last-view-v1'),active=Number(localStorage.getItem(resumeKey)||0);if(last&&active&&Date.now()-active<resumeWindow)view=last}catch{}selectView(view);markActive()});
setInterval(()=>{if(document.visibilityState==='visible')markActive()},60000);
document.addEventListener('visibilitychange',markActive);addEventListener('pagehide',markActive);;
;

/* ==== model.js ==== */
(function(root){
/* 9.92: gemerkt – wird beim Abgleich der Klassenlisten sehr oft mit denselben Namen aufgerufen */const normalizeCache=new Map();const normalize=value=>{const k=String(value||'');let r=normalizeCache.get(k);if(r===undefined){r=k.normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();if(normalizeCache.size>50000)normalizeCache.clear();normalizeCache.set(k,r)}return r};
const uuid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
function newModel(){return {version:1,classes:[],sourceClasses:{},studentAliases:{}}}
const classNameKey=value=>normalize(value).replace(/^klasse\s+/, '');
// Older imports could create two canonical records for the same unique roster name.
function repairRosterDuplicates(model){
 for(const group of model.classes){
  const names=new Map(),redirects=new Map();
  for(const person of group.students){if(person.deleted)continue;const key=normalize(person.name);if(!key)continue;const kept=names.get(key);if(!kept){names.set(key,person);continue}redirects.set(person.id,kept.id);if(!kept.gender&&person.gender)kept.gender=person.gender;}
  if(!redirects.size)continue;
  for(const alias of Object.values(model.studentAliases||{}))if(redirects.has(alias.id))alias.id=redirects.get(alias.id);
  for(const [oldId,id] of redirects)for(const source of Object.keys(model.sourceClasses||{}))if(model.sourceClasses[source]===group.id)model.studentAliases[source+'::'+oldId]={id,name:names.get(normalize(group.students.find(p=>p.id===oldId).name)).name};
  for(const day of Object.values(group.attendance||{}))for(const [oldId,id] of redirects){if(Object.hasOwn(day,oldId)){day[id]=Boolean(day[id]||day[oldId]);delete day[oldId]}}
  group.students=group.students.filter(person=>!redirects.has(person.id));
 }
 return model;
}
function ingest(model,sources){
 repairRosterDuplicates(model);
 for(const source of sources){
  let group=model.classes.find(item=>item.id===model.sourceClasses[source.id]);
  if(group&&classNameKey(group.name)!==classNameKey(source.label)){group=null;delete model.sourceClasses[source.id]}
  if(!group){group=model.classes.find(item=>classNameKey(item.name)===classNameKey(source.label));if(!group){group={id:'class-'+uuid(),name:source.label,students:[],attendance:{}};model.classes.push(group)}model.sourceClasses[source.id]=group.id}
  if(!group.students.some(student=>!student.deleted)){
   const shared=model.classes.find(item=>item.id!==group.id&&classNameKey(item.name)===classNameKey(source.label)&&item.students.some(student=>!student.deleted));
   if(shared){model.sourceClasses[source.id]=shared.id;group=shared}
  }
  model.sourceClassLabels??={};if(model.sourceClassLabels[source.id]&&model.sourceClassLabels[source.id]!==source.label&&classNameKey(group.name)===classNameKey(source.label))group.name=source.label;model.sourceClassLabels[source.id]=source.label;
  group.attendance??={};let added=false;
  const byName=new Map(group.students.filter(s=>!s.deleted).map(s=>[normalize(s.name),s]));
  for(const input of source.students||[]){
   if(!normalize(input.name))continue;if(group.students.some(s=>s.deleted&&normalize(s.name)===normalize(input.name)))continue;
   const aliasKey=source.id+'::'+input.id,alias=model.studentAliases[aliasKey];
   let student=group.students.find(s=>s.id===input.classroomId)||group.students.find(s=>s.id===input.id)||group.students.find(s=>s.id===alias?.id);
   if(student?.deleted)continue;
   student??=byName.get(normalize(input.name));
   if(!student){student={id:'student-'+uuid(),name:input.name.trim()};group.students.push(student);added=true}
   if(!student.gender&&['m','w','d'].includes(input.gender))student.gender=input.gender;
   // Existing shared names change only through the explicit rename action; stale snapshots cannot rename them back.
   byName.set(normalize(student.name),student);model.studentAliases[aliasKey]={id:student.id,name:input.name};
  }
  // Neu hinzugekommene Personen (z. B. „+ Schüler:in“) alphabetisch einsortieren.
  if(added)sortStudents(group);
 }
 return model;
}
function sortStudents(group){group.students.sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'de-DE',{numeric:true,sensitivity:'base'}))}
function seatNameLabels(names){
 const people=new Map();
 for(const value of names){const full=String(value||'').trim();if(!full||['X','PULT'].includes(full))continue;const key=normalize(full);if(people.has(key))continue;
  const comma=full.indexOf(',');let first,last;
  if(comma>=0){last=full.slice(0,comma).trim();first=full.slice(comma+1).trim()||last;}else{const parts=full.split(/\s+/);first=parts.shift();last=parts.join(' ')}
  people.set(key,{first,last});
 }
 const counts=new Map();for(const person of people.values()){const key=normalize(person.first);counts.set(key,(counts.get(key)||0)+1)}
 return new Map([...people].map(([key,person])=>[key,person.first+(counts.get(normalize(person.first))>1&&person.last?' '+Array.from(person.last)[0].toUpperCase()+'.':'')]));
}
function solveSeating({seats,students,tabuPairs=[],fixedPairs=[],alternate=false,maxNodes=70000,maxMillis=1500,random=Math.random,maxGenderConflicts=0,relaxGender=false,alternatePairs=false,pairSlots=false}){
 if(alternate&&relaxGender){
  let result=solveSeating({seats,students,tabuPairs,fixedPairs,alternate,maxNodes,maxMillis,random,alternatePairs,pairSlots});if(result.ok)return result;
  for(let budget=1;budget<=seats.length;budget++){const next=solveSeating({seats,students,tabuPairs,fixedPairs,alternate,maxNodes,maxMillis,random,maxGenderConflicts:budget,alternatePairs,pairSlots});if(next.ok)return {...next,genderRelaxed:true};if(!next.searchLimited&&!next.genderLimited)return next;result=next}
  return result;
 }
 const norm=normalize,people=students.filter(s=>norm(s.name)),byName=new Map();
 for(const s of people){if(byName.has(norm(s.name)))return {ok:false,message:'Ein Name ist mehrfach vorhanden. Bitte unterscheide gleichnamige Personen.'};byName.set(norm(s.name),s)}
 if(people.length>seats.length)return {ok:false,message:`Zu wenige Sitzplätze: ${people.length} Personen, ${seats.length} Plätze.`};
 const seatKey=s=>`${s.r},${s.c}`,seatMap=new Map(seats.map(s=>[seatKey(s),s])),placed=new Map(),occupied=new Map(),banned=new Set();
 for(const p of tabuPairs){const a=norm(p.s1),b=norm(p.s2);if(a&&b){banned.add(a+'|'+b);banned.add(b+'|'+a)}}
 const partner=new Map();
 for(const p of fixedPairs){const a=norm(p.s1),b=norm(p.s2);if(!byName.has(a)||!byName.has(b))continue;if(a===b||partner.has(a)||partner.has(b))return {ok:false,message:'Feste Paare enthalten doppelte oder widersprüchliche Zuordnungen.'};partner.set(a,b);partner.set(b,a)}
 // A U-shaped perimeter is one continuous seating run; interior desks follow it.
 let seatingRuns=null;
 if(pairSlots&&seats.length){
  const top=Math.min(...seats.map(s=>s.r)),left=Math.min(...seats.map(s=>s.c)),right=Math.max(...seats.map(s=>s.c));
  const topSeats=seats.filter(s=>s.r===top).sort((a,b)=>a.c-b.c);
  const arm=c=>{const run=[];for(let r=top+1;seatMap.has(`${r},${c}`);r++)run.push(seatMap.get(`${r},${c}`));return run};
  const l=arm(left),r=arm(right);
  if(right-left>=3&&topSeats.length===right-left+1&&l.length>=2&&r.length>=2){
   let outer=[...l].reverse().concat(topSeats,r);
   const fromRight=seats.find(s=>s.c===left||s.c===right)?.c===right;
   if(fromRight)outer.reverse();
   const perimeter=new Set(outer.map(seatKey)),inside=seats.filter(s=>!perimeter.has(seatKey(s))),runs=[];
   for(const seat of inside){const last=runs[runs.length-1];if(last&&last[last.length-1].r===seat.r&&Math.abs(last[last.length-1].c-seat.c)===1)last.push(seat);else runs.push([seat])}
   seatingRuns=[outer,...runs];seats=seatingRuns.flat();
  }
 }
 const pathNeighbors=seatingRuns?new Set(seatingRuns.flatMap(run=>run.slice(1).flatMap((s,i)=>[seatKey(run[i])+'|'+seatKey(s),seatKey(s)+'|'+seatKey(run[i])]))):null;
 const adjacent=(a,b)=>pathNeighbors?pathNeighbors.has(seatKey(a)+'|'+seatKey(b)):a.r===b.r&&Math.abs(a.c-b.c)===1;
 const gender=s=>['m','w'].includes(String(s.geschlecht||'').toLowerCase())?String(s.geschlecht).toLowerCase():null;
 const compatible=(a,b)=>!banned.has(norm(a.name)+'|'+norm(b.name))&&(!alternate||maxGenderConflicts>0||(alternatePairs&&partner.get(norm(a.name))===norm(b.name))||!gender(a)||!gender(b)||gender(a)!==gender(b));
 const slotMate=new Map(),reservedPairSeats=new Set();
 if(pairSlots){
  const anchored=new Set(people.filter(p=>p.anchor).map(p=>seatKey(p.anchor))),slots=[];let pending=null;
  for(const seat of seats){if(anchored.has(seatKey(seat))){pending=null;continue}if(pending&&adjacent(pending,seat)){slots.push([pending,seat]);pending=null}else pending=seat}
  const needed=partner.size/2;
  if(slots.length<needed)return {ok:false,message:'Mit den Ankerplätzen sind nicht genügend vollständige Paarplätze vorhanden.'};
  for(const [a,b] of slots.slice(0,needed)){slotMate.set(seatKey(a),seatKey(b));slotMate.set(seatKey(b),seatKey(a));reservedPairSeats.add(seatKey(a));reservedPairSeats.add(seatKey(b))}
 }
 let genderConflicts=0;
 const extraConflicts=(person,seat)=>alternate&&gender(person)?[...placed].filter(([name,position])=>adjacent(seat,position)&&!(alternatePairs&&partner.get(norm(person.name))===name)&&gender(byName.get(name))===gender(person)).length:0;
 function valid(person,seat){
  if(pairSlots&&!person.anchor){const paired=partner.has(norm(person.name));if(paired!==reservedPairSeats.has(seatKey(seat)))return false;const mate=partner.get(norm(person.name));if(mate&&placed.has(mate)&&slotMate.get(seatKey(seat))!==seatKey(placed.get(mate)))return false}
  if(occupied.has(seatKey(seat))||genderConflicts+extraConflicts(person,seat)>maxGenderConflicts)return false;
  for(const [name,position] of placed){
   const sameGroup=Number.isInteger(seat.group)&&seat.group===position.group;
   if(sameGroup&&banned.has(norm(person.name)+'|'+name))return false;
   if(adjacent(seat,position)&&!compatible(person,byName.get(name)))return false;
  }
  const mate=partner.get(norm(person.name));if(mate&&placed.has(mate)&&!adjacent(seat,placed.get(mate)))return false;
  return true;
 }
 for(const person of people.filter(s=>s.anchor)){
  const key=norm(person.name),seat=seatMap.get(seatKey(person.anchor));
  if(!seat||!valid(person,seat))return {ok:false,genderLimited:!!seat&&alternate&&genderConflicts+extraConflicts(person,seat)>maxGenderConflicts,message:'Feste Plätze widersprechen der Tischanordnung, einem Tabu-Paar oder dem Geschlechterwechsel.'};
  genderConflicts+=extraConflicts(person,seat);placed.set(key,seat);occupied.set(seatKey(seat),key);
 }
 for(const [a,b] of partner){if(!compatible(byName.get(a),byName.get(b)))return {ok:false,message:'Ein festes Paar widerspricht einem Tabu-Paar oder dem Geschlechterwechsel.'};if(placed.has(a)&&placed.has(b)&&!adjacent(placed.get(a),placed.get(b)))return {ok:false,message:'Ein festes Paar hat getrennte feste Plätze.'}}
 // For a full room without pair/taboo constraints, optimize the gender sequence directly.
 if(alternate&&!partner.size&&!banned.size&&people.length===seats.length&&people.every(p=>gender(p))){
  const ordered=[...seats],counts={m:0,w:0};people.forEach(p=>counts[gender(p)]++);
  const memo=new Map();
  function sequence(i,m,w,last){if(i===ordered.length)return {cost:0,path:[]};const key=[i,m,w,last].join(',');if(memo.has(key))return memo.get(key);let best=null;const fixed=occupied.get(seatKey(ordered[i])),required=fixed?gender(byName.get(fixed)):null;
   for(const g of ['m','w']){if(required&&g!==required||g==='m'&&!m||g==='w'&&!w)continue;const extra=i&&adjacent(ordered[i-1],ordered[i])&&last===g?1:0,next=sequence(i+1,m-(g==='m'),w-(g==='w'),g);if(next&&(!best||extra+next.cost<best.cost))best={cost:extra+next.cost,path:[g,...next.path]}}
   memo.set(key,best);return best;
  }
  const best=sequence(0,counts.m,counts.w,'');
  if(best&&best.cost<=maxGenderConflicts){const pools={m:[],w:[]};people.filter(p=>!p.anchor).forEach(p=>pools[gender(p)].push(p));for(const g of ['m','w'])for(let i=pools[g].length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pools[g][i],pools[g][j]]=[pools[g][j],pools[g][i]]}return {ok:true,genderConflicts:best.cost,placements:ordered.map((seat,i)=>({name:occupied.has(seatKey(seat))?byName.get(occupied.get(seatKey(seat))).name:pools[best.path[i]].pop().name,...seat})),nodes:memo.size}}
 }
 // Identical unrestricted pupils must not generate factorially many equivalent searches.
 const restricted=new Set([...partner.keys(),...tabuPairs.flatMap(p=>[norm(p.s1),norm(p.s2)])]);
 const failedStates=new Set();
 function genderCapacity(g){
  const available=seats.filter(seat=>!occupied.has(seatKey(seat))&&![...placed].some(([name,pos])=>gender(byName.get(name))===g&&adjacent(seat,pos))).sort((a,b)=>a.r-b.r||a.c-b.c);
  let capacity=0,last=null;for(const seat of available){if(!last||!adjacent(last,seat)){capacity++;last=seat}}return capacity;
 }
 function genderProblem(){if(!alternate||alternatePairs)return null;for(const g of ['m','w']){const remaining=people.filter(p=>!placed.has(norm(p.name))&&gender(p)===g).length,capacity=genderCapacity(g);if(remaining>capacity+maxGenderConflicts-genderConflicts)return {gender:g,remaining,capacity}}return null}
 const impossible=genderProblem();
 if(impossible)return {ok:false,genderLimited:true,message:`Die Klassenliste wurde geladen (${people.length} Personen). Der strenge Geschlechterwechsel ist mit dieser Tischanordnung und den Ankerplätzen nicht möglich: Für ${impossible.remaining} weitere ${impossible.gender==='m'?'männliche':'weibliche'} Personen sind höchstens ${impossible.capacity} passende Plätze verfügbar. Wähle „Geschlecht nach Zufall“ oder ändere die Anordnung.`};
 const order=people.filter(s=>!placed.has(norm(s.name)));for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 if(alternate&&!partner.size){const counts=new Map();for(const p of order)counts.set(gender(p),(counts.get(gender(p))||0)+1);order.sort((a,b)=>(counts.get(gender(a))||0)-(counts.get(gender(b))||0))}
 let nodes=0,limited=false;const deadline=Date.now()+maxMillis;
 function search(){
  if(placed.size===people.length)return true;
  if(++nodes>maxNodes||Date.now()>deadline){limited=true;return false}
  if(genderProblem())return false;
  const state=seats.map(seat=>{const name=occupied.get(seatKey(seat));return name?(restricted.has(name)?name:'gender:'+String(alternate?gender(byName.get(name)):'any')):''}).join('|');
  if(failedStates.has(state))return false;
  // Place complete pairs in directional seat order, rather than permuting individual partners.
  if(pairSlots){
   const seat=seats.find(s=>reservedPairSeats.has(seatKey(s))&&!occupied.has(seatKey(s)));
   if(seat){const other=seatMap.get(slotMate.get(seatKey(seat))),seen=new Set();
    for(const p of order){const name=norm(p.name),mate=partner.get(name);if(placed.has(name)||!mate||placed.has(mate))continue;const q=byName.get(mate);
     const tabooNames=new Set(tabuPairs.flatMap(t=>[norm(t.s1),norm(t.s2)]));const type=tabooNames.has(name)||tabooNames.has(mate)?name:gender(p)+'/'+gender(q);if(seen.has(type))continue;seen.add(type);
     if(!valid(p,seat))continue;const a=extraConflicts(p,seat);genderConflicts+=a;placed.set(name,seat);occupied.set(seatKey(seat),name);
     if(valid(q,other)){const b=extraConflicts(q,other);genderConflicts+=b;placed.set(mate,other);occupied.set(seatKey(other),mate);if(search())return true;placed.delete(mate);occupied.delete(seatKey(other));genderConflicts-=b}
     placed.delete(name);occupied.delete(seatKey(seat));genderConflicts-=a;if(limited)return false;
    }
    if(!limited)failedStates.add(state);return false;
   }
  }
  let selected=null,candidates=null;const seenTypes=new Set();
  for(const p of order){const name=norm(p.name);if(placed.has(name))continue;const type=restricted.has(name)?name:'gender:'+String(alternate?gender(p):'any');if(seenTypes.has(type))continue;seenTypes.add(type);
   const options=seats.filter(seat=>{
    if(!valid(p,seat))return false;
    const mate=partner.get(name);if(mate&&!placed.has(mate)){const m=byName.get(mate);return seats.some(other=>adjacent(seat,other)&&(!pairSlots||slotMate.get(seatKey(seat))===seatKey(other))&&seatKey(other)!==seatKey(seat)&&valid(m,other)&&compatible(p,m))}
    return true;
   });
   if(!options.length)return false;
   if(!candidates||options.length<candidates.length){selected=p;candidates=options;if(options.length===1)break}
  }
  const name=norm(selected.name);
  candidates.sort((a,b)=>extraConflicts(selected,a)-extraConflicts(selected,b));
  for(const seat of candidates){const extra=extraConflicts(selected,seat);genderConflicts+=extra;placed.set(name,seat);occupied.set(seatKey(seat),name);if(search())return true;placed.delete(name);occupied.delete(seatKey(seat));genderConflicts-=extra;if(limited)return false}
  if(!limited)failedStates.add(state);
  return false;
 }
 if(!search())return {ok:false,searchLimited:limited,genderLimited:alternate,message:limited?'Innerhalb der Suchgrenze wurde kein passender Plan gefunden. Erneut versuchen oder Regeln lockern.':'Diese Vorgaben lassen sich mit der aktuellen Tischanordnung nicht erfüllen.'};
 const exceptionNames=new Set();
 if(alternatePairs)for(let i=0;i<people.length;i++)for(let j=i+1;j<people.length;j++){
  const a=people[i],b=people[j],ak=norm(a.name),bk=norm(b.name);
  if(!adjacent(placed.get(ak),placed.get(bk))||!gender(a)||!gender(b))continue;
  const mixedRemainder=!partner.has(ak)&&!partner.has(bk)&&gender(a)!==gender(b);
  const brokenAlternation=alternate&&partner.get(ak)!==bk&&gender(a)===gender(b);
  if(mixedRemainder||brokenAlternation){exceptionNames.add(a.name);exceptionNames.add(b.name)}
 }
 return {ok:true,genderConflicts,exceptionNames:[...exceptionNames],placements:people.map(p=>({name:p.name,...placed.get(norm(p.name))})),nodes};
}
const api={normalize,newModel,repairRosterDuplicates,ingest,solveSeating,seatNameLabels,sortStudents};if(typeof module!=='undefined')module.exports=api;else root.ClassroomCore=api;
})(globalThis);
;

/* ==== gender-names.js ==== */
/* Vorschläge für das Geschlecht aus dem Vornamen (nur als Vorschlag im Dialog „Geschlecht bearbeiten“, nie automatisch gespeichert).
   Lokale Liste häufiger Vornamen in Deutschland (rund 1006 Namen); uneindeutige Namen (z. B. Kim, Luca, Toni) erhalten keinen Vorschlag.
   classroomGenderGuess(name) → 'm' | 'w' | '?' (uneindeutig) | null (unbekannt). Name als „Nachname, Vorname“ oder „Vorname Nachname“. */
(()=>{
 const W=new Set("aaliyah abby ada adela adele adelina adriana agata agathe agnes aileen aimee aisha aiyana alana alba aleksandra alena alessia alexa alexandra alexia alia alice alicia alina aline alisa alissa aliya aliyah allegra alma almila alva alyssa amalia amanda amelia amelie amelie-sophie amelina amina amira amy ana anastasia anastasiya andrea anela angela angelika angelina anika anissa anita anja anjali ann anna anna-lena annabell annabella annabelle annalena anne annelie annemarie annette anni annika annkathrin antje antonella antonia anya april arabella aria ariana arina arya asena asli asya aurelia ava ayla aylin ayse aysel aysun azra barbara beatrice beatrix belinda bella bente berit berivan bettina betty bianca birgit birte blanka brigitte britta bruna büsra camila camilla canan cara carina carla carlotta carmen carolin caroline cassandra catharina catherine cecilia celina celine chantal charleen charlotte chiara chloe christa christiane christin christina cindy clara clarissa claudia cora corinna cornelia dalia dana daniela daria darja dayana defne delia denise derya diana dilan dilara dilay dora doreen dorothea dorothee dunja ebru ece eda edda edith ela elaine elena elfriede eliana eliane elif elin elina elisa elisabeth elise eliza ella elle ellen ellie elly elodie eloise elsa else elvira ema emelie emely emilia emilie emily emina emine emma emmely emmi emmy enya erika esma esmeralda esra estelle ester esther eva evelin evelyn ewa fabienne fatima fatma felicia felicitas feline fenja filippa fine finja fiona franca franziska frauke frida frieda friederike gabriela gabriele gina giulia gloria greta gretchen grete gudrun gül gülsüm hafsa hailey hana hanna hannah hannelore hatice havin hayat hedda heidi helen helena helene helin henriette henrike hermine hilal hira ida ilayda ilka ilona imke ina ines inga ingrid inka irem irene irina iris irmgard isabel isabell isabella isabelle isra ivana jacqueline jamila jana janina janne jasmin jasmina jella jennifer jenny jessica jette jillian joana johanna jolie jolien jolina jorinde josefine josephine judith jula jule julia juliana julie juliette jutta kamila karin karina karla karolina kassandra katarina katharina kathrin katja katrin keira kerstin kiara kim-lea kira klara klaudia klementine kristin lana lanah lara larissa laura laureen lavinia layla lea leah leefke leentje leila lena lene leni leni-marie leona leonie leticia leyla lia liana liane lieke lilia lilian liliana lilli lillian lilly lily lina linda line linn linnea lisa lisann liv liz lotta lotte lou louisa louise luana lucia lucie lucy luisa luise lydia madita madleen madlen magdalena maike maila mailin maja malak malea malia malin malina manja manuela mara mareike maren maresa margarete margot maria mariam marie marie-sophie marieke mariella marike marina marion marit marla marleen marlen marlena marlene marta martha martina mary maryam mathilda mathilde matilda maya medina meike melanie melek melina melis melisa melissa merle merve mia michaela mila milena mina mira miray miriam mona monika muriel nadia nadine nadja naomi natalia natalie nathalie nayla nehir nela nele nelly nesrin nicole nike nina nisa noemi nora norah odette olga olivia ottilie paula paulina pauline petra philippa phoebe pia rabia rahel ramona rebecca rebekka regina renate ricarda rieke rita romy ronja rosa rosalie rosemarie ruth sabine sabrina safiya sahra salma salome samira sandra sara sarah saskia selin selina selma serap serena sevgi sibel sienna silke simone sina smilla sofia sofie sonja sophia sophie stefanie stella stephanie susanne svenja svetlana sylvia tabea talia tamara tamila tania tanja tatjana teresa thea theresa therese tilda tina tomke tomma tuana ulrike ursula valentina valeria valerie vanessa vera verena veronika victoria viktoria vivian viviane wenke wiebke wilma xenia yara yasemin yasmin yeliz ylvi ylvie yvonne zehra zeynep zoe zoey zofia zoé".split(' ')),M=new Set("aaron abdul abdullah adam adem adrian ahmad ahmed ahmet aiden alan albert alessandro alessio alexander alfred ali alim amin amir anas andre andreas andrej andrzej angelo anton antonio aras arda ari arian arik armin arne arthur artur arvid aurel axel ayaz aziz bastian ben benedikt benjamin benno bent berat bernd bernhard bjarne björn boris bruno burak calvin can carl carlo carlos carsten cedric christian christoph christopher claas clemens colin conrad constantin cornelius curt damian daniel danny dario darius david davide dean dennis devin diego dieter dimitri dirk dominic dominik dustin eddie edgar eduard edward efe egon eliah elias elijah emil emilio emir emre enes enno enrico eric erik ernst erwin eymen fabian fabio falk faruk felix ferdinand fiete filip finley finn finnlay florian flynn francesco frank franz frederick frederik friedrich fritz fynn gabriel georg george gerhard gerrit giovanni gregor gustav günter hamza hannes hans harald harry hasan hauke heiko heinrich heinz helmut hendrik henning henri henrik henry herbert hermann hinnerk hugo hüseyin ian ibrahim igor ilias ilja ivan jacob jakob jamal james jan janek janik jannes jannik jannis jarne jaron jason jasper jayden jelte jens jeremias jeremy jesper joachim joel johan johann johannes john jon jona jonah jonas jonathan jonte joop joost joris jose josef joseph joshua julian julius jun justin justus jürgen kaan karim karl karsten kasimir keanu keno kerem kevin kian kilian klaas klaus konrad konstantin kristian krzysztof kurt lars lasse laurenz laurin leander lenn lennard lennart lennert lennox lenny leo leon leonard leonardo leonhard leopold levi levin liam linus lio lion lorenz lorenzo louis luan lucas ludwig luis luka lukas luke lutz magnus maik malo malte manfred manuel marc marcel marco marcus mario marius mark markus martin marvin mathis mats matteo matthias mattis max maxim maximilian mehmet mehrdad merlin michael michel miguel mikail mike milan milo mirko mohamed mohammad mohammed moritz muhammed murat mustafa nathan neo nick niclas nico nicolas niels niklas nikolai nikolas nils noah noel norbert ocke ole oliver omar onno oscar oskar otto pascal patrick paul paulo peer pepe per peter philip philipp pierre piet quentin rafael ralf ramon ramy raphael rasmus reinhard rene richard rico robert roland roman ron ronny rudolf ryan rüdiger sachar sami samir samuel sandro sebastian sem semih sergej serkan severin simon stefan steffen stephan sven tade tamme tammo teo theo thies thilo thomas thorben thore thorge thorsten till tilo tim timo tjark tjorben tobias tom tommy torben torsten tristan ufuk ugur ulrich umut uwe valentin viktor vincent vinzent volker walter werner wiktor wilhelm willi william wolfgang wout xaver yannick yannik yasin yigit yunus yusuf zacharias zeki".split(' ')),A=new Set("alex bo charlie chris deniz eden eike emery gabi jamie jean jessie jo jules kai kaya kim luca maxi mika mischa nikita nikola noa nour robin sam sascha sky taylor toni vanja yuri".split(' '));
 const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function look(n){for(const c of [n,plain(n)]){if(A.has(c))return '?';if(W.has(c))return 'w';if(M.has(c))return 'm'}return null}
 window.classroomFirstName=name=>{let s=String(name||'').trim();if(s.includes(','))s=s.split(',').slice(1).join(',').trim();return (s.split(/\s+/)[0]||'').toLowerCase()};
 // Selbst gelernte Vornamen (lokal, im Backup und im Geräte-Abgleich): {vorname:{g:'m'|'w'|'?'}} – haben Vorrang vor der Liste.
 const KEY='notenrechner-vornamen-gelernt-v1';
 const learned=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');return o&&typeof o==='object'?o:{}}catch{return {}}};
 const storeLearned=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch{}};
 function lookAll(n){const L=learned();for(const c of [n,plain(n)])if(L[c]?.g)return L[c].g;return look(n)}
 window.classroomGenderGuess=name=>{const f=window.classroomFirstName(name);if(!f)return null;const whole=lookAll(f);if(whole)return whole;const part=f.split('-')[0];return part&&part!==f?lookAll(part):null};
 window.classroomGenderBase=name=>{const f=window.classroomFirstName(name);if(!f)return null;return look(f)||(f.includes('-')?look(f.split('-')[0]):null)};
 window.classroomLearnedCount=()=>Object.keys(learned()).length;
 // Nach dem Speichern: unbekannte Namen lernen; korrigierte Vorschläge und Widersprüche als „nicht eindeutig“ merken.
 window.classroomLearnGenders=items=>{const L=learned();let changed=false;
  for(const {name,gender,guess,suggest} of items){if(gender!=='m'&&gender!=='w')continue;const f=window.classroomFirstName(name);if(!f||f.length<2)continue;
   const cur=L[f]?.g;
   if(guess===null||(cur&&!suggest)){const g=cur&&cur!==gender?'?':gender;if(cur!==g){L[f]={g};changed=true}}
   else if(suggest&&gender!==suggest){if(cur!=='?'){L[f]={g:'?'};changed=true}}
  }
  if(changed)storeLearned(L);return changed};
 // Geschlechter aus einer verlässlichen Liste (Klassenlisten-PDF der Schule) übernehmen: unbekannte oder von der Namensliste
 // abweichende Vornamen lernen; kommt ein Vorname mit beiden Geschlechtern vor oder widerspricht er Gelerntem → „nicht eindeutig“.
 // Mehrdeutige Namen der Liste (z. B. Kim) bleiben ohne Vorschlag.
 window.classroomLearnGendersFromList=items=>{const L=learned(),seen=new Map();let n=0;
  for(const {name,gender} of items||[]){if(gender!=='m'&&gender!=='w')continue;const f=window.classroomFirstName(name);if(!f||f.length<2)continue;if(!seen.has(f))seen.set(f,new Set());seen.get(f).add(gender)}
  for(const [f,set] of seen){const g=set.size>1?'?':[...set][0],cur=L[f]?.g;if(cur==='?')continue;
   if(cur){if(cur!==g){L[f]={g:'?'};n++}continue}
   const base=look(f)||(f.includes('-')?look(f.split('-')[0]):null);if(base==='?'||base===g)continue;L[f]={g};n++}
  if(n)storeLearned(L);return n};
 // Vorschläge für eine Namensliste (z. B. Kursliste ohne Geschlecht) an den Noten-Manager liefern; mehrdeutig/unbekannt → leer.
 window.addEventListener('message',event=>{const msg=event.data;if(msg?.type!=='classroom:gender-guess'||!Array.isArray(msg.names))return;if(![...document.querySelectorAll('iframe')].some(f=>f.contentWindow===event.source))return;event.source.postMessage({type:'classroom:gender-guess-result',id:msg.id,guesses:msg.names.map(n=>{const g=window.classroomGenderGuess(n);return g==='m'||g==='w'?g:''})},'*')});
 window.addEventListener('message',event=>{const msg=event.data;if(msg?.type!=='classroom:learn-genders-list'||!Array.isArray(msg.items))return;if(![...document.querySelectorAll('iframe')].some(f=>f.contentWindow===event.source))return;window.classroomLearnGendersFromList(msg.items)});
 // Liste der gelernten Namen ansehen und bearbeiten
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const cap=s=>s.replace(/(^|[-\s])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
 window.classroomOpenLearnedNames=()=>new Promise(resolve=>{
  const draft=Object.entries(learned()).map(([name,v])=>({name,g:v.g})).sort((a,b)=>a.name.localeCompare(b.name,'de'));
  const d=document.createElement('dialog');d.className='ui-dialog learned-names';
  d.innerHTML='<h2>Gelernte Vornamen</h2><p class="ui-dialog-text">Diese Vornamen hat die App aus deinen Angaben gelernt. Sie haben Vorrang vor der eingebauten Liste. „Nicht eindeutig“ bedeutet: kein Vorschlag.</p><div class="ln-rows"></div><div class="ln-add"><input type="text" placeholder="Vorname" aria-label="Vorname hinzufügen" autocomplete="off"><select aria-label="Geschlecht"><option value="w">w</option><option value="m">m</option><option value="?">nicht eindeutig</option></select><button type="button" data-add>Hinzufügen</button></div><div class="ui-dialog-actions"><button type="button" data-c>Abbrechen</button><button type="button" class="ui-primary" data-s>Speichern</button></div>';
  document.body.append(d);const rows=d.querySelector('.ln-rows');
  const render=()=>{rows.innerHTML=draft.length?draft.map((r,i)=>`<div class="ln-row"><span>${esc(cap(r.name))}</span><select data-i="${i}" aria-label="Geschlecht für ${esc(cap(r.name))}"><option value="w"${r.g==='w'?' selected':''}>w</option><option value="m"${r.g==='m'?' selected':''}>m</option><option value="?"${r.g==='?'?' selected':''}>nicht eindeutig</option></select><button type="button" class="ln-del" data-del="${i}" aria-label="${esc(cap(r.name))} entfernen" title="Entfernen">−</button></div>`).join(''):'<p class="ln-empty">Noch keine gelernten Vornamen.</p>'};
  render();d.showModal();
  rows.addEventListener('change',e=>{const s=e.target.closest('[data-i]');if(s)draft[Number(s.dataset.i)].g=s.value});
  rows.addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b){draft.splice(Number(b.dataset.del),1);render()}});
  const add=()=>{const inp=d.querySelector('.ln-add input'),name=inp.value.trim().split(/\s+/)[0]?.toLowerCase();if(!name)return;const g=d.querySelector('.ln-add select').value;const ex=draft.find(r=>r.name===name);if(ex)ex.g=g;else draft.push({name,g});draft.sort((a,b)=>a.name.localeCompare(b.name,'de'));inp.value='';render();inp.focus()};
  d.querySelector('[data-add]').onclick=add;d.querySelector('.ln-add input').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();add()}});
  const done=v=>{d.close();d.remove();resolve(v)};
  d.querySelector('[data-c]').onclick=()=>done(false);d.addEventListener('cancel',e=>{e.preventDefault();done(false)});
  d.querySelector('[data-s]').onclick=()=>{const o={};for(const r of draft)o[r.name]={g:r.g};storeLearned(o);done(true)};
 });
 const style=document.createElement('style');style.textContent='.learned-names{width:min(480px,calc(100vw - 24px))}.ln-rows{max-height:46vh;overflow:auto;margin-top:12px;border:1px solid #e6ebf3;border-radius:10px}.ln-row{display:flex;align-items:center;gap:8px;padding:6px 10px;border-top:1px solid #eef2f8}.ln-row:first-child{border-top:0}.ln-row span{flex:1}.ui-dialog .ln-row select,.ui-dialog .ln-add select{min-height:32px;padding:3px 6px;border:1px solid #cbd6e5;border-radius:8px;background:#fff;font:inherit;font-size:.9rem}.ln-del{width:30px;height:30px;border:1px solid #e3c4c0;border-radius:8px;background:#fff;color:#b42318;font:inherit;cursor:pointer}.ln-empty{margin:10px;color:#66758a}.ln-add{display:flex;gap:8px;align-items:center;margin-top:10px}.ui-dialog .ln-add input{flex:1;margin:0;min-height:34px}.ln-add button{min-height:34px;padding:4px 12px;border:1px solid #cbd6e5;border-radius:8px;background:#fff;color:var(--primary,#2f5f9b);font:inherit;font-weight:600;cursor:pointer}';
 (document.head||document.documentElement).append(style);
})();
;

/* ==== classroom-link.js ==== */
const classroomNotes=document.getElementById('view-noten'),classroomSeats=document.getElementById('view-sitzplan');
const classroomModelKey='classroom-manager-common-v2';
let classroomModel;try{classroomModel=JSON.parse(localStorage.getItem(classroomModelKey))}catch{}
if(!classroomModel||classroomModel.version!==1)classroomModel=ClassroomCore.newModel();
ClassroomCore.repairRosterDuplicates(classroomModel);
let classroomLastSnapshot=null,classroomNotesReady=false,classroomSeatReady=false,classroomRestoring=false;
const classroomRPC=new Map();
function classroomPersist(){localStorage.setItem(classroomModelKey,JSON.stringify(classroomModel))}
function classroomSend(frame,message){frame.contentWindow?.postMessage(message,'*')}
function classroomRequestRosters(){if(classroomNotesReady&&!classroomRestoring)classroomSend(classroomNotes,{type:'classroom:request-rosters'})}
function classroomPruneClasses(sources){
 const liveSources=new Set(sources.map(source=>source.id));
 for(const source of Object.keys(classroomModel.sourceClasses))if(!liveSources.has(source)){delete classroomModel.sourceClasses[source];delete classroomModel.sourceClassLabels?.[source]}
 for(const alias of Object.keys(classroomModel.studentAliases))if(![...liveSources].some(source=>alias.startsWith(source+'::')))delete classroomModel.studentAliases[alias];
 const referenced=new Set(Object.values(classroomModel.sourceClasses)),removed=classroomModel.classes.filter(group=>!referenced.has(group.id));
 if(!removed.length)return;
 classroomModel.classes=classroomModel.classes.filter(group=>referenced.has(group.id));
 const linkKey='classroom-manager-linked-classes-v1';let links={};try{links=JSON.parse(localStorage.getItem(linkKey)||'{}')}catch{}
 const storageNames=new Set();for(const group of removed){storageNames.add(links[group.id]?.storageName||`NM:${encodeURIComponent(group.id)}`);delete links[group.id]}
 for(const [source,link] of Object.entries(links))if(!referenced.has(source)&&!liveSources.has(source)&&storageNames.has(link.storageName))delete links[source];
 for(const name of storageNames){const prefix='sitzplan_'+name.replace(/\s+/g,'_')+'_';for(const key of Object.keys(localStorage))if(key.startsWith(prefix))localStorage.removeItem(key)}
 localStorage.setItem(linkKey,JSON.stringify(links));
 try{const classes=JSON.parse(localStorage.getItem('sitzplan_klassen_liste')||'[]');localStorage.setItem('sitzplan_klassen_liste',JSON.stringify(classes.filter(name=>!storageNames.has(name))));const history=JSON.parse(localStorage.getItem('sitzplan_dated_layouts_v1')||'{}');for(const name of storageNames)delete history[name];localStorage.setItem('sitzplan_dated_layouts_v1',JSON.stringify(history))}catch{}
}
/* 10.42: Umbenennen auch aus der Schülerübersicht */
function classroomRenamePerson(msg){const group=classroomModel.classes.find(g=>g.id===msg.classId),person=group?.students.find(s=>s.id===msg.studentId&&!s.deleted),name=String(msg.name||'').trim();if(!person||!name||group.students.some(s=>!s.deleted&&s.id!==person.id&&ClassroomCore.normalize(s.name)===ClassroomCore.normalize(name)))throw new Error('Bitte einen eindeutigen Namen eingeben.');{const before=person.name;if(before!==name){person.formerNames=[...(person.formerNames||[]).filter(n=>ClassroomCore.normalize(n)!==ClassroomCore.normalize(name)&&ClassroomCore.normalize(n)!==ClassroomCore.normalize(before)),before].slice(-8);/* 8.30: Notizen (am Namen gespeichert) mitnehmen */try{const K='notenrechner-notizen-v1',all=JSON.parse(localStorage.getItem(K)||'{}'),o=String(before).trim().toLowerCase(),nn=String(name).trim().toLowerCase();let ch=false;for(const src of Object.keys(classroomModel.sourceClasses||{}).filter(k=>classroomModel.sourceClasses[k]===group.id)){const a=src+'::'+o,b=src+'::'+nn;if(a!==b&&all[a]!==undefined&&all[b]===undefined){const v=all[a];all[b]=typeof v==='object'&&v?{...v,n:name}:v;delete all[a];ch=true}}if(ch)localStorage.setItem(K,JSON.stringify(all))}catch{}}person.name=name}classroomBroadcast();classroomRequestRosters()}
window.classroomRenamePerson=classroomRenamePerson;
function classroomBroadcast(){
 classroomPersist();classroomSend(classroomNotes,{type:'classroom:canonical',model:classroomModel});
 if(classroomSeatReady)classroomSend(classroomSeats,{type:'classroom:linked-state',model:classroomModel,snapshot:classroomLastSnapshot});
}
function classroomSetAbsence(msg){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(msg.date))throw new Error('Ungültiges Datum.');
 const group=classroomModel.classes.find(c=>c.id===msg.classId);if(!group?.students.some(s=>s.id===msg.studentId&&!s.deleted))throw new Error('Die Person ist nicht mehr in der Klasse.');
 if(!!group.attendance?.[msg.date]?.[msg.studentId]===!!msg.absent)return;group.attendance[msg.date]??={};group.attendance[msg.date][msg.studentId]=!!msg.absent;classroomBroadcast();
}
function classroomCallOnce(frame,type,extra={}){const id=crypto.randomUUID?.()||String(Date.now()+Math.random());return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{classroomRPC.delete(id);reject(Object.assign(new Error('Die Anwendung antwortet nicht. Bitte erneut versuchen.'),{classroomTimeout:true}))},12000);classroomRPC.set(id,{frame,resolve,reject,timer});classroomSend(frame,{type,id,...extra})})}
/* Antwortet ein Bereich nicht (z. B. nach einem Fehler beim Aufbau), wird er einmal neu geladen und die Anfrage wiederholt. */
const classroomFrameName=frame=>frame===classroomNotes?'Noten-Manager':'Unterrichts-Manager';
function classroomReloadFrame(frame){return new Promise(resolve=>{const ready=frame===classroomNotes?'classroom:noten-ready':'classroom:seat-ready';let done=false;const finish=()=>{if(done)return;done=true;window.removeEventListener('message',onMessage);setTimeout(resolve,400)};const onMessage=e=>{if(e.source===frame.contentWindow&&e.data?.type===ready)finish()};window.addEventListener('message',onMessage);setTimeout(finish,10000);try{frame.contentWindow.location.reload()}catch{const src=frame.src;frame.src='about:blank';frame.src=src}})}
async function classroomCall(frame,type,extra={}){try{return await classroomCallOnce(frame,type,extra)}catch(error){if(!error.classroomTimeout)throw error;window.classroomLogError?.(classroomFrameName(frame)+' antwortet nicht ('+type.replace('classroom:','')+') – wird neu geladen','classroom-link.js');const statusBox=document.getElementById('classroomBackupStatus');if(statusBox?.closest('dialog')?.open)statusBox.textContent=classroomFrameName(frame)+' reagiert nicht und wird neu geladen … bitte kurz warten.';await classroomReloadFrame(frame);try{return await classroomCallOnce(frame,type,extra)}catch(again){if(again.classroomTimeout)window.classroomLogError?.(classroomFrameName(frame)+' antwortet auch nach dem Neuladen nicht ('+type.replace('classroom:','')+')','classroom-link.js');throw again}}}
/* Notweg ohne die Bereiche: Daten direkt aus dem gemeinsamen Gerätespeicher lesen bzw. dorthin schreiben. */
const classroomNotesKey=k=>k.startsWith('notenrechner-'),classroomSeatsKey=k=>k.startsWith('sitzplan_')||k.startsWith('classroom-manager-linked-classes-');
function classroomDirectValues(test){const values={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(test(k))values[k]=localStorage.getItem(k)}return values}
function classroomDirectRestore(backup){const before={...classroomDirectValues(classroomNotesKey),...classroomDirectValues(classroomSeatsKey)},beforeModel=localStorage.getItem(classroomModelKey);try{for(const k of Object.keys(before))localStorage.removeItem(k);for(const [k,v] of Object.entries({...backup.notes,...backup.seats}))localStorage.setItem(k,v);localStorage.setItem(classroomModelKey,JSON.stringify(backup.model))}catch(error){for(const k of Object.keys({...backup.notes,...backup.seats}))localStorage.removeItem(k);for(const [k,v] of Object.entries(before))localStorage.setItem(k,v);if(beforeModel!==null)localStorage.setItem(classroomModelKey,beforeModel);throw new Error('Das Backup passt nicht in den Speicher dieses Geräts. Die bisherigen Daten bleiben erhalten.')}}
window.addEventListener('message',async event=>{
 if(event.source!==classroomNotes.contentWindow&&event.source!==classroomSeats.contentWindow)return;
 const msg=event.data||{},fromNotes=event.source===classroomNotes.contentWindow;
 if(msg.id&&classroomRPC.has(msg.id)){
  const request=classroomRPC.get(msg.id);if(event.source!==request.frame.contentWindow)return;
  clearTimeout(request.timer);classroomRPC.delete(msg.id);if(msg.ok===false||msg.type==='classroom:error')request.reject(new Error(msg.message||'Die Aktion konnte nicht abgeschlossen werden.'));else request.resolve(msg);return;
 }
 if(classroomRestoring)return;
 try{
 if(fromNotes){
  if(msg.type==='classroom:noten-ready'){classroomNotesReady=true;classroomRequestRosters()}
  else if(msg.type==='classroom:rosters'){classroomLastSnapshot=msg.snapshot;classroomPruneClasses(msg.snapshot.classes);ClassroomCore.ingest(classroomModel,msg.snapshot.classes);for(const source of msg.snapshot.classes){const group=classroomModel.classes.find(g=>g.id===classroomModel.sourceClasses[source.id]);if(!group)continue;if(!group.gradingSystem&&['grades','gradePoints'].includes(source.gradingSystem))group.gradingSystem=source.gradingSystem;for(const absence of source.absences||[]){const alias=classroomModel.studentAliases[source.id+'::'+absence.id],person=group.students.find(s=>!s.deleted&&(s.id===absence.id||s.id===alias?.id||ClassroomCore.normalize(s.name)===ClassroomCore.normalize(absence.name)));if(person&&/^\d{4}-\d{2}-\d{2}$/.test(absence.date)){group.attendance[absence.date]??={};if(group.attendance[absence.date][person.id]===undefined)group.attendance[absence.date][person.id]=true}}}classroomBroadcast()}
  else if(msg.type==='classroom:grading-system'){const group=classroomModel.classes.find(g=>g.id===classroomModel.sourceClasses[msg.source]);if(group&&['grades','gradePoints'].includes(msg.system)){group.gradingSystem=msg.system;classroomBroadcast()}}
  else if(msg.type==='classroom:rename-student'){classroomRenamePerson(msg)}
  else if(msg.type==='classroom:attendance')classroomSetAbsence(msg);
  else if(msg.type==='classroom:roster-delete'){const group=classroomModel.classes.find(c=>c.id===msg.classId);for(const person of group?.students||[])if(msg.studentIds?.includes(person.id))person.deleted=true;classroomBroadcast();classroomRequestRosters();}
 }else{
  if(msg.type==='classroom:seat-ready'||msg.type==='classroom:request-rosters'){classroomSeatReady=true;if(classroomLastSnapshot)classroomSend(classroomSeats,{type:'classroom:linked-state',model:classroomModel,snapshot:classroomLastSnapshot});classroomRequestRosters()}
  else if(msg.type==='classroom:attendance')classroomSetAbsence(msg);
  else if(msg.type==='classroom:roster-delete'){const group=classroomModel.classes.find(c=>c.id===msg.classId);for(const person of group?.students||[])if(msg.studentIds?.includes(person.id))person.deleted=true;classroomBroadcast();classroomRequestRosters();}
  else if(msg.type==='classroom:save-record'){
   try{
    // Validate / save assessment before committing the shared attendance change.
    const __t0=performance.now();const recordResult=await classroomCall(classroomNotes,'classroom:record',{payload:msg.payload});const __t1=performance.now();
    if(msg.payload.attendanceChanged!==false)classroomSetAbsence({classId:msg.payload.classId,studentId:msg.payload.studentId,date:msg.payload.date,absent:msg.payload.absent});const __t2=performance.now();
    classroomSend(classroomSeats,{type:'classroom:save-result',requestId:msg.requestId,ok:true,canUndo:recordResult.canUndo,historyContext:recordResult.historyContext});classroomRequestRosters();
    /* 12.35: langsames Speichern aus dem Sitzplan protokollieren (nur Zeiten, keine Namen) – Backup → Daten prüfen */{const T=recordResult.timing||{},all=Math.round(performance.now()-__t0);if(all>700)window.classroomLogError?.('Langsam gespeichert (Sitzplan): gesamt '+all+' ms · Noten '+Math.round(__t1-__t0)+' ms (davor '+T.vorher+', Speichern '+T.speichern+' bei '+T.kb+' KB, Zeichnen '+T.zeichnen+(T.aktiv?' · aktive Klasse':'')+(T.sichtbar?' · Noten sichtbar':'')+') · Abwesenheit '+Math.round(__t2-__t1)+' ms · Rest '+Math.round(performance.now()-__t2)+' ms · '+String(msg.payload.sourceClass||'').split('::')[0],'classroom-link.js')}
   }catch(error){classroomSend(classroomSeats,{type:'classroom:save-result',requestId:msg.requestId,ok:false,message:error.message})}
  }else if(msg.type==='classroom:manage-classes'){selectView('noten');classroomSend(classroomNotes,{type:'classroom:manage-classes',create:msg.create,source:classroomModel.sourceClasses[classroomLastSnapshot?.activeClass]===msg.classId?classroomLastSnapshot.activeClass:Object.keys(classroomModel.sourceClasses).find(k=>classroomModel.sourceClasses[k]===msg.classId)});
  }else if(msg.type==='classroom:roster-edit'){
   const group=classroomModel.classes.find(c=>c.id===msg.classId);if(!group)throw new Error('Klasse nicht gefunden.');
   let person=group.students.find(s=>s.id===msg.studentId&&!s.deleted);const name=String(msg.name||'').trim();if(!name||group.students.some(s=>!s.deleted&&s.id!==person?.id&&ClassroomCore.normalize(s.name)===ClassroomCore.normalize(name)))throw new Error('Bitte einen eindeutigen Namen eingeben.');
   if(!person){person={id:'student-'+crypto.randomUUID(),name};group.students.push(person)}person.name=name;if(msg.gender!==undefined)person.gender=msg.gender;classroomBroadcast();classroomRequestRosters();
  }else if(msg.type==='classroom:roster-delete'){const group=classroomModel.classes.find(c=>c.id===msg.classId);for(const person of group?.students||[])if(msg.studentIds?.includes(person.id))person.deleted=true;classroomBroadcast();classroomRequestRosters();
  }else if(msg.type==='classroom:roster-request')classroomOpenRoster(msg.classId);
 }
 }catch(error){classroomSend(classroomSeats,{type:'classroom:sync-error',message:error.message})}
});
classroomNotes.addEventListener('load',()=>{classroomNotesReady=true;classroomRequestRosters()});
function classroomToday(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
function classroomEnsureSeats(){if(classroomSeats.dataset.src){classroomSeats.src=classroomSeats.dataset.src;delete classroomSeats.dataset.src}return new Promise((resolve,reject)=>{let attempts=0;const timer=setInterval(()=>{if(classroomSeatReady){clearInterval(timer);resolve()}else if(++attempts>100){clearInterval(timer);reject(new Error('Der Sitzplan konnte nicht geladen werden.'))}},100)})}
let classroomBackupWasDirect=false;
async function classroomBackupData(){
 classroomBackupWasDirect=false;const ask=async(frame,test)=>{try{if(frame===classroomSeats)await classroomEnsureSeats();return (await classroomCall(frame,'classroom:backup-request')).values}catch(error){window.classroomLogError?.('Backup: '+classroomFrameName(frame)+' – Daten direkt aus dem Speicher gelesen ('+error.message+')','classroom-link.js');classroomBackupWasDirect=true;return classroomDirectValues(test)}};
 const [notes,seats]=await Promise.all([ask(classroomNotes,classroomNotesKey),ask(classroomSeats,classroomSeatsKey)]);
 /* 10.33: Vokabular aus den Lehrbuch-PDFs und iPad-Vokabeltests mitsichern */const extras={};for(const k of classroomExtraKeys){try{const v=localStorage.getItem(k);if(v!=null)extras[k]=v}catch{}}try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&classroomExtraPrefixes.some(p=>k.startsWith(p)))extras[k]=localStorage.getItem(k)}}catch{}
 /* 11.44: auf Wunsch auch das Schulbuchmaterial (Lerneinheiten-Dateien, Übersetzungs-Trainer, Inhaltsverzeichnis) */const books=await classroomBooksForBackup(extras);
 /* 1.639: mit welcher App-Version gesichert wurde – beim Laden auf einem älteren Stand gibt es einen Hinweis */return {format:'classroom-manager-backup',version:1,createdAt:new Date().toISOString(),appVersion:(document.querySelector('[data-app-version]')?.textContent||'').trim(),model:classroomModel,notes,seats,extras,...(books?{books}:{})}}
/* 11.23: auch Ergebnisse der Lerneinheiten und der „Stand“ je Lerngruppe */const classroomExtraKeys=[/* 1.661: je Grund gemerkt, ob Entfall als Minusstunde zählt */'classroom-vk-nominus-v1',/* Ansicht laut Plan/tatsächlich, Druckformat Woche */'classroom-ws-real-v1','classroom-wk-print-orient-v1',/* 1.653: Anzahl Klassenarbeiten je Klasse */'classroom-ka-soll-v2','classroom-hausaufgaben-v1','classroom-unterricht-on-v1','classroom-sitzplan-on-v1','classroom-lk-lesson-v1','classroom-unit-assign-v1','classroom-latein-jg-v1','classroom-vt-sel-v1','classroom-vocab-library-v1','classroom-vocab-library-wh-v1','classroom-vocab-tests-v1','classroom-grammar-library-v1','classroom-lerneinheiten-v1','classroom-unterricht-stand-v1','classroom-pins-v1','classroom-reihen-edit-v1',/* 13.89 */'classroom-est-v1','classroom-uv-v1','classroom-random-groups-last-v1','classroom-vocab-syn-v1','classroom-stand-v1','classroom-belegung-extra-v1','classroom-reihen-order-v1',/* 15.58 */'classroom-vt-deleted-v1',/* 15.64 */'classroom-ueben-zettel-v1',/* 15.97: Briefkopf, Frühwarnung, Zufallsgruppen, „Mein Stand“-Texte */'classroom-letterhead-v1','classroom-early-warning-v1','classroom-random-groups-v1','classroom-meinstand-texte-v1',/* 16.12: Unterschriften-Häkchen */'classroom-heute-signatures-v1','classroom-schulbuch-v1','classroom-ha-nach-v1'];
/* 15.97: persönlicher Trainer (wer welche Wörter übt) – ein Schlüssel je Test */const classroomExtraPrefixes=['cm-ueben-iw-'];
/* 11.24: Vokabular und Grammatik-Themen beim Wiederherstellen zusammenführen statt ersetzen – was seit dem Backup neu geladen wurde, bleibt erhalten */
function classroomMergeLib(own,inc,gram){if(!own?.lessons)return inc;if(!inc?.lessons)return own;const out=JSON.parse(JSON.stringify(own));
 for(const [k,L] of Object.entries(inc.lessons)){const O=out.lessons[k];if(!O){out.lessons[k]=L;continue}
  if(gram){O.formen??=[];const have=new Set(O.formen.map(x=>x.t));for(const f of L.formen||[])if(!have.has(f.t)){O.formen.push(f);have.add(f.t)}if(!O.syntax&&L.syntax)O.syntax=L.syntax;continue}
  O.sections??=[];for(const sec of L.sections||[]){const os=O.sections.find(x=>x.name===sec.name);if(!os){O.sections.push(sec);continue}const key=e=>(e.lemma||'')+'|'+(e.info||''),have=new Set((os.entries||[]).map(key));os.entries??=[];for(const e of sec.entries||[])if(!have.has(key(e))){os.entries.push(e);have.add(key(e))}}}
 if(!gram)out.updated=Date.now();return out}
const classroomMergeKeys={'classroom-vocab-library-v1':0,'classroom-vocab-library-wh-v1':0,'classroom-grammar-library-v1':1};
function classroomRestoreExtras(backup){const x=backup?.extras;if(!x||typeof x!=='object')return;for(const [k,v] of Object.entries(x))if(typeof v==='string'&&classroomExtraPrefixes.some(p=>k.startsWith(p)))try{localStorage.setItem(k,v)}catch{}for(const k of classroomExtraKeys){const v=x[k];if(typeof v!=='string')continue;
 try{const inc=JSON.parse(v);if(k in classroomMergeKeys){let own=null;try{own=JSON.parse(localStorage.getItem(k)||'null')}catch{}localStorage.setItem(k,JSON.stringify(classroomMergeLib(own,inc,classroomMergeKeys[k])))}else localStorage.setItem(k,v)}catch{}}}
/* 11.44: Schulbuchmaterial mitsichern (Schalter im Backup-Fenster) – damit alle Geräte nach dem Wiederherstellen dasselbe Material haben */
const classroomMaterialKey='classroom-backup-material-v1',classroomMaterialKeys=['classroom-text-trainer-v1','classroom-pontes-toc-v1'];
/* 13.30: Automatisch (Standard): im Bereich „Unterricht“ mit Schulbuchmaterial, bei Sitzplan und Noten ohne; am iPhone immer ohne */
const classroomMaterialModeKey='classroom-backup-material-mode-v1',classroomMaterialMode=()=>{try{const m=localStorage.getItem(classroomMaterialModeKey);return m==='on'||m==='off'?m:'auto'}catch{return 'auto'}};
const classroomIsPhoneDevice=()=>document.documentElement.classList.contains('is-phone')||matchMedia('(max-width:540px) and (orientation:portrait) and (pointer:coarse), (max-height:500px) and (pointer:coarse) and (orientation:landscape)').matches;
const classroomCurrentView=()=>{try{return localStorage.getItem('classroom-manager-last-view-v1')||'sitzplan'}catch{return 'sitzplan'}};
let classroomForceMaterial=false;const classroomMaterialOn=()=>{if(classroomForceMaterial)return true;if(classroomIsPhoneDevice())return false;const m=classroomMaterialMode();return m==='on'?true:m==='off'?false:classroomCurrentView()==='unterricht'};
function classroomBookDb(mode,fn){return new Promise((res,rej)=>{try{const r=indexedDB.open('cm-lerneinheiten',1);r.onupgradeneeded=()=>r.result.createObjectStore('u');r.onerror=()=>rej(r.error);r.onsuccess=()=>{const db=r.result,tx=db.transaction('u',mode),q=fn(tx.objectStore('u'));tx.oncomplete=()=>{res(q&&q.result);db.close()};tx.onerror=()=>rej(tx.error)}}catch(e){rej(e)}})}
/* 13.45: Übersetzungs-Trainer-Texte liegen in IndexedDB („cm-texttrainer“) */
function classroomTtDb(mode,fn){return new Promise((res,rej)=>{try{const r=indexedDB.open('cm-texttrainer',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onerror=()=>rej(r.error);r.onsuccess=()=>{const db=r.result,tx=db.transaction('kv',mode),q=fn(tx.objectStore('kv'));tx.oncomplete=()=>{res(q&&q.result);db.close()};tx.onerror=()=>rej(tx.error)}}catch(e){rej(e)}})}
/* 15.97: Komplettsicherung – normales Backup, immer mit Schulbuchmaterial, dazu die Einstellungen dieses Geräts */
const classroomDeviceSkip=k=>!k||k.startsWith('notenrechner-')||k.startsWith('sitzplan_')||k.startsWith('classroom-manager-linked-classes-')||k==='classroom-manager-common-v2'||classroomExtraKeys.includes(k)||classroomMaterialKeys.includes(k)||classroomExtraPrefixes.some(p=>k.startsWith(p))||/^classroom-manager-undo|^cm-restore-|^classroom-flicker-diag|^classroom-quota|^classroom-error-log|^classroom-manager-last-backup|^classroom-backup-location/.test(k);
function classroomDeviceValues(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!classroomDeviceSkip(k))o[k]=localStorage.getItem(k)}}catch{}return o}
window.classroomDeviceCount=()=>Object.keys(classroomDeviceValues()).length;
window.classroomExportFull=async status=>{const now=new Date(),pad=v=>String(v).padStart(2,'0'),name=`Classroom-Manager-Komplett-${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}-${pad(now.getHours())}-${pad(now.getMinutes())}.html`;
 const target=window.classroomBackupLocation?await window.classroomBackupLocation.prepare(name,'html'):(typeof window.showSaveFilePicker==='function'?{file:await window.showSaveFilePicker({suggestedName:name,types:[{description:'Classroom-Manager-Backup',accept:{'text/html':['.html']}}]}),where:null}:null),handle=target?.file||null;
 classroomForceMaterial=true;let backup;try{backup=await classroomBackupData()}finally{classroomForceMaterial=false}backup.device=classroomDeviceValues();backup.full=true;
 const blob=new Blob([window.classroomBackupHtml?await window.classroomBackupHtml(backup):window.classroomBackupText?await window.classroomBackupText(backup):JSON.stringify(backup,null,2)],{type:window.classroomBackupHtml?'text/html':'application/json'});
 if(handle){const w=await handle.createWritable();await w.write(blob);await w.close();window.classroomMarkBackup?.();return target.where?'Gespeichert im Ordner „'+target.where+'“: '+name:'Die Komplettsicherung wurde gespeichert.'}
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);window.classroomMarkBackup?.();return 'Die Komplettsicherung wurde als Download bereitgestellt.'};
async function classroomBooksForBackup(extras){if(!classroomMaterialOn())return null;for(const k of classroomMaterialKeys){try{let v=localStorage.getItem(k);if(v==null&&k==='classroom-text-trainer-v1'){const o=await classroomTtDb('readonly',st=>st.get('all'));if(o&&Object.keys(o).length)v=JSON.stringify(o)}if(v!=null)extras[k]=v}catch{}}
 try{const keys=await classroomBookDb('readonly',st=>st.getAllKeys()),vals=await classroomBookDb('readonly',st=>st.getAll());const out={};(keys||[]).forEach((k,i)=>{out[k]=vals[i]});return out}catch{return {}}}
async function classroomRestoreBooks(backup){const x=backup?.extras||{};
 for(const k of classroomMaterialKeys){const v=x[k];if(typeof v!=='string')continue;try{const inc=JSON.parse(v);if(k==='classroom-text-trainer-v1'){let own=null;try{own=JSON.parse(localStorage.getItem(k)||'null')||await classroomTtDb('readonly',st=>st.get('all'))}catch{}const m=own&&typeof own==='object'&&!Array.isArray(own)?{...own,...inc}:inc;await classroomTtDb('readwrite',st=>st.put(m,'all'));try{localStorage.removeItem(k)}catch{}continue}let own=null;try{own=JSON.parse(localStorage.getItem(k)||'null')}catch{}localStorage.setItem(k,JSON.stringify(own&&typeof own==='object'&&!Array.isArray(own)?{...own,...inc}:inc))}catch{}}
 const B=backup?.books;if(!B||typeof B!=='object')return;for(const [k,v] of Object.entries(B)){try{await classroomBookDb('readwrite',st=>st.put(v,k))}catch{}}}
/* 11.24: den Browser um dauerhaften Speicher bitten – dann räumt er Noten, Sitzpläne und Schulbuchmaterial nie von selbst auf */
try{navigator.storage?.persisted?.().then(p=>{if(!p)return navigator.storage.persist?.()}).catch(()=>{})}catch{}
function classroomValidBackup(data){
 if(data?.format!=='classroom-manager-backup'||data.version!==1||data.model?.version!==1||!Array.isArray(data.model.classes)||!data.model.sourceClasses||!data.model.studentAliases)throw new Error('Bitte ein gültiges Classroom-Manager-Backup auswählen.');
 for(const g of data.model.classes)if(typeof g.id!=='string'||typeof g.name!=='string'||!Array.isArray(g.students)||!g.attendance||g.students.some(s=>typeof s.id!=='string'||typeof s.name!=='string'))throw new Error('Die Klassenliste im Backup ist ungültig.');
 for(const [values,prefixes] of [[data.notes,['notenrechner-']],[data.seats,['sitzplan_','classroom-manager-linked-classes-']]]){if(!values||typeof values!=='object'||Array.isArray(values))throw new Error('Das Backup enthält keine gültigen App-Daten.');for(const [key,value] of Object.entries(values)){if(!prefixes.some(p=>key.startsWith(p))||typeof value!=='string')throw new Error('Das Backup enthält ungültige Speicherwerte.');if(key!=='notenrechner-aktives-fach-v1'&&key!=='sitzplan_aktuelle_klasse')JSON.parse(value)}}
 return data;
}

// Excel-Export als Backup lesen: ausgeblendetes Blatt „Classroom-Backup“ (eigene oder von Excel gespeicherte Datei).
async function classroomUnzipXlsx(file){
 if(file.size>40*1024*1024)throw Error('Die Excel-Datei ist zu groß.');
 const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer),decode=new TextDecoder();let end=-1;
 for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(view.getUint32(i,true)===0x06054b50){end=i;break}
 if(end<0)throw Error('Bitte eine gültige Excel-Datei (XLSX) auswählen.');
 const files=new Map();let offset=view.getUint32(end+16,true);
 for(let i=0;i<view.getUint16(end+10,true);i++){
  if(view.getUint32(offset,true)!==0x02014b50)throw Error('Die Excel-Datei konnte nicht gelesen werden.');
  const flags=view.getUint16(offset+8,true),method=view.getUint16(offset+10,true),size=view.getUint32(offset+20,true),nameLength=view.getUint16(offset+28,true),extra=view.getUint16(offset+30,true),comment=view.getUint16(offset+32,true),local=view.getUint32(offset+42,true),name=decode.decode(bytes.slice(offset+46,offset+46+nameLength));offset+=46+nameLength+extra+comment;
  if(flags&1)throw Error('Passwortgeschützte Dateien werden nicht unterstützt.');if(!/\.xml$|\.rels$/.test(name))continue;
  const start=local+30+view.getUint16(local+26,true)+view.getUint16(local+28,true),packed=bytes.slice(start,start+size);let result;
  if(method===0)result=packed;else if(method===8){try{result=new Uint8Array(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}catch{throw Error('Dieser Browser kann die Excel-Datei nicht entpacken. Bitte einen aktuellen Browser verwenden.')}}else throw Error('Dieses Excel-Kompressionsformat wird nicht unterstützt.');
  files.set(name,decode.decode(result));
 }return files;
}
async function classroomBackupFromXlsx(file){
 const files=await classroomUnzipXlsx(file),parse=text=>new DOMParser().parseFromString(text,'application/xml'),workbook=files.get('xl/workbook.xml');
 const missing='Diese Excel-Datei enthält kein Classroom-Manager-Backup. Bitte einen Excel-Export ab Version 5.94 oder eine JSON-Sicherung wählen.';
 if(!workbook)throw Error(missing);
 const sheet=[...parse(workbook).getElementsByTagName('sheet')].find(s=>s.getAttribute('name')==='Classroom-Backup');if(!sheet)throw Error(missing);
 const id=sheet.getAttribute('r:id')||sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'),rel=[...parse(files.get('xl/_rels/workbook.xml.rels')||'<r/>').getElementsByTagName('Relationship')].find(r=>r.getAttribute('Id')===id);
 const target=rel?.getAttribute('Target')||'',path=target.startsWith('/')?target.slice(1):'xl/'+target.replace(/^\.\//,''),xml=files.get(path);if(!xml)throw Error(missing);
 const shared=[...parse(files.get('xl/sharedStrings.xml')||'<sst/>').getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].map(t=>t.textContent).join(''));
 const cells=[...parse(xml).getElementsByTagName('c')].filter(c=>/^A\d+$/.test(c.getAttribute('r')||'A1')).map(c=>c.getAttribute('t')==='s'?shared[Number(c.getElementsByTagName('v')[0]?.textContent)]??'':[...c.getElementsByTagName('t')].map(t=>t.textContent).join('')||c.getElementsByTagName('v')[0]?.textContent||'');
 if(cells[0]!=='CLASSROOM-MANAGER-BACKUP v1')throw Error(missing);
 return cells.slice(1).join('');
}
const tools=document.createElement('div');tools.className='classroom-global-actions';tools.innerHTML='<button type="button" id="classroomBackupButton">Backup</button>';
document.querySelector('.app-header').append(tools);
const backupDialog=document.createElement('dialog');backupDialog.className='classroom-dialog classroom-backup-dialog';backupDialog.innerHTML='<h2>Backup</h2><p>Sichert Klassen, Schülerlisten, Bewertungen, Hausaufgaben, Abwesenheiten, Sitzpläne und Raumvorlagen.</p><fieldset class="classroom-backup-format"><legend>Dateiformat beim Speichern</legend><label class="classroom-format-option"><input type="radio" name="classroomBackupFormat" value="json" checked><span><strong>HTML</strong><small>Im Browser ansehen, in der App wiederherstellen · Standard</small></span></label><label class="classroom-format-option"><input type="radio" name="classroomBackupFormat" value="xlsx"><span><strong>Excel (XLSX)</strong><small>Bewertungstabellen mit eingebettetem Backup</small></span></label></fieldset><div class="classroom-dialog-actions"><button type="button" id="classroomExportBackup">Speichern</button><button type="button" id="classroomImportBackup">Wiederherstellen</button><button type="button" data-close>Schließen</button></div><p role="status" id="classroomBackupStatus"></p><input type="file" id="classroomBackupFile" accept=".html,text/html,.json,application/json,.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>';
document.body.append(backupDialog);document.getElementById('classroomBackupButton').onclick=()=>{const json=backupDialog.querySelector('input[name=classroomBackupFormat][value=json]');if(json)json.checked=true;document.getElementById('classroomBackupStatus').textContent='';backupDialog.showModal()};backupDialog.querySelector('[data-close]').onclick=()=>backupDialog.close();
document.getElementById('classroomExportBackup').onclick=async()=>{
 const now=new Date(),pad=value=>String(value).padStart(2,'0'),stamp=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}-${pad(now.getHours())}-${pad(now.getMinutes())}`,status=document.getElementById('classroomBackupStatus'),name=`Classroom-Manager-${stamp}.html`;status.textContent='Backup wird erstellt …';
 if(backupDialog.querySelector('input[name=classroomBackupFormat]:checked')?.value==='xlsx'){
  // Excel: Bewertungstabellen und vollständiges Backup (ausgeblendetes Blatt) in einer Datei.
  const xname=name.replace(/\.html$/,'.xlsx');
  try{const target=await window.classroomBackupLocation?.prepare(xname,'xlsx');const backup=await classroomBackupData();
   if(target){const reply=await classroomCall(classroomNotes,'classroom:excel-blob',{backup:JSON.stringify(backup)});const w=await target.file.createWritable();await w.write(reply.blob);await w.close();status.textContent=target.where?'Gespeichert im Ordner „'+target.where+'“: '+xname:'Die Excel-Datei wurde gespeichert.'}
   else{classroomSend(classroomNotes,{type:'classroom:excel-export',backup:JSON.stringify(backup),filename:xname});status.textContent='Die Excel-Datei wurde als Download bereitgestellt.'}
   window.classroomMarkBackup?.();setTimeout(()=>backupDialog.close(),target?.where?1600:600)}catch(error){status.textContent=error.name==='AbortError'?'Speichern abgebrochen.':error.message}
  return;
 }
 try{
  // Open the picker while the click still grants user activation.
  const target=window.classroomBackupLocation?await window.classroomBackupLocation.prepare(name,'html'):(typeof window.showSaveFilePicker==='function'?{file:await window.showSaveFilePicker({suggestedName:name,types:[{description:'Classroom-Manager-Backup',accept:{'text/html':['.html']}}]}),where:null}:null),handle=target?.file||null;
  const backup=await classroomBackupData(),blob=new Blob([window.classroomBackupHtml?await window.classroomBackupHtml(backup):window.classroomBackupText?await window.classroomBackupText(backup):JSON.stringify(backup,null,2)],{type:window.classroomBackupHtml?'text/html':'application/json'});
  if(handle){const writable=await handle.createWritable();await writable.write(blob);await writable.close();status.textContent=target.where?'Gespeichert im Ordner „'+target.where+'“: '+name:'Das Backup wurde gespeichert.';window.classroomMarkBackup?.();if(target.where){await new Promise(r=>setTimeout(r,1400))}}
  else{const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);status.textContent='Das Backup wurde als Download bereitgestellt.';window.classroomMarkBackup?.()}
  backupDialog.close();
 }catch(error){status.textContent=error.name==='AbortError'?'Speichern abgebrochen.':error.message}
};
document.getElementById('classroomImportBackup').onclick=()=>document.getElementById('classroomBackupFile').click();
// Wiederherstellen (Datei-Auswahl, Schnell-Wiederherstellen ⬆ und „Rückgängig“ nutzen denselben Weg).
// Vor jedem Wiederherstellen wird der aktuelle Stand in IndexedDB gesichert, damit er sich zurückholen lässt.
const classroomUndoDb=()=>new Promise((resolve,reject)=>{const r=indexedDB.open('classroom-manager-restore-undo',1);r.onupgradeneeded=()=>r.result.createObjectStore('snap');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function classroomUndoStore(value){const d=await classroomUndoDb();try{return await new Promise((resolve,reject)=>{const tx=d.transaction('snap',value===undefined?'readonly':'readwrite'),st=tx.objectStore('snap');let out;const r=value===undefined?st.get('last'):value===null?st.delete('last'):st.put(value,'last');r.onsuccess=()=>{out=r.result};tx.oncomplete=()=>resolve(out);tx.onerror=()=>reject(tx.error)})}finally{d.close()}}
window.classroomRestoreUndoInfo=async()=>{try{const v=await classroomUndoStore();return v?{at:v.at,label:v.label,restored:v.restored}:null}catch{return null}};
/* 12.82: vor dem Wiederherstellen zeigen, was im Backup steckt; danach neue bzw. ergänzte iPad-Tests als Erinnerung (Glocke) melden */
function classroomBackupSummary(backup){const x=backup?.extras||{},J=k=>{try{return JSON.parse(x[k]||'null')}catch{return null}};const T=J('classroom-vocab-tests-v1')||{},nT=Object.keys(T).length,nS=Object.values(T).reduce((a,t)=>a+Object.keys(t?.subs||{}).length,0);
 const le=J('classroom-lerneinheiten-v1'),books=backup?.books&&Object.keys(backup.books).length;
 return '\n\nIm Backup:\n✓ Noten und Sitzpläne\n'+(nT?'✓ iPad-Tests: '+nT+(nS?' mit '+nS+' Abgabe'+(nS===1?'':'n'):'')+'\n':'– keine iPad-Tests\n')+(x['classroom-vocab-library-v1']||x['classroom-grammar-library-v1']?'✓ Vokabular und Grammatik\n':'')+(le&&Object.keys(le).length?'✓ Ergebnisse der Lerneinheiten\n':'')+(()=>{const e=J('classroom-est-v1');if(!e?.list?.length)return '';const nz=Object.keys(e.map||{}).length,nn=Object.values(e.notes||{}).filter(v=>String(v||'').trim()).length;return '✓ Elternsprechtag: '+e.list.length+' Termine'+(nz?', '+nz+' Zuordnung'+(nz===1?'':'en'):'')+(nn?', '+nn+' Notiz'+(nn===1?'':'en'):'')+'\n'})()+(()=>{const u=J('classroom-uv-v1'),n=u&&Object.keys(u).length;return n?'✓ Übersetzungsvergleich: '+n+' Vergleich'+(n===1?'':'e')+'\n':''})()+(books?'✓ Schulbuchmaterial ('+books+' Dateien)':'– Schulbuchmaterial nicht enthalten – das vorhandene bleibt')}
function classroomVtNewsAfterRestore(oldRaw){try{const old=JSON.parse(oldRaw||'{}')||{},now=JSON.parse(localStorage.getItem('classroom-vocab-tests-v1')||'{}')||{},K='classroom-vt-news-v1';let news=[];try{news=JSON.parse(localStorage.getItem(K)||'[]')||[]}catch{}
  for(const [id,t] of Object.entries(now)){if(!t)continue;const o=old[id],ns=Object.keys(t.subs||{}).length,os=o?Object.keys(o.subs||{}).length:0;if(o&&ns<=os)continue;if(!o&&!ns&&Date.now()-(t.created||0)>14*864e5)continue;
   news=news.filter(n=>n.id!==id);news.push({id,isNew:!o,add:ns-os,subs:ns,kind:t.kind||'',title:String(t.title||t.name||'Test'),cls:String(t.className||''),subject:t.subject||'',classId:t.classId||'',at:Date.now()})}
  localStorage.setItem(K,JSON.stringify(news.slice(-20)))}catch{}}
async function classroomRestoreBackup(backup,{confirmText,restoredLabel}={}){
 const status=document.getElementById('classroomBackupStatus');let before;
 try{
  /* 8.00: im Bestätigungstext zeigen, ob das Backup einen Stundenplan enthält */
  if(confirmText){let n=0;try{const t=JSON.parse(backup?.notes?.['notenrechner-stundenplan-v1']||'null');for(const d of Object.values(t?.days||{}))for(const e of Object.values(d||{}))if(e?.ref||e?.A?.ref||e?.B?.ref)n++}catch{}confirmText+=n?` Stundenplan im Backup: ${n} Stunden.`:' Hinweis: Dieses Backup enthält keinen Stundenplan.'}
  if(confirmText)confirmText+=classroomBackupSummary(backup);if(confirmText&&!await classroomConfirm(confirmText))return false;/* 15.97: Komplettsicherung – Geräte-Einstellungen nur auf Nachfrage */const takeDevice=!!(backup?.device&&typeof backup.device==='object'&&Object.keys(backup.device).length)&&await classroomConfirm('Dies ist eine Komplettsicherung. Sollen auch die Einstellungen des Geräts übernommen werden (Darstellung, Datenschutzmodus, Ansichten)? Ohne werden nur die Daten geladen.',{ok:'Mit Einstellungen',cancel:'Nur Daten'});let vtOld=null;try{vtOld=localStorage.getItem('classroom-vocab-tests-v1')}catch{}
  before=await classroomBackupData();
  try{await classroomUndoStore({data:before,at:new Date().toISOString(),restored:restoredLabel||''})}catch(e){window.classroomLogError?.('Wiederherstellen: Sicherung für „Rückgängig“ nicht möglich ('+e.message+')','classroom-link.js')}
  classroomRestoring=true;let classroomDirect=false;
  try{if(classroomBackupWasDirect)throw new Error('Die Anwendung antwortet nicht (bereits beim Sichern).');await Promise.all([classroomCall(classroomNotes,'classroom:restore',{values:backup.notes}),classroomCall(classroomSeats,'classroom:restore',{values:backup.seats})])}catch(error){if(!/antwortet/.test(error.message))throw error;window.classroomLogError?.('Wiederherstellen: direkt in den Speicher geschrieben ('+error.message+')','classroom-link.js');classroomDirectRestore(backup);classroomDirect=true}
  classroomModel=backup.model;classroomPersist();classroomRestoreExtras(backup);classroomVtNewsAfterRestore(vtOld);try{await classroomRestoreBooks(backup)}catch{}if(takeDevice)for(const [k,v] of Object.entries(backup.device))if(typeof v==='string'&&!classroomDeviceSkip(k))try{localStorage.setItem(k,v)}catch{}window.classroomSyncReset?.();try{sessionStorage.setItem('classroom-restore-done',restoredLabel||'Backup')}catch{}backupDialog.close();if(classroomDirect){classroomNotes.remove();classroomSeats.remove()}location.reload();return true;
 }catch(error){if(before&&classroomRestoring){try{await Promise.all([classroomCall(classroomNotes,'classroom:restore',{values:before.notes}),classroomCall(classroomSeats,'classroom:restore',{values:before.seats})]);classroomModel=before.model;classroomPersist();if(status)status.textContent='Das Laden wurde abgebrochen. Die bisherigen Daten wurden wiederhergestellt.'}catch(rollback){if(status)status.textContent='Die Wiederherstellung ist fehlgeschlagen. Bitte das zuvor gespeicherte Backup laden.'}}else if(status)status.textContent=error.message;classroomRestoring=false;throw error}
}
const classroomStamp=iso=>{if(!iso)return '';const d=new Date(iso);return isNaN(d)?'':d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})};
window.classroomRestoreFile=async file=>{
 const fromExcel=/\.xlsx$/i.test(file.name)||/spreadsheetml/.test(file.type),backup=classroomValidBackup(await (window.classroomMaybeDecrypt||(x=>x))(JSON.parse(fromExcel?await classroomBackupFromXlsx(file):window.classroomBackupFileText?await classroomBackupFileText(file):await file.text())));const stamp=classroomStamp(backup.createdAt);
 return classroomRestoreBackup(backup,{restoredLabel:stamp?'Backup vom '+stamp:'Backup',confirmText:fromExcel?`Die Excel-Datei enthält ein vollständiges Backup${stamp?' vom '+stamp:''}. Es ersetzt alle Daten im Classroom-Manager. Änderungen, die nachträglich in Excel vorgenommen wurden, werden nicht übernommen. Fortfahren?`:`Das gemeinsame Backup${stamp?' vom '+stamp:''} ersetzt alle Daten im Classroom-Manager. Fortfahren?`});
};
window.classroomRestoreUndo=async()=>{
 const snap=await classroomUndoStore();if(!snap?.data){await classroomAlert('Es gibt keine Wiederherstellung, die sich rückgängig machen lässt.');return false}
 const backup=classroomValidBackup(snap.data),at=classroomStamp(snap.at);
 return classroomRestoreBackup(backup,{restoredLabel:'Stand von '+at+' (vor der Wiederherstellung)',confirmText:`Den Stand von ${at}, also vor der letzten Wiederherstellung, zurückholen? Die jetzigen Daten werden dabei ersetzt – auch das lässt sich wieder rückgängig machen.`});
};
document.getElementById('classroomBackupFile').onchange=async event=>{
 const file=event.target.files[0];if(!file)return;const status=document.getElementById('classroomBackupStatus');
 try{await window.classroomRestoreFile(file)}catch(error){if(status&&!status.textContent)status.textContent=error.message}finally{event.target.value=''}
};
const rosterDialog=document.createElement('dialog');rosterDialog.className='classroom-dialog';rosterDialog.innerHTML='<h2>Gemeinsame Klassenliste</h2><label>Klasse<select id="classroomRosterClass"></select></label><p>Die Namen gelten in allen Fächern, im Sitzplan und auf den Bewertungsseiten dieser Klasse.</p><div id="classroomRosterRows"></div><button type="button" id="classroomRosterAdd">+ Schüler:in</button><p role="status" id="classroomRosterError"></p><div class="classroom-dialog-actions"><button type="button" id="classroomRosterCancel">Abbrechen</button><button type="button" id="classroomRosterSave">Speichern</button></div>';
document.body.append(rosterDialog);let rosterDraft=[];
function classroomDrawRoster(){const box=document.getElementById('classroomRosterRows');box.replaceChildren();for(const person of rosterDraft.filter(s=>!s.deleted)){const row=document.createElement('div');row.className='classroom-roster-row';const input=document.createElement('input');input.value=person.name;input.setAttribute('aria-label','Name');input.oninput=()=>person.name=input.value;const remove=document.createElement('button');remove.type='button';remove.textContent='−';remove.setAttribute('aria-label','Person aus der Klasse entfernen');remove.onclick=()=>{person.deleted=true;classroomDrawRoster()};row.append(input,remove);box.append(row)}}
function classroomChooseRoster(){const group=classroomModel.classes.find(c=>c.id===document.getElementById('classroomRosterClass').value);rosterDraft=structuredClone(group?.students||[]);classroomDrawRoster()}
function classroomOpenRoster(id){const select=document.getElementById('classroomRosterClass');select.replaceChildren();for(const group of classroomModel.classes.filter(g=>!classroomLastSnapshot||classroomLastSnapshot.classes.some(c=>classroomModel.sourceClasses[c.id]===g.id))){const o=document.createElement('option');o.value=group.id;o.textContent=group.name;select.append(o)}select.value=id||classroomModel.sourceClasses[classroomLastSnapshot?.activeClass]||classroomModel.classes[0]?.id||'';classroomChooseRoster();document.getElementById('classroomRosterError').textContent=classroomModel.classes.length?'':'Bitte zuerst eine Klasse im Noten-Manager anlegen.';rosterDialog.showModal()}
document.getElementById('classroomRosterClass').onchange=classroomChooseRoster;document.getElementById('classroomRosterCancel').onclick=()=>rosterDialog.close();
document.getElementById('classroomRosterAdd').onclick=()=>{rosterDraft.push({id:'student-'+(crypto.randomUUID?.()||String(Date.now())),name:''});classroomDrawRoster();document.querySelector('#classroomRosterRows .classroom-roster-row:last-child input')?.focus()};
document.getElementById('classroomRosterSave').onclick=async ()=>{const group=classroomModel.classes.find(c=>c.id===document.getElementById('classroomRosterClass').value);if(!group)return;const names=rosterDraft.filter(s=>!s.deleted).map(s=>ClassroomCore.normalize(s.name));if(names.some(n=>!n)||new Set(names).size!==names.length){document.getElementById('classroomRosterError').textContent='Bitte eindeutige, nicht leere Namen eingeben.';return}if(rosterDraft.some(s=>s.deleted&&!group.students.find(old=>old.id===s.id)?.deleted)&&!await classroomConfirm('Entfernte Personen werden auch aus den Bewertungslisten gelöscht. Fortfahren?'))return;const oldIds=new Set(group.students.map(s=>s.id)),added=rosterDraft.some(s=>!s.deleted&&!oldIds.has(s.id));group.students=rosterDraft.map(s=>({...s,name:s.name.trim()}));if(added)ClassroomCore.sortStudents(group);classroomBroadcast();rosterDialog.close();classroomRequestRosters()};

window.addEventListener('load',()=>{classroomNotesReady=true;classroomRequestRosters()});

if('serviceWorker'in navigator&&location.protocol!=='file:'){navigator.serviceWorker.getRegistrations().then(registrations=>{const scopes=['noten/','sitzplan/'].map(path=>new URL(path,location.href).href);for(const reg of registrations)if(scopes.includes(reg.scope))reg.unregister()}).catch(console.warn)}



document.addEventListener('pointerdown',()=>classroomSend(classroomSeats,{type:'classroom:dismiss-date-picker'}),true);

// Manual gender editing for the selected shared class.
const genderDialog=document.createElement('dialog');genderDialog.className='classroom-dialog classroom-gender-dialog';genderDialog.innerHTML='<h2>Geschlecht bearbeiten</h2><p data-class-label></p><p class="classroom-gender-info" data-gender-info></p><div class="classroom-gender-legend" data-gender-legend hidden><span><span class="gl-solid">m</span> bereits gespeichert</span><span><span class="gl-sug">w</span> Vorschlag</span><span><span class="gl-tag">Name nicht eindeutig</span> kein Vorschlag</span></div><div class="classroom-gender-rows"></div><p role="status" data-status></p><div class="classroom-gender-foot"><span class="classroom-gender-meta"><span data-gender-count></span><button type="button" class="classroom-learned-link" data-learned-link></button></span><div class="classroom-dialog-actions"><button type="button" data-cancel>Abbrechen</button><button type="button" data-save>Speichern</button></div></div>';document.body.append(genderDialog);
let genderClassId=null,genderDraft=[];
let genderSource=null;
function classroomOpenGender(source,snapshot){genderSource=source;
 if(snapshot){classroomLastSnapshot=snapshot;ClassroomCore.ingest(classroomModel,snapshot.classes)}
 const group=classroomModel.classes.find(c=>c.id===classroomModel.sourceClasses[source]);if(!group)return;
 genderClassId=group.id;genderDraft=group.students.filter(s=>!s.deleted).map(s=>{const gender=s.gender||'',guess=gender?undefined:(window.classroomGenderGuess?.(s.name)??null);return {id:s.id,name:s.name,gender,had:!!gender,guess,originalSuggest:guess==='m'||guess==='w'?guess:'',suggest:guess==='m'||guess==='w'?guess:'',hint:gender?'':guess==='?'?'Name nicht eindeutig':guess===null?'Name unbekannt':''}});
 genderDialog.querySelector('[data-class-label]').textContent=group.name;genderDialog.querySelector('[data-status]').textContent=genderDraft.length?'':'Die Klassenliste ist noch leer.';
 const rows=genderDialog.querySelector('.classroom-gender-rows');rows.replaceChildren();
 const updateCount=()=>{const s=genderDraft.filter(p=>!p.gender&&p.suggest).length,o=genderDraft.filter(p=>!p.gender&&!p.suggest).length;genderDialog.querySelector('[data-gender-count]').textContent=s||o?[s?s+(s===1?' Vorschlag':' Vorschläge'):'',o?o+' offen':''].filter(Boolean).join(' · '):'';genderDialog.querySelector('[data-save]').textContent='Speichern';genderDialog.querySelector('[data-save]').title=s?'Speichert die Auswahl und übernimmt alle Vorschläge':''};
 const anySuggest=genderDraft.some(p=>!p.gender&&(p.suggest||p.hint));genderDialog.querySelector('[data-gender-legend]').hidden=!anySuggest;genderDialog.querySelector('[data-gender-info]').textContent=anySuggest?'Vorschläge aus dem Vornamen sind gestrichelt markiert und werden mit „Speichern“ übernommen – bitte kurz prüfen, ein Klick ändert sie. Bei uneindeutigen oder unbekannten Namen bitte selbst wählen; ohne Auswahl bleibt das Feld leer.':'Ein Klick wählt m oder w, ein erneuter Klick hebt die Auswahl auf. Ohne Auswahl bleibt das Feld leer.';
 for(const person of genderDraft){const row=document.createElement('div');row.className='classroom-gender-row';const name=document.createElement('span');name.className='classroom-gender-name';name.textContent=person.name;const tag=document.createElement('span');tag.className='classroom-gender-tag';const choices=document.createElement('div');choices.className='classroom-gender-choices';choices.setAttribute('role','group');choices.setAttribute('aria-label','Geschlecht von '+person.name);
 for(const value of ['m','w']){const b=document.createElement('button');b.type='button';b.textContent=value;b.dataset.gender=value;b.setAttribute('aria-label',value==='m'?'Männlich':'Weiblich');const paint=()=>{for(const sibling of choices.children){sibling.setAttribute('aria-pressed',String(sibling.dataset.gender===person.gender));sibling.classList.toggle('is-suggestion',!person.gender&&sibling.dataset.gender===person.suggest)}tag.textContent=person.gender?'':person.suggest?'Vorschlag':person.hint;tag.classList.toggle('is-open',!person.gender&&!person.suggest&&!!person.hint);tag.hidden=!tag.textContent;updateCount()};b.onclick=()=>{const current=person.gender||person.suggest;person.gender=current===value&&person.gender?'':value;if(!person.gender)person.suggest='';paint()};choices.append(b);b.paint=paint}row.append(name,tag,choices);rows.append(row);choices.lastChild.paint()}updateCount();const ll=genderDialog.querySelector('[data-learned-link]'),lc=window.classroomLearnedCount?.()||0;ll.textContent='Gelernte Namen ('+lc+')';ll.hidden=!window.classroomOpenLearnedNames;genderDialog.showModal();
}
genderDialog.querySelector('[data-cancel]').onclick=()=>genderDialog.close();
genderDialog.querySelector('[data-learned-link]').onclick=async()=>{const src=genderSource;genderDialog.close();await window.classroomOpenLearnedNames();if(src)classroomOpenGender(src,null)};
genderDialog.querySelector('[data-save]').onclick=()=>{const group=classroomModel.classes.find(c=>c.id===genderClassId);if(!group)return;for(const draft of genderDraft){const person=group.students.find(s=>s.id===draft.id&&!s.deleted);if(person)person.gender=draft.gender||draft.suggest||''}try{window.classroomLearnGenders?.(genderDraft.filter(d=>!d.had).map(d=>({name:d.name,gender:d.gender||d.suggest,guess:d.guess,suggest:d.originalSuggest||''})))}catch{}classroomBroadcast();classroomRequestRosters();genderDialog.close()};
window.addEventListener('message',event=>{if(event.source===classroomNotes.contentWindow&&event.data?.type==='classroom:gender-roster')classroomOpenGender(event.data.source,event.data.snapshot)});

const excelExportButton=document.createElement('button');excelExportButton.type='button';excelExportButton.textContent='Excel-Export';excelExportButton.title='Alle Bewertungen aller Fächer und Klassen direkt als Excel-Datei speichern.';excelExportButton.onclick=async()=>{selectView('noten');let backup=null;try{backup=JSON.stringify(await classroomBackupData())}catch(error){console.warn('Backup für Excel-Export nicht verfügbar',error)}classroomSend(classroomNotes,{type:'classroom:excel-export',backup})};/* Der Excel-Export ist jetzt über „Backup → Excel (XLSX)“ erreichbar; kein eigener Button mehr in der Kopfzeile. */

// Shared compact navigation lives outside the scrolling manager frames.
const compactNavigation=document.createElement('section');
compactNavigation.className='compact-navigation';
compactNavigation.innerHTML='<div class="compact-navigation-bar" role="button" tabindex="0" aria-label="Vollständiges Auswahlmenü öffnen"></div><div class="compact-navigation-flyout" aria-label="Auswahlmenü"></div>';
classroomNotes.parentElement.before(compactNavigation);
const navigationBackdrop=document.createElement('div');navigationBackdrop.className='compact-navigation-backdrop';navigationBackdrop.hidden=true;compactNavigation.before(navigationBackdrop);
navigationBackdrop.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation()});
navigationBackdrop.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();navigationUsed=true;navigationSetOpen(false)});
let navigationOpen=false,navigationUsed=false,navigationLevel=Infinity,navigationRefresh=0;
const navigationBar=compactNavigation.firstElementChild,navigationFlyout=compactNavigation.lastElementChild;
function navigationSetOpen(open){navigationOpen=open;navigationBackdrop.hidden=!open;compactNavigation.classList.toggle('is-open',open);navigationBar.setAttribute('aria-expanded',String(open));const arrow=navigationBar.querySelector('.compact-navigation-arrow');if(arrow)arrow.textContent=open?'▴':'▾'}
// Navigation snapshots arrive by postMessage, so the bar also works for local files (file://), where frame DOM access is blocked.
let navigationSnapshot=null;
function renderCompactNavigation(){
 const snap=navigationSnapshot;if(!snap)return;
 // Im Unterrichts-Manager genügen Fach und Klasse.
 const seatView=/^(sitzplan|unterricht)$/.test(document.querySelector('[data-view][aria-selected="true"]')?.dataset.view||'');
 const rows=seatView?(snap.rows||[]).slice(0,2):(snap.rows||[]);
 navigationBar.replaceChildren();navigationFlyout.replaceChildren();
 const arrow=document.createElement('span');arrow.className='compact-navigation-arrow';arrow.textContent=navigationOpen?'▴':'▾';arrow.title='Auswahlmenü ein- oder ausblenden';navigationBar.append(arrow);
 const trail=document.createElement('div');trail.className='compact-navigation-trail';navigationBar.append(trail);
 rows.forEach((row,index)=>{
  if(index<=navigationLevel&&row.selected.length&&!(snap.examSelected&&/(^|\s)shared-quarter-picker(\s|$)/.test(row.className))){const chip=document.createElement('span');chip.className='compact-navigation-chip';if(row.font)chip.style.setProperty('font',row.font,'important');if(row.color)chip.style.setProperty('color',row.color,'important');chip.textContent=row.selected.join(' · ');if(trail.children.length){const separator=document.createElement('span');separator.className='compact-navigation-separator';separator.setAttribute('aria-hidden','true');trail.append(separator)}trail.append(chip)}
  if(index>navigationLevel+1)return;
  const holder=document.createElement('div');holder.innerHTML=row.html;const clone=holder.firstElementChild;if(!clone)return;
  clone.querySelectorAll('button').forEach(button=>{const gear=button.matches('.rename-row-button');if(gear){button.innerHTML='<svg class="navigation-gear" viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12.29 6.50L13.11 2.81L18.89 2.81L19.71 6.50L20.09 6.66L23.28 4.63L27.37 8.72L25.34 11.91L25.50 12.29L29.19 13.11L29.19 18.89L25.50 19.71L25.34 20.09L27.37 23.28L23.28 27.37L20.09 25.34L19.71 25.50L18.89 29.19L13.11 29.19L12.29 25.50L11.91 25.34L8.72 27.37L4.63 23.28L6.66 20.09L6.50 19.71L2.81 18.89L2.81 13.11L6.50 12.29L6.66 11.91L4.63 8.72L8.72 4.63L11.91 6.66Z"/><circle cx="16" cy="16" r="4.6"/></g></svg>'/* 9.50: Zahnrad B – Linie, 8 weiche Zähne */;button.setAttribute('aria-label',button.getAttribute('aria-label')||button.title||'Auswahl bearbeiten')}
   button.onclick=()=>{navigationUsed=true;navigationLevel=Infinity;if(gear)navigationSetOpen(false);if(button.matches('.rename-row-button,.add-subject-button'))selectView('noten');classroomSend(classroomNotes,{type:'classroom:navigation-click',row:row.rowIndex,index:Number(button.dataset.navIndex)});/* 12.71: im Unterricht – nach der Klassenwahl gleich zur Stunde, Menü zuklappen */if(button.dataset.classId&&document.querySelector('[data-view][aria-selected="true"]')?.dataset.view==='unterricht')setTimeout(()=>navigationSetOpen(false),120);if(typeof classroomRequestRosters==='function')setTimeout(classroomRequestRosters,150)}});
  clone.classList.add('compact-navigation-row');navigationFlyout.append(clone);
 });
 navigationSetOpen(navigationOpen);
}
function scheduleCompactNavigation(){if(navigationRefresh)return;navigationRefresh=setTimeout(()=>{navigationRefresh=0;renderCompactNavigation()},0)}
function openCompleteNavigation(){navigationUsed=true;navigationLevel=Infinity;navigationSetOpen(true);renderCompactNavigation()}
// Zweiter Klick (oder Enter) auf die kompakte Leiste klappt das geöffnete Menü wieder ein.
navigationBar.addEventListener('click',()=>{if(navigationOpen){navigationUsed=true;navigationSetOpen(false);return}openCompleteNavigation()});
navigationBar.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();if(navigationOpen){navigationUsed=true;navigationSetOpen(false)}else openCompleteNavigation()}});
navigationFlyout.addEventListener('click',event=>{if(!event.target.closest('button,input,select,textarea,a,label,[role="tab"]')){navigationUsed=true;navigationSetOpen(false)}});
compactNavigation.addEventListener('pointerleave',event=>{if(event.pointerType!=='touch'&&navigationUsed)navigationSetOpen(false)});
function navigationOutside(event){if(event.target===navigationBackdrop)return;if(!compactNavigation.contains(event.target)&&navigationUsed)navigationSetOpen(false)}
document.addEventListener('pointerdown',navigationOutside,true);
document.addEventListener('keydown',event=>{if(event.key==='Escape'){navigationUsed=true;navigationSetOpen(false)}});
new MutationObserver(scheduleCompactNavigation).observe(document.querySelector('[role=tablist]')||document.body,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
function requestCompactNavigation(){classroomSend(classroomNotes,{type:'classroom:navigation-request'})}
classroomNotes.addEventListener('load',requestCompactNavigation);requestCompactNavigation();
window.addEventListener('message',event=>{
 const fromFrame=event.source===classroomNotes.contentWindow||event.source===classroomSeats.contentWindow;if(!fromFrame)return;
 if(event.data?.type==='classroom:navigation'&&event.source===classroomNotes.contentWindow){navigationSnapshot=event.data.snapshot;scheduleCompactNavigation()}
 else if(event.data?.type==='classroom:frame-pointerdown'&&navigationUsed)navigationSetOpen(false);
 else if(event.data?.type==='classroom:noten-ready')requestCompactNavigation();
});

// Schuljahr im Header: aus Halbjahres-/Quartalsbeginn (Noten-Manager), sonst aus dem heutigen Datum (Wechsel zum 1. August).
(()=>{
 const el=document.querySelector('[data-school-year]');if(!el)return;
 // Dezent ganz rechts in der kompakten Navigationsleiste, senkrecht mittig. Die Leiste wird bei jeder Auswahl neu aufgebaut,
 // deshalb wird das Schuljahr danach wieder angehängt. Bei Platzmangel erst gekürzt („2026/27“), dann ausgeblendet.
 const bar=document.querySelector('.compact-navigation-bar');let full='',short='';
 function fit(){if(!bar||el.hidden||!full)return;el.textContent=full;el.style.display='';if(bar.scrollWidth>bar.clientWidth+1){el.textContent=short;if(bar.scrollWidth>bar.clientWidth+1)el.style.display='none'}}
 function place(){if(bar.lastElementChild!==el)bar.append(el);fit()}
 if(bar){new MutationObserver(()=>{if(bar.lastElementChild!==el)place()}).observe(bar,{childList:true});addEventListener('resize',fit);bar.append(el)}
 function startYear(){
  const today=new Date().toISOString().slice(0,10),dates=[];
  try{const periods=JSON.parse(localStorage.getItem('notenrechner-period-dates')||'{}');for(const p of Object.values(periods))for(const v of Object.values(p||{}))if(/^\d{4}-\d{2}-\d{2}$/.test(v))dates.push(v)}catch{}
  try{const bounds=JSON.parse(localStorage.getItem('notenrechner-quarter-boundaries')||'{}');for(const v of Object.values(bounds))if(/^\d{4}-\d{2}-\d{2}$/.test(v))dates.push(v)}catch{}
  const past=dates.filter(d=>d<=today).sort(),ref=past.at(-1)||dates.sort()[0]||today;
  const year=Number(ref.slice(0,4)),month=Number(ref.slice(5,7)),computed=month>=8?year:year-1;/* Nach „Schuljahr abschließen“ gilt mindestens das neue Schuljahr. */let manual=0;try{manual=Number(localStorage.getItem('notenrechner-schuljahr-v1'))||0}catch{}return Math.max(computed,manual);
 }
 function update(){const y=startYear();full='Schuljahr '+y+'/'+String(y+1).slice(2);short=y+'/'+String(y+1).slice(2);el.textContent=full;el.title='Schuljahr '+y+'/'+(y+1)+' – ermittelt aus Halbjahres- und Quartalsbeginn im Noten-Manager';el.hidden=false;fit()}
 update();window.addEventListener('storage',update);window.addEventListener('message',e=>{if(e.data?.type==='classroom:rosters'||e.data?.type==='classroom:noten-ready')update()});setInterval(update,60000);
})();

// Präsentieren (aus dem Unterrichts-Manager): Kopfzeile auf Logo und Titel reduzieren, Noten-Manager sperren.
(()=>{
 const style=document.createElement('style');style.textContent='.classroom-beamer-active .module-tabs,.classroom-beamer-active .classroom-global-actions,.classroom-beamer-active .compact-navigation,.classroom-beamer-active .compact-navigation-backdrop,.classroom-beamer-active .classroom-safari-hint{display:none!important}.classroom-beamer-active .app-header{justify-content:flex-start}';
 document.head.append(style);
 window.addEventListener('message',e=>{if(e.data?.type!=='classroom:beamer')return;const frame=document.getElementById('view-sitzplan');if(frame&&e.source!==frame.contentWindow)return;document.documentElement.classList.toggle('classroom-beamer-active',!!e.data.on);if(e.data.on&&typeof selectView==='function'&&document.querySelector('[data-view="noten"][aria-selected="true"]'))selectView('sitzplan')});
 document.addEventListener('click',e=>{if(document.documentElement.classList.contains('classroom-beamer-active')&&e.target.closest?.('[data-view="noten"]')){e.preventDefault();e.stopImmediatePropagation()}},true);
})();

// „Daten prüfen“ im Backup-Dialog: Prüfbericht aus dem Noten-Manager anzeigen.
(()=>{
 const dialog=document.querySelector('.classroom-backup-dialog');if(!dialog)return;
 const row=document.createElement('div');row.className='classroom-data-check';
 row.innerHTML='<button type="button" class="classroom-data-check-button">Daten prüfen</button><span>Findet doppelte Bereiche, verwaiste Seiten, Zeilen ohne Namen und doppelte Namen – und behebt, was eindeutig ist.</span>';
 const actions=dialog.querySelector('.classroom-dialog-actions');(actions||dialog).before(row);
 const style=document.createElement('style');style.textContent='.classroom-data-check{display:flex;align-items:center;gap:12px;margin:18px 0 0;padding:12px 14px;border:1px solid #dce3ef;border-radius:12px;background:#f8fafd}.classroom-data-check span{font-size:.84rem;color:#66758a;line-height:1.4}.classroom-data-check button{flex:none;white-space:nowrap}';document.head.append(style);
 row.querySelector('button').onclick=async()=>{
  const button=row.querySelector('button');button.disabled=true;button.textContent='Prüfe …';
  try{
   const {report}=await classroomCall(classroomNotes,'classroom:check-data');
   const lines=[];
   if(report.fixed.length)lines.push('Automatisch behoben:\n'+report.fixed.map(t=>'• '+t).join('\n'));
   if(report.hints.length)lines.push('Bitte prüfen:\n'+report.hints.map(t=>'• '+t).join('\n'));
   if(!lines.length)lines.push('Alles in Ordnung – keine Unstimmigkeiten gefunden.');
   if(report.fixed.length){classroomRequestRosters?.();requestCompactNavigation?.()}
   await classroomAlert(lines.join('\n\n'));
  }catch(error){await classroomAlert('Die Prüfung konnte nicht durchgeführt werden: '+error.message)}
  finally{button.disabled=false;button.textContent='Daten prüfen'}
 };
})();
;

/* ==== backup-merge.js ==== */
/* 9.89: Backups zusammenführen statt ersetzen.
   1) Änderungsprotokoll: Für jeden gespeicherten Wert (Pfad bis zum einzelnen Eintrag) merkt sich die App, wann er zuletzt
      geändert oder gelöscht wurde. Es liegt in IndexedDB und reist im Backup mit („journal“); Einträge älter als 90 Tage entfallen.
   2) Beim Laden eines Backups vergleicht die App beide Stände Eintrag für Eintrag: Nur auf einer Seite vorhandene Einträge bleiben
      erhalten (außer die andere Seite hat sie nachweislich später gelöscht), bei Abweichungen gilt der neuere Wert. Ohne Zeitangabe
      (Änderungen vor 9.89) entscheidest du, ob das Backup oder dieses Gerät gilt. */
(()=>{
 const SEP='\u001f',MODEL='classroom-manager-common-v2',KEEP_DAYS=90;
 const tracked=k=>typeof k==='string'&&(k.startsWith('notenrechner-')||k.startsWith('sitzplan_')||k.startsWith('classroom-manager-linked-classes-')||k===MODEL);
 // Reine Ansichtszustände: immer die dieses Geräts, nicht gezählt.
 const UI=new Set(['notenrechner-letzte-ansicht-v1','notenrechner-aktives-fach-v1','sitzplan_aktuelle_klasse','notenrechner-last-inputs-v1','notenrechner-last-preferences-v1','sitzplan_selected_versions_v1']);
 const now=()=>Math.floor(Date.now()/1000);
 const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const isIdArr=v=>Array.isArray(v)&&v.length>0&&v.every(e=>isObj(e)&&typeof e.id==='string')&&new Set(v.map(e=>e.id)).size===v.length;
 const parse=(k,s)=>{if(s==null)return undefined;if(k==='notenrechner-aktives-fach-v1'||k==='sitzplan_aktuelle_klasse')return s;try{return JSON.parse(s)}catch{return s}};
 // Blätter eines Werts: Pfad → JSON (Listen ohne IDs gelten als ein Eintrag)
 function flat(v,p,out){if(isObj(v)){const ks=Object.keys(v);if(!ks.length)out.set(p,'{}');for(const k of ks)flat(v[k],p+SEP+k,out)}else if(isIdArr(v)){for(const e of v)flat(e,p+SEP+'#'+e.id,out)}else out.set(p,JSON.stringify(v===undefined?null:v));return out}

 /* ---------- Protokoll (IndexedDB) ---------- */
 let J={v:1,e:{}},ready=false,saveT=0;
 const db=()=>new Promise((res,rej)=>{const r=indexedDB.open('classroom-manager-journal',1);r.onupgradeneeded=()=>r.result.createObjectStore('j');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 async function idb(value){const d=await db();try{return await new Promise((res,rej)=>{const tx=d.transaction('j',value===undefined?'readonly':'readwrite'),st=tx.objectStore('j');let out;const r=value===undefined?st.get('journal'):st.put(value,'journal');r.onsuccess=()=>{out=r.result};tx.oncomplete=()=>res(out);tx.onerror=()=>rej(tx.error)})}finally{d.close()}}
 function prune(j){const min=now()-KEEP_DAYS*86400,e={};for(const [p,x] of Object.entries(j?.e||{}))if(Array.isArray(x)&&x[0]>=min)e[p]=x;return {v:1,e}}
 let restoreJ=null;
 async function save(){clearTimeout(saveT);saveT=0;if(restoreJ)return;try{J=prune(J);await idb(J)}catch(e){window.classroomLogError?.('Änderungsprotokoll: Speichern nicht möglich ('+e.message+')','backup-merge.js')}}
 const later=()=>{clearTimeout(saveT);saveT=setTimeout(save,1500)};
 const loaded=idb().then(v=>{if(v&&v.e)J={v:1,e:{...v.e,...J.e}};ready=true}).catch(()=>{ready=true});
 let paused=false;const pending=new Map();let procT=0;
 /* 9.93: Bezugsstand je Schlüssel. Safari meldet Änderungen aus den eingebetteten Fenstern nicht zuverlässig als „storage“-Ereignis –
    deshalb vergleicht die App zusätzlich alle 2 Sekunden selbst (nur Textvergleich; zerlegt wird nur, was sich geändert hat). */
 const snap=new Map();
 function keys(){const out=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(tracked(k))out.push(k)}return out}
 try{for(const k of keys())snap.set(k,localStorage.getItem(k))}catch{}
 function scan(){if(paused)return;try{const seen=new Set();for(const k of keys()){seen.add(k);const v=localStorage.getItem(k);if(snap.get(k)!==v)queue(k,snap.has(k)?snap.get(k):null,v)}for(const k of [...snap.keys()])if(!seen.has(k))queue(k,snap.get(k),null)}catch{}}
 /* 12.55: Schreibzugriffe der eingebetteten Fenster (Noten, Sitzplan) direkt melden lassen, statt alle 2 Sekunden den ganzen Datenbestand
    zu lesen und zu vergleichen. Gelesen wird immer über dieses Fenster – genau wie beim Vergleich. Ein seltener Vergleich bleibt als Sicherheitsnetz. */
 function hookFrame(f){let w;try{w=f.contentWindow;if(!w||!w.Storage)return;const P=w.Storage.prototype;if(P.__cmJournal)return;P.__cmJournal=true;const set=P.setItem,rem=P.removeItem;
  P.setItem=function(k,v){if(this!==w.localStorage||!tracked(k)||paused)return set.call(this,k,v);const r=set.call(this,k,v);try{queue(k,null,localStorage.getItem(k))}catch{}return r};
  P.removeItem=function(k){if(this!==w.localStorage||!tracked(k)||paused)return rem.call(this,k);const r=rem.call(this,k);try{queue(k,null,null)}catch{}return r}}catch{}}
 const frames=()=>{for(const f of document.querySelectorAll('iframe'))if(!f.__cmJ){f.__cmJ=true;f.addEventListener('load',()=>{hookFrame(f);scan()});hookFrame(f)}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',frames,{once:true});else frames();
 setInterval(()=>{if(!document.hidden){frames();scan()}},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)scan()});document.addEventListener('visibilitychange',()=>{if(document.hidden){scan();if(pending.size)process();save()}});
 function queue(k,oldV,newV){if(paused||!tracked(k))return;if(snap.has(k)||oldV==null)oldV=snap.has(k)?snap.get(k):oldV;if(newV==null)snap.delete(k);else snap.set(k,newV);if(oldV===newV)return;const q=pending.get(k);if(q)q.now=newV;else pending.set(k,{old:oldV,now:newV});clearTimeout(procT);procT=setTimeout(process,700)}
 /* 12.53: statt beide Stände vollständig in Pfade zu zerlegen, werden sie parallel durchlaufen – Pfade entstehen nur für geänderte Einträge.
    Der zuletzt gelesene Stand je Schlüssel wird behalten, damit er beim nächsten Speichern nicht erneut gelesen werden muss. Ergebnis wie bisher. */
 const kind=v=>isObj(v)?(Object.keys(v).length?'o':'e'):isIdArr(v)?'i':'l';
 const leafStr=v=>JSON.stringify(v===undefined?null:v);
 function diff(a,b,p,mark){const ka=kind(a),kb=kind(b);
  if(ka==='l'&&kb==='l'){if(a===b&&(a===null||typeof a!=='object'))return;const sb=leafStr(b);if(leafStr(a)!==sb)mark(p,0);return}
  if(ka==='e'&&kb==='e')return;
  if(ka==='o'&&kb==='o'){for(const k in a)if(Object.prototype.hasOwnProperty.call(a,k)){if(Object.prototype.hasOwnProperty.call(b,k))diff(a[k],b[k],p+SEP+k,mark);else for(const q of flat(a[k],p+SEP+k,new Map()).keys())mark(q,1)}
   for(const k in b)if(Object.prototype.hasOwnProperty.call(b,k)&&!Object.prototype.hasOwnProperty.call(a,k))for(const q of flat(b[k],p+SEP+k,new Map()).keys())mark(q,0);return}
  if(ka==='i'&&kb==='i'){const ia=new Map(a.map(e=>[e.id,e])),ib=new Map(b.map(e=>[e.id,e]));for(const [id,e] of ia){const q=p+SEP+'#'+id;if(ib.has(id))diff(e,ib.get(id),q,mark);else for(const r of flat(e,q,new Map()).keys())mark(r,1)}
   for(const [id,e] of ib)if(!ia.has(id))for(const r of flat(e,p+SEP+'#'+id,new Map()).keys())mark(r,0);return}
  /* Art gewechselt (z. B. Liste ↔ Objekt): wie früher vollständig vergleichen */
  const A=flat(a,p,new Map()),B=flat(b,p,new Map());for(const [q,v] of B)if(A.get(q)!==v)mark(q,0);for(const q of A.keys())if(!B.has(q))mark(q,1)}
 const lastParsed=new Map();
 function process(){const t=now(),mark=(p,d)=>{J.e[p]=[t,d]};for(const [k,{old,now:nv}] of pending){if(old===nv)continue;
   const c=lastParsed.get(k),a=old==null?undefined:(c&&c.s===old?c.v:parse(k,old)),b=nv==null?undefined:parse(k,nv);
   if(old==null){if(nv!=null)for(const p of flat(b,k,new Map()).keys())mark(p,0)}else if(nv==null){for(const p of flat(a,k,new Map()).keys())mark(p,1)}else diff(a,b,k,mark);
   if(nv==null)lastParsed.delete(k);else lastParsed.set(k,{s:nv,v:b})}
  pending.clear();later()}
 window.__cmJournalDiff=(k,o,n)=>{const out=new Map(),mark=(p,d)=>out.set(p,d);diff(parse(k,o),parse(k,n),k,mark);return out};
 // Änderungen aus Noten- und Unterrichts-Manager (eigene Fenster) melden sich als „storage“-Ereignis …
 window.addEventListener('storage',e=>{if(e.storageArea===localStorage&&e.key)queue(e.key,e.oldValue,e.newValue)});
 // … Änderungen dieses Fensters (Klassenlisten) direkt.
 {const P=Storage.prototype,set=P.setItem,rem=P.removeItem;
  P.setItem=function(k,v){if(this!==localStorage||!tracked(k)||paused)return set.call(this,k,v);const old=this.getItem(k);const r=set.call(this,k,v);queue(k,old,String(v));return r};
  P.removeItem=function(k){if(this!==localStorage||!tracked(k)||paused)return rem.call(this,k);const old=this.getItem(k);const r=rem.call(this,k);if(old!==null)queue(k,old,null);return r}}
 window.addEventListener('pagehide',()=>{scan();if(pending.size)process();if(saveT)save()});

 /* ---------- Zusammenführen ---------- */
 function index(j){const keys=Object.keys(j?.e||{}).sort();return {e:j?.e||{},keys}}
 function lower(keys,p){let lo=0,hi=keys.length;while(lo<hi){const m=(lo+hi)>>1;if(keys[m]<p)lo=m+1;else hi=m}return lo}
 // höchste Zeit unter einem Pfad (del=0: geändert/angelegt, del=1: gelöscht)
 function under(ix,p,del){let best=0;const x=ix.e[p];if(x&&x[1]===del)best=x[0];const pre=p+SEP;for(let i=lower(ix.keys,pre);i<ix.keys.length&&ix.keys[i].startsWith(pre);i++){const y=ix.e[ix.keys[i]];if(y[1]===del&&y[0]>best)best=y[0]}return best}
 const SYNC='classroom-manager-last-backup-restore';
 /* 1.634: eigene Änderungen auf diesem Gerät seit dem letzten Laden eines Backups – ohne das, was die App beim Öffnen selbst anlegt */
 function since(){let t=0;try{t=Number(localStorage.getItem(SYNC)||0)}catch{}return t}
 function ownChanges(t){try{scan();if(pending.size)process()}catch{}let D={};try{D=JSON.parse(localStorage.getItem('sitzplan_dated_layouts_v1')||'{}')||{}}catch{}const out={};
  for(const [path,[ts]] of Object.entries(J.e||{})){if(ts*1000<=t)continue;const q=path.split(SEP);if(UI.has(q[0])||q.includes('usedByDate'))continue;
   if(q[0]==='sitzplan_dated_layouts_v1'&&q[3]&&q[3][0]==='#'){const v=(D[q[1]]?.[q[2]]||[]).find(x=>x&&x.id===q[3].slice(1));if(v&&v.auto)continue}
   const ar=area(path);out[ar]=(out[ar]||0)+1}return out}
 window.classroomOwnChanges=()=>{const t=since();return t?ownChanges(t):null};
 /* 1.639: Änderungen seit einem Zeitpunkt (für die Backup-Erinnerung) */window.classroomChangesSince=t=>{try{return Object.values(ownChanges(Number(t)||0)).reduce((x,y)=>x+y,0)}catch{return 0}};
 const AREAS=['Bewertungen','Hausaufgaben & Material','Anwesenheit','Klassenlisten','Sitzplan','iPad-Tests','Einstellungen'];
 function area(p){const s=p.split(SEP),k=s[0];if(k==='classroom-vocab-tests-v1')return 'iPad-Tests';if(k.startsWith('sitzplan_')||k.startsWith('classroom-manager-linked'))return 'Sitzplan';
  if(s.includes('attendance'))return 'Anwesenheit';if(s.some(x=>/^(assignments|homework|material)/i.test(x)))return 'Hausaufgaben & Material';
  if(s.some(x=>/^(grades|rawScores|tendencyGrades|reviews|testGroups|participation|ratings)$/.test(x)))return 'Bewertungen';
  if(k===MODEL&&s.some(x=>/^(students|classes)$/.test(x)))return 'Klassenlisten';return 'Einstellungen'}
 const leaves=(v,p)=>flat(v,p,new Map()).size;
 /* 9.90: Spalten mit Datum (Mitarbeit, Hausaufgaben, Material) legt jedes Gerät mit eigener ID an. Gleiches Datum = dieselbe Spalte:
    die Einträge des Backups werden der Spalte dieses Geräts zugeordnet; schon doppelte Spalten (aus 9.89) werden zusammengelegt, wenn sich ihre Einträge nicht überschneiden. */
 const COLS=['tasks','assignments'];
 const sameName=(x,y)=>!x.name||!y.name||String(x.name).trim()===String(y.name).trim();
 function renameIn(obj,from,to){for(const st of obj.students||[])for(const v of Object.values(st||{}))if(isObj(v)&&from in v){if(!(to in v))v[to]=v[from];delete v[from]}}
 function hasVal(obj,id){return (obj.students||[]).map(st=>Object.values(st||{}).some(v=>isObj(v)&&v[id]!==undefined&&v[id]!==''&&v[id]!==null))}
 function unify(a,b,p,ix){for(const f of COLS){const A=a[f],Bv=b[f];if(!Array.isArray(A)||!Array.isArray(Bv)||!Array.isArray(b.students))continue;const aIds=new Set(A.map(t=>t?.id)),bIds=new Set(Bv.map(t=>t?.id)),used=new Set();
   for(const bt of Bv){if(!bt?.id||!bt.date||aIds.has(bt.id))continue;const lt=A.find(t=>t?.id&&t.date===bt.date&&!bIds.has(t.id)&&!used.has(t.id)&&sameName(t,bt));if(!lt)continue;used.add(lt.id);const from=bt.id;bt.id=lt.id;renameIn(b,from,lt.id);
    remapJ(ix,p,from,lt.id)}}
  /* Einmal-Bereiche je Halbjahr (Halbjahresnote, Quartalsnote, Tests …) entstehen auf jedem Gerät mit eigener ID */
  if(Array.isArray(a.examGroups)&&Array.isArray(b.examGroups)){const aIds=new Set(a.examGroups.map(g=>g?.id));for(const bg of b.examGroups){if(!bg?.id||aIds.has(bg.id)||!SINGLE.has(bg.type))continue;const same=x=>x?.type===bg.type&&(x.halfYearId??'')===(bg.halfYearId??'');const la=a.examGroups.filter(same),lb=b.examGroups.filter(same);if(la.length!==1||lb.length!==1||b.examGroups.some(x=>x?.id===la[0].id))continue;const from=bg.id;bg.id=la[0].id;remapJ(ix,p,from,bg.id)}}}

 const SINGLE=new Set(['semester','quarterSummary','tests','schoolYear','halfYear']);
 function remapJ(ix,p,from,to){const pre=p+SEP,e=ix.e,np=p.split(SEP).length;let ch=false;for(const k of ix.keys){if(!k.startsWith(pre))continue;const seg=k.split(SEP);let hit=false;for(let q=np;q<seg.length;q++){if(seg[q]===from){seg[q]=to;hit=true}else if(seg[q]==='#'+from){seg[q]='#'+to;hit=true}}if(!hit)continue;const n=seg.join(SEP);if(!e[n]||e[k][0]>e[n][0])e[n]=e[k];delete e[k];ch=true}if(ch)ix.keys=Object.keys(e).sort()}
 // Gewichte wie in der App: feste (bearbeitete) bleiben, der Rest wird gleichmäßig verteilt – nötig, wenn Spalten von zwei Geräten zusammenkommen.
 function reweigh(o){const t=o.tasks;if(!Array.isArray(t)||!t.length||!t.every(x=>isObj(x)&&'weight' in x&&x.date))return;const ed=t.filter(x=>x.weightEdited),free=t.filter(x=>!x.weightEdited);if(!free.length||ed.some(x=>!(Number(x.weight)>=0&&Number(x.weight)<=100)))return;
  const sum=t.reduce((s,x)=>s+(Number(x.weight)||0),0);if(Math.abs(sum-100)<.05)return;const rest=1000-ed.reduce((s,x)=>s+Math.round(Number(x.weight)*10),0);if(rest<0)return;const base=Math.floor(rest/free.length);let extra=rest-base*free.length;for(const x of free){x.weight=(base+(extra>0?1:0))/10;if(extra>0)extra--}}
 function collapse(o){for(const f of COLS){const arr=o[f];if(!Array.isArray(arr)||!Array.isArray(o.students))continue;const by=new Map();for(const t of arr)if(t?.id&&t.date){if(!by.has(t.date))by.set(t.date,[]);by.get(t.date).push(t)}
   for(const g of by.values()){if(g.length<2||!g.every(t=>sameName(t,g[0])))continue;const vals=g.map(t=>hasVal(o,t.id));if(vals[0].some((_,i)=>vals.filter(v=>v[i]).length>1))continue;
    const keep=g[0];for(const t of g.slice(1)){renameIn(o,t.id,keep.id);if(!keep.name&&t.name)keep.name=t.name;o[f]=o[f].filter(x=>x!==t)}}}}
 function merge(local,incoming,prefer){incoming=structuredClone(incoming);
  const A=index(local.journal),B=index(incoming.journal),st={neu:{},nurHier:{},geloescht:{},neuerBackup:0,neuerHier:0,offen:0,offenBackup:0},add=(o,p,n)=>{const a=area(p);o[a]=(o[a]||0)+n;if((st.samples??=[]).length<30)st.samples.push(p.split(SEP).map(x=>x.slice(0,24)).join(' › '))};
  function only(v,p,side){// side 'A': nur hier, 'B': nur im Backup
   const mine=side==='A'?A:B,other=side==='A'?B:A,tomb=under(other,p,1),live=under(mine,p,0);
   if(tomb&&tomb>live){add(st.geloescht,p,leaves(v,p));return undefined}
   add(side==='A'?st.nurHier:st.neu,p,leaves(v,p));return v}
  function m(a,b,p){
   if(a===undefined&&b===undefined)return undefined;if(a===undefined)return only(b,p,'B');if(b===undefined)return only(a,p,'A');
   if(isObj(a)&&isObj(b)){if(COLS.some(f=>Array.isArray(a[f])&&Array.isArray(b[f]))||Array.isArray(a.examGroups)&&Array.isArray(b.examGroups))unify(a,b,p,B);const out={};for(const k of Object.keys(a)){const v=m(a[k],b[k],p+SEP+k);if(v!==undefined)out[k]=v}for(const k of Object.keys(b))if(!(k in a)){const v=m(undefined,b[k],p+SEP+k);if(v!==undefined)out[k]=v}if(COLS.some(f=>Array.isArray(out[f]))){collapse(out);if(Array.isArray(out.tasks))reweigh(out)/* 10.03: immer prüfen – reweigh ändert nur, wenn die Anteile nicht 100 % ergeben */}return out}
   if((isIdArr(a)||Array.isArray(a)&&!a.length)&&(isIdArr(b)||Array.isArray(b)&&!b.length)&&(a.length||b.length)){const bm=new Map(b.map(e=>[e.id,e])),out=[];
    for(const e of a){const v=m(e,bm.get(e.id),p+SEP+'#'+e.id);if(v!==undefined)out.push(v)}const ids=new Set(a.map(e=>e.id));
    for(const e of b)if(!ids.has(e.id)){const v=m(undefined,e,p+SEP+'#'+e.id);if(v!==undefined)out.push(v)}return out}
   const sa=JSON.stringify(a),sb=JSON.stringify(b);if(sa===sb)return a;
   const ta=under(A,p,0),tb=under(B,p,0),n=Math.max(1,Math.min(leaves(a,p),leaves(b,p)));
   if(ta>tb){st.neuerHier+=n;return a}if(tb>ta){st.neuerBackup+=n;return b}
   st.offen+=n;return prefer==='local'?a:(st.offenBackup+=n,b)}
  const out={...incoming,createdAt:new Date().toISOString(),notes:{},seats:{}};
  for(const part of ['notes','seats']){const L=local[part]||{},I=incoming[part]||{};for(const k of new Set([...Object.keys(L),...Object.keys(I)])){
   if(UI.has(k)){if(k in L)out[part][k]=L[k];else out[part][k]=I[k];continue}
   const v=m(parse(k,L[k]),parse(k,I[k]),k);if(v!==undefined)out[part][k]=typeof v==='string'&&(k==='notenrechner-aktives-fach-v1'||k==='sitzplan_aktuelle_klasse')?v:JSON.stringify(v)}}
  /* 12.86: Gewählte Sitzplan-Version je Klasse/Raum: die Auswahl, die auf den neueren gespeicherten Sitzplan zeigt, gilt –
     sonst bliebe nach dem Zusammenführen der ältere Plan dieses Geräts sichtbar, obwohl der neuere des anderen Geräts übernommen wurde. */
  {const SK='sitzplan_selected_versions_v1',DK='sitzplan_dated_layouts_v1',pj=s=>{try{return JSON.parse(s||'{}')||{}}catch{return {}}};
   const sl=pj(local.seats?.[SK]),si=pj(incoming.seats?.[SK]),days=pj(out.seats[DK]);
   if(Object.keys(si).length){const stamp=(c,sel)=>{if(!sel?.date||!sel.id)return -1;const arr=days[c]?.[sel.date];const v=Array.isArray(arr)?arr.find(x=>x?.id===sel.id):null;if(!v)return -1;
     const t=Number.isFinite(v.createdAt)?v.createdAt:/^\d{2}:\d{2}$/.test(v.time||'')?new Date(sel.date+'T'+v.time+':00').getTime():new Date(sel.date+'T00:00:00').getTime();return Number.isFinite(t)?t:0};
    const res={...sl};for(const [c,sel] of Object.entries(si)){const ti=stamp(c,sel),tl=stamp(c,sl[c]);if(ti>tl)res[c]=sel}
    out.seats[SK]=JSON.stringify(res)}}
  out.model=m(local.model,incoming.model,MODEL)||local.model;
  /* 14.59: Zusatzdaten (iPad-Tests, Elternsprechtag, Ergebnisse der Lerneinheiten …) zusammenführen statt vom Backup überschreiben –
     sonst verschwanden iPad-Tests, die nur auf diesem Gerät angelegt waren. iPad-Tests: alle aus beiden Ständen; gibt es denselben Test
     auf beiden Seiten, gilt der mit mehr Abgaben (sonst der neuere), fehlende Abgaben kommen vom anderen dazu. Übrige Zusatzdaten: was nur
     auf einer Seite steht, bleibt; Abweichungen ohne Zeitangabe nach Wahl (Backup oder dieses Gerät). */
  {const XL=local.extras||{},XI=incoming.extras||{},X={},pj=v=>{try{return JSON.parse(v)}catch{return undefined}},VT='classroom-vocab-tests-v1';
   const u=(a,b)=>{if(a===undefined)return b;if(b===undefined)return a;if(JSON.stringify(a)===JSON.stringify(b))return a;if(isObj(a)&&isObj(b)){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=u(a[k],b[k]);return o}st.offen++;return prefer==='local'?a:(st.offenBackup++,b)};
   const ns=t=>Object.keys(t?.subs||{}).length,tm=t=>Number(t?.updated||t?.created||0);
   for(const k of new Set([...Object.keys(XL),...Object.keys(XI)])){const a=XL[k],b=XI[k];if(a==null||b==null||a===b){X[k]=a??b;continue}const A1=pj(a),B1=pj(b);if(A1===undefined||B1===undefined){X[k]=prefer==='local'?a:b;continue}
    if(k===VT&&isObj(A1)&&isObj(B1)){/* 15.58: anderswo gelöschte Tests (ohne neuere Abgaben) entfernen */const TB={},tl=pj(XL['classroom-vt-deleted-v1'])||{},ti=pj(XI['classroom-vt-deleted-v1'])||{};for(const [id,v] of [...Object.entries(tl),...Object.entries(ti)])TB[id]=Math.max(TB[id]||0,+v||0);const lastSub=t=>Math.max(0,...Object.values(t?.subs||{}).map(x=>+(x?.ts||0)||Date.parse(x?.ts||'')||0));const o={...A1};for(const [id,t] of Object.entries(B1)){const l=o[id];if(!l){o[id]=t;if(t)add(st.neu,VT,1);continue}if(!t)continue;const base=ns(t)>ns(l)?t:ns(t)<ns(l)?l:tm(t)>tm(l)?t:l,oth=base===t?l:t;o[id]={...base,subs:{...(oth.subs||{}),...(base.subs||{})},done:base.done||oth.done}}
     for(const id of Object.keys(o))if(TB[id]&&lastSub(o[id])<TB[id]){delete o[id];add(st.geloescht,VT,1)}
     for(const id of Object.keys(A1))if(!(id in B1)&&id in o)add(st.nurHier,VT,1);X[k]=JSON.stringify(o);continue}
    X[k]=JSON.stringify(u(A1,B1))}
   out.extras=X}
  // Protokoll: je Pfad der neuere Eintrag
  const je={...A.e};for(const [p,x] of Object.entries(B.e))if(!je[p]||x[0]>je[p][0])je[p]=x;out.journal={v:1,e:je};
  st.jA=A.keys.length;st.jB=B.keys.length;return {merged:out,stats:st}}
 window.classroomMergeBackups=merge;

 /* ---------- Backup lesen/schreiben: Protokoll mitnehmen ---------- */
 if(typeof classroomBackupData==='function'){const orig=classroomBackupData;classroomBackupData=async function(...a){const d=await orig.apply(this,a);scan();if(pending.size)process();await loaded;d.journal=prune(J);return d}}
 if(typeof classroomRestoreBackup==='function'){const orig=classroomRestoreBackup;classroomRestoreBackup=async function(backup,opts){
  // Protokoll des geladenen Stands vormerken; der Speicher-Schnappschuss für „Rückgängig“ nimmt noch das bisherige mit.
  /* 1.634: Zeitpunkt des letzten Abgleichs merken (Gerätewert, reist nicht im Backup mit) */let mk0=null;try{mk0=localStorage.getItem(SYNC);localStorage.setItem(SYNC,String(Date.now()))}catch{}
  paused=true;pending.clear();clearTimeout(procT);restoreJ=prune(backup?.journal||{v:1,e:{}});const undo=async()=>{restoreJ=null;paused=false;try{if(mk0==null)localStorage.removeItem(SYNC);else localStorage.setItem(SYNC,mk0)}catch{}try{await idb(prune(J))}catch{}};
  try{await idb(restoreJ)}catch{}
  try{const r=await orig.call(this,backup,opts);if(!r)await undo();return r}catch(e){await undo();throw e}}}
 /* ---------- Dialog beim Laden einer Backup-Datei ---------- */
 const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 const list=o=>AREAS.filter(a=>o[a]).map(a=>a+' '+fmt(o[a])).join(' · ');
 const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
 function ask(stats,stamp,fresh,mine){return new Promise(resolve=>{const d=document.createElement('dialog');d.className='classroom-dialog merge-dialog';
  const row=(lab,o,extra='')=>sum(o)?`<li><span>${lab}</span><b data-no-decimal>${fmt(sum(o))}</b><small>${list(o)}${extra}</small></li>`:'';
  const s=stats,diff=s.neuerBackup+s.neuerHier+s.offen;
  d.innerHTML=`<h2>Backup laden</h2><p>Backup${stamp?' vom '+stamp:''} und dieses Gerät im Vergleich (Anzahl Einträge):</p><ul class="mg-list">${row('Im Backup neu',s.neu)}${row('Nur auf diesem Gerät',s.nurHier)}${row('Gelöscht (auf einer Seite später entfernt)',s.geloescht)}${diff?`<li><span>Abweichend</span><b data-no-decimal>${fmt(diff)}</b><small>${[s.neuerBackup&&'neuer im Backup '+fmt(s.neuerBackup),s.neuerHier&&'neuer auf diesem Gerät '+fmt(s.neuerHier),s.offen&&'ohne Zeitangabe '+fmt(s.offen)].filter(Boolean).join(' · ')}</small></li>`:''}</ul>`
   +(!s.jB?`<p class="mg-warn">Das Backup enthält noch keine Zeitangaben – es stammt von einem Gerät mit einer älteren Version (vor 9.93). Bei Abweichungen kann die App deshalb nicht erkennen, welcher Wert neuer ist. Am besten zuerst beide Geräte auf den neuesten Stand bringen.</p>`:'')+(s.offen?`<div class="mg-pref" role="radiogroup" aria-label="Abweichungen ohne Zeitangabe"><p>Bei Abweichungen ohne Zeitangabe gilt:</p><label><input type="radio" name="mgPref" value="incoming" checked><span>das Backup</span></label><label><input type="radio" name="mgPref" value="local"><span>dieses Gerät</span></label></div>`:'')
   +`<p class="mg-note"><b>Zusammenführen</b> behält alles, was nur auf einer Seite steht, und nimmt bei Abweichungen den neueren Wert. <b>Ersetzen</b> übernimmt das Backup vollständig. Beides lässt sich mit „Rückgängig“ im Backup-Fenster zurücknehmen.</p>`
   +(mine?`<p class="mg-mine">Auf <b>diesem Gerät</b> hast du seit dem letzten Abgleich (${new Date(mine.t0).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}) selbst etwas eingetragen: ${Object.entries(mine.own).map(([a,n])=>a+' '+fmt(n)).join(' · ')}. Damit das nicht verloren geht: <b>Zusammenführen</b>.</p>`:'')+(fresh?`<p class="mg-warn">Dieses Backup ist erst vor wenigen Minuten entstanden. Kommt es von dem Gerät, mit dem du zuletzt gearbeitet hast, ist <b>Ersetzen</b> richtig – dann ist hier genau derselbe Stand.</p>`:'')+`<div class="classroom-dialog-actions"><button type="button" data-a="cancel">Abbrechen</button><button type="button" data-a="replace"${fresh?' class="primary"':''}>Ersetzen</button><button type="button"${fresh?'':' class="primary"'} data-a="merge">Zusammenführen</button></div>`;
  document.body.append(d);d.addEventListener('close',()=>{d.remove();resolve(d.returnValue||null)});
  d.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;d.returnValue=a==='cancel'?'':a==='merge'?'merge:'+(d.querySelector('[name=mgPref]:checked')?.value||'incoming'):'replace';d.close(d.returnValue)});
  d.addEventListener('cancel',()=>{d.returnValue=''});d.showModal();d.querySelector('.primary').focus()})}
 if(typeof window.classroomRestoreFile==='function'){const orig=window.classroomRestoreFile;window.classroomRestoreFile=async file=>{
  const fromExcel=/\.xlsx$/i.test(file.name)||/spreadsheetml/.test(file.type);if(fromExcel&&typeof classroomBackupFromXlsx!=='function')return orig(file);
  const backup=classroomValidBackup(await (window.classroomMaybeDecrypt||(x=>x))(JSON.parse(fromExcel?await classroomBackupFromXlsx(file):window.classroomBackupFileText?await classroomBackupFileText(file):await file.text())));
  /* 1.639: Backup von einer neueren App-Version → erst aktualisieren */{const vn=t=>{const m=/(\d+)\.(\d{3})(?!\d)/.exec(String(t||''));return m?Number(m[1])*1000+Number(m[2]):0},bv=vn(backup.appVersion),mv=vn(document.querySelector('[data-app-version]')?.textContent);
   if(bv&&mv&&bv>mv){const go=await classroomConfirm('Dieses Backup stammt von Version '+backup.appVersion+', auf diesem Gerät läuft noch Version '+document.querySelector('[data-app-version]').textContent.trim()+'. Am besten zuerst die App aktualisieren und das Backup dann laden – sonst können neue Einträge fehlen.',{ok:'Jetzt aktualisieren',cancel:'Trotzdem laden'});
    if(go){try{const reg=await navigator.serviceWorker?.getRegistration();if(reg){await reg.update()}}catch{}location.reload();return false}}}
  const stamp=(()=>{const t=new Date(backup.createdAt);return isNaN(t)?'':t.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})})();
  /* 1.634: auf diesem Gerät seit dem letzten Abgleich nichts eingetragen und das Backup ist neuer → einfach ersetzen, ohne Nachfrage */
  const t0=since(),own=t0?ownChanges(t0):null,nOwn=own?Object.values(own).reduce((a,b)=>a+b,0):0,bT=new Date(backup.createdAt).getTime();
  if(t0&&!nOwn&&bT>t0)return classroomRestoreBackup(backup,{restoredLabel:(stamp?'Backup vom '+stamp:'Backup')+' (auf diesem Gerät gab es seit dem letzten Abgleich keine eigenen Änderungen – ersetzt)'});
  const local=await classroomBackupData();const probe=merge(local,backup,'incoming');const s=probe.stats;
  if(!sum(s.neu)&&!sum(s.nurHier)&&!sum(s.geloescht)&&!s.neuerBackup&&!s.neuerHier&&!s.offen){await classroomAlert('Das Backup'+(stamp?' vom '+stamp:'')+' und dieses Gerät sind auf demselben Stand. Es gibt nichts zu übernehmen.');return false}
  /* 1.634: ohne bekannten Abgleich: frisches Backup (unter 30 Min.) → „Ersetzen“ empfehlen; mit eigenen Änderungen → „Zusammenführen“ und zeigen, was hier neu ist */const choice=await ask(s,stamp,!nOwn&&Date.now()-bT<30*60*1000,nOwn?{own,t0}:null);if(!choice)return false;
  if(choice==='replace')return classroomRestoreBackup(backup,{restoredLabel:stamp?'Backup vom '+stamp:'Backup'});
  const {merged}=merge(local,backup,choice.split(':')[1]);
  return classroomRestoreBackup(classroomValidBackup(merged),{restoredLabel:'Zusammengeführt mit Backup'+(stamp?' vom '+stamp:'')})}}
 const st=document.createElement('style');st.textContent='.merge-dialog{max-width:540px;width:min(540px,calc(100vw - 24px));box-sizing:border-box;max-height:calc(100dvh - 24px);overflow:auto}@media (max-width:560px){.merge-dialog{padding:18px 16px!important}.merge-dialog .classroom-dialog-actions{display:grid!important;grid-template-columns:1fr 1fr}.merge-dialog .classroom-dialog-actions button{width:100%}.merge-dialog .classroom-dialog-actions button.primary{grid-column:1/-1}}.merge-dialog h2{margin:0 0 6px}.merge-dialog .mg-mine{margin:10px 0;padding:10px 14px;border-radius:12px;background:#eef3fa;color:#24364f;font-size:14px;line-height:1.4}.merge-dialog .mg-list{list-style:none;margin:12px 0;padding:0;border:1px solid #dbe3ef;border-radius:12px;overflow:hidden}.merge-dialog .mg-list li{display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:9px 14px;border-top:1px solid #edf1f6}.merge-dialog .mg-list li:first-child{border-top:0}.merge-dialog .mg-list b{font-size:16px}.merge-dialog .mg-list small{grid-column:1/-1;color:#66758a;font-size:12.5px}.merge-dialog .mg-pref{border:1px solid #f0d9a8;background:#fff8ea;border-radius:12px;padding:8px 14px;margin:0 0 10px}.merge-dialog .mg-pref p{margin:0 0 4px;font-size:13px;color:#8a5a12}.merge-dialog .mg-pref label{display:inline-flex!important;flex-direction:row!important;gap:8px;align-items:center;margin:4px 20px 4px 0;white-space:nowrap;font-size:15px}.merge-dialog .mg-pref input[type=radio]{flex:none;width:18px!important;height:18px!important;margin:0!important;padding:0!important}.merge-dialog .mg-note{font-size:13px;color:#66758a}.merge-dialog .mg-warn{margin:0 0 10px;padding:8px 12px;border:1px solid #f0d9a8;background:#fff8ea;border-radius:12px;font-size:13px;color:#8a5a12}.merge-dialog .classroom-dialog-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}.merge-dialog .classroom-dialog-actions button{min-height:40px;border-radius:10px;padding:0 16px;font:inherit;border:1px solid #cfd9e6;background:#fff;color:#2f5f9b;cursor:pointer}.merge-dialog .classroom-dialog-actions button.primary{background:#2f5f9b;border-color:#2f5f9b;color:#fff;font-weight:600}';document.head.append(st);
})();
;

/* ==== auto-backup.js ==== */
/* Folder access stays on this device; backup JSON remains compatible with Restore. */
(()=>{
 const section=document.createElement('fieldset');section.className='classroom-auto-backup';
 section.innerHTML='<legend>Automatische Sicherung</legend><p>Sichert 30 Minuten nach deiner letzten Eingabe, solange die App geöffnet ist (auch im Hintergrund). Die Dateinamen enthalten Datum und Uhrzeit; frühere Sicherungen bleiben erhalten.</p><div class="classroom-auto-actions"><button type="button" data-folder>Ordner auswählen</button><button type="button" data-resume hidden>Zugriff erlauben</button><button type="button" data-stop hidden>Deaktivieren</button></div><p role="status" data-status></p>';
 backupDialog.insertBefore(section,backupDialog.querySelector('.classroom-backup-format')||backupDialog.querySelector('.classroom-dialog-actions'));
 const status=section.querySelector('[data-status]'),folder=section.querySelector('[data-folder]'),resume=section.querySelector('[data-resume]'),stop=section.querySelector('[data-stop]');
 let handle=null,enabled=false,busy=false,lastContent='',lastDay='',lastSaved='';
 /* 12.88: Sicherung erst 30 Minuten nach der letzten Änderung (statt nach jeder Änderung); beim Schließen des Tabs ein letzter Versuch */
 const QUIET=30*60000;let seenContent='',changedAt=0;const hm=t=>new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
 const supported=typeof window.showDirectoryPicker==='function';
 function db(){return new Promise((resolve,reject)=>{const request=indexedDB.open('classroom-manager-auto-backup',1);request.onupgradeneeded=()=>request.result.createObjectStore('settings');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)})}
 async function setting(value){const database=await db();try{return await new Promise((resolve,reject)=>{const tx=database.transaction('settings',value===undefined?'readonly':'readwrite'),store=tx.objectStore('settings');let result;const request=value===undefined?store.get('folder'):store.put(value,'folder');request.onsuccess=()=>{result=request.result};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}finally{database.close()}}
 /* 1.639: Gerätekennung im Dateinamen – so erkennt ein anderes Gerät im selben Ordner neuere Sicherungen „von woanders“ */
 const DK='classroom-manager-last-backup-devid';function devId(){let v='';try{v=localStorage.getItem(DK)||'';if(!v){v=Math.random().toString(36).slice(2,6);localStorage.setItem(DK,v)}}catch{}return v||'x'}
 async function newer(){try{if(!handle||classroomRestoring||await handle.queryPermission({mode:'readwrite'})!=='granted')return;
   const since=Math.max(Number(localStorage.getItem('classroom-manager-last-backup-restore')||0),Number(localStorage.getItem('classroom-manager-last-backup-v1')||0)),me=devId();let best=null;
   for await(const [name,h] of handle.entries()){if(h.kind!=='file'||!/^Classroom-Manager-.*\.(html|json)$/.test(name)||name.includes('-'+me+'.'))continue;const f=await h.getFile();if(f.lastModified>since+60000&&(!best||f.lastModified>best.lastModified))best=f}
   if(!best)return;try{if(sessionStorage.getItem('cm-newer-skip')===best.name)return}catch{}
   document.querySelector('.cm-newer')?.remove();const bar=document.createElement('div');bar.className='classroom-update-banner cm-newer';bar.setAttribute('role','status');
   bar.innerHTML='<span class="cu-text"></span><span class="cu-actions"><button type="button" class="cu-now">Laden …</button><button type="button" class="cu-later">Später</button></span>';
   bar.querySelector('.cu-text').textContent='Im Sicherungsordner liegt ein neuerer Stand von einem anderen Gerät ('+new Date(best.lastModified).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+' Uhr).';
   bar.querySelector('.cu-later').onclick=()=>{try{sessionStorage.setItem('cm-newer-skip',best.name)}catch{}bar.remove()};
   bar.querySelector('.cu-now').onclick=async()=>{bar.remove();try{await window.classroomRestoreFile(best)}catch(e){classroomAlert?.('Laden nicht möglich: '+e.message)}};
   (document.querySelector('.classroom-storage-warning')||document.querySelector('.app-header'))?.after(bar)}catch{}}
 function controls(){stop.hidden=!enabled;resume.hidden=!enabled||!handle;folder.textContent=enabled?'Ordner wechseln':'Ordner auswählen'}
 async function save(force=false,flush=false){
  if(!enabled||!handle||busy||classroomRestoring)return;
  busy=true;
  try{
   if(await handle.queryPermission({mode:'readwrite'})!=='granted'){status.textContent='Sicherung pausiert. Bitte „Zugriff erlauben“ anklicken.';resume.hidden=false;return}
   resume.hidden=true;
   const data=await classroomBackupData(),content=JSON.stringify({model:data.model,notes:data.notes,seats:data.seats}),day=classroomToday();
   if(!force){if(content!==seenContent){seenContent=content;changedAt=Date.now()}
    if(content===lastContent)return;
    if(!flush&&Date.now()-changedAt<QUIET){status.textContent=`Aktiv · Ordner: ${handle.name} · Nächste Sicherung um ${hm(changedAt+QUIET)} (30 Minuten nach der letzten Eingabe)`+(lastSaved?` · Zuletzt gesichert: ${lastSaved}`:'');return}}
   classroomValidBackup(data);
   const now=new Date(),pad=value=>String(value).padStart(2,'0'),stamp=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}-${pad(now.getHours())}-${pad(now.getMinutes())}`;
   const file=await handle.getFileHandle(`Classroom-Manager-${stamp}-automatisch-${devId()}.${window.classroomBackupHtml?'html':'json'}`,{create:true}),writer=await file.createWritable();
   try{await writer.write(window.classroomBackupHtml?await window.classroomBackupHtml(data):window.classroomBackupText?await window.classroomBackupText(data):JSON.stringify(data,null,2));await writer.close();window.classroomMarkBackup?.();/* 15.55 */window.classroomBackupFlash?.('Automatisch gesichert')}catch(error){try{await writer.abort()}catch{}throw error}
   lastContent=content;seenContent=content;lastDay=day;lastSaved=new Date().toLocaleString('de-DE');
   status.textContent=`Aktiv · Ordner: ${handle.name} · Zuletzt gesichert: ${lastSaved}`;
  }catch(error){status.textContent=`Automatische Sicherung fehlgeschlagen: ${error.message}. Bitte das manuelle Backup verwenden.`}
  finally{busy=false}
 }
 folder.onclick=async()=>{
  try{
   const selected=await window.showDirectoryPicker({id:'classroom-backup',mode:'readwrite'});
   // Persist before replacing the current working configuration.
   await setting({handle:selected,enabled:true});handle=selected;enabled=true;controls();await save(true);
  }catch(error){if(error.name!=='AbortError')status.textContent=`Ordner konnte nicht eingerichtet werden: ${error.message}`}
 };
 resume.onclick=async()=>{try{if(await handle.requestPermission({mode:'readwrite'})==='granted')await save(true);else status.textContent='Kein Schreibzugriff. Automatische Sicherung bleibt pausiert.'}catch(error){status.textContent=error.message}};
 stop.onclick=async()=>{try{await setting({enabled:false});enabled=false;handle=null;lastContent='';controls();status.textContent='Automatische Sicherung deaktiviert. Vorhandene Dateien bleiben erhalten.'}catch(error){status.textContent=error.message}};
 /* Nur dort anzeigen, wo der Browser Ordnerzugriff unterstützt (Chrome/Edge auf Mac/PC). iPhone, iPad, Android und Safari blenden den Kasten aus. */
 if(!supported){section.hidden=true;section.style.display='none';section.setAttribute('aria-hidden','true');}
 if(!supported){folder.disabled=true;status.textContent='Hier nicht verfügbar. Bitte die App in Chrome oder Edge auf einem Mac/PC öffnen und Backup → Speichern verwenden.';return}
 status.textContent='Noch nicht eingerichtet. Wähle einen Sicherungsordner aus.';
 setting().then(async saved=>{if(saved?.enabled&&saved.handle){handle=saved.handle;enabled=true;controls();
  /* Beim Start: aktueller Stand gilt als Ausgangspunkt – gesichert wird erst nach der nächsten Änderung */try{const d=await classroomBackupData();lastContent=seenContent=JSON.stringify({model:d.model,notes:d.notes,seats:d.seats});lastDay=classroomToday()}catch{}
  status.textContent=`Aktiv · Ordner: ${handle.name} · Gesichert wird 30 Minuten nach der nächsten Eingabe`;setTimeout(newer,3000)}}).catch(()=>{status.textContent='Die Ordnerfreigabe konnte nicht geladen werden. Bitte einen Ordner auswählen.'});
 setInterval(()=>save(),30000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){save();newer()}});/* beim Schließen des Tabs: letzter Versuch, ungesicherte Änderungen zu schreiben */addEventListener('pagehide',()=>save(false,true));
})();
;

/* ==== backup-reminder.js ==== */
/* Schutz vor Datenverlust:
   - merkt sich, wann zuletzt ein Backup erstellt wurde (manuell, Excel oder automatisch),
   - markiert den Backup-Button dezent, wenn das letzte Backup älter als 7 Tage ist (oder noch keins existiert),
   - zeigt im Backup-Dialog, wann zuletzt gesichert wurde,
   - weist in Safari (nicht als Home-Bildschirm-App) einmalig darauf hin, dass Safari Daten nach 7 Tagen ohne Nutzung löschen kann. */
(()=>{
 const key='classroom-manager-last-backup-v1',hintKey='classroom-manager-safari-hint-v1',day=86400000,due=7;
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const hasData=()=>{try{return Object.keys(localStorage).some(k=>/^(notenrechner|sitzplan_|classroom-manager-common)/.test(k))}catch{return false}};
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const safari=/Safari\//.test(navigator.userAgent)&&!/Chrome|Chromium|CriOS|FxiOS|Edg\//.test(navigator.userAgent);
 const atRisk=safari&&!standalone&&/^https?:$/.test(location.protocol);
 function age(){const t=Number(get(key)||0);return t?Math.floor((Date.now()-t)/day):null}
 function text(){const a=age();if(a===null)return 'Noch kein Backup erstellt.';const d=new Date(Number(get(key))).toLocaleDateString('de-DE');return 'Letztes Backup: '+(a===0?'heute':a===1?'gestern':'vor '+a+' Tagen')+' ('+d+')'}
 function refresh(){
  const button=document.getElementById('classroomBackupButton');if(!button)return;const a=age(),t0=Number(get(key)||0),many=t0&&Date.now()-t0>3*3600000?(window.classroomChangesSince?.(t0)||0):0,isDue=hasData()&&(a===null||a>=due||many>=20);/* 1.639: auch nach vielen Einträgen seit dem letzten Backup (ab 20, frühestens nach 3 Stunden) */
  button.classList.toggle('backup-due',isDue);button.title=isDue?(a===null?'Noch kein Backup – jetzt sichern':many>=20&&a<due?'Seit dem letzten Backup '+many+' neue Einträge – jetzt sichern':'Letztes Backup vor '+a+' Tagen – jetzt sichern'):text();
  const dialog=document.querySelector('.classroom-backup-dialog');if(!dialog)return;let line=dialog.querySelector('.backup-last');
  if(!line){line=document.createElement('p');line.className='backup-last';(dialog.querySelector('h2+p')||dialog.querySelector('h2')).after(line)}
  line.textContent=text()+(many>=20?' · seitdem '+many+' neue Einträge':'');line.classList.toggle('is-due',isDue);
  let warn=dialog.querySelector('.backup-safari');if(atRisk&&!warn){warn=document.createElement('p');warn.className='backup-safari';warn.textContent='Hinweis: Safari kann gespeicherte Daten löschen, wenn die App 7 Tage nicht geöffnet wurde. Als App auf dem Home-Bildschirm (Teilen → „Zum Home-Bildschirm“) bzw. im Dock (Ablage → „Zum Dock hinzufügen“) gilt das nicht.';line.after(warn)}
 }
 window.classroomMarkBackup=()=>{set(key,String(Date.now()));refresh()};
 function hint(){
  if(!atRisk||get(hintKey)||!hasData())return;const bar=document.createElement('div');bar.className='classroom-safari-hint';bar.setAttribute('role','status');
  bar.innerHTML='<span><strong>Tipp:</strong> Safari kann die Daten löschen, wenn die App 7 Tage nicht geöffnet wird. Füge sie zum Home-Bildschirm bzw. Dock hinzu oder sichere regelmäßig.</span><button type="button">Verstanden</button>';
  bar.querySelector('button').onclick=()=>{set(hintKey,'1');bar.remove()};document.querySelector('.app-header')?.after(bar);
 }
 const style=document.createElement('style');style.textContent=
  '#classroomBackupButton{position:relative}#classroomBackupButton.backup-due::after{content:"";position:absolute;top:-3px;right:-3px;width:9px;height:9px;border-radius:50%;background:#e08a1e;box-shadow:0 0 0 2px #fff}'
  +'.classroom-backup-dialog .backup-last{margin:-4px 0 14px;font-size:.88rem;color:#66758a}.classroom-backup-dialog .backup-last.is-due{color:#a56522;font-weight:600}'
  +'.classroom-backup-dialog .backup-safari{margin:-6px 0 14px;padding:8px 12px;border-radius:10px;background:#fff8ef;color:#7a4b14;font-size:.84rem;line-height:1.4}'
  +'.classroom-safari-hint{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:10px 22px 0;padding:9px 14px;border:1px solid #ecd2ad;border-radius:12px;background:#fff8ef;color:#6b4513;font-size:.86rem;line-height:1.4}'
  +'.classroom-safari-hint button{flex:none;border:1px solid #d4ac7d;border-radius:9px;background:#fff;color:#87501a;padding:6px 12px;font:inherit;font-weight:600;cursor:pointer}'
  +'@media(max-width:600px){.classroom-safari-hint{margin:8px 12px 0;flex-direction:column;align-items:stretch}}';
 document.head.append(style);
 refresh();hint();setInterval(refresh,600000);
 document.addEventListener('click',e=>{if(e.target.closest?.('#classroomBackupButton'))refresh()},true);
})();
;

/* ==== backup-location.js ==== */
/* Speicherort für Backups (Backup-Dialog → „Speicherort“): Downloads · Jedes Mal fragen · Fester Ordner.
   Nur wo der Browser Datei-/Ordnerzugriff erlaubt (Chrome/Edge auf Mac/PC). Der Ordner bleibt auf diesem Gerät
   (IndexedDB); Chrome fragt höchstens einmal pro Sitzung nach der Schreiberlaubnis. */
(()=>{
 const dialog=document.querySelector('.classroom-backup-dialog');if(!dialog)return;
 const KEY='classroom-backup-location-v1',canAsk=typeof window.showSaveFilePicker==='function',canFolder=typeof window.showDirectoryPicker==='function';
 const box=document.createElement('fieldset');box.className='classroom-backup-location';
 box.innerHTML='<legend>Speicherort</legend><div class="bl-options" role="radiogroup" aria-label="Speicherort für Backups">'
  +'<label><input type="radio" name="classroomBackupLocation" value="downloads"> Downloads (wie bisher)</label>'
  +'<label><input type="radio" name="classroomBackupLocation" value="ask"> Jedes Mal fragen</label>'
  +'<label><input type="radio" name="classroomBackupLocation" value="folder"> Fester Ordner</label></div>'
  +'<div class="bl-folder" hidden><span class="bl-folder-icon" aria-hidden="true">📁</span><span class="bl-folder-name">Noch kein Ordner gewählt</span><button type="button" class="bl-change">Ändern …</button></div>'
  +'<p class="bl-note" role="status"></p>';
 dialog.insertBefore(box,dialog.querySelector('.classroom-auto-backup')||dialog.querySelector('.classroom-backup-format')||dialog.querySelector('.classroom-dialog-actions'));
 if(!canAsk&&!canFolder){box.hidden=true;box.style.display='none';window.classroomBackupLocation=null;return}
 const folderRow=box.querySelector('.bl-folder'),folderName=box.querySelector('.bl-folder-name'),note=box.querySelector('.bl-note');
 if(!canFolder)box.querySelector('input[value=folder]').closest('label').remove();
 let handle=null;
 function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('classroom-manager-backup-location',1);r.onupgradeneeded=()=>r.result.createObjectStore('settings');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
 async function store(value){const d=await db();try{return await new Promise((resolve,reject)=>{const tx=d.transaction('settings',value===undefined?'readonly':'readwrite'),s=tx.objectStore('settings');let out;const r=value===undefined?s.get('folder'):s.put(value,'folder');r.onsuccess=()=>{out=r.result};tx.oncomplete=()=>resolve(out);tx.onerror=()=>reject(tx.error)})}finally{d.close()}}
 const readMode=()=>{let m='';try{m=localStorage.getItem(KEY)||''}catch{}if(m==='folder'&&!canFolder)m='';return ['downloads','ask','folder'].includes(m)?m:(canAsk?'ask':'downloads')};
 function render(){const mode=readMode();for(const r of box.querySelectorAll('input[type=radio]'))r.checked=r.value===mode;folderRow.hidden=mode!=='folder';folderName.textContent=handle?handle.name:'Noch kein Ordner gewählt';
  box.dataset.summary=mode==='folder'?(handle?'Ordner „'+handle.name+'“':'Ordner wählen …'):mode==='ask'?'Jedes Mal fragen':'Downloads';box.dispatchEvent(new CustomEvent('classroom-backup-location',{bubbles:true}))}
 async function chooseFolder(){try{const picked=await window.showDirectoryPicker({id:'classroom-backup-target',mode:'readwrite'});handle=picked;await store({handle:picked});try{localStorage.setItem(KEY,'folder')}catch{}note.textContent='Backups werden ab jetzt im Ordner „'+picked.name+'“ gespeichert.';render();return true}catch(error){if(error.name!=='AbortError')note.textContent='Ordner konnte nicht gewählt werden: '+error.message;render();return false}}
 box.addEventListener('change',async e=>{const r=e.target.closest('input[type=radio]');if(!r)return;note.textContent='';if(r.value==='folder'&&!handle){if(!await chooseFolder()){render();return}}try{localStorage.setItem(KEY,r.value)}catch{}render()});
 box.querySelector('.bl-change').onclick=()=>chooseFolder();
 store().then(saved=>{if(saved?.handle)handle=saved.handle;render()}).catch(()=>render());render();
 // Vom Speichern-Button aufgerufen, solange der Klick noch als Nutzeraktion gilt. Liefert einen Datei-Handle oder null (= Download).
 window.classroomBackupLocation={
  mode:readMode,
  async prepare(name,kind){const mode=readMode(),xlsx=kind==='xlsx',html=kind==='html';
   if(mode==='ask'&&canAsk)return {file:await window.showSaveFilePicker({suggestedName:name,types:[xlsx?{description:'Excel-Datei',accept:{'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':['.xlsx']}}:html?{description:'Classroom-Manager-Backup',accept:{'text/html':['.html']}}:{description:'Classroom-Manager-Backup',accept:{'application/json':['.json']}}]}),where:null};
   if(mode==='folder'&&canFolder){if(!handle&&!await chooseFolder())throw Object.assign(new Error('Kein Ordner gewählt.'),{name:'AbortError'});
    let perm=await handle.queryPermission({mode:'readwrite'});if(perm!=='granted')perm=await handle.requestPermission({mode:'readwrite'});
    if(perm!=='granted')throw new Error('Kein Schreibzugriff auf den Ordner „'+handle.name+'“. Bitte erlauben oder einen anderen Speicherort wählen.');
    return {file:await handle.getFileHandle(name,{create:true}),where:handle.name}}
   return null}
 };
 const st=document.createElement('style');st.textContent='.classroom-backup-location{border:0;margin:0;padding:0}.classroom-backup-location legend{display:none}.classroom-backup-location .bl-options{display:flex;flex-direction:column;gap:8px}.classroom-backup-dialog .classroom-backup-location .bl-options label{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;width:auto!important;margin:0!important;padding:0!important;text-align:left!important;font-weight:400!important;cursor:pointer}.classroom-backup-dialog .classroom-backup-location .bl-options input[type=radio]{flex:none!important;width:18px!important;height:18px!important;min-height:0!important;margin:0!important;padding:0!important;accent-color:#2f5f9b}.classroom-backup-location .bl-folder{display:flex;align-items:center;gap:8px;margin-top:10px;padding:8px 10px 8px 12px;border:1px solid #e1e6ee;border-radius:10px;background:#fff}.classroom-backup-location .bl-folder-name{flex:1;min-width:0;color:#36557d;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.classroom-backup-location .bl-change{flex:none;height:34px!important;padding:0 12px!important}.classroom-backup-location .bl-note{margin:8px 0 0;font-size:.85rem;color:#1d6b3a}.classroom-backup-location .bl-note:empty{display:none}';document.head.append(st);
})();
;

/* ==== storage-meter.js ==== */
/* Speicheranzeige: Backup → „Speicher“ zeigt, wie voll der Browserspeicher (localStorage) ist, und ab 85 % erscheint
   oben in der App eine Warnung („Backup öffnen“ · „Später“ – blendet bis zum nächsten Start aus).
   Gezählt werden Schlüssel und Inhalte in Zeichen; die Obergrenze des Browsers wird einmal pro Sitzung ermittelt
   (kurzer Probe-Eintrag, der sofort wieder gelöscht wird). Es werden keine Inhalte gelesen oder verschickt. */
(()=>{
 if(window!==parent||window.classroomStorageMeter)return;
 const NOMINAL=5242880,PROBE='classroom-quota-probe',WARN=85,MID=70;
 let quotaCache=null;
 try{quotaCache=Number(sessionStorage.getItem('classroom-quota-v1'))||null}catch{}
 const category=k=>/^notenrechner-fachwahl-states/.test(k)?'Notenseiten der Klassen':/^sitzplan/.test(k)?'Sitzpläne':/^classroom-manager-common/.test(k)?'Klassenlisten':/^notenrechner/.test(k)?'Einstellungen des Noten-Managers':'Sonstiges';
 function used(){let total=0;const parts={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k===PROBE)continue;const n=k.length+(localStorage.getItem(k)||'').length;total+=n;const c=category(k);parts[c]=(parts[c]||0)+n}return {total,parts}}
 function probeFree(){let lo=0,hi=NOMINAL*2,best=0;try{localStorage.removeItem(PROBE)}catch{}
  while(hi-lo>4096){const mid=Math.floor((lo+hi)/2);try{localStorage.setItem(PROBE,'x'.repeat(mid));best=mid;lo=mid}catch{hi=mid}}
  try{localStorage.removeItem(PROBE)}catch{}return best+PROBE.length}
 function measure(force){const u=used();let quota=quotaCache;
  if(!quota||force){quota=u.total>NOMINAL*.4?u.total+probeFree():NOMINAL;if(quota<u.total)quota=u.total;quotaCache=quota;try{sessionStorage.setItem('classroom-quota-v1',String(quota))}catch{}}
  const pct=Math.min(100,Math.round(u.total/quota*100));return {...u,quota,pct}}
 const fmt=n=>(n/1e6).toLocaleString('de-DE',{maximumFractionDigits:1})+' Mio.';
 const color=p=>p>=WARN?'linear-gradient(90deg,#f6d36b,#e6877d)':p>=MID?'linear-gradient(90deg,#b9e08f,#f6d36b)':'#b9e08f';
 // Bereich im Backup-Dialog (backup-layout.js macht daraus einen aufklappbaren Abschnitt „Speicher“)
 const dialog=document.querySelector('.classroom-backup-dialog');
 const box=document.createElement('div');box.className='classroom-storage-meter';
 box.innerHTML='<div class="sm-pct"></div><div class="sm-bar"><div class="sm-fill"></div></div><p class="sm-text"></p><div class="sm-legend"><span><i style="background:#b9e08f"></i>bis 70 % alles gut</span><span><i style="background:#f6d36b"></i>70–85 % im Blick behalten</span><span><i style="background:#e6877d"></i>ab 85 % Warnung</span></div>';
 if(dialog){const loc=dialog.querySelector('.classroom-backup-location');if(loc)loc.after(box);else dialog.append(box)}
 const st=document.createElement('style');st.textContent='.classroom-storage-meter{padding:4px 2px}.sm-pct{font-weight:700}.sm-bar{height:12px;border-radius:6px;background:#e9edf3;overflow:hidden;margin:6px 0}.sm-fill{height:100%;border-radius:6px;transition:width .3s}.sm-text{margin:0;font-size:.85rem;color:#66758a;line-height:1.45}.sm-legend{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:8px;font-size:.78rem;color:#66758a}.sm-legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}.classroom-storage-warning{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:10px 16px 0;padding:10px 14px;border:1px solid #f1dcb4;border-radius:12px;background:#fff8ec;color:#7a5216;font-size:.92rem}.classroom-storage-warning .sw-actions{display:flex;gap:8px;flex:0 0 auto;white-space:nowrap}.classroom-storage-warning button{box-sizing:border-box;height:36px;padding:0 14px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:#2f5f9b;font:inherit;font-size:.9rem;cursor:pointer}';document.head.append(st);
 function render(m){box.querySelector('.sm-pct').textContent=m.pct+' % belegt';const f=box.querySelector('.sm-fill');f.style.width=m.pct+'%';f.style.background=color(m.pct);
  const top=Object.entries(m.parts).sort((a,b)=>b[1]-a[1])[0];
  box.querySelector('.sm-text').textContent='Der Browser bietet dieser App etwa '+fmt(m.quota)+' Zeichen Platz; davon sind '+fmt(m.total)+' belegt.'+(top&&m.total?' Größter Anteil: '+top[0]+' ('+Math.round(top[1]/m.total*100)+' %).':'');
  const head=dialog?.querySelector('#bk-head-store .bk-status');if(head){head.textContent=m.pct+' % belegt';head.classList.toggle('is-pending',m.pct>=WARN)}}
 // Warnung oben (ab 85 %), „Später“ bis zum nächsten Start
 function warn(m){document.querySelector('.classroom-storage-warning')?.remove();let later=false;try{later=sessionStorage.getItem('classroom-storage-later')==='1'}catch{}if(m.pct<WARN||later)return;
  const w=document.createElement('div');w.className='classroom-storage-warning';w.setAttribute('role','status');w.innerHTML='<span>⚠ Der Browserspeicher ist zu <b>'+m.pct+' %</b> belegt. Wird er voll, können neue Noten nicht mehr gespeichert werden. Bitte ein Backup speichern.</span><span class="sw-actions"><button type="button" data-sw-open>Backup öffnen</button><button type="button" data-sw-later>Später</button></span>';
  w.querySelector('[data-sw-open]').onclick=()=>{document.querySelector('[data-backup-open],#classroomBackupButton')?.click()||[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Backup')?.click()};
  w.querySelector('[data-sw-later]').onclick=()=>{try{sessionStorage.setItem('classroom-storage-later','1')}catch{}w.remove()};
  document.querySelector('.app-header')?.after(w)}
 function update(force){let m;try{m=measure(force)}catch(e){return}render(m);warn(m);return m}
 window.classroomStorageMeter={update,measure};
 // Beim Öffnen des Backup-Dialogs frisch messen; sonst kurz nach dem Start und danach alle 10 Minuten
 if(dialog)new MutationObserver(()=>{if(dialog.open)update(false)}).observe(dialog,{attributes:true,attributeFilter:['open']});
 setTimeout(()=>update(false),4000);setInterval(()=>update(false),600000);
})();
;

/* ==== update-check.js ==== */
/* Update-Hinweis: Die App prüft beim Öffnen, beim Zurückkehren ins Fenster und alle 30 Minuten, ob auf dem Server
   eine neuere Version liegt (Nummer im Service-Worker „classroom-manager-vNNN“). Dann erscheint oben ein Hinweis
   „Neue Version … verfügbar“ mit „Jetzt aktualisieren“ und „Später“ (bis zur nächsten neueren Version bzw. bis zum
   nächsten Start). Es wird nie ungefragt neu geladen. In der Einzeldatei (file://) gibt es keine Prüfung. */
(()=>{
 if(window!==parent||location.protocol==='file:'||!('fetch' in window))return;
 /* 8.31: Nach einem stillen Update (App startet direkt mit der neuen Version) einmal kurz zeigen „Aktualisiert auf Version …“ */
 setTimeout(()=>{try{const K='classroom-last-version-v1',v=(document.querySelector('[data-app-version]')?.textContent||'').trim().replace(',','.'),n=versionNumber(v),seen=versionNumber(localStorage.getItem(K));if(!n)return;localStorage.setItem(K,v);if(!seen||n<=seen)return;
  /* 8.35: „Was ist neu?“ nur, wenn es seit der zuletzt benutzten Version einen neuen Eintrag gibt */const fresh=((window.classroomHelpContent||[]).find(c=>c.id==='neu')?.items||[]).filter(it=>versionNumber(it[3])>seen&&versionNumber(it[3])<=n).length;
  const t=document.createElement('div');t.className='cu-done';t.setAttribute('role','status');t.innerHTML='<span class="cu-msg">✓ <span class="cu-long">Aktualisiert auf </span><b>Version '+v+'</b></span>'+(fresh?'<button type="button" class="cu-news">Was ist neu?</button>':'')+'<button type="button" class="cu-x" aria-label="Hinweis schließen">✕</button>';document.body.append(t);
  const close=()=>{t.classList.add('cu-out');setTimeout(()=>t.remove(),250)};t.querySelector('.cu-x').onclick=close;if(fresh)t.querySelector('.cu-news').onclick=()=>{close();window.classroomHelpNewSince=seen;window.classroomOpenHelp?.('neu')};setTimeout(close,12000)}catch{}},1500);
 /* 1.613: neues Schema 1.613 (= 1613) setzt die alte Zählung 16.12 (= 1612) fort */const versionNumber=text=>{const t=String(text||''),n=/(\d+)\.(\d{3})(?!\d)/.exec(t);if(n)return Number(n[1])*1000+Number(n[2]);const m=/(\d+)\.(\d{1,2})/.exec(t);return m?Number(m[1])*100+Number(m[2]):0};
 const label=n=>n>1612?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0'):Math.floor(n/100)+'.'+String(n%100).padStart(2,'0');
 const current=()=>versionNumber(document.querySelector('[data-app-version]')?.textContent);
 let checking=false,lastCheck=0;
 async function remoteVersion(){
  const r=await fetch('sw.js?update-check='+Date.now(),{cache:'no-store'});if(!r.ok)return 0;
  const m=/classroom-manager-v(\d+)/.exec(await r.text());return m?Number(m[1]):0;
 }
 function later(n){try{return sessionStorage.getItem('classroom-update-later')===String(n)}catch{return false}}
 function show(n){
  if(later(n))return;let bar=document.querySelector('.classroom-update-banner');
  if(!bar){bar=document.createElement('div');bar.className='classroom-update-banner';bar.setAttribute('role','status');
   bar.innerHTML='<span class="cu-text"></span><span class="cu-actions"><button type="button" class="cu-now">Jetzt aktualisieren</button><button type="button" class="cu-later">Später</button></span>';
   bar.querySelector('.cu-later').onclick=()=>{try{sessionStorage.setItem('classroom-update-later',bar.dataset.version)}catch{}bar.remove()};
   bar.querySelector('.cu-now').onclick=update;
   (document.querySelector('.classroom-storage-warning')||document.querySelector('.app-header'))?.after(bar)}
  bar.dataset.version=String(n);bar.querySelector('.cu-text').innerHTML='✨ Neue <b>Version '+label(n)+'</b> verfügbar (installiert: Version '+label(current())+'). Deine Daten bleiben erhalten.';
 }
 async function update(){
  const bar=document.querySelector('.classroom-update-banner');if(bar){bar.querySelector('.cu-now').disabled=true;bar.querySelector('.cu-text').textContent='Neue Version wird geladen …'}
  try{
   const reg=await navigator.serviceWorker?.getRegistration();
   if(reg){await reg.update();const sw=reg.installing||reg.waiting;
    if(sw)await new Promise(res=>{const t=setTimeout(res,8000);navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(t);res()},{once:true});sw.addEventListener('statechange',()=>{if(sw.state==='activated'){clearTimeout(t);res()}})})}
  }catch{}
  location.reload();
 }
 async function check(){
  if(checking||document.visibilityState!=='visible'||Date.now()-lastCheck<60000)return;checking=true;lastCheck=Date.now();
  try{const remote=await remoteVersion(),mine=current();if(remote&&mine&&remote>mine)show(remote);else document.querySelector('.classroom-update-banner')?.remove()}catch{}finally{checking=false}
 }
 const st=document.createElement('style');st.textContent='.cu-done{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9900;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:8px 8px 8px 16px;border:1px solid #9fd3b4;border-radius:14px;background:#f1faf4;color:#1f4d33;font-size:.95rem;box-shadow:0 10px 30px #1c2b4630;transition:opacity .25s,transform .25s}.cu-done.cu-out{opacity:0;transform:translate(-50%,10px)}.cu-done button{height:36px;border:1px solid #9fd3b4;border-radius:9px;background:#fff;color:#1f7a45;font:inherit;font-size:.9rem;cursor:pointer;white-space:nowrap}.cu-done .cu-news{padding:0 12px;font-weight:600}.cu-done .cu-x{width:36px;border:0;background:none;color:#5f7a6a}.cu-done .cu-msg{white-space:nowrap}.is-phone .cu-done{bottom:calc(84px + env(safe-area-inset-bottom))}.is-phone .cu-done .cu-long{display:none}.classroom-beamer-active .cu-done{display:none!important}.classroom-update-banner{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:10px 16px 0;padding:10px 14px;border:1px solid #a8bdd8;border-radius:12px;background:#eaf0fa;color:#243247;font-size:.92rem}.classroom-update-banner .cu-actions{display:flex;gap:8px;flex:0 0 auto;white-space:nowrap}.classroom-update-banner button{box-sizing:border-box;height:36px;padding:0 14px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:#2f5f9b;font:inherit;font-size:.9rem;cursor:pointer}.classroom-update-banner .cu-now{background:#2f5f9b;border-color:#2f5f9b;color:#fff;font-weight:600}.classroom-update-banner button:disabled{opacity:.6;cursor:default}.classroom-beamer-active .classroom-update-banner{display:none!important}@media(max-width:640px){.classroom-update-banner{flex-direction:column;align-items:stretch}.classroom-update-banner .cu-actions{justify-content:flex-end}}';document.head.append(st);
 window.classroomUpdateCheck={check:()=>{lastCheck=0;return check()},show};
 setTimeout(check,5000);setInterval(check,30*60000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});addEventListener('focus',check);
})();
;

/* ==== backup-layout.js ==== */
/* Backup-Dialog übersichtlich: aufklappbare Bereiche (Speicherort · Speicher · Automatische Sicherung · Daten prüfen) mit Kurzstatus,
   darunter wie gewohnt Dateiformat (JSON/Excel) und die Buttons Speichern · Wiederherstellen · Schließen.
   Es ist immer nur ein Bereich offen. */
(()=>{
 const dialog=document.querySelector('.classroom-backup-dialog');if(!dialog||dialog.dataset.layout)return;dialog.dataset.layout='1';
 const h2=dialog.querySelector('h2'),intro=dialog.querySelector('h2+p:not(.backup-last)');intro?.classList.add('bk-hidden');
 const exportBtn=document.getElementById('classroomExportBackup'),importBtn=document.getElementById('classroomImportBackup'),status=document.getElementById('classroomBackupStatus');
 const format=dialog.querySelector('.classroom-backup-format'),actions=dialog.querySelector('.classroom-dialog-actions');
 if(!exportBtn||!importBtn||!actions)return;
 // Aufklappbare Bereiche
 const acc=document.createElement('div');acc.className='bk-acc';
 const defs=[
  {id:'loc',title:'Speicherort',el:dialog.querySelector('.classroom-backup-location')},
  {id:'store',title:'Speicher',el:dialog.querySelector('.classroom-storage-meter')},
  {id:'auto',title:'Automatische Sicherung',el:dialog.querySelector('.classroom-auto-backup')},
  {id:'check',title:'Daten prüfen',el:dialog.querySelector('.classroom-data-check')}
 ].filter(d=>d.el&&!d.el.hidden);
 const sections=new Map();
 for(const d of defs){
  const sec=document.createElement('section');sec.className='bk-sec';sec.dataset.section=d.id;
  const head=document.createElement('button');head.type='button';head.className='bk-head';head.id='bk-head-'+d.id;head.setAttribute('aria-expanded','false');head.setAttribute('aria-controls','bk-body-'+d.id);
  head.innerHTML='<span class="bk-chev" aria-hidden="true">›</span><span class="bk-title"></span><span class="bk-status"></span>';head.querySelector('.bk-title').textContent=d.title;
  const body=document.createElement('div');body.className='bk-body';body.id='bk-body-'+d.id;body.hidden=true;body.setAttribute('role','region');body.setAttribute('aria-labelledby',head.id);body.append(d.el);
  head.onclick=()=>toggle(d.id);sec.append(head,body);acc.append(sec);sections.set(d.id,{head,body});
 }
 function toggle(id,force){for(const [key,{head,body}] of sections){const open=key===id?(force??body.hidden):false;body.hidden=!open;head.setAttribute('aria-expanded',String(open))}}
 // Reihenfolge: Titel · letztes Backup (+ Safari-Hinweis) · Bereiche · Dateiformat · Speichern/Wiederherstellen/Schließen · Statusmeldung
 (format||actions).before(acc);
 // Kurzstatus
 const setStatus=(id,text,pending=false)=>{const s=sections.get(id)?.head.querySelector('.bk-status');if(!s)return;if(s.textContent!==text)s.textContent=text;s.classList.toggle('is-pending',pending)};
 function syncStatus(){const s=window.classroomSyncSummary?.();if(s)setStatus('sync',s.text,s.pending);return s}
 function autoStatus(){
  const t=(dialog.querySelector('.classroom-auto-backup [data-status]')?.textContent||'').trim();
  let text='Aus';
  if(/^Aktiv/.test(t)){const n=/Nächste Sicherung um (\d{1,2}:\d{2})/.exec(t),m=/(\d{1,2}:\d{2})(?::\d{2})?\s*$/.exec(t);text='Aktiv'+(n?' · nächste '+n[1]:m?' · '+m[1]:'')}
  else if(/nicht verfügbar/i.test(t))text='Hier nicht verfügbar';
  else if(/pausiert/i.test(t))text='Pausiert';
  else if(/fehlgeschlagen|konnte nicht/i.test(t))text='Fehler';
  setStatus('auto',text,text==='Pausiert'||text==='Fehler');
 }
 setStatus('check','Unstimmigkeiten finden');
 // Geräte-Abgleich wurde entfernt (7.49): dessen Reste (Änderungsprotokoll) einmalig aufräumen.
 try{if(localStorage.getItem('classroom-sync-meta-v1')!==null||localStorage.getItem('classroom-sync-reset-v1')!==null){localStorage.removeItem('classroom-sync-meta-v1');localStorage.removeItem('classroom-sync-reset-v1');indexedDB.deleteDatabase('classroom-manager-sync')}}catch{}
 const locEl=dialog.querySelector('.classroom-backup-location'),locStatus=()=>setStatus('loc',locEl?.dataset.summary||'');if(locEl){locEl.addEventListener('classroom-backup-location',locStatus);locStatus()}
 const autoP=dialog.querySelector('.classroom-auto-backup [data-status]');if(autoP)new MutationObserver(autoStatus).observe(autoP,{childList:true,characterData:true,subtree:true});
 document.addEventListener('classroom-sync-status',syncStatus);
 autoStatus();syncStatus();
 // Beim Öffnen: alle Bereiche zu.
 document.getElementById('classroomBackupButton')?.addEventListener('click',()=>{autoStatus();toggle(null,true)});
 const style=document.createElement('style');style.textContent=
  '.classroom-backup-dialog .bk-hidden{display:none!important}'
  +'.classroom-backup-dialog .backup-last{margin:2px 0 14px!important}'
  +'.classroom-backup-dialog .bk-acc{margin:4px 0 22px;border:1px solid #dce3ef;border-radius:14px;overflow:hidden}'
  +'.classroom-backup-dialog .bk-sec+.bk-sec{border-top:1px solid #e6ebf3}'
  +'.classroom-backup-dialog .bk-head{display:flex!important;align-items:center;gap:10px;width:100%!important;min-height:0!important;margin:0!important;padding:13px 16px!important;border:0!important;border-radius:0!important;background:#fff!important;box-shadow:none!important;color:#243247!important;font:inherit!important;text-align:left!important;cursor:pointer}'
  +'.classroom-backup-dialog .bk-head:hover{background:#f7f9fc!important}'
  +'.classroom-backup-dialog .bk-head:focus-visible{outline:3px solid #8ba9d1;outline-offset:-3px}'
  +'.classroom-backup-dialog .bk-chev{flex:none;width:12px;font-size:1.2rem;line-height:1;color:#8a97a9;transition:transform .15s}'
  +'.classroom-backup-dialog .bk-head[aria-expanded=true] .bk-chev{transform:rotate(90deg)}'
  +'.classroom-backup-dialog .bk-title{flex:none;font-weight:600}'
  +'.classroom-backup-dialog .bk-status{flex:1;min-width:0;text-align:right;font-size:.84rem;color:#66758a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'.classroom-backup-dialog .bk-status.is-pending{color:#2a5fb8;font-weight:600}'
  +'.classroom-backup-dialog .bk-status.is-pending::before{content:"";display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:#2f6fd6;vertical-align:1px}'
  +'.classroom-backup-dialog .bk-body{padding:12px 16px 16px 38px;border-top:1px solid #eef2f8;background:#fafbfd}'
  +'.classroom-backup-dialog .bk-body[hidden]{display:none!important}'
  +'.classroom-backup-dialog .bk-body>.classroom-sync,.classroom-backup-dialog .bk-body>.classroom-auto-backup{margin:0!important;padding:0!important;border:0!important;min-width:0}'
  +'.classroom-backup-dialog .bk-body legend{display:none!important}'
  +'.classroom-backup-dialog .bk-body>.classroom-auto-backup>p:first-of-type{margin-top:0}'
  +'.classroom-backup-dialog .bk-body>.classroom-data-check{margin:0!important;padding:0!important;border:0!important;background:none!important}'
  +'@media(max-width:480px){.classroom-backup-dialog .bk-body{padding-left:16px}.classroom-backup-dialog .bk-body>.classroom-data-check{flex-direction:column;align-items:flex-start}}';
 document.head.append(style);
})();

/* „Alle Daten löschen …“ (Bereich „Daten prüfen“): auf Wunsch zuerst Backup, Bestätigung durch Eintippen von LÖSCHEN.
   Entfernt alles, was die App auf diesem Gerät speichert; der eigentliche Löschvorgang läuft nach dem Neuladen ganz am Anfang
   (index.html), bevor ein Skript Speicher oder Datenbanken öffnet. Andere Geräte und Backup-Dateien bleiben unberührt. */
(()=>{
 const dialog=document.querySelector('.classroom-backup-dialog');if(!dialog)return;
 const row=document.createElement('div');row.className='classroom-reset-all';
 row.innerHTML='<button type="button" class="classroom-reset-all-button">Alle Daten löschen …</button><span>Löscht alle Klassen, Noten und Sitzpläne auf diesem Gerät. Backups und andere Geräte bleiben erhalten.</span>';
 const host=dialog.querySelector('#bk-body-check')||dialog.querySelector('.classroom-data-check')?.parentElement||dialog;host.append(row);
 const style=document.createElement('style');style.textContent='.classroom-reset-all{display:flex;align-items:center;gap:12px;margin:16px 0 0;padding:14px 0 0;border-top:1px solid #e3e8f0}@media(max-width:480px){.classroom-reset-all{flex-direction:column;align-items:flex-start}}.classroom-reset-all span{font-size:.84rem;color:#66758a;line-height:1.4}.classroom-backup-dialog .classroom-reset-all-button{flex:none;white-space:nowrap;color:#b42318!important;border-color:#e7a59d!important;background:#fff!important}.classroom-backup-dialog .classroom-reset-all-button:hover{background:#fdecea!important}';document.head.append(style);
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 row.querySelector('button').onclick=async()=>{
  if(!await classroomConfirm('Alle Daten dieses Geräts löschen? Klassen, Noten, Hausaufgaben, Sitzpläne, Stundenplan, gelernte Namen und Einstellungen werden entfernt. Das lässt sich nur mit einem Backup rückgängig machen.',{ok:'Weiter',danger:true}))return;
  if(await classroomConfirm('Vorher ein Backup speichern?',{ok:'Backup speichern',cancel:'Ohne Backup weiter'})){
   const format=dialog.querySelector('input[name="classroomBackupFormat"][value="json"]');if(format&&!format.checked){format.checked=true;format.dispatchEvent(new Event('change',{bubbles:true}))}
   document.getElementById('classroomExportBackup')?.click();await wait(2500);
   if(!await classroomConfirm('Wurde das Backup gespeichert? Erst dann weiter.',{ok:'Ja, weiter',cancel:'Abbrechen'}))return;
  }
  const typed=await classroomPrompt('Zum Bestätigen bitte LÖSCHEN eintippen:','',{ok:'Alle Daten löschen',danger:true});
  if(typed===null)return;
  if(typed.trim().toUpperCase()!=='LÖSCHEN'){await classroomAlert('Nicht gelöscht – die Eingabe war nicht „LÖSCHEN“.');return}
  // Teilansichten zuerst schließen (sie speichern beim Verlassen noch), dann leeren und neu laden.
  for(const frame of document.querySelectorAll('iframe'))frame.remove();
  await wait(300);
  try{localStorage.clear();sessionStorage.clear();sessionStorage.setItem('classroom-reset-all','1')}catch{}
  location.reload();
 };
 // Nach dem Löschen kurz bestätigen.
 try{if(sessionStorage.getItem('classroom-reset-done')==='1'){sessionStorage.removeItem('classroom-reset-done');setTimeout(()=>classroomAlert('Alle Daten auf diesem Gerät wurden gelöscht. Die App startet leer – über „Backup → Wiederherstellen“ lässt sich ein gespeicherter Stand laden.'),800)}}catch{}
})();
/* Fehlerprotokoll (Bereich „Daten prüfen“): zeigt die zuletzt aufgezeichneten Fehlermeldungen dieses Geräts – ohne Schülerdaten –
   zum Kopieren, damit sich Ursachen nachvollziehen lassen. */
(()=>{
 const dialog=document.querySelector('.classroom-backup-dialog');if(!dialog)return;
 const key='classroom-error-log-v1',read=()=>{try{const l=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(l)?l:[]}catch{return []}};
 const row=document.createElement('div');row.className='classroom-error-log';
 row.innerHTML='<button type="button" class="classroom-error-log-button">Fehlerprotokoll …</button><span></span>';
 const host=dialog.querySelector('#bk-body-check')||dialog;const reset=host.querySelector('.classroom-reset-all');reset?host.insertBefore(row,reset):host.append(row);
 const style=document.createElement('style');style.textContent='.classroom-error-log{display:flex;align-items:center;gap:12px;margin:12px 0 0}.classroom-error-log span{font-size:.84rem;color:#66758a;line-height:1.4}.classroom-backup-dialog .classroom-error-log-button{flex:none;white-space:nowrap}@media(max-width:480px){.classroom-error-log{flex-direction:column;align-items:flex-start}}';document.head.append(style);
 const fmt=t=>{try{return new Date(t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}catch{return t}};
 const update=()=>{const l=read();row.querySelector('span').textContent=l.length?`${l.length} ${l.length===1?'Eintrag':'Einträge'}, zuletzt ${fmt(l.at(-1).t)}. Hilft bei der Fehlersuche – enthält keine Schülerdaten.`:'Keine Fehler aufgezeichnet.';row.querySelector('button').disabled=!l.length};
 update();new MutationObserver(()=>{if(dialog.open)update()}).observe(dialog,{attributes:true,attributeFilter:['open']});
 row.querySelector('button').onclick=async()=>{
  const l=read();if(!l.length)return;
  const ver=document.querySelector('[data-app-version]')?.textContent||'';
  const text=`Classroom-Manager ${ver} · ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,'').slice(0,120)}\n`+l.slice().reverse().map(e=>`${fmt(e.t)} · ${e.w}: ${e.m}${e.s?' ('+e.s+')':''}`).join('\n');
  const copy=await classroomConfirm(text,{ok:'Kopieren',cancel:'Schließen'});
  if(copy){try{await navigator.clipboard.writeText(text);if(await classroomConfirm('Das Fehlerprotokoll wurde kopiert. Soll es jetzt geleert werden?',{ok:'Leeren',cancel:'Behalten'})){localStorage.removeItem(key);update()}}catch{classroomAlert('Kopieren war nicht möglich. Bitte einen Screenshot machen.')}}
 };
})();

/* Schnell-Backup: Doppelknopf „Backup | ⤓“ in der Kopfzeile. Der rechte Teil speichert sofort eine JSON-Sicherung
   am eingestellten Speicherort (wie „Speichern“ im Backup-Fenster mit Format JSON) und zeigt kurz ein Häkchen. */
(()=>{
 const main=document.getElementById('classroomBackupButton'),exp=document.getElementById('classroomExportBackup'),dialog=document.querySelector('.classroom-backup-dialog');
 if(!main||!exp||document.getElementById('classroomQuickBackup'))return;
 const ICON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/></svg>',
  OK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
 const wrap=document.createElement('span');wrap.className='cb-split';main.before(wrap);wrap.append(main);
 const q=document.createElement('button');q.type='button';q.id='classroomQuickBackup';q.className='cb-quick';q.innerHTML=ICON;q.title='Backup sofort speichern';q.setAttribute('aria-label','Backup sofort speichern');wrap.append(q);
 const st=document.createElement('style');st.textContent='.cb-split{display:inline-flex;align-items:stretch}.cb-split>#classroomBackupButton{border-top-right-radius:0!important;border-bottom-right-radius:0!important}.cb-split>.cb-quick{display:inline-flex;align-items:center;justify-content:center;width:40px;padding:0!important;margin:0!important;border-top-left-radius:0!important;border-bottom-left-radius:0!important;border-left:0!important;color:#2f5f9b}.cb-quick.is-ok{color:#2e8b57!important;background:#effaf3!important}#classroomBackupButton.cb-ok:not(#_):not(#__):not(#___):not(#____){color:#2e7d4f!important;background-color:#effaf3!important;border-color:#9fd3b2!important;background-image:none!important;padding-right:14px!important}.cb-quick.is-busy{opacity:.6;cursor:progress}';document.head.append(st);
 /* 15.55: der Schnellknopf ist ausgeblendet – der Backup-Knopf zeigt nach „Jetzt sichern“ und nach der automatischen Sicherung kurz „Gesichert ✓“ */
 window.classroomBackupFlash=msg=>{const mb=document.getElementById('classroomBackupButton');if(!mb||mb.classList.contains('cb-ok'))return;const t0=mb.textContent,tt=mb.title;mb.classList.add('cb-ok');mb.textContent='Gesichert ✓';if(msg)mb.title=msg;setTimeout(()=>{mb.textContent=t0;mb.title=tt;mb.classList.remove('cb-ok')},2500)};
 let busy=false;
 q.onclick=async()=>{if(busy)return;busy=true;q.classList.add('is-busy');
  const radios=[...(dialog?.querySelectorAll('input[name=classroomBackupFormat]')||[])],prev=radios.find(r=>r.checked),json=radios.find(r=>r.value==='json');if(json)json.checked=true;
  const status=document.getElementById('classroomBackupStatus');if(status)status.textContent='';
  try{await exp.onclick?.()}catch(e){console.error(e)}finally{if(prev)prev.checked=true;busy=false;q.classList.remove('is-busy')}
  const msg=(status?.textContent||'').trim(),ok=/gespeichert|bereitgestellt/i.test(msg);
  if(ok){q.classList.add('is-ok');q.innerHTML=OK;q.title=msg;setTimeout(()=>{q.classList.remove('is-ok');q.innerHTML=ICON;q.title='Backup sofort speichern (JSON)'},2000);
   window.classroomBackupFlash?.(msg)}
  else if(msg&&!/abgebrochen/i.test(msg)){main.click()}};
 // ⬆ Neuestes Backup sofort wiederherstellen: am Mac (Chrome/Edge) aus dem festen Ordner bzw. dem Ordner der
 // automatischen Sicherung, sonst (Safari, iPad) über die Dateiauswahl. Rückfrage und „Rückgängig“ wie beim normalen Wiederherstellen.
 const UP='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V9"/><path d="m7 14 5-5 5 5"/><path d="M5 5h14"/></svg>';
 const r=document.createElement('button');r.type='button';r.id='classroomQuickRestore';r.className='cb-quick cb-restore';r.innerHTML=UP;r.title='Neuestes Backup wiederherstellen (mit Rückfrage, lässt sich rückgängig machen)';r.setAttribute('aria-label','Neuestes Backup wiederherstellen');wrap.append(r);
 /* 12.82: lange auf die Backup-Pfeile drücken öffnet das Backup-Fenster (am iPhone sonst nicht erreichbar) – kurzes Tippen bleibt wie bisher */
 {let tm=0,fired=false,x0=0,y0=0;const stop=()=>{clearTimeout(tm);tm=0};
  wrap.addEventListener('pointerdown',e=>{if(!e.target.closest('.cb-quick'))return;fired=false;x0=e.clientX;y0=e.clientY;stop();tm=setTimeout(()=>{tm=0;fired=true;try{navigator.vibrate?.(10)}catch{}main.click()},550)});
  wrap.addEventListener('pointermove',e=>{if(tm&&Math.hypot(e.clientX-x0,e.clientY-y0)>12)stop()});['pointerup','pointercancel','pointerleave'].forEach(t=>wrap.addEventListener(t,stop));
  wrap.addEventListener('click',e=>{if(fired&&e.target.closest('.cb-quick')){fired=false;e.preventDefault();e.stopImmediatePropagation()}},true);wrap.addEventListener('contextmenu',e=>{if(e.target.closest('.cb-quick'))e.preventDefault()})}
 const st2=document.createElement('style');st2.textContent='@media (max-width:540px){html body dialog.classroom-backup-dialog[open]:not(#_){margin:auto 0 0!important;width:100vw!important;max-width:100vw!important;max-height:90dvh!important;box-sizing:border-box;border-radius:20px 20px 0 0!important;padding-bottom:0!important}.classroom-backup-dialog .classroom-backup-format{display:none!important}.classroom-backup-dialog .classroom-dialog-actions{position:sticky;bottom:0;z-index:3;background:#fff;margin:12px -20px 0!important;padding:10px 20px calc(12px + env(safe-area-inset-bottom))!important;border-top:1px solid #e6ebf3;display:flex!important;gap:8px}.classroom-backup-dialog .classroom-dialog-actions>button{flex:1 1 0;min-width:0;white-space:nowrap;font-size:.92rem!important;padding-left:6px!important;padding-right:6px!important}.classroom-backup-dialog .classroom-dialog-actions>[data-close]{flex:0 0 auto;padding-left:14px!important;padding-right:14px!important}}'+'.cb-split .cb-quick{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}.cb-split>.cb-quick+.cb-quick{border-left:1px solid #cbd6e5!important}.cb-split>.cb-quick:not(:last-child){border-top-right-radius:0!important;border-bottom-right-radius:0!important}.classroom-restore-banner{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:10px 16px 0;padding:10px 14px;border:1px solid #b7dfc4;border-radius:12px;background:#eefaf2;color:#1f5133;font-size:.92rem}.classroom-restore-banner .cr-actions{display:flex;gap:8px;flex:0 0 auto}.classroom-restore-banner .cr-text{flex:1 1 auto;min-width:0;border:0!important;padding:0!important;margin:0!important;width:auto!important;background:none!important;box-shadow:none!important}.classroom-restore-banner .cr-actions button{flex:none;width:auto;min-height:38px;padding:0 14px;border:1px solid #b7dfc4;border-radius:10px;background:#fff;color:#2f5f9b;font:inherit;font-weight:600;white-space:nowrap;cursor:pointer}.bk-undo .bk-undo-ico{flex:none;width:12px;height:16px;color:#2f5f9b;overflow:visible}.bk-undo .bk-title{color:#2f5f9b!important}@media (max-width:540px){.bk-undo .bk-st-w{display:none}}@media (max-width:540px){.cb-split>.cb-quick{flex:0 0 34px!important;width:34px!important;min-width:34px!important}.cb-split>#classroomBackupButton{min-width:0!important;padding-inline:6px!important;font-size:.86rem!important}}@media screen and (max-width:540px) and (orientation:portrait){.app-header .classroom-global-actions.classroom-global-actions:has(.cb-restore){grid-template-columns:42px 42px minmax(0,.9fr) minmax(0,1.1fr)!important}.app-header .cb-split{width:100%}.app-header .cb-split>#classroomBackupButton{flex:1 1 auto}}';document.head.append(st2);
 const idb=(name,key)=>new Promise(res=>{try{const q=indexedDB.open(name,1);q.onupgradeneeded=()=>{q.result.createObjectStore('settings')};q.onerror=()=>res(null);q.onsuccess=()=>{const d=q.result;try{const g=d.transaction('settings','readonly').objectStore('settings').get(key);g.onsuccess=()=>{d.close();res(g.result||null)};g.onerror=()=>{d.close();res(null)}}catch{d.close();res(null)}}}catch{res(null)}});
 async function folders(){const out=[];let mode='';try{mode=localStorage.getItem('classroom-backup-location-v1')||''}catch{}
  if(mode==='folder'){const v=await idb('classroom-manager-backup-location','folder');if(v?.handle)out.push(v.handle)}
  const a=await idb('classroom-manager-auto-backup','folder');if(a?.enabled&&a.handle)out.push(a.handle);return out}
 async function newest(handles){let best=null;for(const h of handles){try{let p=await h.queryPermission({mode:'read'});if(p!=='granted')p=await h.requestPermission({mode:'read'});if(p!=='granted')continue;
   for await(const [name,entry] of h.entries()){if(entry.kind!=='file'||!/^Classroom-Manager-.*\.(json|xlsx|html)$/i.test(name)||/archiv/i.test(name))continue;const f=await entry.getFile();if(!best||f.lastModified>best.lastModified)best=f}}catch(e){console.warn(e)}}return best}
 const picker=()=>document.getElementById('classroomBackupFile')?.click();
 /* 14.76: Pfeil nach oben – mit Backup-Ordner eine kleine Auswahl: neuestes Backup aus dem Ordner oder eine Datei wählen
    (Ergebnisse vom iPhone, Lerneinheiten, älteres Backup); ohne Ordner direkt die Dateiauswahl */
 const newestBackup=async()=>{const hs=await folders();const f=hs.length?await newest(hs):null;if(!f){await (window.classroomAlert||alert)('Im Backup-Ordner wurde kein Backup gefunden. Bitte die Datei auswählen.');picker();return}
  try{await window.classroomRestoreFile(f)}catch(e){await (window.classroomAlert||alert)('Das Backup „'+f.name+'“ konnte nicht geladen werden: '+e.message)}};
 let menu=null;const closeMenu=()=>{menu?.remove();menu=null;r.setAttribute('aria-expanded','false')};
 r.onclick=async e=>{e?.stopPropagation?.();if(menu){closeMenu();return}if(typeof window.showDirectoryPicker!=='function'){picker();return}
  const hs=await folders();if(!hs.length){picker();return}
  menu=document.createElement('div');menu.className='cm-up-menu';menu.setAttribute('role','menu');
  menu.innerHTML='<button type="button" role="menuitem" data-a="newest"><b>Neuestes Backup laden</b><small>aus deinem Backup-Ordner</small></button><button type="button" role="menuitem" data-a="file"><b>Datei auswählen …</b><small>'+(((()=>{try{return localStorage.getItem('classroom-unterricht-on-v1')!=='0'}catch{return true}})())?'Backup, Ergebnisse, Lerneinheiten, Texte':'ein anderes Backup')+'</small></button>';
  document.body.append(menu);r.setAttribute('aria-expanded','true');/* 15.35: Knopf ausgeblendet (Backup-Menü oben) – Menü am Backup-Knopf ausrichten statt oben links */let R=r.getBoundingClientRect();if(!R.width){const bb=document.getElementById('classroomBackupButton');if(bb)R=bb.getBoundingClientRect()}const w=menu.offsetWidth;menu.style.top=(R.bottom+6)+'px';menu.style.left=Math.max(8,Math.min(innerWidth-w-8,R.right-w))+'px';
  menu.onclick=ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;closeMenu();if(a==='newest')newestBackup();else picker()}};
 document.addEventListener('pointerdown',e=>{if(menu&&!menu.contains(e.target)&&!r.contains(e.target))closeMenu()},true);document.addEventListener('keydown',e=>{if(menu&&e.key==='Escape')closeMenu()});
 {const st=document.createElement('style');st.textContent='.cm-up-menu{position:fixed;z-index:20000;min-width:260px;background:#fff;border:1px solid #dce3ef;border-radius:14px;box-shadow:0 12px 32px rgba(35,61,96,.18);padding:6px;display:flex;flex-direction:column;gap:2px;font:14px/1.3 -apple-system,Inter,system-ui,sans-serif}.cm-up-menu button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;border:0;background:none;border-radius:10px;padding:9px 12px;color:#243247;font:inherit;cursor:pointer}.cm-up-menu button:hover{background:#f1f5fb}.cm-up-menu b{font-weight:600;color:#2f5f9b}.cm-up-menu small{color:#66758a;font-size:12px}';document.head.append(st)}
 // Nach dem Wiederherstellen: Hinweis mit „Rückgängig“; im Backup-Dialog bleibt die letzte Wiederherstellung rückgängig zu machen.
 let done=null;try{done=sessionStorage.getItem('classroom-restore-done');sessionStorage.removeItem('classroom-restore-done')}catch{}
 if(done){const b=document.createElement('div');b.className='classroom-restore-banner';b.setAttribute('role','status');b.innerHTML='<span class="cr-text"></span><span class="cr-actions"><button type="button" class="cr-undo">Rückgängig</button><button type="button" class="cr-ok">OK</button></span>';b.querySelector('.cr-text').textContent='✓ '+done+' wiederhergestellt.';b.querySelector('.cr-ok').onclick=()=>b.remove();b.querySelector('.cr-undo').onclick=()=>window.classroomRestoreUndo?.();
  const place=()=>{const h=document.querySelector('.app-header');if(h){h.after(b);return true}return false};if(!place())addEventListener('DOMContentLoaded',place,{once:true})}
 /* 11.88: „Rückgängig machen“ als eigene Zeile in der Liste (unter „Daten prüfen“) statt langem Knopf unter den Buttons */
 const undoSec=document.createElement('section');undoSec.className='bk-sec bk-undo';undoSec.hidden=true;
 const undoBtn=document.createElement('button');undoBtn.type='button';undoBtn.className='bk-head classroom-restore-undo';undoBtn.id='classroomRestoreUndoButton';undoBtn.title='Letzte Wiederherstellung rückgängig machen';undoBtn.onclick=()=>window.classroomRestoreUndo?.();
 undoBtn.innerHTML='<svg class="bk-undo-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg><span class="bk-title">Rückgängig machen</span><span class="bk-status"></span>';
 const undoBody=document.createElement('div');undoBody.className='bk-body';undoBody.hidden=true;undoSec.append(undoBtn,undoBody);const accEl=()=>dialog?.querySelector('.bk-acc');accEl()?.append(undoSec);
 async function refreshUndo(){const i=await window.classroomRestoreUndoInfo?.();undoSec.hidden=!i;if(i){undoBtn.querySelector('.bk-status').innerHTML='<span class="bk-st-w">Stand </span>'+new Date(i.at).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});accEl()?.append(undoSec)}}
 if(dialog)new MutationObserver(()=>{if(dialog.open)refreshUndo()}).observe(dialog,{attributes:true,attributeFilter:['open']});
})();
;

/* ==== student-overview.js ==== */
/* Schülerübersicht: links die Klasse mit Fehltagen, rechts das Profil der gewählten Person –
   Fehlzeiten (aus dem Unterrichts-Manager) und alle Übersichtswerte aus allen Fächern, Halbjahren und Quartalen
   (berechnet vom Noten-Manager wie in der Quartals- bzw. Halbjahresübersicht). Drucken bzw. als PDF sichern möglich.
   Geöffnet über „Schülerübersicht“ im Noten-Manager (links in der Aktionszeile). */
(()=>{
 const palette=['','#b8e9ce','#e0f2ce','#fffbb8','#ffedb8','#fbcbc7','#edb8b8'];
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const norm=s=>String(s||'').trim().toLowerCase();
 const fmtDate=d=>d.split('-').reverse().join('.');
 const dlg=document.createElement('dialog');dlg.className='student-overview';dlg.setAttribute('aria-label','Schülerübersicht');
 dlg.innerHTML='<div class="so-head"><button type="button" class="so-back" data-so-back hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span></span></button><h2></h2><div class="so-head-actions"><button type="button" class="so-ic" data-so-edit title="Bearbeiten: Schüler:innen hinzufügen, umbenennen oder entfernen" aria-label="Bearbeiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6 1.3 0 2.4.3 3.3.9"/><path d="M14 20h2.5l5-5-2.5-2.5-5 5z"/></svg></button><button type="button" class="so-ic" data-so-gender title="Geschlecht in der Klassenliste bearbeiten" aria-label="Geschlecht"><svg viewBox="-1 -1 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="11" r="5"/><path d="M13.5 7.5L20 1.5M15.5 1.5H20V6"/><path d="M10 16v8M6 20h8"/></svg></button><button type="button" class="so-ic" data-so-cmp title="Fächer vergleichen: zwei Fächer dieser Klasse je Schüler:in nebeneinander" aria-label="Fächer vergleichen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="9" height="14" rx="2"/><rect x="12.5" y="5" width="9" height="14" rx="2"/><path d="M5 9.5h4M5 13h3M15 9.5h4M15 13h3"/></svg></button><button type="button" class="so-ic" data-so-talkh title="Notenbesprechung mit der ausgewählten Person" aria-label="Notenbesprechung"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h8A2.5 2.5 0 0 1 16 5.5v4A2.5 2.5 0 0 1 13.5 12H9l-3.5 3v-3A2.5 2.5 0 0 1 3 9.5z"/><path d="M18 8h.5A2.5 2.5 0 0 1 21 10.5v4a2.5 2.5 0 0 1-2.5 2.5V20L15 17h-3.5A2.5 2.5 0 0 1 9 14.5V14"/></svg></button><button type="button" class="so-ic" data-so-print title="Drucken" aria-label="Drucken" aria-haspopup="menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg></button><button type="button" data-so-close class="so-x" title="Schließen" aria-label="Schließen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>'
  +'<div class="so-body"><aside class="so-list"><input type="search" placeholder="Suchen …" aria-label="Person suchen" autocomplete="off"><div class="so-sort" role="group" aria-label="Sortierung"><button type="button" data-sort="name" aria-pressed="true">Name</button><button type="button" data-sort="absent" aria-pressed="false">Fehltage</button></div><ol></ol><p class="so-class-sum"></p></aside><section class="so-profile" tabindex="-1"></section></div><section class="so-cmp" hidden></section>';
 document.body.append(dlg);
 const list=dlg.querySelector('ol'),profile=dlg.querySelector('.so-profile'),search=dlg.querySelector('input'),title=dlg.querySelector('h2'),sum=dlg.querySelector('.so-class-sum');
 let group=null,keys=[],sort='name',selected=null,token=0;
 function currentGroup(preferred){
  const model=classroomModel||{};
  if(preferred){const g=model.classes?.find(c=>c.id===preferred);if(g)return g}
  let subject='',active={};try{subject=localStorage.getItem('notenrechner-aktives-fach-v1')||'';active=JSON.parse(localStorage.getItem('notenrechner-aktive-klassen-v1')||'{}')}catch{}
  const id=model.sourceClasses?.[subject+'::'+active[subject]];return model.classes?.find(c=>c.id===id)||null;
 }
 const absences=(g,id)=>Object.entries(g.attendance||{}).filter(([d,m])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&m?.[id]===true).map(([d])=>d).sort();
 function people(){const q=norm(search.value);let rows=(group?.students||[]).filter(s=>!s.deleted).map(s=>({s,days:absences(group,s.id)}));if(q)rows=rows.filter(r=>norm(r.s.name).includes(q));rows.sort((a,b)=>sort==='absent'?b.days.length-a.days.length||a.s.name.localeCompare(b.s.name,'de'):a.s.name.localeCompare(b.s.name,'de'));return rows}
 /* 9.56: „Geschlecht“ im Kopf schaltet die Liste in den Bearbeiten-Modus (m | w je Zeile), „Fertig“ beendet ihn – ersetzt den Knopf „Geschlecht“ der Bewertungsseiten */
 let genderEdit=false;const rejected=new Set();
 /* Vorschlag aus dem Vornamen wie im früheren Fenster (gestrichelt); abgewählte Vorschläge bleiben leer */
 const guess=s=>{if(s.gender||rejected.has(s.id))return '';const g=window.classroomGenderGuess?.(s.name);return g==='m'||g==='w'?g:''};
 function applySuggestions(){const learn=[];for(const s of (group?.students||[])){if(s.deleted||s.gender)continue;const g=guess(s);if(g){s.gender=g;learn.push({name:s.name,gender:g,guess:g,suggest:g})}}if(learn.length){try{window.classroomLearnGenders?.(learn)}catch{}try{classroomBroadcast();classroomRequestRosters()}catch(e){console.warn(e)}}}
 function setGender(id,value){const person=group?.students.find(x=>x.id===id&&!x.deleted);if(!person)return;const had=!!person.gender;if(person.gender===value){person.gender='';rejected.add(person.id)}else person.gender=value;
  try{if(!had&&person.gender)window.classroomLearnGenders?.([{name:person.name,gender:person.gender,guess:window.classroomGenderGuess?.(person.name)??null,suggest:''}])}catch{}
  try{classroomBroadcast();classroomRequestRosters()}catch(e){console.warn(e)}renderList()}
 /* 10.42: Bearbeiten-Modus – hinzufügen (↵, auch ganze Listen einfügen), umbenennen (Namen antippen), entfernen (⊖ → „Entfernen“) */
 let rosterEdit=false,confirmId=null,renameId=null,editMsg='';
 const uuid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
 const live=()=>(group?.students||[]).filter(s=>!s.deleted);
 const sync=()=>{try{ClassroomCore.sortStudents?.(group);classroomBroadcast();classroomRequestRosters()}catch(e){console.warn(e)}};
 function addNames(text){const names=String(text||'').split(/\r?\n|;|\t/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);if(!names.length)return;
  const have=new Set(live().map(s=>ClassroomCore.normalize(s.name))),added=[],dup=[];
  for(const n of names){const k=ClassroomCore.normalize(n);if(have.has(k)){dup.push(n);continue}
   /* früher entfernte Person mit gleichem Namen wieder aufnehmen (behält ihre ID, z. B. Fehltage) */const old=(group.students||[]).find(s=>s.deleted&&ClassroomCore.normalize(s.name)===k);
   if(old)delete old.deleted;else group.students.push({id:'student-'+uuid(),name:n});have.add(k);added.push(n)}
  editMsg=(added.length?added.length+(added.length===1?' Person':' Personen')+' hinzugefügt':'')+(dup.length?(added.length?' · ':'')+'schon vorhanden: '+dup.join(', '):'');if(added.length)sync();renderList();setTimeout(()=>list.querySelector('[data-so-add]')?.focus(),0)}
 function removePerson(id){const person=live().find(s=>s.id===id);if(!person)return;person.deleted=true;confirmId=null;editMsg=person.name+' entfernt (mit „Rückgängig“ oben wiederherstellbar)';if(selected===id){selected=null;profile.innerHTML='<p class="so-hint">Links eine Person wählen.</p>'}sync();renderList()}
 function renamePerson(id,name){const person=live().find(s=>s.id===id);name=String(name||'').replace(/\s+/g,' ').trim();renameId=null;if(!person||!name||name===person.name){renderList();return}
  try{window.classroomRenamePerson({classId:group.id,studentId:id,name});editMsg='Umbenannt in „'+name+'“'}catch(e){editMsg=e.message||'Bitte einen eindeutigen Namen eingeben.'}renderList();if(selected===id)renderProfile(id)}
 function renderEdit(){const rows=people();
  list.innerHTML='<li class="so-e-add"><div><input data-so-add placeholder="Nachname, Vorname" aria-label="Neuen Namen eingeben" autocomplete="off"><button type="button" data-so-addbtn aria-label="Hinzufügen">+</button></div><small>↵ fügt hinzu · eine kopierte Namensliste fügt alle auf einmal ein</small>'+(editMsg?'<small class="so-e-msg">'+esc(editMsg)+'</small>':'')+'</li>'
   +rows.map(({s})=>renameId===s.id?`<li class="so-e-row"><input data-so-ren="${esc(s.id)}" value="${esc(s.name)}" aria-label="Neuer Name"></li>`
    :`<li class="so-e-row${confirmId===s.id?' so-e-conf':''}"><button type="button" class="so-e-minus" data-so-minus="${esc(s.id)}" aria-label="${esc(s.name)} entfernen">−</button><button type="button" class="so-e-name" data-so-name="${esc(s.id)}" title="Antippen zum Umbenennen">${esc(s.name)}</button>${confirmId===s.id?`<button type="button" class="so-e-del" data-so-del="${esc(s.id)}">Entfernen</button>`:''}</li>`).join('');
  sum.textContent=live().length+' Schüler:innen';
  const add=list.querySelector('[data-so-add]');add.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addNames(add.value)}};add.onpaste=e=>{const t=e.clipboardData?.getData('text')||'';if(/\n/.test(t.trim())){e.preventDefault();addNames(t)}};
  list.querySelector('[data-so-addbtn]').onclick=()=>addNames(add.value);
  const ren=list.querySelector('[data-so-ren]');if(ren){ren.focus();ren.select();let done=false;const fin=v=>{if(done)return;done=true;renamePerson(ren.dataset.soRen,v)};ren.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();fin(ren.value)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done=true;renameId=null;renderList()}};ren.onblur=()=>fin(ren.value)}}
 let soGrades=null;
 /* 15.11: Farbe wie im Hauptfenster – Oberstufe über die Notenentsprechung (17−P)/3, Zwischenwerte schraffiert mit Gewichtung */const SO_PAL=['','#5fcf91','#b9e08f','#fff36b','#f6d36b','#e6877d','#c8635e'];
 const soBg=(v,pts)=>{let n=pts?(17-v)/3:v;n=Math.max(1,Math.min(6,n));if(!pts){const lo=Math.floor(v),f=v-lo;n=f<0.17?lo:f<0.38?lo+1/3:f<0.62?lo+0.5:f<0.83?lo+2/3:lo+1;n=Math.max(1,Math.min(6,n))}const lo=Math.floor(n+1e-9),hi=Math.ceil(n-1e-9);if(lo===hi)return SO_PAL[lo];const f=n-lo,b=f<5/12?9:f>7/12?4:6.5;return `repeating-linear-gradient(135deg,${SO_PAL[lo]} 0 ${b}px,${SO_PAL[hi]} ${b}px 13px)`};
 /* Sek I: Note mit Tendenz bzw. Zwischenstufe (2−, 2–3, 3+), Oberstufe: Punkte mit einer Nachkommastelle */const soGt=(v,pts)=>{if(pts)return (Math.round(v*10)/10).toFixed(1).replace('.',',');const lo=Math.floor(v),f=v-lo;if(f<0.17)return String(lo);if(f<0.38)return lo+'−';if(f<0.62)return lo+'–'+(lo+1);if(f<0.83)return (lo+1)+'+';return String(lo+1)};
 async function loadGrades(){soGrades=null;const g=group;if(!g||!keys?.length)return;let key=keys[0];try{const w=classroomNotes.contentWindow;const k=w.currentSubject+'::'+w.currentClassId;if(keys.includes(k))key=k}catch{}
  try{const D=await classroomCall(classroomNotes,'classroom:heute-data',{key});if(group!==g||!D?.found)return;const map=new Map();for(const [n,v] of Object.entries(D.half||{}))if(Number.isFinite(v))map.set(norm(n),v);soGrades={map,pts:!!D.points,label:D.subjectLabel};renderList()}catch{}}
 function renderList(){
  if(rosterEdit){renderEdit();return}
  if(genderEdit){const anySug=(group?.students||[]).some(s=>!s.deleted&&!s.gender&&guess(s));
   list.innerHTML='<li class="so-g-hint">Antippen wählt m oder w, erneutes Antippen hebt die Auswahl auf.'+(anySug?' Vorschläge aus dem Vornamen sind gestrichelt – sie werden mit „Fertig“ übernommen, bitte kurz prüfen.':'')+'</li>'+(people().map(({s})=>{const sg=s.gender?'':guess(s),hint=s.gender||sg?'':(window.classroomGenderGuess?.(s.name)==='?'?'nicht eindeutig':'unbekannt');return `<li class="so-g-row"><span title="${sg?'Vorschlag aus dem Vornamen':hint?'Vorname '+hint+' – bitte selbst wählen':''}">${esc(s.name)}</span><span class="so-mw" role="group" aria-label="Geschlecht von ${esc(s.name)}">${['m','w'].map(v=>`<button type="button" data-g="${v}" data-gid="${esc(s.id)}" aria-pressed="${s.gender===v}"${sg===v?' class="is-suggestion"':''} aria-label="${v==='m'?'männlich':'weiblich'}">${v}</button>`).join('')}</span></li>`}).join('')||'<li class="so-empty">Keine Treffer.</li>');
   const all=(group?.students||[]).filter(s=>!s.deleted),sugN=all.filter(s=>!s.gender&&guess(s)).length,open=all.filter(s=>!s.gender&&!guess(s)).length;sum.textContent=[sugN?sugN+(sugN===1?' Vorschlag':' Vorschläge'):'',open?open+' offen':''].filter(Boolean).join(' · ')||'Alle mit Angabe';return}
  /* 15.11: Reiter „Name“ zeigt den aktuellen Notenstand (Dezimalzahl, farbig), Reiter „Fehltage“ die Fehltage */const gm=sort!=='absent'?soGrades:null;list.innerHTML=people().map(({s,days})=>{const gv=gm?.map.get(norm(s.name));const badge=gm?(gv==null?'<b class="so-none" title="Noch kein Notenstand">—</b>':`<b class="so-gr" style="background:${soBg(gv,gm.pts)}" title="Aktueller Notenstand ${esc(gm.label)}">${soGt(gv,gm.pts)}</b>`):`<b class="${days.length>=5?'so-many':days.length?'':'so-none'}" title="Fehltage">${days.length}</b>`;return `<li><button type="button" data-id="${esc(s.id)}" aria-current="${s.id===selected}"><span>${esc(s.name)}</span>${badge}</button></li>`}).join('')||'<li class="so-empty">Keine Treffer.</li>';
  const all=(group?.students||[]).filter(s=>!s.deleted),total=all.reduce((n,s)=>n+absences(group,s.id).length,0);
  sum.textContent=all.length?`${all.length} Schüler:innen · ${total} Fehltage insgesamt`:'';
 }
 let colors=null;
 function cellHtml(c,light){const n=typeof c.grade==='number'?Math.max(1,Math.min(6,c.grade)):null,lo=n&&Math.floor(n),hi=n&&Math.ceil(n),col=i=>(light?null:colors?.[i]?.bg)||palette[i];const bg=c.grade==='missing'?'#e5484d':n?(lo===hi?col(lo):(()=>{/* 14.56: Streifenbreite wie in der Notentabelle – 1− mehr Dunkelgrün, 1-2 halb/halb, 2+ mehr Hellgrün */const f=n-lo,b=f<5/12?12:f>7/12?6:9;return `repeating-linear-gradient(135deg,${col(lo)} 0 ${b}px,${col(hi)} ${b}px 18px)`})()):'';const fg=c.grade==='missing'?'#fff':!light&&n&&lo===hi&&colors?.[lo]?.fg?colors[lo].fg:'';const v=typeof c.v==='number'?c.v.toLocaleString('de-DE',{maximumFractionDigits:2}):c.v;return `<span class="so-val" style="${bg?'background:'+bg+';':''}${fg?'color:'+fg+';':''}">${esc(v===''||v==null?'—':v)}</span>`}
 /* 1.631: verschickte Elternbriefe (aus der Glocke, „Text kopieren“) im Profil */
 function letters(person){try{const R=JSON.parse(localStorage.getItem('notenrechner-erinnerungen-v1')||'{}')||{},sc=JSON.parse(localStorage.getItem('classroom-manager-common-v2')||'{}')?.sourceClasses||{},nm=String(person.name||'').trim().toLowerCase(),L=[];
  for(const [k,v] of Object.entries(R)){if(!v||!v.letter)continue;const [subj,cid,,kd,n]=k.split('|');if(n!==nm||sc[subj+'::'+cid]!==group.id)continue;const sl=String(subj||'').replace(/-\d+$/,''),F=sl?sl[0].toUpperCase()+sl.slice(1):'';const H=Array.isArray(v.lh)&&v.lh.length?v.lh:[{date:v.date,count:v.count}];for(const h of H)L.push({d:h.date||'',t:F+(h.count?' · '+h.count+'× '+(kd==='ha'?'Hausaufgaben':'Material')+' fehlend':'')})}
  if(!L.length)return '';L.sort((x,y)=>x.d<y.d?1:-1);return `<section class="so-section${talk?' so-hide':''}"><h4>Elternbriefe</h4>${L.map(x=>`<p><strong>${x.d?fmtDate(x.d):''}</strong> · ${esc(x.t)}</p>`).join('')}</section>`}catch{return ''}}
 async function renderProfile(id){
  const person=group?.students.find(s=>s.id===id);if(!person){profile.innerHTML='<p class="so-hint">Links eine Person wählen.</p>';return}
  selected=id;renderList();const days=absences(group,id),my=++token;
  const P=people().map(x=>x.s.id),pi=P.indexOf(id);profile.innerHTML=(talk?`<div class="so-nav"><button type="button" data-tp="-1" ${pi>0?'':'disabled'} aria-label="Vorherige Person"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></button><h3>${esc(person.name)}</h3><small>${pi+1} von ${P.length} · ${days.length} ${days.length===1?'Fehltag':'Fehltage'}</small><button type="button" data-tp="1" ${pi>=0&&pi<P.length-1?'':'disabled'} aria-label="Nächste Person"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button></div>`:`<div class="so-nh"><h3>${esc(person.name)}</h3></div>`)+`<section class="so-section${talk?' so-hide':''}"><h4>Fehlzeiten</h4><p><strong>${days.length}</strong> ${days.length===1?'Fehltag':'Fehltage'} in ${esc(group.name)}</p>${days.length?'<div class="so-chips">'+days.map(d=>`<span>${fmtDate(d)}</span>`).join('')+'</div>':''}</section>${letters(person)}<p class="so-hint" data-so-loading>Bewertungen werden geladen …</p>`;
  /* 14.56: Notenkarten wie im Elternsprechtag statt der Wertetabellen; Klick auf eine Karte startet die Notenbesprechung (alle Fächer der Klasse nebeneinander) */
  let cards=[],rv={};try{cards=await window.classroomGradeCards(group.id,id);if(talk&&cards.length){const r=await classroomCall(classroomNotes,'classroom:review-get',{name:person.name,keys:cards.map(c=>({key:c.key,half:c.half}))});for(const x of r.items||[])rv[x.key]=x;if(r.palette)colors=r.palette}}catch(error){if(my===token){const l=profile.querySelector('[data-so-loading]');if(l)l.textContent='Bewertungen konnten nicht geladen werden: '+error.message}return}
  if(my!==token)return;profile.querySelector('[data-so-loading]')?.remove();
  if(!cards.length){profile.insertAdjacentHTML('beforeend','<p class="so-hint">Keine Bewertungen gefunden.</p>');return}
  profile.insertAdjacentHTML('beforeend','<div class="so-cards">'+cards.map(c=>'<div class="so-cw" data-key="'+esc(c.key)+'" data-half="'+esc(c.half)+'"'+(talk?'':' title="Klicken: Notenbesprechung"')+'>'+c.html+(talk?rvHtml(c,rv[c.key]):'')+'</div>').join('')+'</div>');
  if(talk)fitCards();
  if(keepTop!=null){profile.scrollTop=keepTop;keepTop=null}
  placePick();
 }
 let talk=false,keepTop=null,pick=null;
 /* 14.59: Notenwahl mittig über dem „wählen“-Feld, nie außerhalb des sichtbaren Bereichs (iPad: unten am Fenster) */
 function placePick(){const P=profile.querySelector('.so-pick');if(!P||!pick)return;const B=P.closest('.so-rv-r')?.querySelector('[data-rf]');if(!B)return;P.style.cssText='position:fixed;right:auto;left:0;top:0;margin:0';
  const b=B.getBoundingClientRect(),w=P.offsetWidth,h=P.offsetHeight,d=profile.getBoundingClientRect(),m=8,x0=Math.max(m,d.left+m),x1=Math.min(innerWidth-m,d.right-m),y0=Math.max(m,d.top+m),y1=Math.min(innerHeight-m,d.bottom-m);
  const cl=(v,a,z)=>Math.max(a,Math.min(v,Math.max(a,z)));P.style.left=cl(b.left+b.width/2-w/2,x0,x1-w)+'px';P.style.top=cl(b.top+b.height/2-h/2,y0,y1-h)+'px'}
 profile.addEventListener('scroll',()=>placePick(),{passive:true});window.addEventListener('resize',()=>placePick());
 /* 14.57: Kartenbreite nach Platz – je Karte mind. 420 px, höchstens 3 nebeneinander (Mac ein Drittel, iPad quer halb, iPad hoch ganz);
    bricht bei einem Drittel eine Notenreihe um (viele Tests o. Ä.), werden alle Karten dieses Schülers halb so breit */
 function fitCards(){const g=profile.querySelector('.so-cards');if(!g||!talk)return;const W=g.clientWidth,max=Math.max(1,Math.min(3,Math.floor((W+12)/(420+12))));const set=n=>g.style.gridTemplateColumns='repeat('+n+',minmax(0,1fr))';set(max);
  if(max===3){const wraps=[...g.querySelectorAll('.ec-b')].some(b=>{const T=[...b.querySelectorAll('.ec-t')].map(x=>x.getBoundingClientRect()).filter(r=>r.width).map(r=>r.top);return T.length>1&&Math.max(...T)-Math.min(...T)>4});if(wraps)set(2)}}
 {let rt=0;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(dlg.open&&talk)fitCards()},150)})}
 const vBtn=(f,o)=>'<button type="button" class="so-rvb'+(o?'':' so-rv0')+'" data-rf="'+f+'" title="Note wählen">'+(o?cellHtml({v:o.text,grade:o.grade}):'<span>wählen</span>')+'</button>';
 function rvHtml(c,r){if(!r||r.error)return '<div class="so-rv"><p class="so-hint">'+esc(r?.error||'Keine Felder für die Besprechung.')+'</p></div>';
  const row=(l,v)=>'<div class="so-rv-r"><span>'+l+'</span>'+v+'</div>',gOf=o=>r.pts?Math.max(1,Math.min(6,(17-Number(o))/3)):o[1]==='-'?+o[0]+.5:(+o[0]+(o[1]==='+'?-1/3:o[1]==='−'?1/3:0)),tile=o=>'<button type="button" data-pv="'+esc(o)+'" aria-label="'+esc(o)+'">'+cellHtml({v:o,grade:gOf(o)},true)+'</button>',clr='<button type="button" data-pv="" class="so-pick-clr" title="Löschen" aria-label="Löschen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button>';
  /* 14.57: kleine Notenwahl direkt am Feld (wie im Sitzplan), 4 Spalten wie am iPhone */
  const V='A',sugT=(/>([^<>]+)<\/span>\s*$/.exec(c.qs?.[r.q]||'')||[])[1]||'',near=(()=>{const t=sugT.replace('-','−').replace(/^([1-6])−([1-6])$/,'$1-$2'),k=r.opts.indexOf(t)>=0?r.opts.indexOf(t):r.opts.indexOf(sugT);return k<0?null:r.opts.slice(Math.max(0,k-3),k+4)})();
  const pk=f=>{if(!(pick&&pick.key===c.key&&pick.f===f))return '';let v=r.pts?'A':V;if(v==='C'&&(!near||pick.all))v='A';
   if(v==='B'){const col=n=>['+','','−','-'+(n+1)].map(x=>x==='-7'?null:n+x).map(o=>o&&r.opts.includes(o)?tile(o):'<i></i>').join('');return '<div class="so-pick so-pick-b">'+[1,2,3,4,5,6].map(n=>'<div>'+col(n)+'</div>').join('')+clr+'</div>'}
   if(v==='C')return '<div class="so-pick so-pick-c">'+near.map(tile).join('')+'<button type="button" class="so-pick-all" data-pall title="Alle Noten">…</button>'+clr+'</div>';
   return '<div class="so-pick so-pick-a'+(r.pts?' so-pick-pts':'')+'">'+r.opts.map(tile).join('')+clr+'</div>'};
  let h='<div class="so-rv"><div class="so-rv-h">Notenbesprechung · '+esc(r.q)+'</div>'+row('Vorschlag <small>(Sonstige Mitarbeit '+esc(r.q)+')</small>',c.qs?.[r.q]||'<span class="so-val so-none-v">—</span>');
  if(r.canReview)h+=row('Selbsteinschätzung',vBtn('self',r.self)+pk('self'))+row('Quartalsnote',vBtn('teacher',r.teacher)+pk('teacher'));
  if(r.canFinal&&r.teacher)h+='<div class="so-rv-h so-rv-h2">Halbjahr im Überblick</div>'+row('Vorschlag <small>(Halbjahr Σ)</small>',c.hj||'<span class="so-val so-none-v">—</span>')+row('Halbjahresnote',vBtn('final',r.final)+pk('final'));
  return h+'</div>'}
 /* 15.12: Symbolknöpfe – im Bearbeiten-Modus „✓ Fertig“ als Text, danach wieder das Symbol */const icoBtn=(b,on,lab)=>{b.dataset.ico??=b.innerHTML;if(on){b.textContent='✓ Fertig';b.classList.remove('so-ic')}else{if(!b.classList.contains('so-ic')||!b.querySelector('svg'))b.innerHTML=b.dataset.ico;b.classList.add('so-ic')}b.setAttribute('aria-label',on?'Fertig':lab)};
 function talkMode(on){talk=on;pick=null;dlg.classList.toggle('so-talk',on);for(const sel of ['[data-so-edit]','[data-so-gender]','[data-so-cmp]','[data-so-talkh]','[data-so-print]'])dlg.querySelector(sel).classList.toggle('so-hide',on);title.textContent=(on?'Notenbesprechung · ':'Schülerübersicht · ')+group.name;dlg.querySelector('[data-so-close]').title=on?'Notenbesprechung beenden':'Schließen'}
 function step(d){const P=people().map(x=>x.s.id),i=P.indexOf(selected),n=P[i+d];if(n){pick=null;renderProfile(n)}}
 /* 15.12: Notenbesprechung als Symbol oben */dlg.querySelector('[data-so-talkh]').onclick=()=>{if(selected){talkMode(true);renderProfile(selected)}};
 profile.addEventListener('click',async e=>{
  if(e.target.closest('[data-so-talk]')){talkMode(true);renderProfile(selected);return}
  const nv=e.target.closest('[data-tp]');if(nv){step(+nv.dataset.tp);return}
  const cw=e.target.closest('.so-cw');if(!cw)return;
  if(!talk){if(e.target.closest('.ec-ka'))return;talkMode(true);renderProfile(selected);return}
  if(pick&&!e.target.closest('.so-pick,[data-rf]')){pick=null;keepTop=profile.scrollTop;renderProfile(selected);return}
  const b=e.target.closest('[data-rf]');if(b){pick=pick&&pick.key===cw.dataset.key&&pick.f===b.dataset.rf?null:{key:cw.dataset.key,f:b.dataset.rf};keepTop=profile.scrollTop;renderProfile(selected);return}
  if(e.target.closest('[data-pall]')&&pick){pick.all=1;keepTop=profile.scrollTop;renderProfile(selected);return}
  const pv=e.target.closest('[data-pv]');if(pv&&pick){const person=group.students.find(s=>s.id===selected);try{await classroomCall(classroomNotes,'classroom:review-set',{key:pick.key,half:cw.dataset.half,name:person.name,field:pick.f,value:pv.dataset.pv})}catch(err){classroomAlert('Konnte nicht gespeichert werden: '+err.message);return}pick=null;keepTop=profile.scrollTop;renderProfile(selected)}});
 /* 14.68: Notenauswahl schließt bei Klick/Tipp irgendwo außerhalb */dlg.addEventListener('pointerdown',e=>{if(pick&&!e.target.closest('.so-pick,[data-rf]')){pick=null;keepTop=profile.scrollTop;renderProfile(selected)}},true);
 document.addEventListener('keydown',e=>{if(!dlg.open||!talk||e.altKey||e.metaKey||e.ctrlKey||e.target.isContentEditable||document.querySelector('.so-pick')||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();step(1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();step(-1)}else if(e.key==='Escape'){e.preventDefault();if(pick){pick=null;keepTop=profile.scrollTop;renderProfile(selected);return}talkMode(false);renderProfile(selected)}});
 /* 14.95: back = {label,fn} – prominenter Rück-Knopf, z. B. von „Heute“ */let back=null;
 async function open({classId=null,studentId=null,back:bk=null}={}){back=bk;{const bb=dlg.querySelector('[data-so-back]');bb.hidden=!bk;if(bk)bb.querySelector('span').textContent=bk.label||'Zurück'}
  group=currentGroup(classId);if(!group){await classroomAlert('Bitte zuerst im Noten-Manager eine Klasse wählen.');return}
  keys=Object.entries(classroomModel.sourceClasses||{}).filter(([,v])=>v===group.id).map(([k])=>k);loadGrades();
  talkMode(false);title.textContent='Schülerübersicht · '+group.name;search.value='';selected=null;genderEdit=false;rosterEdit=false;confirmId=null;renameId=null;editMsg='';{const eb=dlg.querySelector('[data-so-edit]');/* 15.12 */icoBtn(eb,false,'Bearbeiten');eb.classList.remove('so-primary');eb.hidden=false;dlg.querySelector('[data-so-gender]').hidden=false}icoBtn(dlg.querySelector('[data-so-gender]'),false,'Geschlecht');dlg.querySelector('[data-so-gender]').classList.remove('so-primary');dlg.querySelector('.so-sort').hidden=false;renderList();
  if(!dlg.open)dlg.showModal();
  cmpData=null;cmpMode(false);dlg.querySelector('[data-so-cmp]').hidden=keys.length<2;
  const first=studentId||(()=>{/* 14.84: ohne Vorgabe die erste Person der Liste zeigen */try{return people()[0]?.s.id||null}catch{return null}})();if(first)renderProfile(first);else profile.innerHTML='<p class="so-hint">Links eine Person wählen. Die Zahl rechts neben dem Namen sind die Fehltage.</p>';
  setTimeout(()=>(first?profile:search).focus(),0);
 }
 /* ---------- 10.65: Fächervergleich ---------- */
 let cmpData=null,cmpOn=false;const cmpState={a:'',b:'',hy:'',lv:'hj',exA:'',exB:'',sort:'name'};
 const cmpSec=dlg.querySelector('.so-cmp'),bodyEl=dlg.querySelector('.so-body');
 const loadCmp=()=>cmpData||(cmpData=classroomCall(classroomNotes,'classroom:subject-compare',{keys}).then(r=>r.subjects||[]).catch(e=>{cmpData=null;throw e}));
 const asGrade=(v,sys)=>v==null?null:sys==='gradePoints'?Math.max(1,Math.min(6,(17-v)/3)):v;
 const tend=v=>{const t=Math.round(v*3)/3,b=Math.round(t);return t<b-1e-6?b+'+':t>b+1e-6?b+'−':String(b)};
 const fmt=(v,sys,rounded)=>v==null?'—':sys==='gradePoints'?String(Math.round(v)):rounded?String(roundG(v)):tend(v);
 const roundG=v=>Math.max(1,Math.min(6,Math.ceil(Number(v)-0.5-1e-10)));
 const chip=(v,sys,rounded)=>v==null?'<span class="so-val so-none-v">—</span>':cellHtml({v:fmt(v,sys,rounded),grade:rounded&&sys!=='gradePoints'?roundG(v):asGrade(v,sys)});
 const dDe=d=>/^\d{4}-\d\d-\d\d$/.test(d||'')?d.slice(8,10)+'.'+d.slice(5,7)+'.':'';
 const hyLabels=data=>{const out=[];for(const x of data)for(const h of x.halfYears)if(h.label&&!out.includes(h.label))out.push(h.label);for(const x of data)for(const e of x.exams)if(e.halfYear&&!out.includes(e.halfYear))out.push(e.halfYear);return out};
 const examsIn=(x,hy)=>x.exams.filter(e=>!hy||e.halfYear===hy).sort((p,q)=>(p.date||'9').localeCompare(q.date||'9'));
 /* Variante 2: zwei Fächer der Klasse nebeneinander */
 function cmpMode(on){cmpOn=on;cmpSec.hidden=!on;bodyEl.hidden=on;const b=dlg.querySelector('[data-so-cmp]');/* 15.12: Symbol bleibt – aktiv markiert, Titel nennt den Rückweg */b.classList.toggle('so-on',on);b.title=on?'Zurück zur Schülerübersicht':'Fächer vergleichen: zwei Fächer dieser Klasse je Schüler:in nebeneinander';b.setAttribute('aria-pressed',on?'true':'false');b.classList.toggle('so-primary',false);for(const sel of ['[data-so-edit]','[data-so-gender]'])dlg.querySelector(sel).hidden=on||dlg.querySelector(sel).dataset.hideCmp==='1';dlg.querySelector('[data-so-talkh]').hidden=on;title.textContent=(on?'Fächer vergleichen · ':'Schülerübersicht · ')+(group?.name||'')}
 async function renderCmp(){cmpSec.innerHTML='<p class="so-hint">Wird berechnet …</p>';let data;try{data=await loadCmp()}catch(e){cmpSec.innerHTML='<p class="so-hint">Konnte nicht geladen werden: '+esc(e.message)+'</p>';return}
  const S=cmpState,byKey=k=>data.find(x=>x.key===k);if(!byKey(S.a))S.a=data[0]?.key||'';if(!byKey(S.b)||S.b===S.a)S.b=(data.find(x=>x.key!==S.a)||{}).key||'';const A=byKey(S.a),B=byKey(S.b);if(!A||!B){cmpSec.innerHTML='<p class="so-hint">In dieser Klasse gibt es nur ein Fach.</p>';return}
  const hys=hyLabels([A,B]);if(!hys.includes(S.hy))S.hy=hys.at(-1)||'';
  const hA=A.halfYears.find(y=>y.label===S.hy),hB=B.halfYears.find(y=>y.label===S.hy),qs=(hA?.quarters.length>=(hB?.quarters.length||0)?hA?.quarters:hB?.quarters)||[],eA=examsIn(A,S.hy),eB=examsIn(B,S.hy);
  const levels=[...qs.map((q,i)=>['q'+i,q]),['hj','Halbjahr'],['ka','Klassenarbeit']];if(!levels.some(l=>l[0]===S.lv))S.lv='hj';
  if(!eA.some(e=>e.id===S.exA))S.exA=eA[0]?.id||'';if(!eB.some(e=>e.id===S.exB))S.exB=eB[0]?.id||'';
  const opt=(list,sel,lab)=>list.map(x=>'<option value="'+esc(x.key??x.id)+'"'+((x.key??x.id)===sel?' selected':'')+'>'+esc(lab(x))+'</option>').join('');
  const exLab=e=>[e.label,dDe(e.date),e.topic].filter(Boolean).join(' · ');
  const seg=(items,cur,attr)=>'<div class="so-sort so-cseg">'+items.map(([k,l,dis])=>'<button type="button" '+attr+'="'+k+'" aria-pressed="'+(k===cur)+'"'+(dis?' disabled':'')+'>'+esc(l)+'</button>').join('')+'</div>';
  const get=(X,h,ex,name)=>{if(S.lv==='ka'){const e=ex.find(e=>e.id===(X===A?S.exA:S.exB));return e?{v:e.values[name]??null,sys:e.system==='gradePoints'?'gradePoints':X.system,r:false}:{v:null,sys:X.system}}const st=h?.students[name];if(S.lv==='hj')return {v:st?.hj??null,sys:X.system,r:true};return {v:st?.q[+S.lv.slice(1)]??null,sys:X.system,r:false}};
  /* ganze Notenstufe so, wie die Note angezeigt wird (3+ zählt als 3) */const stepOf=x=>{const g=asGrade(x.v,x.sys);return roundG(x.r||x.sys==='gradePoints'?g:Math.round(g*3)/3)};
  const pts=A.system==='gradePoints'&&B.system==='gradePoints'&&S.lv!=='ka'||S.lv==='ka'&&[...eA,...eB].every(e=>e.system==='gradePoints'),lim=pts?4:2;
  const names=(group?.students||[]).filter(s=>!s.deleted).map(s=>String(s.name||'').trim()).filter(Boolean);
  let rows=names.map(n=>{const a=get(A,hA,eA,n),b=get(B,hB,eB,n);let d=null;if(a.v!=null&&b.v!=null)d=pts?Math.round(b.v)-Math.round(a.v):stepOf(b)-stepOf(a);return {n,a,b,d}});
  if(S.sort==='diff')rows.sort((x,y)=>(y.d==null?-1:Math.abs(y.d))-(x.d==null?-1:Math.abs(x.d))||x.n.localeCompare(y.n,'de'));
  const big=r=>r.d!=null&&Math.abs(r.d)>=lim;
  const dHtml=d=>{if(d==null)return '<span class="so-none-v">—</span>';if(Math.abs(d)<1e-6)return '<span class="so-df so-eq">0</span>';const a=Math.abs(d),t=Number.isInteger(Math.round(a*1e6)/1e6)?String(Math.round(a)):a.toLocaleString('de-DE',{maximumFractionDigits:1});return '<span class="so-df '+(d>0?'so-dn':'so-up')+(a>=lim?' so-big':'')+'" title="'+(d>0?esc(B.subjectLabel)+' schlechter':esc(B.subjectLabel)+' besser')+'">'+(d>0?'▼':'▲')+' '+t+'</span>'};
  const mean=(list,side)=>{const v=list.map(r=>r[side]).filter(x=>x.v!=null).map(x=>x.sys==='gradePoints'?x.v:(x.r?roundG(x.v):x.v));if(!v.length)return '—';return (v.reduce((s,x)=>s+x,0)/v.length).toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1})};
  const lvLabel=(levels.find(l=>l[0]===S.lv)||[])[1]||'';
  cmpSec.innerHTML='<div class="so-cbar"><select data-c="a" aria-label="Erstes Fach">'+opt(data,S.a,x=>x.subjectLabel)+'</select><span class="so-cvs">vs.</span><select data-c="b" aria-label="Zweites Fach">'+opt(data.filter(x=>x.key!==S.a),S.b,x=>x.subjectLabel)+'</select>'+(hys.length>1?'<select data-c="hy" aria-label="Halbjahr">'+hys.map(h=>'<option'+(h===S.hy?' selected':'')+'>'+esc(h)+'</option>').join('')+'</select>':'')
   +seg(levels.map(([k,l])=>[k,l,k==='ka'&&!(eA.length&&eB.length)]),S.lv,'data-lv')+seg([['name','A–Z'],['diff','Unterschied']],S.sort,'data-cs')+'</div>'
   +(S.lv==='ka'?'<div class="so-cbar so-cex"><label>'+esc(A.subjectLabel)+' <select data-c="exA">'+opt(eA,S.exA,exLab)+'</select></label><label>'+esc(B.subjectLabel)+' <select data-c="exB">'+opt(eB,S.exB,exLab)+'</select></label></div>':'')
   +'<div class="so-ctw"><table class="so-ctab"><thead><tr><th>Schüler:in</th><th>'+esc(A.subjectLabel)+'</th><th>'+esc(B.subjectLabel)+'</th><th>Unterschied</th></tr></thead><tbody>'
   +rows.map(r=>'<tr class="'+(big(r)?'so-hl':'')+'"><td class="so-cn">'+esc(r.n)+'</td><td>'+chip(r.a.v,r.a.sys,r.a.r)+'</td><td>'+chip(r.b.v,r.b.sys,r.b.r)+'</td><td>'+dHtml(r.d)+'</td></tr>').join('')+'</tbody></table></div>'
   +'<div class="so-cfoot"><span><i class="so-dot"></i>'+rows.filter(big).length+' mit '+(pts?'4 oder mehr Punkten':'2 oder mehr Notenstufen')+' Abstand</span><span>'+esc(lvLabel)+' · Ø '+esc(A.subjectLabel)+' '+mean(rows,'a')+' · Ø '+esc(B.subjectLabel)+' '+mean(rows,'b')+'</span></div>'
   +'<p class="so-hint so-cnote">▼ = im zweiten Fach schlechter, ▲ = besser. Der Unterschied zählt ganze Notenstufen (gerundete Noten). Halbjahr: Zeugnisnote; Quartale und Klassenarbeiten mit Tendenz.</p>';
  cmpSec.querySelectorAll('select[data-c]').forEach(el=>el.onchange=()=>{S[el.dataset.c]=el.value;if(el.dataset.c==='a'&&S.b===S.a)S.b='';renderCmp()});
  cmpSec.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{S.lv=b.dataset.lv;renderCmp()});cmpSec.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>{S.sort=b.dataset.cs;renderCmp()})}
 function cmpPrint(){const c=cmpSec.cloneNode(true);const parts=[...cmpSec.querySelectorAll('select')].map(x=>x.selectedOptions[0]?.textContent||'');const lv=cmpSec.querySelector('[data-lv][aria-pressed=true]')?.textContent||'';c.querySelectorAll('.so-cbar').forEach(x=>x.remove());return '<h3>'+esc(parts[0]+' / '+parts[1]+' · '+lv+(cmpState.hy?' · '+cmpState.hy:''))+'</h3>'+c.innerHTML}
 dlg.querySelector('[data-so-cmp]').onclick=()=>{cmpMode(!cmpOn);if(cmpOn)renderCmp()};
 dlg.addEventListener('close',()=>{if(cmpOn)cmpMode(false)});
 window.classroomOpenStudentOverview=open;/* 14.94: für „Mein Stand“ */window.classroomSoState=()=>({group,selected,dlg,people:()=>people().map(x=>x.s)});
 list.onclick=e=>{if(rosterEdit){const m=e.target.closest('[data-so-minus]'),d=e.target.closest('[data-so-del]'),n=e.target.closest('[data-so-name]');if(d){removePerson(d.dataset.soDel);return}if(m){confirmId=confirmId===m.dataset.soMinus?null:m.dataset.soMinus;renderList();return}if(n){confirmId=null;renameId=n.dataset.soName;renderList();return}return}const g=e.target.closest('button[data-g]');if(g){setGender(g.dataset.gid,g.dataset.g);return}const b=e.target.closest('button[data-id]');if(b)renderProfile(b.dataset.id)};
 const gBtn=dlg.querySelector('[data-so-gender]');const paintG=()=>{icoBtn(gBtn,genderEdit,'Geschlecht');gBtn.classList.toggle('so-primary',genderEdit);gBtn.setAttribute('aria-pressed',String(genderEdit));dlg.querySelector('.so-sort').hidden=genderEdit};
 gBtn.onclick=()=>{if(genderEdit)applySuggestions();else rejected.clear();genderEdit=!genderEdit;paintG();renderList()};dlg.addEventListener('close',()=>{if(genderEdit){genderEdit=false;paintG()}});
 const eBtn=dlg.querySelector('[data-so-edit]');const paintE=()=>{icoBtn(eBtn,rosterEdit,'Bearbeiten');eBtn.classList.toggle('so-primary',rosterEdit);eBtn.setAttribute('aria-pressed',String(rosterEdit));gBtn.hidden=rosterEdit;dlg.querySelector('.so-sort').hidden=rosterEdit||genderEdit;eBtn.hidden=genderEdit};
 eBtn.onclick=()=>{rosterEdit=!rosterEdit;confirmId=null;renameId=null;editMsg='';if(rosterEdit&&genderEdit){genderEdit=false;paintG()}paintE();renderList();if(rosterEdit)setTimeout(()=>list.querySelector('[data-so-add]')?.focus(),0)};
 gBtn.addEventListener('click',()=>paintE());
 dlg.addEventListener('close',()=>{if(rosterEdit){rosterEdit=false;paintE()}});
 search.oninput=renderList;
 dlg.querySelector('.so-sort').onclick=e=>{const b=e.target.closest('button[data-sort]');if(!b)return;sort=b.dataset.sort;for(const x of dlg.querySelectorAll('.so-sort button'))x.setAttribute('aria-pressed',String(x===b));renderList()};
 dlg.querySelector('[data-so-back]').onclick=()=>{const f=back?.fn;back=null;if(talk)talkMode(false);dlg.close();f?.()};dlg.querySelector('[data-so-close]').onclick=()=>{if(talk){talkMode(false);renderProfile(selected);return}dlg.close()};dlg.addEventListener('close',()=>{if(talk)talkMode(false)});
 /* 14.67: Pfeiltasten links/rechts wechseln den Schüler (außer in Eingabefeldern und in der Notenbesprechung) */document.addEventListener('keydown',e=>{if(!dlg.open||talk||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')||e.altKey||e.metaKey||e.ctrlKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable)return;const B=[...dlg.querySelectorAll('.so-list ol li button[aria-current]')];if(!B.length)return;let i=B.findIndex(b=>b.getAttribute('aria-current')==='true');const j=i<0?0:Math.max(0,Math.min(B.length-1,i+(e.key==='ArrowRight'?1:-1)));if(j===i)return;e.preventDefault();B[j].click();requestAnimationFrame(()=>{const n=dlg.querySelectorAll('.so-list ol li button[aria-current]')[j];n?.scrollIntoView({block:'nearest'});n?.focus({preventScroll:true})})});
 dlg.addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target===search&&search.value){e.preventDefault();search.value='';renderList()}});
 /* 15.12: Drucken-Knopf öffnet ein Menü – Leistungsstand (aktuelle Person / alle) oder die Übersicht wie angezeigt */
 const PI=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
 let prMenu=null;const prClose=()=>{prMenu?.remove();prMenu=null;dlg.querySelector('[data-so-print]').setAttribute('aria-expanded','false');document.removeEventListener('pointerdown',prOut,true)};
 const prOut=e=>{if(prMenu&&!prMenu.contains(e.target)&&!e.target.closest?.('[data-so-print]'))prClose()};
 dlg.querySelector('[data-so-print]').onclick=e=>{e.stopPropagation();if(prMenu){prClose();return}const btn=e.currentTarget,L=window.classroomLeistungsstand,cur=people().find(x=>x.s.id===selected)?.s,n=people().length;
  prMenu=document.createElement('div');prMenu.className='so-prm';prMenu.setAttribute('role','menu');
  prMenu.innerHTML=(L&&cur?'<button type="button" role="menuitem" data-pm="one">'+PI('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>')+'<span>Leistungsstand · '+esc(cur.name)+'<small>Blatt für die Schülerin/den Schüler (PDF)</small></span></button>':'')
   +(L&&n?'<button type="button" role="menuitem" data-pm="all">'+PI('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.2.6 3.5 2.8 3.5 6"/>')+'<span>Leistungsstand · alle '+n+'<small>für die ganze Lerngruppe (PDF)</small></span></button><hr>':'')
   +'<button type="button" role="menuitem" data-pm="view">'+PI('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>')+'<span>Übersicht wie angezeigt<small>bisheriges „Drucken“ – nur für dich</small></span></button>';
  dlg.append(prMenu);btn.setAttribute('aria-expanded','true');const r=btn.getBoundingClientRect(),dr=dlg.getBoundingClientRect();prMenu.style.top=(r.bottom-dr.top+6)+'px';prMenu.style.right=Math.max(8,dr.right-r.right)+'px';
  prMenu.onclick=ev=>{const b=ev.target.closest('[data-pm]');if(!b)return;const k=b.dataset.pm;prClose();if(k==='view')printView();else L?.(k==='one'?'one':'all')};
  document.addEventListener('pointerdown',prOut,true)};
 dlg.addEventListener('keydown',e=>{if(prMenu&&e.key==='Escape'){e.preventDefault();e.stopPropagation();prClose()}},true);
 dlg.addEventListener('close',()=>prClose());
 function printView(){
  const w=window.open('','_blank');if(!w){classroomAlert('Bitte Pop-ups für den Druck erlauben.');return}
  for(const d of profile.querySelectorAll('details'))d.open=true;
  w.document.write(`<!doctype html><html lang="de"><head><meta charset="utf-8"><title>${esc(title.textContent)}</title><style>${printCss}${[...document.head.querySelectorAll('style')].find(x=>x.textContent.includes('.ec-r{'))?.textContent||''}.so-cards{display:block}.so-cw{break-inside:avoid;margin:0 0 10px}.so-nh button{display:none}</style></head><body><p class="so-print-class">${esc(title.textContent)} · ${new Date().toLocaleDateString('de-DE')}</p>${cmpOn?cmpPrint():profile.innerHTML}</body></html>`);w.document.close();setTimeout(()=>{w.focus();w.print()},250);
 }
 dlg.addEventListener('cancel',e=>{if(talk){e.preventDefault();if(pick){pick=null;renderProfile(selected);return}talkMode(false);renderProfile(selected)}});
 {const st=document.createElement('style');st.textContent=/* 14.56 */'.so-head .so-ic{width:40px;height:40px;padding:0!important;display:inline-grid;place-items:center;position:relative;color:#2f5f9b}.so-head .so-ic>svg:first-child{width:20px;height:20px}.so-head .so-ic .so-cv{position:absolute;right:2px;bottom:2px;width:9px;height:9px}.so-head .so-ic.so-on,.so-head .so-ic[aria-expanded=true]{border-color:#2f5f9b;box-shadow:0 0 0 3px #d9e7fb}.so-prm{position:absolute;z-index:40;width:300px;background:#fff;border:1px solid #dce3ef;border-radius:14px;box-shadow:0 12px 32px rgba(35,61,96,.18);padding:6px}.so-prm button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:9px 10px;border:0;border-radius:9px;background:none;font:inherit;color:#243247;cursor:pointer}.so-prm button:hover,.so-prm button:focus-visible{background:#eaf0fa;outline:none}.so-prm svg{width:18px;height:18px;flex:none;color:#2f5f9b}.so-prm small{display:block;color:#66758a;font-size:12px}.so-prm hr{border:0;border-top:1px solid #eef2f7;margin:4px 6px}'+'.so-head .so-x{width:40px;padding:0!important;display:inline-grid;place-items:center}.so-head .so-x svg{width:20px;height:20px}.so-head .so-hide{display:none!important}'
  +'.student-overview.so-talk{width:min(1500px,calc(100vw - 24px))}.so-talk .so-body{grid-template-columns:minmax(0,1fr)}.so-talk .so-list{display:none}'
  +'.so-nh{display:flex;align-items:center;gap:12px;margin:0 0 12px}.so-nh h3{margin:0}.so-nh button,.so-nav button{min-height:34px;padding:5px 12px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:#2f5f9b;cursor:pointer;font-size:.88rem}'
  +'.so-nav{display:flex;align-items:center;gap:12px;margin:0 0 12px}.so-nav h3{margin:0}.so-nav small{color:#66758a}.so-nav button{width:40px;padding:0;display:inline-grid;place-items:center}.so-nav button svg{width:20px;height:20px}.so-nav button:disabled{opacity:.35;cursor:default}.so-nav button[data-tp="1"]{margin-left:auto}.so-nav button[data-tp="-1"]{order:-1}'
  +'.so-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(420px,1fr));gap:12px;align-items:start}.so-cw{display:flex;flex-direction:column;gap:0}.so-cw .ec{margin:0}.student-overview:not(.so-talk) .so-cw .ec{cursor:pointer;transition:box-shadow .15s}.student-overview:not(.so-talk) .so-cw .ec:hover{box-shadow:0 0 0 2px #c9d8ee}'
  +'.so-talk .so-cw .ec{border-bottom-left-radius:0;border-bottom-right-radius:0}.so-rv{border:1px solid #dfe6ef;border-top:0;border-radius:0 0 18px 18px;background:#f4f7fb;padding:10px 16px 12px}.so-rv-h{font-size:.78rem;font-weight:700;color:#2f5f9b;text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}.so-rv-h2{margin-top:12px;padding-top:10px;border-top:1px solid #dfe6ef}'
  +'.so-rv-r{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 0;font-size:.92rem;color:#3d4b5e}.so-rv-r small{color:#66758a}.so-rv-r .est-v,.so-rv-r .so-val{min-width:48px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:9px;font-weight:700}'
  +'.so-rvb{border:0;background:none;padding:0;cursor:pointer;border-radius:10px}.so-rvb .so-val{min-width:64px}.so-rv0 span{display:inline-flex;align-items:center;justify-content:center;min-width:64px;height:32px;border:1.5px dashed #9fb3cf;border-radius:9px;color:#2f5f9b;font-size:.84rem;background:#fff}'
  +'.so-rv-r{position:relative}.so-pick{position:absolute;right:0;top:calc(100% + 4px);z-index:5;display:grid;gap:4px;padding:6px;border:1px solid #cbd6e5;border-radius:12px;background:#fff;box-shadow:0 10px 28px #1c2b4630}.so-pick button{padding:0;border:1px solid transparent;border-radius:8px;background:none;cursor:pointer}.so-pick button .so-val{width:100%;min-width:0;height:28px;font-size:.84rem;border-radius:7px}.so-pick button:hover{border-color:#2f5f9b}.so-pick .so-val{white-space:nowrap;padding:0 2px}.so-rv-r:has(.so-pick-c) .so-rvb{display:none}'
  +'.so-pick-a{grid-template-columns:repeat(4,46px)}.so-pick-a.so-pick-pts{grid-template-columns:repeat(4,46px)}.so-pick-b{grid-template-columns:repeat(6,44px)}.so-pick-b>div{display:grid;gap:4px}.so-pick-b i{height:30px}.so-pick-c{position:static;margin-left:auto;grid-auto-flow:column;grid-auto-columns:44px;box-shadow:none;border-color:#dce3ef;padding:4px}'
  +'.so-pick .so-pick-clr,.so-pick .so-pick-all{height:30px;display:inline-grid;place-items:center;border:1px solid #dce3ef;color:#66758a}.so-pick .so-pick-clr{color:#d92d20;border-color:#f3c3bd}.so-pick .so-pick-clr svg{width:16px;height:16px}.so-pick .so-pick-clr:hover{border-color:#d92d20}.so-pick-a .so-pick-clr{grid-column:-4/-1}.so-pick-b .so-pick-clr{grid-column:5/7}.so-hide{display:none!important}';
  document.head.append(st)}
 window.addEventListener('message',e=>{const m=e.data;if(m?.type==='classroom:open-profile'&&(e.source===classroomNotes.contentWindow||e.source===classroomSeats.contentWindow))open({classId:m.classId||null,studentId:m.studentId||null})});
 const base='.so-section{margin:0 0 14px;padding:12px 14px;border:1px solid #dce3ef;border-radius:12px;background:#fff}.so-section h4{margin:0 0 8px;font-size:.92rem;color:#315f99}.so-section p{margin:0 0 6px}'
  +''
  +'.so-val{display:inline-flex;align-items:center;justify-content:center;min-width:52px;height:26px;padding:0 8px;border-radius:7px;background:#f1f4f8;font-weight:650;font-size:.9rem;color:#24334b;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
  +'.so-chips{display:flex;flex-wrap:wrap;gap:6px}.so-chips span{padding:2px 8px;border-radius:999px;background:#f1f3f6;border:1px solid #d5dbe3;font-size:.8rem}'
  +'details summary{cursor:pointer;margin-top:10px;font-size:.84rem;color:#315f99}.so-hint{color:#66758a}h3{margin:0 0 12px}'
  +'.so-ctab{border-collapse:collapse;width:100%}.so-ctw{overflow-x:auto}.so-ctab th{font-size:.7rem;text-transform:uppercase;letter-spacing:.04em;color:#66758a;font-weight:650;padding:6px 6px;border-bottom:1.5px solid #dce3ef;text-align:center;white-space:nowrap}.so-ctab th:first-child{text-align:left}.so-ctab td{padding:5px 6px;border-bottom:1px solid #eef2f7;text-align:center}.so-ctab .so-val{min-width:44px;height:24px}.so-cn{text-align:left!important;font-weight:600;white-space:nowrap}.so-none-v{color:#a3adbb;background:none!important}.so-df{display:inline-block;font-weight:700;font-size:.85rem;padding:2px 8px;border-radius:7px;white-space:nowrap}.so-eq{color:#a3adbb}.so-up{color:#2c7a4b}.so-dn{color:#b5521d}.so-big.so-dn{background:#fde8dc}.so-big.so-up{background:#dff3e6}.so-hl .so-cn::before,.so-dot{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#d9822b;margin-right:7px;vertical-align:1px}.so-cfoot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:10px;color:#66758a;font-size:.85rem}.so-cnote{font-size:.8rem;margin-top:8px}.so-ctab tbody tr:hover{background:#f7f9fd}';
 const printCss='body{font:13px/1.4 -apple-system,system-ui,sans-serif;color:#24334b;margin:16mm}'+base+'.so-print-class{color:#66758a;margin:0 0 6px}details summary{display:none}.so-section{break-inside:avoid}';
 const style=document.createElement('style');style.textContent=
  '.student-overview{width:min(1120px,calc(100vw - 24px));height:min(860px,calc(100dvh - 32px));padding:0;border:1px solid #dce3ef;border-radius:18px;color:#24334b;background:#f6f8fc;box-shadow:0 18px 60px #1c2b4630;font:15px/1.45 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}'
  +'.student-overview[open]{display:flex;flex-direction:column}.student-overview::backdrop{background:#1c2b4638}'
  +'.so-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;background:#fff;border-bottom:1px solid #dce3ef}.so-head h2{margin:0;font-size:1.15rem}.so-head .so-back{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px 0 10px;border-radius:10px;border:1px solid #2f5f9b;background:#2f5f9b;color:#fff;font:inherit;font-weight:600;cursor:pointer;flex:none;margin-right:-4px}.so-head .so-back[hidden]{display:none}.so-head .so-back svg{width:18px;height:18px}.so-head:has(.so-back:not([hidden])) h2{margin-right:auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.so-head:has(.so-back:not([hidden])) .so-head-actions button{white-space:nowrap}.so-head-actions{display:flex;gap:8px}'
  +'.student-overview button{font:inherit}.so-head button{min-height:36px;padding:6px 14px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:var(--primary,#2f5f9b);font-size:.9rem;cursor:pointer}'
  +'.so-body{flex:1;min-height:0;display:grid;grid-template-columns:280px minmax(0,1fr)}'
  +'.so-head button.so-primary{background:#2f5f9b;border-color:#2f5f9b;color:#fff;font-weight:600}.so-g-hint{list-style:none;font-size:.82rem;color:#66758a;padding:2px 6px 6px}.so-g-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:5px 6px;border-radius:8px}.so-g-row>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.so-mw{display:inline-flex;gap:2px;padding:2px;border-radius:999px;background:#e7edf6;flex:none}.so-mw button{width:30px;height:26px;border:0;border-radius:999px;background:transparent;color:#66778f;font-size:.9rem;cursor:pointer}.so-mw button.is-suggestion{box-shadow:inset 0 0 0 1.5px #2f5f9b;outline:1px dashed #2f5f9b;outline-offset:-4px;color:#2f5f9b}.so-mw button[aria-pressed=true]{background:#2f5f9b;color:#fff;font-weight:600}.so-sort[hidden]{display:none!important}'
  +'.so-list{display:flex;flex-direction:column;gap:8px;min-height:0;padding:12px;border-right:1px solid #dce3ef;background:#fff}'
  +'.so-list input{box-sizing:border-box;width:100%;min-height:36px;padding:6px 10px;border:1px solid #cbd6e5;border-radius:9px;font:inherit}'
  +'.so-sort{display:inline-flex;gap:2px;padding:3px;border-radius:9px;background:#e7edf6;align-self:flex-start}.so-sort button{border:0;background:none;padding:3px 12px;border-radius:7px;color:#66758a;font-size:.84rem;cursor:pointer}.so-sort button[aria-pressed=true]{background:#fff;color:var(--primary,#2f5f9b);font-weight:650;box-shadow:0 1px 3px #1c2b4626}'
  +'.so-list ol{flex:1;min-height:0;overflow:auto;margin:0;padding:0;list-style:none}.so-list li button{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:7px 9px;border:0;border-radius:8px;background:none;text-align:left;color:#24334b;cursor:pointer;font-size:.92rem}.so-list li button:hover{background:#f3f6fb}.so-list li button[aria-current=true]{background:#e8f0fb;font-weight:600}'
  +'.so-list b{min-width:24px;padding:1px 7px;border-radius:999px;background:#f1f3f6;font-size:.78rem;text-align:center;color:#4a5b73}.so-list b.so-none{color:#a3adbb}.so-list b.so-many{background:#fbcbc7;color:#7a1d16}.so-list b.so-gr{min-width:44px;border-radius:7px;color:#1f2a3d;font-weight:700}.so-list b.g1{background:#5fcf91}.so-list b.g2{background:#b9e08f}.so-list b.g3{background:#fff36b}.so-list b.g4{background:#f6d36b}.so-list b.g5{background:#e6877d}.so-list b.g6{background:#c8635e}.so-list b.g12{background:repeating-linear-gradient(135deg,#5fcf91 0 5px,#b9e08f 5px 10px)}.so-list b.g23{background:repeating-linear-gradient(135deg,#b9e08f 0 5px,#fff36b 5px 10px)}.so-list b.g34{background:repeating-linear-gradient(135deg,#fff36b 0 5px,#f6d36b 5px 10px)}.so-list b.g45{background:repeating-linear-gradient(135deg,#f6d36b 0 5px,#e6877d 5px 10px)}.so-list b.g56{background:repeating-linear-gradient(135deg,#e6877d 0 5px,#c8635e 5px 10px)}'
  +'.so-e-add{list-style:none;display:flex;flex-direction:column;gap:4px;padding:2px 2px 10px;border-bottom:1px solid #eef2f7;margin-bottom:6px}.so-e-add>div{display:flex;gap:6px}.so-list li.so-e-add input{flex:1;min-width:0;width:auto}.so-list li.so-e-add button{flex:none;display:inline-flex;align-items:center;justify-content:center;padding:0;width:40px;height:40px;border:0;border-radius:10px;background:#2f5f9b;color:#fff;font-size:1.3rem;font-weight:700;cursor:pointer}.so-e-add small{font-size:.76rem;color:#8a97a8}.so-e-add .so-e-msg{color:#1f6b3d}'
  +'.so-e-row{display:flex;align-items:center;gap:8px;padding:3px 4px;border-radius:8px}.so-e-row.so-e-conf{background:#fdecec}.so-list li .so-e-minus{flex:none;width:22px;height:22px;padding:0;border-radius:50%;background:#d92d20;color:#fff;font-weight:800;font-size:1rem;line-height:1;display:inline-flex;align-items:center;justify-content:center}.so-list li .so-e-minus:hover{background:#b42318}.so-list li .so-e-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.so-list li .so-e-del{flex:none;width:auto;padding:4px 10px;border:1px solid #efb4b4;border-radius:8px;background:#fff;color:#b42318;font-size:.84rem;font-weight:600}.so-e-row input{width:100%}'
  +'.so-class-sum{margin:0;font-size:.78rem;color:#66758a}.so-empty{color:#66758a;padding:8px}'
  +'.so-profile{overflow:auto;padding:16px 18px}'+base
  +'.so-cmp{flex:1;min-height:0;overflow:auto;padding:16px 18px}.so-cmp[hidden],.so-body[hidden]{display:none!important}.so-cmp .so-ctw{background:#fff;border:1px solid #dce3ef;border-radius:12px;padding:6px 12px}.so-cbar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:12px}.so-cbar select{min-height:36px;padding:4px 10px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:#2f5f9b;font:inherit;font-weight:600}.so-cvs{color:#66758a;font-size:.85rem}.so-cseg{align-self:center}.so-cseg button[disabled]{opacity:.4;cursor:default}.so-cex label{display:flex;align-items:center;gap:6px;font-size:.88rem;color:#66758a}.so-cex select{max-width:340px}'
  +'@media(max-width:720px){.so-body{grid-template-columns:1fr;grid-template-rows:42% 58%}.so-list{border-right:0;border-bottom:1px solid #dce3ef}}';
 document.head.append(style);
})();
;

/* ==== elternsprechtag.js ==== */
/* 13.86: Elternsprechtag – IServ-Terminseite kopieren (⌘A, ⌘C) und einfügen. Die App erkennt Tage, Zeiten und Namen,
   ordnet die Kinder deinen Klassen zu und zeigt je Gespräch alle Bewertungen aus allen Fächern (wie die Schülerübersicht),
   Fehltage und ein Notizfeld. Alles bleibt auf diesem Gerät. Geöffnet über „Elternsprechtag“ im Noten-Manager (neben „Schülerübersicht“). */
(()=>{
 const KEY='classroom-est-v1';
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const base=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/ß/g,'ss').replace(/[^a-z\s-]/g,'').trim();
 const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch{return {}}},save=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){alert('Speichern nicht möglich: '+e.message)}};
 const palette=['','#b8e9ce','#e0f2ce','#fffbb8','#ffedb8','#fbcbc7','#edb8b8'];
 const model=()=>{try{return classroomModel||{}}catch{return {}}};
 /* alle Kinder aller Lerngruppen: {gid,sid,name,group,first,last} */
 function people(){const out=[];for(const g of model().classes||[])for(const s of g.students||[]){if(s.deleted)continue;const n=String(s.name||'').trim();let first,last;const m=/^\s*([^,]+),\s*(.+)$/.exec(n);if(m){last=m[1];first=m[2]}else{const t=n.split(/\s+/);first=t[0];last=t.slice(1).join(' ')}out.push({gid:g.id,sid:s.id,name:n,group:g.name||'',first:base(first).split(/\s+/),last:base(last).split(/\s+/).filter(Boolean),disp:(first+' '+last).trim()})}return out}
 /* Text der IServ-Seite → Termine */
 function parse(text){const L=String(text||'').split(/\r?\n/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean),DAYS=/^(Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag)$/i,DATE=/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/,TIME=/^(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})$/;
  const out=[];let day='',date='',title='',cur=null;let P0=null;const isKid=l=>{try{P0??=people();const M=matchLine(l,P0,{});return M.length>0&&M.every(m=>m.k)}catch{return false}};
  for(let i=0;i<L.length;i++){const l=L[i];if(!title&&/^Elternsprechtag/i.test(l)&&!/^Elternsprechtage$/i.test(l)&&!/»/.test(l))title=l;
   if(DAYS.test(l)&&DATE.test(L[i+1]||'')){day=l;date=L[i+1];i++;cur=null;continue}
   if(!date)continue;const t=TIME.exec(l);if(t){cur={day,date,from:t[1],to:t[2],raw:''};out.push(cur);continue}
   if(/^global gesperrt$|^gesperrt$|^zeitpunkt sperren$/i.test(l)){cur=null;continue}
   if(cur&&!cur.raw&&!DAYS.test(l)&&!DATE.test(l)){cur.raw=l;continue}
   /* 13.90: Geschwister stehen in IServ oft in eigenen Zeilen untereinander → an den Termin anhängen (nur Zeilen, die wie Namen aussehen) */
   if(cur&&cur.raw&&!DAYS.test(l)&&!DATE.test(l)&&/^[A-ZÄÖÜ][\p{L}'’.-]*(\s+[\p{L}'’.-]+){1,4}$/u.test(l)&&isKid(l))cur.raw+=' '+l}
  return {title,list:out.filter(x=>x.raw)}}
 /* Namenszeile → Kinder (auch Geschwister in einer Zeile, zweite Vornamen) */
 function matchLine(raw,P,map){if(map[raw])return map[raw].map(k=>({k}));const T=base(raw).split(/\s+/).filter(Boolean),res=[];let i=0,miss=[];
  while(i<T.length){let hit=null;for(const p of P){if(p.first[0]!==T[i])continue;const L=p.last;for(let k=1;k<=3&&i+k+L.length-1<T.length;k++){if(L.every((x,j)=>T[i+k+j]===x)){if(!hit||k<hit.k)hit={p,k,len:k+L.length};break}}}
   if(hit){if(miss.length){res.push({miss:miss.join(' ')});miss=[]}res.push({k:hit.p.gid+'|'+hit.p.sid});i+=hit.len}else{miss.push(T[i]);i++}}
  if(miss.length)res.push({miss:miss.join(' ')});return res}
 const dlg=document.createElement('dialog');dlg.className='est-dlg';
 const st=document.createElement('style');st.textContent='.est-mt{order:8;font-size:.75rem;font-weight:700;color:#2f5f9b;background:#eaf1fa;border-radius:999px;padding:2px 8px}.est-mdel{order:9;margin-left:auto;width:32px;height:32px;padding:0!important;border:1px solid #f3c7c3!important;border-radius:9px;background:#fff;color:#c4382c;display:grid;place-items:center}.est-mdel svg{width:17px;height:17px}.est-mdel.est-med{border-color:#cfd8e6!important;color:#2f5f9b}.est-mdel.est-med{margin-left:4px!important}.est-mdel+.est-mdel{margin-left:6px}.est-dlg .est-man .est-ck{margin-left:auto}.est-add select{height:42px;border:1px solid #cfd8e6;border-radius:10px;padding:0 8px;font:inherit;color:#243247;background:#fff}.est-add input[type=date]{margin-top:6px}.est-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px;margin-top:4px;max-height:180px;overflow:auto}.est-slots button{height:38px;border:1px solid #cfd8e6;border-radius:9px;background:#fff;color:#2f5f9b;font:inherit;font-weight:600;font-variant-numeric:tabular-nums}.est-slots button.on{background:#2f5f9b;border-color:#2f5f9b;color:#fff}.est-add{position:fixed;inset:0;z-index:5;background:#1f2a3a55;display:grid;place-items:center;padding:16px}.est-ab{width:min(460px,100%);background:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 20px 50px #1f355a44}.est-ah{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}.est-ah b{font-size:1.1rem}.est-al{display:flex;flex-direction:column;gap:4px;font-size:.85rem;color:#66758a;flex:1}.est-al{margin-top:10px}.est-add input{height:42px;border:1px solid #cfd8e6;border-radius:10px;padding:0 10px;font:inherit;color:#243247}.est-ach{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.est-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 6px 4px 10px;border-radius:999px;background:#eaf1fa;color:#243247;font-weight:600}.est-chip small{color:#66758a;font-weight:500}.est-chip button{border:0;background:none;font-size:1.1rem;color:#66758a;padding:0 4px}.est-alist{display:flex;flex-direction:column;gap:4px;margin-top:6px;max-height:220px;overflow:auto}.est-alist button{text-align:left;padding:9px 12px;border:1px solid #e3e9f1;border-radius:10px;background:#fff;font:inherit}.est-alist small{color:#66758a}.est-aa{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.est-aa .est-adel{margin-right:auto;display:inline-flex;align-items:center;gap:6px;color:#d92d20!important;border-color:#f3c7c3!important;background:#fff}.est-aa .est-adel svg{width:17px;height:17px}.est-aa button{height:42px;padding:0 16px;border:1px solid #cfd8e6;border-radius:10px;background:#fff;font:inherit;color:#2f5f9b}.est-aa .pri{background:#2f5f9b;color:#fff;border-color:#2f5f9b}.est-aa .pri:disabled{opacity:.45}'+'.est-dlg{width:min(1100px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);border:0;border-radius:18px;padding:0;box-shadow:0 20px 60px #1f355a44;color:#243247;font:15px/1.45 -apple-system,Inter,sans-serif}.est-dlg::backdrop{background:#1f2a3a66}.est-in{padding:20px 22px}.est-in:has(>.est-nav){display:grid;grid-template-columns:230px minmax(0,1fr);gap:18px;align-items:start}.est-nav{position:sticky;top:96px;max-height:calc(100dvh - 150px);overflow:auto;display:flex;flex-direction:column;gap:2px;padding:10px;border:1px solid #e3e9f1;border-radius:14px;background:#f8fafd}.est-nh{display:flex;justify-content:space-between;font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#2f5f9b;padding:2px 6px 6px}.est-nh span{color:#66758a;font-weight:600}dialog .est-nav .est-ni{display:grid!important;grid-template-columns:44px minmax(0,1fr) 10px;gap:8px;align-items:center;text-align:left;padding:7px 8px!important;border:0!important;border-radius:9px;background:transparent!important;box-shadow:none!important;min-height:0!important;height:auto!important;width:100%;font:inherit;font-size:13.5px;line-height:1.3;color:#243247;cursor:pointer}dialog .est-nav .est-ni:hover,dialog .est-nav .est-ni.sel{background:#eaf0fa!important}.est-nt{font-weight:700;color:#2f5f9b;font-variant-numeric:tabular-nums}.est-nn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.est-nk{width:10px;height:10px;border-radius:50%}.est-ni.ok .est-nk{background:#3f9a5c}.est-ni.no .est-nk{background:#c5453f}.est-ni.ok .est-nt{color:#3f9a5c}dialog .est-nav .est-ni.now{background:#2f5f9b!important;color:#fff}.est-ni.now .est-nt{color:#fff}.est-card.est-flash{animation:estFlash 1.2s ease-out}@keyframes estFlash{0%{box-shadow:0 0 0 4px #9fbbe3}100%{box-shadow:0 0 0 0 transparent}}.est-in:has(>.est-nav) .est-list>.est-card:not(.est-cur){display:none!important}dialog:has(.est-nav) .est-h [data-fold]{display:none!important}.est-pg{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin:0 0 10px;color:#66758a;font-size:13px;font-variant-numeric:tabular-nums}dialog .est-pg button{width:36px!important;height:36px!important;min-width:0!important;padding:0!important;display:grid!important;place-items:center;border:1px solid #d6dfec;border-radius:10px;background:#fff;color:#2f5f9b;cursor:pointer}.est-pg button:disabled{opacity:.4;cursor:default}dialog .est-pg svg{width:18px;height:18px;margin:0!important}.est-card.est-flash{animation:none}@media (max-width:760px){.est-in:has(>.est-nav){display:block}.est-nav{display:none}.est-in:has(>.est-nav) .est-list>.est-card:not(.est-cur){display:block!important}.est-pg{display:none}dialog:has(.est-nav) .est-h [data-fold]{display:inline-grid!important}}@media print{.est-nav{display:none!important}.est-in:has(>.est-nav){display:block}}.est-h{display:flex;gap:8px;align-items:center;flex-wrap:nowrap;position:sticky;top:0;background:#fff;padding:16px 22px;border-bottom:1px solid #e3e9f1;z-index:2}.est-h h2{margin:0;font-size:1.25rem;margin-right:auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.est-h>*{flex-shrink:0}.est-h>h2{flex-shrink:1}.est-days button{white-space:nowrap}.est-dlg button.est-ic{display:inline-flex;align-items:center;justify-content:center;padding:7px 10px}.est-ic svg{width:20px;height:20px}@media (max-width:820px){.est-h{flex-wrap:wrap;row-gap:10px}.est-h>h2{flex:1 1 auto;order:-2}.est-h>[data-x]{order:-1;margin-left:auto}/* 14.18: ✕ am iPhone oben rechts neben der Überschrift */.est-days{flex:1 0 100%}.est-days button{flex:1}.est-cd:empty{display:none}.est-cd{min-width:0}.est-bell{gap:6px}.est-bell{margin-left:auto}.est-h{column-gap:6px}.est-dlg .est-h button:not(.est-days button){padding:7px 9px}.est-new span{display:none}}.est-new svg{width:20px;height:20px}.est-bell{display:inline-flex;align-items:center;gap:7px}.est-bell button{display:inline-flex;align-items:center;gap:6px}.est-bell button{padding:7px 10px}.est-bell button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.est-bell button.on{background:#ff8a00;border-color:#ff8a00;color:#fff}.est-cd{font-weight:800;font-variant-numeric:tabular-nums;color:#2f5f9b;font-size:1.05rem;min-width:4.5em}.est-cd.late{color:#d96d00}.est-cd small{font-weight:600;color:#66758a;font-size:.8rem}.est-dlg.est-priv .est-card:not(.open)>:not(.est-ct){display:none}.est-dlg.est-priv .ec:not(.show) :is(.est-v,.ec-w),.est-dlg.est-priv .est-card:not(.show-tr) .est-tr{filter:blur(8px);user-select:none}.est-dlg.est-priv .ec{cursor:pointer;position:relative}.est-dlg.est-priv .est-card:not(.shown) :is(.est-name,.est-cls,.est-fz,.est-bt,.est-miss b){filter:blur(7px);user-select:none}.est-dlg.est-priv .est-card:not(.open){cursor:pointer;padding:9px 14px;background:#f7f9fc}.ec-w{margin-left:6px;font-size:.72rem;font-weight:700;color:#2f5f9b;background:#eaf1fa;border-radius:6px;padding:1px 5px;white-space:nowrap}.ec-x{background:#fde8e6!important;color:#b42318!important}.est-dlg.est-fold .est-card:not(.unf)>:not(.est-ct){display:none}.est-dlg.est-fold .est-card:not(.unf){padding:9px 14px}.est-dlg.est-fold .est-card .est-ct{cursor:pointer}.est-dlg.est-fold .est-card:not(.unf) .est-fz{display:none}.est-card.now{border-color:#ff8a00;box-shadow:inset 4px 0 0 #ff8a00}.est-card .est-left{font-weight:800;color:#d96d00;font-variant-numeric:tabular-nums}.est-dlg button{border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:#2f5f9b;padding:7px 13px;font:inherit;font-size:.9rem;cursor:pointer}.est-dlg button.pri{background:#2f5f9b;border-color:#2f5f9b;color:#fff}.est-dlg textarea.paste{width:100%;min-height:260px;border:1px solid #cbd6e5;border-radius:12px;padding:10px;font:inherit;font-size:.9rem}.est-sub{color:#66758a;font-size:.88rem}.est-days{display:flex;gap:4px;background:#e7edf6;border-radius:11px;padding:3px}.est-days button{border:0;background:transparent;color:#66758a;font-weight:600}.est-days button.on{background:#fff;color:#2f5f9b}'
  +'.est-card{border:1px solid #e3e9f1;border-radius:14px;padding:12px 14px;margin:0 0 12px;break-inside:avoid}.est-dlg .est-ck{order:10;margin-left:auto;align-self:center;flex:none;width:40px!important;height:40px!important;min-width:0!important;min-height:0!important;border-radius:50%!important;border:2px solid #c9d6e8!important;background:#fff!important;color:#b8c6da!important;display:inline-flex;align-items:center;justify-content:center;padding:0!important;cursor:pointer;box-shadow:none!important}.est-dlg .est-ck svg{width:22px!important;height:22px!important}.est-dlg .est-ok .est-ck{background:#2e9e5b!important;border-color:#2e9e5b!important;color:#fff!important}.est-dlg .est-no .est-ck{background:#d92d20!important;border-color:#d92d20!important;color:#fff!important}.est-card.est-ok{background:#f4fbf6;border-color:#bfe3c9}.est-card.est-ok .est-time{color:#2e9e5b}.est-card.est-no{background:#fdf5f4;border-color:#f3c3bd}.est-card.est-no .est-time{color:#d92d20;text-decoration:line-through}.est-nc{color:#d92d20;font-weight:700;font-size:.9rem}.est-ct{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}.est-time{font-weight:800;color:#2f5f9b;font-size:1.05rem;min-width:105px}.est-name{font-weight:700;font-size:1.1rem}.est-cls{color:#66758a}.est-blk{margin:8px 0 0 0}.est-bt{font-size:.8rem;font-weight:700;color:#66758a;text-transform:uppercase;letter-spacing:.04em;margin:8px 0 4px}.est-sy{font-style:normal;display:inline-block;width:.77em;height:.66em;vertical-align:0;text-align:center}.est-sy svg{width:.66em;height:.66em;fill:none;stroke:currentColor;stroke-width:1.6;display:block;margin:0 auto}.est-v{display:inline-block;min-width:34px;text-align:center;border-radius:7px;padding:1px 7px;font-weight:700;background:#f1f4f8}.est-note{width:100%;margin-top:8px;border:1px solid #d9e1ec;border-radius:10px;padding:7px 10px;font:inherit;font-size:.92rem;min-height:38px}.est-miss{background:#fff4e0;border:1px solid #f3d29a;border-radius:10px;padding:6px 10px;margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.est-miss select{font:inherit;padding:4px;border-radius:8px;border:1px solid #d9e1ec;max-width:320px}.est-fz{color:#66758a;font-size:.85rem;margin-left:8px}.est-tr{font-weight:700}.est-tr.up{color:#1f8a4c}.est-tr.dn{color:#b42318}@media (max-width:700px){.est-blk{margin-left:0}}.ec-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(440px,1fr));gap:12px;margin-top:8px}.ec{border:1px solid #dfe6ef;border-radius:18px;padding:12px 16px;background:#fff;break-inside:avoid}.ec-h{display:flex;align-items:center;gap:8px;margin-bottom:4px}.ec-h b{font-size:1.1rem}.ec-h span{color:#66758a;font-size:.85rem}.ec-big{margin-left:auto}.ec-h .ec-big span{color:#243247}.ec-big.ec-soft{opacity:.75}.ec-big .est-v{font-size:1.35rem;min-width:52px;padding:6px 12px;border-radius:12px}.ec-r{display:grid;grid-template-columns:150px 1fr auto;gap:10px;align-items:start;padding:6px 0}.ec-sub{margin-left:10px;padding-left:12px;border-left:3px solid #e3e9f1}/* 14.35/14.67: Teilbereiche abgekürzt (MM, HA, MA); Titelspalte so breit, dass zwischen Prozent-Pille und erster Note etwas Abstand bleibt */.ec-r.ec-sub{grid-template-columns:125px 1fr auto}.ec-r>.ec-b:empty{display:none}.ec-r:has(>.ec-b:empty)>.ec-l{grid-column:1/3}.ec-sub .ec-l{color:#55657a}.ec-l{font-size:.92rem;color:#3d4b5e;line-height:1.3;padding-top:max(0px,calc((var(--ech,31px) - 1.3em)/2))}.ec-b{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:flex-start}.ec-t{display:inline-flex;flex-direction:column;align-items:center;gap:1px}.ec-ka{cursor:pointer}.ec .ka-g{display:contents}.ec .ka-x,.ec.ka-on .ka-g{display:none}.ec.ka-on .ka-x{display:contents}.ec.ka-on .ka-x .est-v{outline:2px dashed #2f5f9b;outline-offset:2px}.ec-kaz .ec-l::after{content:"!";display:inline-grid;place-items:center;width:18px;height:18px;margin-left:6px;border-radius:50%;background:#2f5f9b;color:#fff;font:700 12px/1 system-ui;vertical-align:1px}.ec-t small{font-size:.66rem;color:#66758a}.ec-tp .est-v{min-width:32px!important;height:calc(var(--ech,31px) - 5px)!important;font-size:.86em;margin-top:0}.ec-tp1{margin-left:6px}.ec-kag{display:inline-flex;gap:4px 6px;align-items:flex-start;white-space:nowrap}/* 14.66: ab 2 Klassenarbeiten Plural – Hauptzeilen rücken etwas nach rechts */.ec:has(.ec-kam)>.ec-r:not(.ec-sub){grid-template-columns:165px 1fr auto}.ec:has(.ec-kam) .ec-r.ec-sub{grid-template-columns:140px 1fr auto}@media (max-width:700px){.ec:has(.ec-kam) .ec-r{grid-template-columns:1fr auto!important}}.ec-kasep{width:1px;align-self:stretch;background:#dfe6ef;margin:0 8px}.ec-t .est-v{min-width:36px;border-radius:9px;padding:3px 7px;line-height:1.45;box-sizing:border-box;height:var(--ech,31px);display:inline-flex;align-items:center;justify-content:center}.ec-dot{width:6px;height:6px;border-radius:50%;background:#c3ccd8;align-self:flex-start;margin:calc((var(--ech,31px) - 6px)/2) 2px 0}.ec-ø{display:flex;align-items:center;gap:6px;justify-content:flex-end;min-height:var(--ech,31px)}.ec-ø .est-v{min-width:44px;padding:4px 9px;border-radius:10px;font-size:1rem;box-sizing:border-box;height:calc(var(--ech,31px) + 2px);margin:-1px 0;display:inline-flex;align-items:center;justify-content:center}.ec-k{color:#66758a;font-size:.9rem}/* 14.32: Zeilen oben ausrichten – Titel, erste Notenreihe und Ø auf Höhe der Notenkästchen (das Datum darunter zählt nicht mit) */.ec-ø .ec-k{line-height:1}@media (max-width:700px){.ec-grid{grid-template-columns:1fr}.ec-r,.ec-r.ec-sub{grid-template-columns:1fr auto}.ec-r .ec-b{grid-column:1/-1;order:3}}';document.head.append(st);
 document.body.append(dlg);
 let data=null,day='',colors=null;const cache={};
 /* 15.29: beim Öffnen der passende Tag – heute, sonst der nächste kommende; sind alle vorbei, der erste */function autoDay(days){const n=now(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime();const dt=d=>{const m=/(\d{1,2})\.(\d{1,2})\.(\d{2,4})?/.exec(String(d).split(' ').slice(1).join(' ')||'');if(!m)return NaN;let y=m[3]?+m[3]:n.getFullYear();if(y<100)y+=2000;let x=new Date(y,+m[2]-1,+m[1]).getTime();if(!m[3]){const half=182*864e5;if(x-t>half)x=new Date(y-1,+m[2]-1,+m[1]).getTime();else if(t-x>half)x=new Date(y+1,+m[2]-1,+m[1]).getTime()}return x};let best=null,bt=Infinity;for(const d of days){const x=dt(d);if(x>=t&&x<bt){bt=x;best=d}}return best||days[0]}
 function open(){data=load();day='';/* 15.29: beim Öffnen immer der laufende bzw. nächste Termin, nicht der zuletzt angesehene */navDay='';navCur=-1;navAuto='';dlg.innerHTML='';if(!dlg.open)dlg.showModal();data.list?.length?render():importView()}
 function importView(){dlg.innerHTML='<div class="est-h"><h2>Elternsprechtag</h2><button type="button" data-x class="est-ic" title="Schließen" aria-label="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="est-in"><p><b>So geht’s:</b> In IServ die Seite deines Elternsprechtags öffnen, <b>⌘A</b> (alles markieren) und <b>⌘C</b> (kopieren) – dann hier einfügen (<b>⌘V</b>). Alle Tage kommen mit, auch die, die beim Drucken abgeschnitten sind.</p><textarea class="paste" placeholder="Hier den kopierten Text der IServ-Seite einfügen …"></textarea><p class="est-sub">Die Namen werden nur auf diesem Gerät mit deinen Klassenlisten abgeglichen – nichts verlässt das Gerät.</p><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="pri" data-go>Einlesen</button></div></div>';
  /* 14.23: ✕ beim Neu-Einlesen führt zurück zur Terminliste (falls schon Termine da sind) */dlg.querySelector('[data-x]').onclick=()=>{if(data&&data.list&&data.list.length)render();else dlg.close()};dlg.oncancel=e=>{if(data&&data.list&&data.list.length){e.preventDefault();render()}};
  dlg.querySelector('[data-go]').onclick=()=>{const t=dlg.querySelector('textarea').value;const r=parse(t);if(!r.list.length){alert('Im Text wurden keine gebuchten Termine gefunden. Bitte die ganze IServ-Seite markieren (⌘A) und kopieren (⌘C).');return}const old=load();/* 14.22: nachgetragene Termine bleiben beim Neu-Einlesen erhalten (außer IServ hat den Termin inzwischen selbst) */const man=(old.list||[]).filter(x=>x.man&&!r.list.some(y=>y.date===x.date&&y.from===x.from));data={title:r.title||'Elternsprechtag',list:r.list.concat(man),map:old.map||{},notes:old.notes||{},at:Date.now()};save(data);render()}}
 const fmtD=d=>{const m=/^(\d{1,2})\.(\d{1,2})\./.exec(d||'');return m?m[1].padStart(2,'0')+'.'+m[2].padStart(2,'0')+'.':d};
 let TEND=false,KAW=false,PTS=false;const tend6=g=>{/* 14.45: Tendenz in Sechstelschritten – 3, 3/3−, 3−, 3-4, 4+, 4+/4, 4 … (kein 6+) */const one=f=>{const b=Math.round(f/3),r=f-3*b;return Math.max(1,Math.min(6,b))+(r<0?'+':r>0&&b<6?'−':'')};const s=Math.max(4,Math.min(36,Math.round(g*6+1e-9)))/* 14.53: 1+ (0,67) nicht zu 1 abschneiden */;if(s%2===0){const t=one(s/2);return t==='6+'?'5-6':t}const lo=one((s-1)/2),hi=one((s+1)/2);if(hi==='6')return lo==='6+'?'6':lo+'/6';if(hi==='6+'||(/−$/.test(lo)&&/\+$/.test(hi)))return lo[0]+'-'+(+lo[0]+1);return lo+'/'+hi};const tendL=tend6;/* 14.53: Kästchen der Klassenarbeit = die Note wie auf ihrer Seite (nächste Tendenzstufe, bei Gleichstand die bessere); der Ø rechts zeigt die Zwischenstufe (1+/1) */const kaL=x=>{if(Math.abs(x%1-.5)<1e-8)return Math.floor(x)+'-'+Math.ceil(x);let f=Math.ceil(x*3-.5-1e-9);if(f===17)f=x>17/3-.005?18:16;f=Math.max(2,Math.min(18,f));const b=Math.round(f/3),r=f-3*b;return b+(r<0?'+':r>0?'−':'')};
 function cell(c){let v=typeof c?.v==='number'?c.v.toLocaleString('de-DE',{maximumFractionDigits:2}):c?.v;/* 14.25: Sek I – Werte mit Tendenz (3,33 → 3−) */{const x=typeof c?.v==='number'?c.v:/^\d+,\d+$/.test(String(c?.v??''))?Number(String(c.v).replace(',','.')):NaN;if(TEND&&c?.grade!=='missing'&&x>=.6&&x<=6.01&&!c?.cnt)/* 14.45: auch errechnete Quartalswerte als Tendenz statt Komma */v=KAW?String(Math.max(1,Math.min(6,Math.ceil(x-.5-1e-10)))):c?.ka?kaL(x):tendL(x)}
  /* 14.27: Farbe folgt in der Sek I der angezeigten Note (2 → einfarbig, 2− → gestreift) wie in der Notentabelle */let g=c?.grade;if(TEND&&typeof g==='number'&&!c?.cnt){const t=String(v??'').replace('-','−'),m=/^([1-6])([+−]?)$/.exec(t),r=/^([1-6])−([1-6])$/.exec(t);if(m)g=+m[1]+(m[2]==='+'?-1/3:m[2]==='−'?1/3:0);else if(r)g=(+r[1]+ +r[2])/2;if(/\//.test(t)&&typeof c?.v==='number')g=Math.round(c.v*6)/6}/* 14.40: Kommawerte (ohne eingetragene Quartalsnote) in der Farbe ihrer Tendenz wie am iPhone – 4,05 wie 4, 4,3 wie 4−, 4,5 wie 4-5, kein 6+ */if(TEND&&c?.dec&&typeof g==='number'&&!/\//.test(String(v))){const x=g;if(Math.abs(x%1-.5)>1e-8){let t=Math.max(1,Math.min(6,Math.round(x*3)/3));if(t>5.5&&t<6)t=Math.abs(x-6)<Math.abs(x-16/3)?6:16/3;g=t}}
  const n=typeof g==='number'?Math.max(1,Math.min(6,g)):null,lo=n&&Math.floor(n),hi=n&&Math.ceil(n),col=i=>colors?.[i]?.bg||palette[i];let bg=c?.grade==='missing'?'#e5484d':n?(lo===hi?col(lo):(()=>{/* 14.34: Streifenbreite wie in der Notentabelle – 2+ mehr Hellgrün, 1− mehr Dunkelgrün */const f=n-lo,b=f<5/12?12:f>7/12?6:9;return `repeating-linear-gradient(135deg,${col(lo)} 0 ${b}px,${col(hi)} ${b}px 18px)`})()):'';let fg=c?.grade==='missing'?'#fff':n&&lo===hi&&colors?.[lo]?.fg?colors[lo].fg:'';/* 14.28: 4 Notenpunkte – eigene Schraffur wie in der Notentabelle */if(PTS&&!c?.cnt&&String(c?.v??'').trim()==='4'){bg='repeating-linear-gradient(135deg,#f68880 0 3px,#ffd65c 3px 8px)';fg='#24334b'}/* 15.26: Zeichen „−−“/„−−−“ ohne Zwischenraum, gleicher Abstand wie bei „++“ */if(typeof v==='string'&&/^[+o\-\u2212\u2009\/]+$/.test(v)&&/[\-\u2212]/.test(v))v=v.replace(/\u2009/g,'').replace(/-/g,'\u2212');let SYH=null;if(typeof v==='string'&&/^[+o\u2212\/]+$/.test(v)&&/[+\u2212]{2}/.test(v))SYH=[...v].map(ch=>ch==='+'||ch==='\u2212'?'<i class="est-sy" aria-label="'+ch+'"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M.8 5h8.4'+(ch==='+'?'M5 .8v8.4':'')+'"/></svg></i>':esc(ch)).join('')+'\u200b';return `<span class="est-v" style="${bg?'background:'+bg+';':''}${fg?'color:'+fg+';':''}">${SYH||esc(v===''||v==null?'—':v)}</span>`}
 async function profile(gid,sid){const id=gid+'|'+sid;if(cache[id])return cache[id];const g=(model().classes||[]).find(x=>x.id===gid),s=g?.students?.find(x=>x.id===sid);if(!g||!s)return null;const src=model().sourceClasses||{},keys=Object.keys(src).filter(k=>src[k]===gid);
  let blocks=[],det={};try{const r=await classroomCall(classroomNotes,'classroom:student-profile',{keys,name:s.name});blocks=r.blocks||[];det=r.details||{};if(r.palette)colors=r.palette}catch(e){blocks=null}
  const days=Object.entries(g.attendance||{}).filter(([d,m])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&m?.[sid]===true).length;return cache[id]={g,s,blocks,days,det}}
 /* kompakt je Fach: Halbjahresübersicht oben, darunter die Einzelwerte der Quartale (nur das neueste Halbjahr je Fach) */
 function subjects(blocks){const G=new Map();for(const b of blocks||[]){const p=b.title.split(' · ').filter(x=>!/^(Noten|Notenpunkte)$/.test(x)),key=p.slice(0,2).join(' · '),half=p[2]||'';const g=G.get(key)||{key,halves:new Map()};G.set(key,g);const h=g.halves.get(half)||{half,ov:null,q:[]};g.halves.set(half,h);if(/Halbjahresübersicht/.test(b.title))h.ov=b;else h.q.push(b)}
  return [...G.values()].map(g=>({key:g.key,...[...g.halves.values()].at(-1)}))}
 const rowsOf=b=>b.header.map((h,i)=>({h,c:b.cells[i]}));
 const has=c=>c&&c.v!==''&&c.v!=='—'&&c.v!=null;const num=c=>typeof c?.v==='number'?c.v:Number(String(c?.v??'').replace(',','.'));
 const dOf=l=>{const m=/(\d{1,2})\.(\d{1,2})\.\d{4}/.exec(l);return m?m[1].padStart(2,'0')+'.'+m[2].padStart(2,'0')+'.':''};
 const avgCell=list=>{const v=list.filter(has).map(c=>({n:num(c),g:c.grade})).filter(x=>Number.isFinite(x.n));if(!v.length)return null;const n=v.reduce((a,x)=>a+x.n,0)/v.length,g=v.every(x=>typeof x.g==='number')?v.reduce((a,x)=>a+x.g,0)/v.length:null;return {v:Math.round(n*100)/100,grade:g}};
 /* 13.87: Karte je Fach wie auf dem iPhone – Sonstige Mitarbeit (Q1 • Q2) mit Teilbereichen, Arbeit, Halbjahr */
 function subjHtml(S,D){TEND=![S.ov,...(S.q||[])].some(b=>b&&/Notenpunkte/.test(b.title||''));PTS=!TEND;const Q=S.q,ov=S.ov?rowsOf(S.ov):[],find=(rows,re)=>rows.find(x=>re.test(x.h.label)&&has(x.c))?.c;
  const hjE=ov.find(x=>/^Halbjahresnote/.test(x.h.label)&&!x.c?.summary&&has(x.c))?.c,/* 15.28: eingetragene Halbjahresnote vor der errechneten; nur errechnet = Vorschlag, blasser wie am iPhone */fin=hjE||find(ov,/^Halbjahresnote/)||[...Q].reverse().map(b=>find(rowsOf(b),/^Quartalsnote/)).find(Boolean)||find(ov,/^Quartalsnote · Q2/)||find(ov,/^Quartalsnote · Q1/);
  const seq=(parts,re)=>parts.map(b=>rowsOf(b).filter(x=>re.test(x.h.label)&&has(x.c)&&!/Mittelwert$/.test(x.h.label))).filter(l=>l.length).map(l=>l.map(x=>'<span class="ec-t">'+cell(x.c)+'<small>'+esc(dOf(x.h.label)||'')+'</small></span>').join('')).join('<i class="ec-dot"></i>');
  const wq=D?.w?.[Math.max(0,Q.length-1)],pc=v=>v==null||!Number.isFinite(+v)?'':'<span class="ec-w">'+String(Math.round(+v*10)/10).replace('.',',')+' %</span>';
  const ABK={'Sonstige Mitarbeit':'SoMi','Mündliche Mitarbeit':'MM','Hausaufgaben fehlend':'HA','Material fehlend':'MA'},row=(label,body,right,lvl,w)=>'<div class="ec-r'+(lvl?' ec-sub':'')+'"><div class="ec-l"'+(ABK[label]?' title="'+esc(label)+'"':'')+'>'+esc(ABK[label]||label)+(w||'')+'</div><div class="ec-b">'+(body||'')+'</div><div class="ec-ø">'+(right||'')+'</div></div>';
  const Ø=c=>c?'<span class="ec-k">Ø</span>'+cell(c):'',Σ=n=>'<span class="ec-k">Σ</span>'+cell({v:n,cnt:1});
  let h='<div class="ec"><div class="ec-h"><b>'+esc(S.key.split(' · ')[0])+'</b><span>'+esc(S.key.split(' · ').slice(1).join(' · ')+(S.half?' · '+S.half:''))+'</span><span class="ec-big'+(fin&&!hjE?' ec-soft" title="Vorschlag (noch nicht eingetragen)':'')+'">'+(fin?(/* 14.55: große Note wechselt beim Antippen der Klassenarbeit mit (nur die errechnete Halbjahresnote) */typeof fin.alt==='number'&&TEND?'<span class="ka-g">'+cell(fin)+'</span><span class="ka-x" title="mit der genauen Note der Klassenarbeit – zählt nicht">'+cell({...fin,v:fin.alt,grade:fin.alt})+'</span>':cell(fin)):'')+'</span></div>';
  /* Sonstige Mitarbeit je Quartal – 14.29: fehlt sie in einem Quartal, steht dort die Quartalsnote; die Zeile „Quartalsnoten“ entfällt, wenn sie nichts Neues zeigt */const QN={};for(const x of ov)if(/^Quartalsnote · Q\d/.test(x.h.label)&&has(x.c))QN[x.h.label.replace(/^Quartalsnote · /,'')]=x.c;
  const SMQ=Q.map((b,i)=>{const q=(/· (Q\d)\b/.exec(b.title||'')||[])[1]||'Q'+(i+1);return {q,c:find(rowsOf(b),/^Sonstige Mitarbeit$/)}});for(const q of Object.keys(QN))if(!SMQ.some(x=>x.q===q))SMQ.push({q,c:null});SMQ.sort((a,b)=>a.q.localeCompare(b.q));/* 14.30: eingetragene Quartalsnote ist maßgeblich; ohne Eintrag der errechnete Wert als Kommazahl */for(const x of SMQ){if(QN[x.q]){x.c=QN[x.q];x.fromQN=1}else if(x.c)x.c={...x.c,dec:1}}
  const gnum=c=>typeof c?.grade==='number'?c.grade:num(c),smv=SMQ.filter(x=>x.c).map(x=>gnum(x.c)).filter(Number.isFinite).map(v=>Math.abs(v*3-Math.round(v*3))<.04?Math.round(v*3)/3:v)/* 14.41: eingetragene Tendenznoten exakt rechnen (3− = 3⅓ statt 3,33) */,smØ=PTS?(()=>{/* 15.12: Oberstufe – Ø der Quartale in Punkten statt als Note (8 · 8,46 → 8,23 statt 2,92) */const pv=SMQ.filter(x=>x.c).map(x=>num(x.c)).filter(Number.isFinite);if(!pv.length)return null;const n=pv.reduce((a,b)=>a+b,0)/pv.length;return {v:Math.round(n*100)/100,grade:(17-n)/3}})():smv.length?(()=>{const n=smv.reduce((a,b)=>a+b,0)/smv.length;return {v:n,grade:n}})():null;const sm=SMQ.filter(x=>x.c).map(x=>'<span class="ec-t">'+cell(x.c)+'<small>Q'+esc(x.q.slice(1))+'</small></span>');const sameQN=Object.keys(QN).every(q=>{const m=SMQ.find(x=>x.q===q);return m&&m.c&&cell(m.c)===cell(QN[q])});
  const hasKA=ov.some(x=>/^(Klassenarbeit|Klausur|\d+\. (Klassenarbeit|Klausur))/.test(x.h.label)),both=Q.some(b=>rowsOf(b).some(x=>/^(MM|Mündliche)/.test(x.h.label)&&has(x.c)))&&Q.some(b=>rowsOf(b).some(x=>/^Tests? · /.test(x.h.label)&&has(x.c)));
  h+=row('Sonstige Mitarbeit',sm.join('<i class="ec-dot"></i>'),Ø(smØ||find(ov,/^Sonstige Mitarbeit$/)),0,D&&hasKA?pc(D.fw.other):'');
  const mm=seq(Q,/^(MM|Mündliche)/);/* 14.52: Ø bei Mündlich immer zeigen (auch ohne Tests) */if(mm)h+=row('Mündliche Mitarbeit',mm,Ø(avgCell(Q.map(b=>find(rowsOf(b),/^MM · Mittelwert|^Mündliche.*Mittelwert/)))),1,both&&wq?pc(wq.participation):'');
  const ts=seq(Q,/^Tests? · /);if(ts)h+=row((ts.match(/class="ec-t[" ]/g)||[]).length>1?'Tests':'Test',ts,Ø(avgCell(Q.map(b=>find(rowsOf(b),/^Tests · Mittelwert/)))),1,both&&wq?pc(wq.tests):'');
  /* weitere Teilbereiche mit Mittelwert (z. B. Digitale Lerneinheiten) */const other=new Map();for(const b of Q)for(const x of rowsOf(b))if(/ · Mittelwert$/.test(x.h.label)&&!/^(MM|Tests|Mündliche)/.test(x.h.label)&&has(x.c)){const k=x.h.label.replace(/ · Mittelwert$/,'');(other.get(k)||other.set(k,[]).get(k)).push(x.c)}
  for(const [k,l] of other)if(!/^Digitale Lerneinheit/.test(k))/* 14.28: digitale Lerneinheiten erscheinen im Elternsprechtag nicht */h+=row(k,seq(Q,new RegExp('^'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' · \\d')),Ø(avgCell(l)),1);/* 14.28: Einzelwerte mit Datum (z. B. Digitale Lerneinheit) */
  const miss=new Map();for(const b of Q)for(const x of rowsOf(b))if(/Fehlend/i.test(x.h.label)&&has(x.c)){const k=/^HA/.test(x.h.label)?'Hausaufgaben fehlend':/^MA/.test(x.h.label)?'Material fehlend':x.h.label;miss.set(k,(miss.get(k)||0)+(num(x.c)||0))}
  /* 13.96: fehlende Hausaufgaben/Material einzeln mit Datum (wie die iPhone-Karte), ab 3× rot */
  const xs=l=>{const qs=[...new Set(l.map(m=>m.q))].sort();return qs.map(q=>l.filter(m=>m.q===q).map(m=>'<span class="ec-t"><span class="est-v ec-x">✗</span><small>'+(m.date?m.date.slice(8,10)+'.'+m.date.slice(5,7)+'.':'—')+'</small></span>').join('')).join('<i class="ec-dot"></i>')},Σx=n=>'<span class="ec-k">Σ</span>'+cell(n>=3?{v:n,grade:'missing'}:{v:n,cnt:1});
  if(D&&(D.ha||D.ma)){if(D.ha)h+=row('Hausaufgaben fehlend',xs(D.ha),Σx(D.ha.length),1);if(D.ma)h+=row('Material fehlend',xs(D.ma),Σx(D.ma.length),1)}
  else for(const [k,n] of miss)h+=row(k,'',Σ(n),1);
  const ka=ov.filter(x=>/^(Klassenarbeit|Klausur|\d+\. (Klassenarbeit|Klausur))/.test(x.h.label)&&has(x.c));/* 14.52: wie am iPhone – die Note mit Datum links, Ø rechts */const kd=x=>{const K=D?.kad||{},v=Object.values(K);return K[x.h.label]||K[x.h.label.replace(/\s*·.*$/,'')]||(ka.length===1&&v.length===1?v[0]:'')};/* 14.54: würde die genaue Note der Klassenarbeit die glatte Halbjahresnote ändern? Dann ein Hinweis an der Klassenarbeit */const HJC=find(ov,/^Halbjahresnote/),hv=typeof HJC?.v==='number'?HJC.v:null,KAZ=TEND&&hv!=null&&typeof HJC?.alt==='number'&&Math.ceil(hv-.5-1e-10)!==Math.ceil(HJC.alt-.5-1e-10);const KR=[];for(const x of ka){const xv=typeof x.c?.v==='number'?x.c.v:Number(String(x.c?.v??'').replace(',','.')),gl=TEND&&Number.isFinite(xv)&&xv>=.6&&xv<=6.01?Math.max(1,Math.min(6,Math.ceil(xv-.5-1e-10))):null;const kp=(()=>{const K=D?.kap||{},v=Object.values(K);const P=K[x.h.label]||K[x.h.label.replace(/\s*·.*$/,'')]||(ka.length===1&&v.length===1?v[0]:null);if(!P||P.length<2)return '';const ab=l=>({'Übersetzung':'Übers.','Weitere Aufgaben':'Aufg.','Begleitaufgaben':'Begl.','Aufgaben':'Aufg.'})[l]/* 15.13: sonst „Aufg. 1“, „Aufg. 2“ … statt abgeschnittener Namen */;return P.map((p,i)=>'<span class="ec-t ec-tp'+(i?'':' ec-tp1')+'" title="'+esc(p.l)+'">'+cell({v:p.v,grade:PTS?(17-p.v)/3:p.v}/* 15.12: Oberstufe – Punkte in Notenfarbe (7 P ≈ 3−), nicht als Note 7 = rot */)+'<small>'+esc(ab(p.l)||'Aufg. '+(i+1))+'</small></span>').join('')})();const tt=c=>'<span class="ec-t">'+cell(c)+'<small>'+esc(kd(x))+'</small></span>';KR.push({x,xv,gl,body:gl==null?tt({...x.c,ka:1})+kp:'<span class="ka-g">'+tt({...x.c,v:gl,grade:gl})+'</span><span class="ka-x">'+tt({...x.c})+'</span>'+kp})}
  /* 14.54/14.66: Klassenarbeit – Standard die glatte Note, Antippen zeigt die genaue; mehrere Klassenarbeiten in einer Zeile (getrennt durch eine feine Linie), Ø gewichtet wie in der Berechnung (glatte Noten) */
  if(KR.length){const one=KR.length===1,w=D?pc(D.fw.exams):'',W=r=>{const K=D?.kaw||{};return K[r.x.h.label]??K[r.x.h.label.replace(/\s*·.*$/,'')]??1},avg=f=>{let a=0,b=0;for(const r of KR){const v=f(r);if(Number.isFinite(v)){a+=v*W(r);b+=W(r)}}return b?a/b:null};
   const any=KR.some(r=>r.gl!=null),body=KR.map(r=>'<span class="ec-kag">'+r.body+'</span>').join('<span class="ec-kasep"></span>');let right;
   if(one){const r=KR[0];right=r.gl==null?Ø(r.x.c):'<span class="ka-g">'+Ø({...r.x.c,v:r.gl,grade:r.gl})+'</span><span class="ka-x">'+Ø(r.x.c)+'</span>'}
   else{const ag=avg(r=>r.gl??r.xv),ax=avg(r=>r.xv),C=v=>v==null?null:{v:Math.round(v*100)/100,grade:v,dec:1};right=any?'<span class="ka-g">'+Ø(C(ag))+'</span><span class="ka-x">'+Ø(C(ax))+'</span>':Ø(C(ax))}
   let rw=row(one?KR[0].x.h.label:(/Klausur/.test(KR[0].x.h.label)?'Klausuren':'Klassenarbeiten'),body,right,0,w);if(!one)rw=rw.replace('<div class="ec-r','<div class="ec-r ec-kam');if(any)rw=rw.replace('<div class="ec-r','<div onclick="this.closest(\'.ec\').classList.toggle(\'ka-on\')" title="Antippen: genaue Note – und was sie fürs Halbjahr bedeuten würde" class="ec-r ec-ka'+(KAZ?' ec-kaz':''));h+=rw}/* 14.26: Klassenarbeiten in der Sek I ebenfalls mit Tendenz */
  const qn=true?[]:ov.filter(x=>/^Quartalsnote/.test(x.h.label)&&has(x.c)).map(x=>'<span class="ec-t">'+cell(x.c)+'<small>'+esc(x.h.label.replace(/^Quartalsnote · /,''))+'</small></span>');if(qn.length)h+=row('Quartalsnoten',qn.join('<i class="ec-dot"></i>'),'');
  const hj=find(ov,/^Halbjahresnote/);if(hj)h+=row('Halbjahr Σ','',typeof hj.alt==='number'&&TEND?'<span class="ka-g">'+cell(hj)+'</span><span class="ka-x" title="mit der genauen Note der Klassenarbeit – zählt nicht">'+cell({...hj,v:hj.alt,grade:hj.alt})+'</span>':cell(hj),0,D&&hasKA?pc(100):'');
  return h+'</div>'}
 /* Entwicklung: Quartalsnote Q1 → Q2 im neuesten Halbjahr je Fach */
 function trend(blocks){try{const parts=[];for(const S of subjects(blocks)){const q=S.ov?rowsOf(S.ov).filter(x=>/^Quartalsnote/.test(x.h.label)&&typeof x.c?.grade==='number').map(x=>x.c.grade):[];if(q.length>=2){const d=q.at(-1)-q.at(-2);if(Math.abs(d)>=.3)parts.push('<span class="est-tr '+(d<0?'up':'dn')+'">'+esc(S.key.split(' · ')[0])+(d<0?' ↗ besser als im Vorquartal':' ↘ schlechter als im Vorquartal')+'</span>')}}return parts.join(' · ')}catch{return ''}}
 /* 15.24: Seitenleiste links – Uhrzeit und Namen aller Termine des Tages; Antippen springt zur Karte, ✓/✗ und „jetzt“ wie auf den Karten */
 let navMo=null,navCur=-1,navAuto='',navDay=null;function navBuild(){const nav=dlg.querySelector('.est-nav'),list=dlg.querySelector('.est-list');if(!nav||!list)return;
  /* 15.24: rechts nur der gewählte Termin (Notenkacheln wie in der Schülerübersicht, Notizen, Haken) – Karten deshalb immer ausgeklappt (am iPhone bleibt die Liste) */if(matchMedia('(min-width:761px)').matches)fold=false;if(navDay!==day){navDay=day;navCur=-1;navAuto=''}
  const cards=[...list.querySelectorAll('.est-card[data-slot]')];nav.innerHTML='<div class="est-nh">Termine <span>'+cards.length+'</span></div>'+cards.map((c,i)=>{const t=(c.querySelector('.est-time')?.textContent||'').split('–')[0],nm=[...c.querySelectorAll('.est-ct .est-name')].map(x=>x.textContent.trim());return '<button type="button" class="est-ni" data-ni="'+i+'" title="'+esc(t+' '+nm.join(' · '))+'"><span class="est-nt">'+esc(t)+'</span><span class="est-nn">'+nm.map(esc).join(' · ')+'</span><i class="est-nk"></i></button>'}).join('');
  let pg=list.querySelector('.est-pg');if(!pg){pg=document.createElement('div');pg.className='est-pg';pg.innerHTML='<button type="button" data-pg="-1" aria-label="Vorheriger Termin" title="Vorheriger Termin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></button><span data-pgn></span><button type="button" data-pg="1" aria-label="Nächster Termin" title="Nächster Termin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>';list.prepend(pg);pg.onclick=e=>{const b=e.target.closest('[data-pg]');if(b)pick(navCur+Number(b.dataset.pg))}}
  function pick(i,auto){if(!cards.length)return;i=Math.max(0,Math.min(cards.length-1,i));navCur=i;cards.forEach((c,k)=>c.classList.toggle('est-cur',k===i));nav.querySelectorAll('[data-ni]').forEach(b=>b.classList.toggle('sel',+b.dataset.ni===i));nav.querySelector('[data-ni="'+i+'"]')?.scrollIntoView({block:'nearest'});pg.querySelector('[data-pgn]').textContent=(i+1)+' von '+cards.length;pg.querySelector('[data-pg="-1"]').disabled=i===0;pg.querySelector('[data-pg="1"]').disabled=i===cards.length-1;if(!auto)navAuto='';for(let el=list;el&&el!==document.body;el=el.parentElement)if(el.scrollTop)el.scrollTop=0}
  const start=()=>{const nw=cards.findIndex(c=>c.classList.contains('now'));if(nw>=0)return nw;try{const n=now().getTime(),S=slots(),nx=S.find(x=>x.s>n);if(nx){const k=cards.findIndex(c=>c.dataset.slot===nx.id);if(k>=0)return k}}catch{}return 0};
  const keep=navCur>=0&&navCur<cards.length?navCur:-1;pick(keep>=0?keep:start(),true);
  const sync=()=>{nav.querySelectorAll('[data-ni]').forEach(b=>{const c=cards[+b.dataset.ni];if(!c)return;b.classList.toggle('ok',c.classList.contains('est-ok'));b.classList.toggle('no',c.classList.contains('est-no'));const nw=c.classList.contains('now');if(nw&&!b.classList.contains('now')){/* neuer laufender Termin: folgen, wenn bisher der vorige laufende gewählt war */const k=+b.dataset.ni;if(navAuto!==String(k)&&(navCur===k-1||navAuto==='')){navAuto=String(k);pick(k,true)}}b.classList.toggle('now',nw)})};sync();
  nav.onclick=e=>{const b=e.target.closest('[data-ni]');if(b)pick(+b.dataset.ni)};
  dlg.onkeydown=e=>{if(!dlg.querySelector('.est-nav')||e.target.closest?.('input,textarea,select,[contenteditable]')||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();pick(navCur+1)}else if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();pick(navCur-1)}};
  navMo?.disconnect();navMo=new MutationObserver(sync);navMo.observe(list,{subtree:true,attributes:true,attributeFilter:['class']})}
 async function render(){const P=people(),days=[...new Set(data.list.map(x=>x.day+' '+x.date))];if(!day||!days.includes(day))day=autoDay(days);
  dlg.oncancel=null;
  const sel=data.list.filter(x=>x.day+' '+x.date===day).sort((x,y)=>x.from.localeCompare(y.from));
  dlg.innerHTML='<div class="est-h"><h2>'+/* 14.02: kurze Überschrift – Daten stehen in den Reitern; nur ein Tag → mit Datum */esc(days.length===1?'Elternsprechtag am '+(days[0].split(' ')[1]||''):'Elternsprechtag')+'</h2><div class="est-days">'+days.map(d=>'<button type="button" data-day="'+esc(d)+'" class="'+(d===day?'on':'')+'">'+esc(d.split(' ')[0])+' '+esc(fmtD(d.split(' ')[1]))+' <span class="est-sub">('+data.list.filter(x=>x.day+' '+x.date===d).length+')</span></button>').join('')+'</div><span class="est-bell"><span class="est-cd" data-cd></span><button type="button" data-bell class="'+(bell.on?'on':'')+'" title="'+(bell.on?'Klingel an – zum Ausschalten tippen':'Klingel zum Ende jedes Termins einschalten')+'" aria-label="Klingel"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg></button><button type="button" data-fold class="'+(fold?'':'on')+'" title="Alle Karten einklappen – nur Uhrzeit und Namen (z. B. für Kollegen)" aria-label="Karten einklappen"><svg viewBox="0 0 24 24"><path d="M8 7.5l4-4 4 4"/><path d="M4 10.5h16M4 13.5h16"/><path d="M8 16.5l4 4 4-4"/></svg></button><button type="button" data-priv class="'+(priv?'on':'')+'" title="Datenschutzmodus: nur das aktuelle Gespräch zeigen, alles andere verdecken" aria-label="Datenschutzmodus"><svg viewBox="0 0 24 24"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg></button></span><button type="button" data-print class="est-ic" title="Drucken" aria-label="Drucken"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 8V4.5h9V8"/><path d="M6.5 16.5H6A2.5 2.5 0 0 1 3.5 14v-3.5A2.5 2.5 0 0 1 6 8h12a2.5 2.5 0 0 1 2.5 2.5V14a2.5 2.5 0 0 1-2.5 2.5h-.5"/><path d="M7.5 13h9v6.5h-9z"/></svg></button><button type="button" data-new class="est-new est-ic" title="IServ-Termine neu einlesen (einfügen)" aria-label="Neu einlesen"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 5.5h1A2.5 2.5 0 0 1 19 8v1.5"/><path d="M8.5 21H6.5A2.5 2.5 0 0 1 4 18.5V8a2.5 2.5 0 0 1 2.5-2.5h1"/><rect x="8" y="3" width="7" height="4" rx="1.2"/><rect x="11" y="11" width="9.5" height="10.5" rx="1.8"/><path d="M13.5 14.5h4.5M13.5 17.5h3"/></svg></button><button type="button" data-add class="est-ic" title="Termin nachtragen" aria-label="Termin nachtragen"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button><button type="button" data-x class="est-ic" title="Schließen" aria-label="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="est-in" data-body><p class="est-sub">Wird geladen …</p></div>';
  dlg.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{day=b.dataset.day;render()});dlg.querySelector('[data-x]').onclick=()=>dlg.close();
  dlg.querySelector('[data-new]').onclick=()=>importView();dlg.querySelector('[data-bell]').onclick=()=>bellToggle();dlg.querySelector('[data-priv]').onclick=()=>privToggle();dlg.querySelector('[data-fold]').onclick=()=>{fold=!fold;foldApply()};dlg.querySelector('[data-print]').onclick=()=>print(days);
  const CH=await Promise.all(sel.map(a=>cardHtml(a,P)));dlg.querySelector('[data-body]').innerHTML='<aside class="est-nav" aria-label="Termine"></aside><div class="est-list">'+sel.map((a,i)=>{const n=sel[i+1];/* 14.22: freie Lücke zwischen zwei Terminen → antippen und Termin nachtragen */return CH[i]}).join('')+'<p class="est-sub">Daten nur auf diesem Gerät. Notizen werden automatisch gespeichert.</p></div>';navBuild();
  {const ab=dlg.querySelector('[data-add]');if(ab)ab.onclick=()=>{const last=sel[sel.length-1];addView(sel,P,last?last.to:'15:00',null)}};dlg.querySelectorAll('[data-medit]').forEach(b=>b.onclick=e=>{e.stopPropagation();const a=data.list.find(x=>x.raw===b.dataset.medit);if(a)addView(sel,P,a.from,a.to,a)});dlg.querySelectorAll('[data-mdel]').forEach(b=>b.onclick=e=>{e.stopPropagation();const r=b.dataset.mdel;if(!confirm('Nachgetragenen Termin löschen?'))return;data.list=data.list.filter(x=>x.raw!==r);if(data.map)delete data.map[r];save(data);render()});
  bind(P);privApply();foldApply();tick()}
 /* 14.22: Termin nachtragen – Uhrzeit vorbelegt, Kind(er) aus allen Klassen suchen */
 function addView(sel,P,f,t,ed){const mins=x=>{const [h,m]=x.split(':').map(Number);return h*60+m},hm=v=>String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
  const durs=sel.map(a=>mins(a.to)-mins(a.from)).filter(x=>x>0).sort((a,b)=>a-b),len=durs.length?durs[durs.length>>1]:5,to=ed?t:hm(t?Math.min(mins(t),mins(f)+len):mins(f)+len);
  const picked=ed?(data.map?.[ed.raw]||[]).map(k=>P.find(p=>p.gid+'|'+p.sid===k)).filter(Boolean):[];const DAYS=[...new Set(data.list.map(x=>x.day+' '+x.date))],WD=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];const ov=document.createElement('div');ov.className='est-add';
  ov.innerHTML='<div class="est-ab"><div class="est-ah"><b>'+(ed?'Termin ändern':'Termin nachtragen')+'</b><button type="button" class="est-ic" data-ac aria-label="Schließen" title="Schließen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><label class="est-al" style="margin:0 0 10px">Tag<select data-ad>'+DAYS.map(d=>'<option value="'+esc(d)+'"'+(d===(ed?ed.day+' '+ed.date:day)?' selected':'')+'>'+esc(d.split(' ')[0]+' '+fmtD(d.split(' ')[1]))+'</option>').join('')+'<option value="*">anderer Tag …</option></select><input type="date" data-ad2 hidden></label><div class="est-al">Freier Termin<div class="est-slots" data-sl></div></div><label class="est-al">Schüler:in<input type="search" data-aq placeholder="Name suchen …" autocomplete="off"></label><div class="est-ach" data-ap></div><div class="est-alist" data-al></div><div class="est-aa">'+(ed?'<button type="button" class="est-adel" data-adel><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>Termin löschen</button>':'')+'<button type="button" data-ac2>Abbrechen</button><button type="button" class="pri" data-as disabled>'+(ed?'Speichern':'Eintragen')+'</button></div></div>';
  dlg.append(ov);const q=ov.querySelector('[data-aq]'),L=ov.querySelector('[data-al]'),C=ov.querySelector('[data-ap]'),S=ov.querySelector('[data-as]');
  const drawP=()=>{setTimeout(()=>typeof upd==='function'&&upd());C.innerHTML=picked.map((p,i)=>'<span class="est-chip">'+esc(p.disp)+' <small>'+esc(p.group)+'</small><button type="button" data-rm="'+i+'" aria-label="entfernen">×</button></span>').join('');C.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{picked.splice(+b.dataset.rm,1);drawP()});};
  const drawL=()=>{const v=base(q.value).trim();const hits=v?P.filter(p=>base(p.disp+' '+p.group).includes(v)&&!picked.includes(p)).slice(0,8):[];L.innerHTML=hits.map((p,i)=>'<button type="button" data-hi="'+i+'">'+esc(p.disp)+' <small>'+esc(p.group)+'</small></button>').join('');L.querySelectorAll('[data-hi]').forEach(b=>b.onclick=()=>{picked.push(hits[+b.dataset.hi]);q.value='';drawL();drawP();q.focus()})};
  q.oninput=drawL;drawP();const dsel=ov.querySelector('[data-ad]'),d2=ov.querySelector('[data-ad2]'),SL=ov.querySelector('[data-sl]');let slot=ed?ed.from:'';
  /* 14.22: nur freie 5-Minuten-Termine zur Auswahl – vom ersten bis 30 Min. nach dem letzten Termin des Tages (neuer Tag: 14–19 Uhr) */
  const drawS=()=>{const dk=dsel.value==='*'?null:dsel.value,L=dk?data.list.filter(x=>x.day+' '+x.date===dk&&!(ed&&x.raw===ed.raw)):[];let a0=14*60,a1=19*60;if(L.length){a0=Math.min(...L.map(x=>mins(x.from)));a1=Math.max(...L.map(x=>mins(x.to)))+30}a0-=a0%5;
   const busy=v=>L.some(x=>v<mins(x.to)&&v+5>mins(x.from)),fr=[];for(let v=a0;v+5<=a1;v+=5)if(!busy(v))fr.push(hm(v));if(slot&&!fr.includes(slot))slot='';
   SL.innerHTML=fr.length?fr.map(x=>'<button type="button" data-s="'+x+'" class="'+(x===slot?'on':'')+'">'+x+'</button>').join(''):'<p class="est-sub" style="margin:4px 0">Keine freien Termine an diesem Tag.</p>';SL.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{slot=b.dataset.s;drawS();upd()})};
  const upd=()=>{S.disabled=!picked.length||!slot};dsel.onchange=()=>{d2.hidden=dsel.value!=='*';slot='';drawS();upd()};drawS();const close=()=>ov.remove();ov.querySelector('[data-ac]').onclick=close;ov.querySelector('[data-ac2]').onclick=close;{const del=ov.querySelector('[data-adel]');if(del)del.onclick=()=>{if(!confirm('Nachgetragenen Termin löschen?'))return;data.list=data.list.filter(x=>x.raw!==ed.raw);if(data.map)delete data.map[ed.raw];save(data);close();render()}}
  S.onclick=()=>{if(!slot){alert('Bitte einen freien Termin wählen.');return}const fv=slot,tv=hm(mins(slot)+5);let dd,dt;if(dsel.value==='*'){const v=d2.value;if(!v){alert('Bitte ein Datum wählen.');return}const D=new Date(v+'T12:00');dd=WD[D.getDay()];dt=String(D.getDate()).padStart(2,'0')+'.'+String(D.getMonth()+1).padStart(2,'0')+'.'+D.getFullYear()}else{[dd,dt]=dsel.value.split(' ')}const raw=ed?ed.raw:'man:'+Date.now().toString(36);
   if(ed)data.list=data.list.filter(x=>x.raw!==ed.raw);data.list.push({day:dd,date:dt,from:fv,to:tv,raw,man:1});day=dd+' '+dt;data.map??={};data.map[raw]=picked.map(p=>p.gid+'|'+p.sid);save(data);close();render()};
  setTimeout(()=>q.focus(),50)}
 const CKI={'':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',no:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>'};
 async function cardHtml(a,P){const key=a.date+' '+a.from,M=matchLine(a.raw,P,data.map||{}),kids=[];for(const m of M)if(m.k){const [gid,sid]=m.k.split('|');kids.push(await profile(gid,sid))}const sib=kids.filter(Boolean).length>1;
  const miss=M.filter(m=>m.miss);const opt='<option value="">— Kind wählen —</option>'+P.slice().sort((x,y)=>x.disp.localeCompare(y.disp,'de')).map(p=>'<option value="'+esc(p.gid+'|'+p.sid)+'">'+esc(p.disp)+' ('+esc(p.group)+')</option>').join('');
  /* 14.28: Termin abhaken – offen → ✓ war da → ✗ nicht gekommen */const ck=data.done?.[key]||'';
  return '<div class="est-card'+(a.man?' est-man':'')+(ck?' est-'+ck:'')+'" data-slot="'+esc(a.date+' '+a.from+'-'+a.to)+'"><div class="est-ct"><span class="est-time">'+esc(a.from)+'–'+esc(a.to)+'</span>'+(a.man?'<span class="est-mt">nachgetragen</span><button type="button" class="est-mdel est-med" data-medit="'+esc(a.raw)+'" title="Termin ändern" aria-label="Termin ändern"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button>':'')+(kids.filter(Boolean).map(k=>'<span class="est-name">'+esc(k.s.name)+'</span> <span class="est-cls">'+esc(k.g.name)+'</span>'+(k.days?'<span class="est-fz">'+k.days+' Fehltag'+(k.days===1?'':'e')+'</span>':'')).join(' · ')||'<span class="est-name">'+esc(a.raw)+'</span>')+(ck==='no'?'<span class="est-nc">nicht gekommen</span>':'')+'<button type="button" class="est-ck" data-ck="'+esc(key)+'" title="'+(ck==='ok'?'War da – tippen: nicht gekommen':ck==='no'?'Nicht gekommen – tippen: wieder offen':'Abhaken: Termin hat stattgefunden')+'" aria-label="Termin abhaken">'+CKI[ck]+'</button></div>'
   +miss.map(m=>'<div class="est-miss">Bitte zuordnen: <b>'+esc(M.length===1?a.raw:m.miss)+'</b><select data-map="'+esc(a.raw)+'">'+opt+'</select><span class="est-sub">wird gemerkt</span></div>').join('')
   +kids.filter(Boolean).map(k=>'<div class="est-blk">'+(kids.length>1?'<div class="est-bt" style="color:#2f5f9b">'+esc(k.s.name)+'</div>':'')+(k.blocks===null?'<p class="est-sub">Bewertungen konnten nicht geladen werden.</p>':k.blocks.length?(trend(k.blocks)?'<div style="margin-top:4px">'+trend(k.blocks)+'</div>':'')+'<div class="ec-grid">'+subjects(k.blocks).map(S=>subjHtml(S,k.det?.[S.key+(S.half?' · '+S.half:'')])).join('')+'</div>':'<p class="est-sub">Keine Bewertungen gefunden.</p>')+(sib?noteTa(key+'|'+k.g.id+'|'+k.s.id,'Notizen zu '+(k.s.name.split(',')[1]||k.s.name).trim()+' …',kids.filter(Boolean).indexOf(k)===0?key:''):'')+'</div>').join('')
   +(sib?'':noteTa(key,'Notizen zum Gespräch …'))+'</div>'}
 /* 14.06: bei Geschwistern ein Notizfeld je Kind (eine alte gemeinsame Notiz erscheint beim ersten Kind) */
 function noteTa(k,ph,old){const v=data.notes?.[k]??(old?data.notes?.[old]||'':'');return '<textarea class="est-note" data-note="'+esc(k)+'" placeholder="'+esc(ph)+'">'+esc(v)+'</textarea>'}
 function bind(P){dlg.querySelectorAll('[data-ck]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.ck;data.done??={};const n={'':'ok',ok:'no',no:''}[data.done[k]||''];if(n)data.done[k]=n;else delete data.done[k];save(data);const c=b.closest('.est-card'),v=n||'';c.classList.remove('est-ok','est-no');if(v)c.classList.add('est-'+v);c.querySelector('.est-nc')?.remove();if(v==='no')b.insertAdjacentHTML('beforebegin','<span class="est-nc">nicht gekommen</span>');b.innerHTML=CKI[v];b.title=v==='ok'?'War da – tippen: nicht gekommen':v==='no'?'Nicht gekommen – tippen: wieder offen':'Abhaken: Termin hat stattgefunden'});dlg.querySelectorAll('[data-note]').forEach(t=>t.oninput=()=>{data.notes??={};data.notes[t.dataset.note]=t.value;save(data)});
  dlg.querySelectorAll('[data-map]').forEach(s=>s.onchange=()=>{if(!s.value)return;const raw=s.dataset.map,M=matchLine(raw,P,{}),ks=M.filter(m=>m.k).map(m=>m.k);data.map??={};data.map[raw]=[...ks,s.value];save(data);render()})}
 /* 13.91: Drucklayout kompakt – A4, je Tag neue Seite, zwei Fächer nebeneinander, Termine dürfen umbrechen (keine leeren Seiten), Notizfeld mit Linien */
 async function print(days){const P=people(),w=window.open('','_blank');if(!w)return;const T='Elternsprechtag';let html='';
  for(const d of days){const sel=data.list.filter(x=>x.day+' '+x.date===d);html+='<section class="pd"><h1>'+T+' <span>· '+esc(d)+'</span></h1>'+(await Promise.all(sel.map(a=>cardHtml(a,P)))).join('')+'</section>'}
  html=html.replace(/<textarea class="est-note"[^>]*>([\s\S]*?)<\/textarea>/g,(m,t)=>t.trim()?'<div class="est-note pn">'+t+'</div>':'<div class="est-note pl"></div>');
  const css='@page{size:A4;margin:9mm 10mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font:8.6pt/1.3 -apple-system,Inter,"Helvetica Neue",sans-serif;color:#243247;margin:0}'
   +'.pd+.pd{break-before:page}h1{font-size:12pt;margin:0 0 3mm;padding-bottom:1.5mm;border-bottom:1.5px solid #2f5f9b;color:#243247}h1 span{color:#2f5f9b}'
   +'.est-ck,.est-nc{display:none}.est-card.est-ok,.est-card.est-no{background:none}.est-card{border:0;border-top:1px solid #cfd8e4;border-radius:0;padding:2.2mm 0 2.5mm;margin:0;break-inside:auto}.est-card:first-of-type{border-top:0}.est-card.now{box-shadow:none}.est-left{display:none}'
   +'.est-ct{gap:3mm;break-after:avoid}.est-time{font-size:10.5pt;min-width:0}.est-name{font-size:10.5pt}.est-cls,.est-fz{font-size:8pt}.est-blk{margin:1mm 0 0}.est-bt{margin:1.5mm 0 1mm;font-size:7.5pt}.est-tr{font-size:8pt}'
   +'.est-blk>div:first-child{break-after:avoid}.ec-grid{grid-template-columns:1fr 1fr;gap:2.5mm;margin-top:1.5mm}.ec{border-radius:8px;padding:1.8mm 2.5mm;break-inside:avoid}'
   +'.ec-h{margin-bottom:.5mm;gap:4px}.ec-h b{font-size:9.5pt}.ec-h span{font-size:7pt}.ec-big .est-v{font-size:10pt;min-width:9mm;padding:.6mm 2mm;border-radius:6px}'
   +'.ec-r{grid-template-columns:19.5mm 1fr auto;gap:1.5mm;padding:.6mm 0}.ec-l{font-size:7.8pt}.ec-sub{margin-left:1.5mm;padding-left:2mm;border-left-width:2px}'
   +'.est-v{font-size:7.8pt;min-width:0;padding:0 1.4mm;border-radius:5px}.ec-t .est-v{min-width:6.5mm;padding:.2mm 1.2mm;border-radius:5px}.ec-t small{font-size:5.8pt}.ec-dot{width:3px;height:3px;margin:0 1px 7px}.ec-b{gap:1px 3px}.ec-k{font-size:7pt}'
   +'.ec-grid{align-items:start}.ec-ø{gap:2px}.ec-ø .est-v{min-width:8mm;padding:.4mm 1.5mm;border-radius:5px;font-size:8.2pt}.est-blk{break-inside:avoid}.est-bt,.est-tr{break-after:avoid}'+'.est-note{margin-top:1.5mm;border:0;border-radius:0;padding:0;min-height:0;font-size:8.5pt}.est-note.pn{border-left:2px solid #2f5f9b;padding-left:2mm;white-space:pre-wrap}'
   +'.est-note{break-before:avoid;page-break-before:avoid}.est-note.pl{height:13mm;background:repeating-linear-gradient(transparent 0 calc(6.5mm - 1px),#c9d3df calc(6.5mm - 1px) 6.5mm)}.est-note.pl::before{content:"Notizen";font-size:6.5pt;color:#8996a8}'
   +'.est-miss select,.est-miss .est-sub,.est-sub{display:none}.est-miss{padding:1mm 2mm;margin-top:1mm}.ec{--ech:4.3mm}.ec-r.ec-sub{grid-template-columns:16mm 1fr auto}.ec-w{font-size:6.5pt;padding:0 3px}.ec-dot{margin:calc((var(--ech) - 3px)/2) 1px 0}.ec-t .est-v{line-height:1.2}';
  w.document.write('<!doctype html><meta charset="utf-8"><title>'+T+'</title><style>'+st.textContent+css+'</style>'+html);w.document.close();setTimeout(()=>w.print(),400)}
 /* 13.94: Datenschutzmodus im Elternsprechtag – nur ein Gespräch offen (das laufende oder angetippte), übrige Karten zu und Namen unscharf; schaltet auch den Datenschutzmodus der App (Hintergrund) */
 /* 13.100: Einklappen (wie „Karten verkleinern“ am iPhone) – je Termin nur Uhrzeit, Name, Klasse; Antippen klappt einzeln auf */
 let fold=true;/* 14.05: Standard eingeklappt (nur Namen); orange = alle Karten ausgeklappt */
 function foldApply(){dlg.classList.toggle('est-fold',fold);{const fb=dlg.querySelector('[data-fold]');if(fb){fb.classList.toggle('on',!fold);fb.title=fold?'Alle Karten ausklappen – Noten, Notizen usw.':'Alle Karten einklappen – nur Uhrzeit und Namen';}}dlg.querySelectorAll('.est-card[data-slot]').forEach(c=>{if(!fold)c.classList.remove('unf');c.querySelector('.est-ct').onclick=fold?e=>{if(dlg.classList.contains('est-priv')&&!c.classList.contains('open'))return;e.stopPropagation();c.classList.toggle('unf')}:null})}
 let priv=false,privOpen='';
 function privApply(){try{priv=!!window.classroomPrivacy?.active?.()}catch{}dlg.classList.toggle('est-priv',priv);const b=dlg.querySelector('[data-priv]');if(b)b.classList.toggle('on',priv);
  const cards=[...dlg.querySelectorAll('.est-card[data-slot]')];if(!priv){cards.forEach(c=>{c.classList.remove('open','shown');c.onclick=null});dlg.querySelectorAll('.est-note[data-ph]').forEach(t=>t.placeholder=t.dataset.ph);dlg.querySelectorAll('.ec.show').forEach(e=>e.classList.remove('show'));return}
  if(!cards.some(c=>c.dataset.slot===privOpen))privOpen='';/* 14.15: keine Karte von selbst offen, alle Namen unscharf */
  /* Noten bleiben unscharf – Antippen einer Fachkarte zeigt sie (nochmal antippen: wieder unscharf) */dlg.querySelectorAll('.ec').forEach(e=>{e.onclick=ev=>{if(!dlg.classList.contains('est-priv'))return;ev.stopPropagation();e.classList.toggle('show')}});
  cards.forEach(c=>{c.classList.toggle('open',c.dataset.slot===privOpen);if(!c.classList.contains('open'))c.classList.remove('shown');c.querySelectorAll('.est-note').forEach(t=>{if(t.dataset.ph==null)t.dataset.ph=t.placeholder;t.placeholder=/^Notizen zu /.test(t.dataset.ph)&&!c.classList.contains('shown')?'Notizen …':t.dataset.ph});c.querySelectorAll('.est-name,.est-cls,.est-fz,.est-bt').forEach(n=>{n.onclick=c.classList.contains('open')?ev=>{ev.stopPropagation();c.classList.toggle('shown');privApply()}:null});c.onclick=c.classList.contains('open')?null:()=>{privOpen=c.dataset.slot;dlg.querySelectorAll('.ec.show').forEach(e=>e.classList.remove('show'));privApply();requestAnimationFrame(()=>{const hb=dlg.querySelector('.est-h')?.getBoundingClientRect().bottom||0;dlg.scrollBy({top:c.getBoundingClientRect().top-hb-10,behavior:'smooth'})})}})}
 function privToggle(){const on=!dlg.classList.contains('est-priv');try{window.classroomPrivacy?.toggle(on)}catch{}priv=on;privOpen='';privApply()}
/* 13.89: Klingel – zum Ende jedes gebuchten Termins (nach IServ-Zeitplan) ein Gong, damit die Eltern merken, dass die Zeit um ist */
 const bell={on:false,ac:null,iv:null,rung:new Set(),wl:null};
 const now=()=>typeof window.classroomEstNow==='function'?window.classroomEstNow():new Date();
 const tOf=(date,hm)=>{const d=/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(date||''),t=/^(\d{1,2}):(\d{2})$/.exec(hm||'');return d&&t?new Date(+d[3],+d[2]-1,+d[1],+t[1],+t[2]).getTime():NaN};
 const slots=()=>(load().list||[]).map(a=>({a,id:a.date+' '+a.from+'-'+a.to,s:tOf(a.date,a.from),e:tOf(a.date,a.to)})).filter(x=>x.e>x.s).sort((x,y)=>x.s-y.s);
 function gong(){try{const ac=bell.ac;if(!ac)return;if(ac.state==='suspended')ac.resume();const t0=ac.currentTime+.05;
  const strike=(f,t)=>{const g=ac.createGain();g.connect(ac.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.55,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+2.2);
   for(const [m,v] of [[1,1],[2,.35],[3,.12],[4.2,.06]]){const o=ac.createOscillator(),og=ac.createGain();o.type='sine';o.frequency.value=f*m;og.gain.value=v;o.connect(og);og.connect(g);o.start(t);o.stop(t+2.3)}};
  strike(659.3,t0);strike(523.3,t0+.7);strike(659.3,t0+2.4);strike(523.3,t0+3.1)}catch{}}
 async function wake(on){try{if(on&&!bell.wl&&navigator.wakeLock){bell.wl=await navigator.wakeLock.request('screen');bell.wl.addEventListener('release',()=>{bell.wl=null})}else if(!on&&bell.wl){await bell.wl.release();bell.wl=null}}catch{}}
 document.addEventListener('visibilitychange',()=>{if(bell.on&&document.visibilityState==='visible')wake(true)});
 function bellToggle(){bell.on=!bell.on;if(bell.on){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
   try{bell.ac=bell.ac||new (window.AudioContext||window.webkitAudioContext)();bell.ac.resume()}catch{}
   const n=now().getTime();bell.rung=new Set(slots().filter(x=>x.e<=n).map(x=>x.id));gong();wake(true);if(!bell.iv)bell.iv=setInterval(tick,1000)}
  else{clearInterval(bell.iv);bell.iv=null;wake(false)}
  const b=dlg.querySelector('[data-bell]');if(b){b.classList.toggle('on',bell.on);b.title=bell.on?'Klingel an – zum Ausschalten tippen':'Klingel zum Ende jedes Termins einschalten'}tick()}
 const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 function tick(){const n=now().getTime(),S=slots(),cd=dlg.querySelector('[data-cd]');
  if(bell.on)for(const x of S)if(x.e<=n&&n-x.e<60000&&!bell.rung.has(x.id)){bell.rung.add(x.id);gong()}
  const cur=S.find(x=>x.s<=n&&n<x.e);dlg.querySelectorAll('.est-card.now').forEach(c=>{if(c.dataset.slot!==cur?.id){c.classList.remove('now');c.querySelector('.est-left')?.remove()}});
  if(cur&&fold&&bell.on&&bell.lastF!==cur.id){bell.lastF=cur.id;const c0=dlg.querySelector('.est-card[data-slot="'+CSS.escape(cur.id)+'"]');if(c0)c0.classList.add('unf')}
  if(cur&&priv&&bell.on&&bell.lastCur!==cur.id){bell.lastCur=cur.id;privOpen=cur.id;privApply()}
  if(cur){const c=dlg.querySelector('.est-card[data-slot="'+CSS.escape(cur.id)+'"]');if(c){c.classList.add('now');let l=c.querySelector('.est-left');if(!l){l=document.createElement('span');l.className='est-left';c.querySelector('.est-time')?.after(l)}l.textContent='noch '+mmss(cur.e-n)}}
  if(!cd)return;if(!bell.on){cd.textContent='';return}
  if(cur){cd.className='est-cd'+(cur.e-n<=60000?' late':'');cd.innerHTML='noch '+mmss(cur.e-n)}
  else{const nx=S.find(x=>x.s>n&&new Date(x.s).toDateString()===new Date(n).toDateString());cd.className='est-cd';cd.innerHTML=nx?'<small>nächster Termin '+esc(nx.a.from)+'</small>':'<small>heute keine Termine mehr</small>'}}
 setInterval(()=>{if(!bell.on&&dlg.open)tick()},1000);
 window.addEventListener('message',e=>{if(e.data?.type!=='classroom:open-est')return;try{if(e.source!==classroomNotes.contentWindow&&e.source!==classroomSeats.contentWindow)return}catch{}open()});
 /* 14.56: dieselben Notenkarten für die Schülerübersicht (Mac/iPad) – je Fach die Karte, dazu die Sonstige Mitarbeit je Quartal als Vorschlag und die errechnete Halbjahresnote */
 window.classroomGradeCards=async(gid,sid)=>{delete cache[gid+'|'+sid];const k=await profile(gid,sid);if(!k)return [];if(k.blocks===null)throw new Error('Bewertungen konnten nicht geladen werden');
  return subjects(k.blocks).map(S=>{const html=subjHtml(S,k.det?.[S.key+(S.half?' · '+S.half:'')]),qs={};for(const b of S.q||[]){const q=(/· (Q\d)\b/.exec(b.title||'')||[])[1];const c=rowsOf(b).find(x=>/^Sonstige Mitarbeit$/.test(x.h.label)&&has(x.c));if(q&&c)qs[q]=cell(c.c)}const hc=S.ov?(rowsOf(S.ov).find(x=>/^Halbjahresnote/.test(x.h.label)&&x.h.summary&&has(x.c))||rowsOf(S.ov).find(x=>/^Halbjahresnote/.test(x.h.label)&&has(x.c))):null;
   return {key:S.ov?.classKey||S.q?.[0]?.classKey||'',label:S.key,half:S.half||'',html,qs,hj:hc?cell(hc.c):''}})};
 window.classroomOpenElternsprechtag=open;window.classroomEstParse=parse;window.classroomEstBell=()=>bell;window.classroomEstMatch=(raw)=>matchLine(raw,people(),{});
})();
;

/* ==== school-year.js ==== */
/* Schuljahr: Klick auf „Schuljahr 2026/27“ in der Navigationsleiste öffnet ein Menü:
   • Stundenplan …                       (timetable.js)
   • Archiv eines früheren Schuljahres öffnen …   – nur lesen, die aktuellen Daten bleiben unberührt
   • Schuljahr abschließen …             – Archivdatei speichern (optional mit Passwort), danach Noten, Hausaufgaben,
                                           Abwesenheiten und Sitzplan-Verläufe entfernen; gewählte Klassen gehen umbenannt ins neue Schuljahr.
   Außerdem: Verschlüsselung (AES-GCM, Passwort) für Archive; „Wiederherstellen“ kann verschlüsselte Archive lesen. */
(()=>{
 const el=document.querySelector('[data-school-year]');if(!el)return;
 const YEAR_KEY='notenrechner-schuljahr-v1';
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const yearStart=()=>{const m=/(\d{4})\/(\d{2})/.exec(el.textContent||'');if(m)return Number(m[1]);const d=new Date();return d.getMonth()>=7?d.getFullYear():d.getFullYear()-1};
 const yearLabel=y=>y+'/'+String(y+1).slice(2);

 /* ---------- Verschlüsselung ---------- */
 const b64=buf=>{let s='';const a=new Uint8Array(buf);for(let i=0;i<a.length;i+=0x8000)s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000));return btoa(s)};
 const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 async function keyFrom(password,salt){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
 async function encrypt(text,password,meta={}){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),key=await keyFrom(password,salt);const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(text));return JSON.stringify({format:'classroom-manager-encrypted',version:1,...meta,salt:b64(salt),iv:b64(iv),data:b64(data)})}
 async function decrypt(obj,password){const key=await keyFrom(password,unb64(obj.salt));const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(obj.iv)},key,unb64(obj.data));return new TextDecoder().decode(plain)}
 function askPassword(text,confirmTwice=false){return new Promise(resolve=>{
  const d=document.createElement('dialog');d.className='ui-dialog sy-pw';d.innerHTML=`<p class="ui-dialog-text">${esc(text)}</p><input type="password" autocomplete="new-password" aria-label="Passwort" placeholder="Passwort">${confirmTwice?'<input type="password" autocomplete="new-password" aria-label="Passwort wiederholen" placeholder="Passwort wiederholen">':''}<p class="sy-pw-err" role="alert"></p><div class="ui-dialog-actions"><button type="button" data-c>Abbrechen</button><button type="button" class="ui-primary" data-o>OK</button></div>`;
  document.body.append(d);d.showModal();const [a,b]=d.querySelectorAll('input'),err=d.querySelector('.sy-pw-err');a.focus();
  const done=v=>{d.close();d.remove();resolve(v)};
  d.querySelector('[data-c]').onclick=()=>done(null);d.addEventListener('cancel',e=>{e.preventDefault();done(null)});
  const ok=()=>{if(!a.value){err.textContent='Bitte ein Passwort eingeben.';return}if(b&&a.value!==b.value){err.textContent='Die Passwörter stimmen nicht überein.';return}if(b&&a.value.length<6){err.textContent='Bitte mindestens 6 Zeichen verwenden.';return}done(a.value)};
  d.querySelector('[data-o]').onclick=ok;d.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ok()}});
 })}
 // Für „Wiederherstellen“: verschlüsselte Archive nach Passwort entschlüsseln.
 window.classroomMaybeDecrypt=async obj=>{
  if(obj?.format!=='classroom-manager-encrypted')return obj;
  for(;;){const pw=await askPassword(`Diese Datei ist mit einem Passwort geschützt${obj.schoolYear?' (Schuljahr '+obj.schoolYear+')':''}. Bitte das Passwort eingeben.`);if(pw===null)throw Error('Abgebrochen – kein Passwort eingegeben.');try{return JSON.parse(await decrypt(obj,pw))}catch{await classroomAlert('Das Passwort ist falsch.')}}
 };

 window.classroomSchoolYearDebug={encrypt,decrypt};
 /* 1.641: „Klassenarbeiten …“ – öffnet „Meine Klassenarbeiten“ im Noten-Manager; Zahl fehlender Arbeiten am Eintrag und als Punkt am Schuljahr */
 const notesWin=()=>{try{return document.getElementById('view-noten')?.contentWindow||null}catch{return null}};
 const kaMissing=()=>{try{return Number(notesWin()?.classroomMissingKaCount?.())||0}catch{return 0}};
 function kaMark(){const n=kaMissing(),x=menu?.querySelector('.sy-n:not(.sy-nz)');if(x){x.hidden=!n;x.textContent=n;x.title=n+(n===1?' Klassenarbeit fehlt':' Klassenarbeiten fehlen')}let z=0;try{z=Number(notesWin()?.classroomZeugnisCount?.())||0}catch{}const y=menu?.querySelector('.sy-nz');if(y){y.hidden=!z;y.textContent=z;y.title=z+' offene Punkte vor der Zeugniskonferenz'}el.classList.toggle('sy-dot',!!(n||z))}
 function openZeugnis(){try{window.selectView?.('noten')}catch{}let k=0;const go=()=>{const w=notesWin();if(w?.classroomZeugnisCheck){w.classroomZeugnisCheck();return}if(++k<40)setTimeout(go,150)};setTimeout(go,120)}
 function openExams(){try{window.selectView?.('noten')}catch{}let k=0;const go=()=>{const w=notesWin();if(w?.classroomMeineKlassenarbeiten){w.classroomMeineKlassenarbeiten();return}if(++k<40)setTimeout(go,150)};setTimeout(go,120)}
 window.classroomKaMark=()=>kaMark();
 setTimeout(()=>{kaMark();setInterval(kaMark,30000)},6000);
 /* ---------- Menü ---------- */
 el.setAttribute('role','button');el.tabIndex=0;el.classList.add('sy-trigger');el.setAttribute('aria-haspopup','menu');
 const menu=document.createElement('div');menu.className='sy-menu';menu.setAttribute('role','menu');menu.hidden=true;
 menu.innerHTML='<div class="sy-menu-head"></div><button type="button" role="menuitem" data-sy="timetable" title="Stundenplan eintragen; die App wählt im Unterricht Klasse und Raum automatisch.">Stundenplan …</button><button type="button" role="menuitem" data-sy="exams" title="Alle eigenen Klassenarbeiten des Halbjahrs – planen, aus IServ importieren, was fehlt.">Klassenarbeiten …<span class="sy-n" hidden></span></button><button type="button" role="menuitem" data-sy="zeugnis" title="Was vor der Zeugniskonferenz noch fehlt – alle Fächer und Klassen.">Zeugnis-Check …<span class="sy-n sy-nz" hidden></span></button><button type="button" role="menuitem" data-sy="archive" title="Eine Archivdatei eines früheren Schuljahres nur lesend ansehen.">Archiv eines früheren Schuljahres öffnen …</button><button type="button" role="menuitem" data-sy="close" class="sy-danger" title="Schuljahr als Archivdatei sichern und die Klassen für das neue Schuljahr vorbereiten. Vor jeder Änderung wird nachgefragt.">Schuljahr abschließen …</button>';
 document.body.append(menu);
 function openMenu(){menu.querySelector('.sy-menu-head').textContent='Schuljahr '+yearLabel(yearStart());kaMark();menu.hidden=false;const r=el.getBoundingClientRect();menu.style.top=(r.bottom+6)+'px';menu.style.right=Math.max(8,innerWidth-r.right)+'px';menu.querySelector('button').focus()}
 const closeMenu=()=>{menu.hidden=true};
 const toggle=e=>{e.preventDefault();e.stopPropagation();menu.hidden?openMenu():closeMenu()};
 el.addEventListener('click',toggle,true);el.addEventListener('pointerdown',e=>e.stopPropagation(),true);
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')toggle(e)});
 document.addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==el)closeMenu()},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();el.focus()}});
 menu.onclick=e=>{const b=e.target.closest('[data-sy]');if(!b)return;closeMenu();if(b.dataset.sy==='timetable')window.classroomOpenTimetable?.();else if(b.dataset.sy==='exams')openExams();else if(b.dataset.sy==='zeugnis')openZeugnis();else if(b.dataset.sy==='archive')openArchive();else openClose()};

 /* ---------- Schuljahr abschließen ---------- */
 const next=label=>{const m=/^(Klasse\s*)?(\d{1,2})(\s*[a-zäöü]?)$/i.exec(String(label).trim());return m?(m[1]||'')+(Number(m[2])+1)+m[3]:String(label).trim()};
 function rows(){
  const model=classroomModel||{classes:[],sourceClasses:{}},links=Object.entries(model.sourceClasses||{});
  const out=(model.classes||[]).map(c=>({modelId:c.id,label:c.name,keys:links.filter(([,v])=>v===c.id).map(([k])=>k)}));
  // Klassen des Noten-Managers ohne Verknüpfung
  let classes={};try{classes=JSON.parse(localStorage.getItem('notenrechner-klassen-v1')||'{}')}catch{}
  const linked=new Set(links.map(([k])=>k));
  for(const [subject,list] of Object.entries(classes))for(const item of list||[]){const k=subject+'::'+item.id;if(!linked.has(k))out.push({modelId:null,label:item.label,keys:[k]})}
  return out.filter(r=>r.keys.length||r.modelId).sort((a,b)=>a.label.localeCompare(b.label,'de',{numeric:true}));
 }
 function saveFile(name,text){
  const blob=new Blob([text],{type:'application/json'}),file=new File([blob],name,{type:'application/json'});
  if(typeof window.showSaveFilePicker==='function')return window.showSaveFilePicker({suggestedName:name,types:[{description:'Classroom-Manager-Archiv',accept:{'application/json':['.json']}}]}).then(async h=>{const w=await h.createWritable();await w.write(blob);await w.close();return 'saved'});
  if(navigator.canShare?.({files:[file]})&&classroomDevice.ios)return navigator.share({files:[file]}).then(()=>'shared');
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);return Promise.resolve('downloaded');
 }
 function openClose(){
  const from=yearStart(),to=from+1,list=rows();
  const d=document.createElement('dialog');d.className='ui-dialog sy-close';
  d.innerHTML=`<h2>Schuljahr ${yearLabel(from)} abschließen</h2><ol class="sy-steps"><li>Das gesamte Schuljahr wird als Archivdatei gespeichert.</li><li>Danach werden Noten, Hausaufgaben, Abwesenheiten und Sitzplan-Verläufe aus der App entfernt.</li><li>Die angehakten Klassen gehen ohne Noten ins Schuljahr ${yearLabel(to)} über (Schülerliste, Sitzplan und Räume bleiben).</li><li>Die Fachvorgaben (Notengrenzen, Gewichtungen, Test-Vorgaben) bleiben erhalten – auch für Fächer, deren Klassen du nicht übernimmst. So sind sie beim Import der neuen Klassen schon da.</li></ol>
  <div class="sy-table-wrap"><table class="sy-table"><thead><tr><th>Übernehmen</th><th>Bisher</th><th>Neu</th></tr></thead><tbody>${list.map((r,i)=>`<tr><td><input type="checkbox" checked data-i="${i}" aria-label="${esc(r.label)} übernehmen"></td><td>${esc(r.label)}</td><td><input type="text" value="${esc(next(r.label))}" data-n="${i}" aria-label="Neue Bezeichnung für ${esc(r.label)}" autocomplete="off"></td></tr>`).join('')}</tbody></table></div>
  <label class="sy-pw-opt"><input type="checkbox" data-pw> Archiv mit Passwort schützen <small>(ohne Passwort ist das Archiv nicht mehr lesbar)</small></label>
  <div class="ui-dialog-actions"><button type="button" data-c>Abbrechen</button><button type="button" class="ui-primary" data-o>Archiv speichern …</button></div>`;
  document.body.append(d);d.showModal();
  d.querySelector('tbody').addEventListener('change',e=>{const c=e.target.closest('[data-i]');if(c){const n=d.querySelector(`[data-n="${c.dataset.i}"]`);n.disabled=!c.checked}});
  const done=()=>{d.close();d.remove()};d.querySelector('[data-c]').onclick=done;d.addEventListener('cancel',e=>{e.preventDefault();done()});
  d.querySelector('[data-o]').onclick=async()=>{
   const keep=list.map((r,i)=>({r,on:d.querySelector(`[data-i="${i}"]`).checked,label:d.querySelector(`[data-n="${i}"]`).value.trim()||r.label}));
   let password=null;if(d.querySelector('[data-pw]').checked){password=await askPassword('Passwort für das Archiv festlegen. Ohne dieses Passwort lässt sich das Archiv nicht mehr öffnen – bitte gut aufbewahren.',true);if(password===null)return}
   const btn=d.querySelector('[data-o]');btn.disabled=true;btn.textContent='Archiv wird erstellt …';
   try{
    const backup=await classroomBackupData();backup.archive={schoolYear:yearLabel(from),closedAt:new Date().toISOString()};
    const text=JSON.stringify(backup),name=`Classroom-Manager-Archiv-Schuljahr-${from}-${String(to).slice(2)}.json`;
    const how=await saveFile(name,password?await encrypt(text,password,{schoolYear:yearLabel(from),createdAt:backup.createdAt}):text);
    done();
    const ok=await classroomConfirm(`Das Archiv „${name}“ wurde ${how==='saved'?'gespeichert':how==='shared'?'geteilt':'als Download gespeichert'}.\n\nBitte prüfe, dass die Datei vorhanden ist${how==='downloaded'?' (Ordner „Downloads“)':''}. Erst danach abschließen: Noten, Hausaufgaben, Abwesenheiten und Sitzplan-Verläufe werden aus der App entfernt.\n\nJetzt Schuljahr ${yearLabel(from)} abschließen und mit ${yearLabel(to)} beginnen?`,{ok:'Abschließen',danger:true});
    if(!ok)return;
    await finish(keep,to);
   }catch(error){if(error?.name==='AbortError'){btn.disabled=false;btn.textContent='Archiv speichern …';return}done();await classroomAlert('Das Schuljahr konnte nicht abgeschlossen werden: '+error.message+'\n\nEs wurde nichts gelöscht.')}
  };
 }
 async function finish(keep,to){
  const keepNoten={},dropNoten=[],keepModel=new Map(),dropModel=new Set();
  for(const {r,on,label} of keep){for(const k of r.keys){if(on)keepNoten[k]=label;else dropNoten.push(k)}if(r.modelId){if(on)keepModel.set(r.modelId,label);else dropModel.add(r.modelId)}}
  classroomRestoring=true;
  try{
   await classroomEnsureSeats();
   const seats=(await classroomCall(classroomSeats,'classroom:backup-request')).values||{};
   await classroomCall(classroomNotes,'classroom:new-school-year',{plan:{keep:keepNoten,drop:dropNoten}});
   // Sitzplan: Pläne behalten, Verläufe und Datumsbezüge entfernen, abgegebene Klassen löschen.
   const out={};
   for(const [k,v] of Object.entries(seats)){
    const m=/^sitzplan_NM:(class-[0-9a-f-]+)_/.exec(k);if(m&&dropModel.has(m[1]))continue;out[k]=v;
   }
   out['sitzplan_dated_layouts_v1']='{}';out['sitzplan_selected_versions_v1']='{}';
   try{const rooms=JSON.parse(out['sitzplan_rooms_v1']||'{}');for(const [ck,entry] of Object.entries(rooms)){const id=/^NM:(class-[0-9a-f-]+)$/.exec(ck)?.[1];if(id&&dropModel.has(id)){delete rooms[ck];continue}if(entry&&typeof entry==='object')entry.usedByDate={}}out['sitzplan_rooms_v1']=JSON.stringify(rooms)}catch{}
   try{const list=JSON.parse(out['sitzplan_klassen_liste']||'[]').filter(n=>!dropModel.has(String(n).replace(/^NM:/,'')));out['sitzplan_klassen_liste']=JSON.stringify(list);if(dropModel.has(String(out['sitzplan_aktuelle_klasse']||'').replace(/^NM:/,'')))out['sitzplan_aktuelle_klasse']=list[0]||''}catch{}
   await classroomCall(classroomSeats,'classroom:restore',{values:out});
   // Gemeinsame Klassenlisten
   const model=classroomModel;model.classes=(model.classes||[]).filter(c=>!dropModel.has(c.id));
   for(const c of model.classes){if(keepModel.has(c.id))c.name=keepModel.get(c.id);c.attendance={};c.students=(c.students||[]).filter(s=>!s.deleted)}
   for(const [k,v] of Object.entries(model.sourceClasses||{}))if(dropModel.has(v)||dropNoten.includes(k))delete model.sourceClasses[k];
   for(const k of Object.keys(model.studentAliases||{}))if(dropNoten.some(d=>k.startsWith(d.replace('::','::')+'::')))delete model.studentAliases[k];
   for(const k of Object.keys(model.sourceClassLabels||{}))if(dropNoten.includes(k))delete model.sourceClassLabels[k];
   classroomModel=model;classroomPersist();
   localStorage.setItem(YEAR_KEY,String(to));
   window.classroomSyncReset?.();
   location.reload();
  }catch(error){classroomRestoring=false;throw error}
 }

 /* ---------- Archiv ansehen ---------- */
 const palette=['','#b8e9ce','#e0f2ce','#fffbb8','#ffedb8','#fbcbc7','#edb8b8'];
 const fileInput=document.createElement('input');fileInput.type='file';fileInput.accept='.json,application/json,.html,text/html';fileInput.hidden=true;document.body.append(fileInput);
 function openArchive(){fileInput.value='';fileInput.click()}
 fileInput.onchange=async()=>{
  const file=fileInput.files[0];if(!file)return;
  try{
   let data;try{data=JSON.parse(window.classroomBackupFileText?await classroomBackupFileText(file):await file.text())}catch{throw Error('Die Datei ist kein Archiv des Classroom-Managers.')}
   data=await window.classroomMaybeDecrypt(data);
   if(data?.format!=='classroom-manager-backup'||!data.notes)throw Error('Die Datei ist kein Archiv bzw. Backup des Classroom-Managers.');
   const {sheets}=await classroomCall(classroomNotes,'classroom:archive-sheets',{values:data.notes});
   showArchive(data,sheets||[],file.name);
  }catch(error){if(!/Abgebrochen/.test(error.message))await classroomAlert('Das Archiv konnte nicht geöffnet werden: '+error.message)}
 };
 function cellHtml(c,tag='td'){const n=typeof c.grade==='number'?Math.max(1,Math.min(6,c.grade)):null,lo=n&&Math.floor(n),hi=n&&Math.ceil(n);const bg=c.grade==='missing'?'#e5484d':n?(lo===hi?palette[lo]:`repeating-linear-gradient(135deg,${palette[lo]} 0 6px,${palette[hi]} 6px 12px)`):'';const v=typeof c.v==='number'?c.v.toLocaleString('de-DE',{maximumFractionDigits:2}):c.v;return `<${tag} class="${c.summary?'sy-sum':''}" style="${bg?'background:'+bg+';':''}${c.grade==='missing'?'color:#fff;':''}">${esc(v??'')}</${tag}>`}
 function showArchive(data,sheets,fileName){
  const year=data.archive?.schoolYear||'',d=document.createElement('dialog');d.className='sy-archive';
  d.innerHTML=`<div class="sy-a-head"><div><h2>Archiv${year?' · Schuljahr '+esc(year):''}</h2><p>Nur lesen · ${esc(fileName)} · die aktuellen Daten bleiben unverändert</p></div><div class="sy-a-actions"><input type="search" placeholder="Person suchen …" aria-label="Person suchen" autocomplete="off"><button type="button" data-p>Drucken</button><button type="button" data-x>Schließen</button></div></div><div class="sy-a-body"><nav></nav><section tabindex="-1"></section></div>`;
  document.body.append(d);d.showModal();
  const nav=d.querySelector('nav'),view=d.querySelector('section'),search=d.querySelector('input');let current=0;
  nav.innerHTML=sheets.length?sheets.map((s,i)=>`<button type="button" data-s="${i}"><strong>${esc(s.name)}</strong><small>${esc(s.subjectLabel)}</small></button>`).join(''):'<p>Keine Bewertungen im Archiv.</p>';
  function render(){
   const s=sheets[current];if(!s){view.innerHTML='';return}const q=search.value.trim().toLowerCase();
   for(const b of nav.querySelectorAll('button'))b.setAttribute('aria-current',String(Number(b.dataset.s)===current));
   let html=`<h3>${esc(s.label||s.name)} · ${esc(s.subjectLabel)}</h3>`,open=false;
   for(const row of s.rows){
    if(row.kind==='title'){if(open)html+='</tbody></table></div>';html+=`<h4>${esc(row.cells[0]?.v)}</h4><div class="sy-a-table"><table>`;open=true}
    else if(row.kind==='header')html+='<thead><tr>'+row.cells.map(c=>`<th class="${c.summary?'sy-sum':''}">${esc(c.v)}</th>`).join('')+'</tr></thead><tbody>';
    else if(row.kind==='data'){if(q&&!String(row.cells[0]?.v||'').toLowerCase().includes(q))continue;html+='<tr>'+row.cells.map((c,i)=>i?cellHtml(c):`<th scope="row">${esc(c.v)}</th>`).join('')+'</tr>'}
   }
   if(open)html+='</tbody></table></div>';view.innerHTML=html;
  }
  nav.onclick=e=>{const b=e.target.closest('[data-s]');if(b){current=Number(b.dataset.s);render()}};
  search.oninput=render;
  const done=()=>{d.close();d.remove()};d.querySelector('[data-x]').onclick=done;d.addEventListener('cancel',e=>{if(document.activeElement===search&&search.value){e.preventDefault();search.value='';render();return}e.preventDefault();done()});
  d.querySelector('[data-p]').onclick=()=>{const w=window.open('','_blank');if(!w)return;w.document.write(`<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Archiv ${esc(year)}</title><style>body{font:11px/1.35 -apple-system,system-ui,sans-serif;margin:10mm;color:#24334b}table{border-collapse:collapse;margin-bottom:10px}td,th{border:1px solid #d6dfed;padding:3px 5px;text-align:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}th[scope=row]{text-align:left;white-space:nowrap}h4{margin:12px 0 4px}.sy-a-table{break-inside:avoid}</style></head><body>${view.innerHTML}</body></html>`);w.document.close();setTimeout(()=>{w.focus();w.print()},250)};
  render();
 }

 const style=document.createElement('style');style.textContent=
  '.sy-trigger{cursor:pointer;border-radius:8px;padding:3px 8px!important;transition:background .15s}.sy-trigger:hover,.sy-trigger:focus-visible{background:#eef3fb;outline:none;color:var(--primary,#2f5f9b)}'
  +'.sy-menu{position:fixed;z-index:1000;min-width:290px;padding:6px;background:#fff;border:1px solid #dce3ef;border-radius:12px;box-shadow:0 12px 30px #1c2b4626;font:15px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}'
  +'.sy-menu-head{padding:6px 12px 4px;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:#66758a}'
  +'.sy-menu button{display:block;width:100%;padding:9px 12px;border:0;border-radius:8px;background:none;text-align:left;color:var(--primary,#2f5f9b);font:inherit;font-size:14px;cursor:pointer}.sy-menu button:hover,.sy-menu button:focus-visible{background:#f3f6fb;outline:none}.sy-menu .sy-danger{color:#b42318}.sy-menu .sy-n[hidden]{display:none!important}.sy-menu .sy-n{float:right;min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:#2f5f9b;color:#fff;font-size:12px;font-weight:700;display:inline-grid;place-items:center}.sy-dot::after{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#2f5f9b;margin-left:6px;vertical-align:middle}'
  +'.sy-close{width:min(620px,calc(100vw - 24px))}.sy-steps{margin:0 0 12px;padding-left:20px;color:#4a5b73;font-size:.92rem}.sy-table-wrap{max-height:46vh;overflow:auto;border:1px solid #e6ebf3;border-radius:10px}'
  +'.sy-table{width:100%;border-collapse:collapse;font-size:.92rem}.sy-table th,.sy-table td{padding:6px 10px;border-top:1px solid #e6ebf3;text-align:left}.sy-table thead th{position:sticky;top:0;background:#f8fafd;border-top:0;color:#66758a;font-size:.8rem}'
  +'.ui-dialog .sy-table input[type=text]{width:120px;min-height:30px;margin:0;padding:3px 8px}.ui-dialog .sy-table input[type=checkbox]{width:16px;height:16px;min-height:0;margin:0}'
  +'.sy-pw-opt{display:flex;align-items:center;gap:8px;margin-top:12px;font-size:.92rem}.ui-dialog .sy-pw-opt input{width:16px;height:16px;min-height:0;margin:0}.sy-pw-opt small{color:#66758a}'
  +'.sy-pw input{margin-top:10px!important}.sy-pw-err{margin:8px 0 0;color:#b42318;font-size:.86rem}.sy-pw-err:empty{display:none}'
  +'.sy-archive{width:min(1200px,calc(100vw - 24px));height:min(880px,calc(100dvh - 32px));padding:0;border:1px solid #dce3ef;border-radius:18px;background:#f6f8fc;color:#24334b;box-shadow:0 18px 60px #1c2b4630;font:14px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}.sy-archive[open]{display:flex;flex-direction:column}.sy-archive::backdrop{background:#1c2b4638}'
  +'.sy-a-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;background:#fff;border-bottom:1px solid #dce3ef}.sy-a-head h2{margin:0;font-size:1.1rem}.sy-a-head p{margin:2px 0 0;font-size:.8rem;color:#66758a}.sy-a-actions{display:flex;gap:8px;align-items:center}'
  +'.sy-a-actions input{min-height:34px;padding:4px 10px;border:1px solid #cbd6e5;border-radius:9px;font:inherit}.sy-a-actions button{min-height:34px;padding:5px 14px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:var(--primary,#2f5f9b);font:inherit;cursor:pointer}'
  +'.sy-a-body{flex:1;min-height:0;display:grid;grid-template-columns:220px minmax(0,1fr)}.sy-a-body nav{overflow:auto;padding:10px;background:#fff;border-right:1px solid #dce3ef}.sy-a-body nav button{display:flex;flex-direction:column;align-items:flex-start;width:100%;padding:7px 10px;border:0;border-radius:8px;background:none;text-align:left;font:inherit;color:#24334b;cursor:pointer}.sy-a-body nav button small{color:#66758a}.sy-a-body nav button[aria-current=true]{background:#e8f0fb}'
  +'.sy-a-body section{overflow:auto;padding:14px 18px}.sy-a-body h3{margin:0 0 6px}.sy-a-body h4{margin:16px 0 6px;color:#315f99;font-size:.9rem}.sy-a-table{overflow:auto;border:1px solid #dce3ef;border-radius:10px;background:#fff}'
  +'.sy-a-table table{border-collapse:collapse;font-size:12.5px}.sy-a-table th,.sy-a-table td{padding:4px 7px;border:1px solid #e6ebf3;text-align:center;white-space:nowrap}.sy-a-table thead th{background:#f8fafd;font-weight:600;color:#4a5b73;font-size:11.5px}.sy-a-table th[scope=row]{position:sticky;left:0;background:#fff;text-align:left;font-weight:500}.sy-a-table .sy-sum{font-weight:700}';
 document.head.append(style);
})();
;

/* ==== backup-crypto.js ==== */
/* 8.90: Verschlüsselte Backups (Backup-Fenster → „Verschlüsselung“).
   Ein zufälliger Backup-Schlüssel (AES-256-GCM) verschlüsselt jede Backup-Datei. In jeder Datei steckt dieser Schlüssel zweimal,
   selbst verschlüsselt: mit dem Notfall-Passwort (PBKDF2) und – falls eingerichtet – mit Touch ID / Face ID (Passkey, WebAuthn-PRF).
   Speichern braucht keine Bestätigung (der Schlüssel liegt nur auf diesem Gerät, in IndexedDB); Wiederherstellen verlangt
   automatisch Touch ID, bei Fehlschlag/Abbruch das Notfall-Passwort. Ein Gerät ohne eigene Einrichtung übernimmt die Verschlüsselung
   beim ersten erfolgreichen Öffnen. Excel-Dateien lassen sich nicht verschlüsseln. */
(()=>{
 const FORMAT='classroom-manager-encrypted',enc=new TextEncoder(),dec=new TextDecoder();
 const b64=buf=>{let s='';const a=new Uint8Array(buf);for(let i=0;i<a.length;i+=0x8000)s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000));return btoa(s)};
 const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const canPasskey=()=>!!(window.PublicKeyCredential&&navigator.credentials&&window.isSecureContext&&location.protocol!=='file:');

 /* ---------- Speicher (IndexedDB, nicht im Backup enthalten) ---------- */
 const DB='classroom-manager-backup-crypto';
 const db=()=>new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 async function load(){try{const d=await db();try{return await new Promise((res,rej)=>{const r=d.transaction('kv').objectStore('kv').get('cfg');r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error)})}finally{d.close()}}catch{return null}}
 async function save(cfg){const d=await db();try{await new Promise((res,rej)=>{const tx=d.transaction('kv','readwrite');cfg?tx.objectStore('kv').put(cfg,'cfg'):tx.objectStore('kv').delete('cfg');tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}finally{d.close()}cache=cfg;sync()}
 let cache=null;load().then(c=>{cache=c;sync()});

 /* ---------- Krypto ---------- */
 const aes=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
 async function pwKey(password,salt){const base=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
 async function seal(key,bytes){const iv=rnd(12);return {iv:b64(iv),data:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes))}}
 async function open(key,box){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv)},key,unb64(box.data)))}
 async function wrapPw(master,password){const salt=rnd(16);return {salt:b64(salt),...await seal(await pwKey(password,salt),master)}}

 /* ---------- Touch ID / Face ID (Passkey mit PRF) ---------- */
 async function prfGet(credId,salt){
  const cred=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:unb64(credId)}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:unb64(salt)}}}}});
  const out=cred?.getClientExtensionResults?.()?.prf?.results?.first;if(!out)throw Object.assign(new Error('Dieses Gerät unterstützt die Verschlüsselung mit Touch ID nicht.'),{name:'NoPrf'});
  return aes(new Uint8Array(out))}
 async function prfCreate(){
  const cred=await navigator.credentials.create({publicKey:{rp:{name:'Classroom-Manager'},user:{id:rnd(16),name:'Classroom-Manager Backup',displayName:'Classroom-Manager Backup'},challenge:rnd(32),
   pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{residentKey:'required',userVerification:'required'},timeout:60000,extensions:{prf:{}}}});
  const ext=cred?.getClientExtensionResults?.()?.prf;if(ext&&ext.enabled===false)throw Object.assign(new Error('Touch ID kann hier nicht für die Verschlüsselung genutzt werden.'),{name:'NoPrf'});
  return b64(cred.rawId)}

 /* ---------- Dialoge ---------- */
 function dialog(html){const d=document.createElement('dialog');d.className='ui-dialog bc-dlg';d.innerHTML=html;document.body.append(d);d.showModal();return d}
 function askPassword(text,twice){return new Promise(resolve=>{
  const d=dialog(`<p class="ui-dialog-text">${esc(text)}</p><input type="password" autocomplete="${twice?'new-password':'current-password'}" placeholder="${twice?'Notfall-Passwort':'Passwort'}" aria-label="Passwort">${twice?'<input type="password" autocomplete="new-password" placeholder="Wiederholen" aria-label="Passwort wiederholen">':''}<p class="bc-err" role="alert"></p><div class="ui-dialog-actions"><button type="button" data-c>Abbrechen</button><button type="button" class="primary" data-o>OK</button></div>`);
  const [a,b]=d.querySelectorAll('input'),err=d.querySelector('.bc-err');a.focus();const done=v=>{d.close();d.remove();resolve(v)};
  const ok=()=>{if(!a.value){err.textContent='Bitte ein Passwort eingeben.';return}if(b&&a.value!==b.value){err.textContent='Die Passwörter stimmen nicht überein.';return}if(b&&a.value.length<6){err.textContent='Bitte mindestens 6 Zeichen verwenden.';return}done(a.value)};
  d.querySelector('[data-o]').onclick=ok;d.querySelector('[data-c]').onclick=()=>done(null);d.addEventListener('cancel',e=>{e.preventDefault();done(null)});d.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ok()}})})}
 /* Touch-ID-Schritt mit Knopf (falls der Browser die Abfrage nur direkt nach einem Tipp erlaubt) */
 function touchButton(title,text){return new Promise(resolve=>{
  const d=dialog(`<div class="bc-center"><div class="bc-lock">🔒</div><p class="bc-title">${esc(title)}</p><p class="bc-sub">${esc(text)}</p><button type="button" class="primary bc-wide" data-t>Mit Touch ID öffnen</button><button type="button" class="bc-wide bc-alt" data-p>Notfall-Passwort eingeben</button><button type="button" class="bc-link" data-c>Abbrechen</button></div>`);
  const done=v=>{d.close();d.remove();resolve(v)};d.querySelector('[data-t]').onclick=()=>done('touch');d.querySelector('[data-p]').onclick=()=>done('pw');d.querySelector('[data-c]').onclick=()=>done(null);d.addEventListener('cancel',e=>{e.preventDefault();done(null)})})}

 /* ---------- Verschlüsseln beim Speichern ---------- */
 window.classroomBackupEncryptionOn=()=>!!(cache?.on&&cache.master);
 window.classroomBackupText=async(data,pretty=true)=>{
  const text=JSON.stringify(data,null,pretty?2:0);if(!window.classroomBackupEncryptionOn())return text;
  const body=await seal(await aes(unb64(cache.master)),enc.encode(text));
  return JSON.stringify({format:FORMAT,version:2,createdAt:data.createdAt||new Date().toISOString(),keyId:cache.keyId,wraps:{pw:cache.pwWrap,...(cache.prf?{prf:cache.prf}:{})},...body},null,1)};

 /* ---------- Entschlüsseln beim Wiederherstellen ---------- */
 const stamp=iso=>{const d=new Date(iso||'');return isNaN(d)?'':d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})};
 async function unlock(obj){
  const title='Verschlüsseltes Backup'+(stamp(obj.createdAt)?' vom '+stamp(obj.createdAt):''),prf=obj.wraps?.prf;
  const viaPrf=async()=>open(await prfGet(prf.credId,prf.salt),prf.wrap);
  if(prf&&canPasskey()){
   const t0=performance.now();
   try{return {master:await viaPrf(),how:'touch'}}catch(e){
    /* sofortige Ablehnung = keine Abfrage angezeigt (Browser verlangt einen Tipp) → Knopf; sonst Abbruch/Fehlschlag → Passwort */
    if(e?.name==='NotAllowedError'&&performance.now()-t0<600){const c=await touchButton(title,'Zum Öffnen Touch ID verwenden.');if(c===null)throw Error('Abgebrochen.');if(c==='touch'){try{return {master:await viaPrf(),how:'touch'}}catch{}}}
   }}
  for(;;){const pw=await askPassword(title+(prf&&canPasskey()?' – Touch ID hat nicht geklappt. Bitte das Notfall-Passwort eingeben.':' – bitte das Notfall-Passwort eingeben.'),false);if(pw===null)throw Error('Abgebrochen – kein Passwort eingegeben.');
   try{return {master:await open(await pwKey(pw,unb64(obj.wraps.pw.salt)),obj.wraps.pw),how:'pw'}}catch{await (window.classroomAlert||alert)('Das Passwort ist falsch.')}}}
 const previous=window.classroomMaybeDecrypt;
 window.classroomMaybeDecrypt=async obj=>{
  if(obj?.format!==FORMAT||obj.version!==2)return previous?previous(obj):obj;
  const {master}=await unlock(obj);const text=dec.decode(await open(await aes(master),obj));
  /* Gerät ohne eigene Einrichtung übernimmt die Verschlüsselung (gleicher Schlüssel, gleiches Touch ID, gleiches Notfall-Passwort) */
  if(!cache?.master){try{await save({on:true,master:b64(master),keyId:obj.keyId,pwWrap:obj.wraps.pw,prf:obj.wraps.prf||null,adopted:new Date().toISOString()})}catch{}}
  return JSON.parse(text)};

 /* ---------- Einrichten / Ändern ---------- */
 async function setup(){
  let master=cache?.master?unb64(cache.master):rnd(32);
  if(!cache?.pwWrap){const pw=await askPassword('Notfall-Passwort festlegen. Es öffnet deine verschlüsselten Backups, wenn Touch ID nicht verfügbar ist (z. B. auf einem anderen Gerät). Gut aufbewahren – ohne Touch ID und ohne dieses Passwort lässt sich ein Backup nicht mehr öffnen.',true);if(pw===null)return false;
   cache={...(cache||{}),master:b64(master),keyId:b64(rnd(8)),pwWrap:await wrapPw(master,pw)}}
  let prf=cache.prf||null;
  if(!prf&&canPasskey()){
   try{const credId=await prfCreate(),salt=b64(rnd(32));let key;
    try{key=await prfGet(credId,salt)}catch(e){if(e?.name==='NoPrf')throw e;const c=await touchButton('Touch ID bestätigen','Einmal bestätigen, damit Touch ID deine Backups öffnen kann.');if(c!=='touch')throw e;key=await prfGet(credId,salt)}
    prf={credId,salt,wrap:await seal(key,master)}}
   catch(e){await (window.classroomAlert||alert)((e?.name==='NoPrf'?e.message:'Touch ID wurde nicht eingerichtet.')+' Die Backups werden trotzdem verschlüsselt und lassen sich mit dem Notfall-Passwort öffnen.')}}
  await save({...cache,on:true,prf});return true}
 async function changePw(){if(!cache?.master)return;const pw=await askPassword('Neues Notfall-Passwort. Es gilt für alle künftigen Backups; ältere Backups öffnen weiterhin mit dem alten Passwort (oder Touch ID).',true);if(pw===null)return;await save({...cache,pwWrap:await wrapPw(unb64(cache.master),pw)})}
 async function redoTouch(){if(!cache?.master)return;const c={...cache,prf:null};cache=c;await setup()}

 /* ---------- Bereich im Backup-Fenster ---------- */
 const dlg=document.querySelector('.classroom-backup-dialog'),acc=dlg?.querySelector('.bk-acc');
 let sec,head,body,box,info;
 if(dlg&&acc){
  sec=document.createElement('section');sec.className='bk-sec';sec.dataset.section='crypt';
  head=document.createElement('button');head.type='button';head.className='bk-head';head.setAttribute('aria-expanded','false');head.innerHTML='<span class="bk-chev" aria-hidden="true">›</span><span class="bk-title">Verschlüsselung</span><span class="bk-status"></span>';
  body=document.createElement('div');body.className='bk-body';body.hidden=true;
  body.innerHTML='<label class="bc-switch"><input type="checkbox"> <span>Backups verschlüsseln</span></label><p class="bc-help">Backup-Dateien (auch die automatische Sicherung) sind nur mit Touch ID oder deinem Notfall-Passwort lesbar. Auf deinen Geräten mit demselben iCloud-Schlüsselbund reicht Touch ID. Excel-Dateien lassen sich nicht verschlüsseln.</p><div class="bc-info"></div><p class="bc-warn">Notfall-Passwort gut aufbewahren: Ohne Touch ID und ohne dieses Passwort lässt sich ein verschlüsseltes Backup nicht mehr öffnen.</p>';
  sec.append(head,body);acc.prepend(sec);
  /* 11.44: Schulbuchmaterial mitsichern – eigener Abschnitt */
  {const ms=document.createElement('section');ms.className='bk-sec';ms.dataset.section='mat';const mh=document.createElement('button');mh.type='button';mh.className='bk-head';mh.setAttribute('aria-expanded','false');mh.innerHTML='<span class="bk-chev" aria-hidden="true">›</span><span class="bk-title">Zusätzlich sichern</span><span class="bk-status"></span>';
   const mb=document.createElement('div');mb.className='bk-body';mb.hidden=true;mb.innerHTML='<div class="bk-full"><b>Komplettsicherung</b><p class="bc-help" style="margin:4px 0 10px">Eine Datei mit allem: normales Backup, Schulbuchmaterial und die Einstellungen dieses Geräts (Darstellung, Datenschutzmodus, Ansichten). Gut für ein neues Gerät. Laden wie ein normales Backup über „Backup laden“.</p><button type="button" class="bk-matb" data-full>Komplettsicherung speichern …</button><span class="bc-help" data-fullst style="margin-left:8px"></span></div>'
    +'<details class="bk-what"><summary>Was ist wo gesichert?</summary><div class="bk-wg"><b>Im normalen Backup</b><ul><li>Noten, Seiten, Stundenplan, Erinnerungen</li><li>Sitzpläne, Klassen, Abwesenheiten</li><li>Hausaufgaben, Pins, Unterrichtsstand</li><li>Vokabeltests mit Abgaben, Vokabular, Grammatik, Übungszettel</li><li>Briefkopf, Frühwarnung, Zufallsgruppen, Texte für „Mein Stand“, persönlicher Trainer, Unterschriften-Häkchen</li></ul></div><div class="bk-wg"><b>Je nach Einstellung unten</b><ul><li>Schulbuchmaterial: Reihen, Lerneinheiten, Lernpakete, Lateinarbeiten, Texte, Inhaltsverzeichnis</li></ul></div><div class="bk-wg"><b>Nur in der Komplettsicherung</b><ul><li>Einstellungen dieses Geräts<span data-devn></span></li></ul></div><div class="bk-wg"><b>Gar nicht</b><ul><li>Die automatischen Sicherungen selbst – sie bleiben auf diesem Gerät</li></ul></div></details>'
    +'<p class="bk-sub">Schulbuchmaterial im normalen Backup</p><div class="bk-mm" data-mm>'+[['auto','Automatisch (empfohlen)','Im Bereich „Unterricht“ mit Schulbuchmaterial, bei „Sitzplan“ und „Noten“ ohne.'],['on','Immer mitsichern',''],['off','Nie mitsichern','']].map(([k,t,x])=>'<button type="button" class="bk-mmo" data-mmo="'+k+'"><i></i><span><b>'+t+'</b>'+(x?'<small>'+x+'</small>':'')+'</span></button>').join('')+'</div><p class="bc-help" data-mnow></p><p class="bc-help" data-mh>Reihen, Lerneinheiten, Lernpakete, Lateinarbeiten, Texte des Übersetzungs-Trainers und das Inhaltsverzeichnis kommen mit ins Backup. Nur für den eigenen Unterricht – das Backup nicht weitergeben.</p><div class="bk-rbox" data-rbox hidden></div><div class="bk-mat"><b>Nur das Unterrichtsmaterial sichern</b><p class="bc-help" style="margin:4px 0 10px">Eine ZIP-Datei mit allen Reihen, Lerneinheiten, Texten, Vokabeln und deinen Änderungen – ohne Noten und ohne Schülerdaten. Darin liegt je Reihe und Lerneinheit eine HTML-Datei mit ihrem Titel, nach Fach in Ordnern; im Finder zeigt die Leertaste den Inhalt. Am anderen Gerät die Dateien mit „Datei laden …“ (Unterricht) einspielen.</p><button type="button" class="bk-matb" data-matall>Unterrichtsmaterial sichern …</button><span class="bc-help" data-matst style="margin-left:8px"></span></div>';
   /* 15.97: Komplettsicherung */mb.querySelector('[data-full]').onclick=async e=>{const bt=e.currentTarget,stx=mb.querySelector('[data-fullst]'),t0=bt.textContent;bt.disabled=true;bt.textContent='Wird zusammengestellt …';stx.textContent='';
    try{stx.textContent='✓ '+await window.classroomExportFull()}catch(err){stx.textContent=err&&err.name==='AbortError'?'Speichern abgebrochen.':'Nicht möglich: '+(err&&err.message||err)}finally{bt.disabled=false;bt.textContent=t0}};
   mb.querySelector('.bk-what').addEventListener('toggle',()=>{const n=window.classroomDeviceCount?.()||0;mb.querySelector('[data-devn]').textContent=n?' ('+n+' Einträge)':''});
   /* 11.72: nur das Unterrichtsmaterial sichern (Export aus „Inhalte organisieren“: alles) */
   mb.querySelector('[data-matall]').onclick=async e=>{const bt=e.currentTarget,stx=mb.querySelector('[data-matst]'),t0=bt.textContent;bt.disabled=true;bt.textContent='Wird zusammengestellt …';stx.textContent='';
    try{await classroomEnsureSeats();let f=null;for(let i=0;i<80&&!f;i++){try{f=classroomSeats.contentWindow.classroomExportAllMaterial}catch{}if(!f)await new Promise(r=>setTimeout(r,150))}if(!f)throw new Error('Der Unterrichts-Bereich ist noch nicht bereit.');const n=await f();if(n)stx.textContent='✓ '+n}
    catch(err){alert('Sichern nicht möglich: '+(err&&err.message||err))}finally{bt.disabled=false;bt.textContent=t0}};
   ms.append(mh,mb);acc.append(ms);/* 11.60: welche Reihen nur auf diesem Gerät liegen – und wie groß das Material ist */
   const esc2=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),SJ={erdkunde:'Erdkunde',geschichte:'Geschichte',latein:'Latein'};
   const rinfo=()=>new Promise(res=>{try{const r=indexedDB.open('cm-lerneinheiten',1);r.onupgradeneeded=()=>r.result.createObjectStore('u');r.onerror=()=>res({R:[],n:0});r.onsuccess=()=>{const db=r.result,R=[];let n=0;const tx=db.transaction('u','readonly'),c=tx.objectStore('u').openCursor();c.onsuccess=()=>{const x=c.result;if(!x)return;const v=x.value;try{n+=JSON.stringify(v).length}catch{}if(typeof x.key==='string'&&x.key.startsWith('reihe:')&&v)R.push(v);x.continue()};tx.oncomplete=()=>{db.close();res({R,n})};tx.onerror=()=>{db.close();res({R,n})}}}catch{res({R:[],n:0})}});
   const VN={unterricht:'Unterricht',sitzplan:'Sitzplan',noten:'Noten'},MML={auto:'Automatisch',on:'Immer',off:'Nie'};
   const msync=async()=>{const on=classroomMaterialOn(),mode=classroomMaterialMode(),ph=classroomIsPhoneDevice();mb.querySelector('[data-mm]').hidden=ph;mb.querySelectorAll('[data-mmo]').forEach(b2=>b2.classList.toggle('on',b2.dataset.mmo===mode));
    mb.querySelector('[data-mnow]').innerHTML=ph?'Am iPhone wird immer <b>ohne</b> Schulbuchmaterial gesichert.':mode==='auto'?'<b>Gerade: '+(VN[classroomCurrentView()]||'Sitzplan')+'</b> – das nächste Backup '+(on?'enthält das Schulbuchmaterial.':'enthält kein Schulbuchmaterial.'):'Das nächste Backup '+(on?'enthält das Schulbuchmaterial.':'enthält kein Schulbuchmaterial.');
    const st=mh.querySelector('.bk-status');st.textContent=(ph?'iPhone':MML[mode])+' · '+(on?'mit':'ohne');st.style.color='';st.style.fontWeight='';
    const {R,n}=await rinfo(),box=mb.querySelector('[data-rbox]'),mbs=Math.max(1,Math.round(n/1048576));R.sort((a,b)=>String(a.subject).localeCompare(String(b.subject))||(+b.jg||0)-(+a.jg||0)||(+a.n||0)-(+b.n||0));
    mb.querySelector('[data-mh]').textContent=(on?'Reihen, Lerneinheiten, Lernpakete, Lateinarbeiten, Texte und Inhaltsverzeichnis sind im Backup':'Mitgesichert würden Reihen, Lerneinheiten, Lernpakete, Lateinarbeiten, Texte und Inhaltsverzeichnis')+(n?' (zurzeit ca. '+mbs+' MB'+(on?' zusätzlich':'')+').':'.')+' Nur für den eigenen Unterricht – das Backup nicht weitergeben.';
    if(!R.length){box.hidden=true;return}const nm=r=>(SJ[r.subject]||r.subject)+(r.subject==='latein'?'':' '+r.jg)+' · '+(r.lab?r.lab+' ':'')+r.title;
    if(on){st.textContent=(ph?'iPhone':MML[mode])+' · mit '+R.length+' Reihe'+(R.length>1?'n':'');st.style.color='#1f6f43';st.style.fontWeight='650';box.className='bk-rbox ok';box.innerHTML='✓ '+(R.length>1?'Alle '+R.length+' Reihen werden':'Die Reihe wird')+' mitgesichert. Nach dem Wiederherstellen ist alles da, ohne neu zu laden.'}
    else{st.textContent=(ph?'iPhone':MML[mode])+' · ohne · '+R.length+' Reihe'+(R.length>1?'n fehlen':' fehlt');st.style.color='#b26a12';st.style.fontWeight='650';box.className='bk-rbox';
     box.innerHTML='<b>'+(R.length>1?'Diese Reihen sind':'Diese Reihe ist')+' nur auf diesem Gerät:</b><ul>'+R.slice(0,5).map(r=>'<li>'+esc2(nm(r))+'</li>').join('')+(R.length>5?'<li>… und '+(R.length-5)+' weitere</li>':'')+'</ul>Bewahre die .cmreihe-Dateien gut auf (z. B. iCloud Drive). Deine Änderungen an den Reihen und alle Noten sind im Backup – nach dem Wiederherstellen einfach die Dateien neu laden.'}
    box.hidden=false};msync();try{new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting))msync()}).observe(mh)}catch{}
   if(!document.getElementById('bk-rbox-css')){const c=document.createElement('style');c.id='bk-rbox-css';c.textContent='.bk-full{border:1px solid #d5deea;border-radius:12px;padding:10px 12px;margin:0 0 10px;background:#f6f9fd}.bk-what{margin:0 0 12px;font-size:13px}.bk-what summary{cursor:pointer;color:#2f5f9b;font-weight:650;padding:4px 0}.bk-wg{margin:6px 0 0}.bk-wg b{font-size:13px}.bk-wg ul{margin:3px 0 0;padding-left:18px;color:#4a5668;line-height:1.45}.bk-sub{font-weight:700;margin:4px 0 8px;font-size:14px}.bk-rbox{border:1px solid #f2c98a;background:#fff8ec;border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.45;color:#7a4b00;margin-top:8px}.bk-rbox ul{margin:6px 0 4px;padding-left:18px;color:#5b4a2c}.bk-rbox li{margin:2px 0}.bk-rbox.ok{border-color:#9fd3b4;background:#eef8f1;color:#1f6f43}.bk-mm{display:flex;flex-direction:column;gap:8px;margin:2px 0 10px}.bk-mmo{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:10px 12px;border:1.5px solid #d5deea;border-radius:12px;background:#fff;font:inherit;color:inherit;cursor:pointer}.bk-mmo i{flex:none;width:18px;height:18px;margin-top:2px;border-radius:50%;border:2px solid #9aa8bb;box-shadow:inset 0 0 0 3px #fff}.bk-mmo.on{border-color:#2f5f9b;background:#f2f6fc}.bk-mmo.on i{border-color:#2f5f9b;background:#2f5f9b}.bk-mmo small{display:block;font-size:.88rem;color:#5d6b80;margin-top:2px}';document.head.append(c)}
   mb.querySelectorAll('[data-mmo]').forEach(b2=>b2.onclick=()=>{try{localStorage.setItem(classroomMaterialModeKey,b2.dataset.mmo)}catch{}msync()});
   mh.onclick=()=>{const openNow=mb.hidden;if(openNow)msync();for(const s2 of acc.querySelectorAll('.bk-sec')){const b2=s2.querySelector('.bk-body'),h2=s2.querySelector('.bk-head');if(b2){b2.hidden=true;h2?.setAttribute('aria-expanded','false')}}mb.hidden=!openNow;mh.setAttribute('aria-expanded',String(openNow))};
   acc.addEventListener('click',e=>{const h2=e.target.closest('.bk-head');if(h2&&h2!==mh){mb.hidden=true;mh.setAttribute('aria-expanded','false')}},true)}
  /* 8.92: Reihenfolge: Speicherort · Automatische Sicherung · Verschlüsselung · Speicher · Daten prüfen */
  for(const id of ['loc','auto','crypt','mat','store','check']){const x=acc.querySelector(':scope>[data-section="'+id+'"]');if(x)acc.append(x)}
  for(const x of acc.querySelectorAll(':scope>.bk-sec:not([data-section])'))acc.append(x);box=body.querySelector('input');info=body.querySelector('.bc-info');
  head.onclick=()=>{const openNow=body.hidden;for(const s of acc.querySelectorAll('.bk-sec')){const b=s.querySelector('.bk-body'),h=s.querySelector('.bk-head');if(b){b.hidden=true;h?.setAttribute('aria-expanded','false')}}body.hidden=!openNow;head.setAttribute('aria-expanded',String(openNow))};
  acc.addEventListener('click',e=>{const h=e.target.closest('.bk-head');if(h&&h!==head){body.hidden=true;head.setAttribute('aria-expanded','false')}},true);
  box.onchange=async()=>{if(box.checked){box.disabled=true;try{if(!await setup())box.checked=false}catch(e){box.checked=false;await (window.classroomAlert||alert)('Verschlüsselung konnte nicht eingerichtet werden: '+e.message)}finally{box.disabled=false;sync()}}else{await save({...(cache||{}),on:false})}};
  info.addEventListener('click',async e=>{const b=e.target.closest('[data-bc]');if(!b)return;if(b.dataset.bc==='pw')await changePw();else await redoTouch()});
 }
 function sync(){
  const on=window.classroomBackupEncryptionOn();
  if(head){const st=head.querySelector('.bk-status');st.textContent=on?'🔒 An'+(cache?.prf?' · Touch ID':' · Passwort'):'Aus';st.classList.toggle('bc-on',on)}
  if(box)box.checked=on;
  if(info)info.innerHTML=on?`<div>${cache.prf?'✓ Touch ID eingerichtet <span class="bc-dim">(iCloud-Schlüsselbund)</span>':'– Touch ID nicht eingerichtet'+(canPasskey()?' <button type="button" class="bc-mini" data-bc="touch">Einrichten</button>':' <span class="bc-dim">(nur in der installierten App bzw. im Browser möglich)</span>')}</div><div>✓ Notfall-Passwort festgelegt <button type="button" class="bc-mini" data-bc="pw">Ändern</button></div>`:'';
  /* Excel sperren, solange verschlüsselt wird */
  const x=dlg?.querySelector('input[name=classroomBackupFormat][value=xlsx]');if(x){x.disabled=on;const lab=x.closest('label');lab?.classList.toggle('bc-xdis',on);if(on&&x.checked){const j=dlg.querySelector('input[name=classroomBackupFormat][value=json]');if(j)j.checked=true}}
 }
 const st=document.createElement('style');st.textContent='.bk-mat{margin-top:12px;padding:12px 14px;border:1px solid #dce3ef;border-radius:12px;background:#fff}.bk-matb{min-height:40px;padding:0 16px;border-radius:10px;border:1px solid var(--primary,#2f5f9b);background:var(--primary,#2f5f9b);color:#fff;font:inherit;font-weight:650;cursor:pointer}.bk-matb:disabled{opacity:.6}.bc-switch{display:flex;align-items:center;gap:10px;font-weight:600;cursor:pointer}.bc-switch input{width:20px;height:20px;margin:0}.bc-help{margin:6px 0 10px;font-size:.86rem;color:#5b6b82}.bc-info{display:flex;flex-direction:column;gap:6px;font-size:.9rem}.bc-info:empty{display:none}.bc-dim{color:#66758a}.bc-mini{margin-left:8px;padding:2px 12px!important;min-height:0!important;border:1px solid #dce3ef!important;border-radius:999px!important;background:#fff!important;color:#2f5f9b!important;font:inherit!important;font-size:.82rem!important;cursor:pointer}.bc-warn{margin:10px 0 0;padding:8px 12px;border-radius:10px;background:#fff7e8;color:#8a5a12;font-size:.82rem}.bk-status.bc-on{color:#2f7a3f}.bc-xdis{opacity:.45;pointer-events:none}.bc-dlg input[type=password]{display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:10px 12px;border:1px solid #cbd6e5;border-radius:10px;font:inherit}.bc-err{min-height:1.2em;margin:6px 0 0;color:#a33127;font-size:.85rem}.bc-center{text-align:center}.bc-lock{font-size:40px}.bc-title{font-weight:700;font-size:1.05rem;margin:6px 0}.bc-sub{color:#5b6b82;margin:0 0 16px;font-size:.92rem}.bc-wide{display:block;width:100%;height:44px;border-radius:12px;font:inherit;font-weight:600;cursor:pointer}.bc-wide.primary{border:0;background:#2f5f9b;color:#fff}.bc-alt{margin-top:10px;border:1px solid #dce3ef;background:#fff;color:#2f5f9b}.bc-link{margin-top:8px;border:0;background:none;color:#66758a;font:inherit;font-size:.88rem;cursor:pointer}';document.head.append(st);
 window.classroomBackupCryptoDebug={load,save,setup,unlock,pwKey,aes,open,seal,b64,unb64};
})();
;

/* ==== backup-html.js ==== */
/* 12.32: Backup als HTML-Datei.
   Die Datei trägt das vollständige Backup (bei eingeschalteter Verschlüsselung verschlüsselt) in <script id="cmbk" type="application/json">.
   - Finder-Vorschau (Leertaste, ohne Skripte): kurze Übersicht ohne Namen und Noten.
   - Browser (Doppelklick): Übersicht, Notentabellen je Klasse, Reihen und Lerneinheiten; einzelne Einheiten/Reihen lassen sich als Datei speichern.
     Verschlüsselte Backups fragen zuerst nach dem Notfall-Passwort.
   - Die App liest die Datei wie bisher (classroomBackupUnwrap); alte .json-Backups bleiben gültig. */
(()=>{
 const H=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const stamp=iso=>{const d=new Date(iso||'');return isNaN(d)?'':d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})};

 /* Aus einer Backup-Datei (HTML oder JSON) den JSON-Text holen */
 window.classroomBackupUnwrap=text=>{const t=String(text||'');if(!/^\s*</.test(t))return t;const m=t.match(/<script id="cmbk" type="application\/json">([\s\S]*?)<\/script>/);if(!m)throw new Error('Diese HTML-Datei enthält kein Classroom-Manager-Backup.');return m[1]};
 window.classroomBackupFileText=async file=>window.classroomBackupUnwrap(await file.text());

 /* Ansicht vorbereiten: Notentabellen kommen aus dem Notenrechner (wie beim Excel-Export) */
 async function view(){let sheets=[];try{const r=await classroomCall(classroomNotes,'classroom:sheets');sheets=r.sheets||[]}catch(e){window.classroomLogError?.('HTML-Backup: Notentabellen fehlen ('+e.message+')','backup-html.js')}return {v:1,sheets}}

 const CSS=`*{box-sizing:border-box}body{margin:0;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;color:#243247;background:#eef2f7}
#ql{max-width:760px;margin:0 auto;padding:30px 22px}.k{font-size:12.5px;color:#6b7a90}h1{font-size:23px;line-height:1.2;margin:8px 0 4px}h2{font-size:21px;margin:0 0 4px}.sub{color:#6b7a90;margin:0 0 16px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}.chips span{font-size:12.5px;font-weight:600;color:#2f5f9b;background:#e8eef7;border-radius:99px;padding:2px 10px}.chips .lk{color:#1d6b3a;background:#e6f6ec}
.nt{margin-top:14px;padding:12px 14px;border-radius:10px;background:#fff6ec;border:1px solid #f3c99b;font-size:13.5px;color:#7a3f00}
.top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fff;border-bottom:1px solid #dde3ec;padding:11px 18px;position:sticky;top:0;z-index:5}.top b{font-size:16px}.top .m{color:#6b7a90;font-size:13px}.sp{flex:1}
.btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #cfd8e5;background:#fff;border-radius:9px;padding:7px 12px;font:inherit;font-size:13px;color:#2f5f9b;cursor:pointer}.btn.o{background:#2f5f9b;border-color:#2f5f9b;color:#fff}
.w{display:flex;min-height:calc(100vh - 56px)}.side{width:280px;flex:none;background:#fff;border-right:1px solid #dde3ec;padding:14px 12px}.side input{width:100%;border:1px solid #cfd8e5;border-radius:9px;padding:8px 10px;font:inherit;margin-bottom:8px}
.h{font-size:11px;font-weight:700;letter-spacing:.06em;color:#7d8aa0;text-transform:uppercase;margin:14px 6px 4px}.r{display:flex;gap:8px;width:100%;text-align:left;border:0;background:none;font:inherit;color:inherit;padding:7px 9px;border-radius:9px;cursor:pointer}.r:hover{background:#f3f6fa}.r.on{background:#fff1e3;color:#b3560c;font-weight:600}.r .n{margin-left:auto;font-size:12px;color:#8a97ab}.r.in{padding-left:24px;font-size:13.5px}
.main{flex:1;min-width:0;padding:22px 26px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:16px}.c{background:#fff;border:1px solid #dde3ec;border-radius:12px;padding:14px}.c b{display:block;font-size:24px;color:#2f5f9b}.c span{font-size:12.5px;color:#6b7a90}
.box{background:#fff;border:1px solid #dde3ec;border-radius:12px;padding:14px 16px;margin-bottom:12px}.box h3{margin:0 0 8px;font-size:14px}.li{display:flex;gap:10px;padding:7px 0;border-top:1px solid #eef1f6;cursor:pointer}.li:first-of-type{border:0}.li .n{margin-left:auto;color:#8a97ab;font-size:12.5px}
.st{display:flex;gap:10px;padding:8px 0;border-top:1px solid #eef1f6}.st:first-child{border:0}.st i{flex:none;width:23px;height:23px;border-radius:50%;background:#e8eef7;color:#2f5f9b;font:700 11.5px/23px sans-serif;text-align:center;font-style:normal}.st small{display:block;color:#7d8aa0;font-size:12.5px}
.tw{overflow:auto;background:#fff;border:1px solid #dde3ec;border-radius:12px;margin-bottom:16px}table{border-collapse:collapse;font-size:13px;min-width:100%}th,td{border:1px solid #e1e6ee;padding:5px 8px;text-align:center;white-space:nowrap}th{background:#f4f6fa;font-weight:600;font-size:12px;color:#4a5870;cursor:pointer}td:first-child,th:first-child{text-align:left;position:sticky;left:0;background:#fff}th:first-child{background:#f4f6fa}td.s{font-weight:700}
.g1{background:#e3f6e8}.g2{background:#eef8e2}.g3{background:#fffbe0}.g4{background:#fff1dc}.g5{background:#fde4e1}.g6{background:#f9d3cf}
h3.t{font-size:14px;margin:18px 0 8px;color:#2f5f9b}.pw{max-width:380px;margin:12vh auto;background:#fff;border:1px solid #dde3ec;border-radius:16px;padding:26px;text-align:center}.pw input{width:100%;border:1px solid #cfd8e5;border-radius:9px;padding:10px;font:inherit;margin:14px 0 8px}.pw .e{color:#c0392b;min-height:18px;font-size:13px}
@media(max-width:760px){.w{display:block}.side{width:auto;border-right:0;border-bottom:1px solid #dde3ec}}
@media print{.top,.side{display:none}.main{padding:0}.tw{border:0;overflow:visible}}`;

 /* Läuft nur im Browser der geöffneten Backup-Datei (nicht in der App) */
 function viewer(){
  const H=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const stamp=iso=>{const d=new Date(iso||'');return isNaN(d)?'':d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})};
  const ql=document.getElementById('ql');if(ql)ql.remove();const app=document.getElementById('app');let raw;
  try{raw=JSON.parse(document.getElementById('cmbk').textContent)}catch{app.innerHTML='<div class="pw">Die Datei ist beschädigt.</div>';return}
  const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),te=new TextEncoder();
  async function decrypt(o,pw){const S=crypto.subtle,base=await S.importKey('raw',te.encode(pw),'PBKDF2',false,['deriveKey']),k=await S.deriveKey({name:'PBKDF2',salt:u8(o.wraps.pw.salt),iterations:250000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
   const master=await S.decrypt({name:'AES-GCM',iv:u8(o.wraps.pw.iv)},k,u8(o.wraps.pw.data)),mk=await S.importKey('raw',master,'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv:u8(o.iv)},mk,u8(o.data))))}
  const locked=raw&&raw.format==='classroom-manager-encrypted';
  if(locked){app.innerHTML='<form class="pw"><div style="font-size:34px">🔒</div><h2>Backup öffnen</h2><p class="sub" style="margin:0">Classroom-Manager · '+H(stamp(raw.createdAt))+'<br>Dieses Backup ist mit deinem Notfall-Passwort geschützt.</p><input type="password" autocomplete="current-password" placeholder="Notfall-Passwort" autofocus><div class="e"></div><button class="btn o" style="width:100%;justify-content:center;padding:10px">Öffnen</button></form>';
   const f=app.querySelector('form'),e=f.querySelector('.e');if(!window.crypto||!crypto.subtle){e.textContent='Dieser Browser kann das Backup hier nicht entschlüsseln. Bitte in Safari oder Chrome öffnen.';}
   f.onsubmit=async ev=>{ev.preventDefault();e.textContent='Wird geöffnet …';try{start(await decrypt(raw,f.querySelector('input').value))}catch{e.textContent='Das Passwort ist falsch.'}};return}
  start(raw);
  function start(d){
   const V=d.view||{},SH=V.sheets||[],B=d.books||{},classes=(d.model&&d.model.classes)||[];
   const units={},reihen=[];for(const [k,v] of Object.entries(B)){if(!v||typeof v!=='object')continue;if(v.type==='classroom-reihe-meta')reihen.push(v);else if(v.type==='classroom-lerneinheit')units[v.id||k]=v}
   const inR=new Set();reihen.forEach(r=>(r.entries||[]).forEach(e=>e.u&&inR.add(e.u)));const SUBJ={erdkunde:'Erdkunde',geschichte:'Geschichte',latein:'Latein'};
   reihen.sort((a,b)=>String(a.subject).localeCompare(String(b.subject))||(+a.jg||0)-(+b.jg||0)||String(a.title).localeCompare(String(b.title),'de'));
   const uTitle=(u,id)=>u?(u.def&&u.def.meta&&(u.def.meta.unitTitle||u.def.meta.title))||u.title||id:id;
   const free=Object.keys(units).filter(id=>!inR.has(id)&&units[id].def),books=Object.keys(units).filter(id=>!units[id].def);
   const nStud=new Set();classes.forEach(c=>(c.students||[]).forEach(s=>{if(!s.deleted)nStud.add(c.id+'|'+s.id)}));
   let cur='o',q='';const cv=c=>Array.isArray(c)?c[0]:c;
   app.innerHTML='<div class="top"><b>Classroom-Manager · Backup</b><span class="m">'+H(stamp(d.createdAt))+'</span>'+(locked?'<span class="chips" style="margin:0"><span class="lk">passwortgeschützt</span></span>':'')+'<span class="sp"></span><button class="btn" data-print>Drucken</button><button class="btn o" data-how>In die App laden …</button></div><div class="w"><nav class="side"><input type="search" placeholder="Suchen: Klasse, Einheit …"><div class="nv"></div></nav><main class="main"></main></div>';
   const nv=app.querySelector('.nv'),main=app.querySelector('.main');
   app.querySelector('[data-print]').onclick=()=>print();
   app.querySelector('[data-how]').onclick=()=>alert('So spielst du das Backup zurück:\n\nIm Classroom-Manager oben auf „Backup“ tippen → „Wiederherstellen“ → diese Datei wählen.\n\nEinzelne Lerneinheiten oder Reihen kannst du hier links auswählen und als Datei speichern – die lädst du in der App unter Unterricht → Bibliothek → Bearbeiten → „Datei laden …“.');
   app.querySelector('.side input').oninput=e=>{q=e.target.value.toLowerCase();nav()};
   const item=(id,lab,n,cls)=>(!q||lab.toLowerCase().includes(q))?'<button class="r'+(cls?' '+cls:'')+(cur===id?' on':'')+'" data-go="'+H(id)+'">'+H(lab)+(n!=null?'<span class="n">'+H(n)+'</span>':'')+'</button>':'';
   function nav(){let h='<div class="h">Übersicht</div>'+item('o','Inhalt dieses Backups');
    if(SH.length)h+='<div class="h">Noten</div>'+SH.map((s,i)=>item('s'+i,s.subject+' · '+s.label)).join('');
    if(reihen.length||free.length)h+='<div class="h">Lerneinheiten</div>'+reihen.map((r,i)=>item('r'+i,(r.lab?r.lab+' ':'')+r.title,(r.entries||[]).length)+(r.entries||[]).filter(e=>e.u&&units[e.u]).map(e=>item('u:'+e.u,e.t||uTitle(units[e.u],e.u),null,'in')).join('')).join('')+(free.length?'<div class="h">Weitere Einheiten</div>'+free.map(id=>item('u:'+id,uTitle(units[id],id))).join(''):'');
    if(books.length)h+='<div class="h">Schulbücher</div>'+books.map(id=>item('u:'+id,units[id].title||id)).join('');
    nv.innerHTML=h;nv.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go))}
   function go(id){cur=id;nav();window.scrollTo(0,0);
    if(id==='o')return over();if(id[0]==='s')return sheet(SH[+id.slice(1)]);if(id[0]==='r')return reihe(reihen[+id.slice(1)]);if(id.startsWith('u:'))return unit(id.slice(2))}
   const save=(name,obj)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([typeof obj==='string'?obj:JSON.stringify(obj)],{type:'application/octet-stream'}));a.download=name;document.body.append(a);a.click();a.remove()};
   const fn=s=>String(s).replace(/[?*"<>|]+/g,"").replace(/[\/\\:]+/g,"-").trim();
   function over(){main.innerHTML='<h2>Inhalt dieses Backups</h2><p class="sub">Gespeichert am '+H(stamp(d.createdAt))+'</p><div class="cards"><div class="c"><b>'+classes.filter(c=>!c.deleted).length+'</b><span>Klassen und Kurse</span></div><div class="c"><b>'+nStud.size+'</b><span>Schülerinnen und Schüler</span></div><div class="c"><b>'+Object.keys(units).filter(k=>units[k].def).length+'</b><span>Lerneinheiten in '+reihen.length+' Reihen</span></div><div class="c"><b>'+SH.length+'</b><span>Notentabellen</span></div></div>'
     +(SH.length?'<div class="box"><h3>Noten</h3>'+SH.map((s,i)=>'<div class="li" data-go="s'+i+'">'+H(s.subject+' · '+s.label)+'<span class="n">'+new Set(s.rows.filter(r=>r.k==='data').map(r=>cv(r.c[0]))).size+' Schüler</span></div>').join('')+'</div>':'')
     +(reihen.length?'<div class="box"><h3>Reihen</h3>'+reihen.map((r,i)=>'<div class="li" data-go="r'+i+'">'+H((r.lab?r.lab+' ':'')+r.title)+'<span class="n">'+H((SUBJ[r.subject]||r.subject)+(r.jg?' '+r.jg:''))+' · '+(r.entries||[]).length+' Einträge</span></div>').join('')+'</div>':'')
     +(!Object.keys(units).length?'<div class="nt">Lerneinheiten sind in diesem Backup nicht enthalten. Sie kommen mit, wenn du im Bereich „Unterricht“ sicherst (oder im Backup-Fenster unter „Schulbuchmaterial“ „Immer mitsichern“ wählst).</div>':'')
     +'<div class="nt">Nur für den eigenen Gebrauch – enthält personenbezogene Daten'+(Object.keys(units).length?' und Schulbuchinhalte':'')+'.</div>';
    main.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go))}
   const cg=c=>Array.isArray(c)?c[1]:null,cs=c=>Array.isArray(c)&&c[2];
   function sheet(s){if(!s)return over();let h='<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div><h2>'+H(s.subject+' · '+s.label)+'</h2><p class="sub">Nur Ansicht – ändern geht in der App. Klick auf eine Spalte sortiert.</p></div><span class="sp"></span><button class="btn" data-csv>Als Excel (CSV)</button><button class="btn" data-print2>Drucken</button></div>';
    let open=false;for(const r of s.rows){if(r.k==='title'){if(open)h+='</tbody></table></div>';open=false;h+='<h3 class="t">'+H(cv(r.c[0]))+'</h3>'}else if(r.k==='header'){if(open)h+='</tbody></table></div>';h+='<div class="tw"><table><thead><tr>'+r.c.map(c=>'<th>'+H(cv(c))+'</th>').join('')+'</tr></thead><tbody>';open=true}else if(r.k==='data'){h+='<tr>'+r.c.map(c=>{const g=cg(c),v=cv(c);return '<td class="'+(g?'g'+Math.max(1,Math.min(6,Math.round(+g))):'')+(cs(c)?' s':'')+'">'+H(typeof v==='number'?String(v).replace('.',','):v)+'</td>'}).join('')+'</tr>'}}
    if(open)h+='</tbody></table></div>';main.innerHTML=h;
    main.querySelector('[data-print2]').onclick=()=>print();
    main.querySelector('[data-csv]').onclick=()=>{const L=s.rows.filter(r=>r.k!=='blank').map(r=>r.c.map(c=>{const v=cv(c);const t=typeof v==='number'?String(v).replace('.',','):String(v??'');return /[;"\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t}).join(';'));save(fn(s.subject+' '+s.label)+'.csv','\ufeff'+L.join('\r\n'))};
    main.querySelectorAll('table').forEach(t=>t.querySelectorAll('th').forEach((th,i)=>th.onclick=()=>{const tb=t.tBodies[0],rows=[...tb.rows],dir=th.dataset.d==='1'?-1:1;th.dataset.d=dir===1?'1':'0';const val=r=>{const x=r.cells[i]?.textContent.replace(',','.')||'';const n=parseFloat(x);return isNaN(n)?x:n};rows.sort((a,b)=>{const x=val(a),y=val(b);return (typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'de'))*dir});rows.forEach(r=>tb.append(r))}))}
   function reihe(r){if(!r)return over();const E=r.entries||[];
    main.innerHTML='<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div><h2>'+H((r.lab?r.lab+' · ':'')+r.title)+'</h2><p class="sub">'+H([SUBJ[r.subject]||r.subject,r.jg?'Jahrgang '+r.jg:'',r.ch||''].filter(Boolean).join(' · '))+'</p></div><span class="sp"></span><button class="btn o" data-save>Reihe als Datei speichern</button></div><div class="box">'+E.map((e,i)=>'<div class="st"'+(e.u&&units[e.u]?' data-go="u:'+H(e.u)+'" style="cursor:pointer"':'')+'><i>'+(i+1)+'</i><div>'+H(e.t||uTitle(units[e.u],e.u||''))+'<small>'+(e.u?(units[e.u]?'Lerneinheit':'Lerneinheit (nicht im Backup)'):e.les!=null?'Lektion':'eigener Eintrag')+'</small></div></div>').join('')+'</div><p class="sub">Die Datei lädst du in der App unter Unterricht → Bibliothek → Bearbeiten → „Datei laden …“.</p>';
    main.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
    main.querySelector('[data-save]').onclick=()=>{const U={};for(const e of E)if(e.u&&units[e.u])U[e.u]=units[e.u];const o={...r,type:'classroom-reihe',created:new Date().toISOString().slice(0,10),units:U};delete o.docs;save(fn((r.lab?r.lab+' ':'')+r.title)+'.cmreihe',o)}}
   function unit(id){const u=units[id];if(!u)return over();const D=u.def||{},M=D.meta||{},st=(D.steps||[]).filter(s=>s&&s.type!=='pant'),min=Math.round(st.reduce((a,s)=>a+(+s.min||0),0)),vt=Array.isArray(D.vt)?D.vt.length:0;
    main.innerHTML='<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div><h2>'+H(uTitle(u,id))+'</h2><p class="sub">'+H([M.unitSub||M.sub||'',st.length?st.length+' Stationen':'',min?'ca. '+min+' Min.':'',vt?vt+' Aufgaben AFB II/III':''].filter(Boolean).join(' · '))+'</p></div><span class="sp"></span><button class="btn o" data-save>Als .cmeinheit speichern</button></div>'+(st.length?'<div class="box">'+st.map((s,i)=>'<div class="st"><i>'+(i+1)+'</i><div>'+H(s.t||s.k)+(s.min?'<small>ca. '+H(String(s.min).replace('.',','))+' Min.</small>':'')+'</div></div>').join('')+'</div>':'<div class="box">'+H(u.title||id)+(u.lps?' · '+Object.keys(u.lps).length+' Lernpakete':'')+'</div>')+'<p class="sub">Die Datei lädst du in der App unter Unterricht → Bibliothek → Bearbeiten → „Datei laden …“.</p>';
    main.querySelector('[data-save]').onclick=()=>save(fn(uTitle(u,id))+'.cmeinheit',u)}
   go('o')}
 }

 /* HTML-Datei bauen. text = Backup-Text (ggf. verschlüsselt) */
 function page(text,backup,locked){const cls=(backup.model?.classes||[]).filter(c=>!c.deleted),nU=Object.values(backup.books||{}).filter(v=>v&&v.type==='classroom-lerneinheit'&&v.def).length,nR=Object.values(backup.books||{}).filter(v=>v&&v.type==='classroom-reihe-meta').length;
  const ql='<div id="ql"><div class="k">▣ Classroom-Manager · Backup</div><h1>Backup vom '+H(stamp(backup.createdAt))+'</h1><p class="sub">Vollständige Sicherung: Klassen, Noten, Sitzpläne'+(nU?', Reihen und Lerneinheiten':'')+'.</p><div class="chips">'+(locked?'<span class="lk">🔒 passwortgeschützt</span>':'<span>'+cls.length+' Klassen und Kurse</span>'+(nU?'<span>'+nU+' Lerneinheiten in '+nR+' Reihen</span>':''))+'</div><div class="nt">Doppelklick öffnet das Backup im Browser: Notentabellen je Klasse, Reihen und Lerneinheiten'+(locked?' – nach Eingabe des Notfall-Passworts':'')+'. Wiederherstellen: im Classroom-Manager „Backup“ → „Wiederherstellen“ → diese Datei.</div></div>';
  return '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Classroom-Manager Backup '+H(stamp(backup.createdAt))+'</title><style>'+CSS+'</style></head><body>'+ql+'<div id="app"></div><script id="cmbk" type="application/json">'+text.replace(/</g,'\\u003c')+'</'+'script><script>('+viewer.toString()+')()</'+'script></body></html>'}

 /* Backup → HTML-Text (verschlüsselt, wenn im Backup-Fenster eingeschaltet) */
 window.classroomBackupHtml=async backup=>{const data={...backup,view:await view()};const text=window.classroomBackupText?await window.classroomBackupText(data,false):JSON.stringify(data);const locked=/^\s*\{\s*"format"\s*:\s*"classroom-manager-encrypted"/.test(text);
  return page(text,backup,locked)};
})();
;

/* ==== results-transfer.js ==== */
/* 14.70: Ergebnisse per AirDrop – am iPhone/iPad eingesammelte Abgaben (iPad-Tests, Lerneinheiten mit Übersetzungs-Trainer,
   Übersetzungsvergleich) als kleine Datei (.cmergebnisse) senden; am Mac über jeden Import-Weg (Wiederherstellen, Bibliothek, Datei ins
   Fenster ziehen) einlesen. Die Abgaben werden einsortiert, nichts am Mac wird überschrieben: Fehlendes kommt dazu, bei derselben Abgabe
   gilt die neuere – Korrekturen der Lehrkraft am Mac bleiben dabei erhalten. */
(()=>{
 const FMT='classroom-manager-results',VT='classroom-vocab-tests-v1',LE='classroom-lerneinheiten-v1',UV='classroom-uv-v1';
 const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}};
 const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const n=o=>Object.keys(o||{}).length;
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
 const alertX=m=>(window.classroomAlert||alert)(m);
 const stamp=d=>{const p=x=>String(x).padStart(2,'0');return p(d.getDate())+'.'+p(d.getMonth()+1)+'.'+d.getFullYear()+' '+p(d.getHours())+'-'+p(d.getMinutes())};

 /* ---------- Senden (iPhone/iPad) ---------- */
 function collect(f){const T={},L={},U={};let subs=0,tests=0,units=0,groups=0,title='';/* f: {vt:id} oder {le:id} – nur diese Abgaben; ohne f alles */
  for(const [id,t] of Object.entries(rd(VT)))if(isObj(t)&&n(t.subs)&&(!f||f.vt===id)){T[id]=t;tests++;subs+=n(t.subs);if(f)title=t.title||''}
  for(const [id,e] of Object.entries(rd(LE)))if(isObj(e)&&n(e.subs)&&(!f||f.le===id)){L[id]=e;units++;subs+=n(e.subs);if(f)title=String(e.unit?.title||e.title||'')}
  for(const [id,e] of Object.entries(rd(UV)))if(isObj(e)&&n(e.res)&&(!f||f.le===id)){U[id]=e;groups+=n(e.res)}
  return {data:{[VT]:T,[LE]:L,[UV]:U},subs,tests,units,groups,title}}
 window.classroomResultsExport=async f=>{const c=collect(f);
  if(!c.subs&&!c.groups){await alertX(f?'Hier ist noch keine Abgabe eingesammelt.':'Auf diesem Gerät sind noch keine eingesammelten Ergebnisse.');return false}
  const body=JSON.stringify({format:FMT,version:1,createdAt:new Date().toISOString(),extras:c.data});
  const file=new File([body],'Ergebnisse '+(c.title?c.title.replace(/[\\/:*?"<>|]+/g,' ').slice(0,60).trim()+' ':'')+stamp(new Date())+'.cmergebnisse',{type:'application/octet-stream'});
  try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'Ergebnisse'});return true}}catch(e){if(e?.name==='AbortError')return false;console.warn(e)}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);return true};

 /* ---------- Einlesen (Mac) ---------- */
 const head=async f=>{try{return await f.slice(0,300).text()}catch{return ''}};
 window.classroomIsResultsFile=async f=>!!f&&(/\.cmergebnisse$/i.test(f.name||'')||(f.size<50e6&&/"format"\s*:\s*"classroom-manager-results"/.test(await head(f))));
 const tsv=x=>{const v=Number(x);if(Number.isFinite(v))return v;const d=Date.parse(x);return isNaN(d)?0:d};
 function mergeSubs(a,b,keep,st,tag){/* a: hier, b: aus der Datei – liefert die zusammengeführten Abgaben */const o={...(a||{})};
  for(const [k,s] of Object.entries(b||{})){const l=o[k];if(!l){o[k]=s;st.neu++;st.by[tag]=(st.by[tag]||0)+1;continue}
   if(tsv(s?.ts)>tsv(l?.ts)){const x={...s};for(const f of keep)if(l[f]!==undefined)x[f]=l[f];o[k]=x;st.akt++}else st.da++}
  return o}
 function mergeResults(inc){const st={neu:0,akt:0,da:0,by:{},tests:new Set()};const X=inc?.extras||{},out={};
  {const A=rd(VT),B=X[VT]||{};for(const [id,t] of Object.entries(B)){if(!isObj(t))continue;const l=A[id];
    if(!l){A[id]=t;const k=n(t.subs);st.neu+=k;st.by.vt=(st.by.vt||0)+k;if(k)st.tests.add(t.title||'iPad-Test');continue}
    const before=st.neu;l.subs=mergeSubs(l.subs,t.subs,['over'],st,'vt');if(st.neu>before)st.tests.add(l.title||'iPad-Test')}out[VT]=A}
  {const A=rd(LE),B=X[LE]||{};for(const [id,e] of Object.entries(B)){if(!isObj(e))continue;const l=A[id];
    if(!l){A[id]=e;const k=n(e.subs);st.neu+=k;st.by.le=(st.by.le||0)+k;continue}
    l.subs=mergeSubs(l.subs,e.subs,['tr','ov','wr'],st,'le');if(l.unit==null&&e.unit!=null)l.unit=e.unit}out[LE]=A}
  {const A=rd(UV),B=X[UV]||{};for(const [id,e] of Object.entries(B)){if(!isObj(e))continue;const l=A[id];
    if(!l){A[id]=e;const k=n(e.res);st.neu+=k;st.by.uv=(st.by.uv||0)+k;continue}
    l.res=mergeSubs(l.res,e.res,[],st,'uv')}out[UV]=A}
  return {out,st}}
 function summary(st,when){return new Promise(res=>{const d=document.createElement('dialog');d.className='classroom-dialog rt-dialog';
  const pl=(k,a,b)=>k+' '+(k===1?a:b),row=(l,k)=>k?'<li><span>'+l+'</span><b data-no-decimal>'+k+'</b></li>':'';
  const tests=[...st.tests];
  d.innerHTML='<h2>Ergebnisse übernommen</h2><p class="rt-sub">Datei'+(when?' vom '+esc(when):'')+'</p>'
   +(st.neu||st.akt?'<ul class="rt-list">'+row('iPad-Tests – neue Abgaben',st.by.vt)+row('Lerneinheiten – neue Abgaben',st.by.le)+row('Übersetzungsvergleich – neue Gruppenergebnisse',st.by.uv)+row('Aktualisiert (neuer als hier)',st.akt)+row('Schon vorhanden',st.da)+'</ul>'
    +(tests.length?'<p class="rt-sub">'+esc(tests.slice(0,4).join(' · '))+(tests.length>4?' …':'')+'</p>':'')
    :'<p>Alle '+pl(st.da,'Abgabe war','Abgaben waren')+' schon vorhanden – es gab nichts Neues.</p>')
   +'<p class="rt-note">Die Datei enthält Namen und Ergebnisse. Lösche sie jetzt aus „Downloads“ – die App selbst kann das nicht.</p>'
   +'<div class="classroom-dialog-actions"><button type="button" class="primary" data-ok>OK</button></div>';
  document.body.append(d);d.querySelector('[data-ok]').onclick=()=>d.close();d.addEventListener('close',()=>{d.remove();res()});d.showModal()})}
 window.classroomResultsImport=async f=>{let inc;try{inc=JSON.parse(await f.text())}catch{await alertX('Die Datei „'+f.name+'“ ist keine gültige Ergebnis-Datei.');return false}
  if(inc?.format!==FMT||!isObj(inc.extras)){await alertX('Die Datei „'+f.name+'“ ist keine gültige Ergebnis-Datei.');return false}
  const {out,st}=mergeResults(inc);
  if(st.neu||st.akt){try{for(const [k,v] of Object.entries(out))localStorage.setItem(k,JSON.stringify(v))}catch(e){await alertX('Speichern nicht möglich: '+e.message);return false}}
  const t=new Date(inc.createdAt);await summary(st,isNaN(t)?'':t.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}));
  if(st.neu||st.akt)for(const fr of document.querySelectorAll('iframe')){try{fr.contentWindow.location.reload()}catch{}}
  return true};

 /* 14.70: Lerneinheiten/Reihen (.cmeinheit, .cmreihe, ZIP, HTML einer Lerneinheit) gehen in die Bibliothek */
 const unitWin=()=>[...document.querySelectorAll('iframe')].map(fr=>{try{return fr.contentWindow}catch{return null}}).find(w=>w?.classroomLoadUnitFiles);
 const isUnitFile=async f=>{if(/\.(cmeinheit|cmreihe|cmtext|cmueben|zip)$/i.test(f.name||''))return true;/* 15.41: auch Übersetzungstexte (.cmtext) */if(!/\.html?$/i.test(f.name||''))return false;try{return !(await f.text()).includes('<script id="cmbk"')/* Backup-HTML trägt das Backup in #cmbk */}catch{return false}};
 const loadUnits=async fs=>{const w=unitWin();if(!w){await alertX('Lerneinheiten lassen sich nur laden, wenn der Bereich „Unterricht“ eingeschaltet ist.');return false}return w.classroomLoadUnitFiles(fs)};
 window.classroomImportAny=async f=>{if(await classroomIsResultsFile(f))return classroomResultsImport(f);if(await isUnitFile(f))return loadUnits([f]);return null};
 /* Jeder Import-Weg erkennt die Datei: „Wiederherstellen“ (auch der Pfeil oben) … */
 if(typeof window.classroomRestoreFile==='function'){const orig=window.classroomRestoreFile;window.classroomRestoreFile=async f=>{const r=await classroomImportAny(f);return r===null?orig(f):r}}
 {const i=document.getElementById('classroomBackupFile');if(i){/* iPhone/iPad kennen die eigenen Endungen nicht und grauen sie sonst aus – dort jede Datei zulassen */if(matchMedia('(pointer:coarse)').matches)i.removeAttribute('accept');else if(!/cmergebnisse/.test(i.accept))i.accept+=',.cmergebnisse,.cmeinheit,.cmreihe,.cmtext,.cmueben,.zip,application/zip'}}
 /* … und Ziehen ins Fenster (auch über Sitzplan/Noten) */
 const isFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files');
 const onDrop=async e=>{if(!isFiles(e))return;e.preventDefault();const fs=[...e.dataTransfer.files];for(const f of fs){
   if(/\.(json|html?|xlsx|cmergebnisse|cmeinheit|cmreihe|cmtext|zip)$/i.test(f.name)){try{await window.classroomRestoreFile(f)}catch(er){await alertX('„'+f.name+'“ konnte nicht geladen werden: '+er.message)}continue}
   await alertX('„'+f.name+'“ ist kein Backup, keine Ergebnis-Datei und keine Lerneinheit.')}};
 const hook=doc=>{if(!doc||doc.__cmRt)return;doc.__cmRt=1;doc.addEventListener('dragover',e=>{if(isFiles(e)){e.preventDefault();e.dataTransfer.dropEffect='copy'}});doc.addEventListener('drop',onDrop)};
 hook(document);const hookFrames=()=>{for(const fr of document.querySelectorAll('iframe')){try{hook(fr.contentDocument)}catch{}fr.addEventListener('load',()=>{try{hook(fr.contentDocument)}catch{}})}};
 hookFrames();new MutationObserver(hookFrames).observe(document.body,{childList:true});setTimeout(hookFrames,1500);

 const css=document.createElement('style');css.textContent='.rt-dialog{max-width:480px;width:min(480px,calc(100vw - 24px));box-sizing:border-box}.rt-dialog h2{margin:0 0 4px}.rt-sub{color:#66758a;font-size:.88rem;margin:0 0 8px}.rt-list{list-style:none;margin:10px 0;padding:0;border:1px solid #dbe3ee;border-radius:12px}.rt-list li{display:flex;justify-content:space-between;gap:12px;padding:9px 12px;border-top:1px solid #eef2f7}.rt-list li:first-child{border-top:0}.rt-list b{color:#2f5f9b;font-variant-numeric:tabular-nums}.rt-note{font-size:.85rem;color:#8a5a00;background:#fff4e0;border:1px solid #f3d29a;border-radius:10px;padding:8px 10px}'
  ;
 document.head.append(css);
})();
;

/* ==== ferien.js ==== */
/* 1.639: Ferien und freie Tage – im Stundenplan-Fenster eintragen (von, bis, Name). An diesen Tagen gibt es laut Stundenplan
   keinen Unterricht: „Heute“, die automatische Klassenwahl und die Hausaufgaben („Stunde davor“) überspringen sie.
   Gespeichert in notenrechner-ferien-v1 (reist im Backup mit). */
(()=>{
 const K='notenrechner-ferien-v1';
 const get=()=>{try{const v=JSON.parse(localStorage.getItem(K)||'[]');return Array.isArray(v)?v:[]}catch{return []}};
 const put=v=>{try{localStorage.setItem(K,JSON.stringify(v))}catch{}};
 const iso=d=>{const x=d instanceof Date?d:new Date(d);return new Date(x.getTime()-x.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
 window.classroomHoliday=d=>{try{const t=iso(d||new Date());const h=get().find(x=>x&&x.from&&t>=x.from&&t<=(x.to||x.from));return h?(h.name||'Ferien'):null}catch{return null}};
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const st=document.createElement('style');st.textContent='.tt-fer{margin:14px 0 4px;padding:12px 14px;border:1px solid #dce3ef;border-radius:14px;background:#fbfcfe}.tt-fer h3{margin:0 0 4px;font-size:15px;color:#1d2b40}.tt-fer p{margin:0 0 8px;font-size:13px;color:#66758a}.tt-fer .r{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 6px}.tt-fer input{font:inherit;font-size:14px;padding:5px 8px;border:1px solid #cfd8e6;border-radius:9px;background:#fff}.tt-fer input[type=text]{flex:1;min-width:120px}.tt-fer .x{width:30px;height:30px;border:1px solid #f0c9c4;border-radius:9px;background:#fff;color:#c0392b;cursor:pointer;display:grid;place-items:center;padding:0}.tt-fer .x svg{width:15px;height:15px}.tt-fer .nds-y{margin:10px 0 4px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#66758a}.tt-fer .nds-r{display:grid;grid-template-columns:22px 170px 1fr;align-items:center;gap:8px;padding:4px 0;border-top:1px solid #eef2f7;font-size:14px;cursor:pointer}.tt-fer .nds-r input{width:17px;height:17px;accent-color:#2f5f9b}.tt-fer .nds-r small{color:#66758a;font-size:13px}.tt-fer .nds-r.off{opacity:.55;cursor:default}.tt-fer .nds-a{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:10px}.tt-fer .nds-go{border:1px solid #2f5f9b;background:#2f5f9b;color:#fff;border-radius:10px;font:inherit;font-size:14px;font-weight:600;padding:6px 14px;cursor:pointer}.tt-fer .add{border:1px dashed #a8bdd8;border-radius:10px;background:#fff;color:#2f5f9b;font:inherit;font-size:14px;font-weight:600;padding:6px 12px;cursor:pointer}';document.head.append(st);
 const X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';

 /* 1.641: Ferien Niedersachsen – fest eingebaut, ohne Internet. Quelle: Ferienordnung RdErl. d. MK v. 18.11.2022 und Ferienübersicht des Niedersächsischen Kultusministeriums.
    Übernommen wird nur nach Vorschau und Bestätigung; eigene Einträge bleiben unberührt. */
 const NDS=[['2026-10-12','2026-10-24','Herbstferien'],['2026-12-23','2027-01-09','Weihnachtsferien'],['2027-02-01','2027-02-02','Halbjahresferien'],['2027-03-22','2027-04-03','Osterferien'],['2027-05-07','2027-05-07','Tag nach Himmelfahrt'],['2027-05-18','2027-05-18','Pfingstdienstag'],['2027-07-08','2027-08-18','Sommerferien'],
  ['2027-10-16','2027-10-30','Herbstferien'],['2027-12-23','2028-01-08','Weihnachtsferien'],['2028-01-31','2028-02-01','Halbjahresferien'],['2028-04-10','2028-04-22','Osterferien'],['2028-05-26','2028-05-26','Tag nach Himmelfahrt'],['2028-06-06','2028-06-06','Pfingstdienstag'],['2028-07-20','2028-08-30','Sommerferien'],
  ['2028-10-02','2028-10-02','Tag vor dem 3. Oktober'],['2028-10-23','2028-11-04','Herbstferien'],['2028-12-27','2029-01-06','Weihnachtsferien'],['2029-02-01','2029-02-02','Halbjahresferien'],['2029-03-19','2029-04-03','Osterferien'],['2029-04-30','2029-04-30','Tag vor dem 1. Mai'],['2029-05-11','2029-05-11','Tag nach Himmelfahrt'],['2029-05-22','2029-05-22','Pfingstdienstag'],['2029-07-19','2029-08-29','Sommerferien'],
  ['2029-10-04','2029-10-05','Tage nach dem 3. Oktober'],['2029-10-22','2029-11-02','Herbstferien'],['2029-12-21','2030-01-05','Weihnachtsferien'],['2030-01-31','2030-02-01','Halbjahresferien'],['2030-04-08','2030-04-23','Osterferien'],['2030-05-31','2030-05-31','Tag nach Himmelfahrt'],['2030-06-11','2030-06-11','Pfingstdienstag']];
 const de=d=>d.slice(8,10)+'.'+d.slice(5,7)+'.'+d.slice(0,4);
 function ndsRows(){const t=iso(new Date()),L=get();return NDS.filter(([,to])=>to>=t).map(([from,to,name])=>{const o=L.find(h=>h&&h.from&&from<=(h.to||h.from)&&to>=h.from);return {from,to,name,dup:o?(o.name||'Eintrag')+' '+de(o.from):''}})}
 function ndsPreview(box){const R=ndsRows();const sy=x=>{const y=+x.from.slice(0,4),m=+x.from.slice(5,7);const a=m>=8?y:y-1;return a+'/'+String(a+1).slice(2)};let last='';
  box.innerHTML='<h3>Ferien Niedersachsen übernehmen</h3><p>Fest in der App hinterlegt – es wird nichts aus dem Internet geladen. Quelle: Ferienordnung des Niedersächsischen Kultusministeriums. Angehakte Einträge werden übernommen; schulinterne freie Tage trägst du selbst ein.</p>'
   +R.map((x,i)=>{const h=sy(x)!==last?'<div class="nds-y">Schuljahr '+(last=sy(x))+'</div>':'';return h+'<label class="nds-r'+(x.dup?' off':'')+'"><input type="checkbox" data-n="'+i+'"'+(x.dup?' disabled':' checked')+'><span>'+esc(x.name)+'</span><small>'+de(x.from)+(x.to!==x.from?' – '+de(x.to):'')+(x.dup?' · schon eingetragen ('+esc(x.dup)+')':'')+'</small></label>'}).join('')
   +'<div class="nds-a"><button type="button" class="add" data-nds-cancel>Abbrechen</button><button type="button" class="nds-go" data-nds-go>Übernehmen</button></div>';
  box.onclick=e=>{if(e.target.closest('[data-nds-cancel]'))return render(box);if(e.target.closest('[data-nds-go]')){const sel=[...box.querySelectorAll('[data-n]:checked')].map(c=>R[+c.dataset.n]);const L=get();for(const x of sel)L.push({from:x.from,to:x.to,name:x.name,src:'nds'});put(L.sort((a,b)=>String(a.from).localeCompare(String(b.from))));render(box);const n=sel.length;try{window.classroomToast?.(n+(n===1?' Eintrag':' Einträge')+' übernommen.')}catch{}}};box.oninput=box.onchange=null}
 function render(box){const L=get();box.innerHTML='<h3>Ferien und freie Tage</h3><p>An diesen Tagen ist kein Unterricht: „Heute“ und die Hausaufgaben springen darüber.</p>'
   +L.map((h,i)=>'<div class="r"><input type="date" data-f="from" data-i="'+i+'" value="'+esc(h.from)+'" aria-label="von"> – <input type="date" data-f="to" data-i="'+i+'" value="'+esc(h.to||h.from)+'" aria-label="bis"><input type="text" data-f="name" data-i="'+i+'" value="'+esc(h.name)+'" placeholder="z. B. Weihnachtsferien" aria-label="Name"><button type="button" class="x" data-del="'+i+'" title="Löschen" aria-label="Löschen">'+X+'</button></div>').join('')
   +'<div class="nds-a" style="justify-content:flex-start"><button type="button" class="add" data-add>＋ Ferien oder freien Tag</button><button type="button" class="add" data-nds>Ferien Niedersachsen übernehmen …</button></div>';
  box.oninput=box.onchange=e=>{const t=e.target;if(!t.dataset.f)return;const L2=get(),h=L2[+t.dataset.i];if(!h)return;h[t.dataset.f]=t.value;if(t.dataset.f==='from'&&(!h.to||h.to<h.from)){h.to=h.from;const o=box.querySelector('[data-f="to"][data-i="'+t.dataset.i+'"]');if(o)o.value=h.to}put(L2.sort((a,b)=>String(a.from).localeCompare(String(b.from))))};
  box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.nds!==undefined)return ndsPreview(box);const L2=get();if(b.dataset.add!==undefined){const t=iso(new Date());L2.push({from:t,to:t,name:''});put(L2);render(box);box.querySelector('[data-f="name"]:last-of-type')?.focus()}else if(b.dataset.del!==undefined){L2.splice(+b.dataset.del,1);put(L2);render(box)}}}
 function place(){const d=document.querySelector('dialog.tt-dialog[open]');if(!d||d.querySelector('.tt-fer'))return;const host=d.querySelector('.tt-ab')?.parentElement||d.querySelector('.tt-body')||d.querySelector('.tt-panel');if(!host)return;const box=document.createElement('div');box.className='tt-fer';render(box);const ab=d.querySelector('.tt-ab');if(ab)ab.after(box);else host.append(box)}
 new MutationObserver(place).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
})();
;

/* ==== timetable.js ==== */
/* Stundenplan: Zeiten einmal eintragen – die Klassen erkennt die App selbst aus den Eingaben (Bewertungen, Hausaufgaben,
   Abwesenheiten zum heutigen Datum, auch in der Pause direkt nach der Stunde). Ab zwei Wochen mit derselben Klasse in derselben
   Stunde gilt sie als erkannt. Eigene Einträge im Stundenplan haben immer Vorrang.
   Früher: einmal eintragen, wann welche Klasse in welchem Raum ist. Beim Öffnen der App (und nach längerer Pause)
   wählt die App während einer Stunde (ab 10 Minuten vorher) automatisch Fach, Klasse und Raum und zeigt den Unterrichts-Manager.
   Jede Stunde wird nur einmal automatisch gewählt – danach gilt die eigene Auswahl. Ein Hinweis bietet „Rückgängig“.
   Gespeichert unter notenrechner-stundenplan-v1 (damit in Backup und Geräte-Abgleich enthalten). Geöffnet über das Schuljahr-Menü. */
(()=>{
 const KEY='notenrechner-stundenplan-v1',APPLIED='classroom-timetable-applied-v1',DAYS=['Mo','Di','Mi','Do','Fr'];
 const defaults=[['08:00','08:45'],['08:50','09:35'],['09:55','10:40'],['10:45','11:30'],['11:45','12:30'],['12:35','13:20'],['13:30','14:15'],['14:20','15:05']];
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function load(){let t=null;try{t=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}if(!t||!Array.isArray(t.slots))t={slots:defaults.map(([start,end])=>({start,end})),days:{}};t.days=t.days||{};return t}
 const store=t=>{try{localStorage.setItem(KEY,JSON.stringify(t))}catch{}};
 /* 1.642: Fassungen – ein geänderter Stundenplan gilt erst ab einem Stichtag. Die aktuelle (neueste) Fassung liegt wie bisher unter KEY
    (mit t.from = gültig ab), ältere Fassungen unter VKEY [{from,slots,days}] – beides reist im Backup mit. Für ein Datum gilt die Fassung
    mit dem spätesten „ab“ bis zu diesem Tag; vor der ersten Fassung gilt die älteste. */
 const VKEY='notenrechner-stundenplan-fassungen-v1';
 const vGet=()=>{try{const v=JSON.parse(localStorage.getItem(VKEY)||'[]');return Array.isArray(v)?v:[]}catch{return []}},vPut=v=>{try{if(v.length)localStorage.setItem(VKEY,JSON.stringify(v));else localStorage.removeItem(VKEY)}catch{}};
 const dStr=d=>typeof d==='string'?d:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 function versionAt(date){const t=load(),ds=dStr(date);if(!t.from||ds>=t.from)return t;const V=vGet().sort((a,b)=>String(a.from||'').localeCompare(String(b.from||'')));let v=null;for(const x of V)if(!x.from||x.from<=ds)v=x;v=v||V[0];return v?{...t,slots:v.slots||t.slots,days:v.days||{},from:v.from}:t}
 /* neuen Stand speichern; from = 'now' (ab sofort, ersetzt die aktuelle Fassung) oder JJJJ-MM-TT (alte Fassung bleibt bis zum Vortag) */
 function commitVersion(prev,next,from){if(!from||from==='now'||from<=(prev.from||'')){next.from=prev.from;if(!next.from)delete next.from;store(next);return}
  const V=vGet().filter(x=>!x.from||x.from<from);V.push({from:prev.from||'',slots:prev.slots,days:prev.days});vPut(V);next.from=from;store(next)}
 function versions(){const t=load();return [...vGet().map(v=>({from:v.from||'',current:false})),{from:t.from||'',current:true}].sort((a,b)=>a.from.localeCompare(b.from))}
 function dropVersion(from){const t=load();if((t.from||'')===from){const V=vGet().sort((a,b)=>String(a.from||'').localeCompare(String(b.from||'')));const last=V.pop();if(!last)return false;vPut(V);store({...t,slots:last.slots,days:last.days,from:last.from||undefined});return true}
  vPut(vGet().filter(v=>(v.from||'')!==from));return true}

 /* 1.651: eine Stunde gibt es erst ab einem Datum – in allen Wochen davor wird sie aus den Fassungen entfernt.
    Liegt an diesem Datum noch keine Fassungsgrenze, wird die dort gültige Fassung geteilt (Inhalt bleibt gleich). */
 function startLessonAt(day,from,to,ref,date){if(!/^\d{4}-\d\d-\d\d$/.test(date||'')||!ref)return 0;let t=load();const V=vGet();const all=[...V.map(v=>v.from||''),t.from||''];
  if(!all.includes(date)){const cur=versionAt(date);if((cur.from||'')===(t.from||'')){V.push({from:t.from||'',slots:t.slots,days:JSON.parse(JSON.stringify(t.days||{}))});t.from=date}else V.push({from:date,slots:cur.slots,days:JSON.parse(JSON.stringify(cur.days||{}))})}
  let n=0;const strip=days=>{const D=days?.[String(day+1)];if(!D)return;for(let i=from;i<=to;i++){const e=D[i];if(!e)continue;if(e.ab){for(const w of ['A','B'])if(e[w]?.ref===ref){e[w]=null;n++}if(!e.A?.ref&&!e.B?.ref)delete D[i]}else if(e.ref===ref){delete D[i];n++}}};
  for(const v of V)if((v.from||'')<date)strip(v.days);if((t.from||'')<date)strip(t.days);vPut(V);store(t);return n}
 window.classroomTimetableStartLesson=startLessonAt;
 /* ---------- A-/B-Wochen (9.00) ----------
    t.ab={on:true,anchors:[{start:'2026-08-31',week:'A'},…]}: ab dem Montag von start gilt week, danach abwechselnd.
    Eine Zelle im Wechsel: {ab:true,A:{ref,room}|null,B:{ref,room}|null}; jede Woche gleich: {ref,room} wie bisher. */
 const isoDay=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const monday=x=>{const d=typeof x==='string'?new Date(x+'T12:00:00'):new Date(x.getFullYear(),x.getMonth(),x.getDate(),12);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
 function weekOf(t,date){
  if(!t?.ab?.on)return '';const list=(t.ab.anchors||[]).filter(a=>/^\d{4}-\d{2}-\d{2}$/.test(a?.start||'')).sort((a,b)=>a.start<b.start?-1:1);if(!list.length)return '';
  const m=monday(date),a=[...list].reverse().find(x=>monday(x.start)<=m)||list[0],n=Math.round((m-monday(a.start))/6048e5);
  return (Math.abs(n)%2===0)===(a.week!=='B')?'A':'B';
 }
 const resolveCell=(e,week)=>e?.ab?(e[week||'A']?.ref?{...e[week||'A'],week:week||''}:{ref:'',off:true}):e;
 /* ---------- Lernen aus den Eingaben ---------- */
 const LEARN='notenrechner-stundenplan-lernen-v1';
 // Gespeichert als Objekt (Schlüssel Datum|Stunde|Klasse), damit der Geräte-Abgleich Beobachtungen beider Geräte zusammenführt.
 const loadObs=()=>{try{const o=JSON.parse(localStorage.getItem(LEARN)||'{}');return Array.isArray(o)?o:Object.values(o||{})}catch{return []}};
 const dateStr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 // Stunde zu einer Uhrzeit: während der Stunde oder in der Pause danach (bis zum Beginn der nächsten, nach der letzten 20 Minuten).
 function slotAt(t,minutes){for(let i=0;i<t.slots.length;i++){const a=mm(t.slots[i].start),b=mm(t.slots[i].end),n=i+1<t.slots.length?mm(t.slots[i+1].start):(b??0)+20;if(a===null||b===null)continue;if(minutes>=a-5&&minutes<(n??b+20))return i}return -1}
 function mm(s){const [h,m]=String(s||'').split(':').map(Number);return Number.isFinite(h)&&Number.isFinite(m)?h*60+m:null}
 function currentRoom(ref){try{const doc=classroomSeats.contentWindow.document,sel=doc.getElementById('classroomRoomSelect');const model=classroomModel?.sourceClasses?.[ref];const g=classroomSeats.contentWindow.classroomCurrentGroup?.();if(sel&&g&&g.id===model)return sel.selectedOptions[0]?.textContent.trim()||''}catch{}return ''}
 function observe(refs,time){
  const d=new Date(time),w=d.getDay();if(w<1||w>5)return;const t=load(),slot=slotAt(t,d.getHours()*60+d.getMinutes());if(slot<0)return;
  const date=dateStr(d),obs=loadObs();let changed=false;
  for(const ref of refs){if(obs.some(o=>o.d===date&&o.s===slot&&o.ref===ref))continue;obs.push({d:date,w,s:slot,ref,room:currentRoom(ref)});changed=true}
  if(!changed)return;const cutoff=dateStr(new Date(Date.now()-84*864e5)),map={};for(const o of obs)if(o.d>=cutoff)map[o.d+'|'+o.s+'|'+o.ref]=o;try{localStorage.setItem(LEARN,JSON.stringify(map))}catch{}
 }
 // Erkannter Stundenplan: je Wochentag und Stunde die Klasse, die an mindestens zwei verschiedenen Tagen und mehrheitlich (≥ 60 %) vorkam.
 function learned(){
  const out={},groups={};for(const o of loadObs()){const k=o.w+':'+o.s;(groups[k]||=[]).push(o)}
  for(const [k,list] of Object.entries(groups)){const days=new Set(list.map(o=>o.d)),by={};for(const o of list){(by[o.ref]||=new Set()).add(o.d)}const [ref,set]=Object.entries(by).sort((a,b)=>b[1].size-a[1].size)[0]||[];if(!ref||set.size<2||set.size/days.size<.6)continue;const rooms={};for(const o of list)if(o.ref===ref&&o.room)rooms[o.room]=(rooms[o.room]||0)+1;const room=Object.entries(rooms).sort((a,b)=>b[1]-a[1])[0]?.[0]||'';const [w,s]=k.split(':');(out[w]||={})[s]={ref,room,learned:true}}
  return out;
 }
 function plan(date=new Date(),opt){const t=versionAt(date),l=learned(),week=weekOf(load(),date),days={};for(const w of ['1','2','3','4','5']){days[w]={};const L=l[w]||{},M=t.days[w]||{};for(const i of t.slots.keys()){const m=resolveCell(M[i],week);if(m)days[w][i]=m.ref?m:null;else if(L[i])days[w][i]=L[i]}}/* 1.639: Ferien und freie Tage – an diesem Tag kein Unterricht */const H=opt?.noHoliday?null:window.classroomHoliday?.(date);if(H)days[String(date.getDay())]={};/* 1.642: Entfall und Verlegungen an diesem Tag (aus dem Plus-/Minus-Konto) – „Heute“ und die Klassenwahl folgen ihnen; die Wochenansicht holt den Plan ohne (raw) und zeichnet sie selbst */if(!opt?.raw&&!H){try{const ds=dStr(date),w=String(date.getDay()),V=JSON.parse(localStorage.getItem('notenrechner-vertretung-v1')||'[]');if(Array.isArray(V)&&days[w]){const src=days[w];const keep={...src};
   for(const e of V)if(e&&e.date===ds&&(e.sign<0||e.kind==='move'))for(let k=e.from;k<=e.to;k++)delete src[k];
   for(const e of V)if(e&&e.kind==='move'&&e.toDate===ds&&e.ref)for(let k=0;k<=e.to-e.from;k++){const orig=(e.date===ds?keep[e.from+k]:plan(new Date(e.date+'T12:00:00'),{raw:true}).days[String(new Date(e.date+'T12:00:00').getDay())]?.[e.from+k])||null;src[e.toFrom+k]={ref:e.ref,room:e.room||orig?.room||'',moved:true}}}}catch(err){console.warn(err)}}
 return {slots:t.slots,days,week,...(H?{holiday:H}:{})}}
 window.classroomTimetableFor=(date,opt)=>plan(date||new Date(),opt);/* 14.92: „Heute“-Blatt – zu einer Stunde wechseln */window.classroomApplyLesson=l=>applyLesson(l);/* 15.91: läuft gerade eine Stunde (ohne „nach Schulschluss bleiben“)? – für den Startbildschirm */window.classroomLessonRunning=()=>{try{return lessonNow(false)||null}catch{return null}};window.classroomTimetableWeek=date=>weekOf(load(),date||new Date());
 document.addEventListener('classroom-data-changed',e=>{
  try{
   const {paths,raw,time}=e.detail||{},today=dateStr(new Date(time||Date.now()));let states=null;const refs=new Set();
   for(const p of paths||[]){
    const seg=p.split('\x1f');
    if(seg[0]==='n:notenrechner-fachwahl-states-v1'&&/^\.(.+)::class::(.+)$/.test(seg[1]||'')){
     const m=/^\.(.+)::class::(.+)$/.exec(seg[1]),field=seg.find(x=>/^\.(grades|rawScores|statuses)$/.test(x));if(!field)continue;const taskId=seg[seg.indexOf(field)+1]?.slice(1),page=seg[3]?.slice(1);if(!taskId||!page)continue;
     states??=JSON.parse(raw['n:notenrechner-fachwahl-states-v1']||'{}');const pg=states[`${m[1]}::class::${m[2]}`]?.customValues?.[page];const task=[...(pg?.tasks||[]),...(pg?.assignments||[])].find(x=>x.id===taskId);
     if(task?.date===today)refs.add(m[1]+'::'+m[2]);
    }else if(seg[0]==='m:classroom-manager-common-v2'&&seg[1]==='.classes'&&seg[3]==='.attendance'&&seg[4]==='.'+today){
     const modelId=seg[2].slice(1),keys=Object.entries(classroomModel?.sourceClasses||{}).filter(([,v])=>v===modelId).map(([k])=>k);let active='';try{active=localStorage.getItem('notenrechner-aktives-fach-v1')||''}catch{}
     const k=keys.find(x=>x.startsWith(active+'::'))||keys[0];if(k)refs.add(k);
    }
   }
   if(refs.size)observe([...refs],time||Date.now());
  }catch(error){console.warn('Stundenplan: Lernen nicht möglich',error)}
 });

 function classOptions(){
  let classes={};try{classes=JSON.parse(localStorage.getItem('notenrechner-klassen-v1')||'{}')}catch{}
  let label=id=>id;try{const f=classroomNotes.contentWindow.classroomSubjectLabel;if(typeof f==='function')label=f}catch{}
  const out=[];for(const [subject,list] of Object.entries(classes))for(const c of list||[])out.push({ref:subject+'::'+c.id,label:label(subject)+' · '+String(c.label).replace(/^Klasse\s+/i,'')});
  return out.sort((a,b)=>a.label.localeCompare(b.label,'de',{numeric:true}));
 }
 /* Räume einer Klasse: die Sitzplan-Räume dieser Lerngruppe (wo sie Unterricht hat); ohne eigene Räume alle Räume. */
 function roomsFor(ref){let rooms={};try{rooms=JSON.parse(localStorage.getItem('sitzplan_rooms_v1')||'{}')}catch{}let id='';try{id=classroomModel?.sourceClasses?.[ref]||''}catch{}const own=id?(rooms['NM:'+id]?.rooms||[]).map(r=>r?.name).filter(Boolean):[];return own.length?[...new Set(own)]:roomNames()}
 function roomOptionHtml(ref,current){const list=ref?roomsFor(ref):[];const opts=['<option value="">'+(ref?'Raum …':'—')+'</option>',...list.map(r=>`<option value="${esc(r)}"${r===current?' selected':''}>${esc(r)}</option>`)];if(current&&!list.includes(current))opts.push(`<option value="${esc(current)}" selected>${esc(current)}</option>`);
  /* 12.24: auch andere vorhandene Räume und ein neuer Raum (noch ohne Sitzplan) */
  if(ref){const other=roomNames().filter(r=>!list.includes(r)&&r!==current);if(other.length)opts.push('<optgroup label="Andere Räume">'+other.map(r=>`<option value="${esc(r)}">${esc(r)}</option>`).join('')+'</optgroup>');opts.push('<option value="__new">+ Neuer Raum …</option>')}
  return opts.join('')}
 function roomNames(){let rooms={};try{rooms=JSON.parse(localStorage.getItem('sitzplan_rooms_v1')||'{}')}catch{}const s=new Set();for(const e of Object.values(rooms))for(const r of e?.rooms||[])if(r?.name)s.add(r.name);return [...s].sort((a,b)=>a.localeCompare(b,'de',{numeric:true}))}

 /* ---------- Bearbeiten ---------- */
 /* 10.81: Stundenplan als Wochenraster – Doppelstunden (gleiche Klasse und gleicher Raum direkt hintereinander) sind EIN Block.
    Datenformat unverändert (je Stunde ein Eintrag); ein Block schreibt in alle seine Stunden. Antippen öffnet ein kleines Fenster. */
 /* gleiche Farbe je Klasse überall (Editor und Übersicht): Reihenfolge des ersten Auftretens Mo→Fr, 1.→letzte Stunde */
 /* 12.24: Farbe je Fach (Latein rot, Erdkunde grün, Geschichte blau; weitere Fächer: Ocker, Orange, Türkis …),
    jede Lerngruppe eines Fachs ein eigener, etwas hellerer oder dunklerer Ton derselben Farbe. */
 const PAL=[['#e3edfb','#2f5f9b'],['#fdebd7','#9a5414'],['#dff1e5','#2c7a4b'],['#fbe3e6','#a33a4a'],['#f6efcf','#7a6410'],['#def3f8','#1f6b80'],['#efe4da','#6d4c33'],['#e8ecf3','#44546a']];
 const FIX={latein:PAL[3],erdkunde:PAL[2],geschichte:PAL[0]},FREE=[PAL[4],PAL[1],PAL[5],PAL[6],PAL[7]],SHADE=[0,-6,3,-10,-3,5];
 const subjKey=ref=>{const id=String(ref||'').split('::')[0];let l=id;try{const f=classroomNotes.contentWindow.classroomSubjectLabel;if(typeof f==='function')l=f(id)||id}catch{}return String(l).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'')};
 function shade(hex,d){if(!d)return hex;let [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,sa=0,l=(mx+mn)/2;
  if(mx!==mn){const q=mx-mn;sa=l>.5?q/(2-mx-mn):q/(mx+mn);h=mx===r?(g-b)/q+(g<b?6:0):mx===g?(b-r)/q+2:(r-g)/q+4;h/=6}
  l=Math.max(0,Math.min(1,l+d/100));const f=n=>{const k=(n+h*12)%12,a=sa*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)}
 function colorMap(){const m=new Map(),subj=new Map(),cnt=new Map();let free=0;
  const get=r=>{if(!r)return PAL[0];if(m.has(r))return m.get(r);const k=subjKey(r);if(!subj.has(k))subj.set(k,FIX[k]||FREE[free++%FREE.length]);const base=subj.get(k),n=cnt.get(k)||0;cnt.set(k,n+1);const c=[shade(base[0],SHADE[n%SHADE.length]),base[1]];m.set(r,c);return c};
  return {m,get}}
 function refColors(){const t=load(),L=learned(),c=colorMap();for(let w=1;w<=5;w++)for(const i of t.slots.keys()){const st=t.days[w]?.[i];if(st?.ab){if(st.A?.ref)c.get(st.A.ref);if(st.B?.ref)c.get(st.B.ref)}else if(st?.ref)c.get(st.ref);else if(L[w]?.[i]?.ref)c.get(L[w][i].ref)}return c}
 function openEditor(){
  const t=load(),L=learned(),opts=classOptions(),rooms=roomNames();
  const label=new Map(opts.map(o=>[o.ref,o.label]));
  /* Farben nur für Klassen im Plan vergeben (Reihenfolge des ersten Auftretens) – so haben verschiedene Klassen verschiedene Farben */
  const colorIdx=refColors(),colorOf=ref=>colorIdx.get(ref);
  const d=document.createElement('dialog');d.className='tt-dialog tt-v2';const snap=JSON.stringify((({slots,days,from})=>({slots,days,from}))(load()));d.addEventListener('close',()=>{if(window.__ttSkipAsk){window.__ttSkipAsk=false;return}try{const now=load();if(JSON.stringify({slots:now.slots,days:now.days,from:now.from})!==snap)askFrom(JSON.parse(snap),now)}catch(err){console.warn(err)}});
  /* Zelle lesen: {kind:'empty'|'man'|'learned'|'ab', ref, room, A, B} */
  function cellAt(w,i){const st=t.days[w]?.[i],lr=L[w]?.[i];
   if(st?.ab){if(t.ab?.on)return {kind:'ab',A:st.A?.ref?{ref:st.A.ref,room:st.A.room||''}:null,B:st.B?.ref?{ref:st.B.ref,room:st.B.room||''}:null};const base=st.A?.ref?st.A:st.B;return base?.ref?{kind:'man',ref:base.ref,room:base.room||''}:{kind:'empty'}}
   if(st)return st.ref?{kind:'man',ref:st.ref,room:st.room||''}:{kind:'empty',off:!!lr};
   if(lr?.ref)return {kind:'learned',ref:lr.ref,room:lr.room||''};return {kind:'empty'}}
  const keyOf=c=>c.kind==='empty'?'':c.kind==='ab'?'ab|'+(c.A?.ref||'')+'|'+(c.A?.room||'')+'|'+(c.B?.ref||'')+'|'+(c.B?.room||''):c.ref+'|'+c.room;
  /* Zelle schreiben: v = null (leer) | {ref,room} | {ab:true,A,B} */
  function setCell(w,i,v){t.days[w]??={};const lr=L[w]?.[i];
   if(!v||(!v.ab&&!v.ref)||(v.ab&&!v.A?.ref&&!v.B?.ref)){if(lr?.ref)t.days[w][i]={ref:'',off:true};else delete t.days[w][i];return}
   t.days[w][i]=v.ab?{ab:true,A:v.A?.ref?{ref:v.A.ref,room:v.A.room||''}:null,B:v.B?.ref?{ref:v.B.ref,room:v.B.room||''}:null}:{ref:v.ref,room:v.room||''}}
  function blocks(w){const out=[];let cur=null;for(const i of t.slots.keys()){const c=cellAt(w,i),k=keyOf(c);if(k&&cur&&cur.key===k&&cur.end===i-1){cur.end=i;continue}cur=k?{w,start:i,end:i,key:k,c}:null;if(cur)out.push(cur)}return out}
  const roomTxt=r=>r?(/^raum\b/i.test(r)?r:'Raum '+r):'';
  function blockHtml(bl){const c=bl.c,n=bl.end-bl.start+1,time=n>1?esc(t.slots[bl.start].start)+'–'+esc(t.slots[bl.end].end):'';
   let main,col;
   if(c.kind==='ab'){const half=(k,x)=>`<span class="tw-ab"><i class="tt-wk tt-wk-${k.toLowerCase()}">${k}</i>${x?esc(label.get(x.ref)||x.ref)+(x.room?' · '+esc(x.room):''):'—'}</span>`;col=colorOf((c.A||c.B)?.ref);main=half('A',c.A)+half('B',c.B)}
   else{col=colorOf(c.ref);main=`<b>${esc(label.get(c.ref)||c.ref)}</b><small>${[time,esc(roomTxt(c.room))].filter(Boolean).join(' · ')}</small>`}
   const tag=c.kind==='learned'?'<span class="tw-tag">Erkannt</span>':n>1?`<span class="tw-tag">${n===2?'Doppelstunde':n+' Std'}</span>`:'';
   return `<button type="button" class="tw-b${c.kind==='learned'?' tw-learned':''}" data-blk="${bl.w}:${bl.start}:${bl.end}" style="grid-row:${bl.start+2}/span ${n};grid-column:${bl.w+1};--bg:${col[0]};--fg:${col[1]}" title="${esc(DAYS[bl.w-1])}, ${bl.start+1}.${n>1?'–'+(bl.end+1)+'.':''} Stunde – antippen zum Ändern">${main}${tag}</button>`}
  function gridHtml(){let h=`<div class="tw-grid" style="grid-template-rows:auto repeat(${t.slots.length},56px)"><div class="tw-h"></div>${DAYS.map(x=>`<div class="tw-h">${x}</div>`).join('')}`;
   t.slots.forEach((s,i)=>{h+=`<div class="tw-t" style="grid-row:${i+2}"><b>${i+1}. Std</b>${esc(s.start||'')}–${esc(s.end||'')}</div>`});
   for(let w=1;w<=5;w++){const occ=new Set();for(const bl of blocks(w)){for(let i=bl.start;i<=bl.end;i++)occ.add(i);h+=blockHtml(bl)}
    for(const i of t.slots.keys())if(!occ.has(i))h+=`<button type="button" class="tw-e" data-new="${w}:${i}" style="grid-row:${i+2};grid-column:${w+1}" aria-label="${DAYS[w-1]}, ${i+1}. Stunde – Stunde eintragen" title="Stunde eintragen">+</button>`}
   return h+'</div>'}
  const optionHtml=sel=>'<option value="">—</option>'+opts.map(o=>`<option value="${esc(o.ref)}"${o.ref===sel?' selected':''}>${esc(o.label)}</option>`).join('');
  d.innerHTML=`<div class="tt-head"><div><h2 tabindex="-1" autofocus style="outline:none">Stundenplan</h2><p>Antippen zum Eintragen oder Ändern. Doppelstunden sind ein Block. <span class="tt-key">Erkannt</span> = von der App aus deinen Eingaben erkannt (ab zwei Wochen); eigene Einträge haben Vorrang. Während einer Stunde (ab 10 Minuten vorher) wählt die App beim Öffnen automatisch Klasse und Raum.</p></div></div><div class="tt-ab"></div><div class="tt-wrap tw-wrap"></div><div class="tw-times" hidden></div><div class="tt-foot"><button type="button" data-times title="Beginn und Ende der Stunden bearbeiten, Stunden hinzufügen oder entfernen">Zeiten …</button><span></span><button type="button" data-c>Abbrechen</button><button type="button" class="tt-primary" data-s>Speichern</button></div>`;
  document.body.append(d);const wrap=d.querySelector('.tw-wrap'),timesBox=d.querySelector('.tw-times');
  const render=()=>{for(let w=1;w<=5;w++)for(const i of t.slots.keys()){const c=cellAt(w,i);for(const r of [c.ref,c.A?.ref,c.B?.ref])if(r)colorOf(r)}wrap.innerHTML=gridHtml()};render();d.showModal();try{document.activeElement?.blur?.();d.querySelector('h2')?.focus({preventScroll:true})}catch{}
  /* Zeiten */
  function renderTimes(){timesBox.innerHTML=`<div class="tw-th"><b>Zeiten</b><span>Beginn und Ende jeder Stunde</span></div>`+t.slots.map((s,i)=>`<div class="tw-tr"><span>${i+1}.</span><input type="time" value="${esc(s.start)}" data-start="${i}" aria-label="Beginn ${i+1}. Stunde" title="Beginn ${i+1}. Stunde"> – <input type="time" value="${esc(s.end)}" data-end="${i}" aria-label="Ende ${i+1}. Stunde" title="Ende ${i+1}. Stunde"><button type="button" class="tt-del" data-del="${i}" aria-label="${i+1}. Stunde entfernen" title="Stunde entfernen (auch aus dem Plan)">−</button></div>`).join('')+`<button type="button" class="tw-add" data-add title="Eine weitere Stunde am Ende anfügen">+ Stunde</button>`}
  timesBox.addEventListener('input',e=>{const x=e.target;if(x.dataset.start!==undefined)t.slots[+x.dataset.start].start=x.value;else if(x.dataset.end!==undefined)t.slots[+x.dataset.end].end=x.value;else return;render()});
  /* A/B-Wochen (wie bisher) */
  const abBox=d.querySelector('.tt-ab'),fmtS=x=>x.split('-').reverse().slice(0,2).join('.')+'.';
  function renderAb(){const on=!!t.ab?.on;let h=`<span class="tt-ab-l">Wochenrhythmus</span><span class="tt-seg2"><button type="button" data-abm="off" class="${on?'':'on'}" title="Jede Woche derselbe Plan">Jede Woche gleich</button><button type="button" data-abm="on" class="${on?'on':''}" title="Stunden können nur in der A- oder B-Woche stattfinden">A/B-Wochen</button></span>`;
   if(on){const now=weekOf(t,new Date()),nx=new Date();nx.setDate(nx.getDate()+7);const next=weekOf(t,nx);h+=`<span class="tt-ab-now">Diese Woche: <b class="tt-wk tt-wk-${now.toLowerCase()}">${now}-Woche</b> · nächste: ${next}</span><div class="tt-anchors">${(t.ab.anchors||[]).map((a,k)=>`<div class="tt-anchor">Woche ab <input type="date" data-anchor-date="${k}" value="${esc(a.start)}" aria-label="Startpunkt ${k+1}" title="Montag dieser Woche"> ist <select data-anchor-week="${k}" aria-label="Woche am Startpunkt ${k+1}" title="A- oder B-Woche"><option value="A"${a.week!=='B'?' selected':''}>A-Woche</option><option value="B"${a.week==='B'?' selected':''}>B-Woche</option></select>${(t.ab.anchors||[]).length>1?`<button type="button" class="tt-del" data-anchor-del="${k}" aria-label="Startpunkt entfernen" title="Startpunkt entfernen">−</button>`:''}</div>`).join('')}<button type="button" class="tt-anchor-add" data-anchor-add title="Zum Beispiel nach den Ferien, wenn die Schule wieder mit A beginnt">＋ Neuer Startpunkt</button></div>`;
    const m0=monday(new Date());m0.setDate(m0.getDate()-14);h+='<div class="tt-weeks" aria-label="Kommende Wochen">'+Array.from({length:8},(_,k)=>{const m=new Date(m0);m.setDate(m0.getDate()+7*k);const w=weekOf(t,m),cur=k===2;return `<span class="tt-wkc tt-wkc-${w.toLowerCase()}${cur?' now':''}"><b>${w}</b>${fmtS(isoDay(m))}</span>`}).join('')+'</div>'}
   abBox.innerHTML=h}
  renderAb();
  const defaultStart=()=>{try{const p=JSON.parse(localStorage.getItem('notenrechner-period-dates')||'{}');const s=Object.values(p).map(x=>x?.start).filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x||'')).sort();const now=today();const past=s.filter(x=>x<=now);if(past.length)return past.at(-1)}catch{}return isoDay(monday(new Date()))};
  const readAnchors=()=>{if(!t.ab?.on)return;const a=[];for(const inp of d.querySelectorAll('[data-anchor-date]')){const k=inp.dataset.anchorDate;if(/^\d{4}-\d{2}-\d{2}$/.test(inp.value))a.push({start:inp.value,week:d.querySelector(`[data-anchor-week="${k}"]`)?.value==='B'?'B':'A'})}if(a.length)t.ab.anchors=a};
  abBox.addEventListener('change',()=>{readAnchors();renderAb();render()});
  /* Kleines Fenster für einen Block */
  let pop=null;const closePop=()=>{pop?.remove();pop=null;d.querySelectorAll('.tw-sel').forEach(x=>x.classList.remove('tw-sel'))};
  function openPop(btn,w,s,e){closePop();btn.classList.add('tw-sel');const c=cellAt(w,s),isNew=c.kind==='empty',abOn=!!t.ab?.on;let n=e-s+1;
   let mode=c.kind==='ab'?'ab':'all',A=c.kind==='ab'?c.A:null,B=c.kind==='ab'?c.B:null,ref=c.kind==='ab'?'':(c.ref||''),room=c.kind==='ab'?'':(c.room||'');
   pop=document.createElement('div');pop.className='tw-pop';pop.setAttribute('role','dialog');
   
   const draw=()=>{const row=(k,x)=>`<div class="tw-r"><span class="tw-l">${k?`<i class="tt-wk tt-wk-${k.toLowerCase()}">${k}</i>`:'Klasse'}</span><select data-pref="${k}" title="Klasse${k?' in der '+k+'-Woche':''}">${optionHtml(x?.ref||'')}</select></div><div class="tw-r"><span class="tw-l">Raum</span><select data-proom="${k}" title="Raum${k?' in der '+k+'-Woche':''}">${roomOptionHtml(x?.ref||'',x?.room||'')}</select></div>`;
    const lens=[[1,'1 Std'],[2,'Doppelstunde']];if(n>2)lens.push([n,n+' Std']);
    pop.innerHTML=`<b class="tw-pt">${esc(DAYS[w-1])} · ${s+1}.${n>1?'–'+(s+n)+'.':''} Stunde${c.kind==='learned'?' <span class="tt-key">Erkannt</span>':''}</b>`
     +(abOn?`<div class="tw-r"><span class="tw-l">Woche</span><span class="tw-seg"><button type="button" data-pmode="all" class="${mode==='all'?'on':''}" title="Jede Woche">Jede</button><button type="button" data-pmode="ab" class="${mode==='ab'?'on':''}" title="Unterschiedlich in A- und B-Woche">A / B</button></span></div>`:'')
     +(mode==='ab'?row('A',A)+row('B',B):row('',{ref,room}))
     +`<div class="tw-r"><span class="tw-l">Länge</span><span class="tw-seg">${lens.map(([v,l])=>`<button type="button" data-plen="${v}" class="${n===v?'on':''}"${v>1&&s+v>t.slots.length?' disabled':''} title="${v===1?'Einzelstunde':v===2?'Diese und die nächste Stunde':v+' Stunden hintereinander'}">${l}</button>`).join('')}</span></div>`
     +`<div class="tw-r tw-act">${isNew?'<span></span>':'<button type="button" class="tw-rm" data-prm title="Diese Stunde(n) aus dem Plan entfernen">Entfernen</button>'}<button type="button" class="tw-ok" data-pok title="Übernehmen">Fertig</button></div>`};
   draw();d.append(pop);
   const place=()=>{const r=btn.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;let x=r.right+8,y=r.top;if(x+pw>innerWidth-8)x=r.left-pw-8;if(x<8)x=Math.max(8,Math.min(innerWidth-pw-8,r.left));y=Math.max(8,Math.min(innerHeight-ph-8,y));pop.style.left=x+'px';pop.style.top=y+'px'};place();
   const value=()=>mode==='ab'?{ab:true,A,B}:{ref,room};
   pop.addEventListener('change',ev=>{const x=ev.target;const k=x.dataset.pref??x.dataset.proom;if(k===undefined)return;
    if(x.dataset.pref!==undefined){const list=x.value?roomsFor(x.value):[];if(k){const o=k==='A'?A:B,nr=x.value?{ref:x.value,room:list.includes(o?.room)?o.room:(list.length===1?list[0]:'')}:null;if(k==='A')A=nr;else B=nr}else{ref=x.value;room=list.includes(room)?room:(list.length===1?list[0]:'')}draw();place()}
    else if(x.value==='__new'){const prev=k==='A'?A?.room:k==='B'?B?.room:room;(window.classroomPrompt?classroomPrompt('Name des neuen Raums (z. B. K12 oder 107):',''):Promise.resolve(prompt('Name des neuen Raums:','')))
      .then(v=>{v=(v||'').trim();const r=v||prev||'';if(k==='A'&&A)A.room=r;else if(k==='B'&&B)B.room=r;else if(!k)room=r;draw();place()})}
    else{if(k==='A'&&A)A.room=x.value;else if(k==='B'&&B)B.room=x.value;else if(!k)room=x.value}});
   pop.addEventListener('click',async ev=>{const b2=ev.target.closest('button');if(!b2)return;ev.stopPropagation();
    if(b2.dataset.pmode){if(b2.dataset.pmode==='ab'&&mode!=='ab'){mode='ab';A=ref?{ref,room}:null;B=null}else if(b2.dataset.pmode==='all'&&mode==='ab'){mode='all';const x=A||B;ref=x?.ref||'';room=x?.room||''}draw();place();return}
    if(b2.dataset.plen){n=+b2.dataset.plen;draw();place();return}
    if(b2.hasAttribute('data-prm')){for(let i=s;i<=e;i++)setCell(w,i,null);closePop();render();return}
    if(b2.hasAttribute('data-pok')){const v=value(),empty=mode==='ab'?!A?.ref&&!B?.ref:!ref;
     /* belegte Folgestunde einer anderen Klasse nicht stillschweigend überschreiben */
     for(let i=s+1;i<s+n;i++){if(i<=e)continue;const o=cellAt(w,i);if(o.kind!=='empty'&&keyOf(o)!==keyOf(mode==='ab'?{kind:'ab',A,B}:{kind:'man',ref,room})&&!(await classroomConfirm(`${i+1}. Stunde ist schon belegt (${label.get(o.ref||(o.A||o.B)?.ref)||'andere Klasse'}). Überschreiben?`)))return}
     for(let i=s;i<=Math.max(e,s+n-1);i++)setCell(w,i,empty?null:(i<s+n?v:null));closePop();render()}});
  }
  wrap.addEventListener('click',e=>{const b=e.target.closest('[data-blk],[data-new]');if(!b)return;e.stopPropagation();if(b.dataset.blk){const [w,s,en]=b.dataset.blk.split(':').map(Number);openPop(b,w,s,en)}else{const [w,i]=b.dataset.new.split(':').map(Number);openPop(b,w,i,i)}});
  d.addEventListener('click',e=>{if(pop&&!pop.contains(e.target)&&!e.target.closest('[data-blk],[data-new]'))closePop();
   const b=e.target.closest('button');if(!b||pop?.contains(b))return;
   if(b.dataset.abm){readAnchors();if(b.dataset.abm==='on'){t.ab=t.ab||{};t.ab.on=true;if(!t.ab.anchors?.length)t.ab.anchors=[{start:defaultStart(),week:'A'}]}else if(t.ab)t.ab.on=false;renderAb();render();return}
   if(b.hasAttribute('data-anchor-add')){readAnchors();t.ab.anchors.push({start:isoDay(monday(new Date())),week:'A'});renderAb();return}
   if(b.dataset.anchorDel!==undefined){readAnchors();t.ab.anchors.splice(Number(b.dataset.anchorDel),1);renderAb();render();return}
   if(b.hasAttribute('data-times')){timesBox.hidden=!timesBox.hidden;b.classList.toggle('on',!timesBox.hidden);if(!timesBox.hidden){renderTimes();timesBox.scrollIntoView({block:'nearest'})}return}
   if(b.hasAttribute('data-add')){const last=t.slots.at(-1),plus=m=>{const [h,mm]=(m||'08:00').split(':').map(Number),x=h*60+mm+50;return String(Math.floor(x/60)%24).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};t.slots.push({start:plus(last?.start),end:plus(last?.end)});renderTimes();render();return}
   if(b.dataset.del!==undefined){const i=Number(b.dataset.del);t.slots.splice(i,1);for(const day of Object.keys(t.days)){const n={};for(const [k,v] of Object.entries(t.days[day])){const j=Number(k);if(j<i)n[j]=v;else if(j>i)n[j-1]=v}t.days[day]=n}renderTimes();render();return}
   if(b.hasAttribute('data-c')){d.close();d.remove()}
   else if(b.hasAttribute('data-s')){readAnchors();store(t);d.close();d.remove();window.classroomNowPills?.()}
  });
  d.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop){e.preventDefault();e.stopPropagation();closePop()}},true);
  d.addEventListener('cancel',e=>{e.preventDefault();if(pop){closePop();return}d.close();d.remove()});
  {const st=document.getElementById('tt-v2-css')||document.createElement('style');st.id='tt-v2-css';st.textContent='.tt-v2 .tw-wrap{overflow:auto}.tw-grid{display:grid;grid-template-columns:96px repeat(5,minmax(120px,1fr));gap:6px;min-width:720px;padding:2px}.tw-h{font-weight:700;color:#66758a;font-size:.8rem;padding:4px 4px 2px;position:sticky;top:0;background:#fff;z-index:1}'
   +'.tw-t{grid-column:1;display:flex;flex-direction:column;justify-content:center;font-size:.78rem;color:#66758a;border-top:1px solid #eef1f6;padding-left:2px}.tw-t b{color:#24334b;font-size:.86rem}'
   +'.tw-e{border:1.5px dashed #dbe3ef;border-radius:10px;background:#fff;color:#b5c1d3;font-size:18px;cursor:pointer}.tw-e:hover{border-color:#9fbbe6;color:#2f5f9b;background:#f6f9fe}'
   +'.tw-b{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:1px;min-width:0;padding:6px 10px;border:1px solid transparent;border-radius:10px;background:var(--bg);color:var(--fg);font:inherit;text-align:left;cursor:pointer;overflow:hidden}.tw-b b{font-size:.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tw-b small{font-size:.75rem;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'
   +'.tw-b:hover{filter:brightness(.97)}.tw-learned{border:1.5px dashed var(--fg)}.tw-tag{position:absolute;top:5px;right:6px;font-size:10.5px;font-weight:800;background:#ffffffb0;border-radius:6px;padding:1px 6px}.tw-b:has(.tw-tag) b{padding-right:0}.tw-ab{display:flex;gap:6px;align-items:center;font-size:.78rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'
   +'.tw-sel{outline:3px solid #2f5f9b;outline-offset:1px}'
   +'.tw-pop{position:fixed;z-index:20;width:300px;background:#fff;border:1px solid #dce3ef;border-radius:14px;box-shadow:0 16px 40px #1c2b4630;padding:14px;font-size:.9rem}.tw-pt{display:block;margin-bottom:6px;font-size:.95rem}.tw-r{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:8px 0}.tw-l{color:#66758a;font-size:.84rem;display:flex;align-items:center}.tw-r select{flex:1;max-width:190px;height:34px;padding:0 8px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;font:inherit}'
   +'.tw-seg{display:inline-flex;background:#eef2f8;border-radius:10px;padding:3px}.tw-seg button{border:0;background:none;padding:5px 10px;border-radius:8px;font:inherit;font-size:.82rem;color:#66758a;cursor:pointer}.tw-seg button.on{background:#fff;color:#2f5f9b;font-weight:700;box-shadow:0 1px 3px #0001}.tw-seg button:disabled{opacity:.4;cursor:default}'
   +'.tw-act{margin-top:12px}.tw-act button{height:36px;padding:0 14px;border-radius:10px;font:inherit;font-weight:600;cursor:pointer}.tw-rm{background:#fff;color:#b42318;border:1px solid #efb4b4}.tw-ok{background:#2f5f9b;color:#fff;border:1px solid #2f5f9b}'
   +'.tw-times[hidden]{display:none!important}.tw-times{margin-top:12px;padding:12px 14px;border:1px solid #dce3ef;border-radius:12px;background:#f8fafd;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}.tw-th{width:100%;display:flex;gap:10px;align-items:baseline}.tw-th span{color:#66758a;font-size:.82rem}.tw-tr{display:flex;align-items:center;gap:5px;font-size:.85rem}.tw-tr input{width:84px;padding:3px 4px;border:1px solid #cbd6e5;border-radius:7px;font:inherit}.tw-add{height:32px;padding:0 12px;border:1px solid #a8bdd8;border-radius:10px;background:#fff;color:#2f5f9b;font:inherit;font-weight:600;cursor:pointer}'
   +'.tt-foot button.on{background:#eaf0fa}';document.head.append(st)}
 }
 /* 1.642: nach dem Bearbeiten – ab wann gilt die Änderung? */
 function askFrom(prev,next){const nm=(()=>{const x=new Date();x.setHours(12);x.setDate(x.getDate()+((8-x.getDay())%7||7));return x})(),de=x=>x.slice(8,10)+'.'+x.slice(5,7)+'.'+x.slice(0,4);
  const kwOf=d=>{const x=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=x.getUTCDay()||7;x.setUTCDate(x.getUTCDate()+4-n);const y=new Date(Date.UTC(x.getUTCFullYear(),0,1));return Math.ceil(((x-y)/864e5+1)/7)};
  const q=document.createElement('dialog');q.className='tt-ask';q.innerHTML='<h3>Ab wann gilt die Änderung?</h3><p>Der Stundenplan wurde geändert. Bis zum Stichtag gilt der bisherige Plan – auch in der Wochenansicht und bei „Heute“.</p>'
   +'<label><input type="radio" name="ttf" value="now" checked> <span><b>Ab sofort</b><small>auch rückwirkend – für Korrekturen</small></span></label>'
   +'<label><input type="radio" name="ttf" value="'+dStr(nm)+'"> <span><b>Ab Montag, '+de(dStr(nm))+'</b><small>KW '+kwOf(nm)+'</small></span></label>'
   +'<label><input type="radio" name="ttf" value="date"> <span><b>Ab Datum</b> <input type="date" class="tt-askd" value="'+dStr(nm)+'"></span></label>'
   +'<div class="tt-aska"><button type="button" class="tt-askok">Übernehmen</button></div>';
  document.body.append(q);const done=()=>{const v=q.querySelector('input[name=ttf]:checked')?.value||'now',from=v==='date'?(q.querySelector('.tt-askd').value||'now'):v;try{commitVersion(prev,next,from)}catch(e){console.warn(e)}q.close();q.remove();try{if(from!=='now')window.classroomToast?.('Neuer Stundenplan gilt ab '+de(from)+'.')}catch{}};
  q.querySelector('.tt-askok').onclick=done;q.querySelector('.tt-askd').onfocus=()=>{q.querySelector('input[value=date]').checked=true};q.addEventListener('cancel',e=>{e.preventDefault();done()});q.showModal()}
 const askCss=document.createElement('style');askCss.textContent='.tt-ask{width:min(440px,calc(100vw - 24px));border:0;border-radius:18px;padding:18px 20px;box-shadow:0 20px 50px #1d2b4040;color:#24364f;font:15px/1.4 -apple-system,system-ui,sans-serif}.tt-ask::backdrop{background:#1d2b4055}.tt-ask h3{margin:0 0 6px;font-size:18px}.tt-ask p{margin:0 0 12px;font-size:13.5px;color:#66758a}.tt-ask label{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border:1px solid #dce3ef;border-radius:12px;margin:0 0 8px;cursor:pointer}.tt-ask label input[type=radio]{margin-top:3px;accent-color:#2f5f9b}.tt-ask small{display:block;color:#66758a;font-size:12.5px}.tt-ask input[type=date]{font:inherit;font-size:14px;margin-left:6px;padding:2px 6px;border:1px solid #cfd8e6;border-radius:8px}.tt-aska{display:flex;justify-content:flex-end;margin-top:6px}.tt-askok{border:1px solid #2f5f9b;background:#2f5f9b;color:#fff;border-radius:10px;padding:7px 16px;font:inherit;font-weight:600;cursor:pointer}';document.head.append(askCss);
 window.classroomOpenTimetableEditor=openEditor;window.classroomOpenTimetable=()=>window.classroomOpenWeek?window.classroomOpenWeek():openEditor();
 /* 1.644: wie viele Stunden kennt die App (eingetragen oder erkannt) */window.classroomTimetableCount=()=>{try{const L=learned();return Object.values(load().days||{}).reduce((a,d)=>a+Object.values(d||{}).filter(e=>e?.ref||e?.A?.ref||e?.B?.ref).length,0)+Object.values(L||{}).reduce((a,d)=>a+Object.values(d||{}).filter(e=>e?.ref).length,0)}catch{return 0}};/* 1.642: für den Import */window.classroomTimetableData=()=>load();window.classroomTimetableStore=t=>store(t);window.classroomTimetableCommit=(next,from)=>commitVersion(load(),next,from);window.classroomTimetableVersions=()=>versions();window.classroomTimetableDropVersion=f=>dropVersion(f);window.classroomTimetableClasses=()=>classOptions();window.classroomTimetableRooms=()=>roomNames();/* 1.641: für die Wochenansicht */window.classroomTimetableMeta=()=>{const c=refColors(),o=classOptions();return {labels:new Map(o.map(x=>[x.ref,x.label])),color:r=>c.get(r)}};

 /* ---------- Automatisch wählen ---------- */
 const today=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')};
 const mins=s=>{const [h,m]=String(s||'').split(':').map(Number);return Number.isFinite(h)&&Number.isFinite(m)?h*60+m:null};
 /* 10.82: Die Pause NACH einer Stunde gehört noch zu dieser Stunde (bis zum Beginn der nächsten; nach der letzten 20 Minuten).
    10 Minuten vorher gilt nur, wenn davor keine eigene Stunde liegt (erste Stunde oder nach einer Freistunde). */
 /* stay=true (Uhr, Zuletzt, Übersicht): nach der letzten Stunde des Tages bleibt diese bis Mitternacht „jetzt“ (10.84). Die Automatik beim Öffnen nutzt das nicht. */
 function lessonNow(stay=false){const t=plan(),n=new Date(),day=n.getDay(),now=n.getHours()*60+n.getMinutes();if(day<1||day>5)return null;let lastI=-1;for(const i of t.slots.keys())if(t.days[day]?.[i]?.ref)lastI=i;
  for(const [i,s] of t.slots.entries()){const a=mins(s.start),b=mins(s.end);if(a===null||b===null)continue;const e=t.days[day]?.[i];if(!e?.ref)continue;
   const prev=i>0&&t.days[day]?.[i-1]?.ref,next=i+1<t.slots.length?mins(t.slots[i+1].start):null,from=prev?a:a-10,to=stay&&i===lastI?24*60:next!==null&&next>b?next:b+20;
   if(now>=from&&now<to)return {...e,key:today()+':'+i}}return null}
 function toast(text,undo,more){document.querySelector('.tt-toast')?.remove();const bar=document.createElement('div');bar.className='tt-toast';bar.setAttribute('role','status');bar.innerHTML=`<span>${esc(text)}</span>${undo?'<button type="button" class="tt-undo">Rückgängig</button>':''}${more?'<button type="button" class="tt-more">'+esc(more.label)+'</button>':''}<button type="button" class="tt-toast-x" aria-label="Hinweis schließen">×</button>`;document.body.append(bar);bar.querySelector('.tt-toast-x').onclick=()=>bar.remove();if(undo)bar.querySelector('.tt-undo').onclick=()=>{bar.remove();undo()};if(more)bar.querySelector('.tt-more').onclick=()=>{bar.remove();more.run()};setTimeout(()=>bar.remove(),12000)}
 async function selectRoom(name){if(!name)return;for(let i=0;i<20;i++){await new Promise(r=>setTimeout(r,250));try{const sel=classroomSeats.contentWindow.document.getElementById('classroomRoomSelect');if(!sel)continue;const opt=[...sel.options].find(o=>o.textContent.trim().toLowerCase()===name.toLowerCase());if(!opt){/* 12.26: Raum aus dem Stundenplan gibt es im Sitzplan noch nicht – einmal fragen, ob er angelegt werden soll */const W=classroomSeats.contentWindow,g=W.classroomCurrentGroup?.(),K='classroom-room-asked-v1',key=(g?.id||'')+'|'+name.toLowerCase();let A={};try{A=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch{}if(A[key]||typeof W.classroomAddRoom!=='function')return;A[key]=1;try{localStorage.setItem(K,JSON.stringify(A))}catch{}const ok=await (window.classroomConfirm?classroomConfirm('Den Raum „'+name+'“ aus dem Stundenplan gibt es im Sitzplan '+(g?.name?'von '+g.name+' ':'')+'noch nicht. Jetzt anlegen? (Die Tische setzt du danach über „Sitzplan bearbeiten“.)',{ok:'Anlegen'}):Promise.resolve(confirm('Raum „'+name+'“ im Sitzplan anlegen?')));if(ok)W.classroomAddRoom(name);return}if(sel.value!==opt.value){sel.value=opt.value;sel.dispatchEvent(new Event('change',{bubbles:true}))}return}catch{}}}
 async function apply(force=false,boot=false){
  const lesson=lessonNow();if(!lesson)return;
  let applied='';try{applied=localStorage.getItem(APPLIED)||''}catch{}
  /* 15.91: beim Öffnen der App in der Unterrichtszeit (inkl. Pause danach) immer der Sitzplan der laufenden Stunde */
  if(!force&&applied===lesson.key){if(boot){let same=false;try{const sel=classroomNotes.contentWindow.classroomCurrentSelection()||{},[sub,cid]=lesson.ref.split('::');same=sel.subject===sub&&sel.classId===cid&&document.getElementById('tab-sitzplan')?.getAttribute('aria-selected')==='true'}catch{}if(!same)return applyLesson(lesson,'Stundenplan')}return}
  try{localStorage.setItem(APPLIED,lesson.key)}catch{}
  await applyLesson(lesson,'Stundenplan');
  /* 15.91: beim ersten Mal je Stunde zuerst das Blatt „Heute“ als Überblick – nach dem Schließen liegt der Sitzplan davor */
  if(!isPh()){let k=0;const hb=()=>{try{if(document.querySelector('dialog[open]')){if(++k<120)setTimeout(hb,500);return}window.classroomHeute?.()}catch{}};setTimeout(hb,500)}
 }
 // Zuletzt unterrichtete Lerngruppe (heute bis jetzt, sonst die letzten Schultage)
 /* 10.80: „Zuletzt“ = die letzte ANDERE Klasse – die gerade laufende (auch die 2. Stunde einer Doppelstunde) zählt nicht */
 function lastLesson(){const n=new Date();let cur='';try{cur=lessonNow(true)?.ref||''}catch{}for(let back=0;back<14;back++){const d=new Date(n);d.setDate(n.getDate()-back);const day=d.getDay();if(day<1||day>5)continue;const t=plan(d);const lim=back?24*60:n.getHours()*60+n.getMinutes();let best=null;for(const [i,s] of t.slots.entries()){const a=mins(s.start);if(a===null||a>lim)continue;const e=t.days[day]?.[i];if(e?.ref&&e.ref!==cur)best={...e,date:dateStr(d)}}if(best)return best}return null}
 // „Aktuell“ (iPhone-Leiste): laufende Stunde, sonst die zuletzt unterrichtete Lerngruppe
 /* „Aktuell“ (iPhone-Leiste): läuft gerade eine Stunde, direkt in deren Sitzplan (mit Datum und Raum);
    sonst Übersicht für heute und den nächsten Schultag mit „Zuletzt“ (8.01). */
 /* 10.87: iPhone-„Aktuell“ (strict): nur während Stunde/Pause direkt in den Sitzplan, sonst die Übersicht.
    Die Uhr am Mac bleibt nach Schulschluss bei der letzten Stunde (stay). */
 window.classroomGoCurrent=async function(o){
  const now=lessonNow(!o?.strict);
  /* iPhone: ist die laufende Stunde schon offen (gleiche Klasse im Unterricht), zeigt „Aktuell“ die Übersicht – sonst passiert sichtbar nichts */
  if(now&&o?.strict){try{const sel=classroomNotes.contentWindow.classroomCurrentSelection()||{},[sub,cid]=now.ref.split('::');if(sel.subject===sub&&sel.classId===cid&&document.getElementById('tab-sitzplan')?.getAttribute('aria-selected')==='true'){openPlan();return}}catch{}}if(now){try{localStorage.setItem(APPLIED,now.key)}catch{}return applyLesson(now,'Jetzt')}
  openPlan();
 };
 /* 10.79: Doppelschalter am Mac – rechte Hälfte: zuletzt unterrichtete Klasse */
 window.classroomGoLast=async function(){const l=lastLesson();if(l)return applyLesson(l,'Zuletzt');openPlan()};
 window.classroomLessonInfo=function(){const labels=new Map(classOptions().map(o=>[o.ref,o.label]));let n=null,l=null;try{n=lessonNow(true)}catch{}try{l=lastLesson()}catch{}return {now:n?labels.get(n.ref)||'':'',last:l?labels.get(l.ref)||'':''}};
 const isPhone=()=>matchMedia('(max-width:540px) and (orientation:portrait) and (pointer:coarse),(max-height:500px) and (orientation:landscape) and (pointer:coarse)').matches;
 const WD=['So','Mo','Di','Mi','Do','Fr','Sa'],fmtD=d=>WD[d.getDay()]+', '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.';
 const roomText=r=>r?(/^raum\b/i.test(r)?r:'Raum '+r):'';
 let phDay=null;/* 11.15: iPhone hochkant – gewählter Tag (‹ › oder Wischen) */
 function openPlan(o){if(!o||!o.day)phDay=null;else phDay=o.day;
  document.querySelector('.tt-sheet')?.remove();
  const t=plan(),labels=new Map(classOptions().map(o=>[o.ref,o.label])),n=new Date(),nowM=n.getHours()*60+n.getMinutes();
  const total=Object.values(load().days||{}).reduce((a,d)=>a+Object.values(d||{}).filter(e=>e?.ref||e?.A?.ref||e?.B?.ref).length,0)+Object.values(t.days).reduce((a,d)=>a+Object.values(d||{}).filter(e=>e?.ref&&e.learned).length,0);
  const nowIdx=(()=>{try{const k=lessonNow(true)?.key;return k?Number(k.split(':').pop()):null}catch{return null}})();
  const sh=document.createElement('div');sh.className='tt-sheet'+(isPhone()&&matchMedia('(orientation:landscape)').matches?' tt-land':'');
  let html='<div class="tt-back"></div><section class="tt-panel" role="dialog" aria-label="Stundenplan"><div class="tt-grab"></div><div class="tt-head"><b>Stundenplan</b><button type="button" class="tt-x" aria-label="Schließen">✕</button></div><div class="tt-body">';
  const lessons=[],cmap=refColors(),col=r=>cmap.get(r),land=isPhone()&&matchMedia('(orientation:landscape)').matches;
  /* 10.85: Tag als zusammengefasste Blöcke (Doppelstunden = ein Eintrag) */
  const blocksOf=d=>{const td=plan(d),list=td.slots.map((s,i)=>({s,i,e:td.days[d.getDay()]?.[i]})).filter(x=>x.e?.ref),m=[];for(const x of list){const p=m.at(-1);if(p&&p.last.i+1===x.i&&p.e.ref===x.e.ref&&(p.e.room||'')===(x.e.room||'')&&(p.e.week||'')===(x.e.week||''))p.last=x;else m.push({...x,first:x,last:x})}for(const x of m)x.s={start:x.first.s.start,end:x.last.s.end};return {td,m}};
  const spanTxt=x=>x.first.i===x.last.i?(x.first.i+1)+'. Std':(x.first.i+1)+'.–'+(x.last.i+1)+'. Std';
  const lbl=r=>esc(labels.get(r)||r),tag=e=>e.week?'<i class="tt-tag tt-wk-'+e.week.toLowerCase()+'">'+e.week+'</i>':'';
  if(!total){html+=isPhone()?'<p class="tt-empty">Auf diesem Gerät ist kein Stundenplan gespeichert. Bitte am Mac den Stundenplan eintragen, ein neues Backup erstellen und hier wiederherstellen.</p>':'<p class="tt-empty">Noch kein Stundenplan eingetragen. Trage die Stundenzeiten einmal ein – dann führt dieser Knopf während einer Stunde direkt zur richtigen Klasse.</p><button type="button" class="tt-edit">Stundenplan eintragen …</button>'}
  else if(land){
   /* iPhone quer: die ganze Woche wie am Mac */
   const mon=monday(n),tw=plan(n),rows=tw.slots.length;html+=`<div class="tt-wgrid" style="grid-template-rows:auto repeat(${rows},30px)"><div></div>`;
   const days=[1,2,3,4,5].map(k=>{const d=new Date(mon);d.setDate(mon.getDate()+k-1);return d});
   days.forEach((d,k)=>{html+=`<div class="tt-wh${dateStr(d)===today()?' on':''}" style="grid-column:${k+2}">${WD[d.getDay()]} ${d.getDate()}.${d.getMonth()+1}.</div>`});
   tw.slots.forEach((s,i)=>{html+=`<div class="tt-wt" style="grid-row:${i+2}">${i+1}.<small>${esc(s.start||'')}</small></div>`});
   days.forEach((d,k)=>{const isToday=dateStr(d)===today();for(const x of blocksOf(d).m){const c=col(x.e.ref),cur=isToday&&nowIdx!==null&&nowIdx>=x.first.i&&nowIdx<=x.last.i;lessons.push({...x.e,date:dateStr(d)});
    html+=`<button type="button" class="tt-wb${cur?' is-now':''}" data-i="${lessons.length-1}" title="${lbl(x.e.ref)}${x.e.room?' · '+esc(roomText(x.e.room)):''} – Sitzplan öffnen" style="grid-column:${k+2};grid-row:${x.first.i+2}/span ${x.last.i-x.first.i+1};--bg:${c[0]};--fg:${c[1]}"><b>${lbl(x.e.ref)}</b>${x.last.i>x.first.i?`<small>${esc(x.e.room||'')}${tag(x.e)}</small>`:tag(x.e)}</button>`}});
   html+='</div>';
  }else if(isPhone()){
   /* iPhone hochkant: der Tag als Zeitleiste (Variante A) – Doppelstunden als hohe Blöcke, rote Linie = jetzt, Vergangenes blasser */
   let showDay=new Date(n);if(phDay)showDay=new Date(phDay);else for(let k=0;k<10&&!(showDay.getDay()>=1&&showDay.getDay()<=5&&blocksOf(showDay).m.length);k++)showDay.setDate(showDay.getDate()+1);
   const isToday=dateStr(showDay)===today(),{td,m}=blocksOf(showDay),wk=td.week?' · <span class="tt-wk tt-wk-'+td.week.toLowerCase()+'">'+td.week+'-Woche</span>':'';
   html+=`<div class="tt-dnav"><button type="button" class="tt-dp" data-dd="-1" aria-label="Vorheriger Schultag">‹</button><h4>${isToday?'Heute · '+fmtD(showDay):(phDay?fmtD(showDay):'Nächster Schultag · '+fmtD(showDay))}${wk}</h4><button type="button" class="tt-dp" data-dd="1" aria-label="Nächster Schultag">›</button></div>`;sh.dataset.day=dateStr(showDay);
   /* 14.92: „Heute“-Blatt */if(isToday&&m.length&&window.classroomHeute)html+='<button type="button" class="tt-heute" data-heute><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M8 14h3"/></svg>Was heute ansteht</button>';
   if(!m.length)html+='<p class="tt-none">Kein Unterricht eingetragen</p>';
   else{/* 11.78: Tag beginnt immer mit der 1. Stunde – freie Stunden als leere Felder */const first=0,lastI=m.at(-1).last.i,R=52,G=5;html+=`<div class="tt-tl" style="grid-template-rows:repeat(${lastI-first+1},${R}px);row-gap:${G}px">`;
    for(let i=first;i<=lastI;i++)html+=`<div class="tt-tlt" style="grid-row:${i-first+1}">${esc(td.slots[i].start||'')}<small>${i+1}.</small></div>`;
    {const busy=new Set();for(const x of m)for(let i=x.first.i;i<=x.last.i;i++)busy.add(i);for(let i=first;i<=lastI;i++)if(!busy.has(i))html+=`<div class="tt-tlf" style="grid-row:${i-first+1}" aria-hidden="true"></div>`}
    for(const x of m){const c=col(x.e.ref),b=mins(x.s.end),cur=isToday&&nowIdx!==null&&nowIdx>=x.first.i&&nowIdx<=x.last.i,past=isToday&&b!==null&&b<nowM&&!cur;lessons.push({...x.e,date:dateStr(showDay)});
     html+=`<button type="button" class="tt-tlb${past?' is-past':''}${cur?' is-now':''}" data-i="${lessons.length-1}" style="grid-row:${x.first.i-first+1}/span ${x.last.i-x.first.i+1};--bg:${c[0]};--fg:${c[1]}" title="Sitzplan öffnen"><b>${lbl(x.e.ref)}${tag(x.e)}</b><small>${esc(x.s.start||'')}–${esc(x.s.end||'')} · ${spanTxt(x)}${x.e.room?' · '+esc(roomText(x.e.room)):''}</small></button>`}
    if(isToday){let y=null;for(let i=first;i<=lastI;i++){const a=mins(td.slots[i].start),nx=i<lastI?mins(td.slots[i+1].start):mins(td.slots[i].end);if(a!==null&&nx!==null&&nowM>=a&&nowM<nx){y=(i-first)*(R+G)+Math.min(1,(nowM-a)/Math.max(1,nx-a))*(R+G);break}}if(y!==null)html+=`<div class="tt-nowline" style="top:${Math.round(y)}px" aria-hidden="true"></div>`}
    html+='</div>'}
  }else{
   /* Mac/iPad: Jetzt-Karte, Zuletzt, dann nur der aktuelle Tag */
   const nowL=lessonNow(true);let showDay=new Date(n);
   if(nowL){const x=blocksOf(n).m.find(x=>nowIdx>=x.first.i&&nowIdx<=x.last.i);if(x){const c=col(x.e.ref),b=mins(x.s.end),after=b!==null&&nowM>=b+20&&!blocksOf(n).m.some(y=>y.first.i>x.last.i);lessons.push({...x.e,date:today()});
     html+=`<button type="button" class="tt-hero" data-i="${lessons.length-1}" style="--bg:${c[0]};--fg:${c[1]}" title="Sitzplan dieser Stunde öffnen"><small>${after?'LETZTE STUNDE HEUTE':'JETZT'}${x.first.i!==x.last.i?' · DOPPELSTUNDE':''}</small><b>${lbl(x.e.ref)}${tag(x.e)}</b><span><em>${esc(x.s.start||'')}–${esc(x.s.end||'')} · ${spanTxt(x)}</em><em>${esc(roomText(x.e.room))}</em></span></button>`}}
   const last=lastLesson();if(last){const c=col(last.ref);lessons.push(last);html+=`<button type="button" class="tt-last" data-i="${lessons.length-1}" style="--fg:${c[1]}" title="Sitzplan der zuletzt unterrichteten Klasse öffnen"><small>Zuletzt unterrichtet${last.date&&last.date!==today()?' · '+fmtD(new Date(last.date+'T12:00')):''}</small><b>${lbl(last.ref)}</b><span>${esc(roomText(last.room))}</span></button>`}
   /* kein Unterricht heute (Wochenende, frei): nächster Schultag */
   for(let k=0;k<10&&!(showDay.getDay()>=1&&showDay.getDay()<=5&&blocksOf(showDay).m.length);k++)showDay.setDate(showDay.getDate()+1);
   const isToday=dateStr(showDay)===today(),{td,m}=blocksOf(showDay),wk=td.week?' · <span class="tt-wk tt-wk-'+td.week.toLowerCase()+'">'+td.week+'-Woche</span>':'';
   html+=`<h4>${isToday?'Heute · '+fmtD(showDay):'Nächster Schultag · '+fmtD(showDay)}${wk}</h4>`;if(!m.length)html+='<p class="tt-none">Kein Unterricht eingetragen</p>';
   for(const x of m){const c=col(x.e.ref),b=mins(x.s.end),cur=isToday&&nowIdx!==null&&nowIdx>=x.first.i&&nowIdx<=x.last.i,past=isToday&&b!==null&&b<nowM&&!cur;lessons.push({...x.e,date:dateStr(showDay)});
    html+=`<button type="button" class="tt-row${past?' is-past':''}${cur?' is-now':''}" data-i="${lessons.length-1}" style="--fg:${c[1]}" title="Sitzplan öffnen"><time>${esc(x.s.start||'')}–${esc(x.s.end||'')}<small class="tt-span">${spanTxt(x)}</small></time><b>${lbl(x.e.ref)}${tag(x.e)}</b><span>${esc(roomText(x.e.room))}</span></button>`}
  }
  html+='</div></section>';sh.innerHTML=html;document.body.append(sh);
  /* 11.15: iPhone hochkant – mit ‹ › oder Wischen nach links/rechts zwischen den Schultagen wechseln */
  if(sh.dataset.day){const step=d=>{const x=new Date(sh.dataset.day+'T12:00');do x.setDate(x.getDate()+d);while(x.getDay()===0||x.getDay()===6);openPlan({day:x});const b=document.querySelector('.tt-sheet .tt-body');if(b)b.scrollTop=0};
   sh.querySelectorAll('[data-dd]').forEach(b=>b.onclick=e=>{e.stopPropagation();step(+b.dataset.dd)});sh.querySelector('[data-heute]')?.addEventListener('click',e=>{e.stopPropagation();window.classroomHeute?.()});
   const bd=sh.querySelector('.tt-body');let x0=null,y0=0;bd.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});bd.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1)},{passive:true})}
  const close=()=>sh.remove();sh.querySelector('.tt-x').onclick=close;sh.querySelector('.tt-edit')?.addEventListener('click',()=>{close();openEditor()});sh.querySelector('.tt-back').onclick=close;
  sh.querySelector('.tt-body').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const l=lessons[+b.dataset.i];close();applyLesson(l,b.classList.contains('tt-last')?'Zuletzt':(b.classList.contains('is-now')||b.classList.contains('tt-hero')?'Jetzt':'Stunde'))});
  /* iPhone drehen: Ansicht wechselt (quer = Woche, hochkant = Tag) */{const mq=matchMedia('(orientation:landscape)'),re=()=>{if(sh.isConnected)openPlan();mq.removeEventListener?.('change',re)};mq.addEventListener?.('change',re)}
  /* 9.10: Wegwischen entfällt – „Aktuell“ ist auf dem iPhone eine normale Seite */
 }
 window.classroomOpenPlan=openPlan;
 {const st=document.createElement('style');st.textContent='/* 10.85 Übersicht im Stundenplan-Design */'
  +'.tt-hero{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;margin:2px 0 10px;padding:14px 16px;border:0;border-radius:16px;background:var(--bg);color:var(--fg);font:inherit;text-align:left;cursor:pointer}.tt-hero small{font-size:11.5px;font-weight:800;letter-spacing:.03em;opacity:.85}.tt-hero b{font-size:21px;font-weight:750}.tt-hero span{display:flex;justify-content:space-between;width:100%;gap:10px;font-size:13.5px}.tt-hero em{font-style:normal}'
  +'.tt-sheet .tt-row,.tt-sheet .tt-last{border-left:6px solid var(--fg,#dbe3ef)}.tt-sheet .tt-row.is-now{outline:3px solid #2f5f9b;outline-offset:1px;background:#fff;border-color:#dbe3ef;border-left-color:var(--fg)}'
  +'.tt-wgrid{display:grid;grid-template-columns:44px repeat(5,minmax(0,1fr));gap:4px;padding-top:2px}.tt-wh{font-size:12px;font-weight:700;color:#66758a;text-align:center;padding:2px 0 4px}.tt-wh.on{color:#2f5f9b}.tt-wt{grid-column:1;font-size:11px;color:#66758a;display:flex;flex-direction:column;justify-content:center;line-height:1.15}.tt-wt small{font-size:10px;color:#8794a7}'
  +'.tt-tlf{grid-column:2;border:1.5px dashed #dbe2ec;border-radius:11px}.tt-wb{display:flex;flex-direction:row;flex-wrap:wrap;column-gap:6px;align-content:center;align-items:baseline;min-width:0;padding:3px 7px;border:0;border-radius:8px;background:var(--bg);color:var(--fg);font:inherit;text-align:left;cursor:pointer;overflow:hidden}.tt-wb b{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tt-wb small{font-size:10.5px;opacity:.85;white-space:nowrap}.tt-wb.is-now{outline:3px solid #2f5f9b;outline-offset:1px}.tt-tl{position:relative;display:grid;grid-template-columns:50px 1fr;column-gap:8px;margin-top:4px}.tt-tlt{grid-column:1;font-size:12px;color:#66758a;text-align:right;padding-top:3px;line-height:1.2}.tt-tlt small{display:block;font-size:10.5px;color:#8794a7}.tt-tlb{grid-column:2;display:flex;flex-direction:column;justify-content:flex-start;padding-top:8px!important;align-items:flex-start;gap:1px;min-width:0;padding:5px 12px;border:0;border-radius:11px;background:var(--bg);color:var(--fg);font:inherit;text-align:left;cursor:pointer}.tt-tlb{overflow:hidden}.tt-tlb b,.tt-tlb small{position:relative;z-index:3;text-shadow:0 0 3px var(--bg),0 0 3px var(--bg)}.tt-tlb b,.tt-tlb small{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tt-tlb b{font-size:15px}.tt-tlb small{font-size:11.5px;opacity:.85}.tt-tlb.is-past{opacity:.5}.tt-tlb.is-now{outline:3px solid #2f5f9b;outline-offset:1px}.tt-nowline{position:absolute;left:50px;right:0;height:2px;background:#d1453b;pointer-events:none;z-index:1}.tt-nowline::before{content:"";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:#d1453b}.tt-land .tt-head{padding:0 12px 2px 16px}.tt-land .tt-head .tt-x{height:30px}.tt-land .tt-grab{margin:5px auto 2px}.tt-land .tt-body{padding-top:2px!important}.tt-land .tt-wt{flex-direction:row;align-items:center;gap:3px}';document.head.append(st)}
 {const st=document.createElement('style');st.textContent='.tt-sheet{position:fixed;inset:0;z-index:9700}.tt-back{position:absolute;inset:0;background:#1c2b4655}'
  +'.tt-panel{position:absolute;left:0;right:0;bottom:0;max-height:82vh;display:flex;flex-direction:column;background:#fff;border-radius:20px 20px 0 0;box-shadow:0 -12px 34px #1c2b4633;padding-bottom:env(safe-area-inset-bottom)}'
  +'.tt-grab{width:40px;height:5px;border-radius:3px;background:#cbd6e5;margin:8px auto 4px}.tt-head{display:flex;align-items:center;justify-content:space-between;padding:4px 16px 8px}.tt-head b{font-size:17px}.tt-x{width:40px;height:40px;border:0;background:none;color:#66758a;font-size:17px}'
  +'.tt-dnav{display:flex;align-items:center;gap:6px;margin:8px 0 6px}.tt-dnav h4{flex:1;text-align:center;margin:0!important}.tt-dp{width:40px;height:40px;flex:none;border:1px solid #dbe3ef;border-radius:10px;background:#fff;color:#2f5f9b;font-size:22px;line-height:1;padding:0}'+'.tt-body{overflow:auto;padding:0 14px 16px}.tt-body h4{margin:14px 2px 6px;font-size:13px;color:#66758a;font-weight:700}.tt-none,.tt-empty{margin:4px 2px;color:#8794a7;font-size:14px;line-height:1.45}'
  +'.tt-row,.tt-last{display:grid;grid-template-columns:92px 1fr auto;align-items:center;gap:8px;width:100%;min-height:48px;margin:0 0 6px;padding:0 12px;border:1px solid #dbe3ef;border-radius:12px;background:#fff;color:#243247;font:inherit;text-align:left;cursor:pointer}'
  +'.tt-row time{font-size:13px;color:#66758a;font-variant-numeric:tabular-nums;line-height:1.25}.tt-row time .tt-span{display:block;font-size:11px;color:#8794a7}.tt-row b,.tt-last b{font-size:15px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tt-row span,.tt-last span{font-size:13px;color:#66758a;white-space:nowrap}'
  +'.tt-row.is-past{opacity:.6}.tt-row.is-now{border-color:#8fb0dc;background:#eaf0fa}'
  +'.tt-last{grid-template-columns:1fr auto;grid-template-rows:auto auto;min-height:58px;padding:8px 12px;margin-top:2px;background:#f7f9fc}.tt-last small{grid-column:1/-1;font-size:12px;color:#66758a}'
  +'.tt-toast .tt-more{font-weight:650}.tt-wk{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11.5px;font-weight:800}.tt-wk-a{background:#dcefe3;color:#1f6a3e}.tt-wk-b{background:#fde9cf;color:#8a4b0c}.tt-tag{display:inline-block;font-style:normal;font-size:10.5px;font-weight:800;padding:1px 6px;border-radius:5px;margin-left:6px;vertical-align:1px}';document.head.append(st)}
 async function applyLesson(lesson,prefix){
  const [subject,classId]=lesson.ref.split('::');
  let before={};try{before=classroomNotes.contentWindow.classroomCurrentSelection()||{}}catch{}
  try{
   if(before.subject!==subject||before.classId!==classId)await classroomCall(classroomNotes,'classroom:select-class',{subject,classId});
   if(typeof selectView==='function')selectView('sitzplan');
   await classroomEnsureSeats();await selectRoom(lesson.room);
   /* 8.01: Datum der Stunde im Sitzplan setzen (heute bzw. Tag der zuletzt unterrichteten Stunde) */
   const setDate=()=>{try{const w=classroomSeats.contentWindow,inp=w.classroomDateInput,d=lesson.date&&lesson.date<=today()?lesson.date:today();if(inp&&inp.value!==d){inp.value=d;inp.dispatchEvent(new w.Event('input',{bubbles:true}));inp.dispatchEvent(new w.Event('change',{bubbles:true}))}}catch{}};
   /* der Sitzplan setzt beim Klassenwechsel das Datum ggf. selbst zurück – daher kurz danach noch einmal */setDate();setTimeout(setDate,700);setTimeout(setDate,1800);
   const label=classOptions().find(o=>o.ref===lesson.ref)?.label||'';
   const changed=before.subject!==subject||before.classId!==classId;
   /* 8.65: keine Meldung mehr beim automatischen Wechsel zur Stunde (Wunsch: nervt) */void label;void changed;
  }catch(error){console.warn('Stundenplan: Auswahl nicht möglich',error)}
 }
 window.classroomApplyTimetable=apply;
 // Beim Start (nachdem der Noten-Manager bereit ist) und nach einer Pause von mindestens 10 Minuten.
 let started=false,hiddenAt=0;
 /* 11.25: iPhone öffnet immer mit dem Stundenplan (Datenschutz: beim Öffnen sind keine Namen und Noten zu sehen) – beim Start und nach jeder Pause von über einer Minute */
 /* 12.86: Läuft gerade ein Test (Ergebnis-QR, Abgaben scannen …), bleibt das iPhone im Test – kein Stundenplan, kein automatischer Klassenwechsel */
 const vtW=()=>{try{return classroomNotes.contentWindow}catch{return null}},vtBusy=()=>{try{return !!vtW()?.classroomVtActive?.()}catch{return false}};
 /* 13.09: iPhone öffnet dort, wo man es verlassen hat – kein Stundenplan, kein automatischer Klassenwechsel beim Start oder nach einer Pause */
 const isPh=()=>document.documentElement.classList.contains('is-phone');
 const phoneStart=()=>{if(!isPh())return;try{if(vtW()?.classroomVtResume?.()){try{window.selectView?.('noten')}catch{}}}catch{}};
 const start=()=>{if(started)return;started=true;setTimeout(async()=>{try{if(!vtBusy()&&!isPh())await apply(false,true)}catch{}phoneStart()},1200)};
 window.addEventListener('message',e=>{if(e.data?.type==='classroom:noten-ready')start()});
 setTimeout(start,6000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hiddenAt=Date.now();else{const away=hiddenAt?Date.now()-hiddenAt:0;if(hiddenAt&&away>=10*60000&&!vtBusy()&&!isPh())apply();if(hiddenAt&&away>=60000)phoneStart()}});
 setInterval(()=>{if(document.visibilityState==='visible'&&!document.querySelector('dialog[open]')&&!vtBusy()&&!isPh())apply()},60000);

 const style=document.createElement('style');style.textContent=
  '.tt-dialog{width:min(1100px,calc(100vw - 24px));max-height:calc(100dvh - 32px);padding:20px 22px;border:1px solid #dce3ef;border-radius:18px;background:#fff;color:#24334b;box-shadow:0 18px 60px #1c2b4630;font:14px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}.tt-dialog[open]{display:flex;flex-direction:column}.tt-dialog::backdrop{background:#1c2b4638}'
  +'.tt-head h2{margin:0;font-size:1.2rem}.tt-head p{margin:2px 0 12px;color:#66758a;font-size:.86rem}.tt-wrap{overflow:auto;border:1px solid #e6ebf3;border-radius:12px}'
  +'.tt-dialog table{border-collapse:collapse;width:100%;min-width:860px}.tt-dialog th,.tt-dialog td{padding:6px;border-top:1px solid #e6ebf3;vertical-align:top}.tt-dialog thead th{position:sticky;top:0;background:#f8fafd;color:#66758a;font-size:.8rem;border-top:0;text-align:left}'
  +'.tt-dialog tbody th{white-space:nowrap;text-align:left;font-weight:500}.tt-dialog input[type=time]{width:84px;padding:3px 4px;border:1px solid #cbd6e5;border-radius:7px;font:inherit;margin-right:3px}'
  +'.tt-del{width:26px;height:26px;border:1px solid #e3c4c0;border-radius:7px;background:#fff;color:#b42318;cursor:pointer;vertical-align:middle}'
  +'.tt-dialog td select+select{margin-top:4px;color:#4a5b73}.tt-dialog td select,.tt-dialog td input[type=text]{display:block;box-sizing:border-box;width:100%;min-width:130px;padding:4px 6px;border:1px solid #cbd6e5;border-radius:7px;background:#fff;font:inherit;font-size:13px}.tt-dialog td input[type=text]{margin-top:4px;color:#4a5b73}'
  +'.tt-ab{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:0 0 12px;padding:10px 12px;border:1px solid #e3e9f1;border-radius:12px;background:#f6f8fb;font-size:13.5px}.tt-ab-l{font-weight:650}'
  +'.tt-seg2{display:inline-flex;background:#e9eef5;border-radius:999px;padding:3px}.tt-seg2 button{border:0;background:none;padding:5px 12px;border-radius:999px;font:inherit;font-size:13px;color:#4a5b73;cursor:pointer}.tt-seg2 button.on{background:#fff;color:#1f2a3d;font-weight:650;box-shadow:0 1px 3px #0002}'
  +'.tt-ab-now{margin-left:auto;color:#4a5b73}.tt-wk{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:800}.tt-wk-a{background:#dcefe3;color:#1f6a3e}.tt-wk-b{background:#fde9cf;color:#8a4b0c}'
  +'.tt-anchors{flex-basis:100%;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center}.tt-anchor{display:flex;align-items:center;gap:6px}.tt-anchor input,.tt-anchor select{padding:4px 6px;border:1px solid #cbd6e5;border-radius:7px;font:inherit;font-size:13px;background:#fff}.tt-anchor-add{border:0;background:none;color:#2f5f9b;font:inherit;font-size:13px;cursor:pointer;padding:4px 2px}'
  +'.tt-weeks{flex-basis:100%;display:flex;gap:6px;flex-wrap:wrap}.tt-wkc{min-width:58px;text-align:center;font-size:11.5px;color:#4a5b73;border:1px solid #e3e9f1;border-radius:8px;padding:3px 6px;background:#fff}.tt-wkc b{display:block;font-size:13px}.tt-wkc-a{background:#f1f9f4}.tt-wkc-b{background:#fff7ec}.tt-wkc.now{outline:2px solid #2f6fd6}'
  +''
  +''
  +''
  +'.tt-key{display:inline-block;padding:0 7px;border-radius:6px;background:#eef4ff;border:1px solid #9fbbe6;color:#24477a;font-size:.78rem}'
  +'.tt-foot{display:flex;gap:10px;align-items:center;margin-top:14px}.tt-foot span{flex:1}.tt-foot button{min-height:38px;padding:7px 16px;border:1px solid #cbd6e5;border-radius:10px;background:#fff;color:var(--primary,#2f5f9b);font:inherit;font-weight:600;cursor:pointer}.tt-foot .tt-primary{background:var(--primary,#2f5f9b);border-color:var(--primary,#2f5f9b);color:#fff}'
  +'.tt-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2000;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:12px;background:#24334b;color:#fff;box-shadow:0 10px 30px #1c2b4640;font:14px/1.3 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}'
  +'@media (max-width:540px) and (orientation:portrait){.tt-toast{top:calc(env(safe-area-inset-top) + 64px);bottom:auto;left:12px;right:12px;transform:none}.tt-toast span{flex:1}}'
  +'.tt-toast button{border:1px solid #ffffff55;border-radius:8px;background:none;color:#fff;padding:4px 10px;font:inherit;cursor:pointer}.tt-toast .tt-toast-x{border:0;font-size:18px;padding:0 4px}';
 document.head.append(style);
})();

/* 10.77/10.79: Mac/iPad – Doppelschalter rechts neben der Hilfe: [Uhr = laufende Stunde | Uhr rückwärts = zuletzt unterrichtet].
   Läuft keine Stunde bzw. gibt es keine letzte, öffnet sich die Übersicht (heute, morgen, zuletzt). */
(()=>{if(window.parent!==window)return;
 const SV='width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
 const NOW='<svg '+SV+'><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',LAST='<svg '+SV+'><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3 4v4h4"/><path d="M12 8v4l3 2"/></svg>';
 const tips=g=>{let i={};try{i=window.classroomLessonInfo?.()||{}}catch{}const a=g.querySelector('.cn-now'),b=g.querySelector('.cn-last');
  a.title=i.now?'Jetzt: '+i.now+' – zum Sitzplan der laufenden Stunde':'Aktuelle Klasse laut Stundenplan (gerade keine Stunde – zeigt die Übersicht)';b.title=i.last?'Zuletzt: '+i.last+' – zum Sitzplan der zuletzt unterrichteten Klasse':'Zuletzt unterrichtete Klasse (noch keine – zeigt die Übersicht)'};
 /* 10.83: Pillen mit Klassenkürzel – Jetzt blau, Zuletzt grau. 8d → 8d, EK1e28 → EK1, Q1 → Q1 (höchstens 4 Zeichen) */
 const short=lbl=>{let x=String(lbl||'').split(' · ').pop().replace(/^Klasse\s+/i,'').trim();if(!x)return '';if(/^\d{1,2}[a-zA-Z]?$/.test(x))return x;const m=/^([A-Za-zÄÖÜäöü]{0,3})(\d)?/.exec(x);const r=m&&(m[1]+(m[2]||''));return (r||x).slice(0,4)};
 function pills(g){let i={};try{i=window.classroomLessonInfo?.()||{}}catch{}for(const [sel,v] of [['.cn-now',short(i.now)],['.cn-last',short(i.last)]]){const b=g.querySelector(sel);let p=b.querySelector('.cn-pill');if(!v){p?.remove();continue}if(!p){p=document.createElement('span');p.className='cn-pill';p.setAttribute('aria-hidden','true');b.append(p)}if(p.textContent!==v)p.textContent=v}}
 function place(){const a=document.querySelector('.classroom-global-actions');if(!a)return;let g=a.querySelector('.classroom-now-split');
  if(!g){g=document.createElement('div');g.className='classroom-now-split';g.setAttribute('role','group');g.setAttribute('aria-label','Aktuelle Klasse');
   g.innerHTML='<button type="button" class="cn-now" aria-label="Jetzt: laufende Stunde">'+NOW+'</button><button type="button" class="cn-last" aria-label="Zuletzt unterrichtete Klasse">'+LAST+'</button>';
   g.querySelector('.cn-now').onclick=()=>window.classroomGoCurrent?.();g.querySelector('.cn-last').onclick=()=>window.classroomGoLast?.();g.addEventListener('pointerenter',()=>tips(g));g.addEventListener('focusin',()=>tips(g));tips(g)}
  /* nur einmal anhängen – Reihenfolge per CSS (order) */if(!g.isConnected){a.append(g);pills(g)}}
 setInterval(()=>{const g=document.querySelector('.classroom-now-split');if(g&&document.visibilityState==='visible')pills(g)},30000);addEventListener('storage',e=>{if(e.key==='notenrechner-stundenplan-v1'){const g=document.querySelector('.classroom-now-split');if(g)pills(g)}});window.classroomNowPills=()=>{const g=document.querySelector('.classroom-now-split');if(g)pills(g)};
 const st=document.createElement('style');st.textContent='.classroom-global-actions>.classroom-help-button{order:-3}.classroom-global-actions>.classroom-now-split{order:-2}.classroom-global-actions>.classroom-privacy-button{order:-1}'
  +'.classroom-now-split{display:inline-flex;align-items:stretch;flex:none;box-sizing:border-box;height:40px;border:1px solid #a8bdd8;border-radius:10px;background:#fff}.classroom-now-split>button:first-child{border-radius:9px 0 0 9px!important}.classroom-now-split>button:last-child{border-radius:0 9px 9px 0!important}.classroom-now-split>button{position:relative}'+'.cn-pill{position:absolute;top:-9px;right:-8px;z-index:2;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:20px;height:18px;padding:0 5px;border-radius:9px;border:2px solid #fff;background:#2f5f9b;color:#fff;font:700 10.5px/1 system-ui,-apple-system,sans-serif;white-space:nowrap;pointer-events:none}.cn-last .cn-pill{background:#8a9ab0}'
  +'.classroom-now-split>button{display:inline-flex;align-items:center;justify-content:center;width:38px;height:100%;padding:0;margin:0;border:0;border-radius:0;background:transparent;color:#2f5f9b;cursor:pointer}.classroom-now-split>button+button{border-left:1px solid #cbd6e5}/* 10.92: Hover füllt die ganze Hälfte bis an den Rahmen (wie beim Backup-Schalter) */html body .classroom-global-actions>.classroom-now-split>button:not(#_):not(#__){isolation:isolate;height:38px!important;min-height:0!important;max-height:38px!important;margin:0!important}.classroom-now-split>button:hover{background:#e8f0fb!important}.classroom-now-split>.cn-now{z-index:2}.classroom-now-split>.cn-last{z-index:1}.classroom-now-split>button:focus-visible{outline:2px solid #8fb0dc;outline-offset:-2px}'
  +'@media screen and (max-width:540px) and (orientation:portrait),screen and (max-height:500px) and (orientation:landscape) and (pointer:coarse){.classroom-global-actions>.classroom-now-split{display:none!important}}'
  +'@media (min-width:700px) and (min-height:501px){.tt-sheet .tt-panel{left:50%;right:auto;top:84px;bottom:auto;width:min(480px,92vw);max-height:calc(100vh - 120px);transform:translateX(-50%);border-radius:16px;box-shadow:0 18px 50px #1c2b4640}.tt-sheet .tt-grab{display:none}.tt-sheet .tt-head{padding-top:12px}}'
  +'.tt-edit{margin:12px 2px 4px;height:40px;padding:0 16px;border:1px solid #2f5f9b;border-radius:10px;background:#2f5f9b;color:#fff;font:inherit;font-weight:600;cursor:pointer}';
 document.head.append(st);
 const go=()=>{place();const a=document.querySelector('.classroom-global-actions');if(a&&!a.__nowWatch){a.__nowWatch=true;new MutationObserver(()=>place()).observe(a,{childList:true})}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go,{once:true});else go();let n=0;const iv=setInterval(()=>{go();if(++n>20)clearInterval(iv)},500)})();
;

/* ==== wochenplan.js ==== */
/* 1.641: Stundenplan als Wochenansicht – Kalenderwoche mit Datum, Ferien und freien Tagen, eigene Klassenarbeiten hervorgehoben.
   Reiter „Woche“ (Standard) und „Einrichten“ (bisheriger Stundenplan). Drucken: diese Woche oder mehrere Wochen, je Woche eine Seite (A4 quer). */
(()=>{
 const DAYS=['Mo','Di','Mi','Do','Fr','Sa','So'],LONG=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag'];
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const monday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
 const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
 const kw=d=>{const x=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=x.getUTCDay()||7;x.setUTCDate(x.getUTCDate()+4-n);const y=new Date(Date.UTC(x.getUTCFullYear(),0,1));return Math.ceil(((x-y)/864e5+1)/7)};
 const dm=d=>String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.';
 const roomTxt=r=>r?(/^raum\b/i.test(r)?r:'Raum '+r):'';
 const notes=()=>{try{return document.getElementById('view-noten')?.contentWindow||null}catch{return null}};
 const kaAll=()=>{try{return notes()?.classroomKaAll?.()||[]}catch{return []}};
 const I=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
 const IC={plus:'<path d="M12 5v14M5 12h14"/>',ka:'<path d="M9 3h6l1 2h3v16H5V5h3z"/><path d="M9 12l2 2 4-4"/>',pr:'<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',l:'<path d="M15 6l-6 6 6 6"/>',r:'<path d="M9 6l6 6-6 6"/>'};

 /* 1.642: Vertretungen und Ausfälle (Plus-/Minus-Konto). Gespeichert in notenrechner-vertretung-v1 (reist im Backup mit):
    [{id,date,from,to,n,sign:+1|-1,label,cls,note}] – from/to = Stundenindex (0 = 1. Stunde). */
 const val=e=>e.nominus||e.zero?0:e.sign*e.n,NMK='classroom-vk-nominus-v1',nmGet=()=>{try{return JSON.parse(localStorage.getItem(NMK)||'{}')||{}}catch{return {}}},nmSet=(l,v)=>{try{const o=nmGet();o[String(l).trim().toLowerCase()]=!!v;localStorage.setItem(NMK,JSON.stringify(o))}catch{}};
 const VK='notenrechner-vertretung-v1',vget=()=>{try{const v=JSON.parse(localStorage.getItem(VK)||'[]');return Array.isArray(v)?v:[]}catch{return []}},vput=v=>{try{localStorage.setItem(VK,JSON.stringify(v.sort((a,b)=>a.date.localeCompare(b.date)||a.from-b.from)))}catch{}};
 const vid=()=>'v'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 const sgn=n=>(n>0?'+':n<0?'−':'±')+Math.abs(n).toLocaleString('de-DE');
 const stdTxt=e=>e.allday?(e.endDate?'mehrtägig':'ganzer Tag'):(e.from+1)+'.'+(e.to>e.from?'/'+(e.to+1)+'.':'')+' Std.';
 const PLUS=['Vertretung','Klausuraufsicht','Zusätzlich','Mehrarbeit'],MINUS=['Entfall','Ausfall'];
 /* Schuljahr/Halbjahr eines Datums (1. Halbjahr Aug–Jan, 2. Halbjahr Feb–Jul) */
 const syOf=ds=>{const y=+ds.slice(0,4),m=+ds.slice(5,7);const a=m>=8?y:y-1;return {sy:a+'/'+String(a+1).slice(2),half:m>=8||m===1?1:2}};
 /* eine Woche als Daten: je Tag Blöcke (gleiche Klasse in Folge = ein Block), Ferien, Klassenarbeiten */
 function weekData(mon){const meta=window.classroomTimetableMeta?.()||{labels:new Map(),color:()=>null},KA=kaAll(),days=[];let slots=[],week='';
  for(let w=0;w<5;w++){const d=add(mon,w),P=window.classroomTimetableFor?.(d,{raw:true})||{slots:[],days:{}};slots=P.slots||slots;if(w===0)week=P.week||'';const cells=P.days?.[String(w+1)]||{},ds=iso(d);
   const kas=KA.filter(k=>k.date===ds),used=new Set(),blocks=[];let cur=null;
   for(const i of slots.keys()){const c=cells[i];const ref=c?.ref||'';if(ref&&cur&&cur.ref===ref&&(cur.room||'')===(c.room||'')&&cur.end===i-1){cur.end=i;continue}cur=ref?{ref,room:c.room||'',start:i,end:i}:null;if(cur)blocks.push(cur)}
   for(const b of blocks){const k=kas.find(k=>k.ref===b.ref&&!used.has(k));if(k){b.ka=k;used.add(k)}b.label=meta.labels.get(b.ref)||b.ref;b.col=meta.color(b.ref)||['#eef3fa','#24364f']}
   const AL=vget(),E=AL.filter(e=>e.date===ds&&!e.allday),trips=AL.filter(e=>e.allday&&e.date<=ds&&(e.endDate||e.date)>=ds);
   /* Teilweise ausgefallen oder verlegt (z. B. nur eine Stunde einer Doppelstunde): Block an den Grenzen teilen */
   for(const e of E.filter(e=>e.sign<=0))for(let j=blocks.length-1;j>=0;j--){const b=blocks[j];if(e.to<b.start||e.from>b.end||(e.from<=b.start&&e.to>=b.end))continue;const cuts=[b.start,Math.max(b.start,e.from),Math.min(b.end,e.to)+1,b.end+1].filter((v,i,a)=>a.indexOf(v)===i).sort((x,y)=>x-y);const parts=[];for(let k=0;k<cuts.length-1;k++)if(cuts[k]<cuts[k+1])parts.push({...b,start:cuts[k],end:cuts[k+1]-1});blocks.splice(j,1,...parts)}
   for(const b of blocks){const off=E.find(e=>e.sign<=0&&e.from<=b.end&&e.to>=b.start);if(off)b.off=off}
   /* verlegte Stunden erscheinen am neuen Platz (nur dieses eine Mal) */
   const moved=AL.filter(e=>e.kind==='move'&&e.toDate===ds).map(e=>({id:e.id,from:e.toFrom,to:e.toFrom+(e.to-e.from),label:e.lab||e.cls||'Verlegt',ref:e.ref,room:e.room||'',src:e}));
   const plus=E.filter(e=>e.sign>0),minusFree=E.filter(e=>e.sign<0&&!blocks.some(b=>b.off===e));
   days.push({d,ds,blocks,holiday:P.holiday||null,extra:kas.filter(k=>!used.has(k)),plus,minusFree,moved,trips})}
  return {mon,slots,week,days}}

 function gridHtml(W,printing){const today=iso(new Date()),n=W.slots.length||8;
  /* 1.664: auch reine Ferienwochen mit Tagesspalten (wie einzelne Ferientage) */
  let h='<div class="wk-grid" style="grid-template-rows:auto repeat('+n+',minmax('+(printing?'var(--wk-rh,15mm)':'52px')+',auto))"><div class="wk-h"></div>';
  W.days.forEach((x,w)=>{h+='<div class="wk-h'+(x.ds===today&&!printing?' now':'')+(x.holiday?' hol':'')+'" style="grid-column:'+(w+2)+'"><b>'+LONG[w]+'</b><span>'+dm(x.d)+'</span>'+(x.trips||[]).map(t=>{const s0=t.date===x.ds||w===0,e0=(t.endDate||t.date)===x.ds||w===4;return '<button type="button" class="wk-vk wk-trip'+(s0?' s':'')+(e0?' e':'')+'" data-vk="'+t.id+'" title="'+esc(t.label+(t.cls?' '+t.cls:'')+(t.note?' · '+t.note:''))+'">'+(s0?esc(t.label)+(t.cls?' '+esc(t.cls):'')+(t.date===x.ds?' · '+sgn(val(t)):''):'&nbsp;')+'</button>'}).join('')+x.extra.map(k=>'<button type="button" class="wk-xk" data-ka="'+esc(k.ref)+'|'+esc(k.gid)+'">'+I(IC.ka)+esc(k.label)+' · '+esc(k.cls)+'</button>').join('')+'</div>'});
  W.slots.forEach((s,i)=>{h+='<div class="wk-t" style="grid-row:'+(i+2)+'"><b>'+(i+1)+'.</b><span>'+esc(s.start||'')+'–'+esc(s.end||'')+'</span></div>'});
  W.days.forEach((x,w)=>{const col=w+2;
   if(x.holiday){h+='<div class="wk-hol" style="grid-column:'+col+';grid-row:2/span '+n+'"><span>'+esc(x.holiday)+'</span></div>';return}
   const occ=new Set(),inBlock=new Set();for(const b of x.blocks){for(let i=b.start;i<=b.end;i++)occ.add(i);const k=b.ka,len=b.end-b.start+1,vin=x.plus.filter(e=>e.from<=b.end&&e.to>=b.start);vin.forEach(e=>inBlock.add(e));
    h+='<button type="button" data-les="'+x.ds+'|'+b.start+'|'+b.end+'|'+esc(b.ref)+'|'+(k?esc(k.ref)+'§'+esc(k.gid):'')+'" class="wk-b'+(k?' ka':'')+(b.off?' off':'')+(x.ds===today&&!printing?' now':'')+'" style="grid-column:'+col+';grid-row:'+(b.start+2)+'/span '+len+';--bg:'+b.col[0]+';--fg:'+b.col[1]+'">'
     +'<b>'+esc(b.label)+'</b><small>'+[len>1?(len===2?'Doppelstunde':len+' Std'):'',esc(roomTxt(b.room))].filter(Boolean).join(' · ')+'</small>'
     +(b.off?'<span class="wk-offt">'+(b.off.kind==='move'?'verlegt → '+DAYS[(new Date(b.off.toDate+'T12:00:00').getDay()+6)%7]+' '+dm(new Date(b.off.toDate+'T12:00:00'))+' '+(b.off.toFrom+1)+'.':esc(b.off.label||'Entfall')+(b.off.note?' · '+esc(b.off.note):'')+' · '+(b.off.nominus?'ohne Minus':sgn(-b.off.n)))+'</span>':'')
     +(k?'<span class="wk-ka">'+I(IC.ka)+esc(k.label)+(k.topic?' · '+esc(k.topic):'')+'</span>':'')
     +vin.map(e=>'<span class="wk-vk" data-vk="'+e.id+'" title="Antippen zum Bearbeiten">'+esc(e.label)+(e.cls?' '+esc(e.cls):'')+(e.room?' · R '+esc(e.room):'')+' · '+sgn(val(e))+'</span>').join('')+'</button>'}
   for(const e of x.plus){if(inBlock.has(e))continue;for(let i=e.from;i<=e.to;i++)occ.add(i);h+='<button type="button" data-vk="'+e.id+'" class="wk-v" style="grid-column:'+col+';grid-row:'+(e.from+2)+'/span '+(e.to-e.from+1)+'"><b>'+esc(e.label)+(e.cls?' · '+esc(e.cls):'')+'</b><small>'+[e.room?'Raum '+esc(e.room):'',esc(e.note),sgn(val(e))+' Std.'+(e.zero?' (Exkursion)':'')].filter(Boolean).join(' · ')+'</small></button>'}
   for(const mv of x.moved){for(let i=mv.from;i<=mv.to;i++)occ.add(i);const sd=new Date(mv.src.date+'T12:00:00'),col2=(window.classroomTimetableMeta?.()?.color(mv.ref))||['#eef3fa','#24364f'];h+='<button type="button" data-vk="'+mv.id+'" class="wk-b wk-mv" style="grid-column:'+col+';grid-row:'+(mv.from+2)+'/span '+(mv.to-mv.from+1)+';--bg:'+col2[0]+';--fg:'+col2[1]+'"><b>'+esc(mv.label)+'</b><small>'+esc(roomTxt(mv.room))+'</small><span class="wk-mvt">verlegt von '+DAYS[(sd.getDay()+6)%7]+' '+dm(sd)+' '+(mv.src.from+1)+'.</span></button>'}
   for(const e of x.minusFree){for(let i=e.from;i<=e.to;i++)occ.add(i);h+='<button type="button" data-vk="'+e.id+'" class="wk-b off wk-mf" style="grid-column:'+col+';grid-row:'+(e.from+2)+'/span '+(e.to-e.from+1)+';--bg:#f1f3f6;--fg:#46566c"><b>'+esc(e.label)+(e.cls?' · '+esc(e.cls):'')+'</b><span class="wk-offt">'+[esc(e.note),sgn(-e.n)].filter(Boolean).join(' · ')+'</span></button>'}
   for(const i of W.slots.keys())if(!occ.has(i))h+='<button type="button" data-free="'+x.ds+'|'+i+'" class="wk-e" style="grid-column:'+col+';grid-row:'+(i+2)+'" aria-label="'+LONG[w]+', '+(i+1)+'. Stunde – Vertretung eintragen"></button>'});
  return h+'</div>'}
 const title=W=>'KW '+kw(W.mon)+' · '+dm(W.mon)+(W.mon.getFullYear()!==add(W.mon,4).getFullYear()?W.mon.getFullYear():'')+'–'+dm(add(W.mon,4))+add(W.mon,4).getFullYear();

 let cur=monday(new Date()),dlg=null;
 function render(){if(!dlg)return;const W=weekData(cur),isNow=iso(cur)===iso(monday(new Date()));
  dlg.querySelector('.wk-nav b').textContent=title(W);dlg.querySelector('.wk-ab').textContent=W.week?W.week+'-Woche':'';dlg.querySelector('.wk-ab').hidden=!W.week;
  dlg.querySelector('.wk-today').disabled=isNow;{const V=(window.classroomTimetableVersions?.()||[]).filter(v=>v.from),ws=iso(cur),we=iso(add(cur,6)),hit=V.find(v=>v.from>=ws&&v.from<=we),vb=dlg.querySelector('.wk-ver');vb.hidden=!hit;if(hit)vb.textContent='Neuer Stundenplan ab '+dm(new Date(hit.from+'T12:00:00'))}dlg.querySelector('.wk-body').innerHTML=gridHtml(W,false)+'<p class="wk-legend"><span class="wk-lk">'+I(IC.ka)+'</span>Klassenarbeit · <span class="wk-lv"></span>Vertretung (+) · <span class="wk-lo"></span>Entfall (−) · Stunde antippen: Entfall oder Klassenarbeit, freies Feld: Vertretung eintragen</p>'}
 function open(at){if(!dlg){dlg=document.createElement('dialog');dlg.className='wk-dialog';
   dlg.innerHTML='<div class="wk-hd"><h2>Stundenplan</h2><div class="wk-tabs" role="tablist"><button type="button" class="on" role="tab" aria-selected="true">Woche</button><button type="button" role="tab" class="wk-kt">Konto</button><button type="button" role="tab" class="wk-edit">Einrichten</button></div><button type="button" class="wk-x" aria-label="Schließen">'+I(IC.x)+'</button></div>'
    +'<div class="wk-nav"><button type="button" class="wk-prev" aria-label="Vorige Woche">'+I(IC.l)+'</button><b></b><button type="button" class="wk-next" aria-label="Nächste Woche">'+I(IC.r)+'</button><span class="wk-ab" hidden></span><span class="wk-ver" hidden></span><button type="button" class="wk-today">Heute</button><button type="button" class="wk-rb" title="Wochenrückblick für die angezeigte Woche">Rückblick</button><span class="wk-sp"></span><button type="button" class="wk-new" title="Eintrag, Fahrt oder Termin hinzufügen" aria-label="Hinzufügen">'+I(IC.plus)+'</button><button type="button" class="wk-pr" title="Drucken (⌘/Strg+P)" aria-label="Drucken">'+I(IC.pr)+'</button></div><div class="wk-body"></div><div class="wk-konto" hidden></div>';
   document.body.append(dlg);
   dlg.querySelector('.wk-x').onclick=()=>dlg.close();
   dlg.querySelector('.wk-prev').onclick=()=>{cur=add(cur,-7);render()};dlg.querySelector('.wk-next').onclick=()=>{cur=add(cur,7);render()};dlg.querySelector('.wk-today').onclick=()=>{cur=monday(new Date());render()};dlg.querySelector('.wk-rb').onclick=()=>rueckblick();dlg.querySelector('.wk-new').onclick=e=>{const t=iso(new Date()),a=iso(cur),b=iso(add(cur,4));plusMenu(e.currentTarget,t>=a&&t<=b?t:a,false)};
   dlg.querySelector('.wk-edit').onclick=()=>{dlg.close();window.classroomOpenTimetableEditor?.()};
   dlg.querySelector('.wk-pr').onclick=e=>printMenu(e.currentTarget);
   const tabs=dlg.querySelectorAll('.wk-tabs button');tabs[0].onclick=()=>showTab('w');dlg.querySelector('.wk-kt').onclick=()=>showTab('k');
   dlg.addEventListener('click',e=>{if(e.target.closest('.wk-konto'))return;const b=e.target.closest('[data-ka]');if(b){const [ref,gid]=b.dataset.ka.split('|');return openKa(ref,gid)}
    {const v=e.target.closest('.wk-vk[data-vk]');if(v){const x=vget().find(z=>z.id===v.dataset.vk);if(x)return (x.kind==='move'?moveDlg:entryDlg)(x)}}
    const l=e.target.closest('[data-les]');if(l)return lessonMenu(l);const f=e.target.closest('[data-free]');if(f){const [ds,i]=f.dataset.free.split('|');return entryDlg({date:ds,from:+i,to:+i,sign:1,label:'Vertretung'})}
    const v=e.target.closest('[data-vk]');if(v){const x=vget().find(z=>z.id===v.dataset.vk);if(x)(x.kind==='move'?moveDlg:entryDlg)(x)}});
   /* 1.644: Pfeiltasten ← → blättern die Woche – auch wenn gerade ein Reiter oder Knopf den Fokus hat (nicht in Eingabefeldern) */
   dlg.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;if(e.metaKey||e.ctrlKey||e.altKey)return;if(dlg.querySelector('.wk-body').hidden)return;if(e.target.closest('input,select,textarea,.vk-dlg,.vk-menu'))return;e.preventDefault();e.stopPropagation();cur=add(cur,e.key==='ArrowRight'?7:-7);render()},true);
   dlg.querySelectorAll('.wk-tabs button').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{try{b.blur();dlg.focus({preventScroll:true})}catch{}},0)));if(!dlg.hasAttribute('tabindex'))dlg.tabIndex=-1;
   let x0=null;dlg.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});dlg.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>70){cur=add(cur,dx<0?7:-7);render()}});}
  cur=monday(at?new Date(at+'T12:00:00'):new Date());showTab('w');if(!dlg.open)dlg.showModal()}
 /* 1.654: Enter in einem Eingabefeld eines kleinen Fensters (Eintrag, Verlegen, Gibt es erst ab …) = Speichern */
 document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.shiftKey||e.altKey||e.isComposing)return;const t=e.target,q=t?.closest?.('dialog.vk-dlg[open]');if(!q||!t.matches('input,select'))return;const ok=q.querySelector('.vk-ok');if(!ok||ok.disabled)return;e.preventDefault();ok.click()},true);
 /* 1.651: Drucken – kleines Menü: wie viele Wochen ab der angezeigten */
 let lastN=1,pOrient=(()=>{try{return localStorage.getItem('classroom-wk-print-orient-v1')||'hoch'}catch{return 'hoch'}})();
 function printMenu(btn){const old=dlg.querySelector('.vk-menu.wk-pmenu');if(old){old.remove();btn.classList.remove('on');return}document.querySelector('.vk-menu')?.remove();const m=document.createElement('div');m.className='vk-menu wk-pmenu';m._b=btn;m._a=btn;
  const pages=n=>pOrient==='quer'?n:Math.ceil(n/2);m.innerHTML='<b>Drucken ab KW '+kw(cur)+'</b><div class="vk-seg wk-ori"><button type="button" data-o="hoch"'+(pOrient!=='quer'?' class="on"':'')+'>Hochformat</button><button type="button" data-o="quer"'+(pOrient==='quer'?' class="on"':'')+'>Querformat</button></div>'+[1,2,4,6,8].map(n=>'<button type="button" data-n="'+n+'"'+(n===lastN?' class="cur"':'')+'>'+(n===1?'Diese Woche':n+' Wochen')+'<small>'+(n===1?dm(cur)+'–'+dm(add(cur,4)):'bis '+dm(add(cur,7*(n-1)+4)))+' · '+pages(n)+(pages(n)===1?' Seite':' Seiten')+'</small></button>').join('');
  dlg.append(m);btn.classList.add('on');const r=btn.getBoundingClientRect(),R=dlg.getBoundingClientRect();m.style.width='280px';m.style.left=Math.max(8,r.right-R.left-280)+'px';m.style.top=(r.bottom-R.top+dlg.scrollTop+6)+'px';
  m.onclick=e=>{const o=e.target.closest('[data-o]');if(o){pOrient=o.dataset.o;try{localStorage.setItem('classroom-wk-print-orient-v1',pOrient)}catch{}m.remove();btn.classList.remove('on');printMenu(btn);return}const b=e.target.closest('[data-n]');if(!b)return;lastN=+b.dataset.n;m.remove();btn.classList.remove('on');printWeeks(lastN)}}
 function openKa(ref,gid){dlg.close();try{window.selectView?.('noten')}catch{}setTimeout(()=>{try{notes()?.classroomOpenKa?.(ref,gid)}catch{}},200)}
 function showTab(t){if(!dlg)return;dlg.classList.toggle('wk-kmode',t==='k');if(t==='k')kScroll={key:'',top:null};const T=dlg.querySelectorAll('.wk-tabs button');T[0].classList.toggle('on',t==='w');T[1].classList.toggle('on',t==='k');dlg.querySelector('.wk-nav').style.display=t==='w'?'':'none';dlg.querySelector('.wk-body').hidden=t!=='w';dlg.querySelector('.wk-konto').hidden=t!=='k';if(t==='w')render();else konto()}
 /* kleines Menü an einer Stunde */
 function lessonMenu(el){document.querySelector('.vk-menu')?.remove();const [ds,a,b,ref,ka]=el.dataset.les.split('|'),from=+a,to=+b,off=vget().find(e=>e.date===ds&&e.sign<=0&&e.from<=to&&e.to>=from);
  const m=document.createElement('div');m.className='vk-menu';const lab=el.querySelector('b')?.textContent||'';
  m.innerHTML='<b>'+esc(lab)+'</b>'+(ka?'<button type="button" data-m="ka">'+I(IC.ka)+'Klassenarbeit öffnen</button>':'')+(off?'<button type="button" data-m="edit">'+(off?.kind==='move'?'Verlegung bearbeiten …':'Entfall bearbeiten …')+'</button><button type="button" data-m="undo" class="red">'+(off?.kind==='move'?'Verlegung zurücknehmen':'Entfall zurücknehmen')+'</button>':'<button type="button" data-m="off">Fällt aus …</button>')+(off?'':'<button type="button" data-m="move">Verlegen …</button>')+vget().filter(z=>z.date===ds&&z.sign>0&&z.from<=to&&z.to>=from).map(z=>'<button type="button" data-m="vk" data-id="'+z.id+'">'+esc(z.label)+(z.cls?' '+esc(z.cls):'')+' bearbeiten …</button>').join('')+'<button type="button" data-m="plus">Vertretung/Aufsicht in dieser Stunde …</button>'+(ref?'<button type="button" data-m="start">Gibt es erst ab …</button>':'');
  m._a=el;dlg.append(m);const r=el.getBoundingClientRect(),R=dlg.getBoundingClientRect();m.style.left=Math.min(r.left-R.left,R.width-260)+'px';m.style.top=(r.bottom-R.top+dlg.scrollTop+4)+'px';
  const close=()=>{m.remove();document.removeEventListener('pointerdown',out,true)},out=e=>{if(!m.contains(e.target))close()};setTimeout(()=>document.addEventListener('pointerdown',out,true),0);
  m.onclick=e=>{const c=e.target.closest('[data-m]')?.dataset.m;if(!c)return;close();if(c==='vk'){const z=vget().find(y=>y.id===e.target.closest('[data-m]').dataset.id);if(z)return entryDlg(z)}if(c==='ka'){const [r2,g]=ka.split('§');return openKa(r2,g)}
   if(c==='off')return entryDlg({date:ds,from,to,sign:-1,label:'Entfall',cls:lab.split(' · ').pop()});if(c==='edit')return off.kind==='move'?moveDlg(off):entryDlg(off);if(c==='move')return moveDlg({date:ds,from,to,ref,lab,room:''});if(c==='undo'){vput(vget().filter(x=>x!==off&&x.id!==off.id));render()}if(c==='plus')return entryDlg({date:ds,from,to:from,sign:1,label:'Klausuraufsicht'});if(c==='start')return startDlg(ds,from,to,ref,lab)}}
 function startDlg(ds,from,to,ref,lab){const q=document.createElement('dialog');q.className='vk-dlg';const d0=iso(monday(new Date(ds+'T12:00:00'))),w=(new Date(ds+'T12:00:00').getDay()+6)%7;
  q.innerHTML='<h3>Stunde gibt es erst ab …</h3><p class="vk-sum"><b>'+esc(lab)+'</b> · '+LONG[w]+' '+(from+1)+'.'+(to>from?'–'+(to+1)+'.':'')+' Stunde</p><label>Ab Datum<input type="date" class="vk-d" value="'+d0+'"></label><p class="vk-sum">In allen Wochen vor diesem Datum wird die Stunde aus dem Stundenplan entfernt – auch in älteren Fassungen. Ab dem Datum bleibt sie wie eingetragen.</p><div class="vk-a"><span></span><button type="button" class="vk-c0">Abbrechen</button><button type="button" class="vk-ok">Übernehmen</button></div>';
  dlg.append(q);q.querySelector('.vk-c0').onclick=()=>{q.close();q.remove()};q.querySelector('.vk-ok').onclick=()=>{const d=q.querySelector('.vk-d').value;if(!d)return;const n=window.classroomTimetableStartLesson?.(w,from,to,ref,d)||0;q.close();q.remove();render();try{window.classroomToast?.(n?lab+' steht jetzt erst ab '+dm(new Date(d+'T12:00:00'))+new Date(d+'T12:00:00').getFullYear()+' im Stundenplan.':'In den Wochen davor stand diese Stunde nicht im Plan – nichts geändert.')}catch{}};q.showModal()}
 /* Eintrag anlegen/bearbeiten */
 /* 1.658: dritter Modus „Fahrt“ – Klassen-/Ski-/Studienfahrt (+1 je Tag, änderbar), Tagesexkursion (±0). Eigener Unterricht in der Zeit
    wird auf Wunsch als „Entfall ohne Minus“ eingetragen (Kind-Einträge mit of=Fahrt-ID, in der Liste ausgeblendet). */
 const TRIPS=['Klassenfahrt','Skifahrt','Studienfahrt','Austausch','Tagesexkursion','SchiLf','Fortbildung','Eigene Angabe'],EXK='Tagesexkursion',ZERO=['Tagesexkursion','SchiLf','Fortbildung'],ONE=['Tagesexkursion','SchiLf'];
 const exkOn=(V,ds)=>V.find(z=>ZERO.includes(z.trip)&&z.date<=ds&&(z.endDate||z.date)>=ds);
 const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
 function tripLessons(e,V){const out=[],meta=window.classroomTimetableMeta?.()||{labels:new Map()},end=e.endDate||e.date;
  for(let d=new Date(e.date+'T12:00:00');iso(d)<=end;d=add(d,1)){const w=(d.getDay()+6)%7,ds=iso(d);if(w>4||window.classroomHoliday?.(d))continue;const P=window.classroomTimetableFor?.(d,{raw:true,noHoliday:true});const cells=P?.days?.[String(w+1)]||{};
   const busy=i=>V.some(z=>z.date===ds&&!z.allday&&z.of!==e.id&&(z.sign<0||z.kind==='move')&&z.from<=i&&z.to>=i);let cur=null;
   for(const i of Object.keys(cells).map(Number).sort((a,b)=>a-b)){const ref=cells[i]?.ref;if(!ref||busy(i)){cur=null;continue}if(cur&&cur.ref===ref&&cur.to===i-1){cur.to=i;cur.n++;continue}
    cur={id:vid(),date:ds,from:i,to:i,n:1,sign:-1,nominus:true,label:'Entfall',cls:meta.labels.get(ref)||'',note:e.label+(e.cls?' '+e.cls:'')+(e.note?' · '+e.note:''),of:e.id,ref};out.push(cur)}}
  return out}
 function entryDlg(x){const slots=(window.classroomTimetableFor?.(new Date(x.date+'T12:00:00'))?.slots)||[];const n=Math.max(slots.length,8,x.to+1),isNew=!x.id;
  const q=document.createElement('dialog');q.className='vk-dlg';const opt=(v)=>Array.from({length:n},(_,i)=>'<option value="'+i+'"'+(i===v?' selected':'')+'>'+(i+1)+'. Stunde</option>').join('');
  let mode=x.allday||x.trip?'f':x.sign<0?'m':'p';const tt=x.trip||(x.allday?(TRIPS.includes(x.label)?x.label:'Eigene Angabe'):'Klassenfahrt');
  q.innerHTML='<h3>'+(isNew?(x.sign<0?'Stunde fällt aus':'Vertretung eintragen'):'Eintrag bearbeiten')+'</h3>'
   +'<div class="vk-seg vk-mode"><button type="button" data-s="p">+ Plusstunde</button><button type="button" data-s="m">− Minusstunde</button><button type="button" data-s="f">Fahrt/Termin</button></div>'
   +'<div class="vk-seg vk-nmseg"><button type="button" data-nm="0">zählt als Minusstunde</button><button type="button" data-nm="1">ohne Minusstunde</button></div>'
   +'<label class="vk-tf">Art<select class="vk-ft">'+TRIPS.map(t=>'<option'+(t===tt?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'
   +'<div class="vk-2 vk-dd"><label><span class="vk-dl">Datum</span><input type="date" class="vk-d" value="'+esc(x.date)+'"></label><label class="vk-tf vk-bisl">bis<input type="date" class="vk-d2" value="'+esc(x.endDate||x.date)+'"></label></div>'
   +'<div class="vk-2 vk-ls"><label>von<select class="vk-f">'+opt(x.from)+'</select></label><label>bis<select class="vk-t">'+opt(x.to)+'</select></label></div>'
   +'<label class="vk-lab">Art<input class="vk-l" list="vkArt" value="'+esc(x.allday&&TRIPS.includes(x.label)?'':x.label||'')+'"><datalist id="vkArt">'+[...PLUS,...MINUS,'Tablet-Einführung'].map(a=>'<option value="'+a+'">').join('')+'</datalist></label>'
   +'<div class="vk-2"><label>Klasse<input class="vk-c" value="'+esc(x.cls||'')+'" placeholder="z. B. 7x"></label><label class="vk-rl">Raum<input class="vk-r" value="'+esc(x.room||'')+'" placeholder="optional"></label><label class="vk-tf">Plusstunden<input type="number" min="0" max="60" class="vk-hn" value="'+(x.allday?x.n:1)+'"></label></div>'
   +'<label><span class="vk-nl">Notiz / Grund</span><input class="vk-n" value="'+esc(x.note||'')+'" placeholder="optional"></label>'
   +'<label class="vk-tf vk-chk"><input type="checkbox" class="vk-ent"'+(x.ent===false?'':' checked')+'><span>Meinen Unterricht in dieser Zeit als Entfall ohne Minus eintragen</span></label>'
   +'<p class="vk-sum"></p><div class="vk-a">'+(isNew?'':'<button type="button" class="vk-del">Löschen</button>')+'<span></span><button type="button" class="vk-c0">Abbrechen</button><button type="button" class="vk-ok">Speichern</button></div>';
  dlg.append(q);let nmTouched=!isNew,hTouched=!isNew&&mode==='f';const $=s=>q.querySelector(s);const lab0=()=>($('.vk-n').value.trim()||$('.vk-l').value.trim()).toLowerCase();let nm=isNew?!!nmGet()[lab0()]:!!x.nominus;
  const sign=()=>mode==='m'?-1:1;
  const upd=()=>{const f=+$('.vk-f').value,t=Math.max(f,+$('.vk-t').value),ft=$('.vk-ft').value,trip=mode==='f',exk=ZERO.includes(ft),one=ONE.includes(ft);q.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===mode));if(isNew)$('h3').textContent=trip?'Fahrt oder Termin eintragen':mode==='m'?'Stunde fällt aus':'Vertretung eintragen';
   $('.vk-nmseg').hidden=mode!=='m';q.querySelectorAll('.vk-tf').forEach(el=>el.hidden=!trip);$('.vk-ls').hidden=trip;$('.vk-rl').hidden=trip;$('.vk-lab').hidden=trip&&ft!=='Eigene Angabe';$('.vk-bisl').hidden=!trip||one;$('.vk-dl').textContent=trip&&!one?'von':'Datum';$('.vk-nl').textContent=trip?'Ziel / Notiz':'Notiz / Grund';
   q.querySelectorAll('[data-nm]').forEach(b=>b.classList.toggle('on',(b.dataset.nm==='1')===nm));
   if(trip){const a=$('.vk-d').value;let b=one?a:$('.vk-d2').value;if(a&&(!b||b<a)){b=a;$('.vk-d2').value=a}const days=a?dayDiff(a,b)+1:1;if(!hTouched)$('.vk-hn').value=exk?0:days;const h=Math.max(0,+$('.vk-hn').value||0);
    const V=vget(),ex=exk?V.filter(z=>z.date===a&&z.sign>0&&!z.allday&&!z.of&&!z.zero&&z.id!==x.id).length:0;
    $('.vk-sum').textContent=(exk?ft+' – zählt ±0 im Konto.':days+(days===1?' Tag':' Tage')+' · zählt '+sgn(h)+' Stunde'+(h===1?'':'n')+' im Konto.')+($('.vk-ent').checked?' Dein Unterricht in dieser Zeit wird als Entfall ohne Minus eingetragen.':'')+(ex?' '+ex+(ex===1?' Vertretung':' Vertretungen')+' an diesem Tag zählt dann ebenfalls ±0.':'');return}
   const nn=t-f+1,ek=mode==='p'&&exkOn(vget(),$('.vk-d').value);$('.vk-sum').textContent=mode==='m'&&nm?'Die Stunde fällt aus, zählt aber nicht im Konto (±0).':ek?'An diesem Tag ist eine Tagesexkursion – die Vertretung zählt ±0.':'Zählt '+sgn(sign()*nn)+' Stunde'+(nn>1?'n':'')+' im Konto.'};upd();
  q.querySelectorAll('[data-nm]').forEach(b=>b.onclick=()=>{nm=b.dataset.nm==='1';nmTouched=true;upd()});for(const c of ['.vk-l','.vk-n'])$(c).addEventListener('input',()=>{if(!nmTouched){nm=!!nmGet()[lab0()];upd()}});
  q.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{mode=b.dataset.s;const l=$('.vk-l');if(mode==='m'&&PLUS.includes(l.value))l.value='Entfall';if(mode==='p'&&MINUS.includes(l.value))l.value='Vertretung';upd()});
  for(const c of ['.vk-f','.vk-t','.vk-ft','.vk-d','.vk-d2','.vk-ent'])$(c).addEventListener('change',()=>{if(c==='.vk-ft')hTouched=false;upd()});$('.vk-d').addEventListener('input',upd);$('.vk-hn').addEventListener('input',()=>{hTouched=true;upd()});
  const fin=()=>{q.close();q.remove();if(!dlg.querySelector('.wk-konto').hidden)konto();else render()};
  $('.vk-c0').onclick=()=>{q.close();q.remove()};$('.vk-del')?.addEventListener('click',()=>{vput(vget().filter(z=>z.id!==x.id&&z.of!==x.id));fin()});
  $('.vk-ok').onclick=()=>{const d=$('.vk-d').value;if(!d)return;const id=x.id||vid();let V=vget().filter(z=>z.id!==id);
   if(mode==='f'){const ft=$('.vk-ft').value,exk=ZERO.includes(ft),b=ONE.includes(ft)?d:($('.vk-d2').value>d?$('.vk-d2').value:d);
    const e={id,date:d,from:0,to:0,n:Math.max(0,+$('.vk-hn').value||0),sign:1,allday:true,trip:ft,label:ft==='Eigene Angabe'?($('.vk-l').value.trim()||'Fahrt'):ft,cls:$('.vk-c').value.trim(),note:$('.vk-n').value.trim(),ent:$('.vk-ent').checked};
    if(b>d)e.endDate=b;if(exk)e.n=0;for(const k of ['src','imp'])if(x[k]!=null)e[k]=x[k];
    V=V.filter(z=>z.of!==id);if(exk)V.forEach(z=>{if(z.date===d&&z.sign>0&&!z.allday&&!z.of)z.zero=true});if(e.ent)V.push(...tripLessons(e,V));vput([...V,e]);fin();return}
   const f=+$('.vk-f').value,t=Math.max(f,+$('.vk-t').value),s=sign();const e={id,date:d,from:f,to:t,n:t-f+1,sign:s,label:$('.vk-l').value.trim()||(s<0?'Entfall':'Vertretung'),cls:$('.vk-c').value.trim(),note:$('.vk-n').value.trim()};{const r=$('.vk-r').value.trim();if(r)e.room=r}
   for(const k of ['src','imp','of','ref'])if(x[k]!=null)e[k]=x[k];if(s<0&&nm)e.nominus=true;if(s<0)nmSet(e.note||e.label,nm);if(s>0&&exkOn(V,d))e.zero=true;
   if(x.allday)V=V.filter(z=>z.of!==id);vput([...V,e]);fin()};
  q.showModal()}
 /* Stunde(n) verlegen – zählt im Konto nicht (±0), erscheint aber in der Liste */
 function moveDlg(x){const isNew=!x.id,slots=(window.classroomTimetableFor?.(new Date(x.date+'T12:00:00'))?.slots)||[],n=Math.max(slots.length,8);const q=document.createElement('dialog');q.className='vk-dlg';
  const opt=v=>Array.from({length:n},(_,i)=>'<option value="'+i+'"'+(i===v?' selected':'')+'>'+(i+1)+'. Stunde</option>').join('');const de=ds=>{const d=new Date(ds+'T12:00:00');return LONG[(d.getDay()+6)%7]+', '+dm(d)};
  const bF=x.bFrom??x.from,bT=x.bTo??x.to;
  q.innerHTML='<h3>'+(isNew?'Stunde verlegen':'Verlegung bearbeiten')+'</h3><p class="vk-sum"><b>'+esc(x.lab||x.cls||'')+'</b> · '+de(x.date)+'</p>'
   +(bT>bF?'<label>Welche Stunden?<select class="mv-w"><option value="all"'+(x.from===bF&&x.to===bT?' selected':'')+'>ganze '+(bT-bF===1?'Doppelstunde':'Block')+' ('+(bF+1)+'.–'+(bT+1)+'.)</option>'+Array.from({length:bT-bF+1},(_,k)=>bF+k).map(i=>'<option value="'+i+'"'+(x.from===i&&x.to===i?' selected':'')+'>nur die '+(i+1)+'. Stunde</option>').join('')+'</select></label>':'')
   +'<div class="vk-2"><label>Neuer Tag<input type="date" class="mv-d" value="'+esc(x.toDate||x.date)+'"></label><label>ab<select class="mv-f">'+opt(x.toFrom??x.from)+'</select></label></div>'
   +'<label>Raum (optional)<input class="mv-r" value="'+esc(x.room||'')+'"></label><p class="vk-sum">Zählt nicht im Konto (±0) – erscheint dort aber zur Übersicht.</p>'
   +'<div class="vk-a">'+(isNew?'':'<button type="button" class="vk-del">Zurücknehmen</button>')+'<span></span><button type="button" class="vk-c0">Abbrechen</button><button type="button" class="vk-ok">Verlegen</button></div>';
  dlg.append(q);const fin=()=>{q.close();q.remove();if(!dlg.querySelector('.wk-konto').hidden)konto();else render()};q.querySelector('.vk-c0').onclick=()=>{q.close();q.remove()};
  q.querySelector('.vk-del')?.addEventListener('click',()=>{vput(vget().filter(z=>z.id!==x.id));fin()});
  q.querySelector('.vk-ok').onclick=()=>{const w=q.querySelector('.mv-w')?.value||'all',f=w==='all'?bF:+w,t=w==='all'?bT:+w,td=q.querySelector('.mv-d').value;if(!td)return;
   const e={id:x.id||vid(),kind:'move',date:x.date,from:f,to:t,bFrom:bF,bTo:bT,n:0,sign:0,label:'Verlegt',cls:x.cls||String(x.lab||'').split(' · ').pop(),lab:x.lab||'',ref:x.ref||'',room:q.querySelector('.mv-r').value.trim(),toDate:td,toFrom:+q.querySelector('.mv-f').value};
   const tdd=new Date(td+'T12:00:00');e.note='→ '+DAYS[(tdd.getDay()+6)%7]+' '+dm(tdd)+' '+(e.toFrom+1)+'.'+(t>f?'/'+(e.toFrom+t-f+1)+'.':'')+' Std.';vput([...vget().filter(z=>z.id!==e.id),e]);fin()};q.showModal()}
 /* ---------- Konto ---------- */
 let kf={sy:'',half:0,all:false},kScroll={key:'',top:null};
 function konto(){const box=dlg.querySelector('.wk-konto'),all=vget(),now=syOf(iso(new Date())).sy,years=[...new Set([now,...all.map(e=>syOf(e.date).sy),...(window.classroomAbrechnung?.years?.()||[])])].sort().reverse();if(!kf.sy)kf.sy=now;
  /* 1.666: „Alle Jahre“ – Gesamtübersicht Mehr-/Minderunterricht direkt im Konto */
  const segH=()=>'<span class="vk-hs">'+[[0,'Schuljahr'],[1,'1. Halbjahr'],[2,'2. Halbjahr']].map(([v,l])=>'<button type="button" data-h="'+v+'"'+(!kf.all&&kf.half===v?' class="on"':'')+'>'+l+'</button>').join('')+'<button type="button" data-h="a" class="vk-allb'+(kf.all?' on':'')+'">Alle Jahre</button></span>';
  if(kf.all&&window.classroomAbrechnung){const AB=window.classroomAbrechnung;box.innerHTML='<div class="vk-top"><div class="vk-cards">'+AB.allCards()+'</div>'
   +'<div class="vk-bar"><div class="vk-ctl"><select class="vk-sy">'+years.map(y=>'<option'+(y===kf.sy?' selected':'')+'>'+y+'</option>').join('')+'</select>'+segH()+'</div><span class="vk-sp"></span><div class="vk-btns"><button type="button" class="vk-new" title="Hinzufügen" aria-label="Hinzufügen">'+I(IC.plus)+'</button><button type="button" class="vk-prn" title="Drucken" aria-label="Drucken">'+I(IC.pr)+'</button></div></div></div><div class="vk-all ab-dlg"></div>';
   const ct=box.querySelector('.vk-all');AB.verlauf(null,null,ct,true);AB.bindAll(box);box.querySelector('.vk-sy').onchange=e=>{kf.sy=e.target.value;konto()};box.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{if(b.dataset.h==='a')return;kf.all=false;kf.half=+b.dataset.h;konto()});box.querySelector('.vk-new').onclick=e=>plusMenu(e.currentTarget);box.querySelector('.vk-prn').onclick=e=>{e.stopPropagation();ct.prnMenu?.()};return}
  const L=all.filter(e=>!e.of&&syOf(e.date).sy===kf.sy&&(!kf.half||syOf(e.date).half===kf.half)).sort((a,b)=>a.date.localeCompare(b.date)||a.from-b.from);
  const P=L.filter(e=>e.sign>0).reduce((a,e)=>a+val(e),0),M=L.filter(e=>e.sign<0&&!e.nominus).reduce((a,e)=>a+e.n,0),S=P-M,MV=L.filter(e=>e.kind==='move').length;let run=0,lastH=0;
  const rows=L.map(e=>{run+=val(e);const h=syOf(e.date).half,sub=!kf.half&&h!==lastH?(lastH=h,'<tr class="vk-hh"><td colspan="6">'+h+'. Halbjahr</td><td class="r">'+sgn(L.filter(z=>syOf(z.date).half===h).reduce((a,z)=>a+val(z),0))+'</td></tr>'):'';const dd=new Date(e.date+'T12:00:00');
   return sub+'<tr data-vk="'+e.id+'"><td>'+DAYS[(dd.getDay()+6)%7]+' '+dm(dd)+(e.endDate?'–'+dm(new Date(e.endDate+'T12:00:00')):'')+'</td><td>'+stdTxt(e)+'</td><td>'+esc(e.label)+'</td><td>'+esc(e.cls)+(e.room&&e.kind!=='move'?' <small class="vk-nm">R '+esc(e.room)+'</small>':'')+'</td><td>'+esc(e.note)+(e.src?' <small class="vk-src">'+(e.src==='untis'?'Untis':'eigene Aufz.')+'</small>':'')+'</td><td class="'+(val(e)>0?'p':val(e)<0?'m':'')+'">'+sgn(val(e))+(e.nominus?' <small class="vk-nm">ohne Minus</small>':'')+(e.zero?' <small class="vk-nm">'+esc(exkOn(all,e.date)?.trip||'Exkursion')+'</small>':'')+'</td><td class="r">'+sgn(run)+'</td></tr>'}).join('');
  const PM=kf.half===1?null:(window.classroomAbrechnung?.rec?.(kf.sy,2)?.pm??null),YL=all.filter(e=>!e.of&&syOf(e.date).sy===kf.sy),hs=h=>{const Z=YL.filter(e=>syOf(e.date).half===h);return '<b>'+(Z.length?sgn(Z.reduce((a,e)=>a+val(e),0)):'–')+'</b><i>'+(Z.length?Z.length+(Z.length===1?' Eintrag':' Einträge'):'noch keine Einträge')+'</i>'};
  box.innerHTML='<div class="vk-top"><div class="vk-cards"><div class="vk-card vk-big"><div class="vk-cb"><span class="vk-cl vk-big-t">Plus-/Minus-Konto'+(kf.half?' · '+kf.half+'. Halbjahr':' · Schuljahr '+esc(kf.sy))+'</span><b class="vk-cv vk-big-n '+((L.length?S:PM??0)>0?'p':(L.length?S:PM??0)<0?'m':'')+'">'+(L.length||PM==null?sgn(S):sgn(PM))+'</b><span class="vk-cs">Stunden'+(kf.half?' im '+kf.half+'. Halbjahr':' im Schuljahr')+(!L.length&&PM!=null?' laut Abrechnung der Schule':'')+'</span>'
   +'<div class="vk-mini"><span>1. Halbjahr'+hs(1)+'</span><span>2. Halbjahr'+hs(2)+'</span></div></div><div class="vk-cf"><span class="vk-big-s">'+P+' Plus · '+M+' Minus'+(MV?' · '+MV+' verlegt':'')+'</span><button type="button" class="vk-det vk-ver">Abrechnungen ›</button></div></div>'+wsBox()+'</div>'
   +'<div class="vk-bar"><div class="vk-ctl"><select class="vk-sy">'+years.map(y=>'<option'+(y===kf.sy?' selected':'')+'>'+y+'</option>').join('')+'</select>'+segH()+'</div>'
   +'<span class="vk-sp"></span><div class="vk-btns"><button type="button" class="vk-new" title="Eintrag hinzufügen" aria-label="Eintrag hinzufügen">'+I(IC.plus)+'</button><button type="button" class="vk-prn" title="Konto drucken" aria-label="Konto drucken">'+I(IC.pr)+'</button></div></div></div>'
   +(window.classroomAbrechnung?.yearInfo?.(kf.sy,kf.half)||'')+(L.length?'<div class="vk-scroll"><table class="vk-tab"><thead><tr><th>Datum</th><th>Stunde</th><th>Art</th><th>Klasse</th><th>Notiz</th><th>±</th><th>Stand</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p class="vk-empty">Noch keine Einträge'+(window.classroomAbrechnung?.yearInfo?.(kf.sy)?' in diesem Schuljahr':'')+'. In der Woche eine Stunde antippen („Fällt aus …“) oder ein freies Feld (Vertretung) – oder oben rechts ＋.</p>');
  {const sc=box.querySelector('.vk-scroll');if(sc)sc.scrollTop=kScroll.key===kf.sy+'|'+kf.half&&kScroll.top!=null?kScroll.top:sc.scrollHeight;sc?.addEventListener('scroll',()=>{kScroll={key:kf.sy+'|'+kf.half,top:sc.scrollTop}},{passive:true});kScroll.key=kf.sy+'|'+kf.half}
  box.querySelector('.vk-ws').onclick=wsDetail;box.querySelector('.vk-wsw .vk-det').onclick=wsDetail;box.querySelectorAll('[data-real]').forEach(b=>b.onclick=()=>{setReal(b.dataset.real==='1');konto()});box.querySelector('.vk-sy').onchange=e=>{kf.sy=e.target.value;konto()};box.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{if(b.dataset.h==='a'){kf.all=true;konto();return}kf.half=+b.dataset.h;konto()});
  box.querySelector('.vk-new').onclick=e=>plusMenu(e.currentTarget);box.querySelector('.vk-ver').onclick=()=>window.classroomAbrechnung?.verlauf();box.querySelectorAll('.vk-abrv').forEach(b=>b.addEventListener('click',()=>window.classroomAbrechnung?.verlauf(kf.sy,+b.dataset.h)));box.querySelector('.vk-prn').onclick=()=>printKonto(box);
  box.querySelectorAll('tr[data-vk]').forEach(r=>r.onclick=()=>{const x=vget().find(z=>z.id===r.dataset.vk);if(x)(x.kind==='move'?moveDlg:entryDlg)(x)})}
 /* 1.658: ＋ öffnet ein kleines Menü – Eintrag oder Abrechnung (PDF) einfügen */
 function plusMenu(btn,date,imp=true){date=date||iso(new Date());const old=dlg.querySelector('.vk-menu.vk-pmenu');if(old){old.remove();btn.classList.remove('on');return}document.querySelector('.vk-menu')?.remove();const m=document.createElement('div');m.className='vk-menu vk-pmenu';m._b=btn;m._a=btn;
  m.innerHTML='<button type="button" data-p="e">'+I(IC.plus)+'Eintrag<small>Vertretung, Entfall, Aufsicht …</small></button><button type="button" data-p="f">'+I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')+'Fahrt oder Termin …<small>Klassenfahrt, Exkursion, SchiLf, Fortbildung</small></button>'+(imp?'<button type="button" data-p="a">'+I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 18v-6M9 15l3 3 3-3"/>')+'Abrechnung einfügen …<small>Untis-Export oder Halbjahresabrechnung (PDF)</small></button>':'');
  dlg.append(m);btn.classList.add('on');const r=btn.getBoundingClientRect(),R=dlg.getBoundingClientRect();m.style.width='290px';m.style.left=Math.max(8,r.right-R.left-290)+'px';m.style.top=(r.bottom-R.top+dlg.scrollTop+6)+'px';
  m.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;m.remove();btn.classList.remove('on');if(b.dataset.p==='e')entryDlg({date,from:0,to:0,sign:1,label:'Vertretung'});else if(b.dataset.p==='f')entryDlg({date,from:0,to:0,sign:1,n:1,allday:true,trip:'Klassenfahrt',label:'Klassenfahrt'});else window.classroomAbrechnung?.pick()}}
 /* 1.644: Wochenstunden laut Plan (ohne Vertretungen; Entfall und einzelne Ferientage mindern nicht; reine Ferienwochen zählen nicht mit) */
 function halfRanges(syLabel){const a=+syLabel.slice(0,4);let pd={};try{pd=JSON.parse(localStorage.getItem('notenrechner-period-dates')||'{}')||{}}catch{}
  const st=Object.values(pd).map(v=>v?.start).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x||'')&&x>=a+'-07-15'&&x<=(a+1)+'-07-31').sort();const h1=st[0]||a+'-08-01',h2=st.find(x=>x>=(a+1)+'-01-15')||(a+1)+'-02-01';return {1:[h1,h2],2:[h2,(a+1)+'-08-01']}}
 /* 1.646: real=true → tatsächlich gehalten: freie Tage fallen weg, Konto-Einträge (Plus, Entfall) und Verlegungen werden der jeweiligen Woche zugerechnet */
 const RK='classroom-ws-real-v1';let wsReal=(()=>{try{return localStorage.getItem(RK)==='1'}catch{return false}})();const setReal=v=>{wsReal=!!v;try{localStorage.setItem(RK,wsReal?'1':'0')}catch{}};
 const isHol=ds=>!!window.classroomHoliday?.(new Date(ds+'T12:00:00'));
 function cellRef(ds,i){const d=new Date(ds+'T12:00:00'),w=(d.getDay()+6)%7;if(w>4)return '';const P=window.classroomTimetableFor?.(d,{raw:true,noHoliday:true});return P?.days?.[String(w+1)]?.[i]?.ref||''}
 function weekHours(mon,real,E){let h=0,plan=0,school=0;const per={},pp={};for(let w=0;w<5;w++){const d=add(mon,w),hol=!!window.classroomHoliday?.(d);if(!hol)school++;const P=window.classroomTimetableFor?.(d,{raw:true,noHoliday:true});const cells=P?.days?.[String(w+1)]||{};for(const c of Object.values(cells))if(c?.ref){plan++;pp[c.ref]=(pp[c.ref]||0)+1;if(!real||!hol)per[c.ref]=(per[c.ref]||0)+1}}
  if(real){const a=iso(mon),b=iso(add(mon,4)),inW=ds=>ds>=a&&ds<=b,bump=(k,v)=>{per[k]=(per[k]||0)+v};
   for(const e of (E||vget())){if(e.kind==='move'){const n=e.to-e.from+1;if(inW(e.date)&&!isHol(e.date))for(let i=e.from;i<=e.to;i++)bump(e.ref||cellRef(e.date,i)||'§Verlegt',-1);if(e.toDate&&inW(e.toDate)&&!isHol(e.toDate))bump(e.ref||cellRef(e.date,e.from)||'§Verlegt',n);continue}
    if(!inW(e.date)||isHol(e.date))continue;if(e.sign>0)bump('§'+(String(e.label||'').trim()||'Vertretung'),e.n);else if(e.sign<0){let k=e.n;for(let i=e.from;i<=e.to&&k>0;i++,k--)bump(cellRef(e.date,i)||'§Entfall',-1);if(k>0)bump('§Entfall',-k)}}}
  h=Object.values(per).reduce((x,y)=>x+y,0);return {h,plan,school,per,pp,week:window.classroomTimetableWeek?.(mon)||''}}
 function wochenstunden(syLabel,half){const R=halfRanges(syLabel),today=iso(new Date()),out={};for(const hv of [1,2]){if(half&&hv!==half)continue;const [a,b]=R[hv];const end=b<=today?b:iso(add(new Date(today+'T12:00:00'),1));const W=[],E=wsReal?vget():null;for(let m=monday(new Date(a+'T12:00:00'));iso(m)<end;m=add(m,7)){const x=weekHours(m,wsReal,E);x.mon=iso(m);x.counted=x.school>0&&iso(add(m,4))>=a;W.push(x)}const C=W.filter(x=>x.counted);out[hv]={weeks:W,n:C.length,avg:C.length?C.reduce((s2,x)=>s2+x.h,0)/C.length:null}}return out}
 const fmt1=v=>v==null?'–':(Math.round(v*10)/10).toLocaleString('de-DE'),fmt2=v=>v==null?'–':(Math.round(v*100)/100).toLocaleString('de-DE');
 function wsBox(){const sy=kf.sy,WS=wochenstunden(sy,kf.half),cw=weekHours(monday(new Date())),V=(window.classroomTimetableVersions?.()||[]).filter(v=>v.from);
  const nowTxt=(()=>{if(!V.length)return '';const last=V[V.length-1];const before=weekHours(add(monday(new Date(last.from+'T12:00:00')),-7)).h,after=weekHours(monday(new Date(last.from+'T12:00:00'))).h;return before!==after?' · vorher <b>'+before+'</b>':''})();
  const ab=cw.week?(()=>{const n=weekHours(add(monday(new Date()),7));return n.h!==cw.h?' ('+cw.week+'-Woche; '+n.week+'-Woche: '+n.h+')':''})():'';
  const vs=V.length?' (seit '+dm(new Date(V[V.length-1].from+'T12:00:00'))+')':'';
  const cr=wsReal?weekHours(monday(new Date()),true):null;
  const parts=wsReal?['Plan '+cw.h]:[ab.replace(/^ \(|\)$/g,''),vs.replace(/^ \(|\)$/g,''),nowTxt.replace(/<\/?b>/g,'').replace(/^ · /,'')].filter(Boolean);
  return '<div class="vk-card vk-wsw"><button type="button" class="vk-cb vk-ws" title="Details anzeigen"><span class="vk-cl">'+(wsReal?'Gehaltene Wochenstunden':'Wochenstunden laut Plan')+'</span><b class="vk-cv p">'+(wsReal?cr.h:cw.h)+'</b><span class="vk-cs">'+(wsReal?'diese Woche':'aktuell')+(parts.length?' · '+parts.join(' · '):'')+'</span>'
   +'<span class="vk-mini">'+[1,2].map(h=>{const AB=window.classroomAbrechnung,rc=AB?.rec?.(sy,h),ok=!AB?.planOK||AB.planOK(sy,h)||sy===syOf(iso(new Date())).sy;if(!ok){const so=AB?.soll(sy),df=rc&&so?Math.round((rc.ist-so)*100)/100:null;return '<span>'+h+'. Halbjahr<b>'+(rc?fmt2(rc.ist):'–')+(df?'<em class="'+(df>0?'p':'m')+'">'+sgn(df)+'</em>':'')+'</b><i>'+(rc?'erteilt laut Abrechnung':'kein Plan in der App')+(so?' · Soll '+fmt1(so):'')+'</i></span>'}const so=window.classroomAbrechnung?.soll(sy),df=WS[h]?.avg!=null&&so?Math.round((WS[h].avg-so)*10)/10:null;return '<span>Ø '+h+'. Halbjahr<b>'+(WS[h]?fmt1(WS[h].avg):'–')+(df?'<em class="'+(df>0?'p':'m')+'">'+sgn(df)+'</em>':'')+'</b><i>'+(WS[h]?.n?WS[h].n+' Schulwochen':'noch keine Daten')+(so?' · Soll '+fmt1(so):'')+'</i></span>'}).join('')+'</span></button>'
   +'<div class="vk-cf">'+realChk()+'<button type="button" class="vk-det">Details ›</button></div></div>'}
 /* 1.654: statt Haken „inkl. Vertretungen“ eine Umschaltung – „tatsächlich“ zählt auch Entfall, freie Tage und Verlegungen */
 const realChk=()=>'<span class="vk-seg vk-real" role="group" aria-label="Zählweise"><button type="button" data-real="0"'+(wsReal?'':' class="on"')+' title="Was laut Stundenplan vorgesehen war">laut Plan</button><button type="button" data-real="1"'+(wsReal?' class="on"':'')+' title="Mit Vertretungen, Aufsichten und Zusätzlichem; Entfall und freie Tage zählen ab; Verlegungen in der Woche, in der die Stunde stattfand">tatsächlich gehalten</button></span>';
 function wsDetail(){const sy=kf.sy,WS=wochenstunden(sy,kf.half),meta=window.classroomTimetableMeta?.()||{labels:new Map()};const q=document.createElement('dialog');q.className='vk-dlg vk-wide vk-wsd';
  const lab=r=>r.startsWith('§')?r.slice(1):(meta.labels.get(r)||r);
  /* 1.651: bei gleicher Stundenzahl nach Klasse (Jahrgang 5, 6, … 11, dann Kurse), dann Fach */
  const clsCmp=(x,y)=>{const sp=v=>{const i=v.lastIndexOf(' · ');return i<0?['',v]:[v.slice(0,i),v.slice(i+3)]},[fx,cx]=sp(x),[fy,cy]=sp(y),gx=/^\d/.test(cx)?0:1,gy=/^\d/.test(cy)?0:1;return gx-gy||cx.localeCompare(cy,'de',{numeric:true,sensitivity:'base'})||fx.localeCompare(fy,'de')};
  let h='<h3>'+(wsReal?'Tatsächlich gehaltene Wochenstunden':'Wochenstunden laut Plan')+' · Schuljahr '+esc(sy)+'</h3><div class="vk-dh">'+realChk()+'</div><p class="vk-sum">'+(wsReal?'Gezählt wird, was tatsächlich stattfand: Stundenplan der jeweiligen Woche, dazu Vertretungen, Aufsichten und Zusätzliches aus dem Konto; Entfall und einzelne freie Tage zählen ab; verlegte Stunden zählen in der Woche, in die sie verlegt wurden. Reine Ferienwochen zählen nicht mit.':'Gezählt wird, was laut Stundenplan in der jeweiligen Woche vorgesehen war – ohne Vertretungen. Entfall und einzelne freie Tage mindern nicht; reine Ferienwochen zählen nicht mit.')+'</p>';
  h+='<div class="vk-dsc">';for(const hv of [1,2]){const X=WS[hv];if(!X)continue;const per={},pp={};for(const w of X.weeks.filter(x=>x.counted)){for(const [r,c] of Object.entries(w.per))per[r]=(per[r]||0)+c;for(const [r,c] of Object.entries(w.pp))pp[r]=(pp[r]||0)+c}
   const pAvg=X.n?X.weeks.filter(x=>x.counted).reduce((a,x)=>a+x.plan,0)/X.n:null;
   const so=window.classroomAbrechnung?.soll(sy),sd=X.avg!=null&&so?Math.round((X.avg-so)*10)/10:null;h+='<h4 class="vk-h4">'+hv+'. Halbjahr · Ø '+fmt1(X.avg)+' Wochenstunden'+(so?' · Soll '+fmt1(so)+(sd?' <em class="vk-sd '+(sd>0?'p':'m')+'">'+sgn(sd)+'</em>':''):'')+(wsReal&&X.n?' (Plan Ø '+fmt1(pAvg)+')':'')+(X.n?' · '+X.n+' Schulwochen':'')+'</h4>';
   if(X.n){const keys=[...new Set([...Object.keys(per),...(wsReal?Object.keys(pp):[])])].filter(r=>per[r]||pp[r]);const d=r=>(per[r]||0)-(r.startsWith('§')?0:(pp[r]||0));
    h+='<div class="vk-tsc"><table class="vk-tab vk-ws-t"><thead><tr><th>Klasse</th><th>Ø je Woche</th><th>Stunden gesamt</th>'+(wsReal?'<th>± ggü. Plan</th>':'')+'</tr></thead><tbody>'+keys.sort((a,b)=>(a.startsWith('§')-b.startsWith('§'))||(per[b]||0)-(per[a]||0)||clsCmp(lab(a),lab(b))).map(r=>'<tr'+(r.startsWith('§')?' class="vk-ex"':'')+'><td>'+esc(lab(r))+'</td><td>'+fmt1((per[r]||0)/X.n)+'</td><td>'+(per[r]||0)+'</td>'+(wsReal?'<td class="'+(d(r)>0?'p':d(r)<0?'m':'')+'">'+(d(r)?sgn(d(r)):'')+'</td>':'')+'</tr>').join('')+'</tbody></table></div>';
    h+='<div class="vk-wk">'+X.weeks.map(w=>{const m=new Date(w.mon+'T12:00:00'),df=w.h-w.plan;return '<span class="'+(w.counted?'':'off')+'" title="'+(w.counted?(wsReal?'Plan '+w.plan+(df?', '+sgn(df):''):'')+(so?(wsReal?' · ':'')+'Soll '+fmt1(so)+', '+(w.h-so?sgn(Math.round((w.h-so)*10)/10):'±0'):''):'Ferienwoche – zählt nicht')+'"><b>KW '+kw(m)+'</b>'+dm(m)+(w.week?' · '+w.week:'')+'<i>'+(w.counted?w.h:'Ferien')+(w.counted&&wsReal&&df?'<em class="'+(df>0?'p':'m')+'">'+sgn(df)+'</em>':'')+'</i></span>'}).join('')+'</div>'}
   else h+='<p class="vk-empty">Noch keine Schulwochen.</p>'}
  h+='</div><button type="button" class="vk-wsp" title="Drucken" aria-label="Drucken">'+I(IC.pr)+'</button><div class="vk-a"><span></span><button type="button" class="vk-ok">Schließen</button></div>';q.innerHTML=h;dlg.append(q);
  q.querySelectorAll('[data-real]').forEach(b=>b.onclick=()=>{if((b.dataset.real==='1')===wsReal)return;setReal(b.dataset.real==='1');q.close();q.remove();konto();wsDetail()});
  q.querySelector('.vk-ok').onclick=()=>{q.close();q.remove()};q.querySelector('.vk-wsp').onclick=()=>{const T=(wsReal?'Tatsächlich gehaltene Wochenstunden':'Wochenstunden laut Plan')+' · Schuljahr '+sy;const c=document.createElement('div');c.className='wk-print';c.innerHTML='<section class="wk-page vk-pp vk-port"><h1>'+esc(T)+'</h1><p class="vk-sum">'+esc(q.querySelector('p.vk-sum')?.textContent||'')+'</p>'+q.querySelector('.vk-dsc').innerHTML+'<p class="vk-stand">Stand '+dm(new Date())+new Date().getFullYear()+'</p></section>';q.close();q.remove();document.body.append(c);const reopen=dlg.open;dlg.close();const un=portrait(T);document.documentElement.classList.add('wk-printing','vk-printing');const done=()=>{un();document.documentElement.classList.remove('wk-printing','vk-printing');c.remove();if(reopen){dlg.showModal();showTab('k')}removeEventListener('afterprint',done)};addEventListener('afterprint',done);setTimeout(()=>{window.print();setTimeout(()=>{if(document.documentElement.classList.contains('vk-printing'))done()},1500)},50)};q.showModal()}
 /* 1.651: Konto und Wochenstunden im Hochformat drucken (die Woche bleibt quer) */
 function portrait(title,quer){const st=document.createElement('style');st.textContent=quer?'@media print{@page{size:A4 landscape;margin:10mm}}':'@media print{@page{size:A4 portrait;margin:12mm}}';document.head.append(st);const t0=document.title;document.title=title;return ()=>{st.remove();document.title=t0}}
 function printKonto(box){const c=document.createElement('div');c.className='wk-print';c.innerHTML='<section class="wk-page vk-pp"><h1>'+esc(box.querySelector('.vk-big-t').textContent)+'</h1><p>'+esc(box.querySelector('.vk-big-n').textContent)+' Stunden · '+esc(box.querySelector('.vk-big-s').textContent)+' · Stand '+dm(new Date())+new Date().getFullYear()+'</p>'+(box.querySelector('.vk-tab')?.outerHTML||'')+'</section>';document.body.append(c);
  const reopen=dlg.open;dlg.close();const un=portrait('Plus-/Minus-Konto');document.documentElement.classList.add('wk-printing','vk-printing');const done=()=>{un();document.documentElement.classList.remove('wk-printing','vk-printing');c.remove();if(reopen){dlg.showModal();showTab('k')}removeEventListener('afterprint',done)};addEventListener('afterprint',done);setTimeout(()=>{window.print();setTimeout(()=>{if(document.documentElement.classList.contains('vk-printing'))done()},1500)},50)}
 /* vorhandene Liste einfügen, z. B. „14.8.: 5./6. Std. Entfall 9a (Hitzefrei) (-2)“ */
 function parseList(txt){let base=null;const out=[],heads=[];
  for(const raw of String(txt).split(/\r?\n/)){const l=raw.trim();if(!l)continue;const sy=/Schuljahr\s*(\d{4})\s*\/\s*(\d{2,4})/i.exec(l);if(sy){base=+sy[1];continue}
   const hj=/(\d)\.\s*Halbjahr.*?\(\s*([+−-])\s*(\d+)\s*\)/i.exec(l);if(hj){heads.push({half:+hj[1],sum:(hj[2]==='+'?1:-1)*+hj[3]});continue}
   const m=/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})?\s*:?\s*(\d{1,2})\.?(?:\s*[\/–-]\s*(\d{1,2})\.?)?\s*(?:Std\.?|Stunden?)?\s*(.*)$/i.exec(l);if(!m){out.push({bad:l});continue}
   const dd=+m[1],mm=+m[2];let y=m[3]?+m[3]:null;if(y&&y<100)y+=2000;if(!y){const b=base??(()=>{const t=new Date();return t.getMonth()>=7?t.getFullYear():t.getFullYear()-1})();y=mm>=8?b:b+1}
   let rest=m[6]||'';let n=null,sign=null;const sg=/\(\s*([+−-])\s*(\d+(?:[.,]\d+)?)\s*\)\s*$/.exec(rest);if(sg){sign=sg[1]==='+'?1:-1;n=+sg[2].replace(',','.');rest=rest.slice(0,sg.index).trim()}
   const notes=[];rest=rest.replace(/\(([^)]*)\)/g,(_,x)=>{notes.push(x.trim());return ' '}).trim();
   const toks=rest.split(/\s+/).filter(Boolean),ci=toks.findIndex(t=>/^(\d{1,2}[a-zA-Z]{0,2}|Q\d|E\d?)$/.test(t)),cls=ci>=0?toks.splice(ci,1)[0]:'';const label=toks.join(' ')||'Eintrag';
   if(sign==null)sign=/entfall|ausfall|fällt|minus/i.test(label)?-1:1;const from=+m[4]-1,to=m[5]?+m[5]-1:from;if(n==null)n=to-from+1;
   out.push({date:y+'-'+String(mm).padStart(2,'0')+'-'+String(dd).padStart(2,'0'),from,to:Math.max(from,to),n,sign,label,cls,note:notes.join(', '),src:l})}
  return {rows:out,heads}}
 function pasteDlg(){const q=document.createElement('dialog');q.className='vk-dlg vk-wide';q.innerHTML='<h3>Liste einfügen</h3><p class="vk-sum">Eine Zeile je Eintrag, z. B. „28.9.: 1./2. Std. Vertretung 7x (+2)“. Ohne Jahreszahl gilt das Schuljahr aus einer Zeile „Schuljahr 2026/27“. Plus/Minus steht in Klammern am Ende; fehlt es, zählt „Entfall“ als Minus, alles andere als Plus.</p><textarea class="vk-ta" rows="9" placeholder="Liste hier einfügen"></textarea><div class="vk-prev"></div><div class="vk-a"><span></span><button type="button" class="vk-c0">Abbrechen</button><button type="button" class="vk-ok" disabled>Übernehmen</button></div>';
  dlg.append(q);let R=null;const ta=q.querySelector('.vk-ta'),pv=q.querySelector('.vk-prev'),ok=q.querySelector('.vk-ok');
  const draw=()=>{R=parseList(ta.value);const have=vget(),key=e=>e.date+'|'+e.from+'|'+e.sign+'|'+e.label.toLowerCase();const H=new Set(have.map(key));const good=R.rows.filter(r=>!r.bad);good.forEach(r=>r.dup=H.has(key(r)));const take=good.filter(r=>!r.dup);
   const sum=take.reduce((a,r)=>a+r.sign*r.n,0),hs=R.heads.map(h=>{const got=good.filter(r=>syOf(r.date).half===h.half).reduce((a,r)=>a+r.sign*r.n,0);return h.half+'. Halbjahr laut Liste '+sgn(h.sum)+' · erkannt '+sgn(got)+(got===h.sum?' ✓':' – bitte prüfen')});
   pv.innerHTML=R.rows.length?'<table class="vk-tab"><tbody>'+R.rows.map(r=>r.bad?'<tr class="bad"><td colspan="6">nicht erkannt: '+esc(r.bad)+'</td></tr>':'<tr'+(r.dup?' class="dup"':'')+'><td>'+dm(new Date(r.date+'T12:00:00'))+r.date.slice(0,4)+'</td><td>'+stdTxt(r)+'</td><td>'+esc(r.label)+'</td><td>'+esc(r.cls)+'</td><td>'+esc(r.note)+(r.dup?' · schon vorhanden':'')+'</td><td class="'+(r.sign>0?'p':'m')+'">'+sgn(r.sign*r.n)+'</td></tr>').join('')+'</tbody></table><p class="vk-sum">'+take.length+' Einträge, zusammen '+sgn(sum)+' Stunden'+(hs.length?' · '+hs.join(' · '):'')+'</p>':'';ok.disabled=!take.length;ok.textContent=take.length?take.length+' übernehmen':'Übernehmen'};
  ta.oninput=draw;q.querySelector('.vk-c0').onclick=()=>{q.close();q.remove()};ok.onclick=()=>{const take=R.rows.filter(r=>!r.bad&&!r.dup);vput([...vget(),...take.map(({src,dup,...r})=>({id:vid(),...r}))]);q.close();q.remove();konto();try{window.classroomToast?.(take.length+' Einträge übernommen.')}catch{}};q.showModal();ta.focus()}
 window.classroomVertretungParse=t=>parseList(t);
 /* 1.654: Hochformat (Standard) – zwei Wochen übereinander je Seite; Querformat – eine Woche je Seite */
 function printWeeks(n){const port=pOrient!=='quer';const box=document.createElement('div');box.className='wk-print';let h='';const wk=i=>{const W=weekData(add(cur,7*i));return '<h1>Stundenplan · '+esc(title(W))+(W.week?' · '+W.week+'-Woche':'')+'</h1>'+gridHtml(W,true)};
  if(port)for(let i=0;i<n;i+=2)h+='<section class="wk-page wk-port"><div class="wk-half">'+wk(i)+'</div>'+(i+1<n?'<div class="wk-half">'+wk(i+1)+'</div>':'')+'</section>';else for(let i=0;i<n;i++)h+='<section class="wk-page">'+wk(i)+'</section>';
  box.innerHTML=h;if(port)box.querySelectorAll('.wk-grid').forEach(g=>{const m=/repeat\((\d+)/.exec(g.style.gridTemplateRows||'');const n=m?+m[1]:8;g.style.setProperty('--wk-rh',Math.min(14,104/n).toFixed(1)+'mm')});document.body.append(box);
  const reopen=dlg?.open;dlg?.close();const un=portrait('Stundenplan',!port);document.documentElement.classList.add('wk-printing');const done=()=>{un();document.documentElement.classList.remove('wk-printing');box.remove();if(reopen)dlg.showModal();removeEventListener('afterprint',done)};addEventListener('afterprint',done);setTimeout(()=>{window.print();setTimeout(()=>{if(document.documentElement.classList.contains('wk-printing'))done()},1500)},50)}
 /* 1.645: Wochenrückblick für die angezeigte Woche (vorher Knopf „Woche“ im Noten-Manager) */
 let rbCss=false;function rueckblick(){const n=notes();const x=n?.classroomWocheHtml?.(iso(cur));if(!x)return;if(!rbCss){try{const st2=document.createElement('style');st2.textContent=n.classroomPlanungCss();document.head.append(st2);rbCss=true}catch{}}
  const q=document.createElement('dialog');q.className='vk-dlg vk-wide';q.innerHTML='<h3>Wochenrückblick</h3><p class="vk-sum">'+esc(x.sub)+(iso(cur)<iso(monday(new Date()))?' · „Klassen ohne Bewertung“ bezogen auf das Wochenende, „Noch nicht zurückgegeben“ zeigt den heutigen Stand':'')+'</p>'+x.body+'<div class="vk-a"><span></span><button type="button" class="vk-ok">Schließen</button></div>';dlg.append(q);q.querySelector('.vk-ok').onclick=()=>{q.close();q.remove()};q.addEventListener('close',()=>q.remove());q.showModal()}
 window.classroomWeekRueckblick=ws=>{open(ws);setTimeout(rueckblick,60)};
 /* 1.658: Schnittstelle für den Import von Stundenabrechnungen (abrechnung.js) */
 window.classroomKonto={vget,vput,vid,syOf,val,sgn,esc,dm,iso,stdTxt,I,IC,DAYS,kf:()=>kf,host:()=>dlg,refresh:()=>{if(dlg&&!dlg.querySelector('.wk-konto')?.hidden)konto()},wochenstunden:(sy,h)=>wochenstunden(sy,h),halfRanges,entryDlg:x=>entryDlg(x),real:()=>wsReal,portrait:(t,q)=>portrait(t,q),showTab:t=>showTab(t)};
 window.classroomOpenWeek=open;window.classroomPrintWeek=()=>printWeeks(lastN);

 /* 1.644: Einrichten – Zusatzbereiche (Übernehmen, Fassungen, Wochenrhythmus, Ferien) zusammengeklappt als Knopfleiste, damit der Stundenplan Platz hat */
 const COL=[['ti-box','Aus Datei übernehmen …',null],['ti-vers','Fassungen',d=>{const n=d.querySelectorAll('.ti-vers .ti-v').length;return n?n:''}],['tt-ab','Wochenrhythmus',d=>d.querySelector('.tt-ab .tt-seg2 .on')?.textContent?.trim()||''],['tt-fer','Ferien und freie Tage',d=>{const n=d.querySelectorAll('.tt-fer .r').length;return n?n:''}]];
 const openCol=new Set();
 function organize(d){let bar=d.querySelector('.tt-more');const head=d.querySelector('.tt-head');if(!head)return;if(!bar){bar=document.createElement('div');bar.className='tt-more';head.after(bar)}
  let html='';for(const [cls,label,info] of COL){const box=d.querySelector(':scope > .'+cls);if(!box)continue;if(box.hidden&&cls==='ti-vers')continue;const isOpen=openCol.has(cls);box.classList.toggle('tt-coll',!isOpen);if(box.previousElementSibling!==bar&&!isOpen){}const v=info?info(d):'';html+='<button type="button" data-col="'+cls+'"'+(isOpen?' class="on"':'')+'>'+label+(v!==''?' <i>'+esc(v)+'</i>':'')+(cls==='ti-box'?'':'<span class="ch">'+(isOpen?'▴':'▾')+'</span>')+'</button>'}
  if(bar.dataset.h!==html){bar.innerHTML=html;bar.dataset.h=html;bar.onclick=e=>{const b=e.target.closest('[data-col]');if(!b)return;const c=b.dataset.col;if(c==='ti-box'){importHelp(d);return}if(openCol.has(c))openCol.delete(c);else openCol.add(c);organize(d)}}}
 /* 1.647: Übernehmen – Empfehlung WebUntis-Druck als PDF, dann Datei wählen */
 function importHelp(d){const q=document.createElement('dialog');q.className='vk-dlg ti-help';
  q.innerHTML='<h3>Stundenplan übernehmen</h3><p class="vk-sum">Am einfachsten aus WebUntis – so geht’s:</p><ol class="ti-steps"><li>In WebUntis <b>Mein Stundenplan</b> öffnen und die gewünschte Woche anzeigen.</li><li>Über die <b>Druckoption</b> drucken und <b>Als PDF sichern</b>.</li><li>Bei <b>A/B-Wochen</b> eine Woche weiterblättern und die zweite Woche ebenso sichern.</li><li>Hier <b>PDF wählen</b> – bei A/B-Wochen beide zusammen.</li></ol><p class="vk-sum">Erkannt werden Klassen, Räume, Doppelstunden und die Stundenzeiten; Pausenaufsichten werden nicht übernommen. Vor dem Speichern siehst du eine Vorschau. Die Datei wird nur auf diesem Gerät gelesen.</p><p class="vk-sum ti-also">Ebenfalls möglich: Druck aus Untis oder IServ, Kalender-Datei (.ics), Untis GPU001.TXT.</p><div class="vk-a"><span></span><button type="button" class="vk-c0">Abbrechen</button><button type="button" class="vk-ok">PDF wählen …</button></div>';
  d.append(q);const end=()=>{q.close();q.remove()};q.querySelector('.vk-c0').onclick=end;q.querySelector('.vk-ok').onclick=()=>{end();d.querySelector('.ti-box .ti-open')?.click()};q.addEventListener('cancel',e=>{e.preventDefault();end()});q.showModal()}
 new MutationObserver(()=>{const d=document.querySelector('dialog.tt-dialog[open]');if(d)organize(d)}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden']});
 /* im bisherigen Stundenplan oben ein Reiter zurück zur Woche */
 /* 1.660: Einrichten mit derselben Reiterleiste wie Woche und Konto (statt „‹ Wochenansicht“) */
 new MutationObserver(()=>{const d=document.querySelector('dialog.tt-dialog[open]');if(!d||d.querySelector('.tt-tabs'))return;const h=document.createElement('div');h.className='wk-hd tt-tabs';h.innerHTML='<h2>Stundenplan</h2><div class="wk-tabs" role="tablist"><button type="button" role="tab" data-t="w">Woche</button><button type="button" role="tab" data-t="k">Konto</button><button type="button" role="tab" class="on" aria-selected="true">Einrichten</button></div><button type="button" class="wk-x" aria-label="Schließen">'+I(IC.x)+'</button>';
  h.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;d.close();open();if(t==='k')showTab('k')});h.querySelector('.wk-x').onclick=()=>d.close();d.prepend(h);const top=()=>{d.scrollTop=0;d.querySelectorAll('*').forEach(el=>{if(el.scrollTop&&el.scrollHeight>el.clientHeight&&!el.closest('.tt-grid'))el.scrollTop=0})};top();requestAnimationFrame(top);setTimeout(top,80)}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open'],childList:true});

 const st=document.createElement('style');st.textContent=
  '.wk-dialog.wk-kmode{width:min(1100px,calc(100vw - 24px))}.wk-dialog[open],.tt-dialog.tt-v2[open]{width:min(1100px,calc(100vw - 24px));height:min(700px,calc(100dvh - 32px));max-height:calc(100dvh - 32px);box-sizing:border-box}.wk-dialog.wk-kmode .vk-scroll{max-height:max(160px,calc(min(700px,100dvh - 32px) - 400px))}.wk-dialog.wk-kmode .vk-abr+.vk-scroll{max-height:max(140px,calc(min(700px,100dvh - 32px) - 455px))}.wk-kmode .vk-tab th:last-child,.wk-kmode .vk-tab td:last-child{width:1%;white-space:nowrap;padding-right:14px}.wk-dialog{width:min(1100px,calc(100vw - 24px));max-height:calc(100dvh - 32px);box-sizing:border-box;border:0;border-radius:18px;padding:0;box-shadow:0 20px 50px #1d2b4040;color:#24364f;font:15px/1.4 -apple-system,system-ui,"Segoe UI",sans-serif}.wk-dialog::backdrop{background:#1d2b4055}'
  +'.wk-dialog svg{width:18px;height:18px}.wk-hd{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:14px;padding:14px 18px 10px;background:#fff}.wk-hd h2{margin:0;font-size:20px}.wk-tabs{display:inline-flex;background:#eef3fa;border-radius:10px;padding:3px}.wk-tabs button{border:0;background:none;padding:5px 14px;border-radius:8px;font:inherit;font-size:14px;font-weight:600;color:#46566c;cursor:pointer}.wk-tabs button.on{background:#2f5f9b;color:#fff}'
  +'.wk-x{margin-left:auto;width:36px;height:36px;border-radius:50%;border:1px solid #dce3ef;background:#fff;display:grid;place-items:center;cursor:pointer;color:#46566c}'
  +'.wk-nav{position:sticky;top:60px;z-index:3;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:6px 18px 10px;background:#fff;border-bottom:1px solid #e3e9f2}.wk-nav>b{font-size:16px;min-width:230px;text-align:center}.wk-nav button{border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:9px;height:34px;padding:0 10px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px}.wk-nav button:disabled{opacity:.45;cursor:default}.wk-ab{font-size:13px;font-weight:700;color:#2f5f9b;background:#eef3fa;border-radius:99px;padding:2px 9px}.wk-sp{flex:1}.wk-nav .wk-new{background:#2f5f9b;border-color:#2f5f9b;color:#fff}.wk-nav .wk-new.on{background:#e07b24;border-color:#e07b24}.wk-nav .wk-pr,.wk-nav .wk-new,.vk-btns .vk-prn,.vk-btns .vk-new{width:36px;padding:0;justify-content:center}.wk-ver{font-size:13px;font-weight:700;color:#fff;background:#2f5f9b;border-radius:99px;padding:2px 10px}.wk-n{font-size:13px;color:#66758a;display:inline-flex;align-items:center;gap:6px}.wk-n select{font:inherit;font-size:14px;border:1px solid #cfd8e6;border-radius:8px;padding:4px 6px;background:#fff}'
  +'.wk-body{padding:12px 18px 16px}.wk-grid{display:grid;grid-template-columns:74px repeat(5,minmax(0,1fr));gap:4px}.wk-h{padding:4px 6px 6px;border-radius:10px;display:flex;flex-direction:column;gap:2px}.wk-h b{font-size:14px}.wk-h span{font-size:13px;color:#66758a}.wk-h.now{background:#eef3fa}.wk-h.now b{color:#2f5f9b}.wk-h.hol b,.wk-h.hol span{color:#8a97a8}'
  +'.wk-t{display:flex;flex-direction:column;justify-content:center;font-size:12px;color:#66758a;padding-right:6px}.wk-t b{font-size:13px;color:#46566c}.wk-e{border:1px dashed #e3e9f2;border-radius:10px}'
  +'.wk-b{display:flex;flex-direction:column;justify-content:center;gap:1px;text-align:left;border:1px solid transparent;border-radius:10px;padding:6px 9px;background:var(--bg);color:var(--fg);font:inherit;min-width:0;overflow:hidden}.wk-b b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wk-b small{font-size:12px;opacity:.85}.wk-b.now{box-shadow:inset 0 0 0 1.5px #2f5f9b55}'
  +'.wk-b.ka{cursor:pointer;border:2.5px solid #2f5f9b;box-shadow:0 0 0 3px #2f5f9b22}.wk-ka{display:inline-flex;align-items:center;gap:4px;margin-top:3px;align-self:flex-start;max-width:100%;background:#2f5f9b;color:#fff;border-radius:7px;padding:2px 7px;font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wk-ka svg{width:13px;height:13px;flex:none}'
  +'.wk-xk{display:inline-flex;align-items:center;gap:4px;margin-top:4px;border:0;background:#2f5f9b;color:#fff;border-radius:7px;padding:2px 7px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;text-align:left}.wk-xk svg{width:13px;height:13px}'
  +'.wk-hol{display:grid;place-items:center;border-radius:10px;background:repeating-linear-gradient(135deg,#f1f3f6 0 10px,#e9edf2 10px 20px);color:#66758a;font-weight:600;font-size:14px;text-align:center;padding:8px}.wk-hol span{writing-mode:vertical-rl;transform:rotate(180deg);letter-spacing:.06em}'
  +'.wk-off{display:grid;place-items:center;gap:4px;min-height:260px;border-radius:14px;background:repeating-linear-gradient(135deg,#f1f3f6 0 12px,#e9edf2 12px 24px);font-size:20px;font-weight:700;color:#46566c;text-align:center}.wk-off small{font-size:14px;font-weight:500;color:#66758a}'
  +'.wk-legend{margin:10px 0 0;font-size:12.5px;color:#66758a;display:flex;align-items:center;gap:6px}.wk-lk{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:6px;background:#2f5f9b;color:#fff}.wk-lk svg{width:13px;height:13px}'
  +'.tt-dialog .tt-tabs{margin:-20px -22px 6px!important;top:-20px!important;flex:none;border-radius:18px 18px 0 0}.tt-dialog .tt-tabs+.tt-head{margin-top:0!important;padding-top:0!important}.tt-dialog:has(.tt-tabs) .tt-head h2{display:none}.tt-dialog:has(.tt-tabs) .tt-wrap [style*="repeat("]{grid-template-rows:auto!important;grid-auto-rows:44px}.tt-dialog:has(.tt-tabs) .tt-head p{margin-top:0;font-size:13px}.wk-back{position:static;display:inline-flex;width:auto;max-width:max-content;align-self:flex-start;justify-self:start;margin:12px 16px 0;border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:9px;padding:5px 12px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}'
  +'.wk-b{cursor:pointer}.wk-b.off{background:repeating-linear-gradient(135deg,#f4f5f7 0 8px,#eceff3 8px 16px)!important;color:#66758a!important;border:1px dashed #b4bfcd}.wk-b.off b{text-decoration:line-through}.wk-offt{display:inline-block;margin-top:3px;font-size:12px;font-weight:700;color:#46566c}'
  +'.wk-e{background:none;cursor:pointer;padding:0}.wk-e:hover{background:#f6f9fd;border-color:#b9cbe3}.wk-v{display:flex;flex-direction:column;justify-content:center;gap:1px;text-align:left;border:2px dashed #2f5f9b;border-radius:10px;padding:6px 9px;background:#f3f7fc;color:#1f4270;font:inherit;cursor:pointer;min-width:0;overflow:hidden}.wk-v b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wk-v small{font-size:12px;color:#46566c}.wk-vk:hover{background:#eef3fa}.wk-vk{cursor:pointer;display:inline-block;margin-top:3px;align-self:flex-start;border:1.5px dashed #2f5f9b;border-radius:7px;padding:1px 6px;font-size:12px;font-weight:600;color:#1f4270;background:#fff}'
  +'.wk-mv{border:2px dashed var(--fg)!important}.wk-mvt{display:inline-block;margin-top:3px;font-size:12px;font-weight:700;color:#1f4270}'
  +'.wk-lv,.wk-lo{display:inline-block;width:16px;height:12px;border-radius:3px;vertical-align:-1px}.wk-lv{border:1.5px dashed #2f5f9b;background:#f3f7fc}.wk-lo{border:1px dashed #b4bfcd;background:#eceff3}'
  +'.vk-menu{position:absolute;z-index:20;width:250px;padding:6px;background:#fff;border:1px solid #dce3ef;border-radius:12px;box-shadow:0 12px 30px #1c2b4630}.vk-menu>b{display:block;padding:6px 10px 4px;font-size:13px;color:#66758a}.vk-menu button{display:flex;align-items:center;gap:6px;width:100%;padding:8px 10px;border:0;border-radius:8px;background:none;text-align:left;font:inherit;font-size:14px;color:#2f5f9b;cursor:pointer}.vk-menu button:hover{background:#f3f6fb}.vk-menu button.red{color:#c0392b}.vk-menu svg{width:16px;height:16px}'
  +'.vk-dlg{width:min(460px,calc(100vw - 24px));border:0;border-radius:18px;padding:18px 20px;box-shadow:0 20px 50px #1d2b4040;color:#24364f;font:15px/1.4 -apple-system,system-ui,sans-serif}.ti-steps{margin:4px 0 10px;padding-left:22px;display:grid;gap:6px;font-size:14.5px}.ti-steps b{color:#1f4270}.ti-help .ti-also{font-size:12.5px;color:#8a97a8}.vk-dlg.ti-help{width:min(520px,calc(100vw - 24px))}.vk-dlg.vk-wide{width:min(760px,calc(100vw - 24px))}.vk-wsd[open]{display:flex;flex-direction:column;max-height:calc(100dvh - 40px);overflow:hidden}.vk-wsd>*{flex:none}.vk-wsd .vk-dsc{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden;margin:0 -20px;padding:0 20px;border-top:1px solid #e6ebf3}.vk-wsd .vk-dsc>*{flex:none}.vk-wsd .vk-dsc>.vk-tsc{flex:0 1 auto;min-height:110px;overflow:auto;overscroll-behavior:contain;border-bottom:1px solid #e6ebf3}.vk-tsc thead th{position:sticky;top:0;background:#fff;z-index:1;box-shadow:0 1px 0 #dce3ef}.vk-nmseg{margin-top:-4px}.vk-nmseg[hidden]{display:none}.vk-dlg [hidden]{display:none!important}.vk-nm{font-weight:500;color:#66758a;font-size:11.5px;margin-left:4px}.wk-pmenu button{justify-content:space-between;white-space:nowrap;gap:12px}.wk-pmenu .wk-ori{display:flex;margin:4px 4px 6px}.wk-pmenu .wk-ori button{justify-content:center;flex:1;padding:5px 8px;font-size:13px}.wk-print .wk-port .wk-half{height:132mm;overflow:hidden;break-inside:avoid}.wk-print .wk-port .wk-half+.wk-half{margin-top:6mm}.wk-print .wk-port h1{font-size:12pt;margin:0 0 2mm}.wk-print .wk-port .wk-grid{grid-template-columns:14mm repeat(5,minmax(0,1fr));gap:1mm}.wk-print .wk-port .wk-b{padding:1mm 1.5mm}.wk-print .wk-port .wk-b b{font-size:8.5pt}.wk-print .wk-port .wk-b small{font-size:7pt}.wk-print .wk-port .wk-v{padding:1mm 1.5mm}.wk-print .wk-port .wk-v b{font-size:8.5pt}.wk-print .wk-port .wk-v small{font-size:7pt}.wk-print .wk-port .wk-h b{font-size:8.5pt}.wk-print .wk-port .wk-h span,.wk-print .wk-port .wk-t{font-size:7pt}.wk-pmenu button small{color:#8a97a8;font-size:12px}.wk-pmenu button.cur{font-weight:700}.vk-wsd .vk-a{display:none}.vk-wsd{position:relative}.vk-wsd .vk-wsp{position:absolute;top:13px;right:62px;width:36px;height:36px;display:grid;place-items:center;border:1px solid #cfd8e6;border-radius:10px;background:#fff;color:#2f5f9b;cursor:pointer;padding:0}.vk-wsd .vk-wsp:hover{background:#f6f9fd}.vk-wsd .vk-wsp svg{width:19px;height:19px}.vk-pp .vk-wsp{display:none}.vk-port h1{font-size:15pt;margin:0 0 2mm}.vk-port>.vk-sum{font-size:9pt;color:#555;margin:0 0 4mm}.vk-port .vk-stand{font-size:8pt;color:#777;margin-top:4mm}.vk-port .vk-wk span{break-inside:avoid}.vk-pp .vk-tsc{overflow:visible;max-height:none;border:0}.vk-pp .vk-dsc{display:block;overflow:visible;max-height:none;border:0;margin:0;padding:0}.vk-dlg::backdrop{background:#1d2b4055}.vk-dlg h3{margin:0 0 10px;font-size:18px}.vk-dlg label{display:grid;gap:3px;font-size:13px;font-weight:600;color:#46566c;margin:0 0 8px}.vk-dlg input,.vk-dlg select,.vk-dlg textarea{font:inherit;font-size:15px;padding:6px 9px;border:1px solid #cfd8e6;border-radius:9px;background:#fff;color:#24364f;box-sizing:border-box;width:100%}.vk-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.vk-2>label{min-width:0}.vk-dlg input[type=date]{-webkit-appearance:none;appearance:none;display:block;min-width:0;max-width:100%;width:100%;text-align:left;background:#fff}.vk-dlg input[type=date]::-webkit-date-and-time-value{text-align:left}.vk-dlg select,.vk-dlg input{min-height:40px;line-height:1.3}.vk-dlg select{height:40px;padding-top:0;padding-bottom:0}'
  +'.vk-seg{display:inline-flex;background:#eef3fa;border-radius:10px;padding:3px;margin:0 0 10px}.vk-seg button{border:0;background:none;padding:5px 14px;border-radius:8px;font:inherit;font-size:14px;font-weight:600;color:#46566c;cursor:pointer}.vk-seg button.on{background:#2f5f9b;color:#fff}.vk-sum{font-size:13px;color:#66758a;margin:4px 0 8px}.vk-a{display:flex;gap:8px;align-items:center;margin-top:8px}.vk-a span{flex:1}.vk-a button{border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:10px;padding:7px 14px;font:inherit;font-weight:600;cursor:pointer}.vk-a .vk-ok{background:#2f5f9b;border-color:#2f5f9b;color:#fff}.vk-a .vk-ok:disabled{opacity:.5}.vk-a .vk-del{color:#c0392b;border-color:#f0c9c4}'
  +'.wk-konto{padding:14px 18px 18px}.vk-top{display:grid;gap:14px;margin:0 0 12px}.vk-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;align-items:stretch}.vk-card{display:flex;flex-direction:column;border:1px solid #dce3ef;border-radius:14px;background:#fff;overflow:hidden;min-width:0}.vk-cb{flex:1;display:grid;gap:3px;align-content:start;text-align:left;padding:14px 18px;border:0;background:none;font:inherit;color:#24364f;margin:0;border-radius:0;width:100%}button.vk-cb{cursor:pointer}button.vk-cb:hover{background:#f6f9fd}.vk-cl{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#1f4270}.vk-cv{font-size:34px;font-weight:700;line-height:1.15;color:#24364f}.vk-cv.p{color:#2f5f9b}.vk-cs{font-size:13px;color:#66758a;min-height:18px}.vk-mini{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.vk-mini>span{display:grid;gap:1px;padding:7px 11px;background:#f4f7fb;border-radius:10px;font-size:12px;color:#66758a}.vk-mini b{font-size:18px;color:#24364f}.vk-mini i{font-style:normal;font-size:11.5px;color:#8a97a8}.vk-cf{display:flex;align-items:center;gap:10px;min-height:42px;padding:0 18px;border-top:1px solid #e6ebf3;background:#fafbfd;font-size:13px;color:#66758a}.vk-det{margin-left:auto;border:0;background:none;padding:4px 0;color:#2f5f9b;font:inherit;font-size:13px;font-weight:600;cursor:pointer}.vk-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.vk-sp{flex:1}'
  +'.vk-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.vk-ctl select{font:inherit;font-size:14px;height:36px;min-height:36px;padding:0 32px 0 12px;border:1px solid #cfd8e6;border-radius:10px;background-color:#fff;color:#24364f}.vk-hs{height:36px;box-sizing:border-box}.vk-hs{display:inline-flex;background:#eef3fa;border-radius:10px;padding:3px}.vk-hs button{border:0;background:none;padding:4px 10px;border-radius:8px;font:inherit;font-size:13px;font-weight:600;color:#46566c;cursor:pointer}.vk-hs button.on{background:#fff;color:#2f5f9b;box-shadow:0 1px 3px #1d2b4022}'
  +'.vk-btns{display:flex;flex-wrap:wrap;gap:8px}.vk-btns button{display:inline-flex;align-items:center;gap:6px;border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:10px;height:36px;padding:0 12px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.vk-btns .vk-new{background:#2f5f9b;border-color:#2f5f9b;color:#fff}'
  +'.vk-tab{width:100%;border-collapse:collapse;font-size:14px}.vk-tab th{text-align:left;font-size:12px;letter-spacing:.03em;text-transform:uppercase;color:#66758a;padding:6px 8px;border-bottom:1px solid #dce3ef}.vk-tab td{padding:7px 8px;border-bottom:1px solid #eef2f7}.vk-tab tr[data-vk]{cursor:pointer}.vk-tab tr[data-vk]:hover td{background:#f6f9fd}.vk-tab td.p{color:#2f5f9b;font-weight:700}.vk-tab td.m{color:#46566c;font-weight:700}.vk-tab td.r{font-weight:700;color:#24364f}.vk-tab tr.vk-hh td{background:#f3f6fb;font-weight:700;color:#1f4270}.vk-tab tr.vk-hh b{float:right}.vk-tab tr.dup td{opacity:.5}.vk-tab tr.bad td{color:#46566c;font-style:italic}.vk-empty{color:#66758a;font-size:14px}.vk-prev{max-height:280px;overflow:auto;margin-top:8px}'
  +'.tt-dialog .tt-coll{display:none!important}.tt-more{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.tt-more button{display:inline-flex;align-items:center;gap:6px;border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:99px;padding:5px 12px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}.tt-more button.on{background:#eef3fa;border-color:#2f5f9b}.tt-more i{font-style:normal;font-size:12px;font-weight:700;color:#46566c;background:#eef3fa;border-radius:99px;padding:0 7px}.tt-more button.on i{background:#fff}.tt-more .ch{font-size:11px;color:#66758a}'
  +'.vk-h4{margin:14px 0 6px;font-size:15px;color:#1f4270}.vk-wk{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0 4px}.vk-wk span{display:grid;min-width:64px;padding:4px 7px;border:1px solid #dce3ef;border-radius:9px;font-size:11.5px;color:#66758a}.vk-wk b{font-size:12px;color:#46566c}.vk-wk i{font-style:normal;font-size:16px;font-weight:700;color:#2f5f9b}.vk-wk span.off{background:repeating-linear-gradient(135deg,#f4f5f7 0 6px,#eceff3 6px 12px)}.vk-wk span.off i{font-size:12px;color:#8a97a8}.vk-ws-t{margin-top:4px}.vk-scroll{max-height:max(260px,calc(100dvh - 430px));overflow:auto;overscroll-behavior:contain;border-bottom:1px solid #e6ebf3}.vk-scroll thead th{position:sticky;top:0;background:#fff;z-index:1;box-shadow:0 1px 0 #dce3ef}.vk-seg.vk-real{margin:0;padding:2px}.vk-seg.vk-real button{padding:4px 10px;font-size:12.5px}.vk-dh{margin:-2px 0 4px}.vk-wk em{font-style:normal;font-size:11px;font-weight:700;margin-left:4px}.vk-wk em.p{color:#2e8a4f}.vk-wk em.m{color:#c2413a}.vk-ws-t td.p{color:#2e8a4f;font-weight:700}.vk-ws-t td.m{color:#c2413a;font-weight:700}.vk-ws-t tr.vk-ex td:first-child{font-style:italic}.vk-pp .vk-real{display:none}.vk-mode button{padding:5px 12px}.vk-chk{display:flex!important;align-items:flex-start;gap:8px;font-weight:500!important}.vk-chk input{width:18px!important;height:18px;min-height:0!important;margin:1px 0 0;flex:none;accent-color:#2f5f9b}.wk-trip{display:block;width:calc(100% + 12px);margin:4px -6px 0;padding:3px 8px;border:0;background:#e9e4f7;color:#4b3b80;font:inherit;font-size:12px;font-weight:700;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;border-radius:0}.wk-trip.s{border-radius:7px 0 0 7px;margin-left:0;width:calc(100% + 6px)}.wk-trip.e{border-radius:0 7px 7px 0;width:calc(100% + 6px)}.wk-trip.s.e{border-radius:7px;width:100%}.vk-src{display:inline-block;margin-left:4px;padding:0 5px;border-radius:5px;background:#eef3fa;color:#5a6b82;font-size:10.5px;font-weight:600}.vk-pmenu button{flex-wrap:wrap}.vk-pmenu button small{flex-basis:100%;padding-left:22px;font-size:12px;color:#7a889b}.vk-mini b em{font-style:normal;font-size:12px;margin-left:5px}.vk-mini b em.p,.vk-sd.p{color:#2e8a4f}.vk-mini b em.m,.vk-sd.m{color:#c2413a}.vk-sd{font-style:normal;font-weight:700}.vk-big .vk-cf{display:flex;align-items:center;justify-content:space-between;gap:8px}'
  +'.wk-print{display:none}'
  +'@media (max-width:700px){.wk-grid{grid-template-columns:46px repeat(5,minmax(0,1fr))}.wk-b{padding:4px 5px}.wk-b b{font-size:12px}.wk-b small{display:none}.wk-nav>b{min-width:0;font-size:14px}}'
  +'@media print{html.vk-printing .vk-pp{font:10pt/1.4 -apple-system,system-ui,sans-serif}html.vk-printing .vk-tab td,html.vk-printing .vk-tab th{padding:1.5mm 2mm}html.wk-printing,html.wk-printing body{background:#fff!important}html.wk-printing body>*:not(.wk-print){display:none!important}html.wk-printing .wk-print{display:block!important}.wk-page{break-after:page;font:10pt/1.3 -apple-system,system-ui,"Segoe UI",sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}.wk-page:last-child{break-after:auto}.wk-page h1{font-size:14pt;margin:0 0 4mm}.wk-print .wk-grid{gap:1.5mm;grid-template-columns:18mm repeat(5,minmax(0,1fr))}.wk-print .wk-b{border-radius:2mm;padding:1.5mm 2mm}.wk-print .wk-b b{font-size:10pt}.wk-print .wk-b small{font-size:8pt}.wk-print .wk-ka,.wk-print .wk-xk{font-size:8pt}.wk-print .wk-e{border-color:#ccd}.wk-print .wk-off{min-height:120mm}}';
 document.head.append(st);
})();
;

/* ==== abrechnung.js ==== */
/* 1.658: Stundenabrechnungen einlesen (Untis-Export „Vertretungen / Entfälle / WertKorrektur“, Halbjahresabrechnung als Text-PDF,
   eigene Aufzeichnungen) – mit Abgleich gegen die eigenen Konto-Einträge – und Verlauf Mehr-/Minderunterricht über alle Schuljahre.
   Gespeichert in notenrechner-abrechnung-v1 (reist im Backup mit): {recs:{'2022/23|1':{…}}, lists:{'2025/26|2':{…}}, soll:{def:23.5,'2025/26':…}} */
(()=>{
 const AK='notenrechner-abrechnung-v1';
 const K=()=>window.classroomKonto;
 const aget=()=>{try{const v=JSON.parse(localStorage.getItem(AK)||'{}');return v&&typeof v==='object'?{recs:{},lists:{},soll:{},...v}:{recs:{},lists:{},soll:{}}}catch{return {recs:{},lists:{},soll:{}}}};
 const aput=v=>{try{localStorage.setItem(AK,JSON.stringify(v))}catch{}};
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const num=s=>{const m=String(s??'').replace(/[−–]/g,'-').replace(/\s/g,'').match(/^([+-]?)(\d+)(?:,(\d*))?$/);return m?(m[1]==='-'?-1:1)*parseFloat(m[2]+'.'+(m[3]||'0')):null};
 const f2=(v,sign)=>{if(v==null||isNaN(v))return '–';const r=Math.round(v*100)/100;let s=Math.abs(r).toLocaleString('de-DE',{minimumFractionDigits:r%1?2:1,maximumFractionDigits:2});if(/,\d0$/.test(s))s=s.slice(0,-1);return (r<0?'−':sign&&r>0?'+':r===0&&sign?'±':'')+s};
 const hs=v=>(v>0?'+':v<0?'−':'±')+Math.abs(v).toLocaleString('de-DE');
 const syShort=a=>a+'/'+String(+a+1).slice(2);
 const hkey=(sy,h)=>sy+'|'+h,hname=(sy,h)=>h+'. Hj '+sy;
 const isoOf=(sy,d,m)=>{const a=+sy.slice(0,4),y=m>=8?a:a+1;return y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0')};
 const halfOf=ds=>K().syOf(ds);
 /* Soll je Woche: aus der letzten Abrechnung, sonst gespeicherte Vorgabe */
 /* Stundenplan-Ø nur für Halbjahre, in denen die App schon geführt wurde (erster eigener Konto-Eintrag) */
 const planOK=(sy,h)=>{const d=K().vget().filter(e=>!e.src).map(e=>e.date).sort()[0];if(!d)return false;const o=halfOf(d);return sy+h>=o.sy+o.half};
 /* Soll je Woche je Schuljahr: eigener Wert, sonst der zuletzt bekannte (Abrechnung oder Eingabe) bis zu diesem Schuljahr */
 const soll=sy=>{const A=aget();if(sy&&A.soll[sy])return A.soll[sy];const c=[...Object.entries(A.soll).filter(([k])=>/^\d{4}\//.test(k)),...Object.values(A.recs).filter(r=>r.soll).map(r=>[r.sy,r.soll])].filter(([k])=>!sy||k<=sy).sort((a,b)=>a[0].localeCompare(b[0]));return c.at(-1)?.[1]||A.soll.def||null};

 /* ---------- PDF lesen ---------- */
 function lines(pages){const out=[];pages.forEach((p,pi)=>{const L=[];for(const it of p.items){if(!String(it.s).trim())continue;let l=L.find(z=>Math.abs(z.y-it.y)<2.5);if(!l)L.push(l={y:it.y,items:[]});l.items.push(it)}
  L.sort((a,b)=>a.y-b.y).forEach(l=>{l.items.sort((a,b)=>a.x-b.x);l.page=pi;l.text=l.items.map(i=>i.s.trim()).join(' ').replace(/\s+/g,' ');out.push(l)})});return out}
 const kv=t=>{const o={};for(const p of t.split(/;\s*/)){const i=p.indexOf('=');if(i>0)o[p.slice(0,i).trim()]=p.slice(i+1).trim()}return o};
 const JOIN=(a,b)=>!a?b:(/[^\s]-$/.test(a)||(/[a-zäöüß]$/.test(a)&&/^[a-zäöüß]/.test(b)&&!/^[eg][AN]$/.test(b)))?a+b:a+' '+b;
 const ROW=/^(\d{1,2})\.(\d{1,2})\.(?:\s*[–-]\s*(\d{1,2})\.(\d{1,2})\.)?\s+(?:\/\s*)?([A-Z][a-z])(?:\/(\d{1,2}(?:\/\d{1,2})*))?(?:[–-][A-Z][a-z])?(?:\s+ganzt\.)?\s+([+\-−]?[A-Z]{1,2})\s+([+\-−]?\d+)\s+([+\-−]?\d+)\s*(.*)$/;
 /* 1.663: alle Posten der Halbjahresabrechnung (Textfassung) samt Beiblatt anteiliger Unterricht */
 function details(PL){const rows=[],ant=[],notes=[];let mode='';
  for(const l of PL){const t=l.text;if(/^Posten\b/.test(t)){mode='r';continue}if(/^Umrechnung anteilig/.test(t)){mode='a';ant.push({title:t,cells:[]});continue}if(/^Datenzeile|^Schuljahr=/.test(t))break;
   if(mode==='r'){const lab=l.items.filter(i=>i.x<300).map(i=>i.s.trim()).join(' '),v=l.items.filter(i=>i.x>=300&&i.x<365).map(i=>i.s.trim()).join(' '),e=l.items.filter(i=>i.x>=365).map(i=>i.s.trim()).join(' ');
    if(!lab&&!v&&e&&rows.length){rows.at(-1).e+=(rows.at(-1).e?'\n':'')+e;continue}if(lab)rows.push({l:lab,v,e});continue}
   if(mode==='a'){if(/^Wochen im Halbjahr/.test(t)){ant.at(-1).note=t;mode='n';continue}const A2=ant.at(-1);if(!A2.hx){A2.hx=l.items.map(i=>i.x);A2.cells.push(l.items.map(i=>i.s.trim()));continue}const row=A2.hx.map(()=>'');for(const it of l.items){const str=it.s,toks=str.split(/(\s+)/);let pos=0;for(const tk of toks){const tx=it.x+(it.w||0)*(pos/Math.max(1,str.length));pos+=tk.length;if(!tk.trim())continue;let c=0;A2.hx.forEach((hx,j)=>{if(tx>=hx-3)c=j});row[c]=(row[c]?row[c]+' ':'')+tk}}A2.cells.push(row);continue}
   if(mode==='n'&&t)notes.push(t)}
  return rows.length?{rows,ant,notes}:null}
 function parse(pages,name){const L=lines(pages),all=L.map(l=>l.text).join('\n');const R={name,sy:null,kind:'',recs:[],rows:[],sums:{},info:{},zeit:null,secs:[]};
  const m=all.match(/(\d{4})\s*\/\s*(\d{4})/);if(m)R.sy=syShort(m[1]);
  const pageSrc=pi=>{const t=L.filter(l=>l.page===pi).map(l=>l.text).join(' ');return /eigene Aufzeichnung/i.test(t)?'eigen':/Untis/.test(t)?'untis':'liste'};
  const z=all.match(/WertKorrektur\s*:\s*(\d{1,2})\.(\d{1,2})\.\s*-\s*(\d{1,2})\.(\d{1,2})\./);
  let cols=null,last=null,lastY=0,lastPage=-1,s1={};
  L.forEach((l,i)=>{const t=l.text;
   if(/^Schuljahr=/.test(t)){const o=kv(t),sy=o.Schuljahr?syShort(o.Schuljahr.slice(0,4)):R.sy;
    if(o.Stand!=null&&o.Halbjahr){R.recs.push({sy,half:+o.Halbjahr,src:'schule',soll:num(o.Soll),ist:num(o.Erteilt),diff:num(o.Differenz),ueb:num(o.Uebertrag),stand:num(o.Stand),pm:o.PlusMinusJahr?num(o.PlusMinusJahr):null,sek:s1[o.Halbjahr]||null,det:details(L.filter(x=>x.page===l.page)),datum:(L.filter(x=>x.page===l.page).map(x=>x.text).join(' ').match(/Abrechnung vom (\d\d\.\d\d\.\d{4})/)||[])[1]||''})}
    else if(o.Halbjahr&&o.Summe!=null)R.secs.push({sy,half:+o.Halbjahr,sum:num(o.Summe),src:/eigen/i.test(o.Quelle||'')||o.Status==='vorlaeufig'&&!/Untis/.test(o.Quelle||'')?'eigen':'untis'});
    return}
   {const sk=t.match(/^Sekundarbereich ([12]) ([\d,]+)/);if(sk){const hp=(L.filter(x=>x.page===l.page).map(x=>x.text).join(' ').match(/Halbjahr: (\d)/)||[])[1]||'?';(s1[hp]=s1[hp]||{})['s'+sk[1]]=num(sk[2])}}
   const sm=t.match(/^(Vertretungen|Vertretung nicht zu zählen|Entfälle|Entfall nicht zu zählen|Summe|Bereitschaften \S+|Pausenaufsicht\S*(?: \S+)?):\s*(-?\d+)$/);if(sm){R.sums[sm[1]]=+sm[2];last=null;return}
   if(/^Datum\b/.test(t)&&/Grund/.test(t)){const x=n=>l.items.find(it=>new RegExp('^'+n).test(it.s.trim()))?.x;cols={kl:x('Klasse'),gr:x('Grund'),tx:x('Text')};last=null;return}
   if(!cols)return;
   const left=l.items.filter(it=>it.x<(cols.kl??cols.gr)-4).map(it=>it.s.trim()).join(' ').replace(/\s+/g,' ');
   const r=ROW.exec(left);const at=x=>x<(cols.kl??cols.gr)-4?'fach':cols.kl!=null&&x<cols.gr-4?'cls':cols.tx==null||x<cols.tx-4?'grund':'text';
   if(r){if(!R.sy)return;const o={date:isoOf(R.sy,+r[1],+r[2]),endDate:r[3]?isoOf(R.sy,+r[3],+r[4]):'',day:r[5],les:r[6]?r[6].split('/').map(Number):[],art:r[7].replace('−','-'),wert:+r[8].replace('−','-'),fach:r[10]||'',cls:'',grund:'',text:'',src:pageSrc(l.page)};
    for(const it of l.items){const c=at(it.x);if(c!=='fach')o[c]=JOIN(o[c],it.s.trim())}R.rows.push(o);last=o;lastY=l.y;lastPage=l.page;return}
   if(last&&l.page===lastPage&&l.y-lastY<16&&!/^(Periode|COPERNICUS|D-\d|Summe|Fortsetzung|Datenzeile)/.test(t)){for(const it of l.items){const c=at(it.x);last[c]=JOIN(last[c],it.s.trim())}lastY=l.y;return}
   last=null});
  if(z&&R.sy)R.zeit=[isoOf(R.sy,+z[1],+z[2]),isoOf(R.sy,+z[3],+z[4])];
  R.kind=R.recs.length?'schule':R.rows.length?(R.rows.every(r=>r.src==='eigen')?'eigen':'liste'):'';
  return R}

 /* ---------- Zeilen in Konto-Einträge umwandeln ---------- */
 const PL={Vertretung:'Vertretung',Klausur:'Klausuraufsicht','Sondereins.':'Sondereinsatz'};
 function toEntries(R){const rows=R.rows.filter(r=>!/^[+-]?(P|B)$/.test(r.art));const info=R.rows.length-rows.length;const used=new Set(),out=[];
  const mv=/^->\s*(\d{1,2})\.(\d{1,2})\.\s*\/\s*(\d{1,2})/;
  for(const r of rows){if(r.wert!==0||!/E|F/.test(r.art))continue;const g=mv.exec(r.grund);if(!g)continue;const td=isoOf(R.sy,+g[1],+g[2]),tl=+g[3];
   const v=rows.find(x=>!used.has(x)&&x.wert===0&&/V/.test(x.art)&&x.date===td&&x.les.includes(tl));if(v)used.add(v);used.add(r);
   out.push({kind:'move',date:r.date,from:r.les[0]-1,to:r.les.at(-1)-1,bFrom:r.les[0]-1,bTo:r.les.at(-1)-1,n:0,sign:0,label:'Verlegt',cls:r.cls,lab:[r.fach,r.cls].filter(Boolean).join(' · '),ref:'',toDate:td,toFrom:tl-1,src:r.src})}
  const base=[];for(const r of rows){if(used.has(r))continue;if(r.wert===0&&/V/.test(r.art)){used.add(r);continue}
   const allday=!r.les.length,o={date:r.date,from:allday?0:r.les[0]-1,to:allday?0:r.les.at(-1)-1,src:r.src,r,w:r.wert,allday,endDate:r.endDate,k:Math.sign(r.wert)};
   const p=base.at(-1);if(p&&!allday&&!p.allday&&p.date===o.date&&p.k===o.k&&p.r.cls===r.cls&&p.r.fach===r.fach&&p.r.grund===r.grund&&p.r.text===r.text&&p.r.art===r.art&&o.from===p.to+1){p.to=o.to;p.w+=r.wert;p.cnt=(p.cnt||1)+1;continue}base.push(o)}
  for(const b of base){const r=b.r,n=b.allday?Math.abs(b.w):b.k===0?b.to-b.from+1:Math.abs(b.w);let e;
   if(b.k>0){const lab=r.grund==='SV'||b.allday&&!PL[r.grund]?(r.text||r.fach||r.grund):(PL[r.grund]||r.grund||'Vertretung');e={sign:1,n,label:lab,note:[r.fach!==lab?r.fach:'',r.text!==lab&&r.text!==r.fach?r.text:''].filter(Boolean).join(' · ')}}
   else{const g=r.grund.replace(/^->\s*/,'');e={sign:-1,n,label:'Entfall',note:[g&&g!=='Entfall'?g:'',r.fach].filter(Boolean).join(' · ')};if(b.k===0)e.nominus=true}
   out.push({...e,date:b.date,from:b.from,to:b.to,cls:r.cls,src:b.src,...(b.allday?{allday:true}:{}),...(b.endDate?{endDate:b.endDate}:{})})}
  for(const e of out)e.imp=[e.date,e.kind||'',e.allday?'T':e.from+'-'+e.to,e.kind==='move'?e.toDate+'/'+e.toFrom:K().val(e),e.cls].join('|');
  out.sort((a,b)=>a.date.localeCompare(b.date)||a.from-b.from);return {list:out,info}}

 /* ---------- Abgleich mit den eigenen Einträgen ---------- */
 function compare(cands,from,to){const own=K().vget().filter(e=>e.date>=from&&e.date<=to),used=new Set(),G={same:[],neu:[],abw:[],only:[],dup:[]};const imps=new Set(K().vget().map(e=>e.imp).filter(Boolean));
  const ov=(a,b)=>a.allday||b.allday||a.from<=b.to&&b.from<=a.to;
  for(const c of cands){if(imps.has(c.imp)){G.dup.push(c);continue}
   const O=own.filter(o=>!used.has(o)&&o.date===c.date&&(o.kind==='move')===(c.kind==='move')&&ov(o,c));
   if(!O.length){G.neu.push({c});continue}O.forEach(o=>used.add(o));const sv=O.reduce((a,o)=>a+K().val(o),0);
   (sv===K().val(c)?G.same:G.abw).push({c,O})}
  G.only=own.filter(o=>!used.has(o)&&!(o.imp&&cands.some(c=>c.imp===o.imp)));G.empty=!own.length;return G}

 /* ---------- Dialog: Dateien wählen, Vorschau, übernehmen ---------- */
 function pick(){const inp=document.createElement('input');inp.type='file';inp.accept='application/pdf,.pdf';inp.multiple=true;inp.onchange=()=>{if(inp.files.length)read([...inp.files])};inp.click()}
 async function read(files){const out=[];for(const f of files){try{const rd=(()=>{try{return document.getElementById('view-noten')?.contentWindow?.classroomPdfItems}catch{return null}})()||window.classroomPdfItems;if(!rd)throw new Error('Der PDF-Leser ist noch nicht bereit. Bitte kurz warten und noch einmal versuchen.');const pg=await rd(f,{maxPages:40});out.push(parse(pg,f.name))}catch(e){out.push({name:f.name,err:e.message||'nicht lesbar'})}}preview(out)}
 window.classroomAbrechnungParse=(pages,name)=>parse(pages,name);
 function preview(F){const host=K()?.host();if(!host)return;const q=document.createElement('dialog');q.className='vk-dlg vk-wide ab-dlg';const A=aget();const plan=[];let h='<h3>Abrechnung einfügen</h3><div class="ab-sc">';
  const order={schule:0,eigen:1,liste:2};F.sort((a,b)=>(a.sy||'').localeCompare(b.sy||'')||(order[a.kind]??3)-(order[b.kind]??3));
  const chain=Object.fromEntries(Object.values(A.recs).map(r=>[hkey(r.sy,r.half),r]));
  for(const R of F){
   if(R.err||!R.kind){h+='<section class="ab-f ab-bad"><b>'+esc(R.name)+'</b><p>'+(R.err?esc(R.err):'Kein bekanntes Format erkannt – erwartet wird ein Untis-Export („Vertretungen / Entfälle / WertKorrektur“) oder eine Stundenabrechnung als Text-PDF.')+'</p></section>';continue}
   if(R.kind==='schule'){h+='<section class="ab-f"><header><b>'+esc(R.name)+'</b><span>Abrechnung der Schule · '+esc(R.sy)+'</span></header><table class="vk-tab ab-t"><thead><tr><th>Halbjahr</th><th>Erteilt</th><th>Differenz</th><th>Übertrag</th><th>Stand</th><th></th></tr></thead><tbody>';
    for(const r of R.recs){const k=hkey(r.sy,r.half),old=A.recs[k],hints=[];const prevK=r.half===2?hkey(r.sy,1):hkey(syShort(+r.sy.slice(0,4)-1),2),prev=chain[prevK];
     if(prev&&Math.abs(prev.stand-r.ueb)>.005)hints.push('Übertrag '+f2(r.ueb,1)+' passt nicht zum Stand '+f2(prev.stand,1)+' aus '+hname(prev.sy,prev.half));
     if(!prev&&Math.abs(r.ueb)>.005)hints.push('Kein Vorhalbjahr vorhanden – Übertrag '+f2(r.ueb,1)+' wird als Startwert genommen');
     if(r.ist!=null&&r.soll!=null&&r.diff!=null&&Math.abs(r.ist-r.soll-r.diff)>.005)hints.push('Differenz rechnerisch '+f2(r.ist-r.soll,1));
     if(Math.abs(r.ueb+r.diff-r.stand)>.005)hints.push('Stand rechnerisch '+f2(r.ueb+r.diff,1));
     {const W=planOK(r.sy,r.half)?K().wochenstunden(r.sy,r.half)?.[r.half]:null;if(r.sek&&W?.avg!=null){const sk=(r.sek.s1||0)+(r.sek.s2||0);if(Math.abs(sk-W.avg)>=.5)hints.push('Sek I + II laut Abrechnung '+f2(sk)+' · dein Stundenplan Ø '+f2(Math.round(W.avg*10)/10))}}
     if(r.half===2&&r.pm!=null){const own=K().vget().filter(e=>halfOf(e.date).sy===r.sy&&!e.src);if(own.length){const s=own.reduce((a,e)=>a+K().val(e),0);if(s!==r.pm)hints.push('Jahresbilanz laut Abrechnung '+hs(r.pm)+' Std. · deine Einträge '+hs(s))}}
     chain[k]=r;plan.push({t:'rec',r});
     h+='<tr><td>'+r.half+'. Halbjahr'+(r.datum?'<small> vom '+esc(r.datum)+'</small>':'')+'</td><td>'+f2(r.ist)+'</td><td class="'+(r.diff>0?'p':r.diff<0?'m':'')+'">'+f2(r.diff,1)+'</td><td>'+f2(r.ueb,1)+'</td><td><b>'+f2(r.stand,1)+'</b></td><td>'+(old?'<small class="ab-tag">ersetzt '+(old.src==='schule'?'vorhandene':'vorläufige')+'</small>':'<small class="ab-tag ok">neu</small>')+'</td></tr>'+(hints.length?'<tr class="ab-hint"><td colspan="6">'+hints.map(esc).join('<br>')+'</td></tr>':'')}
    h+='</tbody></table></section>';continue}
   /* Liste (Untis oder eigene Aufzeichnungen) */
   const {list,info}=toEntries(R);const halves=[...new Set(list.map(e=>halfOf(e.date).half))];
   for(const hv of (halves.length?halves:[1])){const L=list.filter(e=>halfOf(e.date).half===hv);if(!L.length)continue;const src=L.every(e=>e.src==='eigen')?'eigen':'untis';
    const from=R.zeit&&halves.length===1?R.zeit[0]:K().halfRanges(R.sy)[hv][0],to=R.zeit&&halves.length===1?R.zeit[1]:(()=>{const b=K().halfRanges(R.sy)[hv][1];const d=new Date(b+'T12:00:00');d.setDate(d.getDate()-1);return K().iso(d)})();
    const G=compare(L,from,to),sum=L.reduce((a,e)=>a+K().val(e),0),ref=halves.length===1&&R.sums.Summe!=null?R.sums.Summe:(R.secs.find(s=>s.half===hv)?.sum??null);
    const ownSum=K().vget().filter(e=>e.date>=from&&e.date<=to).reduce((a,e)=>a+K().val(e),0);const id=plan.length;
    plan.push({t:'list',sy:R.sy,half:hv,src,G,sum,zeit:[from,to],sums:halves.length===1?R.sums:{},file:R.name,raw:R.rows.filter(r=>halfOf(r.date).half===hv).map(r=>[r.date,r.endDate||'',r.day,r.les.join('/'),r.art,r.wert,r.fach,r.cls,r.grund,r.text])});
    const row=(x,cls,extra)=>{const e=x.c||x,d=new Date(e.date+'T12:00:00');return '<tr class="'+(cls||'')+'"><td>'+K().DAYS[(d.getDay()+6)%7]+' '+K().dm(d)+(e.endDate?'–'+K().dm(new Date(e.endDate+'T12:00:00')):'')+'</td><td>'+(e.kind==='move'?(e.from+1)+'. Std. → '+K().dm(new Date(e.toDate+'T12:00:00'))+' '+(e.toFrom+1)+'.':K().stdTxt(e))+'</td><td>'+esc(e.label)+'</td><td>'+esc(e.cls)+'</td><td>'+esc(e.note)+'</td><td class="'+(K().val(e)>0?'p':K().val(e)<0?'m':'')+'">'+(e.kind==='move'?'±0':K().sgn(K().val(e))+(e.nominus?' <small class="vk-nm">ohne Minus</small>':''))+'</td>'+(extra||'')+'</tr>'};
    const zero=G.neu.filter(x=>K().val(x.c)===0),live=G.neu.filter(x=>K().val(x.c)!==0);
    h+='<section class="ab-f" data-p="'+id+'"><header><b>'+esc(R.name)+'</b><span>'+(src==='eigen'?'eigene Aufzeichnungen':'Untis-Export')+' · '+hv+'. Halbjahr '+esc(R.sy)+' · '+K().dm(new Date(from+'T12:00:00'))+'–'+K().dm(new Date(to+'T12:00:00'))+'</span></header>'
     +'<div class="ab-sum"><span>'+(src==='eigen'?'Liste':'Untis')+' <b>'+hs(ref??sum)+'</b></span>'+(ref!=null&&ref!==sum?'<span class="ab-warn">erkannt '+hs(sum)+' – bitte prüfen</span>':'')+(G.empty?'<span>bisher keine eigenen Einträge in diesem Zeitraum</span>':'<span>deine Aufzeichnung <b>'+hs(ownSum)+'</b></span><span class="'+(ownSum===(ref??sum)?'ab-ok':'ab-warn')+'">'+(ownSum===(ref??sum)?'stimmt überein ✓':'Unterschied '+hs((ref??sum)-ownSum))+'</span>')+'</div>';
    if(!G.empty&&G.abw.length)h+='<h4 class="ab-h abw">Weicht ab <small>'+G.abw.length+'</small></h4><table class="vk-tab ab-t">'+G.abw.map((x,j)=>row(x,'',' <td class="ab-ch"><span class="vk-seg" data-abw="'+id+':'+j+'"><button type="button" data-v="u" class="on">Untis</button><button type="button" data-v="m">meins</button></span></td>')+'<tr class="ab-own"><td colspan="7">bei dir: '+x.O.map(o=>esc(o.label)+' '+esc(o.cls)+' '+(o.kind==='move'?'verlegt':K().sgn(K().val(o))+(o.nominus?' ohne Minus':''))).join(' · ')+'</td></tr>').join('')+'</table>';
    if(live.length)h+='<h4 class="ab-h neu">'+(G.empty?'Wird übernommen':'Fehlt bei dir')+' <small>'+live.length+'</small></h4><table class="vk-tab ab-t">'+live.map(x=>row(x,'','<td class="ab-ch"><input type="checkbox" checked data-neu="'+id+':'+G.neu.indexOf(x)+'" aria-label="übernehmen"></td>')).join('')+'</table>';
    if(!G.empty&&G.only.length)h+='<h4 class="ab-h only">Fehlt in '+(src==='eigen'?'der Liste':'Untis')+' <small>'+G.only.length+'</small></h4><p class="ab-note">Diese Einträge hast nur du. Sie bleiben erhalten – ggf. in der Schule nachfragen.</p><table class="vk-tab ab-t">'+G.only.map(o=>row(o,'','<td></td>')).join('')+'</table>';
    if(zero.length)h+='<details class="ab-d"><summary>Ohne Wirkung auf das Konto <small>'+zero.length+' · Verlegungen, Entfall der nicht zählt</small></summary><table class="vk-tab ab-t">'+zero.map(x=>row(x,'','<td class="ab-ch"><input type="checkbox" checked data-neu="'+id+':'+G.neu.indexOf(x)+'"></td>')).join('')+'</table></details>';
    if(G.same.length)h+='<details class="ab-d"><summary>Stimmt überein ✓ <small>'+G.same.length+'</small></summary><table class="vk-tab ab-t">'+G.same.map(x=>row(x,'','<td></td>')).join('')+'</table></details>';
    if(G.dup.length)h+='<p class="ab-note">'+G.dup.length+(G.dup.length===1?' Eintrag ist':' Einträge sind')+' schon importiert und werden übersprungen.</p>';
    if(info&&src==='untis')h+='<p class="ab-note">'+info+(info===1?' Zeile':' Zeilen')+' zu Pausenaufsicht und Bereitschaft '+(info===1?'wird':'werden')+' nur als Info gespeichert.</p>';
    h+='</section>'}}
  h+='</div><div class="vk-a"><span class="ab-cnt"></span><button type="button" class="vk-c0">Abbrechen</button><button type="button" class="vk-ok">Übernehmen</button></div><button type="button" class="ab-x" aria-label="Schließen">'+K().I(K().IC.x)+'</button>';
  q.innerHTML=h;host.append(q);
  const cnt=()=>{const n=q.querySelectorAll('[data-neu]:checked').length+q.querySelectorAll('[data-abw] .on[data-v="u"]').length,r=plan.filter(p=>p.t==='rec').length;q.querySelector('.ab-cnt').textContent=[n?n+' Einträge':'',r?r+' Halbjahresabrechnung'+(r>1?'en':''):''].filter(Boolean).join(' · ')||'nichts Neues';q.querySelector('.vk-ok').disabled=!n&&!r&&!plan.some(p=>p.t==='list')};
  q.addEventListener('change',cnt);q.querySelectorAll('[data-abw] button').forEach(b=>b.onclick=()=>{b.parentNode.querySelectorAll('button').forEach(z=>z.classList.toggle('on',z===b));cnt()});cnt();
  const end=()=>{q.close();q.remove()};q.querySelector('.vk-c0').onclick=end;q.querySelector('.ab-x').onclick=end;
  q.querySelector('.vk-ok').onclick=()=>{const A=aget();let V=K().vget();let nE=0;
   plan.forEach((p,id)=>{if(p.t==='rec'){const r=p.r;A.recs[hkey(r.sy,r.half)]={...r,at:K().iso(new Date())};if(r.soll)A.soll[r.sy]=A.soll[r.sy]||r.soll;return}
    p.G.neu.forEach((x,j)=>{if(q.querySelector('[data-neu="'+id+':'+j+'"]')?.checked){V.push({...x.c,id:K().vid()});nE++}});
    p.G.abw.forEach((x,j)=>{if(q.querySelector('[data-abw="'+id+':'+j+'"] .on')?.dataset.v==='u'){const ids=new Set(x.O.map(o=>o.id));V=V.filter(e=>!ids.has(e.id));V.push({...x.c,id:K().vid()});nE++}});
    const k=hkey(p.sy,p.half),old=A.lists[k];if(!old||old.src!=='untis'||p.src==='untis')A.lists[k]={src:p.src,sum:p.sum,zeit:p.zeit,sums:p.sums,file:p.file,raw:p.raw,at:K().iso(new Date())}});
   K().vput(V);aput(A);end();K().refresh();try{window.classroomToast?.([nE?nE+' Einträge übernommen':'',plan.filter(p=>p.t==='rec').length?'Abrechnungen gespeichert':''].filter(Boolean).join(' · ')||'Nichts geändert')}catch{}};
  q.showModal()}

 /* ---------- Verlauf über alle Schuljahre ---------- */
 function halvesUntilNow(first){const out=[];let [sy,h]=first;const now=halfOf(K().iso(new Date()));for(let i=0;i<40;i++){out.push([sy,h]);if(sy===now.sy&&h===now.half)break;if(h===1)h=2;else{h=1;sy=syShort(+sy.slice(0,4)+1)}}return out}
 function model(){const A=aget(),V=K().vget();const keys=[...Object.values(A.recs).map(r=>[r.sy,r.half]),...Object.keys(A.lists).map(k=>{const [s,h]=k.split('|');return [s,+h]}),...V.map(e=>{const x=halfOf(e.date);return [x.sy,x.half]})];
  if(!keys.length)return [];keys.sort((a,b)=>(a[0]+a[1]).localeCompare(b[0]+b[1]));const rows=[];let stand=0,exact=true;
  for(const [sy,h] of halvesUntilNow(keys[0])){const k=hkey(sy,h),rec=A.recs[k],lst=A.lists[k],E=V.filter(e=>{const x=halfOf(e.date);return x.sy===sy&&x.half===h}),hrs=E.length?E.reduce((a,e)=>a+K().val(e),0):lst?.sum??null;
   const so=soll(sy)||23.5;
   if(rec){stand=rec.stand;exact=true;rows.push({sy,h,src:'schule',hrs:h===2?rec.pm:hrs,ist:rec.ist,diff:rec.diff,stand:rec.stand,soll:rec.soll});continue}
   const W=planOK(sy,h)?K().wochenstunden(sy,h)?.[h]:null;let ist=W?.avg!=null&&W.n?Math.round(W.avg*100)/100:null,diff=ist!=null?ist-so:0,yh=null,weeks=null;
   if(h===2){const Y=V.filter(e=>halfOf(e.date).sy===sy);yh=Y.length?Y.reduce((a,e)=>a+K().val(e),0):[1,2].reduce((a,x)=>a+(A.lists[hkey(sy,x)]?.sum||0),0);const W2=K().wochenstunden(sy);weeks=(W2[1]?.n||0)+(W2[2]?.n||0);if(weeks<36||weeks>42)weeks=40;diff+=Math.round(yh/weeks*2*100)/100}
   stand=Math.round((stand+diff)*100)/100;exact=false;
   rows.push({sy,h,src:lst?.src||(E.length?'konto':'leer'),hrs,ist,diff,stand,soll:so,yh,weeks,est:true,part:sy===halfOf(K().iso(new Date())).sy&&h===halfOf(K().iso(new Date())).half})}
  return rows}
 /* 1.665: vorläufige Halbjahresabrechnung im Aufbau der Schulabrechnung – aus Stundenplan, Konto und Untis */
 function provRows(r,i,R){const prev=i>0?R[i-1]:null,ist=r.ist!=null?r.ist:r.soll,yr=R.filter(x=>x.sy===r.sy),h1=yr.find(x=>x.h===1);
  const rows=[{l:'Regelstunden',v:f2(r.soll),e:'Halbjahreswochenstunden'},{l:'Summe zu erteilende Stunden',v:f2(r.soll),e:'Halbjahreswochenstunden',b:1},
   {l:'Sekundarbereich 1 + 2',v:f2(Math.round(ist*100)/100),e:r.ist!=null?'Ø laut Stundenplan in der App':'angenommen = Soll (kein Stundenplan in der App)'}];
  let pm=0;if(r.h===2&&r.yh!=null){pm=Math.round(r.yh/r.weeks*200)/100;rows.push({l:'Plus-/Minus-Stunden (Jahr)',v:f2(pm,1),e:'Bilanz '+hs(r.yh)+' Std.'+(h1?.hrs!=null?' (1. Hj '+hs(h1.hrs)+', 2. Hj '+hs(r.hrs??0)+')':'')+'\n'+r.weeks+' Wochen · '+f2(Math.round(r.yh/r.weeks*1000)/1000)+' Ganzjahres-Wochenstd.'})}
  else rows.push({l:'Plus-/Minus-Stunden (Jahr)',v:'–',e:'Abrechnung erfolgt im 2. Halbjahr'+(r.hrs!=null?'\ndieses Halbjahr: '+hs(r.hrs)+' Std.':'')});
  rows.push({l:'Summe erteilte Stunden',v:f2(Math.round((ist+pm)*100)/100),e:'Halbjahreswochenstunden',b:1},{l:'Differenz Mehr-/Minderunterricht',v:f2(r.diff,1),e:'erteilt minus zu erteilen, dieses Halbjahr'},
   {l:'Übertrag aus vorherigem Halbjahr',v:prev?f2(prev.stand,1):'±0',e:prev?'aus '+prev.h+'. Halbjahr '+prev.sy+(prev.est?' (vorläufig)':' (Abrechnung der Schule)'):''},{l:'Neuer Stand Mehr-/Minderunterricht',v:f2(r.stand,1),e:'Halbjahreswochenstunden',b:1});
  return rows}
 function sheetHtml(r,i,R){const A=aget(),rc=A.recs[hkey(r.sy,r.h)];const rows=rc?.det?.rows||(r.est?provRows(r,i,R):null);if(!rows)return '';
  const t='<table class="ab-sheet-t"><thead><tr><th>Posten</th><th>Stunden</th><th>Erläuterung</th></tr></thead><tbody>'+rows.map(x=>'<tr'+(x.b||/^(Summe|Neuer Stand)/.test(x.l)?' class="b"':'')+'><td>'+esc(x.l)+'</td><td class="n">'+esc(x.v)+'</td><td class="e">'+esc(x.e).replace(/\n/g,'<br>')+'</td></tr>').join('')+'</tbody></table>';
  const ls=A.lists[hkey(r.sy,r.h)],S=ls?.sums||{},info=['Vertretungen','Entfälle','Entfall nicht zu zählen','Bereitschaften genutzt','Pausenaufsichten gehalten'].filter(x=>S[x]!=null).map(x=>x+' '+S[x]);
  return '<section class="wk-page vk-pp ab-sheet"><h1>Stundenabrechnung'+(r.est?' (vorläufig)':'')+'</h1><p class="ab-sh">Schuljahr '+esc(r.sy)+' · '+r.h+'. Halbjahr'+(r.est?' · berechnet aus '+(ls?(ls.src==='untis'?'Untis-Export':'eigenen Aufzeichnungen')+' und ':'')+'Konto':'')+'</p>'+t
   +(info.length?'<p class="ab-note">Untis: '+info.join(' · ')+'</p>':'')+(r.est?'<p class="ab-note">Vorläufige Berechnung der App – keine Abrechnung der Schule. Plus-/Minusstunden zählen wie bei der Schule im 2. Halbjahr: Stunden ÷ Schulwochen × 2.</p>':'')+'<p class="vk-stand">Stand '+new Date().toLocaleDateString('de-DE')+'</p></section>'}
 function printSheets(sy,q){const R=model(),pages=R.map((r,i)=>r.sy===sy?sheetHtml(r,i,R):'').filter(Boolean);if(pages.length)printHtml(pages.join(''),'Stundenabrechnung '+sy,q)}
 function printHtml(html,title,q){const host=K().host(),sy0=K().kf().sy;const c=document.createElement('div');c.className='wk-print';c.innerHTML=html;
  const dlgQ=q.tagName==='DIALOG';if(dlgQ){q.close();q.remove()}document.body.append(c);const reopen=host?.open;host?.close();const un=K().portrait?.(title)||(()=>{});document.documentElement.classList.add('wk-printing','vk-printing');
  const done=()=>{un();document.documentElement.classList.remove('wk-printing','vk-printing');c.remove();removeEventListener('afterprint',done);if(reopen){host.showModal();K().showTab?.('k')}if(dlgQ)verlauf(sy0);else K().refresh()};addEventListener('afterprint',done);setTimeout(()=>{window.print();setTimeout(()=>{if(document.documentElement.classList.contains('vk-printing'))done()},1500)},50)}
 /* 1.665: Rohdaten der Untis-Liste bzw. eigenen Aufzeichnung, Zeile für Zeile wie in der PDF */
 const dmy=ds=>{const [y,m,d]=ds.split('-');return +d+'.'+ +m+'.'};
 function rawTable(ls){let z=0;const c=(v,n)=>'<span'+(n?' class="n"':'')+'>'+v+'</span>';return '<div class="ab-rawg">'+['Datum','Stunde','Art','Wert','Zähler','Fach','Klasse(n)','Grund','Text'].map((t,k)=>'<span class="hd'+(k===3||k===4?' n':'')+'">'+t+'</span>').join('')+ls.raw.map(x=>{z+=x[5];return c(dmy(x[0])+(x[1]?'–'+dmy(x[1]):''))+c(esc(x[2]+(x[3]?'/'+x[3]:'')))+c(esc(x[4]))+c(x[5],1)+c(z,1)+c(esc(x[6]))+c(esc(x[7]))+c(esc(x[8]))+c(esc(x[9]))}).join('')+'</div>'}
 function rawHtml(ls,r){if(!ls)return '';if(!ls.raw)return '<p class="ab-note">Rohdaten: Liste noch einmal einlesen (＋ → „Abrechnung einfügen …“), dann sind alle Zeilen hier abrufbar.</p>';
  return '<details class="ab-raw"><summary>'+(ls.src==='untis'?'Untis-Rohdaten':'Rohdaten der Liste')+' · '+ls.raw.length+' Zeilen</summary>'+rawTable(ls)+'<button type="button" class="vk-det ab-rawp">Rohdaten drucken</button></details>'}
 function detailHtml(r,i,R){const A=aget(),k=hkey(r.sy,r.h),rc=A.recs[k],ls=A.lists[k];let h='';
  if(rc){if(rc.det){h+='<div class="ab-dg">'+rc.det.rows.map(x=>{const b=/^(Summe|Neuer Stand)/.test(x.l)?' class="b"':'';return '<span'+b+'>'+esc(x.l)+'</span><b'+b+'>'+esc(x.v)+'</b><i>'+esc(x.e).replace(/\n/g,'<br>')+'</i>'}).join('')+'</div>';
    for(const a of rc.det.ant||[])h+='<p class="ab-dth">'+esc(a.title)+'</p><div class="ab-ag" style="grid-template-columns:repeat('+Math.max(...a.cells.map(c=>c.length))+',auto)">'+a.cells.map((c,j)=>c.map(z=>'<span'+(j?'':' class="hd"')+'>'+esc(z)+'</span>').join('')).join('')+'</div>'+(a.note?'<p class="ab-note">'+esc(a.note)+'</p>':'');
    if(rc.det.notes?.length)h+='<p class="ab-note">'+rc.det.notes.map(esc).join('<br>')+'</p>'}
   else h+='<p class="ab-note">Erteilt '+f2(rc.ist)+' · Differenz '+f2(rc.diff,1)+' · Übertrag '+f2(rc.ueb,1)+' · Stand '+f2(rc.stand,1)+(rc.pm!=null?' · Plus/Minus im Jahr '+hs(rc.pm)+' Std.':'')+'</p><p class="ab-note">Die einzelnen Posten (Sek I, Sek II, anteiliger Unterricht …) zeigt die App, wenn du die PDF noch einmal einliest: ＋ → „Abrechnung einfügen …“.</p>';
   h+='<p class="ab-note">'+(rc.datum?'Abrechnung vom '+esc(rc.datum)+' · ':'')+(rc.at?'eingelesen am '+rc.at.split('-').reverse().join('.'):'')+'</p>';return h}
  h+=rawHtml(ls,r);const S=ls?.sums||{};h+='<p>'+(ls?(ls.src==='untis'?'Untis-Export':'eigene Aufzeichnungen')+(ls.file?' · '+esc(ls.file):''):'Einträge aus deinem Konto')+(r.hrs!=null?' · zusammen <b>'+hs(r.hrs)+' Std.</b>':'')+'</p>';
  const info=['Vertretungen','Entfälle','Bereitschaften genutzt','Pausenaufsichten gehalten'].filter(x=>S[x]!=null).map(x=>x+' '+S[x]);if(info.length)h+='<p class="ab-note">'+info.join(' · ')+'</p>';
  if(r.est&&R){h+='<div class="ab-dg">'+provRows(r,i,R).map(x=>{const b=x.b?' class="b"':'';return '<span'+b+'>'+esc(x.l)+'</span><b'+b+'>'+esc(x.v)+'</b><i>'+esc(x.e).replace(/\n/g,'<br>')+'</i>'}).join('')+'</div>'}
  if(r.est)h+='<p class="ab-note">'+(r.ist!=null?'Erteilt geschätzt aus dem Stundenplan: Ø '+f2(r.ist)+' Wochenstunden. ':'Ohne Stundenplan in der App wird erteilt = Soll angenommen. ')+(r.yh!=null?'Jahresbilanz '+hs(r.yh)+' Std. ÷ '+r.weeks+' Wochen × 2 = '+f2(Math.round(r.yh/r.weeks*200)/100,1)+'.':'')+'</p>';
  return h+'<div class="ab-acts"><button type="button" class="vk-det ab-go">Einträge im Konto ›</button>'+(r.est?'<button type="button" class="vk-det ab-sheet">Schuljahr '+esc(r.sy)+' als Abrechnung drucken</button>':'')+'</div>'}
 function printVerlauf(det,q){const R=model(),host=K().host(),sy0=K().kf().sy;const c=document.createElement('div');c.className='wk-print';
  const cards=q.querySelector('.ab-cards')?.outerHTML||'',tab='<table class="vk-tab ab-t ab-vt">'+q.querySelector('.ab-vt thead').outerHTML+R.map(r=>{const tr=[...q.querySelectorAll('tr.ab-row')].find(x=>R[+x.dataset.i]===r);return (tr?tr.outerHTML:'')+(det?'<tr class="ab-dt"><td colspan="7">'+detailHtml(r,R.indexOf(r),R).replace(/<button[^>]*ab-go[^>]*>.*?<\/button>/,'')+'</td></tr>':'')}).map(x=>'<tbody class="ab-grp">'+x+'</tbody>').join('')+'</table>';
  c.innerHTML='<section class="wk-page vk-pp ab-pp"><h1>Abrechnungen · Mehr-/Minderunterricht</h1>'+cards+tab+'<p class="ab-note">'+esc(q.querySelector('.ab-sc+.ab-note')?.textContent||'')+'</p><p class="vk-stand">Stand '+new Date().toLocaleDateString('de-DE')+'</p></section>';
  const dlgQ=q.tagName==='DIALOG';if(dlgQ){q.close();q.remove()}document.body.append(c);const reopen=host?.open;host?.close();const un=K().portrait?.('Mehr-/Minderunterricht')||(()=>{});document.documentElement.classList.add('wk-printing','vk-printing');
  const done=()=>{un();document.documentElement.classList.remove('wk-printing','vk-printing');c.remove();removeEventListener('afterprint',done);if(reopen){host.showModal();K().showTab?.('k')}if(dlgQ)verlauf(sy0);else K().refresh()};addEventListener('afterprint',done);setTimeout(()=>{window.print();setTimeout(()=>{if(document.documentElement.classList.contains('vk-printing'))done()},1500)},50)}
 function rowsHtml(R){const SRC={schule:'Abrechnung der Schule',untis:'Untis-Export · vorläufig',eigen:'eigene Aufzeichnungen',konto:'aus deinem Konto · vorläufig',leer:'keine Abrechnung'};return R.map((r,i)=>'<tr data-i="'+i+'" class="ab-row '+(r.est?'est':'')+(r.src==='leer'?' gap':'')+'" title="Antippen für Details"><td>'+r.h+'. Hj '+esc(r.sy)+(r.part?' <small>bis heute</small>':'')+'</td><td><span class="ab-src '+r.src+'">'+SRC[r.src]+'</span></td><td class="'+(r.hrs>0?'p':r.hrs<0?'m':'')+'">'+(r.hrs!=null?hs(r.hrs):'–')+'</td><td>'+f2(r.soll)+'</td><td>'+(r.ist!=null?(r.est?'Ø ':'')+f2(r.ist):'–')+'</td><td class="'+(r.diff>0?'p':r.diff<0?'m':'')+'" title="'+(r.yh!=null?'darin Jahresbilanz '+hs(r.yh)+' Std. / '+r.weeks+' Wochen × 2':'')+'">'+(r.est?'≈ ':'')+f2(r.diff,1)+'</td><td><b>'+(r.est?'≈ ':'')+f2(r.stand,1)+'</b></td></tr>').join('')}
 /* 1.667: „Alle Jahre“ im Konto – zwei Karten im selben Aufbau wie beim Schuljahr */
 function allCards(){const R=model(),last=[...R].reverse().find(r=>r.src==='schule'),cur=R.at(-1),nS=R.filter(r=>r.src==='schule').length,nV=R.filter(r=>r.est).length,sum=R.reduce((a,r)=>a+(r.hrs||0),0),sy=K().kf().sy;
  const cl=v=>v>0?'p':v<0?'m':'',since=last&&cur?Math.round((cur.stand-last.stand)*100)/100:null,ys=[...new Set(R.map(r=>r.sy).concat(sy?[sy]:[]))].sort().reverse();
  return '<div class="vk-card vk-big"><div class="vk-cb"><span class="vk-cl vk-big-t">Mehr-/Minderunterricht · alle Jahre</span><b class="vk-cv vk-big-n '+cl(last?.stand||0)+'">'+(last?f2(last.stand,1):'–')+'</b><span class="vk-cs">Halbjahreswochenstunden laut Schule'+(last?' · nach dem '+last.h+'. Hj '+esc(last.sy):'')+'</span>'
   +'<div class="vk-mini"><span>Abrechnungen der Schule<b>'+nS+'</b><i>'+(R[0]?'seit '+R[0].h+'. Hj '+esc(R[0].sy):'noch keine')+'</i></span><span>Vorläufig<b>'+nV+'</b><i>Halbjahre ohne Abrechnung</i></span></div></div>'
   +'<div class="vk-cf"><span class="vk-big-s">Plus/Minus gesamt '+hs(sum)+' Std.</span><button type="button" class="vk-det ab-open">Abrechnungen ›</button></div></div>'
   +'<div class="vk-card vk-wsw"><div class="vk-cb"><span class="vk-cl">Stand vorläufig</span><b class="vk-cv '+cl(cur?.stand||0)+'">'+(cur?(cur.est?'≈ ':'')+f2(cur.stand,1):'–')+'</b><span class="vk-cs">Halbjahreswochenstunden bis heute</span>'
   +'<span class="vk-mini"><span>Seit letzter Abrechnung<b>'+(since!=null?'≈ '+f2(since,1):'–')+'</b><i>aus Stundenplan und Konto</i></span><span>Soll je Woche<b>'+f2(soll(sy)||23.5)+'</b><i>Schuljahr '+esc(sy||'')+'</i></span></span></div>'
   +'<div class="vk-cf"><label class="ab-soll">Soll im Schuljahr<select class="ab-ssy">'+ys.map(y=>'<option'+(y===sy?' selected':'')+'>'+y+'</option>').join('')+'</select><input type="text" inputmode="decimal" class="ab-sin" value="'+f2(soll(sy)||23.5)+'"></label></div></div>'}
 function bindAll(box){const sel=box.querySelector('.ab-ssy'),inp=box.querySelector('.ab-sin');box.querySelector('.ab-open')?.addEventListener('click',()=>verlauf());if(!sel)return;
  sel.onchange=()=>{inp.value=f2(soll(sel.value)||23.5)};const go=()=>{const v=num(inp.value);if(!(v>0&&v<40))return;const A2=aget();A2.soll[sel.value]=v;if(!A2.soll.def)A2.soll.def=v;aput(A2);K().refresh()};inp.onchange=go;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}}}
 function verlauf(sy,openH,inline,tableOnly){const host=K()?.host();if(!host)return;const q=inline||document.createElement('dialog');q._sy=typeof sy==='string'?sy:'';if(!inline)q.className='vk-dlg vk-wide ab-dlg ab-ver';const closeQ=()=>{if(!inline){q.close();q.remove()}};const R=model(),A=aget();
  const last=[...R].reverse().find(r=>r.src==='schule'),cur=R.at(-1);
  const SRC={schule:'Abrechnung der Schule',untis:'Untis-Export · vorläufig',eigen:'eigene Aufzeichnungen',konto:'aus deinem Konto · vorläufig',leer:'keine Abrechnung'};
  let h=inline?'':'<h3>Abrechnungen · Mehr-/Minderunterricht</h3><button type="button" class="ab-x" aria-label="Schließen">'+K().I(K().IC.x)+'</button>'+(R.length?'<button type="button" class="ab-prn" title="Drucken" aria-label="Drucken">'+K().I(K().IC.pr)+'</button>':'');
  if(!R.length)h+='<p class="vk-empty">Noch keine Abrechnungen. Über ＋ → „Abrechnung einfügen …“ lassen sich Untis-Exporte und Halbjahresabrechnungen (PDF) einlesen.</p>';
  else if(tableOnly){h+='<div class="ab-sc vk-scroll"><table class="vk-tab ab-t ab-vt"><thead><tr><th>Halbjahr</th><th>Grundlage</th><th title="Plus-/Minusstunden laut Liste bzw. Konto">± Std.</th><th>Soll</th><th>Erteilt</th><th>Differenz</th><th>Stand</th></tr></thead><tbody>'+rowsHtml(R)+'</tbody></table></div><p class="ab-note ab-n1">Werte in Halbjahreswochenstunden · gestrichelt = vorläufig · Halbjahr antippen für Details</p>'}
  else{h+='<div class="ab-cards"><div class="ab-card"><span>Stand laut Schule</span><b class="'+(last?.stand>0?'p':last?.stand<0?'m':'')+'">'+(last?f2(last.stand,1):'–')+'<small>Halbjahreswochenstunden</small></b><i>'+(last?'nach dem '+last.h+'. Halbjahr '+esc(last.sy):'noch keine Abrechnung')+'</i></div>'
   +'<div class="ab-card est"><span>Stand vorläufig</span><b class="'+(cur.stand>0?'p':cur.stand<0?'m':'')+'">'+(cur.est?'≈ ':'')+f2(cur.stand,1)+'<small>Halbjahreswochenstunden</small></b><i>'+(cur.est?'bis heute, aus Stundenplan und Konto':'= Stand laut Schule')+'</i></div></div>'
   +'<div class="ab-sc"><table class="vk-tab ab-t ab-vt"><thead><tr><th>Halbjahr</th><th>Grundlage</th><th title="Plus-/Minusstunden laut Liste bzw. Konto">± Std.</th><th>Soll</th><th>Erteilt</th><th>Differenz</th><th>Stand</th></tr></thead><tbody>'
   +rowsHtml(R)+'</tbody></table></div>'
   +'<p class="ab-note">Werte in Halbjahreswochenstunden. Vorläufige Halbjahre (gestrichelt) rechnen mit dem Ø deines Stundenplans minus Soll; die Plus-/Minusstunden des Jahres zählen wie in der Schulabrechnung im 2. Halbjahr (Stunden ÷ Schulwochen × 2). Eine importierte Abrechnung der Schule ersetzt sie.</p>'}
  const ys=[...new Set([...R.map(r=>r.sy),K().kf().sy||K().syOf(K().iso(new Date())).sy])].sort().reverse(),sy0=q._sy||K().kf().sy||ys[0];
  if(!tableOnly)h+='<div class="vk-a"><label class="ab-soll">Soll je Woche im Schuljahr<select class="ab-ssy">'+ys.map(y=>'<option'+(y===sy0?' selected':'')+'>'+y+'</option>').join('')+'</select><input type="text" inputmode="decimal" class="ab-sin" value="'+f2(soll(sy0)||23.5)+'"></label><span></span>'+(inline?'':'<button type="button" class="vk-ok">Schließen</button>')+'</div>';
  q.innerHTML=h;if(!inline)host.append(q);
  q.querySelectorAll('tr.ab-row').forEach(tr=>tr.onclick=()=>{const nx=tr.nextElementSibling;if(nx?.classList.contains('ab-dt')){nx.remove();tr.classList.remove('open');return}q.querySelectorAll('tr.ab-dt').forEach(x=>{x.previousElementSibling.classList.remove('open');x.remove()});const r=R[+tr.dataset.i],d=document.createElement('tr');d.className='ab-dt';d.innerHTML='<td colspan="7">'+detailHtml(r,+tr.dataset.i,R)+'</td>';tr.after(d);tr.classList.add('open');d.querySelector('.ab-rawp')?.addEventListener('click',e=>{e.stopPropagation();const ls=aget().lists[hkey(r.sy,r.h)];printHtml('<section class="wk-page vk-pp ab-sheet"><h1>'+(ls.src==='untis'?'Untis-Rohdaten':'Rohdaten')+' · '+r.h+'. Halbjahr '+esc(r.sy)+'</h1><p class="ab-sh">'+esc(ls.file||'')+(ls.zeit?' · '+dmy(ls.zeit[0])+'–'+dmy(ls.zeit[1]):'')+' · Summe '+hs(ls.raw.reduce((a,x)=>a+x[5],0))+'</p>'+rawTable(ls)+'<p class="vk-stand">Stand '+new Date().toLocaleDateString('de-DE')+'</p></section>','Rohdaten '+r.sy,q)});d.querySelector('.ab-sheet')?.addEventListener('click',e=>{e.stopPropagation();printSheets(r.sy,q)});d.querySelector('.ab-go')?.addEventListener('click',()=>{const kf=K().kf();kf.sy=r.sy;kf.half=r.h;kf.all=false;closeQ();K().refresh()})});
  if(openH&&sy){const tr=[...q.querySelectorAll('tr.ab-row')].find(x=>R[+x.dataset.i].sy===sy&&R[+x.dataset.i].h===openH);if(tr){tr.click();setTimeout(()=>tr.scrollIntoView({block:'start'}),30)}}
  if(tableOnly){q.prnMenu=mkPrn;return}
  const sel=q.querySelector('.ab-ssy'),inp=q.querySelector('.ab-sin');
  const save=()=>{const v=num(inp.value);if(!(v>0&&v<40))return false;const A2=aget();if(A2.soll[sel.value]===v||!A2.soll[sel.value]&&soll(sel.value)===v)return false;A2.soll[sel.value]=v;if(!A2.soll.def)A2.soll.def=v;aput(A2);K().refresh();return true};
  sel.onchange=()=>{inp.value=f2(soll(sel.value)||23.5)};inp.onchange=()=>{if(save()){const y=sel.value;if(inline)return;q.close();q.remove();verlauf(y)}};
  const end=()=>{save();closeQ()};
  /* 1.663: Drucken – Übersicht oder mit den Details aller Halbjahre, Hochformat */
  function mkPrn(){const old=q.querySelector('.ab-pm');if(old){old.remove();return}const m=document.createElement('div');m.className='vk-menu ab-pm';m.innerHTML='<b>Drucken</b><button type="button" data-d="0">Übersicht<small>Stand und alle Halbjahre auf einer Seite</small></button><button type="button" data-d="1">Mit Details<small>dazu alle Posten der Abrechnungen</small></button>';q.append(m);
   m.onclick=ev=>{const b=ev.target.closest('[data-d]');if(!b)return;m.remove();printVerlauf(b.dataset.d==='1',q)}}q.prnMenu=mkPrn;q.querySelector('.ab-prn')?.addEventListener('click',e=>{e.stopPropagation();q.prnMenu()});
  if(inline)return;
  q.querySelector('.vk-ok').onclick=end;q.querySelector('.ab-x').onclick=end;q.addEventListener('cancel',e=>{e.preventDefault();end()});q.showModal()}

 /* 1.662: Schuljahre mit Abrechnungen auch ohne Konto-Einträge in der Jahresauswahl; Kurzinfo über der Liste */
 const years=()=>{const A=aget();return [...new Set([...Object.values(A.recs).map(r=>r.sy),...Object.keys(A.lists).map(k=>k.split('|')[0])])]};
 function yearInfo(sy,half){const A=aget(),out=[];for(const h of [1,2]){if(half&&h!==half)continue;const r=A.recs[hkey(sy,h)],l=A.lists[hkey(sy,h)];
   if(r)out.push('<span><b>'+h+'. Hj</b> Abrechnung der Schule · erteilt '+f2(r.ist)+' · Differenz <em class="'+(r.diff>0?'p':r.diff<0?'m':'')+'">'+f2(r.diff,1)+'</em> · Stand <b>'+f2(r.stand,1)+'</b>'+(h===2&&r.pm!=null?' · Plus/Minus im Jahr '+hs(r.pm)+' Std.':'')+' <button type="button" class="vk-det vk-abrv" data-h="'+h+'">Details ›</button></span>');
   else if(l)out.push('<span><b>'+h+'. Hj</b> '+(l.src==='untis'?'Untis-Export':'eigene Aufzeichnungen')+' · '+hs(l.sum)+' Std. <button type="button" class="vk-det vk-abrv" data-h="'+h+'">Details ›</button></span>')}
  return out.length?'<div class="vk-abr">'+out.join('')+'</div>':''}
 const rec=(sy,h)=>aget().recs[hkey(sy,h)]||null;
 window.classroomAbrechnung={allCards,bindAll,pick,read,preview,verlauf,soll,model,parse,toEntries,years,yearInfo,planOK,rec};
 const st=document.createElement('style');st.textContent='.vk-dlg.ab-dlg{width:min(900px,calc(100vw - 24px));max-height:calc(100vh - 40px);display:flex;flex-direction:column;position:relative}.ab-dlg[open]{display:flex}.ab-sc{overflow:auto;flex:1;min-height:0;margin:0 -4px;padding:0 4px}'
  +'.vk-dlg .ab-x{position:absolute;top:13px;right:14px;width:36px;height:36px;padding:0;border:1px solid #dce3ef!important;border-radius:50%!important;background:#fff!important;box-shadow:none!important;outline:none;color:#46566c;display:grid;place-items:center;cursor:pointer}.ab-x svg{width:18px;height:18px}'
  +'.ab-f{border:1px solid #e3e9f2;border-radius:14px;padding:10px 12px;margin:0 0 12px;background:#fff}.ab-f header{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;margin:0 0 6px}.ab-f header b{font-size:14px}.ab-f header span{font-size:13px;color:#66758a}.ab-bad{border-color:#f0c9c4;background:#fdf6f5}.ab-bad p{margin:4px 0 0;font-size:13px}'
  +'.ab-sum{display:flex;flex-wrap:wrap;gap:6px 14px;padding:8px 10px;border-radius:10px;background:#f5f8fc;font-size:13.5px;margin:0 0 8px}.ab-ok{color:#2e8a4f;font-weight:700}.ab-warn{color:#b35a00;font-weight:700}'
  +'.ab-h{margin:10px 0 4px;font-size:13.5px;display:flex;gap:6px;align-items:center}.ab-h small{background:#eef3fa;border-radius:8px;padding:0 7px;font-size:12px;color:#46566c}.ab-h.abw{color:#b35a00}.ab-h.neu{color:#2f5f9b}.ab-h.only{color:#5a6b82}'
  +'.ab-t{width:100%;font-size:13px;table-layout:fixed}.ab-dlg .ab-t td{padding:5px 6px;height:auto;vertical-align:middle;overflow-wrap:anywhere}.ab-dlg input[type=checkbox]{width:18px;height:18px;min-height:0;margin:0;accent-color:#2f5f9b}.ab-f .ab-t:not(.ab-vt) td:nth-child(1){width:15%}.ab-f .ab-t:not(.ab-vt) td:nth-child(2){width:15%}.ab-f .ab-t:not(.ab-vt) td:nth-child(3){width:17%}.ab-f .ab-t:not(.ab-vt) td:nth-child(4){width:10%}.ab-f .ab-t:not(.ab-vt) td:nth-child(6){width:11%}.ab-f .ab-t:not(.ab-vt) td.ab-ch,.ab-f .ab-t:not(.ab-vt) td:nth-child(7){width:17%}.ab-f thead+tbody td{width:auto!important}.ab-t td.p{color:#2e8a4f;font-weight:700}.ab-t td.m{color:#c2413a;font-weight:700}.ab-t td small{color:#7a889b;font-weight:400}.ab-ch{text-align:right;white-space:nowrap}.ab-ch .vk-seg{margin:0;padding:2px}.ab-ch .vk-seg button{padding:2px 9px;font-size:12px}'
  +'.ab-own td{font-size:12px;color:#7a889b;padding-top:0;border-top:0}.ab-hint td{font-size:12.5px;color:#b35a00;background:#fff8ef}.ab-note{font-size:12.5px;color:#66758a;margin:6px 0}.ab-tag{display:inline-block;padding:0 6px;border-radius:6px;background:#fff3e3;color:#b35a00;font-size:11px;font-weight:700}.ab-tag.ok{background:#e8f5ec;color:#2e8a4f}'
  +'.ab-d{margin:8px 0 0;font-size:13px}.ab-d summary{cursor:pointer;color:#46566c;font-weight:600}.ab-d summary small{font-weight:400;color:#7a889b;margin-left:4px}.ab-cnt{font-size:13px;color:#66758a}'
  +'.ab-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:0 0 12px}.ab-card{border:1px solid #e3e9f2;border-radius:14px;padding:10px 14px;display:grid;gap:2px}.ab-card span{font-size:13px;color:#66758a;font-weight:600}.ab-card b{font-size:26px;color:#24364f}.ab-card b.p{color:#2e8a4f}.ab-card b.m{color:#c2413a}.ab-card b small{font-size:13px;font-weight:600;color:#66758a;margin-left:8px}.ab-card i{font-style:normal;font-size:12.5px;color:#7a889b}.ab-card.est{border-style:dashed}'
  +'.vk-dlg.ab-dlg.ab-ver{width:min(1000px,calc(100vw - 24px))}.ab-dlg .ab-vt{table-layout:auto}.ab-vt td,.ab-vt th{white-space:nowrap}.ab-vt td:nth-child(n+3),.ab-vt th:nth-child(n+3){text-align:right}.ab-src{white-space:nowrap}.ab-vt tr.est td{color:#5a6b82}.ab-vt tr.est td:first-child{border-left:3px dashed #c5d2e4}.ab-vt tr.gap td{background:#fafbfd}.ab-vt td:first-child{white-space:nowrap}.ab-src{display:inline-block;padding:1px 7px;border-radius:7px;font-size:12px;font-weight:600;background:#eef3fa;color:#2f5f9b}.ab-src.schule{background:#2f5f9b;color:#fff}.ab-src.eigen{background:#f1eefa;color:#5b4b8a}.ab-src.leer{background:#f3f3f3;color:#8a8a8a}'
  +'.vk-abr{display:flex;flex-wrap:wrap;align-items:center;gap:4px 18px;margin:0 0 8px;padding:8px 12px;border-radius:10px;background:#f5f8fc;font-size:13px;color:#46566c}.vk-abr em{font-style:normal;font-weight:700}.vk-abr em.p{color:#2e8a4f}.vk-abr em.m{color:#c2413a}.vk-abr>span{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;width:100%}.vk-abr .vk-abrv{margin-left:auto}'+'.vk-dlg .ab-prn{position:absolute;top:13px;right:60px;width:36px;height:36px;display:grid;place-items:center;border:1px solid #cfd8e6;border-radius:10px;background:#fff;color:#2f5f9b;cursor:pointer;padding:0}.ab-prn svg{width:18px;height:18px}.ab-pm{top:56px;right:14px;width:270px}.ab-pm button{flex-wrap:wrap}.ab-pm small{flex-basis:100%;font-size:12px;color:#7a889b}.ab-pp .ab-cards{grid-template-columns:1fr 1fr}.ab-pp .ab-card b{font-size:18pt}.ab-pp .ab-vt td,.ab-pp .ab-vt th{padding:1.2mm 1.5mm;font-size:9pt}.ab-pp .ab-dt td{font-size:8.5pt;padding:1mm 3mm 2mm!important}.ab-pp .ab-grp{break-inside:avoid}'+'.ab-raw{margin:6px 0}.ab-raw summary{cursor:pointer;font-weight:600;color:#2f5f9b}.ab-rawg{display:grid;grid-template-columns:max-content max-content max-content max-content max-content minmax(0,1.2fr) minmax(0,.8fr) minmax(0,1.4fr) minmax(0,1fr);font-size:12px;margin:6px 0}.ab-rawg span{padding:2px 8px 2px 0;border-bottom:1px solid #e9eef5}.ab-rawg .hd{font-weight:700;color:#46566c;border-bottom-color:#cfd8e6}.ab-rawg .n{text-align:right;padding-right:14px}.ab-sheet .ab-rawg{font-size:7.5pt}.ab-sheet .ab-rawg span{padding:.5mm 2mm .5mm 0}'+'.ab-acts{display:flex;gap:18px;flex-wrap:wrap}.ab-sheet h1{color:#2f5f9b;font-size:18pt;margin:0 0 2mm}.ab-sh{margin:0 0 5mm;color:#555;font-size:10pt;border-bottom:1.2pt solid #2f5f9b;padding-bottom:3mm}.ab-sheet-t{width:100%;border-collapse:collapse;font-size:10pt}.ab-sheet-t th{text-align:left;border-bottom:.5pt solid #999;padding:1.5mm 2mm;font-size:9pt}.ab-sheet-t td{padding:1.8mm 2mm;vertical-align:top}.ab-sheet-t td.n{text-align:right;white-space:nowrap;width:22mm}.ab-sheet-t td.e{color:#444;font-size:8.5pt}.ab-sheet-t tr.b td{background:#eef2f9;font-weight:700}.ab-sheet-t th:nth-child(2){text-align:right}'+'.vk-all{position:relative}.vk-all .ab-pm{top:0;right:0}.vk-all .ab-cards{margin:0 0 10px}.vk-all .ab-card{padding:8px 14px}.vk-all .ab-card b{font-size:22px}.wk-dialog.wk-kmode .vk-all .ab-sc{max-height:max(140px,calc(min(700px,100dvh - 32px) - 425px));overflow:auto;border-bottom:1px solid #e6ebf3}.vk-all .ab-vt thead th{position:sticky;top:0;background:#fff;z-index:1;box-shadow:0 1px 0 #dce3ef}.vk-all{margin-top:0}.vk-all .ab-n1{margin:4px 0 0;font-size:12px}.vk-wsw .ab-soll{font-size:13px;font-weight:600;color:#46566c;display:flex;align-items:center;gap:8px}.vk-wsw .ab-soll select,.vk-wsw .ab-soll input{font:inherit;font-size:14px;font-weight:400;height:30px;padding:0 8px;border:1px solid #cfd8e6;border-radius:8px;background:#fff;color:#24364f;box-sizing:border-box}.vk-wsw .ab-soll select{width:96px}.vk-wsw .ab-soll input{width:60px}.vk-all .vk-a{display:flex!important;margin-top:8px}.vk-all .ab-soll{font-size:13px;font-weight:600;color:#46566c}.vk-all .ab-soll select,.vk-all .ab-soll input{font:inherit;font-size:15px;font-weight:400;padding:0 9px;border:1px solid #cfd8e6;border-radius:9px;background:#fff;color:#24364f;box-sizing:border-box}'+'.ab-row{cursor:pointer}.ab-row:hover td{background:#f6f9fd}.ab-row.open td{background:#eef3fa}.ab-dt td{background:#fafbfd;padding:10px 14px 12px!important;white-space:normal!important;text-align:left!important;font-size:13px;color:#46566c}.ab-dt p{margin:4px 0}.ab-dg{display:grid;grid-template-columns:minmax(0,1.2fr) max-content minmax(0,1.6fr);gap:4px 18px;margin:2px 0 8px}.ab-dg b{text-align:right;font-weight:700;color:#24364f}.ab-dg i{font-style:normal;color:#7a889b}.ab-dg .b{font-weight:700;color:#24364f}.ab-ag{display:grid;gap:3px 16px;justify-content:start;margin:2px 0 4px}.ab-ag .hd{font-weight:700;color:#24364f}.ab-dtt td{padding:3px 10px 3px 0!important;background:none!important;vertical-align:top;white-space:normal!important}.ab-dtt td.n{text-align:right!important;font-weight:700;padding-right:18px!important;white-space:nowrap!important}.ab-dtt td.e{color:#66758a}.ab-dtt tr.b td{font-weight:700;color:#24364f}.ab-ant tr.hd td{font-weight:700;color:#24364f}.ab-dth{font-weight:700;color:#2f5f9b;margin-top:8px!important}'+'.ab-soll{display:flex!important;align-items:center;gap:8px;margin:0!important}.ab-soll input,.ab-soll select{width:76px!important;min-height:34px!important;height:34px}.ab-soll select{width:100px!important}';
 document.head.append(st);
})();
;

/* ==== stundenplan-import.js ==== */
/* 1.642: Stundenplan übernehmen – aus einer PDF (Druck aus WebUntis/Untis/IServ, „Als PDF sichern“) oder einer Untis-Exportdatei
   (WebUntis-Kalender .ics oder Untis-Stundenplan GPU001.TXT). Alles offline: die Datei wird nur auf dem Gerät gelesen.
   Ablauf: Datei wählen → Erkennen (Tag × Stunde → Klasse, Fach, Raum) → Vorschau zum Korrigieren → Übernehmen.
   A/B-Wochen: zwei PDFs oder zwei Seiten (A und B); beim Kalender erkennt die App den Wechsel selbst. */
(()=>{
 const DAYS=['Mo','Di','Mi','Do','Fr'],DL=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag'];
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const nrm=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/\bklasse\b/g,'').replace(/[^a-z0-9]/g,'');
 const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const monday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
 const mins=s=>{const m=/^(\d{1,2})[:.](\d{2})/.exec(String(s||''));return m?+m[1]*60+ +m[2]:null};
 const hhmm=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 const notes=()=>{try{return document.getElementById('view-noten')?.contentWindow||null}catch{return null}};
 const MK='classroom-tt-import-map-v1',mapGet=()=>{try{return JSON.parse(localStorage.getItem(MK)||'{}')||{}}catch{return {}}},mapPut=o=>{try{localStorage.setItem(MK,JSON.stringify(o))}catch{}};
 /* übliche Fachkürzel → Wortanfang des Fachnamens in der App */
 const ABBR={la:'latein',l:'latein',lat:'latein',ek:'erdkunde',erd:'erdkunde',geo:'erdkunde',ge:'geschichte',g:'geschichte',gs:'geschichte',d:'deutsch',de:'deutsch',m:'mathe',ma:'mathe',e:'englisch',en:'englisch',f:'franz',fr:'franz',s:'spanisch',sn:'spanisch',spa:'spanisch',bi:'bio',bio:'bio',ch:'chemie',ph:'physik',po:'politik',pw:'politik',re:'relig',rel:'relig',rk:'relig',ev:'relig',wn:'werte',sp:'sport',mu:'musik',ku:'kunst',if:'inform',inf:'inform',sw:'sozial',wi:'wirtschaft'};

 /* Klassen der App: {ref, subj, subjLabel, cls, nc} */
 function appClasses(){return (window.classroomTimetableClasses?.()||[]).map(o=>{const [sl,cl]=String(o.label).split(' · ');return {ref:o.ref,subj:o.ref.split('::')[0],subjLabel:sl||'',cls:cl||'',nc:nrm(cl),ns:nrm(sl)}})}
 function subjOf(tok,C){const n=nrm(tok);if(!n)return null;const M=mapGet();if(M[n])return M[n];const subs=[...new Map(C.map(c=>[c.subj,c])).values()];
  let hit=subs.find(c=>c.ns===n)||subs.find(c=>n.length>=3&&c.ns.startsWith(n));if(hit)return hit.subj;const w=ABBR[n];if(w){hit=subs.find(c=>c.ns.startsWith(w));if(hit)return hit.subj}return null}
 /* Zelltext → {ref, room, raw, sure} */
 function interpret(raw,C,rooms,hint){const toks=String(raw||'').split(/[\s,;/|]+/).map(t=>t.trim()).filter(Boolean);if(!toks.length)return null;
  const subj=hint?.subj||toks.map(t=>subjOf(t,C)).find(Boolean)||null;
  let cand=[];for(const t of [...(hint?.cls||[]),...toks]){const n=nrm(t);if(!n)continue;const m=C.filter(c=>c.nc===n);if(m.length){cand=m;break}}
  let pick=cand.length===1?cand[0]:cand.find(c=>c.subj===subj)||null;
  if(!pick&&subj&&!cand.length){const only=C.filter(c=>c.subj===subj);if(only.length===1)pick=null}
  const used=new Set([pick?.nc,...(subj?[nrm(toks.find(t=>subjOf(t,C)===subj)||'')]:[])]);
  const rn=new Map(rooms.map(r=>[nrm(r),r]));let room=hint?.room||'';if(!room){const k=toks.find(t=>rn.has(nrm(t)));room=k?rn.get(nrm(k)):(toks.find(t=>/^[A-Za-zÄÖÜäöü]{1,3}[-\s.]?\d{1,3}[a-z]?$/.test(t)&&!/^\d/.test(t)&&!used.has(nrm(t))&&!C.some(c=>c.nc===nrm(t)))||toks.find(t=>/^(R|Raum)?\d{3}$/i.test(t))||'')}
  return {ref:pick?.ref||'',room,raw:toks.join(' '),sure:!!pick&&(cand.length===1||!!subj)}}

 /* ---------- PDF ---------- */
 const DAYRX=/^(mo|di|mi|do|fr)(ntag|nstag|ttwoch|nnerstag|eitag)?\.?(?:,?\s*\d{1,2}\.\s?\d{1,2}\.?(?:\d{2,4})?)?$/i,DI={mo:0,di:1,mi:2,do:3,fr:4};
 function pdfGrid(pg){const it=pg.items,heads=[];for(const i of it){const m=DAYRX.exec(i.s);if(m)heads.push({d:DI[m[1].toLowerCase()],x:i.x+i.w/2,y:i.y})}
  const byDay=[0,1,2,3,4].map(d=>heads.filter(h=>h.d===d).sort((a,b)=>a.y-b.y)[0]);if(byDay.some(h=>!h))return null;
  const top=Math.max(...byDay.map(h=>h.y))+4,colX=byDay.map(h=>h.x),bounds=colX.map((x,i)=>[i?(colX[i-1]+x)/2:x-(colX[1]-colX[0])/2,i<4?(x+colX[i+1])/2:x+(colX[4]-colX[3])/2]),left=bounds[0][0];
  /* Zeilen: Stundennummern oder Uhrzeiten links von der ersten Spalte */
  const lab=it.filter(i=>i.y>top&&i.x+i.w<=left+2);const rowsN=lab.filter(i=>/^\d{1,2}\.?$/.test(i.s)).map(i=>({n:+i.s.replace('.',''),y:i.y}));
  const times=lab.map(i=>({t:/(\d{1,2}[:.]\d{2})\s*[-–]?\s*(\d{1,2}[:.]\d{2})?/.exec(i.s),y:i.y})).filter(x=>x.t);
  let rows=rowsN.length>=3?rowsN.sort((a,b)=>a.y-b.y):[];if(!rows.length&&times.length){const st=[];for(const x of times.sort((a,b)=>a.y-b.y)){const v=mins(x.t[1]);if(!st.some(s=>Math.abs(s.y-x.y)<6))st.push({y:x.y,start:v,end:mins(x.t[2])})}rows=st.map((s,i)=>({n:i+1,y:s.y,start:s.start,end:s.end}))}
  if(rows.length<2)return null;
  for(const r of rows){const t=times.filter(x=>Math.abs(x.y-r.y)<14).sort((a,b)=>Math.abs(a.y-r.y)-Math.abs(b.y-r.y));if(t[0]&&r.start==null){r.start=mins(t[0].t[1]);r.end=mins(t[0].t[2])}
   if(r.start!=null&&r.end==null){const t2=times.filter(x=>x.y>r.y&&x.y-r.y<16&&mins(x.t[1])>r.start)[0];if(t2)r.end=mins(t2.t[1])}}
  let rb=rows.map((r,i)=>[i?(rows[i-1].y+r.y)/2:r.y-((rows[1].y-rows[0].y)/2),i<rows.length-1?(r.y+rows[i+1].y)/2:r.y+((rows[i].y-rows[i-1].y)/2)]);
  /* 1.647: WebUntis-Wochenansicht – Beginn über, Ende unter der Stundennummer; was in den Pausen steht (Aufsichten), gehört zu keiner Stunde */
  if(rowsN.length>=3){const tl=times.filter(x=>!x.t[2]).sort((a,b)=>a.y-b.y),sp=rows.map(r=>{const up=tl.filter(x=>x.y<r.y).pop(),dn=tl.find(x=>x.y>r.y);return up&&dn?[up.y-3,dn.y,mins(up.t[1]),mins(dn.t[1])]:null});
   if(sp.every(Boolean)&&sp.every((x,i)=>!i||x[0]>=sp[i-1][1]-6)){rb=sp.map(x=>[x[0],x[1]]);rows.forEach((r,i)=>{r.start=sp[i][2];r.end=sp[i][3]})}}
  const cells={},text=it.map(i=>i.s).join(' ');for(const i of it){if(i.y<=top||heads.includes(i))continue;const cx=i.x+i.w/2,d=bounds.findIndex(([a,b])=>cx>=a&&cx<b),r=rb.findIndex(([a,b])=>i.y>=a&&i.y<b);if(d<0||r<0)continue;(cells[d+':'+r]??=[]).push(i)}
  const out={};for(const [k,L] of Object.entries(cells)){L.sort((a,b)=>a.y-b.y||a.x-b.x);out[k]=L.map(i=>i.s).join(' ')}
  /* 1.647: Doppelstunden in Kästen (WebUntis): Länge am farbigen Balken links neben dem Text ablesen */
  const P=pg.px;if(P){const sat=(x,y)=>{x=Math.round(x*P.sc);y=Math.round(y*P.sc);if(x<0||y<0||x>=P.w||y>=P.h)return false;const o=(y*P.w+x)*4,r=P.data[o],g=P.data[o+1],b=P.data[o+2];return Math.max(r,g,b)-Math.min(r,g,b)>60};
   for(const [k,L] of Object.entries(cells)){const [d,r]=k.split(':').map(Number),top=L[0],x0=Math.min(...L.map(i=>i.x)),y0=top.y-Math.max(3,(top.h||8)*.4);let bx=null;for(let x=x0-2;x>=x0-16;x-=.5)if(sat(x,y0)){bx=x;break}if(bx==null)continue;
    let y=y0;while(y<P.h/P.sc&&sat(bx,y+1))y++;for(let r2=r+1;r2<rb.length;r2++){if(rb[r2][0]>=y-4)break;const k2=d+':'+r2;if(!out[k2])out[k2]=out[k]}}}
  const ab=/\b(A|B)[- ]?Woche\b|\bWoche\s*(A|B)\b/i.exec(text);return {cells:out,rows,week:ab?(ab[1]||ab[2]).toUpperCase():''}}

 /* ---------- Untis-Exporte ---------- */
 function icsEvents(txt){const lines=txt.replace(/\r\n[ \t]/g,'').replace(/\n[ \t]/g,'').split(/\r?\n/),ev=[];let cur=null;
  for(const l of lines){if(l==='BEGIN:VEVENT')cur={};else if(l==='END:VEVENT'){if(cur)ev.push(cur);cur=null}else if(cur){const i=l.indexOf(':');if(i<0)continue;const k=l.slice(0,i).split(';')[0].toUpperCase(),v=l.slice(i+1).replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1');cur[k]=v}}
  const dt=v=>{const m=/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z)?/.exec(v||'');if(!m)return null;return m[7]?new Date(Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5])):new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5])};
  return ev.filter(e=>!/CANCELLED/i.test(e.STATUS||'')).map(e=>({s:dt(e.DTSTART),e:dt(e.DTEND),sum:e.SUMMARY||'',loc:e.LOCATION||'',desc:e.DESCRIPTION||''})).filter(e=>e.s&&e.e)}
 function gpuRows(txt){const out=[];for(const l of txt.split(/\r?\n/)){if(!l.trim())continue;const f=[];let q=false,c='';for(const ch of l){if(ch==='"')q=!q;else if((ch===','||ch===';')&&!q){f.push(c);c=''}else c+=ch}f.push(c);if(f.length>=7&&/^\d$/.test(f[5].trim())&&/^\d{1,2}$/.test(f[6].trim()))out.push({cls:f[1].trim(),teacher:f[2].trim(),subj:f[3].trim(),room:f[4].trim(),day:+f[5]-1,hour:+f[6]-1})}return out}

 /* ---------- Erkennung → Vorschau-Modell ----------
    model={variants:[{key:'',label}|A|B], cells:{key:{'d:i':{ref,room,raw,sure}}}, slots, takeTimes, anchorWeek, src} */
 async function analyse(files){const C=appClasses(),rooms=window.classroomTimetableRooms?.()||[],t=window.classroomTimetableData?.()||{slots:[]};let slots=t.slots.map(s=>({...s}));
  const model={cells:{},variants:[],slots,pdfSlots:null,src:files.map(f=>f.name).join(', '),info:[]};
  const pdfs=files.filter(f=>/\.pdf$/i.test(f.name)||f.type==='application/pdf'),others=files.filter(f=>!pdfs.includes(f));
  if(pdfs.length){const read=notes()?.classroomPdfItems;if(!read)throw new Error('Der PDF-Leser ist noch nicht bereit. Bitte kurz warten und noch einmal versuchen.');const grids=[];
   for(const f of pdfs)for(const pg of await read(f,{render:true})){const g=pdfGrid(pg);if(g)grids.push(g)}
   if(!grids.length)throw new Error('In der PDF wurde kein Stundenplan gefunden. Am besten in WebUntis unter „Mein Stundenplan“ die Woche über die Druckoption als PDF sichern – eingescannte Blätter enthalten keinen Text.');
   const use=grids.slice(0,2);if(use.length===2){use[0].week=use[0].week||'A';use[1].week=use[1].week===use[0].week?(use[0].week==='A'?'B':'A'):(use[1].week||'B')}else use[0].week='';
   if(use[0].rows.every(r=>r.start!=null))model.pdfSlots=use[0].rows.map(r=>({start:hhmm(r.start),end:r.end!=null?hhmm(r.end):hhmm(r.start+45)}));
   for(const g of use){const key=g.week||'';model.variants.push(key);const M=model.cells[key]={};for(const [k,raw] of Object.entries(g.cells)){const [d,r]=k.split(':').map(Number),row=g.rows[r];const i=(row.n||r+1)-1;M[d+':'+i]=interpret(raw,C,rooms)}}}
  for(const f of others){const txt=await f.text();
   if(/BEGIN:VCALENDAR/.test(txt)){const ev=icsEvents(txt);if(!ev.length)throw new Error('Im Kalender wurden keine Stunden gefunden.');
    const S=slots.map(s=>({a:mins(s.start),b:mins(s.end)}));const per={},weeks=new Set();
    for(const e of ev){const d=(e.s.getDay()+6)%7;if(d>4)continue;const a=e.s.getHours()*60+e.s.getMinutes(),b=e.e.getHours()*60+e.e.getMinutes(),wk=iso(monday(e.s));weeks.add(wk);
     const idx=S.map((s,i)=>({i,o:Math.min(b,s.b)-Math.max(a,s.a)})).filter(x=>x.o>=20).map(x=>x.i);
     const ii=idx.length?idx:[S.map((s,i)=>({i,dd:Math.abs(s.a-a)})).sort((x,y)=>x.dd-y.dd)[0]?.i].filter(x=>x!=null);
     const hint={room:e.loc,cls:e.desc.split(/[\s,;:]+/)};for(const i of ii){const c=interpret([e.sum,e.desc,e.loc].join(' '),C,rooms,hint);(per[d+':'+i]??={})[wk]=c}}
    const W=[...weeks].sort(),par=w=>Math.round((monday(new Date(w+'T12:00:00'))-monday(new Date(W[0]+'T12:00:00')))/6048e5)%2;
    /* A/B: gibt es Stunden, die nur in jeder zweiten Woche vorkommen? */
    const key=c=>c?.ref||c?.raw||'';let alt=false;const agg={};
    for(const [k,o] of Object.entries(per)){const e=[0,1].map(p=>{const v=W.filter(w=>par(w)===p).map(w=>key(o[w]));const cnt={};for(const x of v)cnt[x]=(cnt[x]||0)+1;const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];return best&&best[0]?best[0]:''});agg[k]=e;if(W.length>=3&&e[0]!==e[1])alt=true}
    const pickC=(o,want)=>Object.values(o).find(c=>key(c)===want)||null;
    if(alt){model.variants.push('A','B');model.cells.A={};model.cells.B={};for(const [k,e] of Object.entries(agg)){if(e[0])model.cells.A[k]=pickC(per[k],e[0]);if(e[1])model.cells.B[k]=pickC(per[k],e[1])}model.anchor=W[0]}
    else{model.variants.push('');model.cells['']={};for(const [k,e] of Object.entries(agg)){const v=e[0]||e[1];if(v)model.cells[''][k]=pickC(per[k],v)}}
    model.info.push(ev.length+' Termine aus '+W.length+' Wochen gelesen'+(alt?' – A/B-Wochen erkannt':''))}
   else{const R=gpuRows(txt);if(!R.length)throw new Error('Die Datei „'+f.name+'“ wurde nicht erkannt. Möglich sind PDF (aus dem Druck), Kalender (.ics) und Untis-Stundenplan (GPU001.TXT).');
    const teachers=[...new Set(R.map(r=>r.teacher).filter(Boolean))].sort();model.gpu={rows:R,teachers};model.variants.push('');model.cells['']={};model.info.push(R.length+' Stunden aus dem Untis-Stundenplan gelesen – bitte dein Kürzel wählen')}}
  if(!model.variants.length)throw new Error('Keine Datei gewählt.');return model}
 function gpuFill(model,teacher){const C=appClasses(),rooms=window.classroomTimetableRooms?.()||[],M=model.cells['']={};for(const r of model.gpu.rows.filter(r=>r.teacher===teacher&&r.day>=0&&r.day<5)){const k=r.day+':'+r.hour,c=interpret([r.subj,r.cls,r.room].join(' '),C,rooms,{room:r.room,cls:[r.cls],subj:subjOf(r.subj,C)});const old=M[k];if(old&&old.ref&&!c.ref)continue;if(old&&c){c.raw=old.raw.includes(r.cls)?old.raw:old.raw+' + '+r.cls}M[k]=c}}

 /* ---------- Vorschau ---------- */
 const nextMon=()=>{const x=new Date();x.setHours(12);x.setDate(x.getDate()+((8-x.getDay())%7||7));return iso(x)},deD=x=>x.slice(8,10)+'.'+x.slice(5,7)+'.'+x.slice(0,4);
 function fromRow(){const has=Object.values(window.classroomTimetableData?.()?.days||{}).some(d=>Object.keys(d||{}).length),nm=nextMon();
  return '<p class="ti-row ti-from"><b>Gilt ab</b> <label><input type="radio" name="tif" value="now"'+(has?'':' checked')+'> sofort'+(has?' (ersetzt den bisherigen Plan auch rückwirkend)':'')+'</label> <label><input type="radio" name="tif" value="'+nm+'"'+(has?' checked':'')+'> Montag, '+deD(nm)+'</label> <label><input type="radio" name="tif" value="date"> Datum <input type="date" class="ti-fd" value="'+nm+'"></label></p>'}
 function preview(model){const C=appClasses(),t=window.classroomTimetableData?.()||{slots:[]};let teacher=model.gpu?.teachers.find(x=>nrm(x)===nrm(localStorage.getItem('classroom-tt-teacher')||''))||'';if(model.gpu&&teacher)gpuFill(model,teacher);
  const d=document.createElement('dialog');d.className='ti-dlg';document.body.append(d);let takeTimes=!!model.pdfSlots;
  const opt=sel=>'<option value="">— nicht übernehmen —</option>'+C.map(c=>'<option value="'+esc(c.ref)+'"'+(c.ref===sel?' selected':'')+'>'+esc(c.subjLabel+' · '+c.cls)+'</option>').join('');
  function nSlots(){const used=Object.values(model.cells).flatMap(M=>Object.keys(M).map(k=>+k.split(':')[1]));return Math.max(takeTimes&&model.pdfSlots?model.pdfSlots.length:t.slots.length,used.length?Math.max(...used)+1:0)}
  function grid(key){const M=model.cells[key]||{},n=nSlots(),S=takeTimes&&model.pdfSlots?model.pdfSlots:t.slots;let h='<table class="ti-g"><tr><th></th>'+DL.map(x=>'<th>'+x+'</th>').join('')+'</tr>';
   for(let i=0;i<n;i++){h+='<tr><th>'+(i+1)+'.<small>'+esc(S[i]?.start||'')+'</small></th>';for(let w=0;w<5;w++){const c=M[w+':'+i];h+='<td class="'+(!c?'em':c.ref?(c.sure?'ok':'q'):'no')+'">'+(c?'<select data-k="'+esc(key)+'|'+w+':'+i+'">'+opt(c.ref)+'</select><input data-r="'+esc(key)+'|'+w+':'+i+'" value="'+esc(c.room)+'" placeholder="Raum"><small title="'+esc(c.raw)+'">'+esc(c.raw)+'</small>':'')+'</td>'}h+='</tr>'}return h+'</table>'}
  function draw(){const cnt=Object.values(model.cells).reduce((a,M)=>a+Object.values(M).filter(c=>c?.ref).length,0),open=Object.values(model.cells).reduce((a,M)=>a+Object.values(M).filter(c=>c&&!c.ref).length,0),ab=model.variants.includes('A');
   d.innerHTML='<div class="ti-hd"><h2>Stundenplan übernehmen</h2><button type="button" class="ti-x" aria-label="Schließen">✕</button></div><div class="ti-bd">'
    +'<p class="ti-hint">Aus „'+esc(model.src)+'“ – nur auf diesem Gerät gelesen. '+esc(model.info.join(' · '))+' Prüfe die Zuordnung: <span class="ti-k ok"></span> sicher erkannt, <span class="ti-k q"></span> bitte prüfen, <span class="ti-k no"></span> nicht zugeordnet (z. B. eine Klasse, die nicht in der App ist).</p>'
    +(model.gpu?'<p class="ti-row"><label>Dein Kürzel in Untis <select class="ti-t"><option value="">bitte wählen</option>'+model.gpu.teachers.map(x=>'<option'+(x===teacher?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label></p>':'')
    +(model.pdfSlots?'<p class="ti-row"><label><input type="checkbox" class="ti-tt"'+(takeTimes?' checked':'')+'> Stundenzeiten aus der PDF übernehmen ('+model.pdfSlots.map(s=>s.start).join(', ')+')</label></p>':'')
    +(ab&&!model.anchor?'<p class="ti-row"><label>Diese Woche ist eine <select class="ti-aw"><option value="A">A-Woche</option><option value="B">B-Woche</option></select></label></p>':'')
    +model.variants.map(k=>(k?'<h3>'+k+'-Woche</h3>':'')+grid(k)).join('')
    +'<p class="ti-row"><label><input type="checkbox" class="ti-rep" checked> Bisherigen Stundenplan ersetzen</label> <small>(sonst werden nur die Stunden aus der Datei eingetragen)</small></p>'+fromRow()+'</div>'
    +'<div class="ti-ft"><span>'+cnt+' Stunden zugeordnet'+(open?' · '+open+' ohne Klasse':'')+'</span><button type="button" class="ti-c">Abbrechen</button><button type="button" class="ti-go"'+(cnt?'':' disabled')+'>Übernehmen</button></div>';
   d.querySelector('.ti-x').onclick=d.querySelector('.ti-c').onclick=()=>{d.close();d.remove()};
   d.querySelector('.ti-t')?.addEventListener('change',e=>{teacher=e.target.value;try{localStorage.setItem('classroom-tt-teacher',teacher)}catch{}gpuFill(model,teacher);draw()});
   d.querySelector('.ti-tt')?.addEventListener('change',e=>{takeTimes=e.target.checked;draw()});
   d.querySelectorAll('select[data-k]').forEach(s=>s.onchange=()=>{const [k,c]=s.dataset.k.split('|'),x=model.cells[k][c];x.ref=s.value;x.sure=true;/* gleiche Zelle an anderen Stellen (z. B. Doppelstunde, B-Woche) gleich zuordnen */if(s.value)for(const M of Object.values(model.cells))for(const y of Object.values(M))if(y&&y!==x&&!y.ref&&y.raw===x.raw){y.ref=s.value;y.sure=true}
    /* unbekanntes Fachkürzel merken */if(s.value){const sub=s.value.split('::')[0],M=mapGet();for(const tok of x.raw.split(/\s+/)){const n=nrm(tok);if(n&&n.length<=4&&/^[a-z]+$/.test(n)&&!subjOf(tok,C)&&!C.some(c=>c.nc===n)){M[n]=sub}}mapPut(M)}draw()});
   d.querySelectorAll('input[data-r]').forEach(i=>i.oninput=()=>{const [k,c]=i.dataset.r.split('|');model.cells[k][c].room=i.value});
   d.querySelector('.ti-fd')?.addEventListener('focus',()=>{d.querySelector('input[name=tif][value=date]').checked=true});d.querySelector('.ti-go').onclick=()=>{const fv=d.querySelector('input[name=tif]:checked')?.value||'now',from=fv==='date'?(d.querySelector('.ti-fd').value||'now'):fv;apply(model,{replace:d.querySelector('.ti-rep').checked,takeTimes,thisWeek:d.querySelector('.ti-aw')?.value||'A',from});d.close();d.remove()}}
  draw();d.showModal()}

 function apply(model,o){const t=JSON.parse(JSON.stringify(window.classroomTimetableData()));if(o.takeTimes&&model.pdfSlots)t.slots=model.pdfSlots.map(s=>({...s}));
  const need=Math.max(0,...Object.values(model.cells).flatMap(M=>Object.keys(M).map(k=>+k.split(':')[1]+1)));while(t.slots.length<need){const l=t.slots.at(-1),a=mins(l?.end)??(8*60);t.slots.push({start:hhmm(a+5),end:hhmm(a+50)})}
  if(o.replace){for(let w=1;w<=5;w++)t.days[w]={}}
  const ab=model.variants.includes('A');
  for(let w=0;w<5;w++)for(let i=0;i<need;i++){const k=w+':'+i,cell=v=>{const c=model.cells[v]?.[k];return c?.ref?{ref:c.ref,room:c.room||''}:null};
   if(ab){const A=cell('A'),B=cell('B');if(!A&&!B)continue;t.days[w+1]??={};t.days[w+1][i]=A&&B&&A.ref===B.ref&&A.room===B.room?A:{ab:true,A,B}}
   else{const c=cell('');if(!c)continue;t.days[w+1]??={};t.days[w+1][i]=c}}
  if(ab){const anchors=t.ab?.anchors?.length?t.ab.anchors:[{start:model.anchor||iso(monday(new Date())),week:model.anchor?'A':o.thisWeek}];t.ab={...(t.ab||{}),on:true,anchors}}
  window.classroomTimetableCommit(t,o.from||'now');try{window.classroomToast?.(o.from&&o.from!=='now'?'Stundenplan übernommen – gilt ab '+deD(o.from)+'.':'Stundenplan übernommen.')}catch{}
  const ed=document.querySelector('dialog.tt-dialog[open]');if(ed){window.__ttSkipAsk=true;ed.close();setTimeout(()=>window.classroomOpenTimetableEditor?.(),60)}}

 async function pick(){const inp=document.createElement('input');inp.type='file';inp.multiple=true;inp.accept='.pdf,application/pdf,.ics,text/calendar,.txt,.csv,text/plain';
  inp.onchange=async()=>{const fs=[...(inp.files||[])];if(!fs.length)return;try{preview(await analyse(fs))}catch(e){(window.classroomAlert||alert)(e.message||String(e))}};inp.click()}
 window.classroomTimetableImport=pick;window.classroomTimetableImportFiles=async fs=>preview(await analyse(fs));

 /* Knopf im Stundenplan-Fenster (Einrichten) */
 new MutationObserver(()=>{const d=document.querySelector('dialog.tt-dialog[open]');if(!d||d.querySelector('.ti-open'))return;const ab=d.querySelector('.tt-ab');if(!ab)return;
  const box=document.createElement('div');box.className='ti-box';box.innerHTML='<div><b>Stundenplan übernehmen</b><span><b>Empfohlen:</b> In WebUntis unter „Mein Stundenplan“ die Woche über die Druckoption als PDF sichern – bei A/B-Wochen beide Wochen – und hier wählen. Doppelstunden und Stundenzeiten werden erkannt, Pausenaufsichten nicht übernommen. Ebenfalls möglich: Druck aus Untis oder IServ, Kalender (.ics), GPU001.TXT. Alles bleibt auf diesem Gerät.</span></div><button type="button" class="ti-open">Datei wählen …</button>';box.querySelector('.ti-open').onclick=pick;ab.before(box);const vs=document.createElement('div');vs.className='ti-vers';box.after(vs);drawVers(vs,d)}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});

 function drawVers(box,dlg){const V=window.classroomTimetableVersions?.()||[];if(V.length<2){box.hidden=true;return}box.hidden=false;const today=iso(new Date());let act='';for(const v of V)if(!v.from||v.from<=today)act=v.from;
  box.innerHTML='<b>Fassungen</b><span class="ti-vh">Bearbeitet wird die neueste Fassung. Ältere gelten bis zum Tag vor der nächsten.</span>'+V.map(v=>'<div class="ti-v"><span>'+(v.from?'ab '+deD(v.from):'ab Schuljahresbeginn')+(v.current?' <i>neueste</i>':'')+(v.from===act?' <i class="a">gilt heute</i>':'')+'</span><button type="button" data-vw="'+esc(v.from)+'">Ansehen</button><button type="button" class="del" data-vd="'+esc(v.from)+'" title="Fassung löschen" aria-label="Fassung löschen">✕</button></div>').join('');
  box.onclick=async e=>{const w=e.target.closest('[data-vw]'),x=e.target.closest('[data-vd]');if(w){window.__ttSkipAsk=true;dlg.close();window.classroomOpenWeek?.(w.dataset.vw||undefined)}if(x){if(!(await (window.classroomConfirm?window.classroomConfirm('Diese Fassung löschen? Der Zeitraum übernimmt dann die vorige Fassung.'):confirm('Fassung löschen?'))))return;window.classroomTimetableDropVersion?.(x.dataset.vd);window.__ttSkipAsk=true;dlg.close();setTimeout(()=>window.classroomOpenTimetableEditor?.(),60)}}}
 /* 1.644: einmaliger Hinweis für neue Nutzer – sobald es Klassen gibt, aber noch keinen Stundenplan. Erscheint nur einmal (jede Wahl beendet ihn). */
 const HK='classroom-tt-hint-v1';
 function hint(){try{if(localStorage.getItem(HK))return;if(matchMedia('(max-width:700px)').matches)return;if(document.querySelector('dialog[open]')||document.querySelector('.ti-hint-card,.pl-toast'))return;
  let n=0;try{const K=JSON.parse(localStorage.getItem('notenrechner-klassen-v1')||'{}');for(const L of Object.values(K||{}))n+=(L||[]).length}catch{}if(!n)return;if((window.classroomTimetableCount?.()||0)>0){localStorage.setItem(HK,'hat-plan');return}
  const c=document.createElement('div');c.className='ti-hint-card';c.setAttribute('role','dialog');c.setAttribute('aria-label','Stundenplan eintragen');
  c.innerHTML='<button type="button" class="ti-hx" aria-label="Schließen">✕</button><b>Stundenplan eintragen?</b><span>Dann öffnet die App im Unterricht automatisch die richtige Klasse und den Raum – und die Wochenansicht zeigt deine Stunden mit Ferien und Klassenarbeiten.</span><div><button type="button" class="ti-h1">Jetzt eintragen</button><button type="button" class="ti-h2">Aus Datei übernehmen</button><button type="button" class="ti-h3">Später</button></div>';
  document.body.append(c);const done=v=>{try{localStorage.setItem(HK,v)}catch{}c.remove()};
  c.querySelector('.ti-h1').onclick=()=>{done('eintragen');window.classroomOpenTimetableEditor?.()};c.querySelector('.ti-h2').onclick=()=>{done('datei');pick()};c.querySelector('.ti-h3').onclick=c.querySelector('.ti-hx').onclick=()=>done('spaeter')}catch(e){console.warn(e)}}
 setTimeout(()=>{hint();const iv=setInterval(()=>{if(localStorage.getItem(HK))return clearInterval(iv);hint()},60000)},12000);
 window.classroomTimetableHint=()=>{try{localStorage.removeItem(HK)}catch{}hint()};
 const st=document.createElement('style');st.textContent=
  '.ti-box{display:flex;align-items:center;gap:14px;margin:12px 0;padding:12px 14px;border:1px solid #cfd8e6;border-left:4px solid #2f5f9b;border-radius:14px;background:#f6f9fd}.ti-box b{display:block;font-size:15px;color:#1d2b40}.ti-box span{font-size:13px;color:#66758a}.ti-box button{margin-left:auto;flex:none;border:1px solid #2f5f9b;background:#2f5f9b;color:#fff;border-radius:10px;padding:7px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}'
  +'.ti-vers{margin:-4px 0 12px;padding:10px 14px;border:1px solid #dce3ef;border-radius:14px;background:#fff}.ti-vers>b{font-size:14px;color:#1d2b40}.ti-vh{display:block;font-size:12.5px;color:#66758a;margin:0 0 6px}.ti-v{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid #eef2f7;font-size:14px}.ti-v span{flex:1}.ti-v i{font-style:normal;font-size:12px;font-weight:700;color:#2f5f9b;background:#eef3fa;border-radius:99px;padding:1px 8px;margin-left:4px}.ti-v i.a{color:#fff;background:#2f5f9b}.ti-v button{border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:8px;padding:3px 10px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}.ti-v button.del{color:#c0392b;border-color:#f0c9c4;width:30px;padding:3px 0}.ti-from label{margin-left:10px}.ti-from input[type=date]{font:inherit;font-size:13px;padding:2px 6px;border:1px solid #cfd8e6;border-radius:7px}'
  +'.ti-hint-card{position:fixed;right:18px;bottom:18px;z-index:9000;width:min(440px,calc(100vw - 36px));display:grid;gap:6px;padding:14px 16px;border-radius:16px;background:#fff;border:1px solid #dce3ef;border-left:4px solid #2f5f9b;box-shadow:0 14px 36px #1d2b4033;font:14px/1.4 -apple-system,system-ui,sans-serif;color:#24364f}.ti-hint-card b{font-size:16px}.ti-hint-card span{color:#46566c}.ti-hint-card div{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.ti-hint-card div button{border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:9px;padding:6px 11px;font:inherit;font-weight:600;cursor:pointer}.ti-hint-card .ti-h1{background:#2f5f9b;border-color:#2f5f9b;color:#fff}.ti-hint-card .ti-h3{margin-left:auto;color:#66758a}.ti-hx{position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;border:1px solid #dce3ef;background:#fff;color:#66758a;cursor:pointer;font-size:12px}'
  +'.ti-dlg{width:min(1180px,calc(100vw - 20px));max-height:calc(100dvh - 30px);box-sizing:border-box;border:0;border-radius:18px;padding:0;box-shadow:0 20px 50px #1d2b4040;color:#24364f;font:14px/1.4 -apple-system,system-ui,"Segoe UI",sans-serif;display:flex;flex-direction:column}.ti-dlg[open]{display:flex}.ti-dlg::backdrop{background:#1d2b4055}'
  +'.ti-hd{display:flex;align-items:center;padding:14px 18px 8px}.ti-hd h2{margin:0;font-size:19px}.ti-x{margin-left:auto;width:36px;height:36px;border-radius:50%;border:1px solid #dce3ef;background:#fff;cursor:pointer;font-size:15px;color:#46566c}'
  +'.ti-bd{overflow:auto;padding:0 18px 12px}.ti-hint{font-size:13px;color:#66758a;margin:0 0 10px}.ti-k{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-1px;border:1px solid #cfd8e6}.ti-k.ok{background:#e9f4ee;border-color:#9ccdb0}.ti-k.q{background:#eef3fa;border-color:#2f5f9b}.ti-k.no{background:#fff;border:1.5px dashed #8a97a8}'
  +'.ti-row{margin:6px 0;font-size:14px}.ti-row select{font:inherit;padding:3px 6px;border:1px solid #cfd8e6;border-radius:8px;margin-left:6px}.ti-row small{color:#66758a}.ti-bd h3{margin:14px 0 6px;font-size:15px;color:#1f4270}'
  +'.ti-g{width:100%;border-collapse:separate;border-spacing:4px;table-layout:fixed}.ti-g th{font-size:13px;color:#46566c;text-align:left;font-weight:700}.ti-g tr>th:first-child{width:54px}.ti-g th small{display:block;font-weight:500;color:#8a97a8}.ti-g td{vertical-align:top;border-radius:9px;padding:4px;background:#fafbfd;border:1px dashed #e3e9f2}'
  +'.ti-g td.ok{background:#e9f4ee;border:1px solid #9ccdb0}.ti-g td.q{background:#eef3fa;border:1.5px solid #2f5f9b}.ti-g td.no{background:#fff;border:1.5px dashed #8a97a8}.ti-g select,.ti-g input{width:100%;box-sizing:border-box;font:inherit;font-size:12.5px;padding:3px 4px;border:1px solid #cfd8e6;border-radius:6px;background:#fff;margin-bottom:3px}.ti-g td small{display:block;font-size:11px;color:#66758a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  +'.ti-ft{display:flex;align-items:center;gap:8px;padding:10px 18px 14px;border-top:1px solid #e3e9f2}.ti-ft span{flex:1;font-size:13px;color:#46566c}.ti-ft button{border:1px solid #cfd8e6;background:#fff;color:#2f5f9b;border-radius:10px;padding:7px 14px;font:inherit;font-weight:600;cursor:pointer}.ti-ft .ti-go{background:#2f5f9b;border-color:#2f5f9b;color:#fff}.ti-ft .ti-go:disabled{opacity:.5}';
 document.head.append(st);
})();
;

/* ==== heute.js ==== */
/* 14.92: „Heute“-Blatt – vor der Stunde auf einen Blick, je Stunde aus dem Stundenplan:
   Gefährdung (ab 2 Monate vor Halbjahresende), Aufmerksamkeit (Abwärtstrend, fehlende Hausaufgaben, Fehltage mit Muster),
   Nachschreiben, Hausaufgaben, Zurückgeben (iPad-Tests), Unterschrift fehlt (Klassenarbeit, Note 5 und 6 – 15.20),
   Mitarbeit diese Woche noch offen, letzte Stunde gefehlt.
   Daten: classroom:heute-data (Noten-Manager) + Fehltage aus dem gemeinsamen Klassenmodell. Geöffnet über den Knopf „Heute“ oben. */
(()=>{
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const norm=v=>String(v||'').trim().toLowerCase().replace(/\s+/g,' ');
 const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 const de=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')?s.slice(8,10)+'.'+s.slice(5,7)+'.':'';
 const WD=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],WDs=['So','Mo','Di','Mi','Do','Fr','Sa'],MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
 const SYM=['','++','+','o','−','−−','−−−'],sym=v=>{const n=Math.round(Number(v));return SYM[n]||String(v)};
 const rnd=v=>Math.max(1,Math.min(6,Math.ceil(Number(v)-0.5-1e-10)));
 const fmt=v=>String(Math.round(Number(v)*10)/10).replace('.',',');
 const LS={seen:'classroom-heute-seen-v1',sig:'classroom-heute-signatures-v1',han:'classroom-ha-nach-v1'};
 const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const today=()=>new Date();
 const short=n=>{const [l,f]=String(n).split(',').map(x=>x.trim());return f||l};
 const first=(list)=>window.classroomShortNames?window.classroomShortNames(list,list):list.map(short);
 const I=(d,c='')=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'+(c?' style="'+c+'"':'')+'>'+d+'</svg>';
 const IC={warn:'<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',att:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/>',nach:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',ha:'<path d="M4 19V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6"/>',back:'<path d="M9 14l-4-4 4-4"/><path d="M5 10h9a5 5 0 0 1 0 10h-1"/>',sig:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',mm:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M17 8v6M14 11h6"/>',abs:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',day:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M8 14h3"/>'};
 /* ---------- Stunden von heute ---------- */
 const mins=s=>{const m=/^(\d{1,2}):(\d{2})$/.exec(s||'');return m?+m[1]*60+ +m[2]:null};
 function lessons(d){const day=d.getDay();if(day<1||day>5)return [];let t=null;try{t=window.classroomTimetableFor?.(d)}catch{}if(!t)return [];const row=t.days?.[String(day)]||{},out=[];
  t.slots.forEach((s,i)=>{const c=row[i];if(!c?.ref)return;const last=out.at(-1);if(last&&last.ref===c.ref&&last.to===i-1){last.to=i;last.end=s.end}else out.push({ref:c.ref,room:c.room||'',from:i,to:i,start:s.start,end:s.end})});return out}
 function currentRef(){try{const subject=localStorage.getItem('notenrechner-aktives-fach-v1')||'',active=JSON.parse(localStorage.getItem('notenrechner-aktive-klassen-v1')||'{}');if(subject&&active[subject])return subject+'::'+active[subject]}catch{}return ''}
 /* ---------- Halbjahresende ---------- */
 function halfEnd(D){if(D.nextStart){const e=new Date(D.nextStart+'T12:00:00');e.setDate(e.getDate()-1);return e}const s=D.halfStart?new Date(D.halfStart+'T12:00:00'):today();return s.getMonth()>=7?new Date(s.getFullYear()+1,0,31,12):new Date(s.getFullYear(),6,15,12)}
 /* ---------- Auswertung ---------- */
 /* ---------- 14.95: Auffällig – eine Auswertung für das „Heute“-Blatt und die Liste „Auffällig“ ----------
    trend: Sonstige Mitarbeit Q1 → Q2 schwächer · ha: Hausaufgaben im Halbjahr fehlend · days: lange ohne mündliche Note ·
    tests / mm: drei Werte in Folge schlechter · abs: Fehltage mit Muster (gleicher Wochentag, Testtage).
    Grenzen und Filter wie in „Auffällig“ (classroom-early-warning-v1). */
 const EW='classroom-early-warning-v1',EWD={trend:.5,ha:3,near:4.4,days:21,show:{trend:1,ha:1,near:1,days:1,tests:1,mm:1,abs:1}};
 const ewCfg=()=>{const s=get(EW);return {...EWD,...s,show:{...EWD.show,...(s.show||{})}}};
 function attentionOf(D,g,ref,opt={}){const c=ewCfg(),T=today(),t0=iso(T),pts=D.points,att=g?.attendance||{},sid=new Map((g?.students||[]).map(s=>[norm(s.name),s.id])),out=[];
  const absOf=n=>{const id=sid.get(norm(n));return id?Object.keys(att).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&att[d]?.[id]===true&&d>=(D.halfStart||'0000')&&d<=t0).sort():[]};
  const tests=[...D.tests].filter(t=>t.date&&t.date<=t0).sort((a,b)=>a.date<b.date?-1:1),mm=[...D.mm].filter(t=>t.date&&t.date<=t0).sort((a,b)=>a.date<b.date?-1:1);
  const seq=(list,n)=>list.filter(t=>t.grades[n]!==undefined&&Number.isFinite(Number(t.grades[n]))).map(t=>({v:Number(t.grades[n]),t}));
  const G=v=>pts?String(Math.round(v)).padStart(2,'0'):fmt(v);
  for(const n of D.names){if(opt.skip?.has(n))continue;
   const q=D.somi?.[n]||[];if(c.show.trend&&q.length>=2&&q[0]!=null&&q[1]!=null){const d=pts?(q[0]-q[1])/3:q[1]-q[0];if(d>=c.trend-1e-9)out.push({n,k:'trend',sig:q.join(','),txt:'Sonstige Mitarbeit Q1 → Q2: '+G(q[0])+' → '+G(q[1]),ic:'↓'})}
   const st=seq(tests,n).slice(-3);if(c.show.tests&&st.length===3&&st[0].v<st[1].v&&st[1].v<st[2].v)out.push({n,k:'tests',sig:st.map(x=>x.t.id).join(','),txt:'3 Tests in Folge schlechter: '+st.map(x=>sym(x.v)).join(' → '),ic:'↓'});
   const sm=seq(mm,n).slice(-3);if(c.show.mm&&sm.length===3&&sm[0].v<sm[1].v&&sm[1].v<sm[2].v)out.push({n,k:'mm',sig:sm.map(x=>x.t.id).join(','),txt:'Mitarbeit 3-mal in Folge schwächer: '+sm.map(x=>sym(x.v)).join(' → '),ic:'↓'});
   const hw=D.hw.filter(a=>a.date<=t0&&a.missing.includes(n));if(c.show.ha&&hw.length>=c.ha)out.push({n,k:'ha',sig:hw.map(a=>a.id).join(','),txt:hw.length+' Hausaufgaben fehlen im Halbjahr (zuletzt '+de(hw.at(-1).date)+')',ic:'!'});
   if(c.show.days){const last=mm.filter(t=>t.grades[n]!==undefined).at(-1)?.date||null,dd=last?Math.round((T-new Date(last+'T12:00:00'))/864e5):null;if(mm.length&&(dd===null||dd>c.days))out.push({n,k:'days',sig:last||'-',txt:last?'seit '+dd+' Tagen ohne mündliche Note (zuletzt '+de(last)+')':'noch keine mündliche Note im Halbjahr',ic:'!'})}
   const ab=absOf(n);if(c.show.abs&&ab.length>=3){const cc={};for(const d of ab){const w=new Date(d+'T12:00:00').getDay();cc[w]=(cc[w]||0)+1}const [w,k]=Object.entries(cc).sort((a,b)=>b[1]-a[1])[0];if(k>=3){const testD=new Set(tests.map(t=>t.date));const onT=ab.filter(d=>testD.has(d)).length;out.push({n,k:'abs',sig:ab.join(','),txt:ab.length+' Fehltage – '+(k===ab.length?'jedes Mal an einem '+WD[w]:k+' davon an einem '+WD[w])+(onT>=2?' · '+onT+' an Testtagen':''),ic:'!'})}}}
  return out}
 window.classroomAttentionOf=(D,ref)=>attentionOf(D,(()=>{const m=(typeof classroomModel!=='undefined'?classroomModel:window.classroomModel)||{};const id=m.sourceClasses?.[ref];return (m.classes||[]).find(c=>c.id===id)||null})(),ref);
 function analyse(D,g,ref){const T=today(),t0=iso(T),names=D.names,att=g?.attendance||{},sid=new Map((g?.students||[]).map(s=>[norm(s.name),s.id]));
  const absOf=n=>{const id=sid.get(norm(n));return id?Object.keys(att).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&att[d]?.[id]===true&&d>=(D.halfStart||'0000')&&d<=t0).sort():[]};
  const pts=D.points,R={};
  /* Gefährdung: ab 2 Monate vor Halbjahresende */
  const end=halfEnd(D),from=new Date(end);from.setMonth(from.getMonth()-2);R.end=end;R.window=T>=from&&T<=end;R.weeks=Math.max(0,Math.round((end-T)/6048e5));
  const tests=[...D.tests].filter(t=>t.date&&t.date<=t0).sort((a,b)=>a.date<b.date?-1:1),mm=[...D.mm].filter(t=>t.date&&t.date<=t0).sort((a,b)=>a.date<b.date?-1:1);
  const seq=(list,n)=>list.filter(t=>t.grades[n]!==undefined&&Number.isFinite(Number(t.grades[n]))).map(t=>({v:Number(t.grades[n]),t}));
  const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
  const haMiss=n=>D.hw.filter(a=>a.date<=t0&&a.missing.includes(n));
  const trendOf=n=>{const s=[...seq(tests,n),...seq(mm,n)].sort((a,b)=>a.t.date<b.t.date?-1:1).slice(-4).map(x=>x.v);if(s.length<3)return 0;const d=s.at(-1)-mean(s.slice(0,-1));return d>0.4?-1:d<-0.4?1:0};
  R.risk=[];R.near=[];
  for(const n of names){const v=D.half[n];if(v===undefined)continue;const bad=pts?Math.round(v)<5:v>4.5,near=pts?Math.round(v)===5:v>4&&v<=4.5;if(!bad&&!near)continue;
   const parts=[];const ka=D.ka.map(k=>k.grades[n]).filter(x=>Number.isFinite(x));if(ka.length)parts.push((pts?'Klausur ':'Klassenarbeit ')+(pts?mean(ka).toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1})+' P.':rnd(mean(ka))));const tm=mean(seq(tests,n).map(x=>x.v));if(tm!==null)parts.push('Tests '+sym(tm));const mmv=mean(seq(mm,n).map(x=>x.v));if(mmv!==null)parts.push('Mitarbeit '+sym(mmv));const hm=haMiss(n).length;if(hm)parts.push(hm+(hm===1?' Hausaufgabe fehlt':' Hausaufgaben fehlen'));
   (bad?R.risk:R.near).push({n,v,why:parts.join(' · '),tr:trendOf(n),det:{ka:D.ka.filter(k=>Number.isFinite(k.grades[n])).map(k=>({label:k.label,date:k.date,v:k.grades[n]})),tm,tn:seq(tests,n).map(x=>({name:x.t.name,v:x.v})),mm:mmv,hm,hd:haMiss(n).map(a=>a.date)}})}
  const inRisk=new Set(R.window?R.risk.map(x=>x.n):[]);
  /* Auffällig (14.95: gemeinsam mit der Liste „Auffällig“ im Noten-Manager – dieselben Regeln, Grenzen und Filter) */
  const seen=get(LS.seen);R.att=[];
  for(const x of attentionOf(D,g,ref,{skip:inRisk})){const key=ref+'|'+x.n+'|'+x.k;if(seen[key]===x.sig)continue;R.att.push({...x,key})}
  /* Nachschreiben: Test verpasst (gefehlt, keine Note) – letzte 6 Wochen */
  const lim6=new Date(T);lim6.setDate(lim6.getDate()-42);R.nach=[];
  for(const t of tests){if(t.date<iso(lim6)||t.date>t0||!Object.keys(t.grades).length)continue;/* 14.96: „A“ (abwesend, gespeichert als x) zählt wie keine Note – auch ohne Fehltag im Sitzplan */const ab=n=>String(t.grades[n]??'').toLowerCase()==='x',miss=names.filter(n=>ab(n)||t.grades[n]===undefined);/* 14.96: leeres Feld in einem Test mit Noten = verpasst, auch ohne Fehltag */if(miss.length)R.nach.push({t,miss})}
  /* 14.96: auch iPad-Tests, die noch nicht in die Notentabelle übernommen sind – gefehlt und keine Abgabe */
  try{const [subject,classId]=ref.split('::'),S=JSON.parse(localStorage.getItem('classroom-vocab-tests-v1')||'{}')||{},vars=n=>{const m=/^\s*([^,]+),\s*(.+)$/.exec(n);return m?[n,m[2]+' '+m[1],m[2]]:[n,n.split(/\s+/)[0]]};
   for(const v of Object.values(S)){if(v.subject!==subject||v.classId!==classId||!/^\d{4}-\d\d-\d\d$/.test(v.date||'')||v.date<iso(lim6)||v.date>t0)continue;
    if(tests.some(x=>x.date===v.date&&Object.keys(x.grades).length))continue;
    const got=new Set(Object.values(v.subs||{}).map(x=>norm(x.name)));const no=names.filter(n=>!vars(n).some(x=>got.has(norm(x)))),miss=got.size>=names.length/2?no:no.filter(n=>absOf(n).includes(v.date));
    if(miss.length)R.nach.push({t:{name:v.name||v.title||'iPad-Test',date:v.date},miss,vt:v.id,ipad:1})}}catch{}
  /* 15.92: Test aus der Notentabelle → passender iPad-Test (gleicher Name und Datum), damit der Nachschreibtest angeboten werden kann */try{const [subject,classId]=ref.split('::'),S=JSON.parse(localStorage.getItem('classroom-vocab-tests-v1')||'{}')||{},L=Object.values(S).filter(v=>v&&v.subject===subject&&v.classId===classId&&!v.nachOf&&v.kind!=='grammar');for(const x of R.nach){if(x.vt)continue;const m=L.find(v=>v.date===x.t.date&&[v.name,v.title].some(q=>norm(q)===norm(x.t.name)))||L.find(v=>v.date===x.t.date);if(m)x.vt=m.id}}catch{}
  /* 15.93: neueste oben – wie bei „Tests“ */R.nach.sort((a,b)=>a.t.date<b.t.date?1:a.t.date>b.t.date?-1:0);
  /* Hausaufgaben: letzte Aufgabe (bis heute) */
  R.ha=[...D.hw].filter(a=>a.date&&a.date<=t0).sort((a,b)=>a.date<b.date?-1:1).at(-1)||null;/* 1.625: nachzuarbeitende Hausaufgaben zum Abhaken – die letzte Kontrolle und ältere (6 Wochen) mit noch Offenen */{const hn=get(LS.han),lim=new Date(T);lim.setDate(lim.getDate()-42);R.haL=[...D.hw].filter(a=>a.date&&a.date<=t0&&a.date>=iso(lim)).sort((a,b)=>a.date<b.date?1:-1).map(a=>{const id=ref+'|'+a.id,o=hn[id]||{};return {a,id,list:a.missing.map(n=>({n,ok:!!o[n]}))}}).filter(x=>x.a===R.ha||x.list.some(y=>!y.ok));if(R.ha&&!R.haL.some(x=>x.a===R.ha))R.haL.unshift({a:R.ha,id:ref+'|'+R.ha.id,list:[]})}
  /* Zurückgeben: iPad-Tests dieser Lerngruppe */
  /* 15.59: iPad-Tests, die an diesem Tag geschrieben werden */R.write=[];try{const [subject,classId]=ref.split('::'),S=JSON.parse(localStorage.getItem('classroom-vocab-tests-v1')||'{}')||{},day=iso(state.day||today());/* 15.92: „Tests“ – alle iPad-Tests dieser Lerngruppe mit Datum, neueste zuerst (ohne Nachschreibtests) */for(const t of Object.values(S))if(t&&t.subject===subject&&t.classId===classId&&!t.nachOf&&(!t.date||t.date<=day))R.write.push({id:t.id,name:t.name||t.title||'Test',title:t.title||'',date:t.date||'',n:Object.keys(t.subs||{}).length});R.write.sort((a,b)=>(b.date||'').localeCompare(a.date||''))}catch{}
  R.back=[];try{const [subject,classId]=ref.split('::'),S=JSON.parse(localStorage.getItem('classroom-vocab-tests-v1')||'{}')||{};for(const t of Object.values(S)){if(t.subject!==subject||t.classId!==classId)continue;const n=Object.keys(t.subs||{}).length;if(!n||t.wz?.rel)continue;R.back.push({id:t.id,title:t.title||'Test',n,done:!!t.done})}}catch{}
  /* Unterschrift fehlt: zurückgegebene Klassenarbeit, Note 5 und 6 (Oberstufe: 03 Punkte und weniger; bis 15.19 ab Note 4) */
  /* 1.640: geplante Klassenarbeit in den nächsten 7 Tagen (noch ohne Ergebnisse) */{const td=new Date(),iso0=x=>new Date(x.getTime()-x.getTimezoneOffset()*6e4).toISOString().slice(0,10),a=iso0(td);td.setDate(td.getDate()+7);const b=iso0(td);R.kaSoon=(D.ka||[]).filter(k=>k.date&&k.date>=a&&k.date<=b&&!Object.keys(k.grades||{}).length).map(k=>({k,dd:Math.round((new Date(k.date+'T12:00:00')-new Date(a+'T12:00:00'))/864e5)}))}
  const sg=get(LS.sig);R.sig=[];
  const lim4=new Date(T);lim4.setDate(lim4.getDate()-28);/* 1.617: Unterschriften nur, wenn eingeschaltet *//* 1.618: Schwelle je Klassenarbeit (k.sigFrom) */const SGW=(v,pts,t)=>{v=Number(v);if(t==null||!Number.isFinite(v))return false;return pts?Math.round(v)<=t:Math.round(v*3)/3>=t-1e-6};for(const k of D.ka){if(!k.locked||String(k.lockedAt||'').slice(0,10)<iso(lim4))continue;const id=ref+'|'+k.label+'|'+(k.date||k.lockedAt),done=sg[id]||{};const list=Object.entries(k.grades).filter(([,v])=>SGW(v,pts,k.sigFrom))/* 16.03: wieder ab Note 4 (Oberstufe 06 Punkte und weniger) *//* 15.20: nur 5 und 6 (Oberstufe 03 Punkte und weniger) */.map(([n,v])=>({n,v,ok:!!done[n]})).sort((a,b)=>a.ok-b.ok||(pts?a.v-b.v:b.v-a.v));/* 1.619: Stand immer zeigen, sobald für die Arbeit Unterschriften eingeschaltet sind */if(list.length)R.sig.push({id,k,list})}
  /* Mitarbeit diese Woche */
  const mon=new Date(T);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));const wk=D.mm.filter(t=>t.date>=iso(mon)&&t.date<=t0&&Object.keys(t.grades).length);
  R.mmOpen=wk.length?names.filter(n=>!wk.some(t=>t.grades[n]!==undefined)):null;
  /* Letzte Stunde gefehlt */
  R.last=null;for(let b=1;b<15;b++){const d=new Date(T);d.setDate(d.getDate()-b);if(lessons(d).some(l=>l.ref===ref)){const ds=iso(d);R.last={date:ds,who:names.filter(n=>absOf(n).includes(ds))};break}}
  if(!R.last){const ds=Object.keys(att).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&d<t0&&Object.values(att[d]||{}).some(Boolean)).sort().at(-1);if(ds&&(T-new Date(ds+'T12:00:00'))<14*864e5)R.last={date:ds,who:names.filter(n=>absOf(n).includes(ds)),guess:true}}
  R.absCount=n=>absOf(n).length;
  return R}
 /* ---------- Darstellung ---------- */
 const chip=n=>'<span class="hb-chip">'+esc(n)+'</span>';
 const gcls=(v,pts)=>{if(pts){const p=Math.round(v);return p<5?'hb-g5':p<=5?'hb-g4':'hb-g3'}const x=Number(v);return x>4.5?'hb-g5':x>4?'hb-g45':'hb-g4'};
 const gtxt=(v,pts)=>pts?String(Math.round(v)).padStart(2,'0')+' P.':fmt(v);
 function cardsHtml(D,R,lesson){const pts=D.points,out=[];
  if(R.window&&R.risk.length)out.push('<section class="hb-card hb-warn hb-wide"><h3>'+I(IC.warn)+(pts?'Gefährdet – unter 5 Punkten':'Versetzung gefährdet – Stand unter 4')+'<span class="hb-n">'+R.risk.length+'</span></h3><div class="hb-sub">'+esc(D.halfLabel||'Halbjahr')+' endet am '+R.end.getDate()+'. '+MON[R.end.getMonth()]+' – noch '+R.weeks+' Woche'+(R.weeks===1?'':'n')+'.</div>'
   +R.risk.map(x=>'<div class="hb-row"><b class="hb-nm">'+esc(x.n.split(',').reverse().map(s=>s.trim()).join(' '))+'</b><span class="hb-g '+gcls(x.v,pts)+'">'+gtxt(x.v,pts)+'</span><span class="hb-why">'+esc(x.why)+'</span><span class="hb-tr'+(x.tr<0?' dn':'')+'">'+(x.tr<0?'↓ fallend':x.tr>0?'↑ steigend':'→ gleichbleibend')+'</span><button type="button" class="hb-btn" data-hb-letter="'+esc(x.n)+'">Mitteilung vorbereiten</button></div>').join('')+'</section>');
  if(R.att.length){const by=new Map();for(const x of R.att){if(!by.has(x.n))by.set(x.n,[]);by.get(x.n).push(x)}out.push('<section class="hb-card hb-att hb-wide"><h3>'+I(IC.att)+'Auffällig<span class="hb-n">'+by.size+'</span></h3>'
   +'<div class="hb-attl">'+[...by.entries()].map(([n,L])=>'<div class="hb-row"><b class="hb-nm">'+esc(first([n])[0])+'</b><span class="hb-why">'+L.map(x=>'<span class="hb-r"><i class="hb-tr'+(x.ic==='↓'?' dn':' am')+'">'+x.ic+'</i> '+esc(x.txt)+'</span>').join('')+'</span><button type="button" class="hb-btn" data-hb-prof="'+esc(n)+'">Profil</button><button type="button" class="hb-btn" data-hb-seen="'+esc(L.map(x=>x.key).join('§'))+'" data-sig="'+esc(L.map(x=>x.sig).join('§'))+'">Gesehen</button></div>').join('')+'</div>'+(by.size>3?'<div class="hb-sub hb-more">'+(by.size-3)+' weitere – nach unten scrollen</div>':'')+'</section>')}
  if(R.write.length)out.push('<section class="hb-card hb-wr"><h3>'+I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>')+'Tests<span class="hb-n">'+R.write.length+'</span></h3>'+R.write.map(w=>'<div class="hb-row hb-trow"><span>'+(w.date?'<small class="hb-sub">'+(w.date===iso(state.day||today())?'heute':de(w.date))+'</small> ':'')+'<b title="'+esc(w.title||'')+'">'+esc(w.name)+'</b>'+' · iPad · '+(w.n?w.n+' Abgabe'+(w.n===1?'':'n'):'noch keine Abgabe')+'</span><button type="button" class="hb-btn" data-hb-vtw="'+esc(w.id)+'">Öffnen</button></div>').join('')+'</section>');
  if(R.nach.length)out.push('<section class="hb-card"><h3>'+I(IC.nach)+'Nachschreiben<span class="hb-n">'+R.nach.reduce((a,x)=>a+x.miss.length,0)+'</span></h3>'+R.nach.map(x=>'<div class="hb-row"><span><small class="hb-sub">'+de(x.t.date)+'</small> <b>'+esc(x.t.name)+'</b>'+(x.ipad?' · iPad':'')+' · '+x.miss.length+(x.miss.length===1?' fehlte':' fehlten')+'</span></div><div class="hb-chips">'+first(x.miss).map(n=>x.vt?'<button type="button" class="hb-chip hb-chipb" data-hb-nach="'+esc(x.vt)+'" title="Nachschreibtest anlegen – für alle, die diesen Test verpasst haben">'+esc(n)+'</button>':chip(n)).join('')+'</div>').join('')+'</section>');
  /* 15.93: auch der Text aus dem Sitzplan (Knopf „Hausaufgaben“): was zur heutigen Stunde aufgegeben wurde und was heute für die nächste Stunde aufgegeben ist */const HW=(()=>{try{const ref=state.tabs[state.sel]?.ref||'',sc=JSON.parse(localStorage.getItem('classroom-manager-common-v2')||'{}')?.sourceClasses||{},gid=sc[ref],m=gid?(JSON.parse(localStorage.getItem('classroom-hausaufgaben-v1')||'{}')||{})[gid]||{}:{},day=iso(state.day||today());const has=x=>{try{const [y,mo,dd]=x.split('-').map(Number),d=new Date(y,mo-1,dd),tt=window.classroomTimetableFor?.(d);return Object.values(tt?.days?.[d.getDay()]||{}).some(e=>e&&!e.ab&&e.ref===ref)}catch{return false}};/* 1.626: nur was in der letzten Stunde davor aufgegeben wurde (nicht ältere Einträge) */const pl=(()=>{const D0=new Date(day+'T12:00:00');for(let i=1;i<=28;i++){const d=new Date(D0);d.setDate(d.getDate()-i);if(has(iso(d)))return iso(d)}return ''})();const k=pl?(String(m[pl]||'').trim()?pl:null):Object.keys(m).filter(x=>x<day&&String(m[x]||'').trim()&&has(x)).sort().at(-1);return {due:k?{date:k,text:String(m[k])}:null,next:has(day)?String(m[day]||'').trim():'',gid,m,has}}catch{return {due:null,next:''}}})();
  /* 1.626: Aufgabenstellung je Kontrolle – aus dem Sitzplan-Knopf „Hausaufgaben“ der Stunde davor; fehlt sie, kann man sie hier nachtragen */const haP=X=>{const D0=new Date(X+'T12:00:00');for(let i=1;i<=28;i++){const d=new Date(D0);d.setDate(d.getDate()-i);const k=iso(d);if(HW.has?.(k))return k}const lo=new Date(D0);lo.setDate(lo.getDate()-14);const k2=Object.keys(HW.m||{}).filter(x=>x<X&&x>=iso(lo)&&String(HW.m[x]||'').trim()).sort().at(-1);if(k2)return k2;const d=new Date(D0);d.setDate(d.getDate()-1);return iso(d)};
  const haT=x=>{if(!HW.gid)return '';const P=haP(x.a.date),t=String(HW.m[P]||'').trim();if(t&&HW.due&&P===HW.due.date)return '';return t?'<button type="button" class="hb-hat" data-hb-hat="'+P+'" title="Aufgabe ändern"><span><b>Aufgabe:</b> '+esc(t)+'</span>'+I('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>')+'</button>':'<div class="hb-hatw"><button type="button" class="hb-hat hb-hat0" data-hb-hat="'+P+'">'+I('<path d="M12 5v14M5 12h14"/>')+'Aufgabe nachtragen</button></div>'};
  if(R.ha||HW.due||HW.next)out.push('<section class="hb-card"><h3>'+I(IC.ha)+'Hausaufgaben</h3>'+(HW.due?'<div class="hb-row"><span><small class="hb-sub">'+de(HW.due.date)+'</small> <b>Zur heutigen Stunde:</b> '+esc(HW.due.text)+'</span></div>':(R.ha?'':'<div class="hb-row hb-sub">Zur heutigen Stunde ist nichts eingetragen.</div>'))+(HW.next?'<div class="hb-row"><span><b>Zur nächsten Stunde:</b> '+esc(HW.next)+'</span></div>':'')+(R.haL||[]).map(x=>{const L=x.list,nm=first(L.map(y=>y.n)),done=L.filter(y=>y.ok).length;return '<div class="hb-row hb-han"><small>Kontrolle vom '+de(x.a.date)+(x.a.name?' ('+esc(x.a.name)+')':'')+(L.length?' – ohne:':'')+'</small>'+(L.length?'<span class="hb-hn">Nachgereicht '+done+' von '+L.length+'</span>'+haT(x)+'<span class="hb-chips">'+L.map((y,i)=>'<label class="hb-chip hb-hc'+(y.ok?' ok':'')+'" title="'+(y.ok?'Nachgereicht – antippen zum Zurücknehmen':'Nachgereicht? Antippen zum Abhaken')+'"><input type="checkbox" data-hb-han="'+esc(x.id)+'" data-n="'+esc(y.n)+'"'+(y.ok?' checked':'')+'><i></i>'+esc(nm[i])+'</label>').join('')+'</span>':' <span class="hb-ok">alle hatten sie</span>'+haT(x))+'</div>'}).join('')+'</section>');
  if(R.back.length)out.push('<section class="hb-card"><h3>'+I(IC.back)+'Zurückgeben</h3>'+R.back.map(b=>'<div class="hb-row">'+esc(b.title)+' · '+b.n+' Abgabe'+(b.n===1?'':'n')+'<span class="hb-vtb">'+(b.done?'<button type="button" class="hb-btn hb-ok" data-hb-vtdone="'+esc(b.id)+'" title="Erledigt – Ergebnisse sind schon freigegeben" aria-label="Erledigt"><svg viewBox="0 0 24 24" aria-hidden="true" style="width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>':'')+'<button type="button" class="hb-btn hb-pri" data-hb-vt="'+esc(b.id)+'">'+(b.done?'Ergebnisse freigeben':'Auswerten')+'</button></span></div>').join('')+'</section>');
  for(const x of R.kaSoon||[]){const w=['So','Mo','Di','Mi','Do','Fr','Sa'][new Date(x.k.date+'T12:00:00').getDay()];out.push('<section class="hb-card hb-kasoon"><h3>'+I(IC.day)+esc(x.k.label)+'<span class="hb-n">'+(x.dd===0?'heute':x.dd===1?'morgen':'in '+x.dd+' Tagen')+'</span></h3><div class="hb-sub">'+w+' '+de(x.k.date)+(x.k.topic?' · '+esc(x.k.topic):' · Thema noch offen')+'</div></section>')}
  for(const s of R.sig){const open=s.list.filter(x=>!x.ok).length;out.push('<section class="hb-card hb-sig'+(open?'':' hb-sig-ok')+'"><h3>'+I(IC.sig)+'Unterschriften<span class="hb-n">'+(s.list.length-open)+' von '+s.list.length+(open?'':' ✓')+'</span></h3><div class="hb-sub">'+esc(s.k.label)+(s.k.date?' vom '+de(s.k.date):'')+(s.k.lockedAt?' · zurückgegeben am '+de(s.k.lockedAt.slice(0,10)):'')+' · '+(()=>{const t=s.k.sigFrom;if(t==null)return '';if(pts)return String(t).padStart(2,'0')+' Punkte und weniger';const b=Math.round(t),d=Math.round((t-b)*3);return 'ab Note '+b+(d<0?'+':d>0?'−':'')})()+'</div>'
   +s.list.map(x=>'<label class="hb-row hb-chk'+(x.ok?' ok':'')+'"><input type="checkbox" data-hb-sig="'+esc(s.id)+'" data-n="'+esc(x.n)+'"'+(x.ok?' checked':'')+'><span class="hb-nm2">'+esc(x.n.split(',').reverse().map(v=>v.trim()).join(' '))+'</span><span class="hb-g '+(pts?gcls(x.v,1):x.v>4.5?'hb-g5':'hb-g4')+'">'+(pts?String(Math.round(x.v)).padStart(2,'0'):rnd(x.v))+'</span></label>').join('')+'<div class="hb-sub hb-foot">'+(open?'Noch '+open+' offen – die Glocke erinnert daran.':'Alle Unterschriften liegen vor.')+'</div></section>')}
  if(R.mmOpen&&R.mmOpen.length)out.push('<section class="hb-card"><h3>'+I(IC.mm)+'Mitarbeit diese Woche noch offen<span class="hb-n">'+R.mmOpen.length+'</span></h3><div class="hb-chips">'+first(R.mmOpen).map(chip).join('')+'</div></section>');
  if(R.last)out.push('<section class="hb-card"><h3>'+I(IC.abs)+(R.last.guess?'Zuletzt gefehlt':'Letzte Stunde gefehlt')+(R.last.who.length?'<span class="hb-n">'+R.last.who.length+'</span>':'')+'</h3>'+(R.last.who.length?R.last.who.map(n=>'<div class="hb-row">'+esc(first([n])[0])+' <small>'+WDs[new Date(R.last.date+'T12:00:00').getDay()]+' '+de(R.last.date)+' · '+R.absCount(n)+'. Fehltag im Halbjahr</small><button type="button" class="hb-btn" data-hb-prof="'+esc(n)+'">Profil</button></div>').join('')+'<div class="hb-sub">Sonst alle da.</div>':'<div class="hb-ok">Am '+de(R.last.date)+' waren alle da.</div>')+'</section>');
  if(!out.length)out.push('<section class="hb-card hb-wide"><div class="hb-ok">Für diese Stunde liegt nichts an.</div></section>');
  return '<div class="hb-grid">'+out.join('')+'</div>'}
 /* ---------- Fenster ---------- */
 let dlg=null,state={tabs:[],sel:0},cache=new Map();
 async function data(ref){if(cache.has(ref))return cache.get(ref);const D=await classroomCall(classroomNotes,'classroom:heute-data',{key:ref});cache.set(ref,D);return D}
 const groupOf=ref=>{const m=(typeof classroomModel!=='undefined'?classroomModel:window.classroomModel)||{};const id=m.sourceClasses?.[ref];return (m.classes||[]).find(c=>c.id===id)||null};
 async function render(){const tab=state.tabs[state.sel];if(!tab)return;const body=dlg.querySelector('.hb-body');body.innerHTML='<p class="hb-sub">Wird geladen …</p>';
  let D;try{D=await data(tab.ref)}catch(e){body.innerHTML='<p class="hb-sub">Konnte nicht geladen werden: '+esc(e.message)+'</p>';return}
  if(!D?.found){body.innerHTML='<p class="hb-sub">Zu dieser Stunde gibt es keine Lerngruppe im Noten-Manager.</p>';return}
  const g=groupOf(tab.ref),R=analyse(D,g,tab.ref);dlg.querySelector('.hb-h1').textContent=D.classLabel.replace(/^Klasse\s+/,'')+' · '+D.subjectLabel;
  dlg.querySelector('.hb-meta').textContent=tab.l?((tab.l.from===tab.l.to?(tab.l.from+1)+'.':(tab.l.from+1)+'./'+(tab.l.to+1)+'.')+' Stunde · '+tab.l.start+'–'+tab.l.end+(tab.l.room?' · Raum '+tab.l.room:'')):'Aktuelle Klasse';
  body.innerHTML=cardsHtml(D,R,tab.l);dlg.querySelectorAll('.hb-tabs button').forEach((b,i)=>b.classList.toggle('on',i===state.sel));
  body.__D=D;body.__R=R;body.__ref=tab.ref;fit4()}
 /* 14.96: Liste „Auffällig“ auf 4 Zeilen begrenzen */function fit4(){const L=dlg?.querySelector('.hb-attl');if(!L)return;L.onscroll=()=>L.classList.toggle('hb-cut',L.scrollTop+L.clientHeight<L.scrollHeight-4);const go=()=>{const r=L.children;L.style.maxHeight='';L.classList.remove('hb-cut');/* 15.93: nur 3 sichtbar */if(r.length<=3)return;L.style.maxHeight=Math.ceil(r[2].getBoundingClientRect().bottom-L.getBoundingClientRect().top+r[2].offsetHeight*.35)+'px';L.classList.add('hb-cut')};go();requestAnimationFrame(go)}
 const DN_L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6"/></svg>',DN_R='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>';
 function dayWord(d,t){const a=new Date(d.getFullYear(),d.getMonth(),d.getDate()),b=new Date(t.getFullYear(),t.getMonth(),t.getDate()),n=Math.round((a-b)/864e5);return n===0?'Heute · ':n===1?'Morgen · ':n===-1?'Gestern · ':''}
 async function open(opts={}){
  if(!dlg){dlg=document.createElement('dialog');dlg.className='hb-dialog';document.body.append(dlg);
   dlg.addEventListener('click',async e=>{const b=e.target.closest('button,input');if(!b)return;const body=dlg.querySelector('.hb-body'),ref=body.__ref;
    if(b.matches('[data-hb-x]'))return dlg.close();
    if(b.dataset.hbTab!==undefined){state.sel=+b.dataset.hbTab;render();return}
    if(b.dataset.hbDay!==undefined){const k=+b.dataset.hbDay;let d=new Date(state.day||today());if(!k)d=today();else{do{d.setDate(d.getDate()+k)}while(d.getDay()===0||d.getDay()===6)}await open({day:d});return}
    if(b.dataset.hbSeen){const s=get(LS.seen),K=b.dataset.hbSeen.split('§'),S=b.dataset.sig.split('§');K.forEach((k,i)=>{s[k]=S[i]});put(LS.seen,s);render();return}
    /* 1.626: Aufgabe nachtragen/ändern */if(b.dataset.hbHat){const P=b.dataset.hbHat,K='classroom-hausaufgaben-v1',inp=document.createElement('input');inp.className='hb-hati';inp.placeholder='Aufgabe, z. B. S. 34 Nr. 2a–c';let A={};try{A=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch{}const sc=(()=>{try{return JSON.parse(localStorage.getItem('classroom-manager-common-v2')||'{}')?.sourceClasses||{}}catch{return {}}})(),gid=sc[ref];if(!gid)return;inp.value=String(A[gid]?.[P]||'');b.replaceWith(inp);inp.focus();let done=false;const fin=ok=>{if(done)return;done=true;if(ok){let S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch{}const m=S[gid]||(S[gid]={}),v=inp.value.trim();if(v)m[P]=v;else delete m[P];try{localStorage.setItem(K,JSON.stringify(S))}catch{}}render()};inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fin(true)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fin(false)}});inp.addEventListener('blur',()=>fin(true));return}
    if(b.dataset.hbHan){const s=get(LS.han),o=s[b.dataset.hbHan]||{};if(b.checked)o[b.dataset.n]=true;else delete o[b.dataset.n];if(Object.keys(o).length)s[b.dataset.hbHan]=o;else delete s[b.dataset.hbHan];put(LS.han,s);try{classroomNotes.contentWindow.classroomHomeworkNachRefresh?.()}catch{}setTimeout(render,150);return}
    if(b.dataset.hbSig){const s=get(LS.sig),o=s[b.dataset.hbSig]||{};if(b.checked)o[b.dataset.n]=true;else delete o[b.dataset.n];s[b.dataset.hbSig]=o;put(LS.sig,s);try{classroomNotes.contentWindow.classroomReminders?.refresh()}catch{}setTimeout(render,150);return}
    if(b.dataset.hbProf){const g=groupOf(ref),st=g?.students?.find(s=>norm(s.name)===norm(b.dataset.hbProf));dlg.close();const top=body.scrollTop;window.classroomOpenStudentOverview?.({classId:g?.id,studentId:st?.id,back:{label:'Zurück zu „Heute“',fn:async()=>{await open({ref});const nb=dlg.querySelector('.hb-body');if(nb)nb.scrollTop=top}}});return}
    /* 15.54: „Erledigt“ – Test aus „Zurückgeben“ nehmen */if(b.dataset.hbVtdone){try{const K='classroom-vocab-tests-v1',S=JSON.parse(localStorage.getItem(K)||'{}')||{},t=S[b.dataset.hbVtdone];if(t){t.wz={...(t.wz||{}),rel:true};localStorage.setItem(K,JSON.stringify(S))}}catch{}cache.clear();render();return}
    /* 15.92: Name antippen → Nachschreibtest für alle, die den Test verpasst haben */if(b.dataset.hbNach){dlg.close();try{classroomNotes.contentWindow.classroomVtNewsOpen?.(b.dataset.hbNach,{tab:'abg',nach:1})}catch{}try{window.selectView?.('noten')}catch{}return}
    if(b.dataset.hbVtw){dlg.close();try{classroomNotes.contentWindow.classroomVtNewsOpen?.(b.dataset.hbVtw,{tab:'aus'})}catch{}try{window.selectView?.('noten')}catch{}return}
    if(b.dataset.hbVt){dlg.close();try{classroomNotes.contentWindow.classroomVtNewsOpen?.(b.dataset.hbVt,{release:/freigeben/.test(b.textContent)})}catch{}try{window.selectView?.('noten')}catch{}return}
    if(b.dataset.hbLetter){const D=body.__D,R=body.__R,x=R?.risk.find(r=>r.n===b.dataset.hbLetter);if(D&&x)letterDialog([{D,R,x}]);return}
    if(b.matches('[data-hb-plan]')){const l=state.tabs[state.sel]?.l,day=state.day&&iso(state.day)!==iso(today())?iso(state.day):'';dlg.close();/* 15.50: anderer Tag – Datum der Stunde mitgeben (vergangene Tage; Zukunft bleibt heute) */if(l)window.classroomApplyLesson?.(day?{...l,date:day}:l);return}});
  }
  /* 15.50: ‹ › blättert durch die Schultage */const T0=today(),T=opts.day||T0,isToday=iso(T)===iso(T0);state.day=T;
  cache.clear();const L=lessons(T);state.tabs=L.map(l=>({ref:l.ref,l}));
  if(!state.tabs.length&&isToday){const r=opts.ref||currentRef();if(r)state.tabs=[{ref:r,l:null}]}
  if(opts.ref){const i=state.tabs.findIndex(t=>t.ref===opts.ref);state.sel=i>=0?i:0}
  else if(!isToday)state.sel=0;else{const now=T.getHours()*60+T.getMinutes();let i=L.findIndex(l=>mins(l.end)!==null&&now<=mins(l.end)+10);state.sel=i>=0?i:Math.max(0,state.tabs.length-1)}
  const labels=await Promise.all(state.tabs.map(async t=>{try{const D=await data(t.ref);return (D.classLabel||'').replace(/^Klasse\s+/,'')+' '+(D.subjectLabel||'')}catch{return t.ref}}));
  dlg.innerHTML='<form method="dialog" class="hb-form"><div class="hb-kick hb-daynav"><button type="button" class="hb-dn" data-hb-day="-1" aria-label="Vorheriger Schultag" title="Vorheriger Schultag">'+DN_L+'</button><span>'+dayWord(T,T0)+WDs[T.getDay()]+' '+T.getDate()+'. '+MON[T.getMonth()]+'</span><button type="button" class="hb-dn" data-hb-day="1" aria-label="Nächster Schultag" title="Nächster Schultag">'+DN_R+'</button>'+(isToday?'':'<button type="button" class="hb-dn hb-dn-today" data-hb-day="0">Heute</button>')+'</div><h2 class="hb-h1 cmd-t"></h2><div class="hb-meta"></div>'
   +(state.tabs.length>1?'<div class="hb-tabs">'+state.tabs.map((t,i)=>'<button type="button" data-hb-tab="'+i+'">'+(t.l?(t.l.from===t.l.to?(t.l.from+1)+'.':(t.l.from+1)+'./'+(t.l.to+1)+'.')+' · ':'')+esc(labels[i])+'</button>').join('')+'</div>':'')
   +'<div class="hb-body"></div>'/* 1.619: „Zu dieser Stunde wechseln“ entfernt */+'</form>';
  if(!state.tabs.length){dlg.querySelector('.hb-body').innerHTML='<p class="hb-sub">'+(isToday?'Heute stehen keine Stunden im Stundenplan, und es ist keine Klasse gewählt.':'An diesem Tag stehen keine Stunden im Stundenplan.')+'</p>';dlg.querySelector('.hb-h1').textContent=isToday?'Heute':'Keine Stunden'}
  if(!dlg.open)dlg.showModal();/* kein Fokusring auf ✕ beim Öffnen */const f=dlg.querySelector('.hb-form');f.tabIndex=-1;f.style.outline='none';f.focus({preventScroll:true});if(state.tabs.length)render()}
 /* ---------- 14.93: Mitteilung über gefährdete Leistungen (PDF über den Druckdialog) ---------- */
 const LH='classroom-letterhead-v1',LHD={school:'Musterschule Beispielstadt',sub:'Gymnasium · Schulstraße 1 · 12345 Beispielstadt',contact:'Tel. 01234 56789 · sekretariat@musterschule.example',place:'Beispielstadt',teacher:'',help:'Regelmäßig wiederholen, Hausaufgaben vollständig erledigen und sich im Unterricht häufiger melden.',talk:true};
 const lh=()=>({...LHD,...get(LH)});
 const fullName=n=>String(n).split(',').map(x=>x.trim()).reverse().join(' ');
 const firstName=n=>String(n).split(',').map(x=>x.trim())[1]||fullName(n);
 const dLong=d=>d.getDate()+'. '+MON[d.getMonth()]+' '+d.getFullYear();
 function letterHtml({D,R,x},o){const pts=D.points,d=x.det,end=R.end,low=pts?'unter 5 Punkten':'unter „ausreichend“',bad=pts?'unter 5 Punkte':'„mangelhaft“';
  const G=v=>pts?String(Math.round(v)).padStart(2,'0')+' P.':(Number.isInteger(v)?String(v):fmt(v)),cl=v=>pts?(Math.round(v)<5?'g5':Math.round(v)<=6?'g4':'g3'):(v>4.5?'g5':v>3.5?'g4':'g3');
  const rows=[];for(const k of d.ka)rows.push([(pts?'Klausur':'Klassenarbeit')+(d.ka.length>1?' '+esc(k.label):''),'<span class="g '+cl(k.v)+'">'+(pts?G(k.v):rnd(k.v))+'</span>',k.date?'vom '+de(k.date)+'':'']);
  if(d.tm!==null&&d.tm!==undefined)rows.push(['Tests','<span class="g '+cl(d.tm)+'">'+sym(d.tm)+'</span>',d.tn.slice(-4).map(t=>esc(t.name)+': '+sym(t.v)).join(' · ')]);
  if(d.mm!==null&&d.mm!==undefined)rows.push(['Mündliche Mitarbeit','<span class="g '+cl(d.mm)+'">'+sym(d.mm)+'</span>','']);
  if(d.hm)rows.push(['Hausaufgaben',d.hm+(d.hm===1?' fehlt':' fehlen'),d.hd.slice(-4).map(de).join(', ')]);
  rows.push(['<b>Gesamtstand</b>','<span class="g '+cl(x.v)+'"><b>'+G(x.v)+'</b></span>','<b>Tendenz: '+(x.tr<0?'fallend':x.tr>0?'steigend':'gleichbleibend')+'</b>']);
  const due=new Date(o.date);due.setDate(due.getDate()+14);
  return '<section class="pg"><div class="kopf"><div class="logo"><i>'+esc(o.school.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase())+'</i><div><b>'+esc(o.school)+'</b><small>'+esc(o.sub)+'</small></div></div><small class="kt">'+esc(o.contact).replace(/ · /g,'<br>')+'</small></div>'
   +'<div class="abs">'+esc(o.school)+' · '+esc(o.sub.split(' · ').slice(1).join(' · '))+'</div><div class="an">An die Erziehungsberechtigten von<br><b>'+esc(fullName(x.n))+'</b>, '+esc(D.classLabel)+'</div><div class="ort">'+esc(o.place)+', '+dLong(o.date)+'</div>'
   +'<h1>Mitteilung über gefährdete Leistungen im Fach '+esc(D.subjectLabel)+'</h1><p>Sehr geehrte Erziehungsberechtigte,</p>'
   +'<p>die Leistungen von '+esc(firstName(x.n))+' im Fach <b>'+esc(D.subjectLabel)+'</b> liegen zurzeit '+low+'. Das '+esc(D.halfLabel||'Halbjahr')+' endet am <b>'+dLong(end)+'</b>. Wenn sich die Leistungen bis dahin nicht verbessern, kann die Note im Zeugnis '+bad+' lauten.</p>'
   +'<table><tr><th>Bereich</th><th>Stand</th><th>Hinweis</th></tr>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</table>'
   +(o.help?'<p><b>Was helfen kann:</b> '+esc(o.help)+'</p>':'')+(o.talk?'<p>Gern biete ich Ihnen ein Gespräch an. Bitte melden Sie sich über das Sekretariat oder per IServ.</p>':'')
   +'<p>Mit freundlichen Grüßen</p><div class="sig"><div>'+esc(o.teacher||'Fachlehrkraft')+', Fachlehrkraft '+esc(D.subjectLabel)+'</div><div>Klassenleitung</div></div>'
   +'<div class="cut"><b>Rückmeldung</b> – bitte unterschrieben bis zum '+dLong(due)+' zurückgeben<br><br>Wir haben die Mitteilung über die gefährdeten Leistungen von <b>'+esc(fullName(x.n))+'</b> ('+esc(D.classLabel)+') im Fach '+esc(D.subjectLabel)+' zur Kenntnis genommen.<br><br><span class="box"></span>Wir wünschen ein Gespräch.<div class="sig" style="margin-top:22px"><div>Ort, Datum</div><div>Unterschrift Erziehungsberechtigte</div></div></div></section>'}
 const LCSS='@page{size:A4;margin:18mm 20mm 16mm}body{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1f2a3d;font-size:10.5pt;line-height:1.45;margin:0}.pg{break-after:page}.pg:last-child{break-after:auto}.kopf{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #2f5f9b;padding-bottom:8px}.logo{display:flex;gap:10px;align-items:center}.logo i{width:38px;height:38px;border-radius:9px;background:#2f5f9b;display:grid;place-items:center;color:#fff;font-style:normal;font-weight:800;-webkit-print-color-adjust:exact;print-color-adjust:exact}.logo b{display:block;font-size:13pt;color:#2f5f9b}.logo small,.kt{color:#66758a}.kt{text-align:right}.abs{font-size:7.5pt;color:#66758a;margin:22px 0 2px;text-decoration:underline}.an{min-height:70px}.ort{text-align:right;margin:-40px 0 26px}h1{font-size:13pt;margin:0 0 12px}table{border-collapse:collapse;width:100%;margin:10px 0 12px}td,th{border:1px solid #cfd8e6;padding:5px 8px;text-align:left;font-size:10pt}th{background:#f1f5fb;font-weight:600}.g{display:inline-block;min-width:34px;text-align:center;border-radius:5px;padding:1px 6px;font-weight:700;-webkit-print-color-adjust:exact;print-color-adjust:exact}.g5{background:#e6877d}.g4{background:#f6d36b}.g3{background:#fff36b}.sig{margin-top:30px;display:flex;justify-content:space-between}.sig div{width:45%;border-top:1px solid #1f2a3d;padding-top:3px;font-size:9pt;color:#46566c}.cut{margin-top:26px;border-top:1px dashed #8a97aa;padding-top:10px;font-size:9.5pt}.box{display:inline-block;width:10px;height:10px;border:1px solid #1f2a3d;margin-right:6px;vertical-align:-1px}';
 function printLetters(items,o){const w=window.open('','_blank');if(!w){window.classroomAlert?.('Bitte Pop-ups für den Druck erlauben.');return}
  w.document.write('<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Mitteilung'+(items.length===1?' '+esc(fullName(items[0].x.n)):'en über gefährdete Leistungen')+'</title><style>'+LCSS+'</style></head><body>'+items.map(it=>letterHtml(it,o)).join('')+'</body></html>');w.document.close();setTimeout(()=>{try{w.focus();w.print()}catch{}},350)}
 function letterDialog(items){const o=lh(),d=document.createElement('dialog');d.className='hb-dialog hb-ld';const T=today();
  d.innerHTML='<form method="dialog" class="hb-form"><div class="hb-kick">Mitteilung an die Eltern</div><h2 class="hb-h1">'+(items.length===1?esc(fullName(items[0].x.n)):items.length+' Mitteilungen')+'</h2><div class="hb-meta">'+esc(items[0].D.subjectLabel)+' · '+esc([...new Set(items.map(i=>i.D.classLabel))].join(', '))+'</div>'
   +'<div class="hb-ldf"><label>Schule<input data-k="school" value="'+esc(o.school)+'"></label><label>Art und Anschrift<input data-k="sub" value="'+esc(o.sub)+'"></label><label>Kontakt<input data-k="contact" value="'+esc(o.contact)+'"></label><label>Ort<input data-k="place" value="'+esc(o.place)+'"></label><label>Unterschrift (dein Name)<input data-k="teacher" value="'+esc(o.teacher)+'" placeholder="z. B. T. Muster"></label><label class="hb-wide2">Was helfen kann<textarea data-k="help" rows="2">'+esc(o.help)+'</textarea></label><label class="hb-cb"><input type="checkbox" data-k="talk"'+(o.talk?' checked':'')+'> Gespräch anbieten</label></div>'
   +'<div class="hb-sub" style="margin-top:8px">Briefkopf und Texte werden für das nächste Mal gemerkt. Rückmeldung bis 14 Tage nach dem Briefdatum. Am Ende wählst du im Druckfenster „Als PDF sichern“ oder druckst direkt.</div>'
   +'<div class="hb-actions"><button type="button" class="hb-btn hb-pri hb-big" data-go>PDF erstellen</button></div></form>';
  document.body.append(d);d.addEventListener('close',()=>d.remove());
  d.querySelector('[data-go]').onclick=()=>{const v={...o};d.querySelectorAll('[data-k]').forEach(i=>{v[i.dataset.k]=i.type==='checkbox'?i.checked:i.value.trim()});put(LH,v);d.close();printLetters(items,{...v,date:T})};d.showModal()}
 /* ---------- 14.93: Übersicht „Gefährdete Leistungen“ – alle Lerngruppen ---------- */
 async function riskOverview(){const m=(typeof classroomModel!=='undefined'?classroomModel:window.classroomModel)||{},refs=Object.keys(m.sourceClasses||{});const d=document.createElement('dialog');d.className='hb-dialog';d.innerHTML='<form method="dialog" class="hb-form"><div class="hb-kick">Erinnerung · 2 Monate vor Halbjahresende</div><h2 class="hb-h1">Gefährdete Leistungen</h2><div class="hb-meta" data-meta></div><div class="hb-body"><p class="hb-sub">Wird geladen …</p></div></form>';document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal();
  cache.clear();const all=[];let end=null;for(const ref of refs){try{const D=await data(ref);if(!D?.found)continue;const R=analyse(D,groupOf(ref),ref);end=end||R.end;all.push({ref,D,R})}catch{}}
  if(end)d.querySelector('[data-meta]').textContent=(all[0]?.D.halfLabel||'Halbjahr')+' endet am '+dLong(end)+' – noch '+all[0].R.weeks+' Wochen';
  const items=[];let html='';
  for(const a of all.filter(a=>a.R.risk.length).sort((x,y)=>(x.D.classLabel+x.D.subjectLabel).localeCompare(y.D.classLabel+y.D.subjectLabel,'de'))){const pts=a.D.points;html+='<section class="hb-card hb-warn" style="margin-bottom:12px"><h3>'+I(IC.warn)+esc(a.D.classLabel.replace(/^Klasse\s+/,''))+' · '+esc(a.D.subjectLabel)+(pts?' (Oberstufe)':'')+'<span class="hb-n">'+a.R.risk.length+'</span></h3>'
   +a.R.risk.map(x=>{items.push({D:a.D,R:a.R,x});return '<div class="hb-row"><b class="hb-nm">'+esc(fullName(x.n))+'</b><span class="hb-g '+gcls(x.v,pts)+'">'+gtxt(x.v,pts)+'</span><span class="hb-why">'+esc(x.why)+'</span><span class="hb-tr'+(x.tr<0?' dn':'')+'">'+(x.tr<0?'↓':x.tr>0?'↑':'→')+'</span><button type="button" class="hb-btn" data-l="'+(items.length-1)+'">Mitteilung</button></div>'}).join('')+'</section>'}
  const near=all.flatMap(a=>a.R.near.map(x=>({a,x})));
  if(near.length)html+='<section class="hb-card" style="margin-bottom:12px"><h3>'+I(IC.att)+'Knapp darüber – im Blick behalten<span class="hb-n">'+near.length+'</span></h3>'+near.map(({a,x})=>'<div class="hb-row"><b class="hb-nm">'+esc(fullName(x.n))+'</b><span class="hb-g '+(a.D.points?'hb-g4':'hb-g4')+'">'+gtxt(x.v,a.D.points)+'</span><span class="hb-why">'+esc(a.D.classLabel.replace(/^Klasse\s+/,''))+' '+esc(a.D.subjectLabel)+' · '+esc(x.why)+'</span></div>').join('')+'</section>';
  const none=all.filter(a=>!a.R.risk.length&&!a.R.near.length).map(a=>a.D.classLabel.replace(/^Klasse\s+/,'')+' '+a.D.subjectLabel);
  if(none.length)html+='<div class="hb-sub">Niemand gefährdet: '+esc(none.join(' · '))+'</div>';
  if(!items.length&&!near.length)html='<p class="hb-ok">Zurzeit ist niemand gefährdet.</p>'+html;
  d.querySelector('.hb-body').innerHTML=html+(items.length?'<div class="hb-actions"><button type="button" class="hb-btn hb-pri hb-big" data-all>Alle Mitteilungen als PDF</button><button type="button" class="hb-btn hb-big" data-done>Erledigt</button></div>':'');
  d.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>letterDialog([items[+b.dataset.l]]));d.querySelector('[data-all]')?.addEventListener('click',()=>letterDialog(items));
  d.querySelector('[data-done]')?.addEventListener('click',()=>{try{classroomNotes.contentWindow.classroomRiskDone?.()}catch{}d.close()})}
 window.classroomRiskOverview=riskOverview;
 window.classroomHeute=open;
 /* Knopf „Heute“ oben links neben den Stundenplan-Knöpfen */
 function place(){const a=document.querySelector('.classroom-global-actions');if(!a||a.querySelector('.hb-open'))return;const b=document.createElement('button');b.type='button';b.className='hb-open';b.title='Heute: was in der Stunde ansteht';b.setAttribute('aria-label','Heute');b.innerHTML=I(IC.day);b.onclick=()=>open();const s=a.querySelector('.classroom-now-split');if(s)s.before(b);else a.prepend(b)}
 new MutationObserver(place).observe(document.body,{childList:true,subtree:true});place();
 const st=document.createElement('style');st.textContent=`
 .tt-heute{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:42px;margin:0 0 10px;border:1px solid #c9d6e8;border-radius:12px;background:#fff;color:#2f5f9b;font:inherit;font-weight:600}
 /* 14.95: Kopfleiste rechts von „Zuletzt“: Heute · Glocke · Datenschutz · Rückgängig · Backup */.classroom-global-actions>.hb-open:not(#_){order:1!important;border-color:#a8bdd8!important;width:42px!important;border-radius:10px!important;padding:0!important}.classroom-global-actions>.cr-bell:not(#_){order:2!important}.classroom-global-actions>.classroom-privacy-button:not(#_){order:3!important}.classroom-global-actions>.cu-icon:not(#_){order:4!important}.classroom-global-actions>.cb-split:not(#_){order:5!important}/* 14.99: alle Kopf-Symbole gleich groß (20 px) und gleich dick (Strich 2) */.classroom-global-actions>:is(.cr-bell,.cm-hpin,.hb-open,.classroom-privacy-button):not(#_){padding:0!important}.classroom-global-actions :is(.cr-bell,.cm-hpin,.hb-open,.classroom-privacy-button,.classroom-now-split button)>svg:not(#_){width:20px!important;height:20px!important;flex:none!important;stroke-width:2!important}.hb-open{width:44px;height:44px;display:inline-grid;place-items:center;border:1px solid var(--line,#dce3ef);border-radius:12px;background:#fff;color:#2f5f9b;padding:0;cursor:pointer}.hb-open svg{width:21px;height:21px}
 dialog.hb-dialog:focus,dialog.hb-dialog:focus-visible{outline:none}
 dialog.hb-dialog{width:min(980px,calc(100vw - 24px));max-height:calc(100dvh - 24px);padding:0;border:0;border-radius:20px;box-shadow:0 18px 60px #1c2b4640;color:#243247}
 .hb-form{position:relative;padding:24px 26px 22px;margin:0}
 .hb-x{position:absolute;top:18px;right:18px;width:40px;height:40px;border-radius:999px;border:1px solid #dce3ef;background:#fff;display:grid;place-items:center;color:#243247;padding:0;cursor:pointer}.hb-x svg{width:18px;height:18px}
 .hb-btn.hb-ok:not(#_){width:38px;min-width:38px;padding:0;display:inline-grid;place-items:center}.hb-vtb{display:inline-flex;gap:8px;margin-left:auto;flex-wrap:wrap;justify-content:flex-end}.hb-kick{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#2f5f9b}.hb-daynav{display:flex;align-items:center;gap:8px;margin-left:-4px}.hb-daynav>span{min-width:0}.hb-dn{flex:none;height:30px;min-width:30px;padding:0 6px;border-radius:9px;border:1px solid #dce3ef;background:#fff;color:#2f5f9b;display:inline-grid;place-items:center;cursor:pointer;font:600 12px/1 inherit;letter-spacing:.04em;text-transform:none}.hb-dn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.hb-dn:hover{background:#f3f6fa}.hb-dn-today{padding:0 10px;margin-left:4px}
 .hb-h1{margin:4px 0 2px;font-size:24px}.hb-meta,.hb-sub{color:#66758a;font-size:14px}
 .hb-tabs{display:flex;gap:8px;margin:14px 0 4px;flex-wrap:wrap}.hb-tabs button{height:34px;padding:0 12px;border:1px solid #dce3ef;border-radius:10px;font:inherit;font-size:14px;color:#66758a;background:#fff;cursor:pointer}.hb-tabs button.on{background:#2f5f9b;border-color:#2f5f9b;color:#fff;font-weight:600}
 .hb-body{margin-top:16px}.hb-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}.hb-x:focus:not(:focus-visible){outline:0;box-shadow:none}
 .hb-card{border:1px solid #dce3ef;border-radius:16px;padding:14px 16px;background:#fff;min-width:0}.hb-wide{grid-column:1/-1}
 .hb-card h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:15px}.hb-card h3 svg{width:18px;height:18px;flex:none;color:#2f5f9b}
 .hb-n{margin-left:auto;min-width:24px;height:22px;padding:0 7px;border-radius:999px;background:#eaf0fa;color:#2f5f9b;font-size:12px;display:grid;place-items:center}
 .hb-row{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid #eef2f7;font-size:14px;flex-wrap:wrap}.hb-row:first-of-type,h3+.hb-row,.hb-sub+.hb-row{border-top:0}.hb-row small{color:#66758a}
 .hb-nm{width:120px;flex:none}.hb-why{flex:1;color:#66758a;font-size:13px;min-width:160px}
 .hb-chips{display:flex;flex-wrap:wrap;gap:6px;padding:2px 0 4px}.hb-chip{height:28px;padding:0 10px;border-radius:999px;background:#eaf0fa;font-size:13px;display:inline-flex;align-items:center}
 .hb-trow{display:flex;align-items:center;gap:10px}.hb-trow>span{flex:1;min-width:0}.hb-trow .hb-btn{flex:none}
 .hb-chipb{border:0;color:#2f5f9b;font:inherit;font-size:13px;font-weight:600;cursor:pointer}.hb-chipb:hover{background:#d8e4f6;text-decoration:underline}
 .hb-btn{margin-left:auto;height:32px;padding:0 12px;border:1px solid #c9d6e8;border-radius:10px;background:#fff;color:#2f5f9b;font:inherit;font-size:13px;font-weight:600;white-space:nowrap;cursor:pointer}.hb-btn+.hb-btn{margin-left:0}.hb-pri{background:#2f5f9b;border-color:#2f5f9b;color:#fff}.hb-big{height:40px;padding:0 18px;margin-left:0}
 .hb-actions{margin-top:16px;display:flex;gap:8px;justify-content:flex-end}
 .hb-warn{border-color:#e9b7b2;background:#fff8f7}.hb-warn h3 svg{color:#a33b32}.hb-warn .hb-n{background:#fde4e2;color:#a33b32}
 .hb-att{border-color:#c9d6e8;background:#f7f9fd}/* 14.96: höchstens 4 sichtbar, Rest scrollen */.hb-attl{overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.hb-attl.hb-cut{mask-image:linear-gradient(#000 calc(100% - 18px),transparent);-webkit-mask-image:linear-gradient(#000 calc(100% - 18px),transparent)}.hb-more{margin-top:4px;font-size:12.5px}
 .hb-sig{border-color:#efcf9c;background:#fffaf0}.hb-sig h3 svg{color:#9a6212}.hb-sig .hb-n{background:#fff1d6;color:#8a5a00}.hb-sig.hb-sig-ok{border-color:#bfe0c8;background:#f3fbf5}.hb-sig.hb-sig-ok h3 svg{color:#2e7d4f}.hb-sig.hb-sig-ok .hb-n{background:#dff3e6;color:#1f6b3f}
 .hb-g{min-width:44px;height:26px;padding:0 8px;border-radius:8px;display:inline-grid;place-items:center;font-weight:700;font-size:13px;color:#172617}
 .hb-g3{background:#fff36b}.hb-g4{background:#f6d36b}.hb-g5{background:#e6877d}.hb-g45{background-image:repeating-linear-gradient(135deg,#f6d36b 0 7px,#e6877d 7px 14px)}
 .hb-tr{font-size:13px;color:#66758a;font-weight:600}.hb-tr.dn{color:#a33b32}.hb-tr.am{color:#9a6212}
 .hb-han{flex-wrap:wrap}.hb-hat{order:3;flex-basis:100%;display:flex;align-items:center;gap:8px;margin:2px 0 4px;padding:6px 10px;border:1px solid #d5deea;border-radius:10px;background:#f6f8fc;font:inherit;font-size:14px;color:#24364f;text-align:left;cursor:pointer;min-height:0;height:auto}.hb-hat span{flex:1}.hb-hat svg{width:16px;height:16px;flex:none;color:#2f5f9b}.hb-hat:hover{border-color:#a8bdd8}.hb-hatw{order:3;flex-basis:100%}.hb-hat.hb-hat0{display:inline-flex;margin:2px 0 4px;border-style:dashed;background:#fff;color:#2f5f9b;font-weight:600;font-size:13px;padding:4px 10px}.hb-hati{order:3;flex-basis:100%;width:100%;box-sizing:border-box;margin:2px 0 4px;padding:7px 10px;border:1.5px solid #2f5f9b;border-radius:10px;font:inherit;font-size:14px}.hb-han .hb-chips{order:4;flex-basis:100%}.hb-hn{margin-left:auto;font-size:12.5px;font-weight:600;color:#66758a}.hb-hc{display:inline-flex;align-items:center;gap:6px;cursor:pointer}.hb-hc input{position:absolute;opacity:0;pointer-events:none}.hb-hc i{width:16px;height:16px;border-radius:50%;border:1.5px solid #a9bcd6;background:#fff;flex:none;box-sizing:border-box;display:grid;place-items:center}.hb-hc.ok{background:#e5f5ea!important;color:#1f6b3f!important}.hb-hc.ok i{background:#1f8a4c;border-color:#1f8a4c}.hb-hc.ok i::after{content:'';width:7px;height:4px;border:2px solid #fff;border-top:0;border-right:0;transform:translateY(-1px) rotate(-45deg)}.hb-chk{cursor:pointer}.hb-chk input{width:22px;height:22px;margin:0;accent-color:#2f5f9b}.hb-nm2{flex:1}.hb-chk.ok{color:#8a97aa}.hb-chk.ok .hb-nm2{text-decoration:line-through}.hb-chk.ok .hb-g{opacity:.5}
 .hb-r{display:block}.hb-r i{font-style:normal;font-weight:700}
 .hb-ok{color:#1f7a45;font-size:13px;padding:4px 0}.hb-foot{margin-top:6px;font-size:12.5px}
 .hb-ldf{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;margin-top:14px}.hb-ldf label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:#66758a}.hb-ldf input:not([type=checkbox]),.hb-ldf textarea{font:inherit;font-size:14px;color:#243247;border:1px solid #d6dde8;border-radius:10px;padding:8px 10px}.hb-ldf .hb-wide2{grid-column:1/-1}.hb-ldf .hb-cb{flex-direction:row;align-items:center;gap:8px;color:#243247}dialog.hb-ld{width:min(680px,calc(100vw - 24px))}
 @media (max-width:600px){.hb-ldf{grid-template-columns:1fr}dialog.hb-dialog{width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;border-radius:0;margin:0}.hb-form{padding:18px 14px}.hb-grid{grid-template-columns:1fr}.hb-x{top:12px;right:12px}.hb-h1{font-size:21px}.hb-btn{margin-left:0}.hb-why{flex-basis:100%}}
 html.classroom-privacy dialog.hb-dialog .hb-nm,html.classroom-privacy dialog.hb-dialog .hb-chip,html.classroom-privacy dialog.hb-dialog .hb-nm2{color:transparent;text-shadow:0 0 7px rgba(36,51,71,.75)}`;
 document.head.append(st);
})();
/* 14.99: iPad – passt die Kopfleiste nicht, wird der Dreifachschalter (15.14: danach auch die Knöpfe rechts) (Sitzplan · Unterricht · Noten) nur so weit schmaler wie nötig */
(()=>{const T=document.querySelector('.module-tabs'),H=document.querySelector('.app-header');if(!T||!H)return;let busy=false;
 const btns=()=>[...T.querySelectorAll(':scope>button')].filter(b=>b.offsetParent!==null);
 const set=px=>{for(const b of btns()){if(px==null){b.style.removeProperty('padding-left');b.style.removeProperty('padding-right')}else{b.style.setProperty('padding-left',px+'px','important');b.style.setProperty('padding-right',px+'px','important')}}};
 /* 15.14: Überstand inkl. rechtem Innenabstand (scrollWidth zählt ihn nicht immer mit) */let withBrand=true;const ov=()=>{const r=H.getBoundingClientRect(),pr=parseFloat(getComputedStyle(H).paddingRight)||0;let m=0;for(const b of H.querySelectorAll('button'))if(b.offsetParent!==null)m=Math.max(m,b.getBoundingClientRect().right);const br=H.querySelector('.brand'),bo=withBrand&&br&&br.offsetParent!==null&&br.scrollWidth-br.clientWidth>4?br.scrollWidth-br.clientWidth:0/* 15.14: auch der abgeschnittene Titel (Duo quer) zählt */;return Math.max(H.scrollWidth-H.clientWidth,Math.ceil(m-(r.right-pr)))+bo};const HS=document.head.appendChild(document.createElement('style'));const side=()=>[...H.querySelectorAll('button')].filter(b=>!T.contains(b)&&!b.closest('.brand,.brand-mark')&&!b.matches('.brand-mark')&&b.offsetParent!==null);
 const fit=()=>{withBrand=true;fit0();if(busy)return;const br=H.querySelector('.brand');if(br&&br.scrollWidth-br.clientWidth>4){/* Titel passt auch so nicht – dann nur gegen das Überlaufen anpassen */withBrand=false;fit0()}};
 const fit0=()=>{if(busy)return;busy=true;try{set(null);HS.textContent='';for(const b of side()){delete b.dataset.hf;for(const k of ['padding-left','padding-right'])b.style.removeProperty(k)}const B=btns();if(!B.length)return;let over=ov();if(over<=0)return;const p0=parseFloat(getComputedStyle(B[0]).paddingLeft)||22;let p=p0;while(over>0&&p>8){p=Math.max(8,p-1);set(p);over=ov()}
  /* 15.14: reicht das nicht (z. B. iPhone Duo hochkant), werden auch die Knöpfe rechts nur so weit schmaler wie nötig – Symbol bleibt gleich groß */
  if(over>0){const R=side().map(b=>({b,w:b.getBoundingClientRect().width,pl:parseFloat(getComputedStyle(b).paddingLeft)||0,txt:b.getBoundingClientRect().width>54/* Text wie „Backup“: Innenabstand kleiner; Symbole und „?“: alle gleich breit, Breite kleiner */}));let T=Math.round(Math.max(...R.filter(r=>!r.txt).map(r=>r.w),30)),k=0;
   while(over>0&&T>30){T--;k++;for(const r of R){if(r.txt){const q=Math.max(4,r.pl-k);r.b.style.setProperty('padding-left',q+'px','important');r.b.style.setProperty('padding-right',q+'px','important')}else if(r.w>T)r.b.dataset.hf='1'}HS.textContent='html body .app-header button[data-hf]:not(#_):not(#__){width:'+T+'px!important;min-width:'+T+'px!important;padding-left:0!important;padding-right:0!important}';over=ov()}}}finally{busy=false}};
 let t=0;const later=()=>{clearTimeout(t);t=setTimeout(fit,60)};addEventListener('resize',later);new ResizeObserver(later).observe(H);const G=document.querySelector('.classroom-global-actions');if(G)new MutationObserver(later).observe(G,{childList:true,subtree:false});setTimeout(fit,300);setTimeout(fit,2500)})();
;

/* ==== heute-scroll.js ==== */
/* 1.645: „Heute“ – Kästen mit begrenzter Höhe und eigenem Scrollbereich (Hinweis „… nach unten scrollen“), ⤢ hebt die Begrenzung auf.
   Hausaufgaben: neueste Kontrolle offen, ältere zugeklappt (Kopfzeile antippen zum Aufklappen). Ändert nichts an den Daten. */
(()=>{
 const openKeys=new Set(),bigCards=new Set();
 const keyOf=card=>(card.querySelector(':scope > h3')?.textContent||'').replace(/\d+/g,'').trim();
 function fix(d){
  for(const card of d.querySelectorAll('.hb-card')){if(card.classList.contains('hb-att')||card.classList.contains('hb-kasoon'))continue;const h3=card.querySelector(':scope > h3');if(!h3)continue;
   /* Hausaufgaben: ältere Kontrollen zuklappen */
   if(/Hausaufgaben/.test(h3.textContent)){const rows=[...card.querySelectorAll('.hb-han')];rows.forEach((r,i)=>{const k=(r.querySelector('small')?.textContent||'')+i;if(!r.dataset.hz){r.dataset.hz='1';r.dataset.k=k;const sm=r.querySelector('small');if(sm){sm.classList.add('hb-hzh');sm.insertAdjacentHTML('afterbegin','<span class="hb-chev">▾</span>');sm.onclick=e=>{e.stopPropagation();const isC=r.classList.toggle('hb-cz');if(isC)openKeys.delete(r.dataset.k);else openKeys.add(r.dataset.k);sm.querySelector('.hb-chev').textContent=isC?'▸':'▾';measure(card)}}}
     const closed=i>0&&!openKeys.has(r.dataset.k)&&r.querySelector('.hb-chips');if(r.dataset.init!=='1'){r.dataset.init='1';r.classList.toggle('hb-cz',!!closed);const c=r.querySelector('.hb-chev');if(c)c.textContent=closed?'▸':'▾'}})}
   /* Scrollbereich */
   let sc=card.querySelector(':scope > .hb-sc');if(!sc){sc=document.createElement('div');sc.className='hb-sc';const kids=[...card.childNodes].filter(n=>n!==h3&&!(n.classList&&n.classList.contains('hb-more2')));if(!kids.length)continue;for(const n of kids)sc.append(n);h3.after(sc);sc.addEventListener('scroll',()=>hint(card),{passive:true});
    const t=document.createElement('button');t.type='button';t.className='hb-big';t.title='Ganz aufklappen';t.setAttribute('aria-label','Ganz aufklappen');t.textContent='⤢';t.onclick=e=>{e.stopPropagation();const k=keyOf(card);if(bigCards.has(k))bigCards.delete(k);else bigCards.add(k);measure(card)};h3.append(t)}
   measure(card)}}
 function measure(card){const k=keyOf(card),sc=card.querySelector(':scope > .hb-sc');if(!sc)return;card.classList.toggle('hb-isbig',bigCards.has(k));const t=card.querySelector('.hb-big');const over=sc.scrollHeight>sc.clientHeight+4||bigCards.has(k);if(t){t.hidden=!over;t.textContent=bigCards.has(k)?'⤡':'⤢';t.title=bigCards.has(k)?'Wieder verkleinern':'Ganz aufklappen'}hint(card)}
 function hint(card){const sc=card.querySelector(':scope > .hb-sc');if(!sc)return;let m=card.querySelector(':scope > .hb-more2');const rest=sc.scrollHeight-sc.clientHeight-sc.scrollTop;if(rest<=6||card.classList.contains('hb-isbig')){m?.remove();sc.classList.remove('hb-fade');return}
  const han=sc.querySelectorAll('.hb-han'),R=han.length?[...han]:[...sc.querySelectorAll('.hb-row')].filter(r=>!r.parentElement.closest('.hb-row')),bot=sc.getBoundingClientRect().bottom,below=R.filter(r=>r.getBoundingClientRect().top>=bot-8).length,word=han.length?(below===1?' weitere Kontrolle':' weitere Kontrollen'):' weitere';if(!m){m=document.createElement('div');m.className='hb-sub hb-more2';card.append(m)}const tx=(below?below+word+' – ':'')+'nach unten scrollen';if(m.textContent!==tx)m.textContent=tx;sc.classList.add('hb-fade')}
 /* Beobachter: während eigener Änderungen abgeschaltet, gebündelt je Bild – sonst würde er sich selbst auslösen */
 let pend=false;const OPT={subtree:true,childList:true,attributes:true,attributeFilter:['open']};
 const obs=new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;const d=document.querySelector('dialog.hb-dialog[open]');if(!d)return;obs.disconnect();try{fix(d)}finally{obs.observe(document.body,OPT)}})});obs.observe(document.body,OPT);
 const st=document.createElement('style');st.textContent='.hb-dialog .hb-card>h3{position:relative}.hb-dialog .hb-sc{max-height:360px;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;margin-right:-6px;padding-right:6px}.hb-dialog .hb-card.hb-isbig>.hb-sc{max-height:none;overflow:visible}.hb-dialog .hb-sc.hb-fade{-webkit-mask-image:linear-gradient(#000 calc(100% - 36px),transparent);mask-image:linear-gradient(#000 calc(100% - 36px),transparent)}'
  +'.hb-big{margin-left:8px;width:26px;height:26px;border:1px solid #dce3ef;border-radius:8px;background:#fff;color:#46566c;font-size:14px;line-height:1;cursor:pointer;display:inline-grid;place-items:center;flex:none}.hb-big[hidden]{display:none}.hb-more2{margin-top:6px;font-size:13px;color:#66758a}'
  +'.hb-hzh{cursor:pointer;user-select:none}.hb-chev{display:inline-block;width:14px;color:#2f5f9b}.hb-han.hb-cz>*:not(small):not(.hb-hn){display:none!important}.hb-han.hb-cz{padding-bottom:4px}';
 document.head.append(st);
})();
;

/* ==== test-alert.js ==== */
/* 15.61: Erinnerung zu Stundenbeginn – steht für diese Stunde ein iPad-Test an (Schreibdatum heute, noch keine Abgaben),
   erscheint ab 10 Minuten vor Beginn bis Stundenende ein Hinweis in der App: „Test öffnen“, „Später“ (10 Min.) oder ✕.
   Nur solange die App offen ist – keine System-Mitteilung. */
(()=>{
 const VT='classroom-vocab-tests-v1',PLD='classroom-vt-plan-done-v1',SEEN='classroom-vt-alert-v1';
 const J=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const mins=s=>{const m=/^(\d{1,2}):(\d{2})$/.exec(s||'');return m?+m[1]*60+ +m[2]:null};
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function lessons(d){const w=d.getDay();if(w<1||w>5)return [];let t=null;try{t=window.classroomTimetableFor?.(d)}catch{}if(!t)return [];const row=t.days?.[String(w)]||{},out=[];
  (t.slots||[]).forEach((s,i)=>{const c=row[i];if(!c?.ref)return;const l=out.at(-1);if(l&&l.ref===c.ref&&l.to===i-1){l.to=i;l.end=s.end}else out.push({ref:c.ref,room:c.room||'',from:i,to:i,start:s.start,end:s.end})});return out}
 let box=null;
 function close(){box?.remove();box=null}
 function due(){const now=new Date(),td=iso(now),m=now.getHours()*60+now.getMinutes(),S=J(VT),done=J(PLD),seen=J(SEEN),out=[];
  for(const l of lessons(now)){const a=mins(l.start),e=mins(l.end);if(a==null||e==null||m<a-10||m>e)continue;const [subject,classId]=l.ref.split('::');
   for(const t of Object.values(S)){if(t?.subject!==subject||t.classId!==classId||t.date!==td||Object.keys(t.subs||{}).length||done[t.id])continue;const s=seen[t.id];if(s&&(s.d===td&&(s.off||Date.now()<s.until)))continue;out.push({t,l})}}
  return out}
 function show(){if(box&&document.body.contains(box))return;const list=due();if(!list.length)return;const {t,l}=list[0];
  let cls='';try{const m=window.classroomModel||(typeof classroomModel!=='undefined'?classroomModel:null);cls=t.className||m?.sourceClasses?.[l.ref]?.label||''}catch{cls=t.className||''}
  box=document.createElement('div');box.className='cm-talert';box.setAttribute('role','alertdialog');box.setAttribute('aria-label','Test in dieser Stunde');
  box.innerHTML='<div class="cm-ta-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg></div><div class="cm-ta-t"><small>'+esc(l.start)+'–'+esc(l.end)+' Uhr'+(cls?' · '+esc(cls.replace(/^Klasse\s+/,'')):'')+(l.room?' · Raum '+esc(l.room):'')+'</small><b>Jetzt Test: '+esc(t.name||t.title||'Test')+'</b><span>'+esc(t.title||'')+'</span></div>'
   +'<div class="cm-ta-a"><button type="button" class="cm-ta-pri" data-ta="open">Test öffnen</button><button type="button" data-ta="later">Später</button></div><button type="button" class="cm-ta-x" data-ta="x" aria-label="Schließen" title="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
  document.body.append(box);
  box.addEventListener('click',e=>{const b=e.target.closest('[data-ta]');if(!b)return;const seen=J(SEEN),td=iso(new Date());
   if(b.dataset.ta==='later'){seen[t.id]={d:td,until:Date.now()+10*60e3};put(SEEN,seen);close();return}
   seen[t.id]={d:td,off:1};put(SEEN,seen);close();
   if(b.dataset.ta==='open'){try{document.getElementById('view-noten').contentWindow.classroomVtNewsOpen?.(t.id,{tab:'aus'})}catch(err){console.warn(err)}try{window.selectView?.('noten')}catch{}}})}
 const st=document.createElement('style');st.textContent=
  '.cm-talert{position:fixed;right:18px;top:92px;z-index:2147483000;display:grid;grid-template-columns:auto 1fr;gap:6px 12px;width:min(380px,calc(100vw - 24px));box-sizing:border-box;padding:14px 46px 14px 14px;background:#fff;border:1px solid #cfdbec;border-left:5px solid #2f5f9b;border-radius:14px;box-shadow:0 14px 34px #1d2b4033;color:#243247;font:15px/1.35 system-ui,-apple-system,sans-serif;animation:cmTa .25s ease-out}'
  +'@keyframes cmTa{from{transform:translateY(-8px);opacity:0}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.cm-talert{animation:none}}'
  +'.cm-ta-ic{grid-row:span 2;width:38px;height:38px;border-radius:10px;background:#eaf1fb;color:#2f5f9b;display:grid;place-items:center}.cm-ta-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
  +'.cm-ta-t{display:flex;flex-direction:column;gap:1px;min-width:0}.cm-ta-t small{color:#66758a;font-size:12.5px}.cm-ta-t b{font-size:16px}.cm-ta-t span{color:#46566c;font-size:13.5px}'
  +'.cm-ta-a{display:flex;gap:8px}.cm-ta-a button{height:36px;padding:0 14px;border:1px solid #cbd6e5;border-radius:10px;background:#fff;color:#2f5f9b;font:inherit;font-size:14px;cursor:pointer}.cm-ta-a .cm-ta-pri{background:#2f5f9b;border-color:#2f5f9b;color:#fff;font-weight:600}'
  +'.cm-ta-x{position:absolute;top:10px;right:10px;width:30px;height:30px;padding:0;border:1px solid #dce3ef;border-radius:999px;background:#fff;color:#243247;display:grid;place-items:center;cursor:pointer}.cm-ta-x svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}'
  +'html.classroom-beamer .cm-talert{display:none!important}';
 document.head.append(st);
 const tick=()=>{if(!document.hidden)try{show()}catch(e){console.warn('Test-Erinnerung',e)}};
 setTimeout(tick,4000);setInterval(tick,60e3);document.addEventListener('visibilitychange',tick);
 window.classroomTestAlertCheck=tick;
})();
;

/* ==== mein-stand.js ==== */
/* 14.94: „Mein Stand“ – ein Blatt je Schüler (PDF über den Druckdialog), nur mit den eigenen Daten:
   Gesamtstand mit Tendenz, Klassenarbeiten, Tests, mündliche Mitarbeit je Monat mit Tendenz, Hausaufgaben, Fehltage,
   dazu zwei eigene Sätze („Das läuft gut“ / „Daran kannst du arbeiten“, leer = weggelassen).
   In der Schülerübersicht: „Mein Stand (PDF)“ neben „Notenbesprechung“ und „‚Mein Stand‘ für alle“ oben. */
(()=>{
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const norm=v=>String(v||'').trim().toLowerCase().replace(/\s+/g,' ');
 const de=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')?s.slice(8,10)+'.'+s.slice(5,7)+'.':'';
 const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],MS=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
 const SYM=['','++','+','o','−','−−','−−−'],sym=v=>SYM[Math.max(1,Math.min(6,Math.round(Number(v))))]||String(v);
 const rnd=v=>Math.max(1,Math.min(6,Math.ceil(Number(v)-0.5-1e-10)));
 const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
 const TK='classroom-meinstand-texte-v1',getT=()=>{try{return JSON.parse(localStorage.getItem(TK)||'{}')||{}}catch{return {}}},putT=v=>{try{localStorage.setItem(TK,JSON.stringify(v))}catch{}};
 const fullName=n=>String(n).split(',').map(x=>x.trim()).reverse().join(' ');
 /* Notenstufe mit Zwischenstufe: 2,3 → „2“, 2,5 → „2–3“ (Oberstufe: Punkte) */
 const stand=(v,pts)=>{if(pts)return {t:String(Math.round(v)).padStart(2,'0')+' P.',c:Math.round(v)<5?'g5':Math.round(v)<=6?'g4':Math.round(v)<=9?'g3':Math.round(v)<=12?'g2':'g1'};const lo=Math.floor(v),f=v-lo;if(f<0.25||f>0.75){const r=rnd(v);return {t:String(r),c:'g'+r}}return {t:lo+'–'+(lo+1),c:'g'+lo+(lo+1)}};
 const symc=v=>{const r=Math.max(1,Math.min(6,Math.round(Number(v))));return 'g'+r};
 async function dataFor(gid){const m=(typeof classroomModel!=='undefined'?classroomModel:window.classroomModel)||{},keys=Object.keys(m.sourceClasses||{}).filter(k=>m.sourceClasses[k]===gid),out=[];
  for(const key of keys){try{const D=await classroomCall(classroomNotes,'classroom:heute-data',{key});if(D?.found)out.push(D)}catch{}}return out}
 function sheet(g,st,Ds,texts){const T=new Date(),t0=iso(T),wanted=norm(st.name),abs=Object.keys(g.attendance||{}).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&g.attendance[d]?.[st.id]===true).sort();
  const parts=[];let head=null,first=null;
  for(const D of Ds){const name=D.names.find(n=>norm(n)===wanted);if(!name)continue;const pts=D.points;first=first||D;
   const halfAbs=abs.filter(d=>d>=(D.halfStart||'0000')&&d<=t0);
   const ka=D.ka.filter(k=>Number.isFinite(k.grades[name])).map(k=>({label:k.label,date:k.date,v:k.grades[name]}));
   const tests=D.tests.filter(t=>t.date<=t0&&t.grades[name]!==undefined&&Number.isFinite(Number(t.grades[name]))).sort((a,b)=>a.date<b.date?-1:1).map(t=>({name:t.name,date:t.date,v:Number(t.grades[name])}));
   const mmAll=D.mm.filter(t=>t.date<=t0&&t.grades[name]!==undefined&&Number.isFinite(Number(t.grades[name]))).sort((a,b)=>a.date<b.date?-1:1);
   const months=[];for(const t of mmAll){const k=t.date.slice(0,7);let m=months.find(x=>x.k===k);if(!m){m={k,v:[]};months.push(m)}m.v.push(Number(t.grades[name]))}
   const mtr=months.length>=2?mean(months.at(-1).v)-mean(months[0].v):0;
   const hw=D.hw.filter(a=>a.date&&a.date<=t0),miss=hw.filter(a=>a.missing.includes(name));
   const missedTests=D.tests.filter(t=>halfAbs.includes(t.date)).map(t=>({name:t.name,done:t.grades[name]!==undefined}));
   const v=D.half[name];const tr=(()=>{const s=[...tests.map(x=>({d:x.date,v:x.v})),...mmAll.map(t=>({d:t.date,v:Number(t.grades[name])}))].sort((a,b)=>a.d<b.d?-1:1).slice(-4).map(x=>x.v);if(s.length<3)return 0;const d=s.at(-1)-mean(s.slice(0,-1));return d>0.4?-1:d<-0.4?1:0})();
   const key=g.id+'|'+st.id+'|'+D.subject,tx=texts?.[key]||{};
   const cg=x=>pts?stand(x,1).c:'g'+rnd(x),cv=x=>pts?String(Math.round(x)).padStart(2,'0'):String(rnd(x));
   const multi=Ds.filter(X=>X.names.some(n=>norm(n)===wanted)).length>1,sv=v!==undefined?stand(v,pts):null;let h='<section class="fach">'+(multi?'<h2 class="fh"><span>'+esc(D.subjectLabel)+'</span>'+(sv?'<span class="fs"><small>Stand'+(tr?' '+(tr>0?'↑':'↓'):'')+'</small><b class="g '+sv.c+'">'+sv.t+'</b></span>':'')+'</h2>':'');
   if(ka.length)h+='<h3>'+(pts?'Klausuren':'Klassenarbeiten')+'</h3><div class="row">'+ka.map((k,i)=>'<span class="c"><span class="g '+cg(k.v)+'">'+cv(k.v)+'</span><small>'+(ka.length>1?'Nr. '+(i+1)+' · ':'')+de(k.date)+'</small></span>').join('')+(ka.length>1?'<span class="sum">Ø <span class="g '+(pts?stand(mean(ka.map(k=>k.v)),1).c:stand(mean(ka.map(k=>k.v))).c)+'">'+(pts?stand(mean(ka.map(k=>k.v)),1).t:String(Math.round(mean(ka.map(k=>k.v))*10)/10).replace('.',','))+'</span></span>':'')+'</div>';
   if(tests.length)h+='<h3>Tests</h3><div class="row">'+tests.map(t=>'<span class="c"><span class="g '+symc(t.v)+'">'+sym(t.v)+'</span><small>'+esc(t.name.length>12?t.name.slice(0,11)+'…':t.name)+'</small></span>').join('')+'<span class="sum">Testmittel <span class="g '+symc(mean(tests.map(t=>t.v)))+'">'+sym(mean(tests.map(t=>t.v)))+'</span></span></div>';
   /* 15.11: alle Einzelnoten der mündlichen Mitarbeit (wie in der Schülerübersicht), nicht mehr nur Monatsmittel */if(months.length)h+='<h3>Mündliche Mitarbeit</h3><div class="row">'+mmAll.map(t=>{const x=Number(t.grades[name]);return '<span class="c"><span class="g '+symc(x)+'">'+sym(x)+'</span><small>'+de(t.date)+'</small></span>'}).join('')+'<span class="sum">Tendenz <b class="'+(mtr<-0.3?'up':mtr>0.3?'dn':'')+'">'+(mtr<-0.3?'↑ steigend':mtr>0.3?'↓ fallend':'→ gleichbleibend')+'</b></span></div>';
   h+='<div class="two"><div class="box"><b>Hausaufgaben</b><br>'+(hw.length?(hw.length-miss.length)+' von '+hw.length+' vollständig'+(miss.length?'<br><small>gefehlt: '+miss.map(a=>de(a.date)).join(', ')+'</small>':''):'keine eingetragen')+'</div><div class="box"><b>Fehltage</b><br>'+halfAbs.length+' in diesem Halbjahr'+(missedTests.length?'<br><small>verpasst: '+missedTests.map(t=>esc(t.name)+(t.done?' – nachgeschrieben':' – noch offen')).join(', ')+'</small>':'')+'</div></div>';
   if(tx.good)h+='<h3>Das läuft gut</h3><p>'+esc(tx.good)+'</p>';if(tx.work)h+='<h3>Daran kannst du arbeiten</h3><p>'+esc(tx.work)+'</p>';
   parts.push(h+'</section>');
   if(v!==undefined)head=head||{v,pts,tr,subject:D.subjectLabel,n:0};if(head)head.n++}
  if(!first)return '';
  const top=head?stand(head.v,head.pts):null;
  return '<div class="pg"><div class="top"><div><div class="s">Leistungsstand · '+esc(Ds.filter(D=>D.names.some(n=>norm(n)===wanted)).map(D=>D.subjectLabel).join(', '))+' · '+esc(first.classLabel)+' · '+esc(first.halfLabel||'')+'</div><h1>'+esc(fullName(st.name))+'</h1><div class="s">Stand: '+T.getDate()+'. '+MON[T.getMonth()]+' '+T.getFullYear()+'</div></div>'
   +(top&&Ds.filter(X=>X.names.some(n=>norm(n)===wanted)).length===1?'<div class="big"><b class="g '+top.c+'">'+top.t+'</b><small>aktueller Gesamtstand'+(Ds.length>1?' '+esc(head.subject):'')+(head.tr?' · '+(head.tr>0?'↑':'↓'):'')+'</small></div>':'')+'</div>'+parts.join('')
   +'<div class="foot">Nur für '+esc(fullName(st.name))+' und die Eltern – ohne Angaben zu Mitschülerinnen und Mitschülern. Die Zeugnisnote entsteht nicht rein rechnerisch.</div></div>'}
 const CSS='@page{size:A4;margin:16mm 18mm}body{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1f2a3d;font-size:10.5pt;line-height:1.45;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}.pg{break-after:page}.pg:last-child{break-after:auto}.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #2f5f9b;padding-bottom:8px;margin-bottom:8px}.top h1{margin:0;font-size:17pt}.s{color:#66758a}.big{text-align:center}.big b{display:block;min-width:70px;padding:6px 10px;border-radius:10px;font-size:18pt}.big small{color:#66758a;font-size:8.5pt}h2.fh{display:flex;justify-content:space-between;align-items:center;font-size:12.5pt;margin:14px 0 2px;border-bottom:1px solid #dce3ef;padding-bottom:4px}.fs{display:flex;align-items:center;gap:8px}.fs small{font-size:8.5pt;color:#66758a;font-weight:400}.fs b{font-size:12pt;min-width:46px}h3{font-size:11pt;margin:12px 0 6px;color:#2f5f9b}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.c{display:inline-flex;flex-direction:column;align-items:center;gap:2px}.g{min-width:34px;text-align:center;border-radius:6px;padding:2px 7px;font-weight:700;font-size:10.5pt;display:inline-block}.g1{background:#5fcf91}.g2{background:#b9e08f}.g3{background:#fff36b}.g4{background:#f6d36b}.g5{background:#e6877d}.g6{background:#c8635e}.g12{background:repeating-linear-gradient(135deg,#5fcf91 0 6px,#b9e08f 6px 12px)}.g23{background:repeating-linear-gradient(135deg,#b9e08f 0 6px,#fff36b 6px 12px)}.g34{background:repeating-linear-gradient(135deg,#fff36b 0 6px,#f6d36b 6px 12px)}.g45{background:repeating-linear-gradient(135deg,#f6d36b 0 6px,#e6877d 6px 12px)}.g56{background:repeating-linear-gradient(135deg,#e6877d 0 6px,#c8635e 6px 12px)}.c small{font-size:7.5pt;color:#66758a}.sum{margin-left:auto;display:flex;align-items:center;gap:6px;color:#46566c}.up{color:#1f7a45}.dn{color:#a33b32}.two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.box{border:1px solid #dce3ef;border-radius:10px;padding:8px 12px;background:#f8fafd}.box small{color:#66758a}p{margin:0}.foot{margin-top:16px;font-size:8.5pt;color:#8a97aa;border-top:1px solid #e3e9f1;padding-top:6px}section.fach{break-inside:avoid}';
 async function print(g,students,ask){const Ds=await dataFor(g.id);if(!Ds.length){window.classroomAlert?.('Für diese Klasse gibt es keine Noten im Noten-Manager.');return}
  let texts=getT();
  if(ask&&students.length===1){const st=students[0],subs=Ds.filter(D=>D.names.some(n=>norm(n)===norm(st.name)));const ok=await textDialog(g,st,subs,texts);if(!ok)return;texts=getT()}
  const w=window.open('','_blank');if(!w){window.classroomAlert?.('Bitte Pop-ups für den Druck erlauben.');return}
  const html=students.map(st=>sheet(g,st,Ds,texts)).filter(Boolean).join('');
  w.document.write('<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Leistungsstand'+(students.length===1?' '+esc(fullName(students[0].name)):' · '+esc(g.name))+'</title><style>'+CSS+'</style></head><body>'+html+'</body></html>');w.document.close();setTimeout(()=>{try{w.focus();w.print()}catch{}},350)}
 function textDialog(g,st,subs,texts){return new Promise(res=>{const d=document.createElement('dialog');d.className='hb-dialog hb-ld';
  d.innerHTML='<form method="dialog" class="hb-form"><div class="hb-kick">Leistungsstand</div><h2 class="hb-h1">'+esc(fullName(st.name))+'</h2><div class="hb-meta">Zwei Sätze für das Blatt – leer lassen, dann fallen sie weg.</div><div class="hb-ldf">'
   +subs.map(D=>{const k=g.id+'|'+st.id+'|'+D.subject,t=texts[k]||{};return (subs.length>1?'<div class="hb-wide2" style="font-weight:700;color:#243247;margin-top:6px">'+esc(D.subjectLabel)+'</div>':'')+'<label class="hb-wide2">Das läuft gut<textarea rows="2" data-k="'+esc(k)+'" data-f="good">'+esc(t.good||'')+'</textarea></label><label class="hb-wide2">Daran kannst du arbeiten<textarea rows="2" data-k="'+esc(k)+'" data-f="work">'+esc(t.work||'')+'</textarea></label>'}).join('')
   +'</div><div class="hb-actions"><button type="button" class="hb-btn hb-pri hb-big" data-go>PDF erstellen</button></div></form>';
  document.body.append(d);let done=false;d.addEventListener('close',()=>{d.remove();if(!done)res(false)});
  d.querySelector('[data-go]').onclick=()=>{const T=getT();d.querySelectorAll('textarea').forEach(a=>{const o=T[a.dataset.k]||{};o[a.dataset.f]=a.value.trim();T[a.dataset.k]=o});putT(T);done=true;d.close();res(true)};d.showModal()})}
 /* Knöpfe in der Schülerübersicht */
 const FI='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/></svg>';
 /* 15.12: die Knöpfe sind ins Drucken-Menü der Schülerübersicht gewandert */
 window.classroomLeistungsstand=k=>{const s=window.classroomSoState?.();if(!s?.group)return;if(k==='one'){const st=s.group.students.find(x=>x.id===s.selected);if(st)print(s.group,[st],true)}else print(s.group,s.people(),false)};
 const st=document.createElement('style');st.textContent='.student-overview .ms-btn{margin-left:8px;white-space:nowrap}@media (max-width:600px){.student-overview [data-ms-one],.student-overview [data-ms-all]{display:none!important}}';document.head.append(st);
 window.classroomMeinStand={print};
})();
;

/* ==== help.js ==== */
/* Hilfe: „?“-Button oben rechts öffnet kurze Anleitungen in Kapiteln, mit Suche.
   Geöffnet wird das Kapitel des gerade aktiven Managers. Der Inhalt steht in window.classroomHelpContent
   (wird auch für die ausdruckbare Kurzanleitung verwendet). */
(()=>{
 const C=window.classroomHelpContent=[
  // „Neu“: die letzten 10 neuen Funktionen (neueste oben, [Titel, Text, Wo, Version]) – bei jeder Version pflegen.
  {id:'neu',title:'Neu',cards:true,news:true,items:[['„Alle Jahre“ im gleichen Aufbau','Im Konto sieht „Alle Jahre“ jetzt aus wie die anderen Reiter: zwei Karten gleicher Größe (Stand laut Schule, Stand vorläufig mit Soll-Einstellung), die Leiste bleibt an ihrer Stelle, darunter scrollt die Tabelle aller Halbjahre.','Stundenplan → Konto','1.667'],['Abrechnungen: „Alle Jahre“ und Details je Halbjahr','„Verlauf“ heißt jetzt „Abrechnungen“. Im Konto zeigt „Alle Jahre“ (rechts neben „2. Halbjahr“) die Gesamtübersicht aller Halbjahre direkt im Konto. In der Kurzinfo über der Konto-Liste öffnet „Details ›“ das jeweilige Halbjahr gleich aufgeklappt.','Stundenplan → Konto','1.666'],['Vorläufige Abrechnung und Untis-Rohdaten','Im Verlauf zeigen vorläufige Halbjahre jetzt alle Posten im Aufbau der Schulabrechnung; „Schuljahr … als Abrechnung drucken“ erzeugt daraus je Halbjahr ein Blatt. Untis-Listen und eigene Aufzeichnungen sind Zeile für Zeile als Rohdaten abrufbar und druckbar. Bereits importierte Listen einmal neu einlesen.','Stundenplan → Konto → Verlauf','1.665'],['Ferienwochen als Tage, Datumsfelder','Reine Ferienwochen zeigen im Stundenplan jetzt jeden Tag als eigene Spalte, wie einzelne Ferientage. Der Wochentitel zeigt beim Jahreswechsel beide Jahre. Im Eintragsfenster bleiben die Datumsfelder auf dem iPad in ihrer Spalte.','Stundenplan → Woche','1.664'],['Verlauf: Details und Drucken','Im Verlauf ein Halbjahr antippen: Es klappen alle Posten der Abrechnung auf (Sek I, Sek II, anteiliger Unterricht mit Beiblatt, Plus-/Minus-Stunden, Übertrag …), bei Listen Quelle und Zusatzinfos mit Sprung ins Konto. Neuer Druckknopf: Übersicht oder mit Details, im Hochformat. Bereits importierte Abrechnungen einmal neu einlesen, damit die Details erscheinen.','Stundenplan → Konto → Verlauf','1.663'],['Konto: alle Schuljahre mit Abrechnung','Die Schuljahresauswahl im Konto zeigt jetzt auch Jahre, für die nur Abrechnungen importiert sind. Über der Liste steht je Halbjahr die Kurzinfo der Abrechnung (erteilt, Differenz, Stand); bei älteren Jahren zeigen die Karten die Werte laut Abrechnung der Schule.','Stundenplan → Konto','1.662'],['Stundenplan kompakter, mehr im Backup','Woche, Konto und Einrichten sind gleich groß und niedriger; beim Einrichten passen alle Stunden ohne Scrollen, im Konto scrollt nur die Liste. Im Backup stecken jetzt auch die gemerkte Wahl „ohne Minusstunde“ je Grund, die Ansicht „laut Plan / tatsächlich gehalten“ und das Druckformat der Woche.','Stundenplan','1.661'],['＋ in der Woche, SchiLf, gleiche Fenstergröße','In der Woche gibt es ein ＋ für Einträge und „Fahrt oder Termin …“ – neu mit SchiLf (ganztägig, ±0) und Fortbildung (±0). Woche, Konto und Einrichten haben dieselbe Fenstergröße, auch „Einrichten“ zeigt jetzt die Reiterleiste.','Stundenplan → Woche','1.660'],['Verlauf: Soll je Schuljahr','Im Konto unter „Verlauf ›“ lässt sich das Soll je Woche für jedes Schuljahr getrennt einstellen (Schuljahr wählen, Wert eintragen); die Tabelle zeigt es als eigene Spalte. Das Fenster ist breiter, die Stände tragen die Einheit Halbjahreswochenstunden.','Stundenplan → Konto → Verlauf','1.659'],['Stundenabrechnung einlesen, Verlauf, Fahrten','Im Konto unter ＋ → „Abrechnung einfügen …“ lassen sich Untis-Exporte, Halbjahresabrechnungen und eigene Aufzeichnungen (PDF) einlesen – mit Abgleich gegen deine Einträge. „Verlauf ›“ zeigt den Mehr-/Minderunterricht über alle Schuljahre, dazu das Soll je Woche. Neu unter ＋ → Eintrag: „Fahrt“ (+1 je Tag) und Tagesexkursion (±0).','Stundenplan → Konto','1.658'],['Schnellrunde: falsch zählt mit','In der Schnellrunde der Vokabel-Übungen (Lernordner) zählen falsche Antworten jetzt mit: Punkte = richtig − falsch, am Ende stehen richtig, falsch und die Trefferquote. Nach einem Fehler wird die richtige Bedeutung 1,5 Sekunden lang gezeigt, bevor es weitergeht. Blindes Tippen bringt damit keine Punkte mehr. Schüler schließen den Lernordner einmal und öffnen ihn neu.','Lernordner › Übungen','1.657'],['Sitzplan: „Platzieren“','Im Sitzplan heißt „Verteilen“ jetzt „Platzieren“, der Reiter „Platzierung“ und der Abschnitt „Sitzordnung“. „Verteilen“ bleibt im Unterrichts-Manager für Material an die Klasse.','Sitzplan','1.656'],['Hilfe erweitert: Stundenplan, Klassenarbeiten, Elternsprechtag','Die Hilfe hat neue Abschnitte „Stundenplan und Konto“ und „Klassenarbeiten planen“; im Noten-Manager sind Elternsprechtag, „Mein Stand“ und Organisation beschrieben, unter Tipps das Schließen von Menüs. Kurzanleitung, Bedienungsanleitung und Broschüre (mit neuem Titelblatt) sind auf dem neuesten Stand.','Hilfe (?)','1.655'],['Hochformat-Druck, laut Plan / tatsächlich gehalten, Enter speichert','Ausdrucke kommen grundsätzlich im Hochformat. Der Stundenplan druckt zwei Wochen übereinander je Seite; Querformat (eine Woche je Seite) ist im Druckmenü wählbar und wird gemerkt. Bei den Wochenstunden ersetzt die Umschaltung „laut Plan | tatsächlich gehalten“ den Haken „inkl. Vertretungen“. In den kleinen Fenstern des Stundenplans speichert Enter.','Stundenplan, Drucken','1.654'],['Raum bei Vertretung und Aufsicht','Beim Eintragen einer Vertretung, Klausuraufsicht oder eines Entfalls gibt es jetzt das Feld Raum. Er erscheint in der Woche (z. B. „Klausuraufsicht DE1e27 · R 202“) und im Konto.','Stundenplan','1.653'],['Vertretung in einer Stunde bearbeiten','Gestrichelte Einträge (Vertretung, Klausuraufsicht) innerhalb einer Stunde lassen sich jetzt direkt antippen und bearbeiten. Außerdem stehen sie im Menü der Stunde als „… bearbeiten“.','Stundenplan › Woche','1.652'],['Stunde gibt es erst ab …, Drucken mit Wochenwahl, Hochformat','In der Woche eine Stunde antippen › „Gibt es erst ab …“: Die Stunde wird in allen Wochen vor dem Datum entfernt – auch aus älteren Fassungen. Das Druckersymbol der Woche fragt jetzt, wie viele Wochen gedruckt werden. Wochenstunden-Details und Konto drucken im Hochformat; Abweichungen sind rot (−) und grün (+), gleiche Stundenzahlen nach Klasse sortiert.','Stundenplan','1.651'],['Entfall ohne Minusstunde, Punkte mit Nachkommastelle','Beim Eintragen eines Entfalls wählst du jetzt „zählt als Minusstunde“ oder „ohne Minusstunde“ (±0) – die App merkt sich die Wahl je Grund (z. B. Klassenfahrt). In der Woche steht dann „ohne Minus“, im Konto ±0. In der Oberstufe zeigen „Meine Klassenarbeiten“ und „Heute“ den Punkteschnitt mit einer Nachkommastelle, z. B. Ø 8,3 P.','Stundenplan, Klassenarbeiten','1.650'],['Kontextmenüs: Tipp daneben schließt nur','Ein Tipp neben ein offenes Menü schließt es jetzt nur – er öffnet kein anderes Menü und löst nichts anderes aus. Menüs, die unten aus dem Fenster ragen würden, öffnen sich nach oben. In den Wochenstunden-Details sitzt das Druckersymbol oben rechts. Die Bedienungsanleitung erklärt jetzt auch Gruppen bilden, Werkzeuge, Schülerübersicht, Unterrichts-Manager, iPhone sowie Schuljahr abschließen und Archiv.','überall','1.649'],['Konto kompakter, Details übersichtlicher','Der Reiter Konto ist schmaler, die Spalte Stand endet bündig am Rand. In den Wochenstunden-Details scrollt nur noch die Klassenliste – die Wochenkacheln bleiben sichtbar. Die Bedienungsanleitung hat jetzt ein Kapitel Stundenplan, eine Seite Meine Klassenarbeiten und ein Stichwortverzeichnis.','Stundenplan › Konto','1.648'],['Stundenplan aus WebUntis-PDF, Konto aufgeräumt','Stundenplan › Einrichten › Aus Datei übernehmen zeigt jetzt eine kurze Anleitung: in WebUntis „Mein Stundenplan“ über die Druckoption als PDF sichern (bei A/B-Wochen beide Wochen) und hier wählen. Doppelstunden, Räume und Stundenzeiten werden erkannt, Pausenaufsichten nicht übernommen. Im Konto heißt „+ Eintrag“ jetzt nur ＋, „Liste einfügen“ ist entfallen, die Halbjahressumme steht in der Spalte Stand. In den Wochenstunden-Details scrollt nur noch die Liste.','Stundenplan','1.647'],['Gehaltene Wochenstunden, Konto neu gestaltet','Im Stundenplan unter Konto zeigt der Haken „inkl. Vertretungen“ die tatsächlich gehaltenen Wochenstunden: Vertretungen, Aufsichten und Zusätzliches kommen dazu, Entfall und einzelne freie Tage zählen ab, verlegte Stunden zählen in der Woche, in die sie verlegt wurden. Die Details zeigen je Klasse die Abweichung vom Plan und je Woche z. B. „19 −1“. Konto und Wochenstunden stehen jetzt in zwei gleich großen Karten mit Halbjahres-Kacheln; die lange Liste scrollt in sich, die Kopfzeile bleibt stehen.','Stundenplan › Konto','1.646'],['Menüs schließen per Klick daneben, scrollbare Heute-Karten, Zeugnis-Check und Wochenrückblick umgezogen','Ein Klick irgendwo außerhalb schließt jetzt jedes geöffnete Menü. Lange Karten unter „Heute“ scrollen in sich (⤢ klappt sie ganz auf). Der Zeugnis-Check steht jetzt unter „Schuljahr …“ direkt unter „Klassenarbeiten …“ und zeigt alle Fächer mit Filter; die Zahl erscheint in den 3 Wochen vor Halbjahresende. Der Wochenrückblick liegt im Stundenplan unter „Woche“ (Knopf „Rückblick“) und gilt für die angezeigte Woche. Die beiden Knöpfe neben „Auffällig“ sind entfallen.','Menüs, Heute, Schuljahr, Stundenplan','1.645'],['Wochenstunden, mehr Platz beim Einrichten, Hinweis für neue Nutzer','Konto zeigt jetzt die Wochenstunden laut Plan: aktuell, vorher und Ø je Halbjahr (ohne Vertretungen, Ferienwochen zählen nicht) – antippen für die Aufschlüsselung je Klasse und Woche. Unter Einrichten sind Übernehmen, Fassungen, Wochenrhythmus und Ferien zu einer Knopfleiste zusammengeklappt. In der Woche blättern die Pfeiltasten ← →. Neue Nutzer ohne Stundenplan sehen einmal einen Hinweis. Behoben: Thema und Schnitt in „Meine Klassenarbeiten“, abgeschnittenes Auswahlfeld beim Planen.','Stundenplan, Klassenarbeiten','1.644'],['Drucken nur als Symbol','Alle Drucken-Knöpfe zeigen nur noch das Druckersymbol – im Stundenplan, im Noten-Manager, im Sitzplan und in den Fenstern. Beim Darüberfahren erscheint „Drucken“; ⌘/Strg+P funktioniert wie bisher.','Überall','1.643'],['Stundenplan übernehmen, Gilt ab, Vertretungen und Plus-/Minus-Konto','Stundenplan › Einrichten › Datei wählen: Stundenplan aus einer PDF (Druck aus WebUntis/Untis/IServ), einem WebUntis-Kalender (.ics) oder Untis GPU001.TXT übernehmen – mit Vorschau, A/B-Wochen, offline. Änderungen am Stundenplan gelten ab einem Stichtag (Frage nach dem Bearbeiten, Fassungen unter Einrichten). In der Woche: Stunde antippen für Entfall oder Verlegen (auch nur eine Stunde einer Doppelstunde), freies Feld für Vertretung/Aufsicht. Reiter Konto: Stand, Liste, Halbjahre, Liste einfügen, Drucken. Heute und die automatische Klassenwahl folgen Entfall und Verlegungen.','Stundenplan','1.642'],['Wochenansicht, Ferien Niedersachsen, Klassenarbeiten im Schuljahr-Menü','Schuljahr › Stundenplan … zeigt jetzt die Woche nach Kalenderwochen: mit Datum, Ferien und freien Tagen (grau) und deinen Klassenarbeiten (blau umrandet, antippen öffnet sie); blättern mit ‹ ›, Heute; Drucken für 1 bis 8 Wochen (je Woche eine A4-Seite quer). Bearbeiten unter Einrichten. Dort übernimmt „Ferien Niedersachsen übernehmen …“ die Ferien bis 2030 nach Vorschau – fest in der App, ohne Internet. Meine Klassenarbeiten öffnest du über Schuljahr › Klassenarbeiten …; ein Punkt am Schuljahr zeigt fehlende Arbeiten.','Schuljahr-Menü','1.641'],['Meine Klassenarbeiten','In der Klassenarbeiten-Übersicht öffnet „Meine Klassenarbeiten“ alle eigenen Arbeiten des Halbjahrs über alle Fächer und Klassen – mit Stand (geplant, korrigiert, zurückgegeben, Unterschriften). „＋ Klassenarbeit planen“ legt eine Arbeit nur mit Klasse, Datum und Thema an; den Rest trägst du später ein. „Aus IServ importieren“ liest den Klausurplan als CSV ein und zeigt vorher eine Vorschau. Je Klasse gibst du einmal an, wie viele Arbeiten im Halbjahr geschrieben werden – fehlt eine, warnt die App. Heute erinnert 7 Tage vorher an geplante Arbeiten.','Noten › Klassenarbeiten','1.640'],['Tastaturkürzel, Ferien, Zeugnis-Check','⌘/Strg+S sichert, ⌘/Strg+P druckt die aktuelle Seite. Im Kalender lassen sich Ferien und freie Tage eintragen. Neben Auffällig gibt es Zeugnis-Check, Termine (Warnung ab 3 Arbeiten pro Woche) und Woche (Rückblick, freitags als Hinweis). Die Backup-Erinnerung zählt die Änderungen seit dem letzten Backup. Ein Backup von einer neueren App-Version empfiehlt zuerst das Update; ein neueres Backup eines anderen Geräts im Sicherungsordner wird gemeldet. Der Lernordner meldet neue Versionen selbst.','Tastatur, Kalender, Noten, Backup, Lernordner','1.639'],['Sitzplan-Druck: Fehlende normal','Auf dem gedruckten Sitzplan erscheinen auch fehlende Schüler ganz normal – nicht durchgestrichen oder grau. Auf dem Bildschirm bleibt die Kennzeichnung.','Sitzplan','1.638'],['Sitzplan-Druck: Ecke unten links','Beim Drucken des Sitzplans wird der Tisch unten links nicht mehr an der Ecke abgeschnitten.','Sitzplan','1.637'],['Sitzplan-Druck ohne Anker und Brille','Beim Drucken des Sitzplans werden die Anker- und Brillen-Pillen ausgeblendet; auf dem Bildschirm bleiben sie sichtbar.','Sitzplan','1.636'],['Schulbuch Erdkunde 11: TERRA','Für Erdkunde 11 ist jetzt TERRA Erdkunde Einführungsphase (Klett, Niedersachsen ab 2018) mit vollständigem Inhaltsverzeichnis hinterlegt – statt Diercke Erdkunde 11.','Unterricht','1.635'],['Backup laden: Ersetzen oder Zusammenführen automatisch','Hast du auf diesem Gerät seit dem letzten Laden eines Backups nichts eingetragen, ersetzt die App ohne Nachfrage. Sonst zeigt sie, was hier neu ist, und empfiehlt Zusammenführen. Automatisch angelegte Tages-Sitzpläne zählen weniger als selbst gespeicherte.','Backup','1.634'],['Etiketten in der Hilfe erklärt','Die Hilfe erklärt jetzt die drei Etiketten: Pontes (direkt aus dem Buch), nach Pontes (Lernpakete nach den Buchaufgaben) und KI-generiert (frei erstellt) – gültig für alle Lektionen.','Hilfe','1.633'],['Etikett nach Pontes','Lerneinheiten, die auf den Buchübungen aus Pontes beruhen (Sachinfo, Übungen, Einrückmethode, Ponticulus), tragen jetzt das Etikett nach Pontes statt KI-generiert.','Unterricht','1.632'],['Elternbriefe im Schülerprofil','Verschickte Elternbriefe (in der Glocke mit Text kopieren) stehen jetzt im Schülerprofil mit Datum, Fach und Anlass – auch mehrere hintereinander.','Profil','1.631'],['Unterordner im Lernordner, Sätze ohne Prädikat','Im Lernordner kommen bei mehr als 5 Einträgen in einem Abschnitt gleiche Arten in aufklappbare Unterordner (z. B. Vokabeltests). Im Übersetzungs-Trainer entfallen bei Sätzen ohne Prädikat die Schritte Prädikat und Subjekt.','Lernordner','1.630'],['Ganze Lektion mit Lernpaketen','Ganze Lektion packt jetzt auch die Lernpakete (Sachinfo, Übungen, Ponticulus) samt Buchübungen in die Datei. Im Lernordner erscheinen sie im Ordner der Lektion. Bitte eine neue Lektionsdatei erstellen.','Unterricht','1.629'],['Lektionspaket: keine Doppelten, Sachinfo unter Latein','Beim erneuten Öffnen einer Lektionsdatei erkennt der Lernordner vorhandene Übungen sicher und entfernt doppelte Einträge (der mit Fortschritt bleibt). Sachinfo-Einheiten erscheinen jetzt unter Latein. Im Vokabelzettel zeigt die Liste nur, was du schon richtig ausgefüllt hast.','Lernordner','1.628'],['Ganze Lektion: alles im Lektionsordner','Beim Öffnen einer Lektionsdatei erkennt der Lernordner Vorhandenes jetzt am Inhalt statt am Titel. Schon geladene Übungen, die lose oder in einem anderen Lektionsordner liegen, kommen mit ihrem Fortschritt in den Ordner der Lektion. Einfach die Datei noch einmal öffnen.','Lernordner','1.627'],['Aufgabe zur Hausaufgaben-Kontrolle','In Heute steht unter jeder Hausaufgaben-Kontrolle die Aufgabenstellung. Fehlt sie, kannst du sie dort nachtragen – sie erscheint dann auch im Sitzplan unter Hausaufgaben. Zur heutigen Stunde zeigt nur noch, was in der Stunde direkt davor aufgegeben wurde.','Heute','1.626'],['Nachgereichte Hausaufgaben abhaken','In Heute kannst du bei Hausaufgaben-Kontrollen die Namen abhaken, die nachgereicht haben. Die Hausaufgabe zählt weiter als fehlend, in der Noten-Tabelle erscheint ein kleines grünes Häkchen am ✗.','Heute','1.625'],['Knopf Ganze Lektion','Der Knopf zum Verteilen der ganzen Lektion heißt jetzt kurz Ganze Lektion und sieht aus wie Lernkontrolle.','Unterricht','1.624'],['Ganze Lektion verteilen','Oben in einer Latein-Lektion verteilt Ganze Lektion verteilen alle Teile in einer Datei (AirDrop oder speichern). Abschnitte lassen sich abwählen. Im Lernordner landet alles im Ordner der Lektion; schon Vorhandenes bleibt mit Fortschritt unverändert, Neues ist markiert.','Unterricht, Lernordner','1.623'],['Verlagspillen in der Buchzeile','In der Schulbuchzeile steht jetzt der Verlag: Westermann (rot) in Erdkunde, Klett in Geschichte. Das Schließen-Kreuz in der Hilfe sitzt auf Höhe des Suchfelds.','Unterricht','1.622'],['Schulbuch-Zuordnung in Erdkunde und Geschichte','Unter dem Titel einer Einheit steht die passende Buchseite, zum Beispiel Diercke Praxis 9/10 · S. 140–141 oder Geschichte und Geschehen 3/4 · S. 92–93. Die App ordnet bei gleichem Titel automatisch zu; ein Tipp auf die Zeile öffnet die Auswahl mit Suche und Inhaltsverzeichnis.','Unterricht','1.621'],['Kleinere Symbol-Knöpfe im Unterricht','Im Unterricht stehen die Knöpfe Ansehen, Verteilen und Abgaben in allen Fächern rechtsbündig und so groß wie in den anderen Leisten.','Unterricht','1.620'],['Heute zeigt Unterschriften, aufgeräumte Klassenarbeiten-Übersicht','Heute zeigt den Stand der Unterschriften, sobald sie für eine Arbeit eingeschaltet sind. Der Knopf Zu dieser Stunde wechseln ist entfernt. In der Klassenarbeiten-Übersicht steht der Kopf wie bei den Tests: Datum und Thema je in einer Zeile, das Gewicht erst ab zwei Arbeiten, ＋ Klassenarbeit quadratisch.','Heute, Noten','1.619'],['Unterschriften je Klassenarbeit','Auf der Seite einer Klassenarbeit öffnet der Namenszug in der Ergebnis-Leiste (zwischen Notenspiegel und Drucken) ein Menü: ab welcher Note diese Arbeit unterschrieben werden muss, oder aus. Jede Arbeit hat ihre eigene Einstellung.','Noten','1.618'],['Unterschriften wahlweise, ab welcher Note','Unterschriften sind jetzt eine Option (Standard aus). Das Symbol mit dem Namenszug in der Klassenarbeiten-Übersicht öffnet ein Menü: ab 3−, 4+, 4, 4−, 5+ oder 5 (Oberstufe 06 bis 03 Punkte). Im Tabellenkopf stehen keine Unterschriften mehr; bisherige Häkchen wurden entfernt.','Noten','1.617'],['Symbol-Knöpfe, Drucken-Menü, Farben als Menü','Im Unterricht zeigen alle Zeilen nur noch Symbole (Text beim Darüberfahren). Drucken öffnet ein kleines Menü am Knopf: Drucken, Word, Excel, Druckvorlagen, farbig oder schwarz-weiß. Die Farbgestaltung öffnet sich als Menü unter dem App-Symbol. In den Organisationslisten öffnet langes Drücken ein kleines Fenster an der Zelle. Erledigt in der Glocke hakt keine Unterschriften mehr ab.','Unterricht, Noten','1.616'],['Kurzform 1.61 im Kopf','Im Kopf steht jetzt 1.61 statt 1.6. Nach einem Update ist kurz die volle Nummer zu sehen, dann blendet nur die letzte Ziffer aus.','Kopfzeile','1.615'],['Lerneinheiten: drei Symbol-Knöpfe','Bei allen Lerneinheiten stehen nur noch drei Knöpfe als Symbole: Auge (Ansehen), Teilen (Verteilen) und Balken (Abgaben). AirDrop steckt im Menü Verteilen.','Unterricht','1.614'],['Neue Versionsnummer 1.613','Die Versionsnummer heißt jetzt 1.613 statt 16.13 und zählt einfach weiter. Im Kopf steht kurz die volle Nummer, dann bleibt 1.6 stehen. Neue Broschüre: Die 30 wichtigsten Funktionen und 10 für das Fach.','Kopfzeile','1.613'],['Übersetzungs-Trainer verteilen, Unterschriften in der Arbeit','Der Übersetzungs-Trainer hat jetzt Verteilen (QR, Link, AirDrop, Datei). Unter jeder zurückgegebenen Klassenarbeit stehen die offenen Unterschriften. Unterschriften werden mitgesichert, das Gewicht im Spaltenkopf wird gerundet (66,67 %). Neue Kurzanleitung und Broschüre.','Unterricht, Noten','16.12'],['Vokabelzettel entfernen mit Text','Beim Vokabelzettel heißt der Löschknopf jetzt Entfernen und passt zu Ansehen und Verteilen. Die Alternative Lateinarbeit ist wieder als KI-generiert gekennzeichnet.','Unterricht','16.11'],['Alternative Lateinarbeit als Übungsklausur','Die Alternative Lateinarbeit hat jetzt Verteilen: Als Datei per AirDrop oder zum Speichern, ohne Erwartungshorizont. Die Schüler öffnen sie im Lernordner mit Datei öffnen und finden sie unter der Lektion.','Unterricht · Lernordner','16.10'],['Abgaben-Knopf überall gleich','Die Alternative Lateinarbeit hat jetzt den Knopf Abgaben: er übernimmt die Papierarbeit in die Noten. Bei schon durchgeführten Übungen öffnet Abgaben die Übersicht wieder ohne Fehlermeldung.','Unterricht','16.09'],['Pontes oder KI-generiert','Im Bereich Unterricht zeigt eine Plakette, woher ein Inhalt stammt: Pontes für Vokabular und Texte aus dem Buch, KI-generiert für Übungen und Lernpakete, die für die App erstellt wurden. Das Training hat jetzt auch Verteilen, Als Test bei Grammatik entfällt.','Unterricht','16.07'],['Weniger Knöpfe im Unterricht','Jede Übung hat jetzt drei Knöpfe: Ansehen, Verteilen und Abgaben. Abgaben scannen steckt im Knopf Abgaben. Für Kollegen findest du im Menü Verteilen unter An Kollegen weitergeben.','Unterricht','16.06'],['Verteilen-Menü am richtigen Platz','Das Menü Verteilen erscheint jetzt direkt am Knopf statt unten links.','Unterricht','16.05'],['Unterricht: lange Titel wieder lesbar','In der Liste links im Bereich Unterricht wachsen Einträge mit langen Titeln wieder mit und überlappen nicht mehr.','Unterricht','16.04'],['Unterschriften in der Notenliste abhaken','Nach der Rückgabe einer Klassenarbeit steht in der Notenliste neben jeder Note 4 bis 6 (Oberstufe 06 Punkte und weniger) ein Kreis zum Abhaken. Im Kopf steht Unterschriften x von y. Die Häkchen gelten auch in Heute und in der Glocke.','Noten · Klassenarbeiten','16.03'],['Tisch zuweisen: Namen eintippen','Im Fenster Tisch zuweisen markiert das Tippen der Anfangsbuchstaben (z. B. ma) sofort den passenden Namen. Die Eingabetaste weist ihn zu. Funktioniert mit Tastatur am Mac oder iPad.','Sitzplan · Tisch zuweisen','16.02'],['Verteilen statt Üben','Im Bereich Unterricht heißt der Knopf jetzt Verteilen. Er bietet QR-Code zeigen, Link kopieren, Link per AirDrop, Datei per AirDrop und Datei speichern. Die Übungs-Datei (.cmuebung) öffnen die Schüler im Lernordner mit Datei öffnen. Bei Lerneinheiten: Start-QR-Code, Datei per AirDrop und Datei speichern.','Unterricht · Lektion','16.01'],['Lernordner: mehr Übersicht','Jede Übung hat im Lernordner einen eigenen Eintrag, nichts wird mehr überschrieben. Der persönliche Trainer heißt Fehler-Trainer und liegt im Ordner der Lektion. Ordner heißen Lektion 16 und zeigen, wie viel erledigt ist. Oben steht Als Nächstes. Nur die aktuelle Lektion ist aufgeklappt. Eine Übung gilt als erledigt, sobald der Abschluss-Check fertig ist, auch ohne volle Punktzahl.','Lernordner (Schüler-iPads)','16.00'],['Heute: Knopf unten rechts','Im Fenster Heute steht der Knopf Zu dieser Stunde wechseln jetzt unten rechts.','Heute','15.99'],['Abgabe eines Schülers wieder ordentlich','Im Fenster mit der Abgabe eines Schülers steht das Schließen-Kreuz wieder oben rechts. Name und Knöpfe stehen wieder in einer Zeile statt schmal untereinander.','Vokabeltest · Abgaben','15.98'],['Zusätzlich sichern und Komplettsicherung','Im Backup-Menü heißt der Bereich Schulbuchmaterial jetzt Zusätzlich sichern. Dort zeigt Was ist wo gesichert, welche Daten im normalen Backup sind. Die Komplettsicherung speichert alles in einer Datei: Backup, Schulbuchmaterial und die Einstellungen dieses Geräts. Beim Laden fragt die App, ob die Geräte-Einstellungen übernommen werden sollen. Briefkopf, Frühwarnung, Zufallsgruppen, Texte für Mein Stand und der persönliche Trainer sind jetzt auch im normalen Backup.','Backup · Zusätzlich sichern','15.97'],['Namen bleiben an der Tippstelle','Beim Tipp auf eine Säule im Live-Notenspiegel erscheinen die Namen genau dort, wo du getippt hast, und springen nicht mehr weg.','Noten · Live-Notenspiegel','15.96'],['Antippen am iPad: Namen statt Fenster','Ein Tipp auf eine Säule im Live-Notenspiegel zeigt nur die Note und die Namen; ein zweiter Tipp blendet sie aus. Ein Tipp daneben öffnet weiter den Notenspiegel. Auch in der Fehleranalyse zeigt ein Tipp auf ein Fehlerwort sofort die Namen. Der Reiter heißt jetzt nur noch Vokabeln und Lösungen.','Noten · Live-Notenspiegel / Vokabeltest · Fehleranalyse','15.95'],['Neu in 15.94','Das ✕ oben rechts in Fenstern bleibt beim Scrollen fest stehen – kein Wippen mehr am iPad.','Noten › iPad-Tests','15.94'],['Neu in 15.93','Hausaufgaben: nächste Stunde nur im gewählten Fach. Blatt ‚Heute‘: Hausaufgabe aus dem Sitzplan, Tests und Nachschreiben neueste oben mit Datum vorn, Auffällig zeigt 3 Schüler.','Noten › iPad-Tests','15.93'],['Neu in 15.92','Blatt ‚Heute‘: Karte ‚Tests‘ listet alle iPad-Tests mit Datum; Namen unter ‚Nachschreiben‘ antippen öffnet den Nachschreibtest für alle, die ihn verpasst haben.','Noten › iPad-Tests','15.92'],['Neu in 15.91','Startbildschirm: in der Unterrichtszeit der Sitzplan der laufenden Klasse, beim ersten Mal je Stunde mit dem Blatt ‚Heute‘, sonst die zuletzt geöffnete Seite. IServ-Abgabe heißt jetzt ‚Abgabe Name – Test‘; hochgeladene Test-Dateien werden beim Einlesen gemeldet.','Noten › iPad-Tests','15.91'],['Neu in 15.90','Unterricht: auch dort sind alle Knöpfe am Mac 34 px hoch, Symbol-Knöpfe quadratisch.','Noten › iPad-Tests','15.90'],['Neu in 15.89','Nachhilfe-Paket: neuer Knopf ‚Ansehen‘ – Lektion wählen und den Übersetzungs-Trainer so ansehen, wie der Schüler ihn bekommt.','Noten › iPad-Tests','15.89'],['Neu in 15.88','Am Mac sind Knöpfe und Felder in Leisten und Seitenköpfen einheitlich 34 px hoch, Symbol-Knöpfe quadratisch – wie in der Kopfzeile.','Noten › iPad-Tests','15.88'],['Neu in 15.87','Persönlicher Vokabel-Trainer: mindestens 10 Wörter – zuerst die eigenen Fehlerwörter, dann die schwierigsten Wörter der Klasse.','Noten › iPad-Tests','15.87'],['Neu in 15.86','Vokabel-Trainer aus der Fehleranalyse ist jetzt persönlich: Jeder wählt seinen Namen und übt die eigenen falschen Wörter. Wer alles richtig hatte oder fehlte, übt die schwierigsten Wörter der Klasse.','Noten › iPad-Tests','15.86'],['Neu in 15.85','Lernvokabular: Haken ‚mit Übungsvokabeln‘ an der Kachel – dann sind die Übungsvokabeln beim Ansehen, Üben, Weitergeben und im gewerteten Abschluss-Check dabei.','Noten › iPad-Tests','15.85'],['Neu in 15.84','Die Knöpfe zum Laden und Scannen der Abgaben stehen ohne Symbol in einer Reihe.','Noten › iPad-Tests','15.84'],['Neu in 15.83','‚Ansehen‘ beim Lern- und Wiederholungsvokabular zeigt jetzt den Vokabel-Trainer in Stationen, mit dem Knopf ‚An die Klasse geben …‘ (Link, AirDrop, QR-Code am Smartboard).','Noten › iPad-Tests','15.83'],['Neu in 15.82','Menü ‚An die Klasse geben‘ schließt per zweitem Klick oder Klick daneben. Wiederholungs- und Lernvokabular üben jetzt als Trainer in Stationen mit Angaben-Detektiv; gewertet wird der Abschluss-Check.','Noten › iPad-Tests','15.82'],['Neu in 15.81','Vokabel-Trainer (früher Übungszettel): öffnet direkt die Vorschau mit allen Stationen, oben „An die Klasse geben …“ mit Link kopieren, AirDrop oder QR-Code am Smartboard. Alleinstehende ✕ sind überall rund.','Noten › iPad-Tests','15.81'],['Neu in 15.80','Übungszettel aus der Fehleranalyse jetzt in Stationen (frei wählbar): Lernen, Zuordnen, Grundform-Detektiv mit den echten Fehlern der Klasse, Schnellrunde und Abschluss-Check. Fehleranalyse: „4 von 13“ statt „4/13“, aufgeklappte Zeile bleibt markiert, kein Querscrollen. Notenspiegel bei Tests ohne Zwischenstufen.','Noten › iPad-Tests','15.80'],['Neu in 15.79','Fehleranalyse: nur Vornamen (bei gleichen Vornamen mit Anfangsbuchstabe des Nachnamens), Kachel-Text bleibt in der Kachel.','Noten › iPad-Tests','15.79'],['Neu in 15.78','iPad-Tests: Nachschreiber – im Reiter „Abgaben“ steht, wer noch fehlt. „Nachschreibtest erstellen …“ übernimmt alles vom Original-Test und lost neue Vokabeln derselben Lektion aus (ohne die schon abgefragten). Eine Person ohne Gruppen, ab zwei A/B fest zugeteilt; auf dem iPad stehen nur die Nachschreiber. Die Abgaben landen automatisch im Original-Test.','Noten › iPad-Tests','15.78'],['Neu in 15.77','Fehleranalyse: Mauszeiger auf eine falsche Antwort (am iPad antippen) zeigt die Vornamen der Schüler, die sie gegeben haben – nicht bei „Namen ausblenden“.','Noten › iPad-Tests','15.77'],['Neu in 15.76','Fehleranalyse: Bei der Grundform steht nur noch der falsche Teil mit der erwarteten Form, z. B. „posui statt pōnō“ oder „pōnō fehlt“.','Noten › iPad-Tests','15.76'],['Neu in 15.75','iPad-Tests: Eigener Reiter „Auswertung“ neben „Abgaben“ – oben Prüfen und Test anlegen (mit Hinweis auf fragliche Antworten), PDF-Export und Ergebnisse freigeben, darunter die Fehleranalyse. Der Reiter „Abgaben“ dient nur noch dem Einsammeln.','Noten › iPad-Tests','15.75'],['Neu in 15.74','iPad-Tests: Neue Fehleranalyse in der Auswertung – schwierigste Vokabeln zuerst, häufigste falsche Antworten, Fehlerarten, Gruppenvergleich, wer hatte was falsch (fürs Smartboard ausblendbar) und ein Übungszettel aus den schwierigsten Wörtern.','Noten › iPad-Tests','15.74'],['Neu in 15.73','iPad-Tests: Ein Knopf „IServ-Abgaben laden …“ statt zwei – am Mac mit kleinem Menü für ZIP/Abgabe-Dateien oder den entpackten Ordner, am iPad direkt die Dateiauswahl.','Noten › iPad-Tests','15.73'],['Neu in 15.72','iPad-Tests mit IServ-Abgabe: Für Schüler mit Upload-Problemen steht nach der Abgabe eingeklappt „Probleme beim Hochladen?“ – Abgabe per AirDrop oder QR-Code. Neu: Handy als Abgaben-Scanner (Abgaben › „Mit dem Handy scannen …“), der alle gescannten Abgaben als eine Datei per AirDrop an den Mac schickt.','Noten › iPad-Tests','15.72'],['Neu in 15.71','Interne Verbesserung: ungenutzte Funktionen und tote Verweise entfernt. Für dich ändert sich nichts Sichtbares.','Allgemein','15.71'],['Neu in 15.70','Interne Verbesserung: Die Bedeutungsprüfung für iPad-Tests, Vokabelzettel und Übersetzungs-Trainer liegt jetzt an einer gemeinsamen Stelle und wird bei jedem Update automatisch getestet. Die Bewertung bleibt unverändert.','Allgemein','15.70'],['Neu in 15.69','Übersetzungs-Trainer und Vokabelzettel-Abfrage: Bedeutungen ohne Komma werden erkannt (z. B. „Angst haben fürchten“), und „der, die, das“ zählt als eigene Bedeutung – Artikel fallen nur noch weg, wenn danach noch etwas übrig ist.','Übersetzungs-Trainer','15.69'],['Neu in 15.68','iPad-Tests und Vokabelzettel: Bedeutungen ohne Komma werden in bekannte Bedeutungen zerlegt – auch mehrteilige (z. B. „Angst haben fürchten“), Synonyme und Tippfehler je Teil.','Noten › iPad-Tests','15.68'],['Neu in 15.67','iPad-Tests: Bedeutungen ohne Komma (z. B. „der die das“) zählen, wenn jedes Wort eine richtige Bedeutung ist. Abgabe-Ansicht: Kopf und Fuß bleiben stehen, nur die Tabelle scrollt, Spaltenüberschriften bleiben sichtbar.','Noten › iPad-Tests','15.67'],['Neu in 15.66','Vokabelzettel: Abfrage prüft wieder, Rückmeldung zeigt je Bedeutungsebene, was fehlt, und Bedeutungen werden auch ohne Komma erkannt. Gruppen-Rahmen im Test folgt der iPad-Tastatur. IServ-Abgaben lassen sich am Mac auch als von Safari entpackten Ordner laden (wählen oder hineinziehen).','Noten › iPad-Tests','15.66'],['Neu in 15.65','iPad-Tests als Datei: Test und Ergebnis lassen sich als .cmtest/.cmergebnis speichern oder per AirDrop senden (z. B. für IServ-Aufgaben). Die Schüler öffnen sie im Lernordner mit „Datei öffnen“ und wählen ihren Namen wie bisher. Der Link bleibt als Option für iPads ohne Lernordner.','Noten › iPad-Tests','15.65'],['Neu in 15.64','Vokabelzettel (.cmueben) laden – erscheinen unten in der zugehörigen Lektion mit Ansehen, Link senden und Entfernen','Unterricht','15.64'],['Neu in 15.63','Üben: Vokabelzettel-Lerneinheit (Angaben + Bedeutungen ausfüllen, Karteikarten, Abfrage, Selbsttest); Übersetzungs-Trainer: Weiter bei Grammatik-Beispielen im Teil-Modus repariert','Unterricht','15.63'],['Neu in 15.62','Pfeiltasten ← → blättern überall, wo es Vor-/Zurück-Knöpfe gibt (Tage, Stunden, Termine …)','Allgemein','15.62']]},
  {id:'start',title:'Erste Schritte',items:[
   ['Alles bleibt auf deinem Gerät','Der Classroom-Manager speichert alle Daten nur im Browser dieses Geräts – ohne Cloud und ohne Konto. Deshalb sind regelmäßige Backups wichtig (siehe „Backup und Datenschutz“).'],
   ['Drei Bereiche','Oben wechselst du zwischen Sitzplan-Manager (Sitzplan, Bewerten in der Stunde, Mitarbeit, Hausaufgaben und Material), Unterrichts-Manager (Reihen, Lektionen, Lerneinheiten für das iPad, Lernkontrollen) und Noten-Manager (Bewertungen, Tests, Klassenarbeiten und Klausuren, Zeugnisnoten). Alle drei nutzen dieselben Klassen und Schülerlisten.'],
   ['Navigation','Die Leiste unter der Kopfzeile zeigt, wo du bist: Fach › Klasse › Halbjahr › Quartal › Bereich. Ein Klick auf den Pfeil links (oder auf die Leiste) klappt das vollständige Auswahlmenü auf, ein zweiter Klick auf die Leiste klappt es wieder ein (ebenso ein Klick daneben oder Esc).'],
   ['Fach und Klasse anlegen','Im aufgeklappten Menü mit „+ Fach“ und „+ Klasse“. Beim Anlegen der Klasse wählst du das Notensystem: Noten (Sek I) oder Notenpunkte (Oberstufe). Die Namen lassen sich einfügen oder aus einer Datei übernehmen (Excel, CSV, TXT, JSON oder das Klassenlisten-PDF der Schule). Beim PDF sucht die App die Seite mit dem eingegebenen Klassennamen (z. B. „5a“), übernimmt Namen und Geschlecht und vergleicht die Anzahl mit der Fußzeile des PDF; die Geschlechter verbessern zugleich die Vorschläge („Gelernte Namen“). Auch Kurslisten der Oberstufe werden erkannt: „EK1e28“ findet den Kurs über den Kurscode, „11a“ im Fach Erdkunde die Seite „Erdkunde 11a“; das Notensystem wird auf Notenpunkte gestellt, das Geschlecht aus dem Vornamen vorgeschlagen (bitte prüfen). Das PDF wird nur auf dem Gerät gelesen. Das Zahnrad neben einer Zeile öffnet Umbenennen und Löschen.'],
   ['Schülerliste','Im Noten-Manager mit „+ Schüler:in“ oder durch Einfügen einer kopierten Namensliste (z. B. aus Excel). Die Klassenliste gilt in allen Fächern und im Sitzplan; Änderungen werden überall übernommen.'],
   ['Geschlecht','In der „Schülerübersicht“ schaltet „Geschlecht“ (oben) die Liste auf m | w um: Antippen wählt m oder w, erneutes Antippen hebt die Auswahl auf; Änderungen gelten sofort. Für Personen ohne Angabe schlägt die App m oder w aus dem Vornamen vor (gestrichelt) – „Fertig“ übernimmt die Vorschläge. Die App lernt unbekannte Vornamen, die du festlegst.'],
   ['Rückgängig','„Rückgängig“ oben rechts (links neben „Backup“) nimmt die letzte Änderung zurück. Orange bedeutet: Es gibt etwas zum Zurücknehmen.'],
   ['Erinnerungen','Die Glocke oben rechts erinnert, wenn jemand im laufenden Halbjahr zum 3. bzw. 5. Mal Hausaufgaben oder Material vergessen hat (roter Punkt = Anzahl offener Erinnerungen; am iPhone erscheint die Glocke nur dann). Je Person: „Elternbrief verfassen“ (Text kopieren oder als Mail öffnen), „Erledigt“, „Später“ oder „Nicht nötig“ (erst beim nächsten Fehlen wieder). „Erledigt“ unten ist ausklappbar. „Vorlagen …“ ändert die vier Brieftexte samt Unterschrift; das Fenster schließt dort nur über „Abbrechen“ oder „Speichern“.']]},
  {id:'sitzplan',title:'Sitzplan-Manager',items:[
   ['Raum und Datum','Die Einstellungsleiste links (☰ in der Zoomleiste blendet sie ein und aus; auf dem iPad hochkant anfangs eingeklappt, quer eingeblendet) enthält Raum, Datum und gespeicherte Sitzpläne. „+ Raum“ legt einen weiteren Raum an, der Stift benennt ihn um. Das Datum bestimmt, auf welcher Mitarbeitsseite Bewertungen landen.'],
   ['Tische setzen','„Sitzplan bearbeiten“ öffnet den Bearbeiten-Modus (orange Leiste über dem Plan): Ein Klick setzt oder entfernt einen Tisch, ein Rechtsklick setzt das Pult. „Tischanordnung …“ bietet fertige Vorlagen. „Fertig“ übernimmt alles (auch eine gewählte Anordnung), „Abbrechen“ verwirft die Auswahl.'],
   ['Schüler platzieren','Im Reiter „Platzierung“ der Seitenleiste legst du die Sitzordnung fest: einzeln, Zufallspaare, gleichgeschlechtliche oder feste Paare, dazu Tabu-Paare (nicht nebeneinander) und Anker (feste Plätze). „Platzieren“ setzt alle auf die Tische; „Schüler zuweisen“ setzt eine einzelne Person an einen freien Tisch. Namen lassen sich per Ziehen tauschen.'],
   ['Im Unterricht bewerten','Bewerten ist der Normalzustand: Ein kurzer Klick auf einen Namen öffnet das Bewertungsfenster für Mitarbeit, „Hausaufgabe fehlt“ und „Material fehlt“; unten „Abwesend“ (rot, wenn aktiv) und „Notiz“ (klappt ein Textfeld auf; „Notiz •“ = es gibt schon eine). Die Einträge landen automatisch im Noten-Manager auf der Seite zum gewählten Datum.'],
   ['Werkzeuge','„Zufallsauswahl“ wählt eine Person aus. „Schüler finden“ markiert schon beim Tippen alle passenden Plätze blau (Vor- oder Nachname); bei genau einem Treffer öffnet Enter das Bewertungsfenster (Esc oder ein Klick daneben beendet die Suche). „Reihen rollen“ verschiebt alle Reihen nach vorn oder hinten (nicht im Gruppenmodus). „Perspektive“ dreht den Plan in die Sicht der Klasse.'],
   ['Gruppen bilden','„Gruppen bilden“ neben „Zufallsauswahl“ teilt die Klasse in Gruppen ein, ohne die Sitzordnung zu ändern: nach Anzahl der Gruppen oder Gruppengröße, Abwesende werden ausgelassen, Tabu-Paare getrennt, auf Wunsch gemischt m/w. Unter „Leistung“ bildest du leistungsgemischte oder leistungsgleiche Gruppen nach einer Notenspalte des aktuellen Halbjahres (Schüler:innen ohne Note werden zufällig verteilt); Noten und Ø siehst nur du. „Neu mischen“, „Groß zeigen“ für das Smartboard und „Drucken“ – beide ohne Noten.'],
   ['Hinweise am Tisch','Roter Rahmen: Hausaufgabe fehlt heute – ab der dritten fehlenden im Halbjahr wird er mit jeder weiteren dicker. Oranges „M“ unten links: Material fehlt (ab dem 3. Mal mit Anzahl). Getönter Tisch mit „1/3“: weniger als 3 mündliche Noten im Halbjahr – erscheint erst, wenn jemand schon 3 hat und die letzte Bewertung 2 Stunden her ist. Gezählt wird übers Halbjahr (das 1. bzw. 3. Quartal zählt mit).'],
   
   ['Bewertungen im Sitzplan','Der Schalter „Bewertungen“ über dem Sitzplan blendet Bewertungsfarben, fehlende Hausaufgaben und die Hinweise an den Tischen ein oder aus; im Gruppenmodus erscheinen dann die Gruppenfarben. Die Einträge bleiben erhalten.'],
   ['Stundenplan','Während einer Stunde (ab 10 Minuten vorher) wählt die App beim Öffnen automatisch Klasse und Raum laut Stundenplan – einmal pro Stunde. Den Stundenplan selbst richtest du unter „Schuljahr …“ → „Stundenplan …“ ein (siehe „Stundenplan und Konto“).'],
   ['Zoom','Der Plan steht waagerecht in der Mitte. Am Mac wird er immer mit 100 % gezeigt (ist er breiter als die Fläche, scrollt er seitlich), auf dem iPad automatisch eingepasst – auch größer als 100 %. −/+, Regler, „100 %“ und „Einpassen“ passen ihn manuell an. Die Leiste bleibt einzeilig: Ist sie zu schmal, stehen „Bewertungen“, „100 %“ bzw. „Einpassen“ im Menü „Mehr“ ganz rechts.'],
   ['Mehr','Im Menü „Mehr“ unter dem Plan: „Tischanordnung speichern“ (aktuelle Tische als eigene Anordnung) und „Einträge des Tages löschen …“. Ist die Buttonreihe zu schmal, stehen dort oben zusätzlich die Buttons, die nicht mehr in die Zeile passen – zuerst „Drucken“, dann „Reihen rollen“, „Gruppen bilden“ usw. „Schüler zuweisen“ (links) und „Platzieren“ (rechts) bleiben immer sichtbar.']]},
  {id:'unterricht',title:'Unterrichts-Manager',items:[
   ['Überblick','Der Unterrichts-Manager zeigt die Inhalte der gewählten Lerngruppe (Fach und Jahrgang): links die Seitenleiste mit Reihen, Lektionen und Einheiten, rechts die geöffnete Seite. Die Breite der Seitenleiste stellst du mit dem Schieber zwischen beiden Spalten ein.'],
   ['Reihen und Einheiten','Eine Reihe fasst mehrere Einheiten zusammen (z. B. „Wetter und Klima auf der Erde“ oder „Phaedrus – Fabeln“). Ein Klick auf die Reihe zeigt alle Einträge; der Pfeil davor klappt sie in der Seitenleiste auf oder zu. In Latein stehen die Pontes-Lektionen des Jahrgangs dazu, „Alle Lektionen von Pontes einblenden“ zeigt alle.'],
   ['Suchen','„Lektion oder Thema suchen …“ durchsucht die Seitenleiste. Findet die Suche im aktuellen Jahrgang nichts Passendes, zeigt sie Treffer aus anderen Jahrgängen unter „In anderen Jahrgängen“ – so öffnest du z. B. eine Reihe für Jahrgang 10 auch aus einer 8. Klasse.'],
   ['Lerneinheit (iPad)','Jede Übung und Einheit hat drei Knöpfe: Ansehen (Vorschau mit Lösungen), Verteilen (an die Klasse geben) und Abgaben (Abgaben scannen oder aus Dateien laden, Ergebnisse der Klasse). Orange heißt: in dieser Klasse schon durchgeführt. Die Schüler öffnen alles in der App Lernordner.'],['Verteilen','Verteilen bietet: QR-Code am Smartboard zeigen, Link kopieren (für Jamf, IServ oder Mail), Link per AirDrop, Datei per AirDrop und Datei speichern. Die Datei öffnen die Schüler im Lernordner mit Datei öffnen. Unten im Menü: An Kollegen weitergeben (Datei ohne Klasse und Schülerdaten). Die Alternative Lateinarbeit geht nur als Datei, als Übungsklausur ohne Erwartungshorizont.'],['Pontes, nach Pontes, KI-generiert','Pontes (orange): Lektionstexte und Vokabeln, die direkt aus dem Buch stammen. nach Pontes (oranger Rand): die Lernpakete – Sachinfo, Übungen, Einrückmethode, Ponticulus; sie folgen den Aufgaben und Texten aus dem Buch und sind digital aufbereitet. KI-generiert (blau): Formen bilden und bestimmen, Training, Alternative Lateinarbeit und Aufgabensammlung – frei erstellt. Das gilt für alle Lektionen.'],['Lernordner der Schüler','Jede Übung hat im Lernordner einen eigenen Eintrag, geordnet nach Lektion. Oben steht Als Nächstes, nur die aktuelle Lektion ist aufgeklappt, der Ordner zeigt zum Beispiel 3 von 5 erledigt. Erledigt ist eine Übung, sobald der Abschluss-Check fertig ist. Der persönliche Fehler-Trainer aus der Fehleranalyse trägt den Zusatz nur deine Fehler.'],
   ['Aufgabensammlung AFB II und III','Unter der Lerneinheit liegt die Aufgabensammlung „nur für dich“: vertiefende Aufgaben mit Lösungen zum Auswählen, auch als Smartboard-Ansicht.'],
   ['Aktuell und anheften','Oben rechts auf jeder Seite: Das Lesezeichen markiert die Einheit oder Lektion als „aktuell“ für diese Lerngruppe – der Unterrichts-Manager öffnet sie dann automatisch. Die Nadel heftet die Seite an; über die Nadel neben „?“ kommst du schnell zurück.'],
   ['Lerneinheiten (iPad) – Übersicht','Das Symbol links neben dem Lesezeichen öffnet das Fenster „Lerneinheiten (iPad)“. Links wählst du die Ansicht: „Klassen“ (je Lerngruppe: was läuft, was als Nächstes in der Reihe kommt, was abgeschlossen ist), „Fächer“ (nach Reihen) oder „Datum“ (wann was gestartet wurde). Start-QR, Abgaben scannen und Übersicht funktionieren auch für andere Klassen – die App wechselt dann zu dieser Klasse.'],
   ['Latein: Lektionen und Lernkontrollen','Eine Pontes-Lektion zeigt Lernpakete (Vokabeln, Wiederholung, Grammatik, Übersetzungs-Trainer, Buchübungen). „Lernkontrolle“ oben rechts öffnet Wiederholungsvokabular, Vokabeltest, Grammatiktest, Kombitest, „Alle iPad-Tests“, die Pontes-Bibliothek und den Navigium-Import.'],
   ['Inhalte laden und ordnen','Das Symbol ⤒ unten in der Seitenleiste lädt Dateien: Reihen (.cmreihe), Einheiten (.cmeinheit), Übersetzungstexte (.cmtext) oder ein Zip. „Inhalte organisieren …“ ordnet Reihen und Einheiten: verschieben, umbenennen, Obertitel ändern, exportieren oder entfernen. Eigene Änderungen gelten nur auf diesem Gerät.']]},
  {id:'noten',title:'Noten-Manager',items:[['Elternsprechtag','„Elternsprechtag“ (neben „Schülerübersicht“): die IServ-Terminseite kopieren (⌘/Strg+A, ⌘/Strg+C) und einfügen. Die App erkennt Tage, Zeiten und Namen, ordnet die Kinder deinen Klassen zu und zeigt je Gespräch alle Bewertungen aus allen Fächern, Fehltage und ein Notizfeld.'],['Mein Stand','In der Schülerübersicht erstellt „Mein Stand (PDF)“ ein Blatt je Schüler mit Gesamtstand, Klassenarbeiten, Tests, mündlicher Mitarbeit je Monat, Hausaufgaben und Fehltagen – dazu zwei eigene Sätze. „‚Mein Stand‘ für alle“ erstellt die Blätter der ganzen Klasse.'],['Organisation','Listen je Klasse: Geld einsammeln (Betrag) oder Abhaken (z. B. Zettel). Antippen = erledigt; lange drücken bzw. Rechtsklick für Teilbetrag, befreit oder Notiz. „Offene drucken“ listet, was fehlt; vor einer Frist erinnert die Glocke.'],
   ['Buttonleisten','Auf jeder Seite gleich aufgebaut: oben rechts die Anzeige-Schalter (je nach Seite „1. Quartal“, „Kompaktansicht“, Sortierung „A–Z | 1–6“, Markierung Aus · Nur Farbe · Rahmen · Schraffur) und „Drucken“. Darunter nur Buttons: links „Schülerübersicht“ und „+ Schüler:in“, rechts z. B. „Import …“, „Notenspiegel“ und „Eingaben löschen“ (rot). Schalter, die nur eine Spalte betreffen (z. B. Dezimal/Tendenz/Gerundet), stehen im Tabellenkopf.'],
   ['Sortieren','„A–Z | 1–6“ (bei Notenpunkten „15–0“) sortiert die Anzeige – die beste Note steht vorn, an den Daten ändert sich nichts. Ein zweiter Tipp auf den aktiven Knopf dreht die Reihenfolge um (Z–A bzw. 6–1 / 0–15). Sortiert wird nach der Endnote der Seite (Ergebnis, Testmittel, Quartalsmittel, Durchschnitt, Quartals- oder Halbjahresnote); bei Hausaufgaben und Material nach der Anzahl „Fehlend“ (z. B. 3–0). Wer noch keine Note hat („offen“), steht am schwachen Ende: bei 6–1 bzw. 0–15 ganz oben – so siehst du sofort, wer noch bewertet werden muss –, bei 1–6 bzw. 15–0 ganz unten. Während du in der Tabelle tippst, springt nichts. Die Wahl gilt je Gerät für alle Seiten.'],
   ['Mündliche Mitarbeit','Pro Quartal eine Seite mit einer Spalte je Datum. Bewertungen als Zeichen (++ bis --) oder Noten; der Mittelwert wird automatisch berechnet. Schraffuren zeigen Tendenzen (z. B. 2–3), die Kompaktansicht spart Platz. Unter jedem Datum kannst du eine Bezeichnung eintragen, z. B. „Kurzvortrag“ oder „Exkursion“. Sie erscheint in der Quartalsübersicht, in der Schülerübersicht, im Excel-Export und bei der Schnelleingabe im Unterrichts-Manager; an der Berechnung ändert sie nichts.'],
   ['Hausaufgaben und Material','Status als Symbol: ✓ erledigt, ✗ fehlt, E entschuldigt, A abwesend, – nicht geprüft. Ein Tipp aufs Symbol öffnet die Auswahl. Die Spalte „Fehlend“ zählt übers ganze Halbjahr – im 2. (4.) Quartal zählt das 1. (3.) mit. Ab drei fehlenden Hausaufgaben wird die Zahl rot – ein Klick darauf bereitet eine Eltern-Mail vor.'],
   ['Schülerübersicht','Zeigt für jede Person einer Klasse alle Bewertungen aus allen Fächern, Halbjahren und Quartalen sowie die Fehltage mit Datum. Bei mehreren Fächern steht oben „Fächer im Überblick“; „Fächer vergleichen“ stellt zwei Fächer für die ganze Klasse nebeneinander. Links die Klasse mit Fehltagen (sortierbar), rechts das Profil; „Drucken“ erstellt ein Blatt, z. B. für den Elternsprechtag. Geöffnet über „Schülerübersicht“ links in der Aktionszeile des Noten-Managers.'],
   ['Tests','Die Tests-Übersicht sammelt alle Tests eines Quartals. Tests mit Rohpunkten haben eine eigene Seite mit Punkteskala (auch für A/B-Gruppen); mit „Manuell“ legst du die Punktgrenzen selbst fest. Neue Tests mit „＋ Test“ im Kopf der rechten Spalte – das öffnet „Test erstellen“: mit Rohpunkten oder Fehlern auf einer Detailseite („Öffnen ›“) oder direkt in der Spalte. Bei Fehlern gibst du die höchste Fehlerzahl an (z. B. 20); jeder Fehler kostet einen Punkt, die Grenzen gelten wie bei Rohpunkten. Über der Ergebnisliste schaltest du zwischen Rohpunkte und Fehler um; auf der Testseite Thema, Datum, „Fortschritt“, „Notenspiegel“ und das Schloss zum Sperren nach der Rückgabe.'],
   ['Klassenarbeiten und Klausuren','Aufgaben mit Gewichtung in Prozent; Rohpunkte werden über Berechnungsseiten in Noten bzw. Notenpunkte umgerechnet. Beim Anlegen einer Klassenarbeit oder Klausur wählst du Rohpunkte, Fehler oder „Direkt“ (nur die Note eintragen, in der Sek. I mit Tendenz); gibt es eine Vorgabe des Fachs, ist sie schon ausgewählt. „Notenspiegel“ zeigt die Verteilung; darin lassen sich die Notengrenzen mit Schiebern verschieben. „Vergleichen“ (links neben „Drucken“) stellt den Notenspiegel neben andere zurückgegebene Arbeiten oder Tests – aus anderen Klassen oder Fächern: bis zu 3 weitere bei Notenpunkten (2×2), bis zu 5 bei Noten (3×2), in Anzahl oder Prozent, mit Ø-Unterschied und Druck. In der Oberstufe fügt „＋ Abzug“ eine Spalte für Sprachrichtigkeit hinzu (ab 5 Fehlern je Seite −1, ab 7 −2 Notenpunkte). Die Klassenarbeiten-Übersicht zeigt alle Arbeiten mit Gewicht, Durchschnitt und Klassenschnitt; „＋ Klassenarbeit“ legt eine neue an, „−“ entfernt eine. Das Schloss sperrt zurückgegebene Arbeiten.'],['Unterschriften','Wahlweise und für jede Klassenarbeit einzeln: Das Symbol mit dem Namenszug in der Leiste der Ergebnisse (zwischen Notenspiegel und Drucken) öffnet ein kleines Menü. Dort legst du fest, ab welcher Note unterschrieben werden muss (z. B. ab 4− oder 05 Punkte und weniger) – oder schaltest die Funktion aus. Nach der Rückgabe (Arbeit gesperrt) steht dann neben jeder betroffenen Note ein Kreis zum Abhaken, auch auf der Seite der Arbeit selbst, in Heute und in der Glocke.'],
   ['Fach-Einstellungen','Das Zahnrad bei „Fächer umbenennen“ öffnet die Einstellungen des Fachs (Fachkonferenz): Notengrenzen in Prozent je Note mit Tendenzen und 1+, für Klassenarbeiten, Tests und Klausuren jeweils die Eingabe „Rohpunkte | Fehler | Direkt“ (wird beim Anlegen vorausgewählt), im Reiter „Tests“ außerdem die Gewichtung innerhalb der Sonstigen Mitarbeit (Mündliche Mitarbeit : Tests) – sie gilt dann fest in allen Klassen und die Gewichtung Sonstige Mitarbeit : Klassenarbeit – getrennt für eine und für zwei Arbeiten im Halbjahr (z. B. 2/3 : 1/3 in der Sek. I). Bei der ersten Arbeit einer Klasse zeigt die App diese Vorgaben noch einmal an.'],
   ['Quartal und Halbjahr','„Quartalsnoten“ fasst ein Quartal zusammen: Mündliche Mitarbeit und Tests ergeben die Sonstige Mitarbeit (z. B. 80 % : 20 %; ohne Tests zählt die Mündliche Mitarbeit allein), rechts Selbsteinschätzung und deine Quartalsnote. Eine eingetragene Note ist maßgeblich, sonst gilt der berechnete Wert. Klassenarbeiten stehen nicht im Quartal, sondern beim Halbjahr: Im 2. Quartal zeigt dieselbe Seite zusätzlich Quartalsnote Q1, „SoMi · Halbjahr“ (Q1 und Q2 je zur Hälfte), die Klassenarbeit, „Halbjahr ∑“ (sofort neu berechnet, nach der Gewichtung des Fachs) und dein Feld für die Halbjahresnote. In der Oberstufe zählen gerundete Notenpunkte.'],
   ['Markierung der Noten','Aus · Nur Farbe · Rahmen · Schraffur (vier Symbole rechts oben): Tendenzen wie 2− schraffiert, eingerahmt oder nur farbig zeigen – oder bei „Aus“ alles weiß. 4 Notenpunkte bleiben schraffiert (nicht bestanden), außer bei „Aus“. Die Wahl gilt für die ganze App, auch für Übersichten und Druck.'],
   ['Drucken und Excel','„Drucken“ auf jeder Seite erzeugt eine A4-Hochformat-Ansicht; Ergebnisse von Klassenarbeiten, Klausuren und Tests werden so sortiert wie gerade auf der Seite. Beim Sichern als PDF schlägt der Browser einen passenden Namen vor, z. B. „8d Latein KA 2 2026-10-28“. Eine Excel-Datei mit allen Bewertungstabellen erhältst du im Backup-Dialog mit dem Format „Excel“.']]},
  {id:'stundenplan',title:'Stundenplan und Konto',items:[['Stundenplan öffnen','Kalender oben rechts oder „Schuljahr …“ → „Stundenplan …“. Drei Reiter: „Woche“ (Stundenplan der Woche mit Klassenarbeiten, Vertretungen und Entfall), „Konto“ (Plus-/Minus-Stunden) und „Einrichten“ (Stundenplan, Zeiten, Ferien). Mit ‹ › oder den Pfeiltasten blätterst du, „Heute“ springt zurück.'],['Stundenplan übernehmen','Am einfachsten aus WebUntis: „Mein Stundenplan“ über die Druckoption als PDF sichern (bei A/B-Wochen beide Wochen), dann „Einrichten“ → „Aus Datei übernehmen …“ → „PDF wählen …“. Doppelstunden, Räume und Stundenzeiten werden erkannt, Pausenaufsichten nicht übernommen. Vor dem Speichern siehst du eine Vorschau; auch .ics-Kalender und GPU001.TXT gehen.'],['Neuer Stundenplan ab einem Datum','Ändert sich der Plan im Schuljahr, unter „Einrichten“ bearbeiten und beim Speichern wählen, ab wann er gilt. Frühere Wochen behalten den alten Plan („Fassungen“). Gibt es eine einzelne Stunde erst ab einem Datum: in der Woche antippen → „Gibt es erst ab …“ – sie verschwindet dann in allen Wochen davor, auch in älteren Fassungen.'],['Stunde fällt aus','Stunde antippen → „Fällt aus …“, Grund eintragen. Je nach Grund „zählt als Minusstunde“ oder „ohne Minusstunde“ (±0) – die App merkt sich die Wahl je Grund. Zurücknehmen: Stunde antippen → „Entfall zurücknehmen“.'],['Vertretung und Aufsicht','Freies Feld antippen (Vertretung) oder eine eigene Stunde → „Vertretung/Aufsicht in dieser Stunde …“. Art, Klasse, Raum und Stunden eintragen; Enter speichert. Gestrichelte Einträge in einer Stunde direkt antippen, um sie zu bearbeiten oder zu löschen.'],['Stunde verlegen','Stunde antippen → „Verlegen …“, bei Doppelstunden ganz oder nur eine Stunde. Die Stunde erscheint am neuen Platz und zählt im Konto ±0.'],['Plus-/Minus-Konto','Reiter „Konto“: Stand im Schuljahr und je Halbjahr, darunter alle Einträge (die Liste scrollt, Einträge antippen zum Ändern). ＋ legt einen Eintrag von Hand an.'],['Wochenstunden','Die Karte „Wochenstunden“ zeigt den Schnitt je Halbjahr (Ferienwochen zählen nicht). Umschaltung „laut Plan“ oder „tatsächlich gehalten“ – dann zählen Vertretungen, Aufsichten und Zusätzliches dazu, Entfall und freie Tage ab, Verlegungen in der Woche, in der die Stunde stattfand. „Details ›“: je Klasse und Woche, Abweichungen rot (−) und grün (+).'],['Ferien und freie Tage','„Einrichten“ → „Ferien und freie Tage“: „Ferien Niedersachsen übernehmen …“ (in der App hinterlegt, ohne Internet) oder einzelne Tage mit „＋ Ferien oder freien Tag“. An diesen Tagen schlägt die App keinen Unterricht vor.'],['Drucken und Wochenrückblick','Das Druckersymbol der Woche fragt, wie viele Wochen gedruckt werden; Hochformat mit zwei Wochen je Seite, Querformat wählbar. „Rückblick“ zeigt für die angezeigte Woche Bewertungen, Klassen ohne Bewertung, nicht zurückgegebene Arbeiten und fällige Elternbriefe.'],['Abrechnung einfügen','Konto → ＋ → „Abrechnung einfügen …“: Untis-Export „Vertretungen / Entfälle / WertKorrektur“ (PDF), Halbjahresabrechnungen der Schule oder eigene Aufzeichnungen – auch mehrere Dateien auf einmal. Vor dem Übernehmen gleicht die App jede Zeile mit deinen Einträgen ab: „Weicht ab“ (Untis oder meins wählen), „Fehlt bei dir“, „Fehlt in Untis“. Schon importierte Zeilen werden übersprungen.'],['Abrechnungen (Mehr-/Minderunterricht)','Konto → „Alle Jahre“ (rechts neben „2. Halbjahr“) oder „Abrechnungen ›“: alle Halbjahre mit Erteilt, Differenz und Stand. Halbjahre ohne Abrechnung der Schule rechnet die App vorläufig (≈, gestrichelt) aus Stundenplan und Konto; eine importierte Abrechnung ersetzt sie. Unten das Soll je Woche – es erscheint auch in der Wochenstunden-Karte mit der Abweichung je Halbjahr. Ein Halbjahr antippen zeigt alle Posten der Abrechnung; oben rechts drucken (Übersicht oder mit Details).'],['Fahrt, Exkursion, SchiLf, Fortbildung','In der Woche oder im Konto ＋ → „Fahrt oder Termin …“: Klassen-, Ski- oder Studienfahrt mit von/bis, +1 Plusstunde je Tag (änderbar). Tagesexkursion, SchiLf (ganztägig) und Fortbildung zählen ±0 – auch Vertretungen an diesem Tag. Auf Wunsch trägt die App deinen Unterricht in dieser Zeit als Entfall ohne Minus ein; in der Woche erscheint die Fahrt als Balken über den Tagen.']]},{id:'klassenarbeiten',title:'Klassenarbeiten planen',items:[['Meine Klassenarbeiten','„Schuljahr …“ → „Klassenarbeiten …“: alle eigenen Arbeiten des Halbjahrs über alle Fächer, mit Stand (geplant, geschrieben, zurückgegeben, Ø) und Filter je Fach. Antippen öffnet die Arbeit.'],['Klassenarbeit planen','„＋ Klassenarbeit planen“: Klasse, Datum und Thema wählen – die Arbeit wird sofort angelegt und steht in der Woche des Stundenplans. „Heute“ erinnert 7 Tage vorher.'],['Aus IServ importieren','Den Klausurplan aus IServ als CSV exportieren und mit „Aus IServ importieren“ einlesen; eigene Arbeiten werden erkannt und angelegt.'],['Anzahl je Klasse','Beim ersten Mal fragt die App je Klasse, wie viele Arbeiten im Halbjahr geschrieben werden („Anzahl je Klasse“ ändert das). Fehlt noch eine, erscheint eine Warnung.'],['Zeugnis-Check','„Schuljahr …“ → „Zeugnis-Check …“: was vor der Zeugniskonferenz noch fehlt – für alle Fächer, mit Filter. Die Zahl am Menü erscheint in den 3 Wochen vor Halbjahresende.']]},{id:'iphone',title:'Auf dem iPhone',items:[['Sichtschutz für die Noten','Rufst du „Noten“ auf, liegt eine milchige Abdeckung darüber – so sieht niemand zufällig Noten auf deinem Bildschirm. Ein Tipp gibt sie frei, bis du den Bereich wieder verlässt. Unter „Wann verdecken?“ auf der Abdeckung legst du fest, ob die Noten zusätzlich beim Start der App und nach 2 Minuten im Hintergrund verdeckt werden.'],
   ['Schlanke Version für den Unterricht','Das iPhone ist zum Bewerten, Nachschauen und Finden der laufenden Stunde da. Eingetragen werden mündliche Noten, Hausaufgaben und Material im Unterricht; im Noten-Manager nur Selbsteinschätzung, Quartals- und Halbjahresnote sowie Notizen. Tests, Klassenarbeiten, neue Seiten und Schülerlisten am Mac oder iPad. Hochkant und quer verhalten sich gleich.'],
   ['Kopfzeile und Leiste','Oben: App-Symbol (Farbgestaltung), Lerngruppe (antippen = Fach und Klasse wählen), Datenschutzmodus 👁, die Glocke (nur bei offenen Erinnerungen), Rückgängig und Backup ⬇ | ⬆. Unten (quer links): Unterricht · Noten · Stundenplan · Hilfe. Die Versionsnummer steht in der Hilfe.'],
   ['Unterricht','Nur der Sitzplan im Bewertungsmodus. Oben das Datum („Heute ▾“ – antippen zum Nachtragen, ein anderer Tag erscheint orange) und „⇅ Lehrer-/Schülersicht“; auch ein Tipp aufs Pult dreht den Plan. Ein Tisch öffnet das Bewertungsfenster; „Weiter ›“ geht Tisch für Tisch weiter. Plätze tauschen, freie Tische zuweisen und Tische bearbeiten geht nur am Mac oder iPad.'],
   ['Noten als Karten','Halbjahr und Quartal ergeben sich aus dem Datum. Jede Person hat eine Karte. Oben wählst du „Q1“, „Q2“ oder „Halbjahr“ (Q1/Q2 gilt, bis du die App schließt; danach wieder nach Datum): Neben dem Namen steht dann die Halbjahresnote (eingetragen, sonst „Halbjahr ∑“, ohne Klassenarbeit vorläufig die Sonstige Mitarbeit des Halbjahres) bzw. die Q2-Note (eingetragen oder errechnet); fehlt sie noch, steht „—“. Darunter die Sonstige Mitarbeit, eingerückt Mündliche Mitarbeit und Tests mit Anteil (z. B. 80 % / 20 %), Einzelnoten und Datum sowie fehlende Hausaufgaben und Material. Im 2. Quartal folgen „Sonstige Mitarbeit · Halbjahr“, „Klassenarbeit · Halbjahr“ (mit der Gewichtung des Fachs) und „Halbjahr ∑“ (100 %). Oben: Markierung Aus · Nur Farbe · Rahmen · Schraffur, Darstellung 2 · 2− · 2,3, Sortierung A–Z | 6–1 (ein zweiter Tipp dreht um) und der Knopf zum Verkleinern der Karten.'],
   ['1. Quartal einblenden','In der Ansicht „Halbjahr“ stehen bei der Sonstigen Mitarbeit die Quartalsnoten Q1 und Q2 nebeneinander, die Einzelnoten des 1. Quartals stehen vor denen des 2. (getrennt durch einen gestrichelten Strich). In der Ansicht „Q2“ blendet „1. Quartal“ sie bei Bedarf ein. Das Detailblatt ist die Notenbesprechung: Zuerst siehst du nur die mündliche Seite und trägst Selbsteinschätzung und Quartalsnote ein. Sobald deine Quartalsnote steht (die Selbsteinschätzung kann fehlen), erscheint „Halbjahr im Überblick“ mit Sonstiger Mitarbeit · Halbjahr, Klassenarbeit bzw. Klausur, „Halbjahr ∑“ und deinem Feld für die Halbjahresnote.'],
   ['Hinweise und Notizen','Über den Karten zeigen Hinweise z. B., wer 3× oder öfter die HA vergessen hat – antippen filtert die Karten. Ein Tipp auf eine Karte öffnet alle Einträge der Person (‹ › oder wischen = nächste Person, nach unten wischen = schließen) mit einem Notizfeld. Die Notiz steht gelb in der Karte, am Mac in der Quartalsübersicht neben dem Namen und im Sitzplan als orangener Punkt am Tisch (Text oben im Bewertungsfenster). Über den Seiten erinnert „📝 2 Notizen in dieser Klasse“ – antippen zeigt die Liste, „✓ Erledigt“ entfernt eine Notiz.'],
   ['Erinnerungen','Die Glocke erscheint oben, sobald jemand zum 3. bzw. 5. Mal Hausaufgaben oder Material vergessen hat. Dort Elternbrief verfassen (Text kopieren), „Erledigt“, „Später“ oder „Nicht nötig“.'],
   ['Stundenplan','Läuft gerade eine Stunde, öffnet „Stundenplan“ direkt deren Sitzplan mit Raum und heutigem Datum. Sonst erscheint der Stundenplan des Tages; hochkant wechselst du mit ‹ › oder durch Wischen nach links/rechts zwischen den Schultagen, quer siehst du die ganze Woche. Der Stundenplan wird am Mac eingetragen und per Backup übertragen – die Abfrage beim Wiederherstellen zeigt, ob er enthalten ist.'],
   ['Mac und iPhone aktuell halten','Am Gerät mit dem neuesten Stand ⬇ tippen (Backup in den festen Ordner, z. B. iCloud Drive), am anderen Gerät ⬆ und das neueste Backup wählen. Achtung: Ein älteres Backup ersetzt neuere Einträge.']]},
  {id:'backup',title:'Backup und Datenschutz',items:[
   ['Backup speichern','„Backup“ oben rechts → „Speichern“. JSON ist die reine Sicherungsdatei; Excel enthält zusätzlich alle Bewertungstabellen und lässt sich ebenfalls wiederherstellen. Ein orangefarbener Punkt am Backup-Button erinnert, wenn das letzte Backup älter als 7 Tage ist. Schneller geht es mit dem kleinen Download-Knopf rechts neben „Backup“: Er speichert sofort ein JSON-Backup, ein grüner Haken bestätigt es.'],['Zusätzlich sichern','Backup → Zusätzlich sichern zeigt, was im normalen Backup ist. Die Komplettsicherung speichert alles in einer Datei: Backup, Schulbuchmaterial und die Einstellungen dieses Geräts. Beim Laden fragt die App, ob die Geräte-Einstellungen übernommen werden sollen.'],
   ['Backup sofort wiederherstellen','Der Knopf ⬆ ganz rechts neben „Backup“ lädt das neueste Backup – am Mac (Chrome/Edge) automatisch aus dem festen Ordner bzw. dem Ordner der automatischen Sicherung, sonst über die Dateiauswahl. Vorher kommt eine Rückfrage mit Datum. Danach erscheint oben „Rückgängig“; im Backup-Dialog lässt sich die letzte Wiederherstellung auch später noch zurücknehmen.'],
   ['Backups zusammenführen','Beim Laden eines Backups vergleicht die App es mit diesem Gerät: Was ist im Backup neu, was steht nur hier, was weicht ab (nach Bereichen wie Bewertungen, Hausaufgaben & Material, Anwesenheit). „Zusammenführen“ behält alles, was nur auf einer Seite steht, und nimmt bei Abweichungen den neueren Wert – dafür merkt sich die App seit Version 9.89 bei jedem Eintrag, wann er geändert oder gelöscht wurde. Für ältere Abweichungen ohne Zeitangabe wählst du, ob das Backup oder dieses Gerät gilt. „Ersetzen“ übernimmt das Backup vollständig. Beispiel: Hausaufgaben am Mac, Mitarbeit am iPad eintragen – dann das iPad-Backup am Mac laden und zusammenführen (und umgekehrt).'],
   ['Speicheranzeige','Backup → „Speicher“ zeigt, wie voll der Browserspeicher ist und was den meisten Platz braucht. Ab 85 % erscheint oben eine Warnung mit „Backup öffnen“.'],
   ['Wiederherstellen','Im Backup-Dialog „Wiederherstellen“ und eine JSON- oder Excel-Sicherung wählen. Das ersetzt alle aktuellen Daten – vorher ggf. ein Backup speichern.'],
   ['Speicherort für Backups','Am Desktop (Chrome, Edge) unter Backup → Speicherort: Downloads, jedes Mal fragen oder ein fester Ordner (z. B. in iCloud Drive). Chrome fragt höchstens einmal pro Sitzung nach der Schreiberlaubnis. Auf iPad/iPhone wird wie gewohnt über „Teilen / In Dateien sichern“ gespeichert.'],
   ['Automatische Sicherung','Am Desktop (Chrome, Edge) kann im Backup-Dialog ein Ordner gewählt werden; die App speichert Änderungen dann selbstständig mit Datum und Uhrzeit.'],
   ['Safari und iPad','Safari kann gespeicherte Daten löschen, wenn eine Webseite 7 Tage nicht geöffnet wurde. Als App auf dem Home-Bildschirm (Teilen → „Zum Home-Bildschirm“) bzw. im Dock gilt das nicht. Trotzdem regelmäßig sichern.'],
   ['Daten prüfen','Im Backup-Dialog unter „Daten prüfen“ (aufklappen): findet doppelte Bereiche, verwaiste Seiten, Zeilen ohne Namen und doppelte Namen und behebt, was eindeutig ist. Darunter „Alle Daten löschen …“: entfernt nach Rückfrage (auf Wunsch zuerst Backup, dann „LÖSCHEN“ eintippen) alle Daten dieses Geräts; andere Geräte und Backup-Dateien bleiben erhalten.'],
   ['Schuljahr abschließen','Klick auf „Schuljahr …“ in der Navigationsleiste → „Schuljahr abschließen …“: Das ganze Schuljahr wird als Archivdatei gespeichert (optional mit Passwort). Danach werden Noten, Hausaufgaben, Abwesenheiten und Sitzplan-Verläufe entfernt; die angehakten Klassen gehen umbenannt (z. B. 6e → 7e) mit Schülerliste, Sitzplan und Räumen ins neue Schuljahr. So bleibt die App schlank. Danach auf dem zweiten Gerät einmal komplett übertragen (Backup → Wiederherstellen).'],
   ['Archiv ansehen','„Schuljahr …“ → „Archiv eines früheren Schuljahres öffnen …“ zeigt die Übersichten eines Archivs nur zum Lesen, mit Personensuche und Drucken. Die aktuellen Daten bleiben unverändert. Ein Archiv lässt sich auch über „Wiederherstellen“ vollständig laden (ersetzt dann die aktuellen Daten). Ohne das Passwort ist ein geschütztes Archiv nicht lesbar.'],
   ['Neue Version','Die Web-App prüft beim Öffnen, beim Zurückkehren ins Fenster und alle 30 Minuten, ob es eine neuere Version gibt. Dann erscheint oben ein Hinweis; „Jetzt aktualisieren“ lädt sie, „Später“ blendet ihn bis zum nächsten Start aus. Ohne Klick wird nie neu geladen. In der einzelnen HTML-Datei gibt es keinen Hinweis – dort die neue Datei verwenden.'],
   ['Gerät wechseln','Daten werden je Gerät und Browser getrennt gespeichert. Zum Umziehen auf dem alten Gerät ein Backup speichern und auf dem neuen wiederherstellen.']]},
  {id:'tipps',title:'Tipps',items:[['Menüs schließen','Ein Tipp neben ein geöffnetes Menü schließt es nur – er löst nichts anderes aus. Menüs, die unten aus dem Fenster ragen würden, öffnen sich nach oben.'],
   ['Farbgestaltung','Ein Klick auf das App-Symbol oben links öffnet neun Farbgestaltungen. Das Symbol nimmt die gewählte Farbe an – und ein Doppelklick lässt es hüpfen.'],
   ['Tastatur','Esc schließt Dialoge, Menüs und die Schülersuche. Tab springt zum nächsten Eingabefeld, Enter bestätigt.'],
   ['Startansicht','Nach einer kurzen Pause (unter zwei Stunden) öffnet die App den zuletzt benutzten Manager, sonst den Sitzplan-Manager.'],
   ['Hinweise beim Darüberfahren','Viele Buttons erklären beim Darüberfahren mit der Maus, was sie tun.']]},
  {id:'setup',title:'App einrichten',setup:true,items:[]},/* 12.84 */
  {id:'gut',title:'Gut zu wissen',cards:true,items:[
   ['Über den Classroom-Manager','Erfunden und entwickelt von Torsten Gruber – aus dem eigenen Unterrichtsalltag, für Lehrkräfte. Die lokale Unterrichts- & Notenverwaltung: alle Daten bleiben auf deinem Gerät.'],
   ['🔒 Arbeit sperren','Zurückgegebene Klassenarbeiten, Klausuren und Tests sperren – dann kann nichts mehr versehentlich geändert werden. Ansehen und Drucken gehen weiter.','Arbeit öffnen → Kopfzeile rechts'],
   ['Fortschritt beim Korrigieren','Zeigt, wie viele Arbeiten schon eingetragen sind – mit Farbbalken bis „fertig ✓“.','Ergebnisse → „Fortschritt“'],
   ['1. Quartal einblenden','Im 2. Quartal die Einträge aus dem 1. Quartal zum Vergleich daneben zeigen.','Kopfzeile → „1. Quartal“'],
   ['2. Quartal einblenden','Im 1. Quartal die Einträge aus dem 2. Quartal rechts daneben zeigen (nur Ansicht).','Kopfzeile → „2. Quartal“'],
   ['Gewicht der Klassenarbeiten','Eine Arbeit doppelt zählen lassen – wirkt auf den Durchschnitt und die Halbjahresnote.','Klassenarbeiten-Übersicht → „Gewicht“'],
   ['Sortieren nach Note','„A–Z | 1–6“ sortiert die Tabelle nach der Endnote (beste zuerst), bei Hausaufgaben nach der Anzahl „Fehlend“; zweiter Tipp dreht um.','Kopfzeile → „A–Z | 1–6“'],
   ['Aus · Nur Farbe · Rahmen · Schraffur','Tendenzen wie 2− schraffiert, eingerahmt, nur farbig oder alles weiß zeigen. 4 Notenpunkte bleiben schraffiert (außer bei „Aus“).','Ergebnisse → rechts oben'],
   ['Notengrenzen per Schieberegler','Im Modus „Manuell“ die Grenzen direkt auf der Farbskala ziehen; „Grenze für ausreichend“ verschiebt den passenden Griff mit.','Notengrenzen → „Manuell“'],
   ['Datenschutz-Auge','Blendet die Namen aus, z. B. wenn der Bildschirm im Unterricht gezeigt wird.','oben rechts → Auge'],
   ['Rückgängig','Die letzte Änderung zurücknehmen – auch nach versehentlichem Löschen. Orange heißt: Es gibt etwas zum Zurücknehmen.','oben rechts → „Rückgängig“'],
   ['Erinnerungen','Beim 3. und 5. Fehlen von Hausaufgaben oder Material – mit Elternbrief aus Vorlagen.','oben rechts → Glocke'],
   ['Speicheranzeige','Zeigt, wie voll der Browserspeicher ist. Ab 85 % erscheint oben eine Warnung mit dem Hinweis, ein Backup zu speichern.','Backup → „Speicher“'],
   ['Fester Speicherort für Backups','Backups immer im gleichen Ordner speichern, ohne jedes Mal zu suchen (Chrome, Edge).','Backup → „Speicherort“'],
   ['Farbgestaltung & Hüpfen','Klick aufs App-Symbol öffnet die Farbgestaltungen – ein Doppelklick lässt es hüpfen.','App-Symbol oben links']]}
 ];
 const dialog=document.createElement('dialog');dialog.className='classroom-help';dialog.setAttribute('aria-label','Hilfe');
 dialog.innerHTML='<div class="help-head"><h2>Hilfe <small class="help-version"></small></h2><input type="search" class="help-search" placeholder="Suchen …" aria-label="Hilfe durchsuchen" autocomplete="off"><button type="button" class="help-close">Schließen</button></div><div class="help-body"><nav class="help-nav" aria-label="Kapitel"></nav><div class="help-content" tabindex="-1"></div></div>';
 document.body.append(dialog);
 {const st=document.createElement('style');st.textContent='.help-cards-sub{margin:-4px 0 14px;color:#66758a;font-size:.9rem}.help-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.help-card{border:1px solid #e3e8f0;border-radius:12px;padding:12px 14px;background:#fbfcfe}.help-card h4{margin:0 0 4px}.help-card p{margin:0;font-size:.9rem;line-height:1.45}.help-where{display:inline-block;margin-top:8px;font-size:.78rem;color:#2f5f9b;background:#eaf1fb;border-radius:6px;padding:2px 8px}/* 10.90: „Neu“ orange wie die Versions-Marken */button.help-nav-new:not(#_){color:#7a5216!important;background:#fff3e2!important;border:1px solid #efcf9c!important;font-weight:700}button.help-nav-new[aria-current=true]:not(#_){background:#f9dfb5!important;border-color:#e4b46a!important}.help-new{font-size:.7rem;font-weight:700;color:#7a5216;background:#fff3e2;border:1px solid #efcf9c;border-radius:6px;padding:0 6px;vertical-align:2px}';document.head.append(st)}
 const nav=dialog.querySelector('.help-nav'),content=dialog.querySelector('.help-content'),search=dialog.querySelector('.help-search');
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let active='start';
 const vnum=v=>{const t=String(v||''),n=/(\d+)\.(\d{3})(?!\d)/.exec(t);if(n)return Number(n[1])*1000+Number(n[2]);const m=/(\d+)\.(\d{1,2})/.exec(t);return m?Number(m[1])*100+Number(m[2]):0};
 /* 10.93: „Neu“ nur orange, solange neue Einträge noch nicht angesehen wurden */
 const NEWS_SEEN='classroom-help-news-seen-v1';
 const newestNews=()=>{const ch=C.find(c=>c.news);return Math.max(0,...(ch?.items||[]).map(it=>vnum(it[3])))};
 const newsUnseen=()=>{let v=0;try{v=Number(localStorage.getItem(NEWS_SEEN))||0}catch{}return newestNews()>v};
 const markNewsSeen=()=>{try{localStorage.setItem(NEWS_SEEN,String(newestNews()))}catch{}};
 function renderNav(){nav.innerHTML=C.map(ch=>`<button type="button" data-help-chapter="${ch.id}"${ch.news&&newsUnseen()?' class="help-nav-new"':''} aria-current="${ch.id===active&&!search.value.trim()}">${esc(ch.title)}</button>`).join('')}
 function renderChapter(id){active=id;const ch=C.find(c=>c.id===id)||C[0];if(ch.setup){const on=untOn();const sp=spOn();content.innerHTML='<h3>App einrichten</h3><p class="help-cards-sub">Gilt für dieses Gerät und kommt mit ins Backup. Ausblenden löscht nichts – Einschalten zeigt alles wie vorher. „Noten“ ist immer da.</p><label class="help-sw"><span><b>Rubrik „Sitzplan“</b><small>Sitzpläne, Zufallsgruppen und Notizen am Platz.</small></span><input type="checkbox" data-spl'+(sp?' checked':'')+'><i aria-hidden="true"></i></label><label class="help-sw" style="margin-top:10px"><span><b>Rubrik „Unterricht“</b><small>Einheiten, Material, Lerneinheiten fürs iPad und Lernordner.</small></span><input type="checkbox" data-unt'+(on?' checked':'')+'><i aria-hidden="true"></i></label><p class="help-cards-sub" style="margin-top:12px">Latein: Die Lernkontrolle (Vokabel-, Grammatik- und Kombitests fürs iPad) erreichst du immer auch über das quadratische „+ Test“ auf der Testseite.</p>';content.querySelector('[data-unt]').onchange=e=>setUnt(e.target.checked);content.querySelector('[data-spl]').onchange=e=>{try{localStorage.setItem('classroom-sitzplan-on-v1',e.target.checked?'1':'0')}catch{}untApply()};renderNav();return}if(ch.news&&newsUnseen()){markNewsSeen();setTimeout(()=>{try{renderNav()}catch{}},0)}content.innerHTML=ch.cards?`<h3>${esc(ch.title)}</h3><p class="help-cards-sub">${ch.news?'Die letzten zehn neuen Funktionen – die neueste steht oben.':'Kleine Helfer, die man leicht übersieht – mit dem Weg dorthin.'}</p><div class="help-cards">`+ch.items.slice(0,ch.news?10:undefined).map(([h,t,w,n])=>`<div class="help-card${ch.news&&n&&window.classroomHelpNewSince&&vnum(n)>window.classroomHelpNewSince?' help-card-fresh':''}"><h4>${ch.news&&n&&window.classroomHelpNewSince&&vnum(n)>window.classroomHelpNewSince?'<span class="help-fresh">Neu für dich</span> ':''}${n&&ch.news?`<span class="help-new" title="Version ${esc(n)}">v${esc(n)}</span> `:''}${esc(h)}</h4><p>${esc(t)}</p>${w?`<span class="help-where">${esc(w)}</span>`:''}</div>`).join('')+'</div>':`<h3>${esc(ch.title)}</h3>`+ch.items.map(([h,t])=>`<section><h4>${esc(h)}</h4><p>${esc(t)}</p></section>`).join('');content.scrollTop=0;renderNav()}
 function renderSearch(q){
  const words=q.toLowerCase().split(/\s+/).filter(Boolean),hits=[];
  for(const ch of C)for(const [h,t] of ch.items){const hay=(h+' '+t).toLowerCase();if(words.every(w=>hay.includes(w)))hits.push([ch.title,h,t])}
  const mark=s=>{let out=esc(s);for(const w of words)out=out.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>');return out};
  content.innerHTML=`<h3>Suche: „${esc(q)}“</h3>`+(hits.length?hits.map(([c,h,t])=>`<section><div class="help-chapter-tag">${esc(c)}</div><h4>${mark(h)}</h4><p>${mark(t)}</p></section>`).join(''):'<p class="help-empty">Nichts gefunden. Versuche ein anderes Wort.</p>');renderNav();
 }
 nav.onclick=e=>{const b=e.target.closest('[data-help-chapter]');if(!b)return;search.value='';renderChapter(b.dataset.helpChapter)};
 search.oninput=()=>{const q=search.value.trim();q?renderSearch(q):renderChapter(active)};
 dialog.querySelector('.help-close').onclick=()=>dialog.close();/* 9.10: das frühere Wegwischen (8.23) ist entfallen – Hilfe ist auf dem iPhone eine normale Seite */
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 // Esc: zuerst die Suche leeren, beim zweiten Mal schließen.
 dialog.addEventListener('keydown',e=>{if(e.key!=='Escape')return;e.preventDefault();if(search.value){search.value='';renderChapter(active)}else dialog.close()});
 function openHelp(chapter){{const v=document.querySelector('[data-app-version]')?.textContent?.trim();const hv=dialog.querySelector('.help-version');if(hv)hv.textContent=v?'Version '+v:''}{/* 8.22: iPhone – App-Name, Version und Untertitel oben im Hilfefenster (die Kopfzeile zeigt sie dort nicht) */const head=dialog.querySelector('.help-head');let br=head?.querySelector('.help-brand');if(head&&!br){br=document.createElement('div');br.className='help-brand';const img=document.querySelector('.app-header .brand-mark img');br.innerHTML=(img?'<img alt="" src="'+img.getAttribute('src')+'">':'')+'<div><b>Classroom-Manager <span data-app-version-copy data-app-version-help></span></b><small></small></div>';head.prepend(br)}if(br){const v=(document.querySelector('.app-header [data-app-version]')||document.querySelector('[data-app-version]'))?.textContent?.trim().replace(',','.')||'';br.querySelector('b span').textContent=v;br.querySelector('small').textContent=document.querySelector('.app-header .brand p')?.textContent||'Die lokale Unterrichts- & Notenverwaltung'}}const view=document.querySelector('[data-view][aria-selected="true"]')?.dataset.view;search.value='';/* 8.42: Startkapitel – beim allerersten Öffnen „Erste Schritte“, auf dem iPhone „Auf dem iPhone“, sonst passend zur Ansicht */let first=false;try{first=!localStorage.getItem('classroom-help-seen-v1');localStorage.setItem('classroom-help-seen-v1','1')}catch{}const phone=document.documentElement.classList.contains('is-phone');renderChapter(typeof chapter==='string'?chapter:first?'start':phone?'iphone':view==='noten'?'noten':view==='sitzplan'?'sitzplan':view==='unterricht'?'unterricht':'start');/* 9.01: iPhone – als Seite (nicht modal), die Leiste unten bleibt bedienbar */if(phone){/* 11.61: eine offene Stundenplan-Seite verdeckte die Hilfe (z. B. bei „Was ist neu?“) – sie wird geschlossen wie beim Tab „Hilfe“ */document.querySelector('.tt-sheet')?.remove();if(dialog.open&&dialog.classList.contains('cm-nonmodal'))return;if(dialog.open)dialog.close();dialog.classList.add('cm-nonmodal');dialog.show()}else{dialog.classList.remove('cm-nonmodal');dialog.showModal()};content.focus()}
 window.classroomOpenHelp=openHelp;
 /* 12.84: Rubrik „Unterricht“ ein-/ausblenden (Hilfe › App einrichten) – ausgeblendet nur „Sitzplan“ und „Noten“ */
 function untOn(){try{return localStorage.getItem('classroom-unterricht-on-v1')!=='0'}catch{return true}}
 function spOn(){try{return localStorage.getItem('classroom-sitzplan-on-v1')!=='0'}catch{return true}}
 function untApply(){const off=!untOn(),sOff=!spOn(),H=document.documentElement;H.classList.toggle('cm-no-unt',off);H.classList.toggle('cm-no-spl',sOff);H.classList.toggle('cm-only-noten',off&&sOff);const sel=['unterricht','sitzplan'].find(v=>document.getElementById('tab-'+v)?.getAttribute('aria-selected')==='true');if((sel==='unterricht'&&off)||(sel==='sitzplan'&&sOff))document.getElementById('tab-noten')?.click()}
 window.classroomApplyModules=untApply;
 /* ausgeblendete Rubrik auch nicht über Umwege (Stundenplan, Pins …) öffnen – stattdessen „Noten“ */
 document.addEventListener('click',e=>{const t=e.target.closest?.('#tab-sitzplan,#tab-unterricht');if(!t)return;if((t.id==='tab-sitzplan'&&!spOn())||(t.id==='tab-unterricht'&&!untOn())){e.preventDefault();e.stopImmediatePropagation();document.getElementById('tab-noten')?.click()}},true);
 function setUnt(on){try{localStorage.setItem('classroom-unterricht-on-v1',on?'1':'0')}catch{}untApply()}
 window.classroomUnterrichtOn=untOn;
 {const st=document.createElement('style');st.textContent='html.cm-no-unt #tab-unterricht,html.cm-no-unt .phone-tabbar [data-ph=unterricht],html.cm-no-spl #tab-sitzplan,html.cm-no-spl .phone-tabbar [data-ph=sitzplan],html.cm-only-noten .app-header .module-tabs{display:none!important}html.cm-only-noten:not(.is-phone) .app-header>.classroom-global-actions{margin-left:auto!important;grid-column:3;justify-self:end}.help-sw{display:flex;align-items:center;gap:14px;border:1px solid #e3e8f0;border-radius:12px;padding:12px 14px;background:#fbfcfe;cursor:pointer}.help-sw>span{flex:1}.help-sw b{display:block}.help-sw small{display:block;color:#66758a;font-size:.88rem;margin-top:2px;line-height:1.4}.help-sw input{position:absolute;opacity:0;width:1px;height:1px}.help-sw i{flex:none;width:46px;height:28px;border-radius:14px;background:#cfd7e3;position:relative;transition:background .15s}.help-sw i::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #0003;transition:left .15s}.help-sw input:checked+i{background:#2f5f9b}.help-sw input:checked+i::after{left:21px}.help-sw input:focus-visible+i{outline:3px solid #8ba9d1;outline-offset:2px}';document.head.append(st)}
 untApply();setTimeout(untApply,600);
 const button=document.createElement('button');button.type='button';button.className='classroom-help-button';button.textContent='?';button.title='Hilfe';button.setAttribute('aria-label','Hilfe öffnen');button.onclick=openHelp;
 /* 11.07: nur nach dem Einsetzen neu vermessen (vorher bei jeder Änderung der Kopfleiste) */function place(){const actions=document.querySelector('.classroom-global-actions');if(actions&&actions.firstElementChild!==button){actions.prepend(button);square()}}
 // Quadratisch und so hoch wie „Backup“.
 function square(){const phone=matchMedia('(max-width:540px) and (orientation:portrait)').matches,text='?';if(button.textContent!==text)button.textContent=text;const h=document.getElementById('classroomBackupButton')?.offsetHeight,w=phone||!h?'':h+'px';if(button.style.width!==w)button.style.width=w}
 addEventListener('resize',square);requestAnimationFrame(square);
 place();new MutationObserver(place).observe(document.querySelector('.app-header')||document.body,{childList:true,subtree:true});
 const style=document.createElement('style');style.textContent=
  '.classroom-global-actions>.classroom-help-button{align-self:stretch;flex:none;min-width:0;padding:0!important;font-weight:700!important;font-size:1rem!important}'
  +'.classroom-beamer-active .classroom-help-button{display:none!important}'
  +'.classroom-help{width:min(860px,calc(100vw - 24px));height:min(640px,calc(100dvh - 32px));padding:0;border:1px solid #dce3ef;border-radius:18px;color:#243247;background:#fff;box-shadow:0 18px 60px #1c2b4630;overflow:hidden}'
  +'.classroom-help[open]{display:flex;flex-direction:column}.classroom-help::backdrop{background:#1c2b4638}'
  +'.help-head{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid #e6ebf3}'
  +'.help-head h2{margin:0;font-size:1.25rem;flex:none}.help-head .help-version{font-size:.75rem;font-weight:500;color:#8a97aa;margin-left:6px}'
  +'.help-search{flex:1;min-width:0;height:36px;box-sizing:border-box;padding:0 12px;border:1px solid #cbd6e5;border-radius:9px;font:inherit;font-size:.95rem;color:#243247;background:#fff}'
  +'.help-close{flex:none;margin-left:auto;height:36px;padding:0 14px;border:1px solid #cbd6e5;border-radius:9px;background:#fff;color:var(--primary,#2f5f9b);font:inherit;font-size:.9rem;font-weight:600;cursor:pointer}'
  +'.help-body{display:flex;flex:1;min-height:0}'
  +'.help-nav{flex:none;width:210px;padding:12px;border-right:1px solid #e6ebf3;background:#f8fafd;overflow:auto;display:flex;flex-direction:column;gap:4px}'
  +'.help-nav button{text-align:left;padding:9px 12px;border:0;border-radius:9px;background:none;color:#3c4b61;font:inherit;font-size:.92rem;cursor:pointer}'
  +'.help-nav button:hover{background:#eef2f8}.help-nav button[aria-current=true]{background:#fff;color:var(--primary,#2f5f9b);font-weight:650;box-shadow:0 1px 3px #25334914}'
  +'.help-content{flex:1;overflow:auto;padding:18px 26px 26px;outline:none}'
  +'.help-content h3{margin:0 0 12px;font-size:1.1rem}'
  +'.help-content section{padding:10px 0;border-bottom:1px solid #eef2f7}.help-content section:last-child{border-bottom:0}'
  +'.help-content h4{margin:0 0 4px;font-size:.95rem}.help-content p{margin:0;color:#4a5b73;font-size:.92rem;line-height:1.55;text-align:justify;hyphens:auto;-webkit-hyphens:auto}@media(max-width:400px){.help-content p{text-align:left}}'
  +'.help-content mark{background:#fff3b0;color:inherit;border-radius:3px;padding:0 1px}'
  +'.help-chapter-tag{font-size:.72rem;text-transform:uppercase;letter-spacing:.05em;color:#8a97aa;margin-bottom:2px}.help-empty{color:#66758a}'
  +'@media(max-width:640px){.help-body{flex-direction:column}.help-nav{width:auto;flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid #e6ebf3;padding:8px}.help-nav button{white-space:nowrap}.help-head{flex-wrap:wrap}.help-search{order:3;flex-basis:100%}.help-content{padding:14px 16px 20px}}'
  +'@media screen and (max-width:540px) and (orientation:portrait){.app-header .classroom-global-actions>.classroom-help-button{width:100%}}';
 document.head.append(style);
})();
/* 8.22: App-Name im Hilfefenster nur auf dem iPhone */
(()=>{const st=document.createElement('style');st.textContent=".help-brand{display:none}@media (max-width:540px) and (orientation:portrait),(max-height:500px) and (orientation:landscape) and (pointer:coarse){.help-brand{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 2px}.help-brand img{width:36px;height:36px;border-radius:9px;flex:none}.help-brand b{display:block;font-size:17px;color:#1e293b}.help-brand b span{font-weight:500;color:#8794a7;font-size:14px}.help-brand small{display:block;font-size:12.5px;color:#66758a}.help-head .help-version{display:none}}@media (max-width:540px) and (orientation:portrait),(max-height:500px) and (orientation:landscape) and (pointer:coarse){.classroom-help:not(#_){position:fixed;inset:auto 0 0 0;margin:0;width:100vw;max-width:100vw;height:92dvh;max-height:92dvh;border:0;border-radius:20px 20px 0 0;box-shadow:0 -12px 34px #1c2b4633;padding-bottom:env(safe-area-inset-bottom)}.help-head .help-close:not(#_){width:40px;height:40px;padding:0;border:0;background:none;font-size:0;color:#66758a}.help-head .help-close:not(#_)::before{content:'✕';font-size:17px}}";document.head.append(st)})();
/* 8.35: frische „Neu“-Einträge nach einem Update hervorheben */
(()=>{const st=document.createElement('style');st.textContent='.help-card.help-card-fresh{border-color:#9fd3b4!important;background:#f1faf4!important;box-shadow:0 0 0 2px #c9ecd6}.help-fresh{display:inline-block;margin-right:4px;padding:1px 7px;border-radius:999px;background:#1f7a45;color:#fff;font-size:.72em;font-weight:700;vertical-align:middle}';document.head.append(st)})();

/* 1.622: ✕ in der Hilfe – mittig zur Suchzeile, mit Abstand zum Suchfeld */
(()=>{const st=document.createElement('style');st.textContent='.classroom-help>.cm-x:not(#_):not(#__):not(#___){position:absolute!important;top:var(--hx-top,16px)!important;right:18px!important;margin:0!important;float:none!important;width:36px!important;height:36px!important}.classroom-help .help-head:not(#_){padding-right:70px!important}';document.head.append(st);
 new MutationObserver(()=>{const d=document.querySelector('dialog.classroom-help[open]'),h=d?.querySelector('.help-head'),q=h?.querySelector('input');if(!q)return;const t=q.getBoundingClientRect().top+q.offsetHeight/2-d.getBoundingClientRect().top-18;if(Math.abs((parseFloat(d.style.getPropertyValue('--hx-top'))||0)-t)>1)d.style.setProperty('--hx-top',Math.round(t)+'px')}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})})();
;

/* ==== global-undo.js ==== */
/* Shared undo journal: capture stored app data before user edits in either frame. */
(()=>{
 const journalKey='classroom-manager-undo-session-v2';
 const viewKey='classroom-manager-undo-view-v1';
 let resume=null;try{resume=JSON.parse(sessionStorage.getItem(viewKey)||'null');sessionStorage.removeItem(viewKey)}catch{}
 if(resume)window.addEventListener('load',()=>{
  const frame=document.getElementById('view-'+resume.view);
  const restoreScroll=()=>{try{const fb=frame.contentWindow.classroomFitBox?.();if(fb)fb.scrollTop=resume.y||0;else frame.contentWindow.scrollTo(resume.x||0,resume.y||0)}catch{}};
  frame?.addEventListener('load',()=>{restoreScroll();setTimeout(restoreScroll,350)});
  selectView(resume.view);restoreScroll();setTimeout(restoreScroll,500);
 },{once:true});
 const navigationKeys=new Set(['notenrechner-aktives-fach-v1','notenrechner-aktive-klassen-v1','sitzplan_aktuelle_klasse']);
 const relevant=key=>!navigationKeys.has(key)&&( key==='classroom-manager-common-v2'||key.startsWith('notenrechner-')||key.startsWith('sitzplan_')||key.startsWith('classroom-manager-linked-classes-'));
 const snapshot=()=>{const values={};for(const key of Object.keys(localStorage).filter(relevant).sort())values[key]=localStorage.getItem(key);return values};
 /* 15.30: Schritte speichern nur noch die Änderung (gleicher Anfang/Ende abgeschnitten) statt des ganzen Datenstands –
    vorher passte wegen der Größe oft nur 1 Schritt in den Speicher. Dazu: Verlauf (langer Druck / Rechtsklick) zum Zurückspringen über mehrere Schritte. */
 let history=[];try{history=JSON.parse(sessionStorage.getItem(journalKey)||'[]');if(!Array.isArray(history))history=[]}catch{}
 history=history.filter(h=>h&&h.v===2&&Array.isArray(h.d));
 let pending=null,pendingWhere=null,timer=null,restoring=false;
 const button=document.createElement('button');button.type='button';button.id='classroomUndoButton';button.className='cu-icon';button.setAttribute('aria-label','Rückgängig');button.textContent='Rückgängig';button.title='Letzte Änderung rückgängig machen · gedrückt halten: Verlauf';
 document.querySelector('.classroom-global-actions')?.prepend(button);
 function refresh(){button.disabled=!history.length&&!pending;button.setAttribute('aria-label','Letzte Änderung rückgängig machen')}
 function persist(){const sizes=history.map(h=>JSON.stringify(h).length);let total=sizes.reduce((a,b)=>a+b,0);while((total>1500000||history.length>60)&&history.length>1){history.shift();total-=sizes.shift()}const text=JSON.stringify(history);try{sessionStorage.setItem(journalKey,text)}catch{history=history.slice(-10);try{sessionStorage.setItem(journalKey,JSON.stringify(history))}catch{history=[];try{sessionStorage.removeItem(journalKey)}catch{}}}refresh()}
 /* Änderung eines Werts: gleicher Anfang p und gleiches Ende q bleiben weg, gemerkt werden nur die Mittelstücke vorher (o) und nachher (n) */
 function diff(k,a,b){if(a==null||b==null)return{k,o:a??null,n:b??null,w:1};let p=0;const m=Math.min(a.length,b.length);while(p<m&&a.charCodeAt(p)===b.charCodeAt(p))p++;let q=0;while(q<m-p&&a.charCodeAt(a.length-1-q)===b.charCodeAt(b.length-1-q))q++;return{k,p,q,o:a.slice(p,a.length-q),n:b.slice(p,b.length-q)}}
 function unapply(map,c){const cur=map[c.k]??null;if(c.w){if(cur!==c.n)return false;map[c.k]=c.o;return true}if(cur==null)return false;const end=cur.length-c.q;if(end<c.p||cur.slice(c.p,end)!==c.n)return false;map[c.k]=cur.slice(0,c.p)+c.o+cur.slice(end);return true}
 /* reine Ansichtswechsel (Seite, Auswahl, Scrollen, Aufklappen) sind kein Schritt */
 function isViewChange(c){const ctx=(c.ctx||'');return /"(?:current|active|selected|last|open|collapsed|expanded|fold|scroll|view|sort|filter|tab|page)[A-Za-z]*"\s*:\s*"?[^"{}\[\],]*$/i.test(ctx)&&!/[{}\[\]]/.test(c.o+c.n)}
 /* Ort der Änderung für den Verlauf: Bereich und die gewählten Reiter (Fach · Klasse · Seite), dazu die Zeile (Name) */
 function where(target){const view=document.querySelector('[data-view][aria-selected="true"]')?.dataset.view||'',names={sitzplan:'Sitzplan',unterricht:'Unterricht',noten:'Noten'};let parts=[],row='';
  try{const doc=document.getElementById('view-'+view)?.contentDocument;if(doc){parts=[...doc.querySelectorAll('[role=tab][aria-selected=true]')].filter(t=>t.offsetParent||t.getClientRects().length).map(t=>t.textContent.replace(/\s+/g,' ').trim()).filter(t=>t&&t.length<40);parts=parts.filter((t,i)=>parts.indexOf(t)===i).slice(0,5)}}catch{}
  try{const tr=target?.closest?.('tr');const c=tr&&[...tr.cells].map(x=>(x.querySelector('[data-student-name]')?.value||(x.querySelector('input,select')?'':x.textContent)||'').replace(/\s+/g,' ').trim()).find(t=>/[A-Za-zÄÖÜäöüß]{2}/.test(t));row=(c||'').slice(0,40)}catch{}
  return{a:names[view]||'',t:parts.join(' · '),r:row}}
 function finish(){clearTimeout(timer);if(!pending)return;const before=pending,wh=pendingWhere;pending=null;pendingWhere=null;const after=snapshot(),d=[];baseline=after;
  for(const key of new Set([...Object.keys(before),...Object.keys(after)]))if(before[key]!==after[key]){const c=diff(key,before[key],after[key]);if(!c.w){const v=before[key];c.ctx=v.slice(Math.max(0,c.p-60),c.p)}d.push(c)}
  if(d.length&&!d.every(isViewChange)){for(const c of d)delete c.ctx;history.push({v:2,t:Date.now(),w:wh||where(),d});persist()}else refresh()}
 function start(event){
  if(restoring||event.target?.closest?.('#classroomUndoButton,.cu-hist'))return;
  if(event.type==='keydown'&&!['Backspace','Delete','Enter'].includes(event.key))return;
  if(event.type==='pointerdown')finish();
  if(!pending){pending=snapshot();pendingWhere=null}if(!pendingWhere&&event.type!=='pointerdown')pendingWhere=where(event.target);clearTimeout(timer);timer=setTimeout(finish,700);
 }
 const watched=new WeakSet();
 function watch(win){try{if(win.__classroomUndoWatched){watched.add(win);return}win.__classroomUndoWatched=true;for(const name of ['pointerdown','input','change','paste','drop','keydown'])win.document.addEventListener(name,start,true);win.document.__classroomUndoDoc=true;watched.add(win)}catch{}}
 // Bei lokal geöffneter Datei (file://) ist kein direkter Frame-Zugriff möglich: Eingaben kommen per Nachricht.
 window.addEventListener('message',event=>{const msg=event.data;if(msg?.type!=='classroom:user-edit'||!event.source)return;let direct=false;try{direct=!!event.source.document.__classroomUndoDoc}catch{}if(direct)return;// Die Nachricht trifft erst nach der Speicherung ein; deshalb dient der zuletzt bekannte Stand als Ausgangspunkt.
  if(restoring)return;if(msg.kind==='keydown'&&!['Backspace','Delete','Enter'].includes(msg.key))return;if(msg.kind==='pointerdown')finish();if(!pending)pending=baseline||snapshot();clearTimeout(timer);timer=setTimeout(finish,700)});
 let baseline=null;window.addEventListener('load',()=>setTimeout(()=>{if(!pending)baseline=snapshot()},1500));
 watch(window);for(const frame of document.querySelectorAll('iframe')){frame.addEventListener('load',()=>watch(frame.contentWindow));watch(frame.contentWindow)}
 // Include asynchronous roster synchronization in the same undo step.
 window.addEventListener('message',()=>{if(pending){clearTimeout(timer);timer=setTimeout(finish,700)}});
 /* n Schritte zurück – alle in einem Rutsch, dann einmal neu laden */
 function undo(n){finish();n=Math.min(n,history.length);if(!n)return;restoring=true;button.disabled=true;closeHist();
  const current=snapshot(),map={...current};let done=0;
  for(let i=0;i<n;i++){const step=history[history.length-1-i];const trial={...map};let ok=true;for(const c of [...step.d].reverse())if(!unapply(trial,c)){ok=false;break}if(!ok)break;Object.assign(map,trial);done++}
  if(!done){restoring=false;refresh();alert('Diese Änderung lässt sich nicht mehr rückgängig machen, weil sich die Daten inzwischen anders geändert haben.');return}
  try{for(const key of Object.keys(map))if(map[key]!==current[key]){if(map[key]==null)localStorage.removeItem(key);else localStorage.setItem(key,map[key])}history.splice(history.length-done,done);persist();
   if(done<n)alert(done+' von '+n+' Schritten rückgängig gemacht – weiter zurück geht es nicht, weil sich die Daten dazwischen anders geändert haben.');
   const view=document.querySelector('[data-view][aria-selected="true"]')?.dataset.view||'noten',win=document.getElementById('view-'+view)?.contentWindow;let x=0,y=0;try{const fb=win?.classroomFitBox?.();x=win?.scrollX||0;y=fb?fb.scrollTop:(win?.scrollY||0)}catch{}sessionStorage.setItem(viewKey,JSON.stringify({view,x,y}));location.reload()}
  catch(error){for(const key of Object.keys(snapshot()))if(!(key in current))localStorage.removeItem(key);for(const [key,value] of Object.entries(current))localStorage.setItem(key,value);restoring=false;persist();alert('Die Änderung konnte nicht rückgängig gemacht werden.')}}
 /* Verlauf */
 let hist=null,lpT=null,lpFired=false;
 const tm=t=>{const d=new Date(t),n=new Date();const hm=d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});return d.toDateString()===n.toDateString()?hm:d.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'})+' '+hm};
 const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const short=t=>{let a=t.split(' · ').map(x=>x.replace(/^Klasse\s+/,'').replace(/^(\d)\. Quartal$/,'Q$1'));if(a.some(x=>/^Q\d$/.test(x)))a=a.filter(x=>!/Halbjahr$/.test(x));return a.join(' · ')};
 function closeHist(){hist?.remove();hist=null}
 function openHist(){finish();closeHist();if(!history.length)return;hist=document.createElement('div');hist.className='cu-hist';hist.setAttribute('role','dialog');hist.setAttribute('aria-label','Verlauf');
  const items=[...history].reverse();
  hist.innerHTML='<div class="cu-hh"><b>Verlauf</b><span>Antippen springt bis vor diese Änderung zurück</span><button type="button" class="cu-hx" aria-label="Schließen" title="Schließen">✕</button></div><ol class="cu-hl">'+items.map((h,i)=>'<li><button type="button" data-n="'+(i+1)+'"><span class="cu-ht">'+esc(tm(h.t))+'</span><span class="cu-hw"><b>'+esc(h.w?.a||'Änderung')+(h.w?.r?' · '+esc(h.w.r):'')+'</b><small>'+esc(short(h.w?.t||''))+'</small></span><span class="cu-hn">'+(i+1)+(i?' Schritte':' Schritt')+'</span></button></li>').join('')+'</ol>';
  document.body.append(hist);const r=button.getBoundingClientRect(),w=Math.min(380,innerWidth-16);hist.style.width=w+'px';hist.style.top=Math.round(r.bottom+8)+'px';hist.style.left=Math.round(Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)))+'px';
  hist.addEventListener('click',e=>{if(e.target.closest('.cu-hx')){closeHist();return}const b=e.target.closest('[data-n]');if(b)undo(+b.dataset.n)});
  hist.addEventListener('pointerover',e=>{const b=e.target.closest('[data-n]');const n=b?+b.dataset.n:0;hist.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('cu-on',+x.dataset.n<=n))});
  hist.addEventListener('pointerleave',()=>hist.querySelectorAll('.cu-on').forEach(x=>x.classList.remove('cu-on')))}
 document.addEventListener('pointerdown',e=>{if(hist&&!e.target.closest('.cu-hist,#classroomUndoButton'))closeHist()},true);
 document.addEventListener('keydown',e=>{if(hist&&e.key==='Escape')closeHist()});
 button.addEventListener('pointerdown',e=>{lpFired=false;clearTimeout(lpT);lpT=setTimeout(()=>{lpFired=true;openHist()},500)});
 for(const ev of ['pointerup','pointerleave','pointercancel'])button.addEventListener(ev,()=>clearTimeout(lpT));
 button.addEventListener('contextmenu',e=>{e.preventDefault();clearTimeout(lpT);if(!lpFired)openHist();lpFired=true});
 button.addEventListener('click',e=>{if(lpFired){lpFired=false;return}if(hist){closeHist();return}undo(1)});
 window.classroomUndoHistory=()=>history;
 const cs=document.createElement('style');cs.textContent='.cu-hist{position:fixed;z-index:2147483000;max-height:min(70vh,460px);display:flex;flex-direction:column;background:#fff;border:1px solid #d9e1ec;border-radius:14px;box-shadow:0 12px 32px #1b2b4433;font-size:14px;color:#243247;overflow:hidden}.cu-hh{display:grid;grid-template-columns:1fr auto;gap:0 8px;padding:12px 12px 8px 14px;border-bottom:1px solid #edf1f6}.cu-hh b{font-size:15px}.cu-hh span{grid-column:1;color:#66758a;font-size:12.5px}.cu-hx{grid-row:1/3;grid-column:2;align-self:start;width:30px;height:30px;border:0;border-radius:8px;background:transparent;color:#66758a;font-size:16px;cursor:pointer}.cu-hl{list-style:none;margin:0;padding:6px;overflow:auto}.cu-hl button{width:100%;display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;text-align:left;padding:8px 8px;border:0;border-radius:9px;background:transparent;font:inherit;color:inherit;cursor:pointer}.cu-hl button:hover,.cu-hl button.cu-on{background:#fff4e8}.cu-ht{font-variant-numeric:tabular-nums;color:#2f5f9b;font-weight:700}.cu-hw{min-width:0;display:flex;flex-direction:column}.cu-hw b{font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cu-hw small{color:#66758a;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cu-hn{font-size:12px;color:#a56522;font-weight:650;white-space:nowrap}';document.head.append(cs);
 refresh();
})();

/* 10.41: Rückgängig als Pfeil-Symbol (wie am iPhone) */
(()=>{const svg="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M9 14 4 9l5-5%27/%3E%3Cpath d=%27M4 9h10.5a5.5 5.5 0 0 1 0 11H11%27/%3E%3C/svg%3E";
 const st=document.createElement('style');st.textContent='#classroomUndoButton.cu-icon:not(#_):not(#__){display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:42px;min-width:42px;padding:0!important;font-size:0!important;line-height:0!important;letter-spacing:0;flex:none}#classroomUndoButton.cu-icon::before{flex:none;content:"";display:block;width:20px;height:20px;background:currentColor;-webkit-mask:url("'+svg+'") center/contain no-repeat;mask:url("'+svg+'") center/contain no-repeat}';document.head.append(st)})();
;

/* ==== index.html (eingebettet) ==== */
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);
;

/* ==== theme.js ==== */
(()=>{
 const key='classroom-manager-theme-v1';
 const palettes={blue:{label:'Blau',accent:'#2f5f9b',dark:'#244c80',bg:'#f6f8fc',pale:'#eaf0fa',tabs:'#e7edf6',line:'#dce3ef',border:'#a8bdd8',ink:'#243247',muted:'#66758a'},green:{label:'Grün',accent:'#146f5b',dark:'#105846',bg:'#f3f6f2',pale:'#e7f1ec',tabs:'#e5ebe6',line:'#dce4df',border:'#9fbdaf',ink:'#24312d',muted:'#697873'},orange:{label:'Orange',accent:'#ad6229',dark:'#8d4d20',bg:'#fcf8f4',pale:'#f8eddf',tabs:'#f2e8dd',line:'#eadfd3',border:'#d4b18d',ink:'#3b3027',muted:'#827365'}};
 Object.assign(palettes,{
 lavender:{label:'Lavendel',accent:'#6b66a6',dark:'#514d83',bg:'#f8f7fc',pale:'#eeecfa',tabs:'#e9e6f5',line:'#dfdced',border:'#b5afd6',ink:'#302e43',muted:'#77738e'},
 grey:{label:'Grau',accent:'#58616d',dark:'#424a55',bg:'#f7f8f9',pale:'#eceff2',tabs:'#e7eaee',line:'#dce0e5',border:'#b1bac5',ink:'#293039',muted:'#69737e'},
 yellow:{label:'Gelb',accent:'#826411',dark:'#664e0b',bg:'#fcfbf3',pale:'#f8f0cb',tabs:'#f1ebd2',line:'#e7e1c7',border:'#c7b66e',ink:'#373222',muted:'#787055'},
 purple:{label:'Lila',accent:'#76529a',dark:'#5d3e7e',bg:'#f9f6fc',pale:'#f0e9f8',tabs:'#ece5f2',line:'#e3dbea',border:'#bba5d1',ink:'#332b40',muted:'#796c87'},
 teal:{label:'Petrol',accent:'#286d78',dark:'#1e545e',bg:'#f3f9fa',pale:'#e3f0f2',tabs:'#e0ecef',line:'#d5e4e7',border:'#94b8bf',ink:'#24383d',muted:'#617d83'},
 rose:{label:'Rosé',accent:'#9b5270',dark:'#7e3e59',bg:'#fcf6f8',pale:'#f7e7ee',tabs:'#f1e3e9',line:'#ead9e1',border:'#cfa1b5',ink:'#402b34',muted:'#876d78'}
 });
 let current='blue';try{current=localStorage.getItem(key)||'blue'}catch{}if(!palettes[current])current='blue';
 let nx=0,originalCss=null,seen=new WeakSet(),txCss='',rootCss='',tx=null;
 /* 11.07: Stile nur einmal einlesen und umfärben; später eingefügte Stile werden nur noch angehängt (vorher bei jedem neuen Stil alles neu – kostete am iPhone ~1/5 der Startzeit) */
 const own=sheet=>/^classroomThemeStyle/.test(sheet.ownerNode?.id||'')||sheet.ownerNode?.hasAttribute?.('data-privacy');
 const cssOf=sheets=>sheets.map(sheet=>{seen.add(sheet.ownerNode||sheet);try{return [...sheet.cssRules].map(rule=>rule.cssText).join('\n')}catch{return ''}}).join('\n');
 function apply(name){
  if(!palettes[name])return;current=name;const p=palettes[name];
  if(originalCss===null){seen=new WeakSet();originalCss=cssOf([...document.styleSheets].filter(sheet=>!own(sheet)/* 8.21: Datenschutz-Zufallsfarben nicht einfrieren */))}
  const colors={'#2f5f9b':p.accent,'#244c80':p.dark,'#f6f8fc':p.bg,'#eaf0fa':p.pale,'#e7edf6':p.tabs,'#dce3ef':p.line,'#dce3df':p.line,'#a8bdd8':p.border,'#a8bfdc':p.border,'#b9cbe4':p.border,'#cbd6e5':p.line,'#d7e2f1':p.line,'#e4e8ee':p.tabs,'#e5edf9':p.pale,'#eef3fb':p.pale,'#f7f9fc':p.bg,'#f3f6fb':p.bg,'#243247':p.ink,'#24334b':p.ink,'#243247':p.ink,'#66758a':p.muted,'#405671':p.accent,'#8ba9d1':p.border,'#86acf0':p.border,'#bac9de':p.border,'#eaf1fb':p.pale,'#eef4fc':p.pale,'#d3e1f4':p.line,'#9fb8da':p.border,'#b9c6d8':p.border,'#8fb0dc':p.border,'#b9cde8':p.border,'#36557d':p.dark,'#d6dde8':p.line,'#e3e8f0':p.line,'#e6ebf3':p.line,'#edf1f6':p.line,'#f8fafd':p.bg,'#f6f8fc':p.bg,'#8794a7':p.muted,'#c5d3e6':p.border,'#e9edf3':p.tabs,'#abc1df':p.border};
  const expanded={};for(const [from,to] of Object.entries(colors)){expanded[from]=to;expanded[from+'20']=to+'20';expanded[from+'30']=to+'30';expanded[from+'55']=to+'55'}
  let style=document.getElementById('classroomThemeStyle');if(!style){style=document.createElement('style');style.id='classroomThemeStyle';document.head.append(style)}
  tx=css=>css.replace(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/gi,(match,r,g,b)=>{const hex='#'+[r,g,b].map(value=>Number(value).toString(16).padStart(2,'0')).join('');return expanded[hex]||match}).replace(/#[\da-f]{3,8}\b/gi,color=>expanded[color.toLowerCase()]||color);rootCss=`\n:root{--green:${p.accent};--primary:${p.accent};--primary-hover:${p.dark};--primary-color:${p.accent};--bg:${p.bg};--bg-color:${p.bg};--pale:${p.pale};--line:${p.line};--border-color:${p.line};--ink:${p.ink};--text-main:${p.ink};--muted:${p.muted}}`;
  txCss=tx(originalCss);style.textContent=txCss+rootCss;document.querySelectorAll('style[id^=classroomThemeStyleX]').forEach(x=>x.remove());
  if(style.nextElementSibling)document.head.append(style);document.documentElement.dataset.theme=name;
  document.querySelectorAll('[data-theme-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeChoice===name)));
 }
 apply(current);
 /* Später eingefügte Stile (z. B. aus Zusatzmodulen) ebenfalls umfärben, sonst bleiben blaue Flächen. */
 let restyle=0;new MutationObserver(ms=>{if(!ms.some(m=>[...m.addedNodes].some(n=>(n.tagName==='STYLE'&&!/^classroomThemeStyle/.test(n.id||''))||(n.tagName==='LINK'&&/stylesheet/.test(n.rel||'')))))return;cancelAnimationFrame(restyle);restyle=requestAnimationFrame(addNew)}).observe(document.head,{childList:true});
 function addNew(){if(!tx)return;const fresh=[...document.styleSheets].filter(sheet=>!own(sheet)&&!seen.has(sheet.ownerNode||sheet));if(!fresh.length)return keepLast();const freshNodes=new Set(fresh.map(x=>x.ownerNode));const css=cssOf(fresh);originalCss+='\n'+css;const add=tx(css);txCss+='\n'+add;/* eigener kleiner Stil statt das große Umfärbe-Blatt jedes Mal neu zu schreiben */const x=document.createElement('style');x.id='classroomThemeStyleX'+(++nx);x.textContent=add;document.head.append(x);keepLast(freshNodes)}
 /* Wird ein schon bekannter Stil ans Ende verschoben (z. B. beim Laden), die Umfärbungen wieder dahinter setzen */
 function keepLast(fresh){const main=document.getElementById('classroomThemeStyle');if(!main)return;let n=main.nextElementSibling,move=false;for(;n;n=n.nextElementSibling){if(!/^(STYLE|LINK)$/.test(n.tagName)||/^classroomThemeStyle/.test(n.id||'')||n.hasAttribute('data-privacy')||fresh?.has(n))continue;move=true;break}if(move)document.head.append(main,...document.querySelectorAll('style[id^=classroomThemeStyleX]'))}
 if(window===parent){
  const mark=document.querySelector('.brand-mark');
  if(mark){const button=document.createElement('button');button.type='button';button.className=mark.className;button.innerHTML=mark.innerHTML;button.setAttribute('aria-label','Farbgestaltung ändern');button.title='Farbgestaltung';mark.replaceWith(button);
   const dialog=document.createElement('dialog');dialog.className='classroom-dialog classroom-theme-dialog';dialog.innerHTML='<h2>Ein bisschen Farbe?</h2><p>Wähle deine Farbgestaltung.</p><div class="classroom-theme-choices"></div><div class="classroom-dialog-actions"><button type="button" data-theme-close>Schließen</button></div>';document.body.append(dialog);
   for(const [name,p] of Object.entries(palettes)){const choice=document.createElement('button');choice.type='button';choice.dataset.themeChoice=name;choice.setAttribute('aria-pressed',String(name===current));const swatch=document.createElement('span');swatch.className='classroom-theme-preview';swatch.setAttribute('aria-hidden','true');
   swatch.style.cssText=`--preview-bg:${p.bg};--preview-pale:${p.pale};--preview-tabs:${p.tabs};--preview-accent:${p.accent};--preview-line:${p.line};--preview-muted:${p.muted};`;
   swatch.innerHTML='<span class="theme-preview-header"><span class="theme-preview-logo"></span><span class="theme-preview-title"></span><span class="theme-preview-action"></span></span><span class="theme-preview-content"><span class="theme-preview-tabs"><i></i><i></i><i></i></span><span class="theme-preview-card"><span class="theme-preview-table-head"></span><span class="theme-preview-row"><i></i><i></i></span><span class="theme-preview-row"><i></i><i></i></span></span></span>';
   choice.append(swatch,document.createTextNode(p.label));choice.onclick=()=>{try{localStorage.setItem(key,name)}catch{}apply(name);for(const frame of document.querySelectorAll('iframe'))frame.contentWindow?.postMessage({type:'classroom:theme',theme:name},'*')};dialog.querySelector('.classroom-theme-choices').append(choice)}
   dialog.tabIndex=-1;dialog.style.outline='none';/* 1.616: Farbgestaltung als kleines Menü unter dem App-Symbol statt als Fenster */{const st=document.createElement('style');st.textContent='.cm-theme-menu{position:fixed;z-index:2147483000;width:336px;max-width:calc(100vw - 16px);box-sizing:border-box;background:#fff;border:1px solid #d5deea;border-radius:14px;box-shadow:0 14px 34px #1d2b4033;padding:12px 10px 10px;font:15px/1.3 -apple-system,system-ui,sans-serif}.cm-theme-menu h4{margin:0 0 8px 6px;font-size:11.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#7d8aa0}.cm-theme-menu .classroom-theme-choices{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:4px!important;margin:0!important}.cm-theme-menu .classroom-theme-choices>button{display:flex;flex-direction:column;align-items:center;gap:5px!important;border:0!important;background:none!important;border-radius:10px;padding:6px 4px 5px!important;font-size:12.5px;color:#46566c;font-weight:600;cursor:pointer;outline:none!important;min-height:0}.cm-theme-menu .classroom-theme-choices>button:hover{background:#eef3fa!important}.cm-theme-menu .classroom-theme-choices>button[aria-pressed=true]{background:#eef3fa!important;color:#1d2b40;box-shadow:inset 0 0 0 2px #2f5f9b}.cm-theme-menu .classroom-theme-preview{width:92px!important;zoom:.8;border-radius:6px}.cm-theme-menu .appearance-row{margin:0 4px 10px!important;font-size:13px}.cm-theme-menu .appearance-seg>button{height:28px!important;padding:0 9px!important;font-size:12.5px!important}';document.head.append(st);
   const menu=document.createElement('div');menu.className='cm-theme-menu';menu.hidden=true;menu.setAttribute('role','dialog');menu.setAttribute('aria-label','Farbgestaltung');menu.innerHTML='<h4>Farbgestaltung</h4>';menu.append(dialog.querySelector('.classroom-theme-choices'));document.body.append(menu);
   const close=()=>{menu.hidden=true;removeEventListener('pointerdown',off,true);removeEventListener('keydown',esc,true)},off=e=>{if(!menu.contains(e.target)&&!button.contains(e.target))close()},esc=e=>{if(e.key==='Escape')close()};
   menu.addEventListener('click',e=>{const c=e.target.closest('[data-theme-choice]');if(!c)return;for(const b of menu.querySelectorAll('[data-theme-choice]'))b.setAttribute('aria-pressed',String(b===c));setTimeout(close,120)});
   button.onclick=window.classroomThemeMenu=()=>{if(!menu.hidden){close();return}const ap=dialog.querySelector('.appearance-row');if(ap)menu.querySelector('h4').after(ap);const r=button.getBoundingClientRect();menu.hidden=false;menu.style.left=Math.max(8,Math.min(r.left,innerWidth-menu.offsetWidth-8))+'px';menu.style.top=(r.bottom+8)+'px';addEventListener('pointerdown',off,true);addEventListener('keydown',esc,true)}}
dialog.querySelector('[data-theme-close]').onclick=()=>dialog.close();dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
  }
  window.addEventListener('message',event=>{if(event.data?.type==='classroom:theme-ready'&&[...document.querySelectorAll('iframe')].some(frame=>frame.contentWindow===event.source))event.source.postMessage({type:'classroom:theme',theme:current},'*')});
 }else{
  window.addEventListener('message',event=>{if(event.source===parent&&event.data?.type==='classroom:theme')apply(event.data.theme)});
  parent.postMessage({type:'classroom:theme-ready'},'*');
 }
})();
/* 10.54: Fokusrahmen nur bei Tastaturbedienung – nach Klick/Tipp (auch wenn ein Menü den Fokus zurückgibt) kein dicker Rahmen */
(function(){try{const r=document.documentElement;addEventListener('pointerdown',()=>r.classList.add('cm-pointer'),true);addEventListener('keydown',e=>{if(e.key==='Tab'||/^Arrow/.test(e.key))r.classList.remove('cm-pointer')},true);const st=document.createElement('style');st.textContent='html.cm-pointer :is(button,a,[role=button],[role=menuitem],[role=radio],[role=tab],summary):focus-visible{outline:none!important}';(document.head||r).append(st)}catch{}})();

(()=>{const st=document.createElement('style');st.id='ui-unify-1068';st.textContent='/* 10.68: Vereinheitlichung der Bedienelemente (Übersicht „Knöpfe, Schalter und Auswahllisten“) *//* 1 – eckige Knöpfe: 10 px Ecken, blauer Rand */html body :is(.pi-icon,.classroom-plan-zoom>button,.classroom-privacy-button,.cr-bell,.classroom-help-button,.cu-icon,.spi-btn:not(.plan-assess-switch),.btn.btn-secondary,.mode-edit-btn,.classroom-beamer-button,.ew-btn,.exam-overview-back,.test-head-overview):not(.classroom-roll-split>*):not(#_):not(#__){border-radius:10px!important}html body :is(.pi-icon:not(.pi-danger),.classroom-plan-zoom>button,:is(.ng-badge,.test-defaults-badge,.exam-lock-banner)>button,.classroom-privacy-button,.cr-bell,.classroom-help-button,.cu-icon,#classroomBackupButton,.cb-split>button,.spi-btn:not([aria-pressed=true]):not(.plan-assess-switch),.btn.btn-secondary,.mode-edit-btn,.classroom-beamer-button,.cd-seg,.ew-btn:not(.ew-hot)):not(#_):not(#__){border-color:#a8bdd8!important}html body .cb-split>:first-child:not(#_):not(#__){border-radius:10px 0 0 10px!important}html body .cb-split>.cb-quick:not(:last-child):not(#_):not(#__){border-right-width:0!important}html body .cb-split>.cb-quick+.cb-quick:not(#_):not(#__){border-left:1px solid #a8bdd8!important}html body .cb-split>:last-child:not(#_):not(#__){border-radius:0 10px 10px 0!important}html body .classroom-roll-split>:first-child:not(#_):not(#__){border-radius:10px 0 0 10px!important}html body .classroom-roll-split>:last-child:not(#_):not(#__){border-radius:0 10px 10px 0!important}/* 2 – Löschen: weiß, roter Rand, rote Schrift */html body .classroom-history-delete:not(#_):not(#__){background:#fff!important;border-color:#efb4b4!important;color:#b42318!important}html body .classroom-history-delete:hover:not(#_):not(#__){background:#fdf3f2!important}/* 3 – Schalter in Leisten als Knopf mit „gedrückt“-Zustand (wie im Sitzplan) */html:not(.ph-lite) body .task-actions>label.task-tendency-toggle:not(#_):not(#__):not(#___){position:relative;gap:0!important;padding:0 14px!important;border-radius:10px!important;font-size:14.4px!important;font-weight:400!important;color:#2f5f9b}html:not(.ph-lite) body .task-actions>label.task-tendency-toggle input:not(#_):not(#__){position:absolute!important;inset:0;width:100%!important;height:100%!important;opacity:0;margin:0!important;cursor:pointer}html:not(.ph-lite) body .task-actions>label.task-tendency-toggle:has(input:checked):not(#_):not(#__):not(#___){background:#e8f0fb!important;border-color:#9bb6dc!important;font-weight:600!important}html:not(.ph-lite) body .task-actions>label.task-tendency-toggle:has(input:focus-visible){outline:3px solid #2f5f9b55;outline-offset:2px}/* 4 – Textknöpfe 40 px, Schrift 14,4 px */html body :is(.ng-badge,.test-defaults-badge,.exam-lock-banner)>button:not(#_):not(#__){box-sizing:border-box;height:40px!important;min-height:40px!important;border-radius:10px!important;font-size:14.4px!important}html body .ew-btn:not(#_):not(#__){font-size:14.4px!important}/* 5 – Umschalter (Segmente): einheitlich 14,4 px */html body :is(.mean-seg,.ps-seg,.so-sort,.vt-seg,.so-cseg)>button:not(#_):not(#__){font-size:14.4px!important;font-weight:400!important}html body :is(.mean-seg,.ps-seg)>button:is([aria-checked=true],[aria-pressed=true],.on,.active):not(#_):not(#__){font-weight:600!important}html body th .mean-seg>button:not(#_):not(#__){color:#243247}/* 6 – Auswahllisten in Leisten 40 px / 10 px */html body .ng-basis-row select:not(#_):not(#__){box-sizing:border-box;height:40px!important;border-radius:10px!important;font-size:14.4px!important;font-weight:400!important}html body select[aria-label="Gespeicherte Sitzpläne"]:not(#_):not(#__){border-radius:10px!important}/* 7 – kleine „−“-Knöpfe 30 px */html body button.task-remove:not(#_):not(#__){box-sizing:border-box;height:30px!important;min-height:30px!important}';(document.head||document.documentElement).append(st);/* nach allen anderen Stilen einhängen */addEventListener('load',()=>{try{document.head.append(st)}catch{}})})();
/* 10.76: Datenschutz-Auge – aktiv orange ausgefüllt, damit der Modus nicht vergessen wird */
(()=>{const st=document.createElement('style');st.id='privacy-eye-1076';st.textContent='html body .classroom-privacy-button.is-on:not(#_):not(#__):not(#___),html body .classroom-global-actions>.classroom-privacy-button.is-on:not(#_):not(#__):not(#___){background:#f59e0b!important;border:1px solid #d97f06!important;border-color:#d97f06!important;color:#fff!important;box-shadow:none!important;outline:0!important}html body .classroom-privacy-button.is-on:not(#_):not(#__):not(#___) svg{stroke:#fff!important;color:#fff!important}html body .classroom-privacy-button.is-on:not(#_):not(#__):not(#___):focus-visible{box-shadow:0 0 0 3px #fde7c2!important}';const add=()=>{if(!document.getElementById(st.id))(document.head||document.documentElement).append(st)};add();addEventListener('load',add)})();
;

/* ==== theme-icon.js ==== */
/* Easteregg: Das App-Symbol neben dem Titel übernimmt die gewählte Farbgestaltung –
   als kräftige, leuchtende Version der dezenten Farbe. Folgt jeder Änderung im Dialog „Farbgestaltung“ mit weichem Überblenden.
   Doppelklick aufs Symbol lässt es kurz hüpfen. */
(()=>{
 const template="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1024 1024\" width=\"1024\" height=\"1024\"><defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{b1}\"/><stop offset=\"0.55\" stop-color=\"{b2}\"/><stop offset=\"1\" stop-color=\"{b3}\"/></linearGradient><radialGradient id=\"glow\" cx=\"0.3\" cy=\"0.12\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#FFFFFF\" stop-opacity=\"0.35\"/><stop offset=\"1\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></radialGradient><linearGradient id=\"sheet\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\"1\" stop-color=\"#E4E9F0\"/></linearGradient><linearGradient id=\"card\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\"1\" stop-color=\"#EAF0F7\"/></linearGradient><linearGradient id=\"check\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"{c1}\"/><stop offset=\"1\" stop-color=\"{c2}\"/></linearGradient><filter id=\"drop\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"14\" stdDeviation=\"16\" flood-color=\"{sh}\" flood-opacity=\"0.35\"/></filter><filter id=\"dropSoft\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"150%\"><feDropShadow dx=\"0\" dy=\"8\" stdDeviation=\"10\" flood-color=\"{sh}\" flood-opacity=\"0.25\"/></filter><filter id=\"iconShadow\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"125%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"12\" flood-color=\"#000\" flood-opacity=\"0.28\"/></filter><clipPath id=\"sheetClip\"><rect x=\"236\" y=\"250\" width=\"440\" height=\"440\" rx=\"72\"/></clipPath></defs><g filter=\"url(#iconShadow)\"><rect x=\"100\" y=\"100\" width=\"824\" height=\"824\" rx=\"185\" fill=\"url(#bg)\"/><rect x=\"100\" y=\"100\" width=\"824\" height=\"824\" rx=\"185\" fill=\"url(#glow)\"/><rect x=\"101.5\" y=\"101.5\" width=\"821\" height=\"821\" rx=\"184\" fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.25\" stroke-width=\"3\"/></g><g filter=\"url(#dropSoft)\"><rect x=\"236\" y=\"250\" width=\"440\" height=\"440\" rx=\"72\" fill=\"url(#sheet)\"/></g><g clip-path=\"url(#sheetClip)\" stroke=\"#8D9AAB\" stroke-width=\"9\" stroke-linecap=\"round\"><path d=\"M346 250V690M456 250V690M566 250V690\"/><path d=\"M236 360H676M236 470H676M236 580H676\"/></g><rect x=\"236\" y=\"250\" width=\"440\" height=\"440\" rx=\"72\" fill=\"none\" stroke=\"#C6D0DC\" stroke-width=\"5\"/><g filter=\"url(#drop)\"><rect x=\"420\" y=\"420\" width=\"400\" height=\"400\" rx=\"78\" fill=\"url(#card)\"/></g><rect x=\"421.5\" y=\"421.5\" width=\"397\" height=\"397\" rx=\"76.5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\"/><path d=\"M514 628L590 704L728 548\" fill=\"none\" stroke=\"url(#check)\" stroke-width=\"56\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
 const colors={"blue": ["#2FC6FF", "#1A9BF0", "#0B6FD6", "#2A9BFF", "#0A63D1", "#06306B"], "green": ["#3EEAA8", "#16BE84", "#078C5F", "#22CC8C", "#06835A", "#04402C"], "orange": ["#FFB95A", "#FF8C22", "#E5600A", "#FF9B3D", "#D2560A", "#6B2A05"], "lavender": ["#B4AFFF", "#8D87F5", "#635DDB", "#948FFF", "#5650CC", "#2A2770"], "grey": ["#AEB9C6", "#808D9C", "#525E6C", "#8A98A8", "#4A5664", "#1E252D"], "yellow": ["#FFE45C", "#FFC61F", "#E6A000", "#F7BB0A", "#C78600", "#6B4A00"], "purple": ["#D08CFF", "#A852F2", "#7B22D1", "#B562FF", "#7420C9", "#3A0F66"], "teal": ["#35E6EE", "#14B5C4", "#088596", "#1CC4D3", "#077A8A", "#03404A"], "rose": ["#FF94BF", "#F45A94", "#D12E6C", "#FF639C", "#C72763", "#66102F"]};
 const keys=['b1','b2','b3','c1','c2','sh'];
 function url(theme){const c=colors[theme]||colors.blue;let s=template;keys.forEach((k,i)=>{s=s.split('{'+k+'}').join(c[i])});return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}
 let ready=false;
 const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Weiches Überblenden: Das alte Symbol liegt kurz als Kopie darüber und wird ausgeblendet.
 function crossfade(img,next){
  const mark=img.closest('.brand-mark');
  if(ready&&mark&&motion()){mark.querySelectorAll('.brand-mark-fade').forEach(n=>n.remove());const ghost=img.cloneNode();ghost.className='brand-mark-fade';ghost.removeAttribute('data-original-src');mark.append(ghost);
   requestAnimationFrame(()=>requestAnimationFrame(()=>ghost.classList.add('out')));setTimeout(()=>ghost.remove(),600)}
  img.setAttribute('src',next);
 }
 function update(){const theme=document.documentElement.dataset.theme||'blue';for(const img of document.querySelectorAll('.brand-mark img:not(.brand-mark-fade)')){img.dataset.originalSrc??=img.getAttribute('src');const next=theme==='blue'?img.dataset.originalSrc:url(theme);if(img.getAttribute('src')!==next)crossfade(img,next)}}
 update();ready=true;
 // Hüpfer per Doppelklick: Ein einfacher Klick öffnet weiterhin die Farbgestaltung (kurz verzögert, um den Doppelklick zu erkennen).
 let timer=0;
 function hop(mark){const img=mark.querySelector('img:not(.brand-mark-fade)');if(!img)return;img.classList.remove('brand-mark-hop');void img.offsetWidth;img.classList.add('brand-mark-hop');img.addEventListener('animationend',()=>img.classList.remove('brand-mark-hop'),{once:true})}
 window.addEventListener('click',e=>{
  const mark=e.target.closest?.('button.brand-mark');if(!mark||e.detail===0)return; // Tastatur: sofort öffnen
  e.stopImmediatePropagation();e.preventDefault();clearTimeout(timer);
  if(e.detail===1)timer=setTimeout(()=>{/* 1.616: Menü statt Fenster */if(window.classroomThemeMenu){window.classroomThemeMenu();return}const d=document.querySelector('.classroom-theme-dialog');if(d&&!d.open){d.showModal();d.tabIndex=-1;d.focus()}},260);
  else if(e.detail===2)hop(mark);
 },true);
 const style=document.createElement('style');style.textContent=
  '.brand-mark{position:relative}'
  +'.brand-mark .brand-mark-fade{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;opacity:1;transition:opacity .5s ease}'
  +'.brand-mark .brand-mark-fade.out{opacity:0}'
  +'@keyframes brandMarkHop{0%{transform:scale(1.18) translateY(0)}18%{transform:scale(1.24,1.12) translateY(0)}45%{transform:scale(1.14,1.24) translateY(-11px)}68%{transform:scale(1.18) translateY(0)}80%{transform:scale(1.25,1.11) translateY(0)}100%{transform:scale(1.18) translateY(0)}}'
  +'.brand-mark img.brand-mark-hop{animation:brandMarkHop .65s cubic-bezier(.3,.7,.4,1);transform-origin:50% 100%}'
  +'@media (prefers-reduced-motion:reduce){.brand-mark img.brand-mark-hop{animation-duration:.01s}.brand-mark .brand-mark-fade{transition:none}}';
 document.head.append(style);
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 // theme.js ersetzt das Symbol beim Start durch einen Button – danach erneut anwenden.
 new MutationObserver(update).observe(document.querySelector('.app-header')||document.body,{childList:true,subtree:true});
})();
;

/* ==== phone.js ==== */
/* iPhone-Ansicht (hochkant bis 540 px breit; quer bis 500 px hoch mit Leiste links): schmale Kopfzeile
   (Symbol · Auswahl · Datenschutz · Backup ⬇|⬆ · Rückgängig), Auswahlmenü als Blatt von unten,
   Leiste unten bzw. links (Unterricht · Noten · Aktuell · Hilfe). iPad und Mac bleiben unverändert.
   Die bestehenden Elemente werden nur umgehängt bzw. per CSS anders angeordnet; alle Funktionen bleiben dieselben. */
(()=>{
 if(window!==parent)return;
 const PHONE=matchMedia('(max-width:540px) and (orientation:portrait), (max-height:500px) and (pointer:coarse) and (orientation:landscape)');
 const icon={
  sitzplan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="4" width="7" height="6" rx="1.5"/><rect x="3" y="14" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/></svg>',
  noten:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',
  now:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  /* 11.51: iPad mit Stift (digitale Unterrichtsinhalte) */book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2.5" width="14" height="19" rx="2.5"/><path d="M21.9 3.4l.9.9-10.1 10.1-1.9.9.9-1.9z" stroke-width="1.6"/></svg>',
  help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/></svg>'};
 // Leiste unten
 const bar=document.createElement('nav');bar.className='phone-tabbar';bar.setAttribute('aria-label','Bereiche');
 bar.innerHTML='<button type="button" data-ph="sitzplan">'+icon.sitzplan+'<span>Sitzplan</span></button><button type="button" data-ph="unterricht">'+icon.book+'<span>Unterricht</span></button><button type="button" data-ph="noten">'+icon.noten+'<span>Noten</span></button><button type="button" data-ph="aktuell">'+icon.now+'<span>Stundenplan</span></button><button type="button" data-ph="hilfe">'+icon.help+'<span>Hilfe</span></button>';
 document.body.append(bar);
 bar.addEventListener('click',e=>{const b=e.target.closest('[data-ph]');if(!b)return;const t=b.dataset.ph;
  /* 9.01: „Aktuell“ und „Hilfe“ sind Seiten wie „Unterricht“ und „Noten“ – ein anderer Tab schließt sie */
  const page=overlay();if(page===t)return;if(page)closeOverlay();
  if(t==='noten'&&!page&&b.classList.contains('on')){try{classroomNotes.contentWindow.classroomCardsDetailClose?.()}catch{}return}
  if(t==='sitzplan'||t==='noten'||t==='unterricht')document.getElementById('tab-'+t)?.click();
  else if(t==='aktuell')window.classroomGoCurrent?.({strict:true});
  else if(t==='hilfe')window.classroomOpenHelp?.()});
 function overlay(){return document.querySelector('.tt-sheet')?'aktuell':document.querySelector('dialog.classroom-help[open]')?'hilfe':''}
 function closeOverlay(){document.querySelector('.tt-sheet')?.remove();const h=document.querySelector('dialog.classroom-help[open]');if(h)h.close()}
 function sync(){const page=overlay();for(const t of ['sitzplan','unterricht','noten']){const on=document.getElementById('tab-'+t)?.getAttribute('aria-selected')==='true';bar.querySelector('[data-ph="'+t+'"]').classList.toggle('on',on&&!page);if(t==='noten'){document.documentElement.classList.toggle('ph-noten',on);if(!on||page)document.documentElement.classList.remove('qs-land-top');else try{classroomNotes.contentWindow.classroomCardsLandAuto?.(true)}catch{}}}for(const t of ['aktuell','hilfe'])bar.querySelector('[data-ph="'+t+'"]').classList.toggle('on',page===t)}
 new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-selected','class','open']});new MutationObserver(sync).observe(document.body,{childList:true});
 // Auswahl in die Kopfzeile holen (nur iPhone), sonst an ihren Platz über den Managern zurück
 let home=null;
 function place(){const nav=document.querySelector('.compact-navigation'),header=document.querySelector('.app-header'),brand=header?.querySelector('.brand');if(!nav||!brand)return;
  if(PHONE.matches){if(!home){home=document.createComment('nav');nav.before(home)}if(nav.parentElement!==header)brand.after(nav)}
  else if(home&&nav.parentElement===header){home.before(nav)}
  document.documentElement.classList.toggle('is-phone',PHONE.matches);sync()}
 // Auswahl-Blatt nach unten wegwischen
 function swipeDown(getEl,close){let el=null,y0=null,dy=0;
  document.addEventListener('touchstart',e=>{el=getEl(e.target);if(!el||!PHONE.matches)return;const sc=e.target.closest('.compact-navigation-flyout');if(sc&&sc.scrollTop>0){el=null;return}y0=e.touches[0].clientY;dy=0},{passive:true});
  document.addEventListener('touchmove',e=>{if(!el||y0===null)return;dy=e.touches[0].clientY-y0;if(dy<=0){el.style.removeProperty('transform');return}if(e.cancelable)e.preventDefault();el.style.setProperty('transition','none','important');el.style.setProperty('transform','translateY('+dy+'px)','important')},{passive:false});
  document.addEventListener('touchend',()=>{if(!el||y0===null){el=null;return}const t=el,d=dy;el=null;y0=null;t.style.removeProperty('transition');if(d>70){t.style.setProperty('transition','transform .18s ease','important');t.style.setProperty('transform','translateY(100%)','important');setTimeout(()=>{close();t.style.removeProperty('transform');t.style.removeProperty('transition')},170)}else t.style.removeProperty('transform')});
 }
 swipeDown(t=>t.closest?.('.app-header>.compact-navigation.is-open .compact-navigation-flyout'),()=>{if(typeof navigationSetOpen==='function')navigationSetOpen(false);else document.querySelector('.compact-navigation-backdrop')?.click()});
 PHONE.addEventListener?.('change',place);
 const tryPlace=()=>{place();if(!document.querySelector('.compact-navigation'))setTimeout(tryPlace,300)};tryPlace();
 const st=document.createElement('style');st.textContent=
  '.phone-tabbar{display:none}'
  /* Mit viewport-fit=cover: Inhalt nicht unter Home-Balken oder Kamera-Aussparung (iPhone/iPad als App) */
  +'body{padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}'
  /* 10.31: iPad/Mac – Fenster dürfen bis 12 px über den Bildschirmrand reichen (Home-Balken-Abstand nicht doppelt) */
  +'@media (min-width:701px) and (min-height:501px){body{padding-bottom:0}}'
  +'@media (max-width:540px) and (orientation:portrait), (max-height:500px) and (pointer:coarse) and (orientation:landscape){'
  +'body:not(#_){padding-bottom:calc(64px + max(env(safe-area-inset-bottom),10px))}'
  +'.app-header:not(#_){position:relative;z-index:9450;display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:8px!important;padding:8px 12px!important}'
  +'.app-header .brand{flex:none!important;gap:0!important}.app-header .brand>div{display:none!important}.app-header .brand-mark{width:32px!important;height:32px!important}'
  +'.app-header>.module-tabs{display:none!important}'
  +'.app-header .classroom-global-actions:not(#_){display:flex!important;width:auto!important;flex:none!important;gap:0!important;margin:0!important}'
  +'.app-header .classroom-global-actions>*:not(#classroomUndoButton):not(.cb-split):not(.classroom-privacy-button){display:none!important}'
  /* 9.77: Reihenfolge wie am Mac – Auge, Glocke, Rückgängig, Backup */
/* Backup speichern ⬇ | wiederherstellen ⬆ als runde Doppel-Pille (breit genug zum Treffen), rundes Datenschutz- und Rückgängig-Symbol */
  +'.app-header .classroom-global-actions:not(#_){gap:5px!important;align-items:center;overflow:visible}'
  +'.app-header .cb-split:not(#_){order:2;display:inline-flex!important;flex:none!important;height:36px!important;width:auto!important;min-width:0!important;max-width:none!important;gap:0!important;border:1px solid #cbd6e5!important;border-radius:19px!important;overflow:hidden;background:#fff;box-shadow:none!important;margin:0!important;padding:0!important}'
  +'.app-header .cb-split #classroomBackupButton{display:none!important}'
  +'.app-header .cb-split .cb-quick:not(#_){position:relative;width:44px!important;min-width:44px!important;height:34px!important;min-height:34px!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:#fff!important;color:#2f5f9b!important;display:inline-flex;align-items:center;justify-content:center;box-shadow:none!important}'
  +'.app-header .cb-split .cb-quick+.cb-quick:not(#_){border-left:1px solid #e3e8f0!important}.app-header .cb-split .cb-quick svg{width:19px!important;height:19px!important}'
  +'.app-header .cb-split:has(#classroomBackupButton.backup-due) #classroomQuickBackup::after{content:"";position:absolute;top:3px;right:4px;width:8px;height:8px;border-radius:50%;background:#e39a3b;border:2px solid #fff}'
  +'.app-header #classroomUndoButton:not(#_){order:1;flex:none!important;box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;width:36px!important;min-width:36px!important;height:36px!important;min-height:36px!important;padding:0!important;margin:0!important;line-height:0!important;font-size:0!important;text-indent:0!important;border-radius:50%;border:1px solid #e9cfa5;background:#fffaf2;color:#b9771a}'
  +'.app-header #classroomUndoButton::before{content:"";display:block;width:20px;height:20px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M9 14 4 9l5-5%27/%3E%3Cpath d=%27M4 9h10.5a5.5 5.5 0 0 1 0 11H11%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27black%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M9 14 4 9l5-5%27/%3E%3Cpath d=%27M4 9h10.5a5.5 5.5 0 0 1 0 11H11%27/%3E%3C/svg%3E") center/contain no-repeat}'
  +'.app-header #classroomUndoButton::before{flex:none;margin:0;position:static!important;transform:translateX(-0.5px)}'
  +'.app-header #classroomUndoButton:disabled:not(#_){opacity:.45}'
  +'.app-header .classroom-privacy-button:not(#_){order:0;flex:none!important;box-sizing:border-box!important;display:inline-flex!important;align-items:center;justify-content:center;width:36px!important;min-width:36px!important;height:36px!important;min-height:36px!important;padding:0!important;margin:0!important;border:1px solid #cbd6e5!important;border-radius:50%!important;background:#fff!important;color:#2f5f9b!important;font-size:0!important}.app-header .classroom-privacy-button svg{width:19px!important;height:19px!important}'
  +'.app-header:not(#_){gap:6px!important;padding-left:10px!important;padding-right:10px!important}'
  /* Hochkant zeigt die Auswahl nur die Lerngruppe (ohne Fach); quer wie gehabt Fach · Klasse */
  +'@media (orientation:portrait){.app-header>.compact-navigation .compact-navigation-trail>.compact-navigation-chip:first-child:not(#_),.app-header>.compact-navigation .compact-navigation-trail>.compact-navigation-chip:first-child+.compact-navigation-separator:not(#_){display:none!important}}.app-header>.compact-navigation .compact-navigation-trail .compact-navigation-chip+.compact-navigation-separator+.compact-navigation-chip~*:not(#_){display:none!important}'
  +'.app-header>.compact-navigation:not(#_){flex:1 1 auto;min-width:0;margin:0!important;padding:0;border:0;background:transparent;box-shadow:none;position:static}'
  +'.app-header>.compact-navigation .compact-navigation-bar{min-height:38px;gap:0;padding:0 10px;border-radius:12px;background:#e7edf6;overflow:hidden;flex-direction:row}'
  +'.app-header>.compact-navigation .compact-navigation-arrow{order:2;flex:none;margin-left:4px;padding:0;color:#2f5f9b}.app-header>.compact-navigation .compact-navigation-arrow{width:28px;min-width:28px;height:28px;min-height:28px;border-radius:8px}.app-header>.compact-navigation .compact-navigation-arrow::after{width:8px;height:8px;left:9px;top:7px}.app-header>.compact-navigation.is-open .compact-navigation-arrow::after{top:11px}.app-header>.compact-navigation .compact-navigation-bar{padding:0 5px 0 10px}'
  +'.app-header>.compact-navigation .compact-navigation-trail{display:block;flex:1 1 auto;min-width:0;padding:0;background:transparent;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13.5px;line-height:38px;text-align:center}'
  +'.app-header>.compact-navigation .compact-navigation-chip{display:inline;padding:0;background:none;box-shadow:none;border:0;font:inherit;font-weight:650;color:#243247}'
  +'.app-header>.compact-navigation .compact-navigation-chip+.compact-navigation-separator+.compact-navigation-chip~.compact-navigation-chip{font-weight:500;color:#66758a}'
  +'.app-header>.compact-navigation .compact-navigation-separator{display:inline;width:auto;height:auto;margin:0;background:none;border:0;transform:none}'
  +'.app-header>.compact-navigation .compact-navigation-separator::before{content:" · ";color:#8794a7}.app-header>.compact-navigation .compact-navigation-separator::after{display:none}'
  +'.app-header>.compact-navigation .compact-navigation-flyout{position:fixed;left:0;right:0;top:auto;bottom:0;max-height:78dvh;overflow:auto;z-index:9500;margin:0;padding:26px 16px calc(20px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0;background:#fff;box-shadow:0 -12px 34px #1c2b4633;transform:translateY(16px)}'
  +'.app-header>.compact-navigation.is-open .compact-navigation-flyout{transform:translateY(0)}'
  +'.app-header>.compact-navigation .compact-navigation-flyout::before{content:"";position:absolute;top:9px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:3px;background:#cbd6e5}'
  +'.app-header>.compact-navigation .compact-navigation-row{gap:8px;margin:0 0 12px}'
  +'.compact-navigation-backdrop:not([hidden]){position:fixed;inset:0;z-index:9400;background:#1c2b4645}'
  +'.phone-tabbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9000;justify-content:space-around;padding:6px calc(18px + env(safe-area-inset-right)) max(env(safe-area-inset-bottom),10px) calc(18px + env(safe-area-inset-left));background:#fffffff2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid #e3e8f0}'
  +'.phone-tabbar button{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:54px;padding:5px 0 4px;border:0;background:none;color:#8794a7;font:inherit;font-size:10.5px;font-weight:600;cursor:pointer}'
  +'.phone-tabbar button svg{width:24px;height:24px}.phone-tabbar button.on{color:#2f5f9b;font-weight:750}'
  +''
  +'.app-header>.compact-navigation .school-year{display:none}'
  +'.classroom-update-banner,.classroom-restore-banner,.classroom-storage-warning{margin:8px 10px 0}'
  +'.classroom-beamer-active .phone-tabbar{display:none}'
  +'}'
  /* Schlanker Noten-Manager (iPhone hochkant und quer): im Auswahl-Blatt nur Fach und Klasse */
  +'@media (max-width:540px) and (orientation:portrait),(max-height:500px) and (pointer:coarse) and (orientation:landscape){html.ph-noten .app-header>.compact-navigation .compact-navigation-trail .compact-navigation-chip+.compact-navigation-separator+.compact-navigation-chip~*{display:none}html.ph-noten .app-header>.compact-navigation :is(.half-year-picker,.exam-picker){display:none}html .app-header>.compact-navigation :is(.rename-row-button,.add-subject-button){display:none!important}html.ph-noten .app-header>.compact-navigation .compact-navigation-flyout::after{content:"Eintragen: mündliche Noten, fehlende Hausaufgaben und fehlendes Material im Bereich „Sitzplan“. Tests, Klassenarbeiten, neue Seiten und Schülerlisten am Mac oder iPad.";display:block;margin-top:14px;padding:10px 12px;border-radius:12px;background:#f7f9fc;color:#66758a;font-size:12.5px;line-height:1.45}}'
  /* iPhone quer: Leiste als schmale Spalte am linken Rand, Inhalt daneben */
  +'@media (max-height:500px) and (pointer:coarse) and (orientation:landscape){'
  +'body:not(#_){padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) calc(68px + env(safe-area-inset-left))}'
  +'.phone-tabbar:not(#_){top:0;bottom:0;right:auto;width:calc(68px + env(safe-area-inset-left));box-sizing:border-box;flex-direction:column;justify-content:center;gap:4px;padding:env(safe-area-inset-top) 4px env(safe-area-inset-bottom) calc(4px + env(safe-area-inset-left));border-top:0;border-right:1px solid #e3e8f0}'
  +'.phone-tabbar button:not(#_){flex:none;min-height:58px}'
  +'.app-header:not(#_){padding:6px 10px!important}'
  +'}';
 document.head.append(st);
})();
/* 8.42: iPhone hochkant – kleines Fachkürzel („Ek“) als Chip neben der Klasse in der Kopfzeile */
(()=>{
 const MAP={'erdkunde':'Ek','geographie':'Ek','geschichte':'Ge','englisch':'En','mathematik':'Ma','mathe':'Ma','deutsch':'De','latein':'La','französisch':'Fr','franzoesisch':'Fr','biologie':'Bio','chemie':'Ch','physik':'Ph','musik':'Mu','kunst':'Ku','sport':'Sp','religion':'Re','ev. religion':'Re','kath. religion':'Re','evangelische religion':'Re','katholische religion':'Re'};
 const abbr=name=>{const n=String(name||'').trim();if(!n)return '';const k=n.toLowerCase();if(MAP[k])return MAP[k];for(const [key,v] of Object.entries(MAP))if(k.startsWith(key))return v;const w=n.replace(/[^A-Za-zÄÖÜäöüß]/g,'');return w.slice(0,1).toUpperCase()+w.slice(1,2).toLowerCase()};
 let planned=false;
 function sync(){planned=false;for(const trail of document.querySelectorAll('.app-header>.compact-navigation .compact-navigation-trail')){const chips=[...trail.querySelectorAll(':scope>.compact-navigation-chip')];if(chips.length<2)continue;const a=abbr(chips[0].textContent),c=chips[1];/* 12.05: iPhone hochkant – „7b“ statt „Klasse 7b“ */{const t=(c.textContent||'').trim();if(/^Klasse\s+/i.test(t)&&matchMedia('(max-width:540px) and (orientation:portrait) and (pointer:coarse)').matches)c.textContent=t.replace(/^Klasse\s+/i,'')}if(c.dataset.fach!==a){if(a){c.dataset.fach=a;c.setAttribute('aria-label',chips[0].textContent.trim()+' · '+c.textContent.trim())}else delete c.dataset.fach}}}
 /* 10.95: gemeinsamer Beobachter */if(typeof classroomOnDomChange==='function')classroomOnDomChange(()=>{planned=false;sync()});else new MutationObserver(()=>{if(!planned){planned=true;requestAnimationFrame(sync)}}).observe(document.body,{childList:true,subtree:true,characterData:true});sync();
 const st=document.createElement('style');st.textContent='@media (max-width:540px) and (orientation:portrait) and (pointer:coarse){.app-header>.compact-navigation .compact-navigation-trail{text-overflow:clip!important}.app-header>.compact-navigation .compact-navigation-trail>.compact-navigation-chip[data-fach]::after{content:attr(data-fach);display:inline-flex;align-items:center;margin-left:8px;padding:1px 8px;border-radius:999px;background:#fff;color:#2f5f9b;font-size:12.5px;font-weight:700;line-height:18px;vertical-align:middle;box-shadow:inset 0 0 0 1px #cbd6e5}}';document.head.append(st);
})();
/* 8.44: iPhone – kein Pfeil neben Klasse/Fach; ein Tipp auf das Feld öffnet die Auswahl */
(()=>{const st=document.createElement('style');st.textContent='@media (max-width:540px) and (orientation:portrait) and (pointer:coarse),(max-height:500px) and (orientation:landscape) and (pointer:coarse){.app-header>.compact-navigation .compact-navigation-arrow{display:none}.app-header>.compact-navigation .compact-navigation-bar{padding:0 12px;cursor:pointer}}';document.head.append(st)})();
/* 9.01: iPhone – „Aktuell“ (Stundenplan) und „Hilfe“ als normale Seiten wie „Unterricht“ und „Noten“: Karte mit 6 px Rand
   zwischen Kopfzeile und Leiste, ohne Abdunkeln, Griff, ✕ und Wegwischen. */
(()=>{
 if(window!==parent)return;
 const set=()=>{if(!document.documentElement.classList.contains('is-phone'))return;const f=[...document.querySelectorAll('#view-sitzplan,#view-noten')].map(x=>x.getBoundingClientRect()).find(r=>r.height>0);if(!f)return;const r=document.documentElement.style;
  /* 11.48: randlos – von der Kopfzeile bis zur Leiste, ohne Spalt, durch den man dahinter schauen kann */const tb=document.querySelector('.phone-tabbar')?.getBoundingClientRect(),port=innerHeight>innerWidth;r.setProperty('--ph-page-top',Math.round(f.top)+'px');r.setProperty('--ph-page-bottom',Math.round(port&&tb&&tb.height?innerHeight-tb.top:innerHeight-f.bottom)+'px');r.setProperty('--ph-page-left',Math.round(!port&&tb&&tb.width?tb.right:f.left)+'px');r.setProperty('--ph-page-right',Math.round(innerWidth-f.right)+'px')};
 set();addEventListener('resize',set);setTimeout(set,800);new MutationObserver(set).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 const P='html.is-phone',st=document.createElement('style');st.textContent=
  P+' .tt-sheet:not(#_){inset:auto;left:var(--ph-page-left,6px);right:var(--ph-page-right,6px);top:var(--ph-page-top,62px);bottom:var(--ph-page-bottom,80px);z-index:8990}'
  +P+' .tt-sheet .tt-back:not(#_){display:none}'
  +P+' .tt-sheet .tt-panel:not(#_):not(#__):not(#___){position:absolute;inset:0;top:0;left:0;right:0;bottom:0;max-height:none;border:0;border-radius:0;box-shadow:none;transform:none!important;padding-bottom:0}'
  +P+' .tt-sheet :is(.tt-grab,.tt-x):not(#_){display:none}'+P+' .tt-sheet .tt-head:not(#_){padding:16px 16px 6px}'+P+' .tt-sheet .tt-head b:not(#_){font-size:19px}'
  +P+' dialog.classroom-help[open]:not(#_):not(#__):not(#___):not(#____){position:fixed;inset:auto;left:var(--ph-page-left,6px);right:var(--ph-page-right,6px);top:var(--ph-page-top,62px);bottom:var(--ph-page-bottom,80px);width:auto;max-width:none;height:auto;max-height:none;margin:0;border:0;border-radius:0;box-shadow:none;transform:none!important;z-index:8990}'
  +P+'.help-close):not(#_){display:none!important}';
 document.head.append(st);
})();

/* 11.48: iPhone – alle Hauptfenster randlos: Sitzplan, Unterricht und Noten füllen den Bereich zwischen Kopfzeile und Leiste ganz aus */
(()=>{
 if(window!==parent)return;
 const CSS='html.is-phone body:not(#_):not(#__){background:#fff!important}html.is-phone body:has(>.container>.grid-container):not(#_):not(#__):not(#___){padding:0!important}html.is-phone body>.container>.grid-container:not(#_):not(#__){border-radius:0!important;border-width:0!important;box-shadow:none!important;min-height:100%}'
  +'html.is-phone main:has(>div>section.panel):not(#_):not(#__):not(#___){padding:0!important}html.is-phone main>div>section.panel:not(#_):not(#__){border-radius:0!important;border-width:0!important;box-shadow:none!important}';
 const apply=()=>{const on=document.documentElement.classList.contains('is-phone');for(const f of document.querySelectorAll('#view-sitzplan,#view-noten')){let d;try{d=f.contentDocument}catch{continue}if(!d||!d.documentElement)continue;
  if(d.documentElement.classList.contains('is-phone')!==on)d.documentElement.classList.toggle('is-phone',on);if(d.head&&!d.getElementById('ph-full-css')){const st=d.createElement('style');st.id='ph-full-css';st.textContent=CSS;d.head.append(st)}}};
 {const st=document.createElement('style');st.textContent='html.is-phone body:not(#_):not(#__){background:#fff!important}';document.head.append(st)}
 for(const f of document.querySelectorAll('#view-sitzplan,#view-noten'))f.addEventListener('load',apply);
 new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['class']});apply();setTimeout(apply,600);setTimeout(apply,2500);
})();
/* 11.62: iPhone – Sichtschutz für „Noten“: Beim Öffnen liegt eine milchige Abdeckung über dem Bereich, ein Tipp gibt ihn frei.
   Verdeckt wird immer, wenn man „Noten“ (wieder) aufruft; dazu – einstellbar über „Wann verdecken?“ – beim Start der App
   und nach 2 Minuten im Hintergrund. Kopfzeile und Leiste unten bleiben bedienbar. iPad und Mac: unverändert. */
(()=>{
 if(window!==parent)return;
 const KEY='classroom-notes-cover-v1',BG=120000;
 const cfg=()=>{try{return {start:true,bg:true,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {start:true,bg:true}}};
 const save=c=>{try{localStorage.setItem(KEY,JSON.stringify(c))}catch{}};
 const phone=()=>document.documentElement.classList.contains('is-phone');
 const active=()=>document.getElementById('tab-noten')?.getAttribute('aria-selected')==='true'&&!document.querySelector('.tt-sheet')&&!document.querySelector('dialog.classroom-help[open]');
 const eye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.4-1"/></svg>';
 let covered=cfg().start,was=null,hiddenAt=0,el=null,sheet=null;window.classroomCoverUpdate=()=>update();
 function place(){if(!el)return;const h=document.querySelector('.app-header')?.getBoundingClientRect(),b=document.querySelector('.phone-tabbar')?.getBoundingClientRect(),side=b&&b.height>innerHeight/2;
  el.style.top=Math.max(0,h?h.bottom:0)+'px';el.style.left=(side?b.right:0)+'px';el.style.bottom=(b&&!side?Math.max(0,innerHeight-b.top):0)+'px'}
 function build(){el=document.createElement('div');el.className='ph-cover';el.setAttribute('role','button');el.setAttribute('aria-label','Noten anzeigen');
  el.innerHTML='<div class="ph-cover-i">'+eye+'</div><b>Noten verdeckt</b><span>Tippe irgendwo, um die Noten anzuzeigen.</span><button type="button" class="ph-cover-when">⚙︎ Wann verdecken?</button>';
  el.addEventListener('click',e=>{if(e.target.closest('.ph-cover-when')){e.stopPropagation();openSheet();return}covered=false;update()});document.body.append(el)}
 function openSheet(){sheet?.remove();const c=cfg();sheet=document.createElement('div');sheet.className='ph-cover-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','Noten verdecken – wann?');
  const sw=(k,t)=>'<label class="ph-cs-row"><span>'+t+'</span><input type="checkbox" data-k="'+k+'"'+(c[k]?' checked':'')+'><i></i></label>';
  sheet.innerHTML='<div class="ph-cs-box"><div class="ph-cs-head"><b>Noten verdecken – wann?</b><button type="button" class="ph-cs-x" aria-label="Schließen">✕</button></div><p>Immer, wenn du „Noten“ wieder aufrufst. Außerdem:</p>'+sw('start','Beim Start der App')+sw('bg','Nach 2 Minuten im Hintergrund (z. B. gesperrt)')+'</div>';
  sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('.ph-cs-x')){sheet.remove();sheet=null}});
  sheet.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;const n=cfg();n[k]=e.target.checked;save(n)});document.body.append(sheet)}
 /* 12.83: Test-Fenster aus „Unterricht“ geöffnet – kein „Noten verdeckt“ (man ist nicht in den Noten) */function update(){if(!document.body)return;const on=phone()&&active()&&!window.classroomCoverSkip;if(was===false&&on)covered=true;was=on;
  const show=on&&covered;if(show){if(!el)build();el.hidden=false;place()}else if(el){el.hidden=true;if(sheet){sheet.remove();sheet=null}}}
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hiddenAt=Date.now();else{if(hiddenAt&&cfg().bg&&Date.now()-hiddenAt>=BG)covered=true;hiddenAt=0;update()}});
 let q=0;const later=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;update()})};
 const start=()=>{new MutationObserver(later).observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-selected','open','class']});new MutationObserver(later).observe(document.body,{childList:true});addEventListener('resize',()=>{place();later()});addEventListener('scroll',place,{passive:true});update()};
 document.body?start():addEventListener('DOMContentLoaded',start);
 const st=document.createElement('style');st.textContent=
  '.ph-cover{position:fixed;right:0;z-index:8800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;box-sizing:border-box;background:rgba(244,246,250,.72);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);color:#243247;text-align:center;cursor:pointer;-webkit-user-select:none;user-select:none}'
  +'.ph-cover[hidden]{display:none!important}.ph-cover b{font-size:1.25rem}.ph-cover>span{color:#66758a;max-width:260px}'
  +'.ph-cover-i{width:74px;height:74px;border-radius:22px;background:#fff;border:1px solid #dce3ef;display:grid;place-items:center;color:#2f5f9b;box-shadow:0 6px 20px rgba(29,43,64,.1)}.ph-cover-i svg{width:38px;height:38px}'
  +'.ph-cover-when{margin-top:14px;height:40px;padding:0 14px;border:1px solid #a8bdd8;border-radius:10px;background:#fff;color:#2f5f9b;font:inherit;font-weight:600}'
  +'.ph-cover-sheet{position:fixed;inset:0;z-index:9600;background:rgba(29,43,64,.25);display:flex;align-items:flex-end}'
  +'.ph-cs-box{width:100%;background:#fff;border-radius:18px 18px 0 0;padding:16px 18px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -10px 30px rgba(29,43,64,.2);color:#243247}'
  +'.ph-cs-head{display:flex;align-items:center;gap:10px}.ph-cs-head b{flex:1;font-size:1.1rem}.ph-cs-x{width:42px;height:40px;border:1px solid #a8bdd8;border-radius:999px;background:#fff;color:#2f5f9b;font:inherit}'
  +'.ph-cs-box p{margin:6px 0 8px;color:#66758a;font-size:.9rem}'
  +'.ph-cs-row{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #eef1f6;cursor:pointer}.ph-cs-row span{flex:1}'
  +'.ph-cs-row input{position:absolute;opacity:0;pointer-events:none}.ph-cs-row i{flex:none;width:50px;height:30px;border-radius:16px;background:#cfd8e6;position:relative;transition:background .15s}'
  +'.ph-cs-row i::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .15s}'
  +'.ph-cs-row input:checked+i{background:#e8a23a}.ph-cs-row input:checked+i::after{left:23px}';
 document.head.append(st);
})();
;

/* ==== pins.js ==== */
/* 11.41/11.42: Noten-Seiten anheften (neu; am iPhone ohne Nadel)
   – Auf jeder Noten-Seite: Nadel-Knopf links neben dem Papierkorb (bzw. am Ende der Knöpfe). Ein Tipp heftet an oder löst; angeheftet = orange.
   – Kopfleiste rechts neben „?“: Nadel mit Zahl der angehefteten Seiten; orange, wenn die offene Seite angeheftet ist.
     Tipp: eine angeheftete Seite → direkt hin; mehrere → kleines Menü (× löst einen Pin). Höchstens 6 Seiten, über alle Klassen und Fächer.
   Gesichert im Backup (Schlüssel classroom-pins-v1). */
(()=>{
 const KEY='classroom-pins-v1',MAX=6;
 const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');return {pins:Array.isArray(x.pins)?x.pins:[]}}catch{return {pins:[]}}};
 const store=d=>{try{localStorage.setItem(KEY,JSON.stringify({pins:d.pins}))}catch{}};
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const NF=()=>document.getElementById('view-noten');
 const NFw=()=>{try{return NF()?.contentWindow||null}catch{return null}};
 const ev=(w,x)=>{try{return w.eval(x)}catch{return null}};
 /* 12.47: im Sitzplan ist der Noten-Rahmen als Seitenmenü sichtbar – maßgeblich ist der aktive Reiter */const notenOn=()=>{const f=NF(),t=document.getElementById('tab-noten');return !!f&&!f.hidden&&(!t||t.getAttribute('aria-selected')==='true')};
 const PIN='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path class="pp" d="M9 3h6l-1 6 4 3v2H6v-2l4-3z"/><path d="M12 14v7"/></svg>';
 const crumbs=()=>[...document.querySelectorAll('.compact-navigation-bar *')].filter(e=>!e.children.length&&!e.closest('[data-school-year]')).map(e=>e.textContent.trim()).filter(t=>t&&t!=='▾'&&t!=='▴'&&!/^Schuljahr/.test(t));
 /* Die gerade offene Seite: Fach, Klasse, Seite – und eine lesbare Beschriftung */
 function current(){if(!notenOn())return null;const w=NFw();if(!w)return null;const s=ev(w,'typeof currentSubject!=="undefined"?currentSubject:null'),c=ev(w,'typeof currentClassId!=="undefined"?currentClassId:null'),p=ev(w,'typeof activePage!=="undefined"?activePage:null');if(!s||!c||!p)return null;
  const cr=crumbs(),cls=(cr.find(t=>/^Klasse\b/.test(t))||cr[1]||'').replace(/^Klasse\s+/,''),subj=cr[0]||'';
  const info=ev(w,'(()=>{const g=subjectExamGroups(currentSubject),pg=customPagesFor(currentSubject).find(x=>x.key===activePage),own=g.find(x=>x.pages?.includes(activePage)),hy=own?.halfYearId&&g.find(x=>x.id===own.halfYearId);return JSON.stringify({pg:pg?.label||"",own:own?.label||"",hy:hy?.label||"",ex:/^exam/.test(own?.id||"")})})()');let page=cr.at(-1)||p;try{const I=JSON.parse(info);const parts=[I.own||I.pg];if(I.pg&&I.own&&I.pg!==I.own&&(!I.ex||I.pg!=='Ergebnisse'))parts.push(I.pg);if(!I.own&&/^homework/.test(p))parts.unshift('Hausaufgaben');if(I.hy&&!/Quartal/.test(I.pg))parts.push(I.hy.replace('Halbjahr','Hj.'));page=parts.filter(Boolean).join(' · ')||page}catch{}
  let topic='';try{const d=w.document;const inp=[...d.querySelectorAll('input[type=text]')].find(i=>i.offsetParent&&/Thema/.test(i.closest('label')?.textContent||i.previousElementSibling?.textContent||i.parentElement?.textContent||''));topic=(inp?.value||'').trim()}catch{}if(topic&&page.split(' · ').includes(topic))topic='';
  return {s,c,p,cls,page,subj,topic,id:s+'|'+c+'|'+p}}
 function toggle(){const d=load(),c=current();if(!c)return;const i=d.pins.findIndex(x=>x.id===c.id);if(i>=0)d.pins.splice(i,1);else{if(d.pins.length>=MAX){alert('Es können höchstens '+MAX+' Seiten angeheftet sein. Löse zuerst eine – oben über die Nadel neben „?“.');return}d.pins.push(c)}store(d);sync()}
 /* 11.43: auch Lektionen/Einheiten aus „Unterricht“ (Nadel neben „Aktuelle Einheit“) */
 const has=id=>load().pins.some(x=>x.id===id);
 function toggleObj(o){const d=load(),i=d.pins.findIndex(x=>x.id===o.id);if(i>=0)d.pins.splice(i,1);else{if(d.pins.length>=MAX){alert('Es können höchstens '+MAX+' Seiten angeheftet sein. Löse zuerst eine – oben über die Nadel neben „?“.');return}d.pins.push(o)}store(d);sync()}
 let busy=false;
 async function goEin(t){document.querySelector('[data-view="unterricht"]')?.click();await new Promise(r=>setTimeout(r,200));
  const w=NFw(),cs=w&&ev(w,'currentSubject'),cc=w&&ev(w,'currentClassId');if(cs!==t.s||cc!==t.c){if(typeof classroomCall==='function')await classroomCall(classroomNotes,'classroom:select-class',{subject:t.s,classId:t.c});await new Promise(r=>setTimeout(r,250))}
  try{await document.getElementById('view-sitzplan')?.contentWindow?.classroomEinheiten?.open(t.sel)}catch{}}
 async function go(id){if(busy)return;const d=load(),t=d.pins.find(x=>x.id===id);if(!t)return;busy=true;
  if(t.kind==='ein'){try{await goEin(t)}finally{busy=false;setTimeout(sync,150)}return}
  try{if(!notenOn()){document.getElementById('tab-noten')?.click();await new Promise(r=>setTimeout(r,250))}const w=NFw();if(!w)return;
   const cur=current();if(!cur||cur.s!==t.s||cur.c!==t.c){if(typeof classroomCall==='function')await classroomCall(classroomNotes,'classroom:select-class',{subject:t.s,classId:t.c});else{ev(w,'setSubject('+JSON.stringify(t.s)+')');ev(w,'selectClass('+JSON.stringify(t.c)+')')}await new Promise(r=>setTimeout(r,120))}
   const ok=ev(w,'(customPagesFor(currentSubject).some(p=>p.key==='+JSON.stringify(t.p)+')||(typeof visibleBuiltInPages==="function"&&visibleBuiltInPages(currentSubject).some(p=>p.key==='+JSON.stringify(t.p)+')))');
   if(!ok){alert('Diese Seite gibt es nicht mehr – der Pin wird gelöst.');const d2=load();d2.pins=d2.pins.filter(x=>x.id!==id);store(d2)}else ev(w,'setPage('+JSON.stringify(t.p)+')');
   try{w.scrollTo(0,0)}catch{}}finally{busy=false;setTimeout(sync,150)}}

 /* ---------- Kopfleiste: Nadel rechts neben „?“ ---------- */
 let hb=null,menu=null;
 function header(){const help=document.querySelector('.classroom-global-actions>.classroom-help-button');if(!help)return null;
  if(!hb){hb=document.createElement('button');hb.type='button';hb.className='cm-hpin';hb.setAttribute('aria-haspopup','menu');hb.innerHTML=PIN+'<span class="cm-hpin-n" hidden></span>';hb.onclick=e=>{e.stopPropagation();openMenu()}}
  if(!hb.isConnected||hb.previousElementSibling!==help&&!(hb.previousElementSibling?.classList.contains('classroom-privacy-button')&&hb.previousElementSibling.previousElementSibling===help)){(help.nextElementSibling?.classList.contains('classroom-privacy-button')?help.nextElementSibling:help).after(hb)}
  try{const o=getComputedStyle(help).order;if(hb.style.order!==o)hb.style.order=o}catch{}
  /* 11.48: Rahmen, Hintergrund, Höhe wie der „?“-Knopf */
  try{const cs=getComputedStyle(help);for(const k of ['height','minHeight','borderRadius','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopStyle','borderRightStyle','borderBottomStyle','borderLeftStyle','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','backgroundColor','color','boxShadow'])if(cs[k]!=null&&hb.style[k]!==cs[k])hb.style[k]=cs[k];const wd=help.getBoundingClientRect().width;if(wd>20){const v=wd+'px';if(hb.style.width!==v){hb.style.width=v;hb.style.minWidth=v}}}catch{}return hb}
 function closeMenu(){if(menu){menu.remove();menu=null;hb?.setAttribute('aria-expanded','false')}}
 function openMenu(){if(menu){closeMenu();return}const d=load(),cur=current();
  if(d.pins.length===1&&(!cur||d.pins[0].id!==cur.id)){go(d.pins[0].id);return}
  menu=document.createElement('div');menu.className='cm-pinmenu';menu.setAttribute('role','menu');
  menu.innerHTML='<div class="cm-pm-h">Angeheftet</div>'+(d.pins.length?d.pins.map(x=>{const here=cur&&x.id===cur.id;return '<div class="cm-pm-row'+(here?' here':'')+'"><button type="button" role="menuitem" data-go="'+esc(x.id)+'"><i></i><span><b>'+esc(x.cls)+' · '+esc(x.page)+(x.topic?' „'+esc(x.topic)+'“':'')+'</b><small>'+esc(x.kind==='ein'||/^(Noten|Unterricht) · /.test(x.subj||'')?x.subj:'Noten · '+(x.subj||''))+(here?' · diese Seite':'')+'</small></span></button><button type="button" class="x" data-rm="'+esc(x.id)+'" aria-label="Lösen" title="Lösen">×</button></div>'}).join('')
   :'<p class="cm-pm-empty">Noch keine Seite angeheftet. Tippe auf einer Noten-Seite auf die Nadel neben dem Papierkorb.</p>');
  document.body.append(menu);const r=hb.getBoundingClientRect(),W=Math.min(300,innerWidth-16);menu.style.width=W+'px';menu.style.top=(r.bottom+8)+'px';menu.style.left=Math.max(8,Math.min(innerWidth-W-8,r.left+r.width/2-W/2))+'px';hb.setAttribute('aria-expanded','true');
  menu.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const id=b.dataset.go;closeMenu();go(id)});
  menu.querySelectorAll('[data-rm]').forEach(b=>b.onclick=e=>{e.stopPropagation();const d=load();d.pins=d.pins.filter(p=>p.id!==b.dataset.rm);store(d);closeMenu();sync();if(d.pins.length)openMenu()})}
 addEventListener('click',e=>{if(menu&&!menu.contains(e.target)&&e.target!==hb&&!hb?.contains(e.target))closeMenu()},true);
 addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});addEventListener('resize',closeMenu);

 /* ---------- Noten-Seite: Nadel links neben dem Papierkorb ---------- */
 const FCSS='button.pi-icon.cm-pin-pg:not(#_){color:#2f5f9b}button.pi-icon.cm-pin-pg svg{width:20px;height:20px}button.pi-icon.cm-pin-pg.on:not(#_):not(#__):not(#___):not(#____){background:#fff4e0!important;border-color:#e8a23a!important;border-width:1px!important;border-style:solid!important;color:#c2410c!important;box-shadow:none!important}button.pi-icon.cm-pin-pg.on .pp{fill:#f6c27a}html.cm-beamer button.cm-pin-pg{display:none!important}';
 function pageBtn(pinned){const w=NFw();let doc;try{doc=w&&w.document}catch{return}if(!doc||!doc.body)return;
  if(!doc.getElementById('cm-pin-css')){const s=doc.createElement('style');s.id='cm-pin-css';s.textContent=FCSS;doc.head.append(s)}
  const vis=[...doc.querySelectorAll('button.pi-icon:not(.cm-pin-pg)')].filter(b=>b.offsetParent),danger=vis.find(b=>b.classList.contains('pi-danger')),ref=danger||vis.at(-1);
  doc.querySelectorAll('.cm-pin-pg').forEach(b=>{if(!ref||b.parentElement!==ref.parentElement)b.remove()});if(!ref)return;
  let b=ref.parentElement.querySelector(':scope>.cm-pin-pg');
  if(!b){b=doc.createElement('button');b.type='button';b.className='pi-icon cm-pin-pg';b.innerHTML=PIN;b.onclick=()=>toggle();if(danger)danger.before(b);else ref.after(b)}
  /* 11.42: Aussehen von einem normalen Nachbarknopf übernehmen (Safari zeigt sonst den grauen Standardknopf) */
  try{const nb=vis.find(x=>!x.classList.contains('pi-danger')&&!/is-on|warn/.test(x.className)&&x.getAttribute('aria-pressed')!=='true')||ref,cs=w.getComputedStyle(nb);for(const k of ['width','height','minWidth','minHeight','borderRadius','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopStyle','borderRightStyle','borderBottomStyle','borderLeftStyle','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','backgroundColor','color','boxShadow','appearance','webkitAppearance'])if(cs[k]!=null&&b.style[k]!==cs[k])b.style[k]=cs[k]}catch{}
  try{const o=parseInt(w.getComputedStyle(ref).order)||0,want=String(danger?o-1:o+1);if(b.style.getPropertyValue('order')!==want)b.style.setProperty('order',want,'important')}catch{}
  if(b.classList.contains('on')!==pinned)b.classList.toggle('on',pinned);const t=pinned?'Angeheftet – tippen zum Lösen':'Diese Seite anheften (oben über die Nadel neben „?“ wieder öffnen)';if(b.title!==t){b.title=t;b.setAttribute('aria-label',pinned?'Seite lösen':'Seite anheften');b.setAttribute('aria-pressed',String(pinned))}}

 /* ---------- Abgleich ---------- */
 function sync(){const d=load(),cur=current(),pinned=!!(cur&&d.pins.some(x=>x.id===cur.id));let einId=null;try{einId=document.getElementById('view-sitzplan')?.contentWindow?.classroomEinheiten?.pinId?.()}catch{}const hon=pinned||!!(einId&&!notenOn()&&d.pins.some(x=>x.id===einId));
  /* Beschriftung der offenen Seite auffrischen (Thema kann sich ändern) */
  if(cur){let ch=false;for(const x of d.pins)if(x.id===cur.id&&(x.topic!==cur.topic||x.page!==cur.page||x.cls!==cur.cls)){Object.assign(x,{topic:cur.topic,page:cur.page,cls:cur.cls,subj:cur.subj});ch=true}if(ch)store(d)}
  const h=header();if(h){h.classList.toggle('on',hon);const n=h.querySelector('.cm-hpin-n');n.hidden=!d.pins.length;if(n.textContent!==String(d.pins.length))n.textContent=d.pins.length;const t=d.pins.length?'Angeheftete Seiten ('+d.pins.length+')':'Angeheftete Seiten';if(h.title!==t){h.title=t;h.setAttribute('aria-label',t)}}
  if(notenOn())pageBtn(pinned)}
 let st=0;const later=()=>{clearTimeout(st);st=setTimeout(sync,120)};
 const css=document.createElement('style');css.textContent='.classroom-global-actions>.cm-hpin{position:relative;display:inline-grid;place-items:center;box-sizing:border-box;width:42px;min-width:42px;padding:0!important;flex:none;align-self:stretch}.classroom-global-actions>.cm-hpin svg{width:22px;height:22px;stroke-width:2}'
  +'.classroom-global-actions>.cm-hpin.on:not(#_):not(#__){background:#fff4e0!important;border-color:#e8a23a!important;color:#c2410c!important}.cm-hpin.on .pp{fill:#f6c27a}'
  +'.cm-hpin-n{position:absolute;top:-9px;right:-8px;z-index:2;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:20px;height:18px;padding:0 5px;border-radius:9px;border:2px solid #fff;background:#2f5f9b;color:#fff;font:700 10.5px/1 system-ui,-apple-system,sans-serif;white-space:nowrap;pointer-events:none}.cm-hpin-n[hidden]{display:none}'
  +'.cm-pinmenu{position:fixed;z-index:9500;background:#fff;border:1px solid #dce3ef;border-radius:14px;box-shadow:0 12px 32px rgba(30,50,80,.18);padding:6px;font:14px/1.3 -apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;color:#243247}'
  +'.cm-pm-h{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8a97aa;padding:6px 10px 4px}.cm-pm-row{display:flex;align-items:center;border-radius:10px}.cm-pm-row:hover{background:#f4f8fe}.cm-pm-row.here{background:#fff4e0}'
  +'.cm-pm-row>button[data-go]{flex:1;display:flex;align-items:center;gap:9px;min-height:48px;padding:7px 4px 7px 10px;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}.cm-pm-row i{flex:none;width:8px;height:8px;border-radius:50%;background:#c9d5e6}.cm-pm-row.here i{background:#e8a23a}'
  +'.cm-pm-row span{display:flex;flex-direction:column;min-width:0}.cm-pm-row b{font-weight:650}.cm-pm-row small{color:#66758a;font-size:12.5px}.cm-pm-row .x{flex:none;width:40px;height:40px;border:0;background:none;color:#8a97aa;font-size:18px;font-weight:700;cursor:pointer;border-radius:10px}.cm-pm-row .x:hover{color:#b42318;background:#fdecec}'
  +'.cm-pm-empty{margin:4px 10px 10px;color:#66758a;font-size:13px}'
  +'@media screen and (max-width:540px) and (orientation:portrait){.app-header .classroom-global-actions>.cm-hpin{display:none!important}}html.is-phone .classroom-global-actions>.cm-hpin{display:none!important}';
 document.head.append(css);
 /* alte Leiste (11.39) entfernen, Liste „zuletzt“ wird nicht mehr gebraucht */
 try{document.querySelectorAll('.cm-pins').forEach(x=>x.remove());const d=load();store(d)}catch{}
 let fobs=null,fdoc=null;function watchFrame(){const w=NFw();let doc;try{doc=w&&w.document}catch{return}if(!doc||!doc.body||doc===fdoc)return;fdoc=doc;fobs?.disconnect();fobs=new MutationObserver(later);fobs.observe(doc.body,{childList:true,subtree:true})}
 const start=()=>{sync();const nb=document.querySelector('.compact-navigation-bar');if(nb)new MutationObserver(later).observe(nb,{childList:true,subtree:true,characterData:true});
  document.querySelectorAll('[data-view]').forEach(t=>t.addEventListener('click',()=>{closeMenu();setTimeout(sync,80)}));const f=NF();if(f){f.addEventListener('load',()=>{watchFrame();setTimeout(sync,400)});new MutationObserver(()=>{closeMenu();later()}).observe(f,{attributes:true,attributeFilter:['hidden']})}watchFrame();
  const ga=document.querySelector('.classroom-global-actions');if(ga)new MutationObserver(later).observe(ga,{childList:true})};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',start);else start();setTimeout(()=>{watchFrame();sync()},1500);
 window.classroomPins={render:sync,current,go,has,toggleObj,goEin};
})();
;

/* ==== quickview.js ==== */
/* 8.81: Noten-Schnellansicht am Mac/iPad – im Unterrichts-Manager zeigt der Knopf „Noten“ die Notenkarten (wie auf dem iPhone)
   in der linken Spalte neben dem Sitzplan. Es gibt nur EINEN Noten-Manager: sein Rahmen wird dafür über die linke Spalte gelegt. */
(()=>{
 const KEY='classroom-quickview-v1',get=()=>{try{return localStorage.getItem(KEY)==='1'}catch{return false}};
 const nf=()=>document.getElementById('view-noten'),sf=()=>document.getElementById('view-sitzplan');
 let active=false;
 const view=()=>{try{return localStorage.getItem('classroom-manager-last-view-v1')||'noten'}catch{return 'noten'}};
 function sync(){const f=sf();try{const b=f?.contentDocument?.querySelector('[data-quickview]');if(b){const on=get(),t=on?'Noten-Schnellansicht schließen':'Noten der Klasse neben dem Sitzplan zeigen';if(b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',String(on));if(b.title!==t)b.title=t}}catch{}}
 function off(){if(!active)return;active=false;const n=nf(),s=sf();try{unfreeze(n,s,s?.contentDocument)}catch{}if(n){n.classList.remove('cm-quick');n.removeAttribute('style');n.hidden=view()!=='noten'}try{s?.contentDocument?.documentElement.classList.remove('cm-quick-on')}catch{}try{n?.contentWindow?.classroomQuickViewSet?.(false)}catch{}}
 function freeze(n,s,doc){if(n.dataset.frozen)return;n.dataset.frozen='1';n.style.pointerEvents='none';if(getComputedStyle(s).position==='static'){s.dataset.qvPos='1';s.style.position='relative'}s.style.zIndex='6';if(!doc.getElementById('cm-qf-style')){const st=doc.createElement('style');st.id='cm-qf-style';st.textContent='html.cm-quick-frozen,html.cm-quick-frozen body{background:transparent!important}html.cm-quick-frozen .container>.panel{visibility:hidden!important}';doc.head.append(st)}doc.documentElement.classList.add('cm-quick-frozen')}
 function unfreeze(n,s,doc){if(!n?.dataset.frozen)return;delete n.dataset.frozen;n.style.pointerEvents='';s.style.zIndex='';if(s.dataset.qvPos){delete s.dataset.qvPos;s.style.position=''}try{doc?.documentElement.classList.remove('cm-quick-frozen')}catch{}}
 function layout(){
  const n=nf(),s=sf(),want=get()&&view()==='sitzplan'&&!document.documentElement.classList.contains('is-phone')&&!document.documentElement.classList.contains('classroom-beamer-active');
  sync();if(!want||!n||!s){off();return}
  let doc;try{doc=s.contentDocument}catch{}const panel=doc?.querySelector('.container>.panel');if(!panel||doc.documentElement.classList.contains('classroom-beamer')){off();return}
  /* 9.28: Ist im Unterrichts-Manager ein Fenster offen (z. B. Zufallsgruppen), bleibt die Noten-Spalte stehen („eingefroren“, nicht bedienbar);
     der Sitzplan-Rahmen liegt dann darüber und lässt sie durchscheinen, das Fenster liegt obenauf. */
  if([...doc.querySelectorAll('dialog[open]')].some(d=>{try{return d.matches(':modal')}catch{return true}})){if(active)freeze(n,s,doc);else off();return}else unfreeze(n,s,doc);
  const ws=n.parentElement.getBoundingClientRect(),sr=s.getBoundingClientRect(),r=panel.getBoundingClientRect();if(r.width<200){off();return}
  const top=Math.max(r.top,0),bottom=Math.min(r.bottom,s.clientHeight-12);
  /* 9.75: nur ändern, was sich wirklich ändert – der 0,7-s-Takt löste sonst jedes Mal Beobachter im Sitzplan aus */
  if(n.hidden)n.hidden=false;if(!n.classList.contains('cm-quick'))n.classList.add('cm-quick');
  {const off=n._qvOff||{x:0,y:0},want={position:'absolute',left:(sr.left-ws.left+r.left+off.x)+'px',top:(sr.top-ws.top+top+off.y)+'px',width:r.width+'px',height:Math.max(200,bottom-top)+'px',zIndex:'5'};for(const [k,v] of Object.entries(want))if(n.style[k]!==v)n.style[k]=v;
  /* 8.91: exakt auf die Einstellungs-Spalte legen (Versatz durch Rahmen/Abstände des Elternelements ausgleichen; Versatz wird gemerkt) */const goal={x:sr.left+r.left,y:sr.top+top},got=n.getBoundingClientRect(),dx=goal.x-got.left,dy=goal.y-got.top;if(Math.abs(dx)>.5||Math.abs(dy)>.5){n._qvOff={x:off.x+dx,y:off.y+dy};n.style.left=(parseFloat(n.style.left)+dx)+'px';n.style.top=(parseFloat(n.style.top)+dy)+'px'}}
  if(!doc.documentElement.classList.contains('cm-quick-on'))doc.documentElement.classList.add('cm-quick-on');
  /* 10.03: erst als aktiv merken, wenn der Noten-Manager die Schnellansicht wirklich übernommen hat (sonst beim nächsten Takt erneut) */
  if(!active||n.contentWindow?.classroomQuickView!==true){try{if(typeof n.contentWindow?.classroomQuickViewSet==='function'){n.contentWindow.classroomQuickViewSet(true);active=true}}catch{}}
 }
 window.classroomQuickToggle=()=>{try{localStorage.setItem(KEY,get()?'0':'1')}catch{}layout()};
 window.classroomQuickLayout=layout;
 /* 8.82: Karte zur angetippten Person zeigen (nur wenn die Schnellansicht offen ist) */
 window.classroomQuickFocus=name=>{if(!active)return;try{nf()?.contentWindow?.classroomCardsFocus?.(name)}catch{}};
 const st=document.createElement('style');st.textContent='.workspace iframe.cm-quick{border:1px solid #dce3ef!important;border-radius:18px;background:#fff;box-shadow:0 1px 3px #233d600d}';document.head.append(st);
 /* Ansichtswechsel, Größe, Scrollen im Sitzplan */
 if(typeof selectView==='function'){const o=selectView;window.selectView=selectView=function(v){off();const r=o.apply(this,arguments);setTimeout(layout,0);return r}}
 addEventListener('resize',()=>requestAnimationFrame(layout));
 let hooked=null;setInterval(()=>{if(document.hidden)return;const w=sf()?.contentWindow;if(w&&w!==hooked){hooked=w;try{w.addEventListener('scroll',()=>requestAnimationFrame(layout),{passive:true});w.addEventListener('resize',()=>requestAnimationFrame(layout));new MutationObserver(()=>requestAnimationFrame(layout)).observe(w.document.body,{subtree:true,attributes:true,attributeFilter:['open']})}catch{}}if(get())layout();else if(active)off();else sync()},700);
 new MutationObserver(()=>layout()).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
})();
;

/* ==== button-help.js ==== */
// Native hover hints shared by the app and both managers, including dynamic buttons.
(()=>{
 const byId={
  editClassesQuick:'Klassennamen und das Notensystem (Noten oder Notenpunkte) bearbeiten.',
  classroomBackupButton:'Alle App-Daten als Backup sichern oder aus einem Backup wiederherstellen.',
  classroomExportBackup:'Ein vollständiges Backup der Klassen, Eintragungen und Sitzpläne speichern.',
  classroomImportBackup:'Ein gespeichertes Backup auswählen und die App-Daten wiederherstellen.',
  randomStudentButton:'Eine anwesende Person aus der aktuellen Klasse zufällig auswählen und im Sitzplan hervorheben.',
  studentSearchToggle:'Das Suchfeld öffnen, um eine Person im Sitzplan zu finden.',
  classroomStartButton:'Die Personen nach den eingestellten Regeln auf den vorhandenen Plätzen platzieren.',
  classroomResetButton:'Die Bewertungen und Hausaufgabeneinträge des ausgewählten Datums zurücksetzen; Namen und Sitzplan bleiben erhalten.',
  applyLayoutButton:'Die ausgewählte Tischanordnung oder Gruppenvorlage auf den Sitzplan anwenden.',
  resetApp:'Alle App-Daten nach Bestätigung zurücksetzen.',
  tabNoten:'Den Noten-Manager öffnen.',tabSitzplan:'Den Unterrichts-Manager öffnen.'
 };
 function hint(button){
  const text=(button.textContent||'').replace(/\u00ad/g,'').replace(/\s+/g,' ').trim(),plain=text.replace(/^[＋+−–-]\s*/,''),remove=/^[−–-]/.test(text);
  if(byId[button.id])return byId[button.id];
  if(button.matches('[data-exam-topic-edit]'))return remove?'Das Klausurthema aus der Überschrift entfernen.':'Ein Klausurthema eingeben und neben „Ergebnisse“ anzeigen.';
  // Keep existing, detailed hints such as the active layout-picker return action.
  if(button.title&&!button.dataset.buttonHelp)return button.title;
  if(button.matches('[role=tab],.subject-tab,.page-tab'))return '„'+text+'“ öffnen.';
  if(button.matches('.classroom-rating-choice')){/* 10.82: Zeichen sind Grafiken – Text aus data-rating-symbol */const sym=(button.dataset.ratingSymbol||text||'').trim();return !sym||sym==='∅'?'Die mündliche Bewertung für diese Person und dieses Datum leeren.':'Die mündliche Mitarbeit mit „'+sym+'“ bewerten.'}
  if(button.matches('[data-zoom-minus]'))return 'Den Sitzplan verkleinern.';
  if(button.matches('[data-zoom-plus]'))return 'Den Sitzplan vergrößern.';
  if(button.matches('[data-zoom-fit]'))return 'Den Sitzplan an die verfügbare Breite anpassen.';
  if(button.matches('[data-zoom-reset]'))return 'Den Sitzplan in Originalgröße (100 %) anzeigen.';
  const exact={
   Drucken:'Druck- und Exportoptionen für diese Seite öffnen.',
   Backup:'App-Daten sichern oder ein Backup wiederherstellen.',
   Rückgängig:'Die letzte Änderung rückgängig machen.',
   'Eingaben löschen':'Die Eintragungen dieser Seite nach Bestätigung löschen.',
   Notenspiegel:'Die Verteilung der Ergebnisse dieser Seite anzeigen.',
   'Text kopieren':'Den angezeigten Text kopieren und das Fenster schließen.',
   'Version löschen':'Nur die ausgewählte gespeicherte Sitzplanversion löschen; die aktuelle Anordnung bleibt bestehen.',
   'Zwischenstände löschen':'Zwischenstände dieses Tages entfernen; der letzte Sitzplan und alle Gruppeneinteilungen bleiben erhalten.',
   'Vorlage speichern':'Die aktuelle Tischanordnung als eigene Vorlage speichern.',
   'Tischanordnung speichern':'Nur die Tische (ohne Namen) als eigene Anordnung speichern – sie erscheint dann unter den Tischanordnungen.',
   Schülerperspektive:'Den Sitzplan aus Sicht der Schülerinnen und Schüler anzeigen.',
   Lehrerperspektive:'Den Sitzplan aus Sicht der Lehrkraft anzeigen.',
   Vollbild:'Den Sitzplan im Vollbild anzeigen oder das Vollbild verlassen.',
   'Neue Zeile':'Eine weitere Eingabezeile in dieser Liste hinzufügen.',
   'Anker löschen':'Entfernt nur die festen Platzzuweisungen im aktuellen Raum. Namen, Bewertungen und Sitzordnung bleiben erhalten.',
   'Alle löschen':'Alle Einträge dieser Liste nach Bestätigung entfernen.',
   Abbrechen:'Dieses Fenster schließen, ohne die Änderungen zu übernehmen.',
   Schließen:'Dieses Fenster schließen.',
   Speichern:'Die Änderungen übernehmen und speichern.',
   OK:'Die Eingaben übernehmen und das Fenster schließen.',
   'Namen hinzufügen':'Die eingetragenen Namen zur aktuellen Klasse hinzufügen.',
   'Klasse hinzufügen':'Die Klasse mit den eingetragenen Namen und Einstellungen anlegen.',
   'Hausaufgabe fehlt':'Für diese Person am ausgewählten Datum eine fehlende Hausaufgabe eintragen oder den Eintrag zurücknehmen.',
   Start:'Die Sitzplätze nach den eingestellten Verteilungsregeln vergeben.'
  };
  if(exact[text])return exact[text];
  if(text==='+'||text==='＋')return 'Eine weitere Spalte hinzufügen.';
  if(/^[＋+]/.test(text))return ({'Schüler:in':'Eine Person zur aktuellen Klasse hinzufügen.',Geschlecht:'Das Geschlecht der Personen dieser Klasse manuell festlegen.',Import:'Namen, Bewertungen und Hausaufgaben aus einer Datei oder eingefügten Tabelle übernehmen.',Klasse:'Eine Klasse oder einen Kurs mit Namensliste und Notensystem anlegen.',Fach:'Ein weiteres Fach anlegen.',Halbjahr:'Ein weiteres Halbjahr anlegen.',Quartal:'Ein neues, leeres Quartal anlegen.',Klausur:'Eine weitere Klausur für das aktuelle Quartal anlegen.',Thema:'Ein Klausurthema eingeben.',Teilnoten:'Teilnoten für die Klausurergebnisse einblenden.'})[plain]||'„'+plain+'“ hinzufügen.';
  if(remove&&plain)return '„'+plain+'“ entfernen.';
  if(text==='−'||text==='–'||text==='-')return 'Diesen Eintrag entfernen.';
  if(text==='+'||text==='＋')return 'Eine weitere Spalte hinzufügen.';
  if(/importieren/i.test(text))return 'Eine Datei auswählen und deren Daten übernehmen.';
  if(/exportieren/i.test(text))return 'Die gewählten Daten als Datei speichern.';
  if(text==='Zurücksetzen')return 'Die zugehörigen Eingaben auf den Ausgangszustand zurücksetzen.';
  // Einträge mit „…“ öffnen erst ein Fenster – nicht „… ausführen“ anhängen.
  if(/…$/.test(text))return button.getAttribute('aria-label')||('„'+text.replace(/\s*…$/,'')+'“ – öffnet ein Fenster mit weiteren Angaben.');
  return button.getAttribute('aria-label')||('„'+text+'“ ausführen.');
 }
 function update(button){const value=hint(button);if(value&&button.title!==value){button.title=value;button.dataset.buttonHelp='true'}}
 function scan(root){if(!root||(root.nodeType!==1&&root!==document))return;if(root.matches?.('button,[role=button]'))update(root);root.querySelectorAll?.('button,[role=button]').forEach(update)}
 scan(document);
 let queue=new Set(),planned=false;new MutationObserver(records=>{for(const record of records){if(record.type==='characterData'){const b=record.target.parentElement?.closest?.('button,[role=button]');if(b)queue.add(b)}else{const b=record.target.closest?.('button,[role=button]');if(b)queue.add(b);for(const node of record.addedNodes)if(node.nodeType===1)queue.add(node)}}if(!planned&&queue.size){planned=true;requestAnimationFrame(()=>{planned=false;const q=queue;queue=new Set();for(const n of q)if(n.isConnected)scan(n)})}}).observe(document.body,{childList:true,subtree:true,characterData:true});
 document.addEventListener('pointerover',event=>{const button=event.target.closest('button,[role=button]');if(button)update(button)},true);
})();
;

/* ==== decimal-display.js ==== */
// Localize plain displayed decimal values without changing stored numbers or inputs.
(()=>{
 function scan(root){if(!root||root.nodeType!==1)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){/* 9.75: erst der schnelle Zahlentest, dann die teure Prüfung der Umgebung */const value=node.textContent;if(!/^\s*[+−-]?\d+\.\d+\s*(?:%|Punkte)?\s*$/.test(value))continue;if(node.parentElement.closest('script,style,textarea,input,[contenteditable=true],[data-app-version],[data-app-version-copy],[data-no-decimal]'))continue;node.textContent=value.replace(/(\d)\.(\d)/,'$1,$2')}}
 const observer=new MutationObserver(records=>{observer.disconnect();for(const r of records){if(r.type==='characterData')scan(r.target.parentElement);else for(const node of r.addedNodes)scan(node.nodeType===1?node:node.parentElement)}watch()});function watch(){observer.observe(document.body,{childList:true,subtree:true,characterData:true})}scan(document.body);watch();
})();
;

/* ==== design-extras.js ==== */
/* Design 6.93 – Hauptfenster. Jede Rubrik ist eigenständig und lässt sich einzeln entfernen.
   B) „Gespeichert ✓“: kurze Rückmeldung, wenn eine Eingabe in Noten- oder Unterrichts-Manager gespeichert wurde. */
(()=>{
 const relevant=k=>!!k&&(k==='classroom-manager-common-v2'||k.startsWith('notenrechner-')||k.startsWith('sitzplan_'))&&!/aktive|aktuelle|navigation|undo|selected/.test(k);
 const started=Date.now();let lastInput=0,timer=null,pill=null;
 // Eingaben (auch in den Bereichen) merken – Speichervorgänge ohne Eingabe (z. B. beim Start) zeigen nichts an.
 // Nur Bearbeitungen zählen: Eingaben, Auswahl, Einfügen – Klicks nur in Tabellen, Sitzplan und Dialogen (nicht in der Navigation).
 const mark=e=>{if(e.type==='pointerdown'&&!e.target?.closest?.('tbody,.room-grid,.classroom-quick,dialog,[role=menu],.homework-status-menu'))return;if(e.type==='keydown'&&!e.target?.closest?.('input,select,textarea,[contenteditable]'))return;lastInput=Date.now()};
 const watch=win=>{try{if(win.__savedWatch)return;win.__savedWatch=true;for(const t of ['pointerdown','keydown','input','change','drop','paste'])win.document.addEventListener(t,mark,true)}catch{}};
 watch(window);const watchFrames=()=>document.querySelectorAll('iframe').forEach(f=>{try{if(f.contentWindow)watch(f.contentWindow)}catch{}f.addEventListener('load',()=>{try{f.contentWindow.__savedWatch=false;watch(f.contentWindow)}catch{}})});
 function show(){
  const actions=document.querySelector('.classroom-global-actions'),undo=document.getElementById('classroomUndoButton');if(!actions||!undo)return;
  if(!pill||!pill.isConnected){pill=document.createElement('span');pill.className='classroom-saved-pill';pill.setAttribute('role','status');pill.setAttribute('aria-live','polite');pill.textContent='Gespeichert ✓';actions.append(pill)}
  const a=actions.getBoundingClientRect(),u=undo.getBoundingClientRect();pill.style.left=(u.left-a.left+u.width/2)+'px';
  pill.classList.add('is-on');clearTimeout(timer);timer=setTimeout(()=>pill.classList.remove('is-on'),1300);
 }
 window.addEventListener('storage',e=>{if(e.storageArea!==localStorage||!relevant(e.key))return;if(Date.now()-started<5000||Date.now()-lastInput>4000)return;show()});
 const st=document.createElement('style');st.textContent='.classroom-global-actions{position:relative}.classroom-saved-pill{position:absolute;top:calc(100% + 6px);transform:translate(-50%,-4px);z-index:50;padding:3px 10px;border-radius:999px;background:#e5f4e4;color:#1d6b3a;border:1px solid #bfe0bc;font-size:12.5px;font-weight:650;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}.classroom-saved-pill.is-on{opacity:1;transform:translate(-50%,0)}@media print{.classroom-saved-pill{display:none}}';document.head.append(st);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watchFrames,{once:true});else watchFrames();setTimeout(watchFrames,1500);
})();

/* F) Erscheinungsbild Hell · Automatisch · Dunkel (Logo antippen → Farbgestaltung). Automatisch folgt der Systemeinstellung.
   Dunkel wird über einen Farbfilter erzeugt (Farbtöne der Noten bleiben erkennbar, Bilder werden zurückgedreht). Zurücknehmen: diesen Block entfernen. */
(()=>{
 const KEY='classroom-manager-appearance-v1',mq=matchMedia('(prefers-color-scheme: dark)');
 const get=()=>{try{return localStorage.getItem(KEY)||'auto'}catch{return 'auto'}};
 const apply=()=>{const v=get(),dark=v==='dark'||(v==='auto'&&mq.matches);document.documentElement.classList.toggle('classroom-dark',dark);for(const b of document.querySelectorAll('[data-appearance]'))b.setAttribute('aria-checked',String(b.dataset.appearance===v))};
 mq.addEventListener?.('change',apply);window.addEventListener('storage',e=>{if(e.key===KEY)apply()});
 function inject(){const d=document.querySelector('.classroom-theme-dialog');if(!d||document.querySelector('.appearance-row'))return;
  const row=document.createElement('div');row.className='appearance-row';row.innerHTML='<span>Erscheinungsbild</span><div class="appearance-seg" role="radiogroup" aria-label="Erscheinungsbild"><button type="button" role="radio" data-appearance="light">Hell</button><button type="button" role="radio" data-appearance="auto" title="Wie in den Systemeinstellungen">Automatisch</button><button type="button" role="radio" data-appearance="dark">Dunkel</button></div>';
  row.querySelectorAll('[data-appearance]').forEach(b=>b.onclick=()=>{try{localStorage.setItem(KEY,b.dataset.appearance)}catch{}apply()});
  const choices=d.querySelector('.classroom-theme-choices');(choices||d.querySelector('p')||d.firstChild).before(row);apply()}
 new MutationObserver(inject).observe(document.body||document.documentElement,{childList:true});
 const st=document.createElement('style');st.textContent='html.classroom-dark{filter:invert(.9) hue-rotate(180deg);background:#fff}html.classroom-dark img,html.classroom-dark video{filter:invert(1) hue-rotate(180deg)}html.classroom-dark dialog{filter:invert(.9) hue-rotate(180deg)}html.classroom-dark dialog img{filter:none}/* 9.46: CSS wieder exakt wie 9.34 (Statusleiste); Hilfe auf dem iPhone (nicht modal, liegt im Seitenfilter) per Klasse ausnehmen */html.classroom-dark dialog.cm-nonmodal{filter:none}html.classroom-dark dialog.cm-nonmodal img{filter:invert(1) hue-rotate(180deg)}@media print{html.classroom-dark,html.classroom-dark dialog{filter:none!important}}'
  +'.appearance-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:6px 0 14px}.appearance-row>span{font-weight:650}.appearance-seg{display:inline-flex;gap:2px;padding:3px;border-radius:11px;background:#e7edf6}.appearance-seg>button{height:32px;padding:0 12px;border:0;border-radius:8px;background:transparent;color:#66778f;font:inherit;font-size:14.4px;cursor:pointer}.appearance-seg>button[aria-checked=true]{background:#fff;color:#243247;font-weight:650;box-shadow:0 2px 5px #233d6014}';
 document.head.append(st);apply();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{apply();inject()},{once:true});else inject();
})();

/* D) Navigationsmenü: Ab drei „＋“-Buttons in einer Zeile erscheint stattdessen „＋ Hinzufügen ▾“ mit Menü. Zurücknehmen: diesen Block entfernen. */
(()=>{
 function upgrade(){
  for(const m of document.querySelectorAll('.nav-add-menu'))if(!m.__btn?.isConnected)m.remove();
  /* 15.21: Klassenzeile – „＋ Klasse“ und „＋ Aus Listen“ werden zu „＋ Klasse ▾“ mit Menü (Neue Klasse · Aus Klassen-/Kurslisten) */
  for(const row of document.querySelectorAll('.compact-navigation-row')){
   if(row.querySelector(':scope .nav-add-menu-button'))continue;const ys=row.querySelector('.ys-quick'),cls=ys&&[...row.querySelectorAll('.add-subject-button')].find(b=>b!==ys&&/Klasse/.test(b.textContent));if(!ys||!cls||ys.getClientRects().length===0)continue;
   ys.classList.add('nav-add-bundled');cls.classList.add('nav-add-bundled');
   const wrap=document.createElement('span');wrap.className='nav-add-wrap';const btn=document.createElement('button');btn.type='button';btn.className='add-subject-button nav-add-menu-button';btn.setAttribute('aria-haspopup','menu');btn.setAttribute('aria-expanded','false');btn.textContent='＋';btn.dataset.plusLabel='Klasse';
   const menu=document.createElement('div');menu.className='nav-add-menu';menu.setAttribute('role','menu');menu.hidden=true;
   for(const [b,t,sub] of [[cls,'Neue Klasse','Namen selbst eintragen oder einfügen'],[ys,'Aus Klassen-/Kurslisten','PDF-Listen der Schule einlesen']]){const it=document.createElement('button');it.type='button';it.setAttribute('role','menuitem');it.innerHTML=t+'<small style="display:block;color:#66758a;font-size:12px;margin-top:1px;white-space:normal">'+sub+'</small>';it.onclick=e=>{e.stopPropagation();menu.hidden=true;b.click()};menu.append(it)}
   btn.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden;btn.setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden){const r=btn.getBoundingClientRect();menu.style.top=(r.bottom+6)+'px';menu.style.left=Math.min(r.left,innerWidth-250)+'px'}};
   menu.__btn=btn;wrap.append(btn);document.body.append(menu);cls.after(wrap)}
  for(const row of document.querySelectorAll('.compact-navigation-row')){
   if(row.querySelector(':scope .nav-add-menu-button'))continue;
   const adds=[...row.querySelectorAll('.add-subject-button')].filter(b=>!b.closest('.hide')&&!b.hidden&&b.getClientRects().length>0);
   if(adds.length<3)continue;
   adds.forEach(b=>b.classList.add('nav-add-bundled'));
   const wrap=document.createElement('span');wrap.className='nav-add-wrap';
   const btn=document.createElement('button');btn.type='button';btn.className='add-subject-button nav-add-menu-button';btn.setAttribute('aria-haspopup','menu');btn.setAttribute('aria-expanded','false');btn.textContent='＋';btn.dataset.plusLabel='Bereich';
   const menu=document.createElement('div');menu.className='nav-add-menu';menu.setAttribute('role','menu');menu.hidden=true;
   for(const b of adds){const it=document.createElement('button');it.type='button';it.setAttribute('role','menuitem');it.textContent=b.textContent.replace(/^＋\s*/,'');it.onclick=e=>{e.stopPropagation();menu.hidden=true;b.click()};menu.append(it)}
   btn.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden;btn.setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden){const r=btn.getBoundingClientRect();menu.style.top=(r.bottom+6)+'px';menu.style.left=Math.min(r.left,innerWidth-230)+'px'}};
   menu.__btn=btn;wrap.append(btn);document.body.append(menu);(adds.at(-1).parentElement||row).append(wrap);
  }
  /* 15.22: Plus-Knöpfe der Navigation zeigen nur „＋“ – die Zeile sagt, was hinzukommt; Name als Hinweis beim Darüberfahren */
  for(const b of document.querySelectorAll('.compact-navigation-row .add-subject-button')){const lab=b.dataset.plusLabel||b.textContent.replace(/[＋+▾]/g,'').trim();if(!lab)continue;b.dataset.plusLabel=lab;if(b.textContent!=='＋')b.textContent='＋';b.classList.add('nav-plus');const t=lab+' hinzufügen';if(b.title!==t)b.title=t;if(b.getAttribute('aria-label')!==t)b.setAttribute('aria-label',t);/* 15.23: quadratisch – Breite = Höhe */const h=Math.round(b.getBoundingClientRect().height);if(h>20){const w=h+'px';if(b.style.width!==w){b.style.setProperty('width',w,'important');b.style.setProperty('min-width',w,'important');b.style.setProperty('max-width',w,'important');b.style.setProperty('flex','0 0 auto','important')}}}
 }
 document.addEventListener('click',e=>{for(const m of document.querySelectorAll('.nav-add-menu')){if(!m.__btn?.isConnected){m.remove();continue}if(!m.hidden&&!m.contains(e.target)&&!m.__btn.contains(e.target)){m.hidden=true;m.__btn.setAttribute('aria-expanded','false')}}});
 let q=false;const sched=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;upgrade()})};
 const start=()=>{classroomOnDomChange(sched);sched()};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
 const st=document.createElement('style');st.textContent='.compact-navigation-row .nav-add-bundled{display:none!important}.compact-navigation-row .add-subject-button.nav-plus{min-width:0;box-sizing:border-box;padding-left:0!important;padding-right:0!important;justify-content:center;font-size:20px!important;line-height:1}.nav-add-wrap{position:relative;display:inline-flex}.nav-add-menu{position:fixed;z-index:9500;min-width:210px;padding:6px;border:1px solid #d6dfec;border-radius:12px;background:#fff;box-shadow:0 10px 26px #233d6026;display:flex;flex-direction:column;gap:2px}.nav-add-menu[hidden]{display:none}.nav-add-menu>button{text-align:left;padding:9px 12px;border:0;border-radius:8px;background:transparent;color:#243247;font:inherit;font-size:14.4px;cursor:pointer;white-space:nowrap}.nav-add-menu>button:hover,.nav-add-menu>button:focus-visible{background:#eef3fa}';document.head.append(st);
})();

/* 15.33: Navigationsmenü neu – Zeilen mit Überschrift (Fach, Klasse, Halbjahr, Quartal, Seite), Auswahl dunkelblau, Plus und Zahnrad rechts.
   Markiert sichtbare erste/letzte Zeile und in jeder Zeile die erste/letzte sichtbare Leiste (für die runden Enden). */
(()=>{const LBL=[['subject-picker','Fach'],['class-picker','Klasse'],['half-year-picker','Halbjahr'],['shared-quarter-picker','Quartal'],['exam-picker','Seite']];
 const vis=e=>e.getClientRects().length>0&&getComputedStyle(e).display!=='none';
 function mark(){for(const fl of document.querySelectorAll('.compact-navigation-flyout')){const rows=[...fl.querySelectorAll(':scope>.compact-navigation-row')];
   for(const r of rows){const l=(LBL.find(([c])=>r.classList.contains(c))||[])[1]||'';if((r.dataset.cnLabel||'')!==l)r.dataset.cnLabel=l;
    const navs=[...r.querySelectorAll(':scope>nav')].filter(vis);for(const n of r.querySelectorAll(':scope>nav')){n.classList.toggle('cn-n1',n===navs[0]);n.classList.toggle('cn-nl',n===navs[navs.length-1])}}
   const v=rows.filter(vis);for(const r of rows){r.classList.toggle('cn-r1',r===v[0]);r.classList.toggle('cn-rl',r===v[v.length-1])}}}
 let q=false;const sched=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;mark()})};
 new MutationObserver(sched).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style']});
 addEventListener('resize',sched);sched();
})();

/* 15.34: Symbolleiste oben neu – eine weiße Leiste mit Rahmen, Symbole ohne eigenen Rahmen, Gruppen mit Trennstrich,
   Zähler/Klassen als Pille über dem Symbol, „Backup ▾“ als Menü (Jetzt sichern, Wiederherstellen, weitere Optionen). Nicht am iPhone. */
(()=>{const bar=document.querySelector('.classroom-global-actions');if(!bar)return;
 const S='html:not(.is-phone) .app-header .classroom-global-actions';
 const st=document.createElement('style');st.textContent=
  S+':not(#_){display:flex;align-items:center;gap:0;padding:2px 4px;background:#fff;border:1px solid #d3dae5;border-radius:12px;box-shadow:0 1px 2px #1c2b460f;overflow:visible}'
 +S+'>.classroom-help-button:not(#_):not(#__){order:1!important}'+S+'>.cm-hpin:not(#_):not(#__){order:2!important}'+S+'>.hb-open:not(#_):not(#__){order:4!important}'+S+'>.classroom-now-split:not(#_):not(#__){order:5!important}'+S+'>.cr-bell:not(#_):not(#__){order:3!important}'+S+'>.classroom-privacy-button:not(#_):not(#__){order:6!important}'+S+'>#classroomUndoButton:not(#_):not(#__){order:7!important}'+S+'>.cb-split:not(#_):not(#__){order:8!important}'
 +S+'>button:not(#_):not(#__),'+S+'>.classroom-now-split>button:not(#_):not(#__){position:relative;height:34px!important;min-height:34px!important;width:auto!important;min-width:32px!important;padding:0 6px!important;margin:0!important;border:0!important;border-radius:8px!important;background:transparent!important;box-shadow:none!important;color:#2f5f9b;flex:none}'
 +S+'>#classroomUndoButton:not(#_):not(#__){color:#a56522}'+S+'>#classroomUndoButton:disabled:not(#_):not(#__){color:#c9b39a}'
 +S+'>button:not(#_):not(#__):hover,'+S+'>.classroom-now-split>button:not(#_):not(#__):hover{background:#f0f3f7!important}'
 +S+'>.classroom-now-split:not(#_){display:inline-flex;align-items:center;height:34px;gap:0;padding:0;margin:0;border:0!important;background:none!important;box-shadow:none!important;border-radius:0}'
 +S+'>.classroom-now-split>*+*:not(#_){border-left:0!important}'+S+'>.classroom-now-split>button:not(#_):not(#__):not(#___){display:inline-flex!important;align-items:center;justify-content:center;top:0!important;transform:none!important}'
 /* Trennstriche vor den Gruppen */
 +S+'>:is(.cm-hpin,.hb-open,.classroom-privacy-button,.cb-split):not(#_):not(#__){margin-left:9px!important}'
 +S+'>:is(.cm-hpin,.hb-open,.classroom-privacy-button,.cb-split)::after{content:"";position:absolute;left:-5px;top:7px;bottom:7px;width:1px;background:#e0e5ec;pointer-events:none}'
 +S+'>:is(.classroom-now-split,.cb-split){position:relative}'
 /* Pillen über dem Symbol, alle auf einer Höhe */
 +S+' :is(.cn-pill,.cm-hpin-n,.cr-dot):not(#_):not(#__){position:absolute!important;top:-11px!important;bottom:auto!important;right:auto!important;left:calc(50% - 2px)!important;transform:none!important;margin:0!important;font:700 10.5px/14px Inter,system-ui,sans-serif!important;padding:1px 6px!important;min-width:0!important;height:auto!important;border-radius:999px!important;border:0!important;box-shadow:0 0 0 2px #fff!important;white-space:nowrap;z-index:3}'
 /* Backup: nur noch ein Knopf mit Menü */
 +S+'>.cb-split:not(#_):not(#__){display:inline-flex;gap:0;padding:0;border:0!important;background:none!important;box-shadow:none!important;border-radius:0}'
 +S+'>.cb-split>.cb-quick:not(#_):not(#__){display:none!important}'
 +S+'>.cb-split>#classroomBackupButton:not(#_):not(#__){height:34px!important;min-height:34px!important;padding:0 8px 0 9px!important;margin:0!important;border:0!important;border-radius:8px!important;background:transparent!important;box-shadow:none!important;color:#2f5f9b;font-weight:600;font-size:15px;display:inline-flex;align-items:center;gap:5px}'
 +S+'>.cb-split>#classroomBackupButton:not(#_):not(#__):hover{background:#f0f3f7!important}'
 +S+'>.cb-split>#classroomBackupButton:not(#_):not(#__):not(#___){padding-right:26px!important;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%232f5f9b%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E") right 7px center/14px no-repeat!important}'+S+'>.cb-split>#classroomBackupButton:not(#_):not(#__):not(#___):hover{background-color:#f0f3f7!important}'+S+'>.classroom-help-button:not(#_):not(#__){font-size:12.5px!important;font-weight:800;width:32px!important}'+S+'>.classroom-help-button::before{content:"";position:absolute;left:50%;top:50%;width:17px;height:17px;margin:-10.3px 0 0 -10.3px;border:1.8px solid currentColor;border-radius:50%}'
 /* Bereichsumschalter: Auswahl dunkelblau wie im Navigationsmenü */
 +'html:not(.is-phone) .app-header .module-tabs:not(#_):not(#__){background:#eceef2!important;border:0!important;box-shadow:none!important;padding:3px!important;height:40px;box-sizing:border-box;align-items:center}'+'html:not(.is-phone) .app-header .module-tabs button:not(#_):not(#__):not(#___){height:34px!important;min-height:34px!important;padding-top:0!important;padding-bottom:0!important;display:inline-flex;align-items:center;border-radius:9px!important}'
 +'html:not(.is-phone) .app-header .module-tabs button:not(#_):not(#__){color:#4a5262;background:transparent;box-shadow:none;border:0}'
 +'html:not(.is-phone) .app-header .module-tabs button[aria-selected=true]:not(#_):not(#__){background:#2f5f9b!important;color:#fff!important;box-shadow:0 1px 2px #2f5f9b55!important}'
 +'.cb-menu{position:fixed;z-index:9500;min-width:230px;padding:6px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px #0000000f,0 12px 30px #1c2b4626;display:flex;flex-direction:column;gap:1px}.cb-menu[hidden]{display:none}'
 +'.cb-menu>button{display:flex;align-items:center;gap:10px;text-align:left;padding:8px 10px;border:0;border-radius:8px;background:transparent;color:#243247;font:inherit;font-size:14.4px;cursor:pointer;white-space:nowrap}.cb-menu>button:hover,.cb-menu>button:focus-visible{background:#eef3fa}.cb-menu>button svg{width:18px;height:18px;flex:none;color:#2f5f9b}.cb-menu hr{border:0;border-top:1px solid #edf0f4;margin:4px 6px}';
 document.head.append(st);
 const I=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
 let menu=null,pass=false;
 function close(){if(menu){menu.hidden=true}}
 function open(btn){if(!menu){menu=document.createElement('div');menu.className='cb-menu';menu.setAttribute('role','menu');
   menu.innerHTML='<button type="button" role="menuitem" data-a="save">'+I('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>')+'Jetzt sichern</button><button type="button" role="menuitem" data-a="restore">'+I('<path d="M12 20V9M7 13l5-5 5 5M5 4h14"/>')+'Wiederherstellen …</button><hr><button type="button" role="menuitem" data-a="more">'+I('<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>')+'Alle Backup-Optionen …</button>';
   document.body.append(menu);menu.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;close();const a=b.dataset.a;
    if(a==='save')document.getElementById('classroomQuickBackup')?.click();else if(a==='restore')document.getElementById('classroomQuickRestore')?.click();else{pass=true;try{document.getElementById('classroomBackupButton')?.click()}finally{pass=false}}})}
  menu.hidden=false;const r=btn.getBoundingClientRect(),w=menu.offsetWidth;menu.style.top=Math.round(r.bottom+8)+'px';menu.style.left=Math.round(Math.max(8,Math.min(innerWidth-w-8,r.right-w)))+'px';menu.querySelector('button')?.focus({preventScroll:true})}
 document.addEventListener('click',e=>{const b=e.target.closest('#classroomBackupButton');/* nur echte Klicks – Aufrufe aus dem Code (z. B. Erinnerung „Backup jetzt“) öffnen weiter direkt das Backup-Fenster */if(b&&e.isTrusted&&!pass&&!document.documentElement.classList.contains('is-phone')){e.preventDefault();e.stopImmediatePropagation();if(menu&&!menu.hidden)close();else open(b);return}if(menu&&!menu.hidden&&!e.target.closest('.cb-menu'))close()},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('resize',close);
})();
;

/* ==== unit-preview.js ==== */
/* 11.22: „Ansehen“ am Mac – Vorschau einer Schülerseite (Übersetzungs-Trainer, Übungen, Lerneinheiten) oder einer Liste,
   ohne QR. Die Seite läuft mit ?vorschau=1: Speicher nur im Arbeitsspeicher, nichts wird gespeichert, keine Abgabe. */
(()=>{
 const css=`.cmpv{position:fixed;inset:0;z-index:2147483000;background:rgba(20,30,48,.42);display:flex;align-items:stretch;justify-content:center;padding:18px}
.cmpv-box{background:var(--paper,#fff);border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.3);display:flex;flex-direction:column;width:min(1100px,100%);overflow:hidden}
.cmpv-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;background:#fff6e5;border-bottom:1px solid #f1d8a8;color:#7a4b00;font-weight:600}
.cmpv-t{flex:1;min-width:200px;font-size:.95rem}
.cmpv-list p,.cmpv-list li{text-align:justify;-webkit-hyphens:auto;hyphens:auto}.cmpv-i{display:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.cmpv-bar button{height:40px;border-radius:10px;border:1px solid #d9c49a;background:#fff;color:#243247;font:inherit;font-weight:600;padding:0 14px;cursor:pointer}
.cmpv-bar button:hover{background:#fffaf0}
.cmpv-sol[hidden]{display:none!important}.cmpv-sheet[hidden]{display:none!important}.cmpv-bar button.cmpv-sheet[aria-pressed=true],.cmpv-bar button.cmpv-sol[aria-pressed=true]{background:#fff4e0;border-color:#e8a23a;color:#c2410c}
.cmpv-sol input{appearance:none;width:42px;height:24px;border-radius:12px;background:#c9d2df;position:relative;cursor:pointer;margin:0;transition:background .15s}
.cmpv-sol input::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s}
.cmpv-sol input:checked{background:#e8590c}.cmpv-sol input:checked::after{left:21px}
.cmpv iframe{flex:1;border:0;width:100%;background:#f6f8fc}
.cmpv-list{flex:1;overflow:auto;padding:16px 20px;color:#243247}
.cmpv-list h3{margin:14px 0 6px;font-size:.95rem;color:#66758a;text-transform:uppercase;letter-spacing:.04em}
.cmpv-list table{border-collapse:collapse;width:100%}.cmpv-list td{padding:6px 8px;border-bottom:1px solid #e6ebf3;vertical-align:top}
.cmpv-list td:first-child{font-weight:600;width:34%}.cmpv-list .info{color:#66758a;width:22%}
.cmpv-list .sol{color:#1f6b3a}.cmpv-list:not(.on) .sol{color:transparent;background:repeating-linear-gradient(90deg,#eef2f8 0 6px,#f6f8fc 6px 12px);border-radius:4px}
.cmpv-list .cmpv-note{color:#66758a;margin:0 0 8px}
.cmpv-t svg{width:18px;height:18px;vertical-align:-3px;margin-right:6px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:700px){.cmpv{padding:0}.cmpv-box{border-radius:0}/* 12.71: iPhone – Vorschau-Leiste in einer Zeile, Knöpfe als Symbole */.cmpv-bar{flex-wrap:nowrap!important;max-width:100vw;box-sizing:border-box}.cmpv-bar>.cmpv-t{flex:1 1 0%!important;width:auto!important;min-width:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cmpv-box{max-width:100vw}.cmpv-ns{display:none}.cmpv-bar>button{width:40px!important;min-width:40px!important;height:40px!important;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center;flex:none!important}.cmpv-bar>button[hidden]{display:none!important}.cmpv-bar>button .cmpv-l{display:none}.cmpv-bar>button .cmpv-i{display:block}
 /* 11.92: iPhone – oben nur die Überschrift (eine Zeile), darunter alle Knöpfe in einer Zeile */
 .cmpv-bar{gap:8px 6px;padding:8px 10px calc(8px);padding-top:max(8px,env(safe-area-inset-top))}
 .cmpv-t{flex:1 0 100%;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.9rem}
 .cmpv-t .cmpv-ns,.cmpv-bar .cmpv-xl{display:none}
 .cmpv-bar button{flex:1 1 auto;min-width:0;height:36px;padding:0 8px;font-size:.82rem;white-space:nowrap}}`;
 const st=document.createElement('style');st.textContent=css;document.head.append(st);
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let cur=null;
 function close(){if(!cur)return;cur.remove();cur=null;document.removeEventListener('keydown',key,true)}
 function key(e){if(e.key==='Escape'){e.preventDefault();close();return}
  /* 11.61: Pfeiltasten blättern in der Vorschau durch die Stationen (auch wenn der Fokus noch außerhalb der Seite liegt) */if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!(e.target&&(e.target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)))){try{const w=cur?.querySelector('iframe')?.contentWindow;if(typeof w?.cmPreviewStep==='function'){e.preventDefault();w.cmPreviewStep(e.key==='ArrowRight'?1:-1)}}catch{}}}
 /* o={title,url}  oder  o={title,html,solutions:true}  (html: Elemente mit class="sol" sind Lösungen) */
 window.classroomPreview=function(o){close();
  const box=document.createElement('div');box.className='cmpv';box.setAttribute('role','dialog');box.setAttribute('aria-label','Vorschau');
  box.innerHTML='<div class="cmpv-box"><div class="cmpv-bar"><span class="cmpv-t"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>Vorschau · '+esc(o.title||'')+(o.keep?'':'<span class="cmpv-ns"> · nichts wird gespeichert</span>')+'</span>'
   +'<button type="button" class="cmpv-sol" aria-pressed="false" hidden title="Lösungen direkt in der Seite zeigen – Station für Station" aria-label="Lösungen"><svg class="cmpv-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span class="cmpv-l">Lösungen</span></button>'
   +'<button type="button" class="cmpv-sheet" aria-pressed="false" hidden title="Alle Lösungen auf einer Seite (wie im Lehrerband)" aria-label="Lösungsblatt"><svg class="cmpv-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M10 12h5M10 15.5h5M10 8.5h2"/></svg><span class="cmpv-l">Lösungsblatt</span></button>'
   +(o.url&&!o.noStudent?'<button type="button" data-restart title="Seite frisch laden – so wie ein Schüler sie zum ersten Mal sieht" aria-label="Von vorn"><svg class="cmpv-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg><span class="cmpv-l">Von vorn<span class="cmpv-xl"> beginnen</span></span></button>':'')
   +'<button type="button" data-close aria-label="Schließen"><svg class="cmpv-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span class="cmpv-l">Schließen</span></button></div>'
   +(o.url?'<iframe title="Vorschau"></iframe>':'<div class="cmpv-list">'+(o.html||'')+'</div>')+'</div>';
  document.body.append(box);cur=box;document.addEventListener('keydown',key,true);
  box.addEventListener('click',e=>{if(e.target===box)close()});box.querySelector('[data-close]').onclick=close;
  /* 11.42: Knopf „Lösungen“ statt Schalter (links neben „Als Schüler starten“) */
  const sol=box.querySelector('.cmpv-sol'),chk={get checked(){return sol.getAttribute('aria-pressed')==='true'},set checked(v){sol.setAttribute('aria-pressed',String(!!v))},onchange:null};sol.onclick=()=>{chk.checked=!chk.checked;chk.onchange?.()};
  const sh=box.querySelector('.cmpv-sheet');sh.onclick=()=>{const on=sh.getAttribute('aria-pressed')!=='true';sh.setAttribute('aria-pressed',String(on));try{box.querySelector('iframe')?.contentWindow?.cmSolutionSheet?.(on)}catch{}};
  const offMsg=e=>{if(e.data&&e.data.type==='cm-sol-off'&&cur===box)sh.setAttribute('aria-pressed','false')};addEventListener('message',offMsg);box.addEventListener('remove',()=>removeEventListener('message',offMsg));
  if(o.url){const fr=box.querySelector('iframe');
   const load=()=>{chk.checked=false;sol.hidden=true;sh.hidden=true;sh.setAttribute('aria-pressed','false');fr.src='about:blank';setTimeout(()=>{fr.src=o.url},30)};
   /* die Seite meldet ihren Lösungs-Schalter evtl. erst nach dem Entpacken des Links – kurz nachsehen */fr.addEventListener('load',()=>{let n=0;const look=()=>{try{const w=fr.contentWindow;if(!w||w.location.href==='about:blank')return;if(typeof w.cmPreviewSolutions==='function'){sol.hidden=false;sh.hidden=typeof w.cmSolutionSheet!=='function';if(chk.checked)w.cmPreviewSolutions(true);return}}catch{return}if(++n<30)setTimeout(look,100)};look()});
   chk.onchange=()=>{try{fr.contentWindow.cmPreviewSolutions?.(chk.checked)}catch{}};
   const rs=box.querySelector('[data-restart]');if(rs)rs.onclick=load;load()}
  else{const L=box.querySelector('.cmpv-list');if(o.solutions){sol.hidden=false;chk.onchange=()=>L.classList.toggle('on',chk.checked)}else L.classList.add('on')}
  box.querySelector('[data-close]').focus();return box};
 window.classroomPreview.close=close;
})();
;

/* ==== arrow-nav.js ==== */
/* 15.62: Pfeiltasten ← → lösen überall die sichtbaren Vor-/Zurück-Knöpfe aus (Tage, Stunden, Termine, Personen, Monate …).
   Gesucht wird im obersten offenen Fenster, sonst auf der Seite; nicht in Eingabefeldern und nicht, wenn ein Fenster die Taste schon selbst nutzt. */
(()=>{
 if(window.__cmArrowNav)return;window.__cmArrowNav=1;
 const PREV=/^(vorherige[rs]?|vorige[rs]?|früher)\b/i,NEXT=/^(nächste[rs]?|später)\b/i,SKIP=/nächster platz/i;
 const vis=el=>!!(el&&el.getClientRects().length&&!el.disabled&&!el.closest('[hidden],[inert]')&&getComputedStyle(el).visibility!=='hidden');
 const lab=b=>(b.getAttribute('aria-label')||b.title||'').trim();
 function scope(){const open=[...document.querySelectorAll('dialog[open]')];if(open.length)return open.at(-1);const ov=[...document.querySelectorAll('.vt-relq,.cm-overlay-open')].filter(vis);return ov.at(-1)||document.body}
 function find(root,re){return [...root.querySelectorAll('button,[role=button],a[aria-label]')].find(b=>{const l=lab(b);return l&&re.test(l)&&!SKIP.test(l)&&vis(b)})}
 addEventListener('keydown',e=>{
  if(e.defaultPrevented||(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.closest?.('[role=slider],[role=tablist],[role=radiogroup],[role=menu]')))return;
  const root=scope();if(!root)return;const b=find(root,e.key==='ArrowLeft'?PREV:NEXT);if(!b)return;
  e.preventDefault();b.click()});
})();
;
