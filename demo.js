/* Demo: führt die echte App mit Beispielklassen vor – Themen und Nummern wie in der Broschüre, Punkt für Punkt.
   Die App läuft im Rahmen; demo-schutz.js gibt ihr dort einen eigenen Speicher (cmDemo), echte Daten bleiben unberührt. */
(()=>{
 /* Speicher, der nur im Arbeitsspeicher liegt */
 function speicher(alt){const m=new Map(alt),A={getItem:k=>m.get(String(k))??null,setItem:(k,v)=>{m.set(String(k),String(v))},removeItem:k=>{m.delete(String(k))},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null};
  return new Proxy({},{get:(_,k)=>k==='length'?m.size:k===Symbol.iterator?undefined:A[k]??m.get(k),set:(_,k,v)=>{/* setItem und removeItem ersetzt die App (sperre.js) */if(k in A)A[k]=v;else m.set(String(k),String(v));return true},deleteProperty:(_,k)=>{m.delete(k);return true},has:(_,k)=>k in A||m.has(k),ownKeys:()=>[...m.keys()],getOwnPropertyDescriptor:(_,k)=>m.has(k)?{value:m.get(k),writable:true,enumerable:true,configurable:true}:undefined})}
 const TAG=new Date(2026,10,10,10,0).getTime(),D=window.cmDemo={};
 function frisch(){D.id='demo-'+Date.now()+'-';/* „Heute“ öffnet sich zu Stundenbeginn sonst von selbst */D.localStorage=speicher([['classroom-timetable-applied-v1','2026-11-10:2'],/* Farbe und Hell/Dunkel wie eingestellt */...[['classroom-manager-theme-v1','blue'],['classroom-manager-appearance-v1','auto']].map(([k,sonst])=>[k,localStorage.getItem(k)||sonst]),['classroom-lehrkraft-v1','T. Muster'],/* „+ Test“ zeigt gleich das Fenster, nicht erst die Latein-Tests */['classroom-latein-on-v1','0'],['notenrechner-ferien-v1',JSON.stringify([{name:'Herbstferien',from:'2026-10-12',to:'2026-10-24'}])],/* ohne Hinweis auf Safari und fehlendes Backup */['classroom-manager-safari-hint-v1','1'],['classroom-manager-last-backup-v1',String(TAG)],['notenrechner-elternbrief-vorlagen-v1',JSON.stringify({iserv:'https://musterschule.example/iserv/parentletter/create/new'})]]);D.sessionStorage=speicher();D.versatz=TAG-Date.now();aufraeumen()}
 async function aufraeumen(){try{for(const {name} of await indexedDB.databases())if(/^demo-\d+-/.test(name)&&!name.startsWith(D.id))indexedDB.deleteDatabase(name)}catch{}}

 const $=s=>document.querySelector(s),buehne=$('#buehne'),punkt=$('#punkt'),schutz=$('#schutz');let rahmen=null;
 const app=()=>rahmen?.contentWindow,ansicht=n=>app()?.document.getElementById('view-'+n)?.contentWindow;
 const HANDY=()=>innerWidth<600;
 /* kleine Fenster und iPad hochkant: Die App bekommt mindestens 1180 × 860 px und wird passend verkleinert, sonst wechselt sie in die Ansicht fürs quere iPhone und vieles liegt außerhalb des Bildes */
 let Z=1;function groesse(){Z=HANDY()?1:Math.max(.6,Math.min(1,buehne.clientHeight/860,buehne.clientWidth/1180));if(rahmen)rahmen.style.cssText=Z<1?`width:${100/Z}%;height:${100/Z}%;transform:scale(${Z});transform-origin:0 0`:''}
 addEventListener('resize',groesse);

 /* Ablauf: jeder Schritt wartet hier – für Pause, Vorspulen und Abbruch */
 let lauf=0,abbruch=false,laeuft=Promise.resolve(),pause=false,schnell=false;class Stopp extends Error{}
 /* im Schnelldurchlauf nur, bis die App gespeichert und neu gezeichnet hat */const fertig=()=>{try{return !A().eval('classroomRPC.size')&&!S().eval('quickPending')}catch{return true}};
 async function warte(ms){const t0=performance.now();let ruhig=0;for(;;){if(abbruch)throw new Stopp;const t=performance.now()-t0;ruhig=fertig()?ruhig+1:0;if(!pause&&(schnell?t>3000||t>=ms/10&&(ms<400||ruhig>2):t>=ms))return;await new Promise(r=>setTimeout(r,30))}}
 async function finde(w,s){for(let i=0;i<120;i++){const e=typeof s==='function'?s(w()):[...(w()?.document?.querySelectorAll(s)||[])].find(e=>e.getClientRects().length);if(e)return e;await new Promise(r=>setTimeout(r,40));await warte(0)}throw new Error('Nicht gefunden: '+s)}
 const mitte=e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
 /* wohin der Punkt zeigt: in breiten Zeilen auf den Text am Anfang statt in die leere Mitte */function ort(e){let [x,y]=mitte(e),w=e.ownerDocument.defaultView;const q=e.getBoundingClientRect();if(q.width>360)x=q.left+110;while(w!==window&&w.frameElement){const r=w.frameElement.getBoundingClientRect(),z=w===app()?Z:1;x=x*z+r.left;y=y*z+r.top;w=w===app()?window:w.parent}const b=buehne.getBoundingClientRect();return [x-b.left,y-b.top]}
 /* Element ins Bild holen, nur im eigenen Dokument (scrollIntoView verschiebt sonst auch die App im Rahmen); art = nah | start | mitte */
 function bild(e,art,weich){const D=e.ownerDocument,W=D.defaultView;for(let t=e.parentElement;t;t=t.parentElement){const wurzel=t===D.documentElement||t===D.body,cs=W.getComputedStyle(t),kann=(a,b,o)=>a>b+4&&(wurzel||/auto|scroll/.test(o)),y=kann(t.scrollHeight,t.clientHeight,cs.overflowY),x=kann(t.scrollWidth,t.clientWidth,cs.overflowX);if(!y&&!x)continue;
  const r=e.getBoundingClientRect(),R=wurzel?{top:0,left:0,bottom:W.innerHeight,right:W.innerWidth}:t.getBoundingClientRect(),nah=(a,b,A,B)=>a<A?a-A-10:b>B?Math.min(b-B+10,a-A-10):0;
  t.scrollBy({top:!y?0:art==='start'?r.top-R.top-10:art==='mitte'?(r.top+r.bottom-R.top-R.bottom)/2:nah(r.top,r.bottom,R.top,R.bottom),left:x?nah(r.left,r.right,R.left,R.right):0,behavior:weich?'smooth':'instant'});/* außen genügt es, wenn der gerollte Bereich zu sehen ist */if(y&&art!=='nah'){e=t;art='nah'}}}
 let px=0,py=0;
 async function hin(x,y,ms){const x0=px,y0=py,weg=Math.hypot(x-x0,y-y0);ms??=Math.min(950,350+weg*.9);if(schnell)ms=0;const t0=performance.now();let hielt=0;
  for(;;){if(pause){hielt=hielt||performance.now()}await warte(0);const t=ms?Math.min(1,(performance.now()-t0-0)/ms):1,k=t<.5?2*t*t:1-(2-2*t)**2/2;px=x0+(x-x0)*k;py=y0+(y-y0)*k;punkt.style.transform=`translate(${px}px,${py}px)`;if(t>=1)return;await new Promise(requestAnimationFrame)}}
 function kreis(){if(schnell)return;const k=document.createElement('div');k.className='kreis';k.style.transform=punkt.style.transform;buehne.append(k);setTimeout(()=>k.remove(),650)}
 function ereignis(e,art,x,y){const w=e.ownerDocument.defaultView,o={bubbles:true,cancelable:true,composed:true,view:w,clientX:x,clientY:y,button:0,buttons:/up|click/.test(art)?0:1};e.dispatchEvent(art.startsWith('pointer')?new w.PointerEvent(art,{...o,pointerId:77,isPrimary:true,pointerType:'mouse'}):new w.MouseEvent(art,o))}

 /* Zelle hinter stehenden Tabellenspalten hervorholen */function frei(e){let t=e.closest('td');while(t&&!(t.scrollWidth>t.clientWidth+4&&/auto|scroll/.test(e.ownerDocument.defaultView.getComputedStyle(t).overflowX)))t=t.parentElement;for(let i=0;t&&i<30&&!e.contains(e.ownerDocument.elementFromPoint(...mitte(e)));i++)t.scrollLeft+=30}

 /* Bausteine für die Themen */
 const d={
  warte,app,sitz:()=>ansicht('sitzplan'),noten:()=>ansicht('noten'),finde,
  async tipp(w,s){const e=await finde(w,s);bild(e,'nah');frei(e);await warte(60);punkt.classList.add('da');await hin(...ort(e));await warte(140);punkt.classList.add('druck');kreis();const [x,y]=mitte(e);ereignis(e,'pointerdown',x,y);ereignis(e,'mousedown',x,y);await warte(130);ereignis(e,'pointerup',x,y);ereignis(e,'mouseup',x,y);if(e.isConnected)e.click();punkt.classList.remove('druck');await warte(420);return e},
  async zieh(w,a,b){const e=await finde(w,a),z=await finde(w,b);punkt.classList.add('da');await hin(...ort(e));await warte(150);punkt.classList.add('druck');kreis();const [x,y]=mitte(e),[u,v]=mitte(z);ereignis(e,'pointerdown',x,y);
   for(let i=1;i<=24;i++){const X=x+(u-x)*i/24,Y=y+(v-y)*i/24;ereignis(e,'pointermove',X,Y);const o=ort(e),m=mitte(e);await hin(o[0]+(X-m[0])*Z,o[1]+(Y-m[1])*Z,26)}
   ereignis(e,'pointerup',u,v);punkt.classList.remove('druck');await warte(500)},
  async schreib(w,s,t){const e=await finde(w,s);e.focus();const f=Object.getOwnPropertyDescriptor(e.ownerDocument.defaultView[e.tagName==='TEXTAREA'?'HTMLTextAreaElement':'HTMLInputElement'].prototype,'value').set;for(let i=1;i<=t.length;i++){f.call(e,t.slice(0,i));e.dispatchEvent(new (e.ownerDocument.defaultView.Event)('input',{bubbles:true}));await warte(75)}await warte(300)},
  async waehle(w,s,v){const e=await d.tipp(w,s);e.value=v;e.dispatchEvent(new (e.ownerDocument.defaultView.Event)('change',{bubbles:true}));await warte(600)},
  /* bestimmte Stelle in einem Element antippen, als Anteil der Breite und Höhe */async stelle(w,s,fx,fy){const e=await finde(w,s);bild(e,'nah');await warte(200);const r=e.getBoundingClientRect(),x=r.left+r.width*fx,y=r.top+r.height*fy,[mx,my]=mitte(e),q=r.width>360?r.left+110:mx,[ox,oy]=ort(e);punkt.classList.add('da');await hin(ox+(x-q)*Z,oy+(y-my)*Z);punkt.classList.add('druck');kreis();for(const a of ['pointerdown','pointerup','click'])ereignis(/* beim Drücken neu gezeichnet */e.isConnected?e:e.ownerDocument.body,a,x,y);punkt.classList.remove('druck');await warte(600)},
  /* nur hinzeigen */async auf(w,s,ms=700){const e=await finde(w,s);bild(e,'nah');frei(e);await warte(60);punkt.classList.add('da');await hin(...ort(e));await warte(ms)},
  /* Abschnitt ganz ins Bild holen */async oben(w,s){bild(await finde(w,s),'start',true);await warte(800)},
  async zeige(w,s){bild(await finde(w,s),'mitte',true);await warte(700)},
  async rolle(w,s){const k=await finde(w,s),e=[k,...k.querySelectorAll('*')].find(x=>x.scrollHeight>x.clientHeight+20&&/auto|scroll/.test(x.ownerDocument.defaultView.getComputedStyle(x).overflowY));await warte(900);if(!e)return;for(const y of [1,2,0]){e.scrollTo({top:y*e.clientHeight*.6,behavior:'smooth'});await warte(1300)}},
  async schieb(w,s,dx){const e=await finde(w,s);bild(e,'mitte');await warte(200);punkt.classList.add('da');await hin(...ort(e));await warte(150);punkt.classList.add('druck');kreis();/* den erfundenen Zeiger kennt der Browser nicht */e.setPointerCapture=()=>{};const [x,y]=mitte(e),o=ort(e);ereignis(e,'pointerdown',x,y);
   for(let i=1;i<=20;i++){const X=x+dx*i/20;ereignis(e,'pointermove',X,y);await hin(o[0]+dx*i/20*Z,o[1],35)}
   ereignis(e,'pointerup',x+dx,y);punkt.classList.remove('druck');await warte(400)},
  platz:n=>w=>[...w.document.querySelectorAll('.cell.besetzt')].find(c=>(c.title||'').endsWith(', '+n))
 };

 /* Themen: Nummer, Titel und Untertitel wie in der Broschüre; Punkte: [Text, Ablauf]; handy = auch am iPhone, neu = ändert Klasse, Raum oder Ansicht, danach startet die App frisch; liest = ändert nichts */
 const S=d.sitz,A=d.app,NOTE=v=>`.classroom-quick button[data-rating-symbol="${v}"]`;
 /* Punkte im Notenspiegel aufklappen; die App merkt sich, wenn sie es schon sind */async function punkteAuf(){if(!N().document.querySelector('#notenspiegelDialog .ta-v').open)await d.tipp(N,'#notenspiegelDialog .ta-v>summary');await warte(400);await d.zeige(N,'#notenspiegelDialog .ta-v')}
 const B=v=>`[name=belegung][value=${v}]`;/* Sitzordnung wählen, platzieren und den Plan zeigen */async function setzen(v){await d.oben(S,'.tabs');await d.tipp(S,B(v));await d.tipp(S,'#classroomStartButton');await d.zeige(S,'.cell.besetzt');await warte(1500)}
 /* Menü am Platz (Rechtsklick, langes Drücken) */async function platzmenue(n,k){await d.zeige(S,d.platz(n));await d.auf(S,d.platz(n),200);punkt.classList.add('druck');kreis();const c=d.platz(n)(S());S().classroomSeatMenu(c,...mitte(c));await warte(700);punkt.classList.remove('druck');await d.tipp(S,`.cx-menu [data-cx=${k}]`);await warte(1200)}
 /* Tabellenfeld ausfüllen und verlassen */async function feld(s,t){await d.schreib(N,s,t);const e=await finde(N,s);e.dispatchEvent(new (N().Event)('change',{bubbles:true}))}
 const E=()=>A()?.document.querySelector('.cmpv iframe')?.contentWindow;async function woche(){await d.tipp(A,'[data-school-year]');await d.tipp(A,'[data-sy=timetable]');await warte(700)}
 const NAV=t=>MIT('.compact-navigation-row button',t);
 const TAB=n=>w=>[...w.document.querySelectorAll('.page-tab')].find(b=>b.getClientRects().length&&b.textContent.trim()===n),MIT=(s,t)=>w=>[...w.document.querySelectorAll(s)].find(e=>e.getClientRects().length&&t.test(e.textContent));
 const THEMEN={'Einrichten und planen':[
  [1,'Fach und Klasse','Wählen und neu anlegen',[
   ['Die <b>Leiste</b> zeigt, wo du bist. Ein Tipp klappt das Auswahlmenü auf.',async()=>{await d.tipp(A,'.compact-navigation-bar');await warte(1200)}],
   ['<b>Fach</b> und <b>Klasse</b> antippen: Sitzplan, Unterricht und Noten wechseln mit.',async()=>{await d.tipp(A,NAV(/^Erdkunde$/));await warte(500);await d.tipp(A,NAV(/^Klasse 8x$/));await warte(1500)}],
   ['Das <b>Plus</b> legt eine neue Klasse an, mit eigener Liste oder aus den Kurslisten der Schule.',async()=>{if(!NAV(/^Klasse 8x$/)(A()))await d.tipp(A,'.compact-navigation-bar');await d.tipp(A,'[data-plus-label=Klasse]');await warte(700);await d.tipp(A,MIT('.nav-add-menu button',/^Neue Klasse/));await warte(700)}],
   ['Name eintippen, <b>Noten</b> oder Notenpunkte wählen, fertig.',async()=>{await d.schreib(N,'dialog[open] [data-class-name]','Klasse 6b');await warte(1500)}]],{handy:false,neu:true}],
  [2,'Schülerliste','Einmal eintragen, gilt überall',[
   ['Die Liste einer Klasse steht in der <b>Schülerübersicht</b>.',async()=>{await d.tipp(S,'.mode-so-btn');await warte(1200)}],
   ['<b>Bearbeiten</b> öffnet die Namensliste.',async()=>{await d.tipp(A,'[data-so-edit]');await warte(1200)}],
   ['Neuen Namen eintippen und hinzufügen. Auch eine <b>kopierte Liste</b> aus Excel geht in einem Zug.',async()=>{await d.schreib(A,'[data-so-add]','Arndt, Selma');await d.tipp(A,'[data-so-addbtn]');await warte(1500)}],
   ['Der neue Name steht sofort im <b>Sitzplan</b> und in allen Notenlisten.',async()=>{await d.tipp(A,'[data-so-edit]');await warte(1500)}]],{handy:false,neu:true}],
  [3,'Einstellungen','Alles hinter dem Zahnrad',[
   ['Das <b>Zahnrad</b> sammelt alle Einstellungen in einem Fenster: links die Themen, rechts die Einstellungen.',async()=>{await d.tipp(A,'.es-open');await warte(1700)}],
   ['<b>Bereiche</b>: Schalte Sitzplan, Unterricht und Latein ein oder aus, je nachdem, was du nutzt.',async()=>{await d.tipp(A,'[data-bereich=bereiche]');await warte(1900)}],
   ['<b>Darstellung</b>: neun Farben, hell oder dunkel.',async()=>{await d.tipp(A,'[data-bereich=darstellung]');await warte(500);/* zwei andere Farben, dann zurück zur eigenen */const F=[...A().document.querySelectorAll('.es-farben button')],eigen=F.findIndex(b=>b.getAttribute('aria-checked')==='true');for(const n of [...[4,8,0].filter(n=>n!==eigen).slice(0,2),eigen]){await d.tipp(A,`.es-farben button:nth-child(${n+1})`);await warte(1000)}}],
   ['<b>Hinweise und Briefe</b>: ab wann die Frühwarnung anschlägt und was in Elternbriefen steht.',async()=>{await d.tipp(A,'[data-bereich=hinweise]');await warte(1900)}],
   ['<b>Übertragen</b>: Die Schulformate legen fest, wie Listen und Noten an deiner Schule aussehen. Kollegen laden sie einfach.',async()=>{await d.tipp(A,'[data-bereich=uebertragen]');await warte(900);await d.tipp(A,MIT('button.es-z',/^Schulformate/));await warte(2400)}],
   ['<b>Sperren</b>: Nach den Zeugnissen änderst du am 1. Halbjahr nichts mehr aus Versehen. Auch die ganze App lässt sich anhalten.',async()=>{raeumen();await d.tipp(A,'.es-open');await d.tipp(A,'[data-bereich=backup]');await warte(900);await d.tipp(A,MIT('.es-z',/^Ganze App/));await warte(700);await d.tipp(A,'.es-zu');await warte(500)}],
   ['Ansehen geht weiter, ändern nicht. Das <b>Schloss</b> oben öffnet die App wieder.',async()=>{await d.tipp(A,'[data-view=sitzplan]');await warte(900);await d.tipp(S,'.cell.besetzt');await warte(1900);await d.tipp(A,'#classroomUndoButton');await warte(900);await d.tipp(A,'dialog[open] .ui-primary');await warte(900)}],
   ['Die <b>Suche</b> findet jede Einstellung.',async()=>{raeumen();await d.tipp(A,'.es-open');await d.schreib(A,'.es-suche input','ferien');await warte(1800)}]],{handy:false,neu:true}],
  [4,'Fach-Einstellungen','Notengrenzen und Gewichtung',[
   ['Was die Fachkonferenz beschlossen hat, steht hinter dem Zahnrad unter <b>Noten</b>.',async()=>{await d.tipp(A,'.es-open');await warte(600);await d.tipp(A,'[data-bereich=noten]');await warte(1300)}],
   ['Jedes <b>Fach</b> hat eigene Vorgaben.',async()=>{await d.tipp(A,MIT('button.es-z',/^Latein/));await warte(1500)}],
   ['Die <b>Gewichtung</b> der Halbjahresnote gibst du in Prozent oder als Verhältnis ein.',async()=>{await d.tipp(N,'[data-ratio-mode=ratio]');await warte(1500);await d.tipp(N,'[data-ratio-mode=percent]');await warte(700)}],
   ['<b>Notengrenzen</b> rechnet die App ab „ausreichend“ aus. Auf Manuell verschiebst du jede einzeln.',async()=>{await d.tipp(N,'[data-e-manual="1"]');await warte(700);await d.schieb(N,'.sts-handle[data-n="2"]',-22);await warte(1500)}],
   ['<b>Tests</b> und Klausuren haben eigene Grenzen. Sie gelten für jede neue Arbeit in diesem Fach.',async()=>{await d.tipp(N,'[data-kind=tests]');await warte(1500);await d.tipp(N,'[data-kind=klausuren]');await warte(1700)}]],{handy:false,neu:true}],
  [5,'Stundenplan','Die richtige Klasse auf Knopfdruck',[
   ['Ein Tipp auf das <b>Schuljahr</b> oben rechts öffnet das Menü mit dem Stundenplan.',async()=>{await d.tipp(A,'[data-school-year]');await d.tipp(A,'[data-sy=timetable]');await warte(1200)}],
   ['Die <b>Woche</b> zeigt Unterricht, Klassenarbeiten und Vertretungen. Mit den Pfeilen blätterst du.',async()=>{await d.tipp(A,'.wk-next');await warte(1100);await d.tipp(A,'.wk-prev');await warte(700)}],
   ['Unter <b>Einrichten</b> trägst du eine Stunde ein: freies Feld antippen, Klasse und Raum wählen.',async()=>{await d.tipp(A,'.wk-edit');await d.tipp(A,'.tw-e[data-new="1:4"]');await d.waehle(A,'[data-pref]','latein-2::demo-class-6');await d.waehle(A,'[data-proom]','Raum 112');await d.tipp(A,MIT('dialog[open] button',/^Fertig$/));await warte(900)}],
   ['Danach legst du fest, <b>ab wann</b> die Stunde gilt, und speicherst.',async()=>{await d.tipp(A,MIT('dialog[open] button',/^Übernehmen$/));await warte(700);await d.tipp(A,'dialog[open] [data-s]');await warte(900)}],
   ['Zu Stundenbeginn öffnet die App damit von selbst die <b>passende Klasse</b> mit Raum und Sitzplan.',async()=>{await warte(1700)}]],{handy:false}],
  [6,'Vertretung und Stundenkonto','Plus und Minus im Blick',[
   ['Fällt eine Stunde aus, tippst du sie in der Woche an und wählst <b>Fällt aus</b>.',async()=>{await woche();await d.tipp(A,'.wk-b[data-les^="2026-11-11|0"]');await warte(1000);await d.tipp(A,'[data-m=off]');await warte(500);await d.schreib(A,'.vk-n','Exkursion der Klasse');await warte(500);await d.tipp(A,'.vk-ok');await warte(1200)}],
   ['Ein <b>freies Feld</b> antippen trägt eine Vertretung ein.',async()=>{await d.tipp(A,'[data-free="2026-11-11|5"]');await warte(500);await d.schreib(A,'.vk-c','8x');await d.tipp(A,'.vk-ok');await warte(1400)}],
   ['Stunden lassen sich auch <b>verlegen</b> oder in einen anderen Raum setzen. Das Plus trägt Fahrten und Fortbildungen ein.',async()=>{await d.tipp(A,'.wk-b[data-les^="2026-11-13|2"]');await warte(1500);await d.tipp(A,'.wk-new');await warte(700);await d.tipp(A,'[data-p=f]');await warte(1900);await d.tipp(A,'.vk-c0')}],
   ['Das <b>Konto</b> rechnet Plus- und Minusstunden zusammen, je Halbjahr und über alle Jahre.',async()=>{await d.tipp(A,'.wk-kt');await warte(1000);if(A().document.querySelector('.vk-iok'))await d.tipp(A,'.vk-iok');await warte(1700)}],
   ['Daneben stehen deine <b>Wochenstunden</b>: laut Plan oder tatsächlich gehalten.',async()=>{await d.tipp(A,'[data-real="1"]');await warte(1900)}],
   ['Der <b>Rückblick</b> fasst die Woche zusammen: Bewertungen, offene Rückgaben, fällige Briefe.',async()=>{await d.tipp(A,MIT('.wk-dialog button',/^Woche$/));await d.tipp(A,'.wk-rb');await warte(2600)}]],{handy:false,neu:true}],
  [7,'Klassenarbeiten planen','Alle Termine an einem Ort',[
   ['Im Menü <b>Schuljahr</b> stehen alle eigenen Klassenarbeiten und Klausuren mit ihrem Stand.',async()=>{await d.tipp(A,'[data-school-year]');await d.tipp(A,'[data-sy=exams]');await warte(1900)}],
   ['Einmal angeben, wie viele Arbeiten jede Klasse schreibt. Dann <b>warnt</b> die App, wenn eine fehlt.',async()=>{await d.tipp(N,'[data-soll="erdkunde::demo-class-1|1"]');await warte(700);await d.tipp(N,'[data-soll="geschichte::demo-class-4|2"]');await warte(1900)}],
   ['<b>Klassenarbeit planen</b>: Klasse, Datum und Thema genügen, die Arbeit wird sofort angelegt.',async()=>{await d.tipp(N,'.pl-plan');await warte(600);const f='.pl-dlg:last-of-type ';await d.waehle(N,f+'select',N().document.querySelector(f+'select option:nth-child(2)').value);const t=await d.tipp(N,f+'input[type=date]');t.value='2026-12-03';t.dispatchEvent(new (N().Event)('change',{bubbles:true}));await d.schreib(N,f+'input:not([type=date])','Mit dem Atlas arbeiten');await warte(700);await d.tipp(N,MIT('button',/^Klassenarbeit anlegen$/));await warte(1300);await d.tipp(N,MIT('dialog[open] button',/^Passt$/));await warte(1500)}],
   ['Der <b>Klausurplan</b> der Schule lässt sich aus IServ einlesen, deine Arbeiten erkennt die App selbst.',async()=>{raeumen();await d.tipp(A,'[data-school-year]');await d.tipp(A,'[data-sy=exams]');await warte(700);await d.auf(N,MIT('.pl-imp',/^Klausurplan/),2000)}],
   ['In der <b>Woche</b> steht jede Arbeit beim richtigen Tag. „Heute“ erinnert vorher und nennt, wer nachschreiben muss.',async()=>{raeumen();await woche();for(let i=0;i<3;i++)await d.tipp(A,'.wk-next');await warte(2400)}]],{handy:false,neu:true}],
  [8,'Raum und Tische','So wie im Klassenraum',[
   ['<b>Tische umstellen</b> oben rechts schaltet das Bearbeiten ein.',async()=>{await d.tipp(S,'.mode-edit-btn');await warte(1000)}],
   ['Ein Tipp auf ein Feld setzt einen <b>Tisch</b> oder nimmt ihn weg.',async()=>{const c=()=>[...S().document.querySelectorAll('.cell:not(.besetzt):not(.tisch)')];for(const i of [6,7]){await d.tipp(S,()=>c()[i]);await warte(500)}}],
   ['Schneller geht es mit einer <b>Vorlage</b>, von Reihen bis zur U-Form.',async()=>{await d.tipp(S,'.meb-layout');await warte(700);for(const l of ['vier-reihen','u-mitte','fuenf-reihen'])await d.auf(S,`[data-layout=${l}]`,900);await d.tipp(S,'[data-layout=drei-reihen]');await warte(1500)}],
   ['<b>Fertig</b> speichert die Anordnung, <b>Platzieren</b> setzt die Klasse an die neuen Tische.',async()=>{await d.tipp(S,'.meb-done');await d.tipp(S,MIT('dialog[open] button',/^Ersetzen$/));await warte(1300);await d.tipp(S,'#classroomStartButton');await warte(1800)}]],{handy:false,neu:true}],
  [9,'Kopfleiste und Hilfe','Schnell zur Stelle',[
   ['Die <b>Uhr</b> springt zur laufenden Klasse, der Pfeil daneben zur letzten.',async()=>{await d.tipp(A,'.cn-last');await warte(1700);await d.tipp(A,'.cn-now');await warte(1500)}],
   ['Die <b>Nadel</b> heftet eine Notenseite an.',async()=>{await noten('2. Quartal','Quartalsnoten');await d.tipp(N,'.cm-pin-pg');await warte(1000)}],
   ['Von überall öffnet die Nadel oben sie wieder.',async()=>{await d.tipp(A,'[data-view=sitzplan]');await warte(900);await d.tipp(A,'.cm-hpin');await warte(2000)}],
   ['<b>Rückgängig</b> nimmt die letzte Änderung zurück, auch ein versehentliches Löschen.',async()=>{raeumen();await d.tipp(S,d.platz('Emil'));await d.tipp(S,NOTE('--'));await warte(1100);await zu();await d.tipp(A,'#classroomUndoButton');await warte(1900)}],
   ['Das <b>Fragezeichen</b> öffnet die Hilfe mit Suche und allen Neuerungen.',async()=>{await d.tipp(A,'.classroom-help-button');await warte(1000);await d.schreib(A,'.help-search','Elternbrief');await warte(2300)}]],{handy:false,neu:true}]],
 'Im Unterricht':[
  [10,'Heute','Was in dieser Stunde ansteht',[
   ['Das <b>Kalendersymbol</b> oben sammelt alles für die laufende Stunde.',async()=>{await d.tipp(A,'.hb-open');await warte(1900)}],
   ['Wer ist <b>auffällig</b>, wer muss nachschreiben, wem fehlen Hausaufgaben? Alles steht auf einer Seite.',async()=>{await d.rolle(A,'.hb-dialog')}],
   ['Oben wechselst du zu den <b>anderen Stunden</b> des Tages.',async()=>{await d.tipp(A,'[data-hb-tab]:not(.on):not([aria-selected=true])');await warte(1700)}],
   ['Mit den Pfeilen siehst du schon den <b>nächsten Tag</b>.',async()=>{await d.tipp(A,'[data-hb-day="1"]');await warte(1700);await d.tipp(A,'.hb-dialog .cmd-x')}]],{handy:false}],
  [11,'Schüler platzieren','Paare, Tabu, feste Plätze, Brille, A/B',[
   ['Die Spalte neben dem Plan zeigt alle <b>Sitzordnungen</b>, von Einzelplätzen bis Lernpartnern.',async()=>{if(!S().document.querySelector('[name=belegung]').getClientRects().length)await d.tipp(S,'[data-col=set]');await d.oben(S,'.tabs');for(const v of ['zufallsPaare','gleichgeschlechtlichePaare','festePaare','klassenarbeit','lernpartner'])await d.auf(S,B(v),650)}],
   ['<b>Zufallspaare</b> wählen und auf Platzieren tippen: Die ganze Klasse sitzt neu.',async()=>{await setzen('zufallsPaare')}],
   ['Darunter die <b>Reihenfolge</b>, abwechselnd Junge und Mädchen oder zufällig, und die Richtung.',async()=>{await d.zeige(S,'#dirLeft');await d.tipp(S,'[name=geschlecht][value=shuffle]');await d.auf(S,'#dirUp');await d.tipp(S,'[name=geschlecht][value=wechsel]')}],
   ['Oder <b>gleichgeschlechtliche Paare</b>: Mädchen neben Mädchen, Jungen neben Jungen.',async()=>{await setzen('gleichgeschlechtlichePaare')}],
   ['<b>Lernkontrolle A/B</b> verteilt die Gruppen wie auf einem Schachbrett.',async()=>{await setzen('klassenarbeit')}],
   ['<b>Lernpartner</b> bildet Paare nach Leistung, jedes in eigener Farbe.',async()=>{await setzen('lernpartner')}],
   ['Unter <b>Paare</b> und <b>Tabu</b> steht, wer zusammen und wer nicht nebeneinander sitzen soll.',async()=>{await d.oben(S,'.tabs');await d.tipp(S,MIT('.tab-btn',/^Paare$/));await warte(900);await d.tipp(S,MIT('.tab-btn',/^Tabu$/));await d.tipp(S,'#tab-tabu .list-action-button');for(const [i,n] of ['Emil','Finn'].entries()){const f=w=>w.document.querySelectorAll('#tableTabu input')[i];await d.schreib(S,f,n);f(S()).dispatchEvent(new (S().Event)('change',{bubbles:true}));await warte(500)}await warte(900)}],
   ['Rechtsklick oder langes Drücken auf einen Namen: Wer eine <b>Brille</b> trägt, sitzt vorn.',async()=>{await platzmenue('Lena','gl')}],
   ['Ebenso gibst du jemandem einen <b>festen Platz</b>.',async()=>{await platzmenue('Mia','pin')}],
   ['Beim nächsten Platzieren hält sich die App an <b>alles</b>: Tabu, Brille und feste Plätze.',async()=>{await d.oben(S,'.tabs');await d.tipp(S,MIT('.tab-btn',/^Platzierung$/));await setzen('einzeln')}],
   ['Von Hand geht es auch: Einen Namen auf einen anderen <b>ziehen</b> tauscht die Plätze.',async()=>{const c=()=>[...S().document.querySelectorAll('.cell.besetzt')];await d.zieh(S,()=>c()[1],()=>c()[9]);await warte(900)}]],{handy:false,neu:true}],
  [12,'Mitarbeit bewerten','Mit einem Fingertipp',[
   ['Einen <b>Namen</b> im Sitzplan antippen. Das Bewertungsfenster öffnet sich direkt am Platz.',async()=>{await d.tipp(S,d.platz('Emil'))}],
   ['Ein Tipp auf <b>++</b> genügt, die Note ist gespeichert.',async()=>{await d.tipp(S,NOTE('++'));await warte(900)}],
   ['So geht es Schlag auf Schlag durch die Klasse.',async()=>{for(const [n,v] of [['Mia','+'],['Jonas','o'],['Leonie','++/+']]){await d.tipp(S,d.platz(n));await d.tipp(S,NOTE(v));await warte(350)}}],
   ['Die <b>Farbe am Tisch</b> zeigt sofort, wer schon bewertet ist.',async()=>{await zu();await warte(2200)}]]],
  [13,'Hausaufgaben und Elternbrief','Eintragen, zählen, Eltern informieren',[
   ['Fehlt eine Hausaufgabe, tippst du den Namen an und dann auf <b>HA</b>.',async()=>{await d.tipp(S,d.platz('Finn'));await d.tipp(S,'#classroomQuickHomeworkButton');await warte(700)}],
   ['<b>MA</b> vermerkt fehlendes Material.',async()=>{await zu();await d.tipp(S,d.platz('Sofia'));await d.tipp(S,'#classroomQuickMaterialButton');await warte(700)}],
   ['Beides steht danach sichtbar <b>am Tisch</b> und automatisch im Noten-Manager.',async()=>{await zu();await warte(2400)}],
   ['Dort zählt die Seite <b>Hausaufgaben</b> mit. Ab dreimal wird die Zahl rot.',async()=>{await noten('2. Quartal','Hausaufgaben');await warte(900);await d.auf(N,'[data-parent-mail-student]',1500)},'gross'],
   ['Ein Tipp auf die rote Zahl öffnet den <b>Elternbrief</b>. Name, Fach, Anzahl und Daten stehen schon drin.',async()=>{await d.tipp(N,'[data-parent-mail-student]');await warte(2600)},'gross'],
   ['Den Text kannst du ändern. Dann Name, Titel und Text nach <b>IServ</b> kopieren, fertig.',async()=>{for(const t of [/^① /,/Titel kopieren/,/Text kopieren/])await d.auf(A,MIT('#crDialog button',t),900)},'gross'],
   ['Unter <b>Vorlagen</b> steht, was in den Briefen zum 3. und 5. Mal und zu Klassenarbeiten stehen soll.',async()=>{A().document.getElementById('crDialog').close();await d.tipp(A,'.cr-bell');await warte(500);await d.tipp(A,'[data-cr-tpl]');await warte(900);for(const t of [/^HA · 5/,/^Klassenarbeit/]){await d.tipp(A,MIT('dialog[open] button',t));await warte(1100)}},'gross']]],
  [14,'Klassenbuch','Alle Themen und Hausaufgaben',[
   ['Unter dem Plan trägst du <b>Thema und Hausaufgabe</b> der Stunde ein.',async()=>{await zu();await d.tipp(S,'#classroomHomeworkButton');await d.schreib(S,'.hwp-topic','Rückgabe des Tests');await d.schreib(S,'.hwp textarea','S. 64 Nr. 3');await warte(700)}],
   ['Die zwei Pfeile öffnen das <b>Klassenbuch</b>: alle Stunden dieser Klasse mit Thema, Hausaufgabe und wer sie nicht hatte.',async()=>{await d.tipp(S,'.hwp-gr');await warte(2200)}],
   ['<b>Alle</b> zeigt jede Klasse. Die Suche findet Themen und Aufgaben.',async()=>{await d.tipp(A,'.kb-kl [data-k=""]');await warte(900);await d.schreib(A,'.kb [type=search]','Test');await warte(1300);const q=await finde(A,'.kb [type=search]');q.value='';q.dispatchEvent(new (A().Event)('input',{bubbles:true}));await warte(300)}],
   ['Eine <b>Stunde</b> antippen: Rechts stehen die Einzelheiten und der <b>Sitzplan mit den Bewertungen</b> dieses Tages.',async()=>{await d.tipp(A,w=>[...w.document.querySelectorAll('.kb-z')].find(z=>z.querySelector('.kb-f').textContent));await warte(2400)}],
   ['Ein Tipp auf einen Namen <b>ändert</b> Bewertung, Hausaufgabe oder Abwesenheit nachträglich.',async()=>{await d.tipp(A,w=>w.document.querySelectorAll('.kb-sp .platz[data-p]')[2]);await warte(900);await d.tipp(A,'.kb-me [data-g="+"]');await warte(1600)}],
   ['Die <b>Woche</b> zeigt denselben Inhalt als Stundenplan.',async()=>{await d.tipp(A,'.kb [data-zu]');await d.tipp(A,'.kb [data-v=woche]');await warte(1000);await d.tipp(A,'.kb-nav [data-w="-7"]');await warte(2200)}],
   ['Der <b>Pfeil</b> oben übernimmt den Lehrstoff aus WebUntis, als PDF, Excel oder CSV.',async()=>{await d.auf(A,'.kb [data-ein]',2300)}]],{handy:false,neu:true}],
  [15,'Abwesenheit und Notizen','Direkt am Platz',[
   ['Fehlt jemand, genügt ein Tipp auf <b>Abwesend</b>.',async()=>{await d.tipp(S,d.platz('Theo'));await d.tipp(S,'.classroom-quick .cq-abs');await warte(900);await zu();await warte(900)}],
   ['Über die Sprechblase hältst du eine <b>Notiz</b> zur Stunde fest.',async()=>{await d.tipp(S,d.platz('Lena'));await d.tipp(S,'.classroom-quick .cq-note');await d.schreib(S,'.classroom-quick textarea','Sehr gutes Referat');await warte(900)},'gross'],
   ['Sie steht später auch in der <b>Schülerübersicht</b>, zum Beispiel für das Elterngespräch.',async()=>{await zu();await warte(1800)},'gross']]],
  [16,'Hinweise und Ansicht','Alles am Platz sehen',[
   ['Ein <b>roter Rahmen</b> heißt: Hausaufgabe fehlt heute. Ein orangefarbenes M steht für fehlendes Material.',async()=>{await d.tipp(S,d.platz('Finn'));await d.tipp(S,'#classroomQuickHomeworkButton');await warte(300);await zu();await d.tipp(S,d.platz('Sofia'));await d.tipp(S,'#classroomQuickMaterialButton');await warte(300);await zu();await warte(1900)}],
   ['Am Platz steht auf Wunsch die Zahl der Noten, der <b>Durchschnitt</b> oder der Trend.',async()=>{for(const k of ['count','avg','trend']){await d.tipp(S,`[data-si=${k}]`);await warte(1500)}await d.tipp(S,'[data-si=trend]')}],
   ['Die Spalte daneben zeigt auch die <b>Noten der Klasse</b>.',async()=>{await d.tipp(S,'[data-col=notes]');await warte(2200);await d.tipp(S,'[data-col=set]')}],
   ['Die Pfeile drehen den Plan in die Sicht der <b>Klasse</b>, das Pult steht dann oben.',async()=>{await d.tipp(S,'#classroomRotateButton');await warte(1900);await d.tipp(S,'#classroomRotateButton');await warte(600)}],
   ['<b>Vollbild</b> und Zoom machen den Plan groß genug fürs Smartboard.',()=>vollbild(S,'.sp-fs-btn')]],{handy:false,neu:true}],
  [17,'Werkzeuge','Zufallsauswahl, Suchen, Reihen rollen',[
   ['Der <b>Würfel</b> wählt jemanden zufällig aus, nur unter den Anwesenden.',async()=>{await d.tipp(S,'#randomStudentButton');await warte(1300);await d.tipp(S,'#randomStudentButton');await warte(1300)}],
   ['Die <b>Lupe</b> findet einen Namen schon beim Tippen.',async()=>{await d.tipp(S,'#studentSearchToggle');await d.schreib(S,'.student-finder-input','Hann');await warte(1600)}],
   ['<b>Reihen rollen</b> lässt die Reihen wandern: Jeder sitzt einmal vorn.',async()=>{await d.tipp(S,'#studentSearchToggle');const r=S().document.getElementById('classroomRollButton');if(!r.getClientRects().length||r.closest('.plan-actions-collapsed'))await d.tipp(S,'.plan-actions-more-toggle');await d.tipp(S,()=>r.closest('.plan-actions-collapsed')||!r.getClientRects().length?[...S().document.querySelectorAll('.plan-actions-proxy')].find(b=>/unten/.test(b.title+b.ariaLabel)):r);await warte(1600)}],
   ['Dazu Schülerübersicht, faires Losen, Thema und Hausaufgaben, Drucken. Das <b>i</b> erklärt jeden Knopf.',async()=>{await d.tipp(S,'#spLegendActions');await warte(2800)}]],{handy:false}],
  [18,'Gruppen bilden','Zufällig, gemischt, nach Leistung',[
   ['Das Symbol mit den <b>vier Karten</b> öffnet die Gruppenspalte.',async()=>{await d.tipp(S,'[data-col=gruppen]');await d.tipp(S,'[data-k=art][data-v=gruppen]')}],
   ['<b>Größe</b> antippen: Sitznachbarn werden zu Gruppen, niemand wechselt den Platz.',async()=>{await d.tipp(S,'[data-k=size][data-v="2"]');await warte(900);await d.tipp(S,'[data-k=size][data-v="4"]');await warte(1300)}],
   ['Noch ein Klick auf dieselbe Größe <b>mischt neu</b>.',async()=>{await d.tipp(S,'[data-k=size][data-v="4"]');await warte(1000);await d.tipp(S,'[data-k=size][data-v="4"]');await warte(1000)}],
   ['Statt nach Sitznachbarn auch ganz zufällig oder nach <b>Leistung</b> gemischt.',async()=>{await d.tipp(S,'[data-k=nach][data-v=zufall]');await warte(1300);await d.tipp(S,'[data-k=nach][data-v=leistung]');await warte(1500)}],
   ['Das <b>Puzzle</b> bildet Expertengruppen. Die kleine Zahl ist die Stammgruppe.',async()=>{await d.tipp(S,'[data-k=art][data-v=puzzle]');await warte(1500);await d.tipp(S,'[data-k=exp][data-v=false]');await warte(1500);await d.tipp(S,'[data-k=exp][data-v=true]');await warte(1000)}],
   ['<b>Lospartner</b> zieht Paare per Los, mit oder ohne Platzwechsel.',async()=>{await d.tipp(S,'[data-k=art][data-v=los]');await warte(2200);await d.tipp(S,'[data-k=art][data-v=gruppen]')}],
   ['<b>Vollbild</b> zeigt der Klasse nur das Ergebnis.',async()=>{await d.tipp(S,'[data-tun=voll]');await warte(2200);await d.tipp(S,'.rg-voll .rg-x')}],
   ['Der <b>Schalter</b> oben rechts blendet die Gruppen aus. Gespeichert bleiben sie für die nächste Stunde.',async()=>{await d.tipp(S,'.gs-an');await warte(1200);await d.tipp(S,'[data-col=set]')}]],{handy:false}],
  [19,'Datenschutz-Auge','Namen unscharf am Smartboard',[
   ['Vor dem Spiegeln aufs Smartboard tippst du auf das <b>Auge</b>.',async()=>{await d.tipp(A,'.classroom-privacy-button');await warte(800)}],
   ['Namen und Noten sind sofort <b>unkenntlich</b>.',async()=>{await warte(2200)}],
   ['Noch ein Tipp, und alles ist wieder da.',async()=>{await d.tipp(A,'.classroom-privacy-button');await warte(1200)}]]]],
 'Noten':[
  [20,'Ansicht der Noten','Sortieren, Farben, Legende',[
   ['Jede Notenseite hat dieselbe <b>Leiste</b>. „1–6“ sortiert nach Note.',async()=>{await noten('2. Quartal','Mündliche Mitarbeit');await d.tipp(N,'[data-psort=grade]');await warte(1700)}],
   ['Farben: <b>aus</b>, nur Farbe oder Schraffur für Tendenzen.',async()=>{for(const h of ['white','off','hatch']){await d.tipp(N,`[data-hatch=${h}]`);await warte(1100)}}],
   ['<b>Kompakt</b> zeigt viele Termine auf einmal.',async()=>{await d.tipp(N,'.compact-view-toggle');await warte(2000);await d.tipp(N,'.compact-view-toggle');await warte(500)}],
   ['Das <b>Vollbild</b> gibt der Tabelle den ganzen Platz.',()=>vollbild(N,'.fs-btn')],
   ['Das <b>i</b> erklärt jeden Knopf der Leiste.',async()=>{await d.tipp(N,'.nl-info');await warte(2400);await d.tipp(N,'.nl-pop h4 button')}]],{handy:false,neu:true}],
  [21,'Mündliche Mitarbeit','Verlauf über das ganze Halbjahr',[
   ['Was du im Sitzplan bewertest, steht hier von selbst mit <b>Datum</b>.',async()=>{await noten('2. Quartal','Mündliche Mitarbeit');await warte(1500)}],
   ['Rechts rechnet der <b>Durchschnitt</b> mit. Leere Termine zählen nicht.',async()=>{await warte(2000)}],
   ['<b>Verlauf</b> zeichnet daraus eine Kurve je Person.',async()=>{await d.tipp(N,'.vl-open');await warte(900);await d.tipp(A,'.vl-dlg [data-wer]');await warte(1500)}],
   ['Bis zu vier Personen lassen sich <b>vergleichen</b>, auch über das Halbjahr.',async()=>{await d.tipp(A,w=>w.document.querySelectorAll('.vl-dlg [data-wer]')[4]);await warte(900);await d.tipp(A,'.vl-dlg [data-zeit=hj]');await warte(2000);await d.tipp(A,'.vl-dlg [data-zu]')}]],{handy:false,liest:true}],
  [22,'Hausaufgaben-Übersicht','Wer hat wie oft gefehlt',[
   ['Die Seite <b>Hausaufgaben</b> zeigt das ganze Quartal: erledigt, fehlt, entschuldigt, abwesend.',async()=>{await noten('2. Quartal','Hausaufgaben');await warte(1800)}],
   ['Ein Tipp auf das Symbol <b>ändert den Eintrag</b>.',async()=>{await d.waehle(N,'[data-homework-status]','missing');await warte(1300)}],
   ['Sortiert nach Anzahl stehen die mit den <b>meisten Lücken</b> oben.',async()=>{await d.tipp(N,'[data-psort=grade]');await warte(2000)}]],{handy:false,neu:true}],
  [23,'Tests','Anlegen, eintragen, auswerten',[
   ['Im Bereich <b>Tests</b> legt das Plus einen neuen Test an.',async()=>{await noten('2. Quartal','Tests');await d.tipp(N,'.task-add-button');await warte(500)}],
   ['Name eintippen und wählen, ob du <b>Punkte, Fehler</b> oder die Note direkt eingibst.',async()=>{await d.schreib(N,'[data-test-name]','Vokabeltest 2');await d.tipp(N,MIT('dialog[open] label',/^Note direkt/));await d.tipp(N,'dialog[open] .cm-sh-ok');await warte(900)}],
   ['Noten der Reihe nach eintragen. Die <b>Farbe</b> und der <b>Testmittelwert</b> rechnen sofort mit.',async()=>{const f=i=>w=>{const a=[...w.document.querySelectorAll('.task-grade-input')].filter(e=>e.getClientRects().length),k=a.filter(e=>e.dataset.taskId===a.at(-1).dataset.taskId);return k[i]};for(const [i,n] of ['2','3+','1-','2-'].entries()){await d.tipp(N,f(i));await d.schreib(N,f(i),n);f(i)(N()).dispatchEvent(new (N().Event)('change',{bubbles:true}));await warte(250)}await warte(900)}],
   ['Der <b>Notenspiegel</b> zeigt die Verteilung.',async()=>{await d.tipp(N,'[data-task-action=notenspiegel]');await warte(2200);N().document.getElementById('notenspiegelDialog').close()}],
   ['Ein Test mit <b>Rohpunkten</b> hat eine eigene Seite: Du trägst Punkte ein, die App rechnet.',async()=>{N().classroomCreateRawTest({label:'Formentest',date:'2026-12-09',system:'participation'});await warte(700);const W=[27,22,24,19,21,25.5,16,22,18.5,23,20.5,12,24,19,21,14.5,22.5,26,17,20,8.5,23,21,18.5,15],f=i=>w=>[...w.document.querySelectorAll('[data-test-raw]')].filter(e=>e.getClientRects().length)[i];for(const [i,v] of W.entries()){const e=f(i)(N());if(!e)break;if(i<3)await d.tipp(N,f(i));e.value=String(v).replace('.',',');e.dispatchEvent(new (N().Event)('change',{bubbles:true}));if(i<3)await warte(300)}await warte(1200)}],
   ['Mit <b>interner Rechnung</b> bekommt die Klasse ++ bis −− zurück, für dich zählt die Note. Beides kommt aus dem Prozentwert.',async()=>{await d.tipp(N,w=>[...w.document.querySelectorAll('[data-intern=an]')].find(e=>e.closest('label').getClientRects().length));await warte(600);await d.zeige(N,'.ng-intern');await warte(2400)}],
   ['Im Notenspiegel ist jede Person ein <b>Punkt</b> bei ihrem Prozentwert, darunter stehen deine Notengrenzen.',async()=>{await d.tipp(N,'[data-tproxy=notenspiegel]');await warte(1100);await punkteAuf();await warte(2800)}]],{handy:false,neu:true}],
  [24,'Klassenarbeit','Notengrenzen mit dem Schieberegler',[
   ['Unter <b>Klassenarbeiten</b> öffnest du eine Arbeit.',async()=>{await noten('Klassenarbeiten');await d.tipp(N,'.exam-ov-open');await warte(1000)}],
   ['Die <b>Notengrenzen</b> berechnet die App aus Wortzahl oder Höchstpunktzahl.',async()=>{await d.tipp(N,MIT('summary',/^Notengrenzen/));await d.schreib(N,'#custom-total-text-grades','90');await warte(1300)}],
   ['Auf <b>Manuell</b> verschiebst du die Grenzen. Jeder <b>Punkt</b> darüber ist ein Ergebnis: Du siehst, wer die Note wechselt.',async()=>{await d.tipp(N,MIT('.ng-mode button,.tsl-mode button',/^Manuell$/));await warte(600);await d.schieb(N,'.tsl-handle[data-i="3"]',45);await warte(1500)}],
   ['Alle Noten darunter rechnen <b>sofort neu</b>.',async()=>{await d.zeige(N,'.task-raw-score');await warte(2000)}],
   ['Sind mehr als <b>30 %</b> der Noten 5 oder 6, schlägt die App passende Grenzen vor. Du siehst erst eine Vorschau und wählst bei mehreren Aufgaben, welche sich ändern.',async()=>{await d.schieb(N,'.tsl-handle[data-i="3"]',-235);await warte(900);await d.tipp(N,'[data-regel=start]');await warte(1900);/* beide Aufgaben bleiben angehakt */await d.tipp(N,'.ng-aufgaben .cm-sh-ok');await warte(1700);await d.tipp(N,'[data-regel=alle]');await warte(1900);await d.tipp(N,'[data-regel=ok]');await warte(1500)}]],{handy:false,neu:true}],
  [25,'Live-Notenspiegel','Beim Korrigieren mitschauen',[
   ['Im Fenster <b>Notenspiegel</b> schaltet der Punkt den Live-Notenspiegel ein.',async()=>{await noten('Klassenarbeiten');await d.tipp(N,'.exam-ov-open');await warte(900);await d.tipp(N,'.exam-combined-results .notenspiegel-button');await warte(1500);await d.auf(N,'#nsLiveButton',900);await d.tipp(N,'#nsLiveButton');await warte(600);await d.oben(N,'.nsl');await warte(900)}],
   ['Er steht jetzt bei den Ergebnissen. Jede Eingabe bewegt die <b>Säulen</b> und den <b>Schnitt</b> sofort.',async()=>{for(const [i,v] of [[0,'14'],[2,'13'],[4,'1']]){const f=w=>[...w.document.querySelectorAll('.task-raw-score')].filter(e=>e.getClientRects().length)[i];await d.tipp(N,f);await d.schreib(N,f,v);f(N()).dispatchEvent(new (N().Event)('change',{bubbles:true}));await warte(1500)}}],
   ['Zeigst du auf eine Säule, siehst du, <b>wer</b> diese Note hat.',async()=>{const f=w=>w.document.querySelectorAll('.nsl .nsc-col')[1];await d.auf(N,f,200);const e=f(N()),[x,y]=mitte(e);ereignis(e,'mouseenter',x,y);ereignis(e,'mousemove',x,y);await warte(2400);ereignis(e,'mouseleave',x,y)}],
   ['Der Knopf neben dem ✕ stellt ihn <b>über</b> oder <b>rechts neben</b> die Tabelle.',async()=>{for(let i=0;i<2;i++){await d.tipp(N,'.nsl-lage');await warte(1500)}}],
   ['<b>Fortschritt</b> zeigt dazu, wie weit du mit dem Korrigieren bist.',async()=>{await d.tipp(N,'.exam-progress-btn');await warte(2200)}]],{handy:false,neu:true}],
  [26,'Rückgabe und Elternbrief','Früh informieren, fertig formuliert',[
   ['Nach der Rückgabe sperrt der Schalter <b>Zurückgegeben</b> die Arbeit.',async()=>{await noten('Klassenarbeiten');await d.tipp(N,'.exam-ov-open');await warte(900);await d.tipp(N,'.exam-lock');await warte(1300)}],
   ['Der <b>Briefumschlag</b> zeigt, wer durch die Arbeit gefährdet ist.',async()=>{await d.tipp(N,'.exam-brief');await warte(1900)}],
   ['Den <b>Elternbrief</b> schreibt die App mit Note, Teilnoten und Stand der Mitarbeit vor.',async()=>{await d.tipp(A,'#crDialog [data-cr-letter]');await warte(2600)}],
   ['Ein Tipp kopiert ihn für <b>IServ</b>. Ändern kannst du alles.',async()=>{for(const t of [/^① /,/Titel kopieren/,/Text kopieren/])await d.auf(A,MIT('#crDialog button',t),900)}]],{handy:false}],
  [27,'Quartal und Halbjahr','Alle Noten in einer Tabelle',[
   ['<b>Quartalsnoten</b> zeigt Mitarbeit, Hausaufgaben, Tests und Klassenarbeiten in einer Tabelle.',async()=>{await noten('2. Quartal','Quartalsnoten');await warte(1700)}],
   ['Die kleinen Zahlen im Kopf <b>klappen Einzelnoten ein</b>. Dann stehen nur noch die Ergebnisse da.',async()=>{await d.tipp(N,'.qso-mt');await warte(1700)}],
   ['Hier trägst du <b>Selbsteinschätzung</b> und Quartalsnote ein.',async()=>{for(const [f,n] of [['self','2'],['teacher','2-']]){const s=`[data-quarter-review-field=${f}]`;await d.tipp(N,s);await d.schreib(N,s,n)}await warte(1200)}],
   ['Rechts steht der <b>Vorschlag fürs Halbjahr</b>. Enter übernimmt ihn, oder du schreibst deine Note hinein.',async()=>{const e=await d.tipp(N,'.qso-sugg');await warte(500);e.dispatchEvent(new (N().KeyboardEvent)('keydown',{key:'Enter',bubbles:true,cancelable:true}));await warte(1700)}],
   ['Der Knopf <b>1:1</b> legt fest, wie stark jedes Quartal zählt. Am Jahresende kommt daneben die <b>Ganzjahresnote</b> dazu.',async()=>{await d.tipp(N,'.qw-btn');await warte(2600)}]],{handy:false,neu:true}],
  [28,'Kopfnoten','Vorschlag mit Begründung',[
   ['<b>A–E</b> auf der Seite Quartalsnoten zeigt Arbeits- und Sozialverhalten.',async()=>{await noten('2. Quartal','Quartalsnoten');await d.tipp(N,'.kn-toggle');await warte(1900)}],
   ['Den <b>Vorschlag</b> fürs Arbeitsverhalten begründet die App mit Hausaufgaben, Material, Tests und Mitarbeit.',async()=>{await d.auf(N,'.kn-sel[data-n^="bergmann"][data-kn=av]',2300)}],
   ['Du entscheidest: Eine eigene <b>Stufe</b> geht immer vor.',async()=>{await d.waehle(N,'.kn-sel[data-n^="becker"][data-kn=av]','B');await d.waehle(N,'.kn-sel[data-n^="becker"][data-kn=sv]','B');await warte(900)}],
   ['Der Zauberstab füllt alle übrigen Felder mit den <b>Vorschlägen</b>.',async()=>{await d.tipp(N,'.kn-act[data-a=take]');await warte(2000)}],
   ['Die <b>Regeln</b> dafür stellst du selbst ein.',async()=>{await d.tipp(N,'.kn-act[data-a=set]');await warte(2500)}]],{handy:false,neu:true}],
  [29,'Noten übertragen','WebUntis, ILE und IServ',[
   ['<b>Klassenarbeit, Sek. I → WebUntis:</b> Das Symbol mit den zwei Blättern kopiert Namen und glatte Noten.',async()=>{await noten('Klassenarbeiten');await d.tipp(N,'.exam-ov-open');await warte(900);await d.auf(N,'.exam-untis:not(.exam-brief)',2400)}],
   ['<b>Halbjahresnoten und Kopfnoten, Sek. I → ILE:</b> Derselbe Knopf bei den Quartalsnoten nimmt Note, AV und SV in einem Zug mit.',async()=>{await noten('2. Quartal','Quartalsnoten');await d.tipp(N,'.kn-toggle');await warte(1300);await d.auf(N,'.qs-hj-copy',2400)}],
   ['<b>Leistungsstand, Sek. I → ILE:</b> Im 1. Quartal rechnet der Knopf ILE die Noten in die Stufen 1 bis 4 um, im April ebenso die Zwischennoten.',async()=>{await noten('1. Quartal','Quartalsnoten');await d.tipp(N,'.kf-knopf');await warte(1700);await d.tipp(N,'.kf-z [data-r="4"][data-k="0"]:nth-child(3)');await warte(1700)}],
   ['<b>Oberstufe → IServ:</b> Klausuren und Semesternoten gehen als Notenpunkte dorthin.',async()=>{await d.tipp(A,'.compact-navigation-bar');await d.tipp(A,NAV(/^Latein EF 11$/));await warte(900);await d.tipp(A,NAV(/^Klausuren$/));await d.tipp(A,'.compact-navigation-bar');await d.tipp(N,'.exam-ov-open');await warte(900);await d.auf(N,'.exam-untis',2600)}],
   ['In allen drei Programmen trägt das Lesezeichen <b>Noten eintragen</b> die kopierten Noten ein. Gespeichert wird erst, wenn du es dort selbst tust.',async()=>{await warte(3200)}],
   ['Ein <b>Häkchen</b> am Knopf heißt: übertragen. Änderst du später etwas, nennt eine orange Zahl die Noten zum Nachtragen.',async()=>{await d.auf(N,'.exam-untis',500);N().cmTransfer.mark(N().document.querySelector('.exam-untis').dataset.ut);await warte(1700);const f=w=>w.document.querySelector('.task-raw-score');const e=await finde(N,f);await feld(f,e.value==='20'?'25':'20');await warte(900);await d.zeige(N,'.exam-untis');await d.auf(N,'.exam-untis',2400)}]],{handy:false,neu:true}],
  [30,'Klausuren und Abitur','Vier Semester auf einer Seite',[
   ['Kurse in <b>Jg. 12 und 13</b> haben neben den Halbjahren eine eigene Seite.',async()=>{await d.tipp(A,'[data-view=noten]');await d.tipp(A,'.compact-navigation-bar');await d.tipp(A,NAV(/^Erdkunde$/));await d.tipp(A,NAV(/^EK-LK 13$/));await d.tipp(A,NAV(/^Klausuren & Abitur$/));await d.tipp(A,'.compact-navigation-bar');await warte(1500)}],
   ['Das laufende Schuljahr steht <b>automatisch</b> da. Die Klausuren aus Jg. 12 bleiben beim Schuljahreswechsel erhalten.',async()=>{await d.auf(N,'.ab-tab tbody tr:nth-child(3) td:nth-child(2)',1300);await d.auf(N,'.ab-tab tbody tr:nth-child(3) td:nth-child(5)',1700)}],
   ['Ein Tipp auf <b>Abitur</b> öffnet die Abiturklausur mit Thema und Teilaufgaben.',async()=>{await d.tipp(N,'[data-ab=abi-kopf]');await feld('.ab-dialog [data-w=thema]','Tourismus in den Alpen');await d.tipp(N,'.ab-dialog [data-plus]');await feld('.ab-dialog [data-t=gewicht]','60');await d.tipp(N,'.ab-dialog [data-plus]');await warte(1200)}],
   ['Aus den Teilaufgaben entstehen der <b>Kommawert</b> und die offizielle Punktzahl. Deine eigene Zahl geht immer vor.',async()=>{const P=[9,12,7,8,11,10,5,6,13,14];for(const [i,v] of P.entries())await feld(w=>w.document.querySelectorAll('.ab-dialog [data-ab=teil]')[i],String(v));await warte(2200)}],
   ['Wer <b>nicht im Abitur</b> ist, bleibt blass stehen und zählt in der Statistik nicht mit.',async()=>{N().document.querySelector('.ab-dialog')?.close();await warte(500);await d.tipp(N,w=>w.document.querySelectorAll('[data-ab=weg]')[4]);await warte(1900)}],
   ['Der Knopf <b>Notenspiegel</b> zeigt jede Klausur und das Abitur. Semesternoten ändert das Abitur nicht.',async()=>{await d.tipp(N,'[data-ab=spiegel]');await warte(1500);await d.tipp(N,'.ab-wahl [data-c]');await warte(1300);await d.tipp(N,'.ab-wahl [data-c=abi]');await warte(1800)}]],{handy:false,neu:true}],
  [31,'Auffällig','Die Frühwarnliste',[
   ['Das <b>Warndreieck</b> zählt, wer gerade Aufmerksamkeit braucht.',async()=>{await noten('2. Quartal','Mündliche Mitarbeit');await d.tipp(N,'.ew-btn');await warte(1700)}],
   ['Abwärtstrend, fehlende Hausaufgaben, knapp vor 5: Jede Gruppe steht mit <b>Begründung</b> da.',async()=>{await d.rolle(N,'.ew-dialog')}],
   ['Die Filter oben blenden Gruppen aus. Der <b>Regler</b> stellt die Schwellen ein.',async()=>{await d.tipp(N,'[data-ew-f=days]');await warte(900);await d.tipp(N,'[data-ew-set]');await warte(1900)}],
   ['Notiz und <b>Elternbrief</b> gehen direkt von hier.',async()=>{await d.tipp(N,'[data-ew-mail]');await warte(2200)}]],{handy:false,liest:true}],
  [32,'Schülerübersicht','Noten, Fehltage, Vergleich mit der Klasse',[
   ['Die beiden Köpfe unter dem Plan öffnen die <b>Schülerübersicht</b>.',async()=>{await d.tipp(S,'.mode-so-btn');await warte(1300)}],
   ['Links eine Person wählen: Rechts stehen <b>alle Noten</b>, Fehltage und Notizen.',async()=>{await d.tipp(A,'.so-list ol li:nth-child(4) button');await warte(1900)}],
   ['Das <b>Diagramm</b> zeigt, woraus sich die Note zusammensetzt.',async()=>{await d.tipp(A,'[data-dia=bar]');await warte(1800);await d.tipp(A,'[data-dia=ring]');await warte(1900)}],
   ['Eine <b>Klassenarbeit</b> antippen: Wo steht diese Arbeit im Vergleich zur ganzen Klasse?',async()=>{await d.tipp(A,'[data-wi^="ka:"]');await warte(500);await d.oben(A,'.dg-wi');await warte(2400)}],
   ['Der Drucker erstellt den <b>Leistungsstand</b>: ein Blatt für eine Person oder für alle, zum Mitgeben.',async()=>{await d.tipp(A,'[data-so-print]');await warte(2500)}]],{handy:false,liest:true}],
  [33,'Diagramme: Person','Alle Bilder zu einer Person',[
   ['Jede Note in der <b>Schülerübersicht</b> lässt sich antippen.',async()=>{await d.tipp(S,'.mode-so-btn');await warte(1000);await d.tipp(A,'.so-list ol li:nth-child(4) button');await warte(1500)}],
   ['<b>Halbjahr</b>: Balken oder Ring zeigen, woraus sich die Note zusammensetzt.',async()=>{await d.tipp(A,'[data-dia=bar]');await warte(1700);await d.tipp(A,'[data-dia=ring]');await warte(1700)}],
   ['<b>Eine Bewertung</b>: Der Sitzplan zeigt, wie die anderen in dieser Stunde waren.',async()=>{await d.tipp(A,'[data-wi^="st:"]');await warte(500);await d.oben(A,'.dg-wi');await warte(2600)}],
   ['<b>Ein Quartal</b>: Die Kurve der Mitarbeit, gestrichelt der Durchschnitt der Klasse.',async()=>{await d.tipp(A,'[data-wi^="qu:"]');await warte(500);await d.oben(A,'.dg-wi');await warte(2600)}],
   ['<b>Eine Klassenarbeit</b>: Jeder Punkt ist eine Person. Umschalten zwischen Note und <b>Tendenz</b>.',async()=>{await d.tipp(A,'[data-wi^="ka:"]');await warte(500);await d.oben(A,'.dg-wi');await warte(1500);await tendenz()}],
   ['Darunter dasselbe für jede <b>Teilaufgabe</b>. So siehst du, wo es gehakt hat.',async()=>{await d.zeige(A,'.dg-tv');await d.auf(A,'.dg-tz',2200)}],
   ['<b>Mehrere Personen</b>: Der Verlauf legt bis zu vier Kurven übereinander, hier für das Halbjahr.',async()=>{raeumen();await noten('2. Quartal','Mündliche Mitarbeit');await d.tipp(N,'.vl-open');await warte(800);const P=n=>w=>w.document.querySelectorAll('.vl-dlg [data-wer]')[n];for(const n of [0,3,4]){await d.tipp(A,P(n));await warte(500)}await d.tipp(A,'.vl-dlg [data-zeit=hj]');await warte(2600)}]],{handy:false,liest:true}],
  [34,'Diagramme: Klasse','Alle Bilder zur Lerngruppe',[
   ['<b>Notenspiegel</b> einer Klassenarbeit: ganze Noten oder <b>Tendenzen</b>.',async()=>{await noten('Klassenarbeiten');await d.tipp(N,'.exam-ov-open');await warte(700);await d.tipp(N,'.exam-combined-results .notenspiegel-button');await warte(1700);for(const [a,ms] of [['tend',1900],['',700]]){await d.tipp(N,`dialog[open] .ns-art [data-art="${a}"]`);await warte(ms)}}],
   ['<b>Teilaufgaben im Vergleich</b>: Jede Person ist ein Punkt. Welche Aufgabe war für die Klasse schwer?',async()=>{await punkteAuf();await warte(2400)}],
   ['<b>Vergleichen</b> stellt den Notenspiegel neben andere Klassen und Fächer.',async()=>{await d.tipp(N,'#compareNotenspiegel');await warte(600);if(N().document.querySelector('.nsv-tg input').checked)await d.tipp(N,'.nsv-tg input');await d.tipp(N,MIT('.nsv-pill',/^Alle$/));for(const i of [0,1,2])await d.tipp(N,w=>w.document.querySelectorAll('.nsv-row[data-id]:not([aria-disabled])')[i]);await d.tipp(N,'.nsv-pri[data-go]');await warte(2600)}],
   ['<b>Halbjahr</b>: Der Notenspiegel zeigt schon vor dem Eintragen, wohin es geht.',async()=>{raeumen();await noten('2. Quartal','Quartalsnoten');await d.tipp(N,w=>[...w.document.querySelectorAll('button.notenspiegel-button')].find(b=>b.offsetParent));await warte(2400)}],
   ['<b>Verlauf</b> der ganzen Klasse, bei Mitarbeit und Tests: alle Kurven und der Durchschnitt.',async()=>{raeumen();await noten('2. Quartal','Mündliche Mitarbeit');await d.tipp(N,'.vl-open');await warte(700);await d.tipp(A,'.vl-dlg [data-zeit=hj]');await d.tipp(A,'.vl-dlg [data-w=alle]');await d.tipp(A,'.vl-dlg [data-wer]');await warte(2400)}]],{handy:false}],
  [35,'Notenbesprechung','Vorschlag, Selbsteinschätzung, Note',[
   ['In der Schülerübersicht öffnen die Sprechblasen die <b>Notenbesprechung</b>.',async()=>{await d.tipp(S,'.mode-so-btn');await warte(900);await d.tipp(A,'.so-list ol li:nth-child(4) button');await warte(700);await d.tipp(A,'[data-so-talkh]');await warte(1800)}],
   ['Alles für das Gespräch auf <b>einer Seite</b>: Mitarbeit, Tests, Hausaufgaben und Arbeiten.',async()=>{await d.zeige(A,'.so-rv');await warte(1500)}],
   ['Eine <b>Klassenarbeit</b> antippen: Hier steht sie im Vergleich zur Klasse, als Note oder mit <b>Tendenz</b>.',async()=>{await d.tipp(A,'.so-rv [data-wi^="ka:"],[data-wi^="ka:"]');await warte(500);await d.oben(A,'.dg-wi');await warte(1500);await tendenz()}],
   ['Zuerst die <b>Selbsteinschätzung</b> eintragen.',async()=>{await d.tipp(A,'[data-rf=self]');await warte(700);await d.tipp(A,'[data-pv="2"]');await warte(1300)}],
   ['Dann deine <b>Quartalsnote</b>, der Vorschlag steht darüber.',async()=>{await d.tipp(A,'[data-rf=teacher]');await warte(700);await d.tipp(A,'[data-pv="2−"],[data-pv="2-"]');await warte(1500)}],
   ['Mit dem Pfeil geht es zur <b>nächsten Person</b>.',async()=>{await d.tipp(A,'[data-tp="1"]');await warte(2200)}]],{handy:false,neu:true}],
  [36,'Elternsprechtag','Alle Termine, alle Noten',[
   ['Die Sprechblasen neben der Schülerübersicht öffnen den <b>Elternsprechtag</b>.',async()=>{await noten('2. Quartal','Quartalsnoten');await d.tipp(N,'.tr-est');await warte(1500)}],
   ['Die <b>Terminseite aus IServ</b> kopieren und einfügen. Tage, Zeiten und Namen erkennt die App selbst.',async()=>{const f=await d.tipp(A,'.est-dlg textarea');f.value='Elternsprechtag\nMittwoch\n18.11.2026\n16:00 - 16:10\nNoah Albrecht\n16:10 - 16:20\nElif Becker\n16:30 - 16:40\nNora Bergmann\n16:50 - 17:00\nDavid Kaya\nDonnerstag\n19.11.2026\n17:00 - 17:10\nEmma Demir\n17:10 - 17:20\nMia Koch';await warte(1300);await d.tipp(A,'.est-dlg [data-go]');await warte(1700)}],
   ['Links die Termine, rechts <b>alle Noten</b>, Fehltage und Notizen zu diesem Gespräch.',async()=>{await d.tipp(A,'.est-dlg [data-ni="2"]');await warte(2000)}],
   ['Platz für <b>Notizen</b>, danach abhaken. Eine leise Klingel meldet auf Wunsch das Ende der Zeit.',async()=>{await d.schreib(A,'.est-dlg [data-note]','Hausaufgabenheft vereinbart');await d.tipp(A,'.est-dlg [data-ck]');await warte(1200);await d.auf(A,'.est-dlg [data-bell]',1300)}],
   ['Das <b>Auge</b> verdeckt Namen und Noten, wenn Eltern mit auf den Bildschirm schauen. Sichtbar wird nur das Gespräch, das du antippst.',async()=>{await d.tipp(A,'.est-dlg [data-priv]');await warte(1600);await d.tipp(A,'.est-dlg .est-card.est-cur');await warte(2000);if(A().classroomPrivacy.active())await d.tipp(A,'.est-dlg [data-priv]')}]],{handy:false,neu:true}],
  [37,'Listen für die Klasse','Geld und Zettel einsammeln',[
   ['Das Plus in der Zeile Seite öffnet die <b>Organisation</b>. Sie führt Listen für die ganze Klasse.',async()=>{await noten('2. Quartal','Mündliche Mitarbeit');await d.tipp(A,'.compact-navigation-bar');await warte(700);await d.tipp(A,w=>[...w.document.querySelectorAll('.nav-add-menu-button')].filter(e=>e.getClientRects().length).at(-1));await warte(600);await d.tipp(A,MIT('.nav-add-menu button',/^Organisation$/));await warte(1100)}],
   ['Neue Liste: <b>Geld</b> mit Betrag oder zum <b>Abhaken</b>, zum Beispiel für Einverständniserklärungen.',async()=>{await d.tipp(N,'.orga-dialog [data-new]');await d.schreib(N,'dialog[open] input[data-name]','Exkursion Trier');await d.schreib(N,'dialog[open] input[data-amount]','15');await warte(500);await d.tipp(N,'dialog[open] [data-ok]');await warte(900)}],
   ['Ein Tipp heißt <b>bezahlt</b>. Unten steht die Summe.',async()=>{for(const i of [0,1,3,4]){await d.tipp(N,w=>w.document.querySelectorAll('.orga-c')[i]);await warte(150)}await d.zeige(N,'.orga-dialog tfoot');await warte(1500)}],
   ['<b>Offene drucken</b> zeigt auf einem Blatt, bei wem noch etwas fehlt.',async()=>{await d.auf(N,'.orga-dialog [data-print]',2200)}]],{handy:false,neu:true}],
  [38,'Zeugnis-Check','Nichts vergessen vor der Konferenz',[
   ['Im Menü Schuljahr listet der <b>Zeugnis-Check</b>, was vor der Zeugniskonferenz noch fehlt, in allen Fächern.',async()=>{await d.tipp(A,'[data-school-year]');await d.tipp(A,'[data-sy=zeugnis]');await warte(2300)}],
   ['Person antippen: Oben steht, was fehlt. Die <b>Halbjahresnote</b> trägst du gleich hier ein.',async()=>{await d.tipp(A,w=>w.document.querySelectorAll('.so-zp')[3]);await warte(900);await d.tipp(A,'[data-rf=final]');await warte(800);await d.tipp(A,'[data-pv="3"]');await warte(1600)}],
   ['Ebenso <b>Arbeits- und Sozialverhalten</b>, mit Vorschlag und Begründung.',async()=>{await d.tipp(A,'.kn-take[data-kn-take=av]');await warte(900);await d.tipp(A,'.kn-take[data-kn-take=sv]');await warte(1700)}],
   ['Der <b>Probelauf</b> zeigt vorab, was in ILE oder IServ ankommt.',async()=>{await d.tipp(A,'[data-zprobe]');await warte(1700);await d.tipp(A,MIT('.so-zmode tr',/^7x/));await warte(2200)}],
   ['Der <b>Drucker</b> erstellt die Konferenzübersicht: jede Klasse auf einer Seite.',async()=>{await d.tipp(A,'.so-zdruck');await warte(2200)}],
   ['<b>Konferenzen</b> liest den Terminplan der Schule ein: deine Klassen mit Zeit, Raum und dem, was noch fehlt, auch zum Ausdrucken.',async()=>{raeumen();const T=(d,t,ende,klasse,raum,leitung,zusatz='')=>({id:d+t+klasse+zusatz,titel:'Zeugniskonferenzen',d,t,ende,klasse,zusatz,raum,leitung}),M='2027-01-20',D='2027-01-21';A().cmKonferenzen.speichern({termine:[T(M,'14:10','14:30','5x','K16','Fr. Beispiel'),T(M,'14:30','14:50','5x','K18','Fr. Beispiel','NaK'),T(M,'17:10','17:30','7x','K16','Hr. Probe'),T(D,'14:50','15:10','8x','K16','T. Muster'),T(D,'15:50','16:10','9x','K16','Fr. Erfunden')],ohne:[],neu:[],ok:{}});await zeugnis5x();await d.tipp(A,'[data-school-year]');await d.tipp(A,'[data-sy=konferenzen]');await warte(2800)}],
   ['Klasse antippen: alle Noten auf einen Blick. Die <b>Kopfnoten</b> tragen die Farben der Noten, A wie 1 bis E wie 5.',async()=>{await d.tipp(A,'.kf-z button[data-k]');await warte(3000)}],
   ['Ein <b>Name</b> öffnet die Schülerübersicht, „Zurück zur Konferenz“ bringt dich wieder zur Klasse.',async()=>{await d.tipp(A,w=>w.document.querySelectorAll('.cm-ro [data-person]')[2]);await warte(2400);await d.tipp(A,'[data-so-back]');await warte(1800)}]],{handy:false,neu:true}],
  [39,'Erinnerungen','Die Glocke vergisst nichts',[
   ['Die <b>Glocke</b> meldet, wenn jemand zum 3. oder 5. Mal Hausaufgaben oder Material vergessen hat.',async()=>{await d.tipp(A,'.cr-bell');await warte(1900)}],
   ['<b>Elternbrief verfassen</b> füllt Namen, Fach und Daten ein.',async()=>{await d.tipp(A,'#crDialog [data-cr-letter]');await warte(2500)}],
   ['Erledigt, später oder nicht nötig: Danach ist die <b>Erinnerung</b> weg.',async()=>{A().document.getElementById('crDialog').close();await d.tipp(A,'.cr-bell');await warte(600);await d.tipp(A,'#crDialog [data-cr-done]');await warte(1700)}]]],
  [40,'Drucken und Export','PDF, Word, Excel',[
   ['Der <b>Drucker</b> in der Leiste öffnet ein kleines Menü.',async()=>{await noten('2. Quartal','Quartalsnoten');await d.tipp(N,'.page-print-button');await warte(1800)}],
   ['Drucken oder als <b>PDF, Word und Excel</b> speichern, genau so wie auf der Seite.',async()=>{for(const k of ['pr','w','x'])await d.auf(N,`.cm-pm [data-k=${k}]`,900)}],
   ['Praktisch: die <b>leere Klassenliste</b> für Ausflüge und Elternabende.',async()=>{await d.auf(N,'.cm-pm [data-k=l]',1900)}]],{handy:false}],
  [41,'Rechtsgrundlagen','Was in Niedersachsen gilt',[
   ['Das <b>§</b> steht dort, wo eine Regel wichtig ist, zum Beispiel bei den Hausaufgaben: keine Noten, Zeitrahmen, freie Wochenenden.',async()=>{await noten('2. Quartal','Hausaufgaben');await d.tipp(N,'.nl-recht');await warte(2700)}],
   ['Bei <b>Klassenarbeiten</b> und Klausuren: ganze Noten, Ankündigung, Rückgabe, 30-%-Regel, versäumte Arbeiten.',async()=>{raeumen();await noten('Klassenarbeiten');await d.tipp(N,'.exam-ov-open');await warte(900);await d.tipp(N,'.nl-recht');await warte(2700)}],
   ['Bei den Quartalsnoten: <b>Zeugnisnote</b>, Ganzjahresnote, Arbeits- und Sozialverhalten.',async()=>{raeumen();await noten('2. Quartal','Quartalsnoten');await d.tipp(N,'.nl-recht');await warte(2700)}],
   ['In den Einstellungen, zum Beispiel bei den <b>Elternbriefen</b>: was Eltern erfahren müssen.',async()=>{raeumen();await d.tipp(A,'.es-open');await d.tipp(A,'[data-bereich=hinweise]');await d.tipp(A,'.es-dlg [data-recht]');await warte(2700)}],
   ['Jede Aussage nennt <b>Erlass oder Urteil</b> mit Fundstelle und Link. Alles zusammen steht in der Hilfe unter „Rechtliches“.',async()=>{raeumen();await d.tipp(A,'.classroom-help-button');await warte(600);await d.tipp(A,'[data-help-chapter=recht]');await d.rolle(A,'.classroom-help')}]],{handy:false,liest:true}]],
 'Sicher und mobil':[
  [42,'Backup','Sicher ohne Cloud',[
   ['Alle Daten bleiben auf deinem Gerät. Gesichert wird über das <b>Symbol</b> oben rechts.',async()=>{await d.tipp(A,'#classroomBackupButton');await warte(1200)}],
   ['Hier legst du den <b>Speicherort</b> fest.',async()=>{await d.tipp(A,'#bk-head-loc');await warte(1900)}],
   ['Die <b>automatische Sicherung</b> schreibt in einen Ordner deiner Wahl.',async()=>{await d.tipp(A,'#bk-head-auto');await warte(1900)}],
   ['Auf Wunsch mit <b>Verschlüsselung</b> und eigenem Passwort.',async()=>{await d.tipp(A,'[data-section=crypt]>.bk-head');await warte(1900)}]],{handy:false}],
  [43,'Wiederherstellen','Zurück und aufs andere Gerät',[
   ['Hinter dem Pfeil oben rechts: <b>Speichern</b> legt sofort eine Datei mit allen Daten an.',async()=>{await d.tipp(A,'#classroomBackupButton');await warte(900);await d.auf(A,'#classroomExportBackup',1900)}],
   ['<b>Wiederherstellen</b> lädt sie zurück, auch auf einem anderen Gerät.',async()=>{await d.auf(A,'#classroomImportBackup',1900)}],
   ['Hast du auf zwei Geräten gearbeitet, zeigt die App die Unterschiede und <b>führt zusammen</b>. Sonst ersetzt sie einfach.',async()=>{await warte(2600)}],
   ['Für ein neues Gerät nimmt die <b>Komplettsicherung</b> auch Einstellungen und Schulbuchmaterial mit.',async()=>{await d.tipp(A,'[data-section=mat]>.bk-head');await warte(2600)}]],{handy:false}],
  [44,'Schuljahr abschließen','Archiv und neuer Start',[
   ['Ganz unten im Menü <b>Schuljahr</b> geht es zum Abschluss am Ende des Schuljahres.',async()=>{await d.tipp(A,'[data-school-year]');await warte(600);await d.tipp(A,'[data-sy=verwalten]');await warte(1100);await d.tipp(A,MIT('button.es-z',/^Schuljahr abschließen/));await warte(1400)}],
   ['Angehakte Klassen gehen ins <b>neue Jahr</b> und heißen dann zum Beispiel 8x statt 7x.',async()=>{await d.rolle(A,'dialog[open]')}],
   ['Alles Bisherige wird als <b>Archiv</b> gespeichert, auf Wunsch mit Passwort, und bleibt lesbar.',async()=>{await d.zeige(A,'dialog[open] [data-pw]');await warte(1800)}]],{handy:false}]],
 'Material und iPad':[
  [45,'Unterricht und Reihen','Material je Klasse',[
   ['Unter <b>Unterricht</b> stehen die Reihen der gewählten Klasse.',async()=>{await d.tipp(A,'[data-view=unterricht]');await reihe();await warte(1700)}],
   ['Eine <b>Einheit</b> antippen: Rechts erscheint ihr Material.',async()=>{await d.tipp(S,'[data-sel="u:demo-thermen"]');await warte(900);await d.tipp(S,'[data-sel="u:demo-forum"]');await warte(900)}],
   ['Das <b>Auge</b> zeigt sie so, wie die Klasse sie auf dem iPad sieht.',async()=>{await d.tipp(S,'[data-do=pl]');await warte(2600)}],
   ['<b>Verteilen</b> geht per QR-Code, Link oder Datei.',async()=>{await d.tipp(A,'.cmpv [data-close]');await d.tipp(S,'[data-do=qr]');await warte(2600)}]],{handy:false,neu:true}],
  [46,'Lerneinheit für die Klasse','So arbeiten die Schülerinnen und Schüler',[
   ['Eine Einheit besteht aus kurzen <b>Stationen</b>. Fortschritt und Zeit stehen oben.',async()=>{await d.tipp(A,'[data-view=unterricht]');await reihe();await d.tipp(S,'[data-sel="u:demo-forum"]');await d.tipp(S,'[data-do=pl]');await finde(E,'.step');await warte(1900)}],
   ['<b>Zuordnen</b>: Karte antippen oder ziehen, dann prüfen.',async()=>{await d.tipp(E,'.step[data-s=s0]');for(const [c,z] of [[0,0],[1,1],[2,2],[3,1]]){await d.tipp(E,`.chip[data-c="${c}"]`);await d.tipp(E,`.col[data-col="${z}"]`)}await d.tipp(E,'[data-chk]');await warte(1700)}],
   ['<b>Zeitstrahl</b>: Ereignisse an die richtige Stelle setzen.',async()=>{await d.tipp(E,'[data-nextst]');await warte(700);for(const [c,x] of [[0,.047],[1,.756],[2,.879]]){await d.tipp(E,`.chip[data-c="${c}"]`);await d.stelle(E,'.tlbar',x,.5)}await d.tipp(E,'[data-chk]');await warte(1700)}],
   ['<b>Klimadiagramm</b>: Säulen und Punkte auf die richtige Höhe ziehen.',async()=>{await d.tipp(E,'[data-nextst]');await warte(900);const G='[data-kd]';await d.stelle(E,G,.793,.101);await d.stelle(E,G,.858,.337);await d.tipp(E,'[data-md=T]');await d.stelle(E,G,.793,.733);await d.stelle(E,G,.858,.775);await d.tipp(E,'[data-chk]');await warte(2000)}],
   ['<b>Lösungen</b> blendet für dich alles ein, auch als Blatt zum Drucken.',async()=>{await d.tipp(A,'.cmpv-sol');await warte(2500)}],
   ['Unter <b>Abgaben</b> liest du die Ergebnisse als Datei ein, zum Beispiel aus IServ, und machst daraus auf Wunsch einen Test.',async()=>{await d.tipp(A,'.cmpv [data-close]');await d.tipp(S,'[data-do=ov]');await warte(2600)}]],{handy:false,neu:true}]]};
 /* am iPhone fehlen Themen und Punkte, die es dort nicht gibt */const LISTE=()=>Object.values(THEMEN).flat().filter(t=>!(t[4]?.handy===false&&HANDY())),punkte=t=>t[3].filter(p=>!(p[2]&&HANDY()));
 /* „Das Wichtigste zuerst“: Nummern der Themen, auch in der Broschüre */const WICHTIG=[1,2,11,12,13,24,27,32,29,42],AUSWAHL=()=>WICHTIG.map(nr=>LISTE().find(t=>t[0]===nr)).filter(Boolean);
 /* offene Fenster schließen, zurück zum Sitzplan */function raeumen(){A().document.querySelector('.cm-ro-x')?.click();for(const w of [A(),S(),N()])w?.document.querySelectorAll('dialog[open]').forEach(x=>x.close());A().document.querySelector('.cmpv [data-close]')?.click();A().document.querySelector('[data-view=sitzplan]').click()}
 const N=d.noten;async function noten(...tabs){await d.tipp(A,'[data-view=noten]');await warte(500);await finde(N,w=>w?.document?.querySelector('.page-tab'));for(const t of tabs){await d.tipp(N,TAB(t));await warte(350)}}
 /* Zeugnis- und Kopfnoten der 5x: für die Konferenz schon eingetragen */
 async function zeugnis5x(){const n=N(),key='erdkunde::'+n.eval('classesBySubject.erdkunde[0].id'),{half,halfLabel}=n.classroomZeugnisDaten(key);
  for(const [i,{name}] of n.classroomProbelauf(key).rows.entries())for(const [field,value] of [['final',String(Math.ceil(half[name]-.5))],['av','ABCDE'[Math.max(1,Math.round(half[name]+(i%3-1)*.8))-1]],['sv','CCBCB'[i%5]]])await A().classroomCall(A().document.getElementById('view-noten'),'classroom:review-set',{key,half:halfLabel,name,field,value})}
 /* Klassenarbeit im Diagramm: zwischen Tendenz und Note wechseln */
 async function tendenz(){for(const t of [1,0]){await d.tipp(A,'.dg-wi [data-tend="'+t+'"]');await warte(1300)}}
 /* an und wieder aus; im Schnelldurchlauf kommt das Vollbild nicht mit */async function vollbild(w,knopf){if(schnell)return;await d.tipp(w,knopf);await warte(2100);await d.tipp(w,knopf);await warte(500)}
 /* erfundene Lateinreihe für den Bereich Unterricht */
 async function reihe(){const E=(id,title,hero,...st)=>({type:'classroom-lerneinheit',id:'demo-'+id,v:1,title,img:{},order:[],def:{v:1,meta:{kicker:'Latein · Klasse 7',title,hero,short:title,sub:'Latein · Klasse 7',subject:'latein',jg:7,unitTitle:title,unitSub:'Leben im alten Rom'},steps:st.map(([t,d,min,w,o],i)=>({k:'s'+i,key:'s'+i,t,d,min,w,o})),gloss:{},pairs:[],chk:[],pdf:[],cols:st.map((s,i)=>['s'+i,s[0]]),vt:[]}}),
   L=[E('forum','Auf dem Forum Romanum','Das Forum war der Mittelpunkt Roms: Hier wurde gehandelt, gestritten und gebetet.',['Orte zuordnen','Karten zuordnen',3,'sorter',{h:'Was geschah wo?',task:'Ordne jede Tätigkeit dem passenden Ort zu.',cats:['Tempel','Basilika','Laden'],items:[['den Göttern opfern',0],['vor Gericht streiten',1],['Brot kaufen',2],['Geschäfte abschließen',1]],done:'Auf dem Forum lag alles nah beieinander.'}],['Zeitstrahl','Ereignisse einordnen',3,'timeline',{h:'Wann war das?',from:-800,to:200,items:[['Gründung Roms (Sage)',-753],['Caesar wird ermordet',-44],['Untergang Pompejis',79]]}],['Klima in Rom','Klimadiagramm zeichnen',5,'kdb',{h:'Zeichne die fehlenden Monate',ort:'Rom',T:[8,9,11,14,18,22,25,25,21,17,12,9],N:[67,73,58,81,53,34,19,37,73,113,115,81],fix:[0,1,2,3,4,5,6,7,8,9],table:'November: 12 °C, 115 mm · Dezember: 9 °C, 81 mm'}],['Quiz','2 Fragen',2,'quiz',{qs:[['Was ist ein Forum?',['ein Marktplatz','ein Schiff','ein Gebirge'],0,''],['Wo wurde Recht gesprochen?',['in der Basilika','im Laden','im Bad'],0,'']]}]),
    E('thermen','Ein Tag in den Thermen','Baden, Sport und Gespräche: Die Thermen waren ein Treffpunkt für alle.',['Der Badegang','Reihenfolge antippen',3,'seqTask',{h:'In welcher Reihenfolge?',h2:'Ein Besuch in den Thermen',task:'Bringe die Stationen in die richtige Reihenfolge.',items:[['1','Umkleideraum',''],['2','Warmbad',''],['3','Kaltbad','']],done:'Vom Warmen ins Kalte.'}]),
    E('schule','Schule im alten Rom','Lesen, Schreiben, Rechnen: So lernten römische Kinder.',['Quiz','1 Frage',2,'quiz',{qs:[['Worauf schrieben die Kinder?',['auf Wachstafeln','auf Papier'],0,'']]}])],W=S();
  await W.cmUnterricht.B().reiheSave({type:'classroom-reihe',id:'demo-rom',title:'Leben im alten Rom',n:1,entries:L.map(u=>({t:u.title,u:u.id})),units:Object.fromEntries(L.map(u=>[u.id,u]))},{subject:'latein',jg:7});W.cmUnterricht.data=null;await W.cmUnterricht.render()}
 async function zu(){const x=[...S().document.querySelectorAll('.classroom-quick .cq-x')].find(e=>e.getClientRects().length);if(x)await d.tipp(S,()=>x)}

 /* App im Rahmen frisch starten: Beispielklasse im Sitzplan, Fenster zu */
 let bereit=false,zurueck=null;/* seit dem frischen Start gezeigte Themen, die etwas ändern – vor einer Wiederholung startet die App neu */const benutzt=new Set();
 async function vorbereiten(){if(bereit)return;benutzt.clear();$('#laden').hidden=false;rahmen?.remove();frisch();rahmen=document.createElement('iframe');rahmen.id='app';rahmen.title='Classroom-Manager mit Beispieldaten';rahmen.src='index.html';groesse();buehne.prepend(rahmen);
  await finde(A,w=>w?.document?.querySelector('[data-view=sitzplan]'));
  for(let i=0;i<80;i++){A().document.querySelector('[data-view=sitzplan]').click();if(S()?.document.querySelectorAll('.cell.besetzt').length>9)break;await new Promise(r=>setTimeout(r,150));await warte(0)}
  /* Klasse der laufenden Stunde wählen, sobald der Noten-Manager bereit ist */await finde(N,w=>w?.classroomVtActive&&w);await A().classroomApplyTimetable(false,true);await new Promise(r=>setTimeout(r,900));raeumen();await new Promise(r=>setTimeout(r,250));await warte(0);/* der ganze Plan mit seinen Knöpfen ist zu sehen */S().document.querySelector('[data-zoom-fit]').click();/* Meldungen am unteren Rand stören hier nur */const st=A().document.createElement('style');st.textContent='.cm-toasts{display:none!important}';A().document.head.append(st);for(const w of [A(),S(),N()])w.addEventListener('keydown',esc,true);$('#laden').hidden=true;bereit=true}

 /* Leiste */
 const I={pause:'<path d="M8 5v14M16 5v14"/>',spiel:'<path d="M7 4.500l12 7.500-12 7.500z"/>',vor:'<path d="M5 5l9 7-9 7zM18 5v14"/>',neu:'<path d="M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 3.500v5h5"/>'},ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
 let thema=null,stelle=0,ziel=0,alles=false,folge=[];/* folge: Themen, durch die „Nächstes“ führt; ziel: bis zu diesem Punkt im Schnelldurchlauf */
 const k=(tun,name,inhalt,art='k')=>`<button type="button" class="${art}" data-tun="${tun}" title="${name}" aria-label="${name}">${inhalt}</button>`;
 function leiste(art){const start=art==='start',titel=thema?.[1],P=start?[]:punkte(thema);$('#nr').hidden=start;
  $('#nr').textContent=art==='fertig'?'✓':stelle+1;$('#txt small').textContent=(HANDY()?'Demo · ':'Demo mit erfundenen Daten · ')+(start?LISTE().length+' Themen':art==='selbst'?'Selbst probieren':art==='fertig'?titel:`${titel}, ${stelle+1} von ${P.length}`);
  $('#txt p').innerHTML=start?'<b>Was möchtest du sehen?</b>':art==='selbst'?'Tippe, was du möchtest. Gespeichert wird nichts.':art==='fertig'?'Das war’s. Probier es selbst oder sieh dir das nächste Thema an.':P[stelle][0];
  $('#fort').innerHTML=P.map((_,i)=>`<i class="${art==='fertig'||i<=stelle?'an':''}"></i>`).join('');
  $('#knoepfe').innerHTML=start?k('ende','Zurück zur App','Demo beenden','t'):art==='selbst'?k('nochmal','Thema noch einmal',ic('neu'))+k('themen','Zur Übersicht','Themen','t p'):art==='fertig'?k('nochmal','Noch einmal ansehen',ic('neu'))+k('selbst','Selbst probieren',HANDY()?'Selbst':'Selbst probieren','t')+k('naechstes','Nächstes Thema','Nächstes','t p')+k('themen','Zur Übersicht','Themen','t')
   :(pause?k('selbst','Selbst probieren','Selbst probieren','t'):'')+k('nochmal','Von vorn',ic('neu'))+k('pause',pause?'Weiter':'Pause',ic(pause?'spiel':'pause'))+k('vor','Zum nächsten Punkt',ic('vor'))+k('themen','Zur Übersicht','Themen','t')}
 /* erst den alten Ablauf enden lassen, dann den neuen beginnen */
 function halt(){abbruch=true;return ++lauf}
 async function spiele(t,ab=0){const l=halt();await laeuft;if(l!==lauf)return;abbruch=false;thema=t;pause=false;ziel=stelle=ab;if(benutzt.has(t[0]))bereit=false;$('#start').hidden=true;schutz.hidden=false;leiste();laeuft=ablauf(t,l)}
 async function ablauf(t,l){const P=punkte(t);
  try{await vorbereiten();if(!t[4]?.liest)benutzt.add(t[0]);raeumen();await warte(500);for(stelle=0;stelle<P.length;stelle++){schnell=stelle<ziel;/* Rücksprung: der Weg bis dahin bleibt verdeckt */if(t===zurueck)$('#laden').hidden=!schnell;if(!schnell)zurueck=null;leiste();await warte(900);try{await P[stelle][1]()}catch(e){if(e instanceof Stopp)throw e;console.warn('Demo',t[1],stelle+1,e.message);(D.fehler??=[]).push([t[1],stelle+1,e.message])}await warte(1500)}
   stelle=P.length-1;punkt.classList.remove('da');gesehen.add(t[0]);const n=folge[folge.indexOf(t)+1];if(alles&&n){await warte(700);setTimeout(()=>{if(l===lauf)spiele(n)})}else leiste('fertig')}
  catch(e){if(!(e instanceof Stopp)){console.warn('Demo',e.message);themen()}}finally{if(t[4]?.neu)bereit=false;punkt.classList.remove('da','druck')}}
 const gesehen=new Set();
 function themen(){halt();pause=false;alles=false;punkt.classList.remove('da','druck');leiste('start');$('#laden').hidden=true;
  const L=LISTE(),W=AUSWAHL(),kacheln=X=>`<div class="karten">${X.map(t=>`<button type="button" class="karte${gesehen.has(t[0])?' fertig':''}" data-nr="${t[0]}"><i>${String(t[0]).padStart(2,'0')}</i><span><b>${t[1]}</b><small>${t[2]}</small></span></button>`).join('')}</div>`;$('#start').hidden=false;$('#start').innerHTML='<div id="intro"><p>Wie in der Broschüre, nur zum Zuschauen: Der orange Punkt zeigt jeden Tipp. Danach kannst du es selbst probieren. Mit ← und → oder mit einem Wisch blätterst du durch die Punkte. Deine eigenen Daten bleiben unberührt.</p><button type="button" class="t" data-alles>Alles nacheinander ansehen</button></div>'
   /* am iPhone fehlen die meisten davon */+(W.length===WICHTIG.length?`<section id="auswahl"><div><h2>Das Wichtigste zuerst</h2><button type="button" class="t p" data-alles>Alle ${W.length} ansehen, etwa 8 Minuten</button></div>${kacheln(W)}</section>`:'')
   +Object.entries(THEMEN).map(([g,T])=>{const X=T.filter(t=>L.includes(t));return X.length?`<h2>${g}</h2>${kacheln(X)}`:''}).join('')}
 const halten=an=>{pause=an;leiste()};
 $('#start').onclick=e=>{const b=e.target.closest('button');if(!b)return;alles='alles' in b.dataset;folge=b.closest('#auswahl')?AUSWAHL():LISTE();spiele(alles?folge[0]:folge.find(t=>String(t[0])===b.dataset.nr))};
 $('#leiste').onclick=e=>{const tun=e.target.closest('button')?.dataset.tun;if(!tun)return;if(tun==='ende'){rahmen?.remove();D.id='';aufraeumen().then(()=>location.replace('index.html'));return}
  if(tun==='pause')halten(!pause);else if(tun==='vor')vor();else if(tun==='themen')themen();
  else if(tun==='selbst'){halt();pause=false;bereit=false;schutz.hidden=true;punkt.classList.remove('da','druck');leiste('selbst')}
  else if(tun==='nochmal'){bereit=false;spiele(thema)}else if(tun==='naechstes')naechstes()};
 const naechstes=()=>spiele(folge[(folge.indexOf(thema)+1)%folge.length]),vor=()=>{pause=false;ziel=Math.max(ziel,stelle)+1;schnell=true;leiste()};
 /* Pfeiltasten und Wischen: von Punkt zu Punkt, am Ende zum nächsten Thema; zurück spielt das Thema neu bis zum Punkt davor */
 function blaettern(weiter){if(!$('#start').hidden||schutz.hidden)return;const fertig=$('#nr').textContent==='✓';if(weiter){if(fertig)naechstes();else vor();return}const ab=(fertig?punkte(thema).length:Math.max(stelle,ziel))-1;if(ab<0)return;zurueck=thema;spiele(thema,ab)}
 /* Tipp auf die App während der Vorführung: anhalten */let wisch=null;schutz.onpointerdown=e=>{wisch={x:e.clientX,y:e.clientY}};
 schutz.onclick=e=>{const x=wisch?e.clientX-wisch.x:0,y=wisch?e.clientY-wisch.y:0;wisch=null;if(Math.abs(x)>50&&Math.abs(x)>2*Math.abs(y)){blaettern(x<0);return}if($('#start').hidden&&!pause&&bereit)halten(true)};
 /* ← →: blättern. Esc: aus einem Thema zur Übersicht, dort zurück zur App. Beim Selbstprobieren gehört Esc in der App den Fenstern. */
 const esc=e=>{if(/^Arrow(Left|Right)$/.test(e.key)&&e.isTrusted&&!schutz.hidden&&$('#start').hidden){e.preventDefault();e.stopImmediatePropagation();blaettern(e.key==='ArrowRight');return}if(e.key!=='Escape')return;if(e.view!==window){if(schutz.hidden)return;e.preventDefault();e.stopImmediatePropagation()}if($('#start').hidden)themen();else $('[data-tun=ende]').click()};
 addEventListener('keydown',esc,true);
 themen();
})();
