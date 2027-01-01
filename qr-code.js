/* 10.21: QR-Code-Erzeuger (Byte-Modus, Fehlerkorrektur M/L, Version 1–40, automatische Maske) – eigener Code, ohne Fremdbibliothek.
   Nach dem bekannten Verfahren aus ISO/IEC 18004 (Aufbau angelehnt an Nayukis Referenzimplementierung, MIT).
   classroomQr(text,{ecc:'M'}) → {size, get(x,y)}; classroomQrSvg(text,opts) → SVG-Text */
(function(root){
 const ECC={L:[0,1],M:[1,0],Q:[2,3],H:[3,2]};/* [Ordnungsindex, Formatbits] */
 const ECC_PER_BLOCK=[
  [-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],
  [-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],
  [-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],
  [-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]];
 const BLOCKS=[
  [-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],
  [-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],
  [-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],
  [-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]];
 function rawModules(v){let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r}
 const dataCodewords=(v,e)=>Math.floor(rawModules(v)/8)-ECC_PER_BLOCK[e][v]*BLOCKS[e][v];
 function rsMul(x,y){let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&255}
 function rsDivisor(deg){const r=new Array(deg).fill(0);r[deg-1]=1;let root=1;for(let i=0;i<deg;i++){for(let j=0;j<r.length;j++){r[j]=rsMul(r[j],root);if(j+1<r.length)r[j]^=r[j+1]}root=rsMul(root,2)}return r}
 function rsRemainder(data,div){const r=div.map(()=>0);for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=rsMul(c,f))}return r}
 function utf8(s){return Array.from(new TextEncoder().encode(s))}
 function encode(text,opts={}){
  const bytes=utf8(text);let e=ECC[opts.ecc||'M'][0];
  let ver=0;for(let v=opts.minVersion||1;v<=40;v++){const cap=dataCodewords(v,e)*8,need=4+(v<10?8:16)+bytes.length*8;if(need<=cap){ver=v;break}}
  if(!ver)throw new Error('Text zu lang für einen QR-Code');
  /* höhere Fehlerkorrektur, wenn sie ohne größere Version passt */
  for(const k of ['Q','H']){const ek=ECC[k][0];if(opts.boost!==false&&ek>e&&4+(ver<10?8:16)+bytes.length*8<=dataCodewords(ver,ek)*8&&opts.ecc!=='L')e=ek}
  const bits=[];const put=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1)};
  put(4,4);put(bytes.length,ver<10?8:16);bytes.forEach(b=>put(b,8));
  const cap=dataCodewords(ver,e)*8;put(0,Math.min(4,cap-bits.length));put(0,(8-bits.length%8)%8);
  for(let pad=0xEC;bits.length<cap;pad^=0xEC^0x11)put(pad,8);
  const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
  /* Blöcke + Fehlerkorrektur, verschränkt */
  const nb=BLOCKS[e][ver],ecl=ECC_PER_BLOCK[e][ver],raw=Math.floor(rawModules(ver)/8),nShort=nb-raw%nb,shortLen=Math.floor(raw/nb);
  const div=rsDivisor(ecl),blocks=[];for(let i=0,k=0;i<nb;i++){const dat=data.slice(k,k+shortLen-ecl+(i<nShort?0:1));k+=dat.length;const ec=rsRemainder(dat,div);if(i<nShort)dat.push(0);blocks.push(dat.concat(ec))}
  const all=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==shortLen-ecl||j>=nShort)all.push(b[i])});
  /* Matrix */
  const size=ver*4+17,mod=[...Array(size)].map(()=>Array(size).fill(false)),fn=[...Array(size)].map(()=>Array(size).fill(false));
  const set=(x,y,d)=>{mod[y][x]=d;fn[y][x]=true};
  for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<size&&y>=0&&y<size)set(x,y,d!==2&&d!==4)}};
  finder(3,3);finder(size-4,3);finder(3,size-4);
  const align=[];if(ver>1){const n=Math.floor(ver/7)+2,step=ver===32?26:Math.floor((ver*4+n*2+1)/(n*2-2))*2;align.push(6);for(let p=size-7;align.length<n;p-=step)align.splice(1,0,p)}
  align.forEach((a,i)=>align.forEach((b,j)=>{if((i===0&&j===0)||(i===0&&j===align.length-1)||(i===align.length-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}));
  const drawFormat=mask=>{const d=(ECC_FMT[e]<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412;const bit=i=>((b>>>i)&1)===1;
   for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let i=9;i<15;i++)set(14-i,8,bit(i));
   for(let i=0;i<8;i++)set(size-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,size-15+i,bit(i));set(8,size-8,true)};
  drawFormat(0);
  if(ver>=7){let r=ver;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(ver<<12)|r;for(let i=0;i<18;i++){const bt=((b>>>i)&1)===1,a=size-11+i%3,c=Math.floor(i/3);set(a,c,bt);set(c,a,bt)}}
  /* Daten im Zickzack */
  let i=0;for(let right=size-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?size-1-vert:vert;if(!fn[y][x]&&i<all.length*8){mod[y][x]=((all[i>>>3]>>>(7-(i&7)))&1)===1;i++}}}
  const maskFn=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
  const applyMask=m=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!fn[y][x]&&maskFn[m](x,y))mod[y][x]=!mod[y][x]};
  const penalty=()=>{let p=0;const runs=line=>{let s=0;let c=line[0],n=1;for(let k=1;k<=line.length;k++){if(k<line.length&&line[k]===c)n++;else{if(n>=5)s+=n-2;c=line[k];n=1}}return s};
   const pat=line=>{let s=0;const L=line.map(b=>b?1:0).join('');for(const q of ['10111010000','00001011101'])for(let k=L.indexOf(q);k>=0;k=L.indexOf(q,k+1))s+=40;return s};
   for(let y=0;y<size;y++){p+=runs(mod[y])+pat(mod[y])}for(let x=0;x<size;x++){const col=mod.map(r=>r[x]);p+=runs(col)+pat(col)}
   for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++){const c=mod[y][x];if(c===mod[y][x+1]&&c===mod[y+1][x]&&c===mod[y+1][x+1])p+=3}
   let dark=0;mod.forEach(r=>r.forEach(b=>dark+=b));const k=Math.ceil(Math.abs(dark*20-size*size*10)/(size*size))-1;p+=Math.max(0,k)*10;return p};
  let best=0,bestP=Infinity;for(let m=0;m<8;m++){applyMask(m);drawFormat(m);const pp=penalty();if(pp<bestP){bestP=pp;best=m}applyMask(m)}
  applyMask(best);drawFormat(best);
  return {size,version:ver,get:(x,y)=>x>=0&&y>=0&&x<size&&y<size&&mod[y][x]}}
 const ECC_FMT=[1,0,3,2];/* Formatbits nach Ordnungsindex L,M,Q,H */
 function svg(text,opts={}){const q=encode(text,opts),b=opts.border??2,n=q.size+2*b;let d='';for(let y=0;y<q.size;y++)for(let x=0;x<q.size;x++)if(q.get(x,y))d+='M'+(x+b)+','+(y+b)+'h1v1h-1z';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges"'+(opts.size?' width="'+opts.size+'" height="'+opts.size+'"':'')+'><rect width="100%" height="100%" fill="'+(opts.light||'#fff')+'"/><path d="'+d+'" fill="'+(opts.dark||'#000')+'"/></svg>'}
 /* 11.81: eine Abgabe (Objekt) als QR-Text(e): kurz → CMLE1:{…}; lang → komprimiert auf mehrere Codes CMLE2/id/k/n/… (gemeinsam für Abgabe, Lerneinheiten, Übersetzungs-Trainer) */
 async function pack(obj){const full=JSON.stringify(obj);if(full.length<=900)return ['CMLE1:'+full];const u8=new TextEncoder().encode(full),b64=u=>{let bin='';for(const c of u)bin+=String.fromCharCode(c);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
  let s;try{s='z'+b64(new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()))}catch{s='j'+b64(u8)}
  const id=Math.random().toString(36).slice(2,8),CH=650,n=Math.ceil(s.length/CH);return Array.from({length:n},(_,i)=>'CMLE2/'+id+'/'+(i+1)+'/'+n+'/'+s.slice(i*CH,(i+1)*CH))}
 /* 11.90: Arbeitsstand wiederherstellen – die Lehrkraft zeigt aus einer gescannten Abgabe QR-Codes (Links #rs.id.k.n.daten),
    das Schüler-iPad sammelt die Teile, fragt nach und schreibt den gesicherten Stand zurück. Alles lokal, ohne Server. */
 const b64u=u=>{let bin='';for(const c of u)bin+=String.fromCharCode(c);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 const unb64=x=>{const b=x.replace(/-/g,'+').replace(/_/g,'/');const bin=atob(b+'==='.slice((b.length+3)%4));const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u};
 async function restoreCodes(obj,base){const u8=new TextEncoder().encode(JSON.stringify(obj));let d;try{d='z'+b64u(new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()))}catch{d='j'+b64u(u8)}
  const id=Math.random().toString(36).slice(2,8),CH=700,n=Math.max(1,Math.ceil(d.length/CH));return Array.from({length:n},(_,i)=>base.split('#')[0]+'#rs.'+id+'.'+(i+1)+'.'+n+'.'+d.slice(i*CH,(i+1)*CH))}
 function restoreReceive(){if(typeof location==='undefined'||!/^#rs\./.test(location.hash))return;const m=/^#rs\.([a-z0-9]+)\.(\d+)\.(\d+)\.(.+)$/.exec(location.hash);const clean=()=>{try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
  const box=(html,btns)=>{const go=()=>{const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:3000;background:#0007;display:flex;align-items:center;justify-content:center;padding:16px;font:16px/1.45 -apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;color:#243247';
   o.innerHTML='<div style="background:#fff;border-radius:18px;max-width:460px;width:100%;padding:20px 22px;box-shadow:0 10px 30px #0004">'+html+'<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px">'+btns.map((b,i)=>'<button type="button" data-i="'+i+'" style="min-height:46px;padding:0 16px;border-radius:12px;font:inherit;'+(b[2]?'background:#e8790c;border:1px solid #e8790c;color:#fff;font-weight:600':'background:#fff;border:1px solid #cfd8e6;color:#2f5f9b')+'">'+b[0]+'</button>').join('')+'</div></div>';
   o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const f=btns[+b.dataset.i][1];o.remove();f&&f()});document.body.append(o)};document.body?go():addEventListener('DOMContentLoaded',go)};
  const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  if(!m){clean();box('<b>Dieser Code ist nicht lesbar.</b><br>Bitte scanne ihn noch einmal.',[['OK']]);return}
  const [,id,k,n,d]=m,PK='cm-restore-'+id;let P={};try{P=JSON.parse(localStorage.getItem(PK)||'{}')||{}}catch{}P[k]=d;P.n=+n;P.at=Date.now();try{localStorage.setItem(PK,JSON.stringify(P))}catch{}
  const have=Array.from({length:+n},(_,i)=>P[i+1]).filter(Boolean).length;clean();
  if(have<+n){box('<b>Teil '+have+' von '+n+' gespeichert ✓</b><br>Scanne jetzt den nächsten Code deiner Lehrkraft.',[['OK',null,1]]);return}
  (async()=>{let j;try{const all=Array.from({length:+n},(_,i)=>P[i+1]).join('');const u=unb64(all.slice(1));const out=all[0]==='z'?new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()):u;j=JSON.parse(new TextDecoder().decode(out))}catch{try{localStorage.removeItem(PK)}catch{}box('<b>Die Codes passen nicht zusammen.</b><br>Bitte alle Teile noch einmal scannen.',[['OK']]);return}
   const items=(j.r||[]).filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&/^cm-/.test(x[0]));const main=items[0];let exists=false;try{exists=!!(main&&localStorage.getItem(main[0]))}catch{}
   const when=j.ts?new Date(j.ts).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
   const apply=()=>{try{for(const [key,val] of items)localStorage.setItem(key,typeof val==='string'?val:JSON.stringify(val));localStorage.removeItem(PK)}catch(e){box('<b>Speichern nicht möglich.</b><br>'+esc(e.message),[['OK']]);return}
    box('<b>Dein Arbeitsstand ist wieder da ✓</b>'+(j.hint?'<br>'+esc(j.hint):''),[['Weiter',()=>location.replace(location.pathname+location.search),1]])};
   const head='<div style="font-size:1.2rem;font-weight:800;margin-bottom:6px">Arbeitsstand übernehmen?</div>Deine Lehrkraft hat dir einen gesicherten Stand geschickt.<div style="background:#f6f8fc;border:1px solid #dce3ef;border-radius:12px;padding:10px 12px;margin:12px 0"><b>'+esc(j.t||'')+'</b><br>'+esc(j.n||'')+(when?' · Stand vom '+when:'')+(j.d?'<br>'+esc(j.d):'')+'</div>';
   if(exists)box(head+'<div style="color:#b45309;font-size:.95rem">Auf diesem iPad gibt es schon einen Arbeitsstand zu dieser Aufgabe. Er würde ersetzt.</div>',[['Vorhandenen behalten',()=>{try{localStorage.removeItem(PK)}catch{}}],['Trotzdem übernehmen',apply,1]]);
   else box(head,[['Abbrechen',()=>{try{localStorage.removeItem(PK)}catch{}}],['Übernehmen',apply,1]])})()}
 restoreReceive();if(typeof addEventListener==='function')addEventListener('hashchange',restoreReceive);
 /* 11.91: Lernordner – Schülerseiten tragen sich in die Liste „Meine Aufgaben“ ein (nur auf diesem Gerät);
    in der Lernordner-App (Home-Bildschirm) gibt es unten links „‹ Lernordner“ zurück zur Liste. */
 (function(){if(typeof location==='undefined'||typeof document==='undefined')return;const page=location.pathname.split('/').pop()||'';
  const KIND={'einheit.html':'Lerneinheit','texttrainer.html':'Übersetzungs-Trainer','ueben.html':'Vokabeln üben','uebungen.html':'Übungen','vokabeltest.html':'Vokabeltest','lernpaket.html':'Lernpaket'}[page];if(!KIND)return;
  if(/[?&]vorschau=1/.test(location.search))return;
  /* 13.06: st/k (Stand, Freischaltung) aus dem Start-QR-Code gehören nicht zur Kennung */const noSK=t=>t.replace(/([?&])st=[^&#]*&?/,'$1').replace(/([?&])k=[^&#]*&?/,'$1').replace(/[?&](#|$)/,'$1');const K='cm-lernordner-v1',H0=noSK(location.href),rs=/^#rs\./.test(location.hash);/* 12.83: welche Speicher-Einträge diese Seite schreibt – für „Mit meinem Stand“ */const WR=new Set();try{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){try{if(this===localStorage&&!/^cm-(lernordner|restore-)/.test(k))WR.add(String(k))}catch{}return o.apply(this,arguments)}}catch{}const rd=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch{return {}}};
  /* 11.99: ?fach=… gehört nicht zur Kennung (sonst doppelte Einträge im Lernordner) */const srch=noSK(location.search).replace(/([?&])fach=[^&]*&?/,'$1').replace(/([?&])r=[^&]*&?/,'$1').replace(/([?&])s=\d&?/,'$1').replace(/[?&]$/,'');/* 12.09: ?r=… = Reihe → Ordner im Lernordner */const SEC=(()=>{try{const v=+new URLSearchParams(location.search).get('s');return v>=1&&v<=7?v:0}catch{return 0}})();const RH=(()=>{try{return (new URLSearchParams(location.search).get('r')||'').trim().slice(0,60)}catch{return ''}})();let ID=page==='vokabeltest.html'?page+(location.hash||'').slice(0,80):page==='texttrainer.html'?null:/* 16.00: Seiten, deren Inhalt nur im Link (#…) steht (Üben, Latein-Übungen): je Inhalt ein eigener Eintrag – vorher teilten sich alle „ueben.html“, das zuletzt geöffnete überschrieb die anderen */(!srch&&/^#./.test(location.hash))?page+'#h'+(()=>{let h=2166136261;for(const c of location.hash){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)})():page+srch;
  function note(patch){if(!ID||rs)return;const a=rd();/* 1.628: Seiten mit Titel-Schlüssel (z. B. „Wiederholungsvokabular“ in jeder Lektion): anderer Inhalt aus einem Lektionspaket bekommt einen eigenen Eintrag statt den der alten Lektion zu überschreiben */if((page==='ueben.html'||page==='uebungen.html')&&location.hash&&!/#h[a-z0-9]+$/.test(ID)){const hh=location.hash,IDh=page+'#h'+(()=>{let h=2166136261;for(const c of hh){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)})(),hOf=u=>{u=String(u||'');const j=u.indexOf('#');return j<0?'':u.slice(j)};if(a[IDh])ID=IDh;else if(a[ID]&&hOf(a[ID].url)!==hh&&Object.keys(a).some(x=>x!==ID&&a[x]&&a[x].pk&&hOf(a[x].url)===hh))ID=IDh}/* 1.623: Eintrag aus einem Lektionspaket (pk) übernehmen statt einen zweiten anzulegen */if(!a[ID]){const tail=page+(location.hash||'');const k2=Object.keys(a).find(x=>a[x]&&a[x].pk&&String(a[x].url||'').endsWith(tail));if(k2){a[ID]={...a[k2],id:ID};delete a[k2];if(patch&&a[ID].title&&patch.title===document.title)patch={...patch,title:a[ID].title}}}/* 16.00: alten gemeinsamen Eintrag (nur Seitenname) entfernen, wenn er genau auf diesen Inhalt zeigt */if(ID!==page&&a[page]&&noSK(String(a[page].url||''))===H0)delete a[page];const e=a[ID]??={id:ID,kind:KIND,url:H0,added:Date.now()};if(/#./.test(H0))e.url=H0;delete e.neu;Object.assign(e,patch||{},{at:Date.now()});try{localStorage.setItem(K,JSON.stringify(a))}catch{}}
  window.cmLoNote=p=>{p={...(p||{})};if(p.key){ID=page+'#'+p.key;delete p.key}note(p)};
  const later=()=>setTimeout(()=>{if(ID&&page!=='einheit.html')note({title:rd()[ID]?.title||document.title})},1500);
  const sa=(()=>{try{return navigator.standalone===true||matchMedia('(display-mode: standalone)').matches}catch{return false}})();
  /* 11.94: Fach-Symbol – auf dem Home-Bildschirm heißt die Seite wie das Fach und trägt dessen Symbol; „‹ Latein“ führt zum Fach-Ordner */
  const FACH={latein:'Latein',erdkunde:'Erdkunde',geschichte:'Geschichte',deutsch:'Deutsch',mathematik:'Mathematik',englisch:'Englisch',franzoesisch:'Französisch',musik:'Musik',kunst:'Kunst',religion:'Religion',biologie:'Biologie',physik:'Physik',politik:'Politik'};let SUBJ=KIND==='Lerneinheit'?'':'latein';{const f=(new URLSearchParams(location.search).get('fach')||'').toLowerCase();if(FACH[f])SUBJ=f}
  const head=(sel,make)=>{let el=document.head.querySelector(sel);if(!el){el=make();document.head.append(el)}return el};
  const home=s=>{if(!FACH[s])return;SUBJ=s;try{head('link[rel="apple-touch-icon"]',()=>Object.assign(document.createElement('link'),{rel:'apple-touch-icon'})).href='fach-'+s+'-180.png';
   head('link[rel="icon"]',()=>Object.assign(document.createElement('link'),{rel:'icon'})).href='fach-'+s+'-192.png';
   head('meta[name="apple-mobile-web-app-title"]',()=>Object.assign(document.createElement('meta'),{name:'apple-mobile-web-app-title'})).content=FACH[s];
   const b=document.getElementById('cmLoBack');if(b){b.href='lernordner.html?fach='+s;b.textContent='‹ '+FACH[s]}}catch{}};
  const n0=note;note=patch=>{if(patch&&patch.subject)home(patch.subject);n0({...(SUBJ?{subject:SUBJ}:{}),...(RH?{reihe:RH}:{}),...(SEC?{sec:SEC}:{}),...(patch||{})})};
  const back=()=>{if(!sa||document.getElementById('cmLoBack'))return;const a=document.createElement('a');a.id='cmLoBack';a.href='lernordner.html'+(FACH[SUBJ]?'?fach='+SUBJ:'');a.textContent='‹ '+(FACH[SUBJ]||'Lernordner');/* 11.96: oben links, auf einer Höhe mit dem Namen (Abgabe-QR) oben rechts */a.style.cssText='position:fixed;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));z-index:90;box-sizing:border-box;display:flex;align-items:center;min-height:46px;padding:0 14px;border-radius:14px;background:#fff;border:1px solid #dce3ef;color:#2f5f9b;font:600 14px/1 -apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;text-decoration:none;box-shadow:0 4px 12px #233d6022';document.body.append(a);/* Platz oben frei halten, damit Knopf (links) und Name (rechts) den Titel nicht verdecken */const pt=parseFloat(getComputedStyle(document.body).paddingTop)||0;document.body.style.paddingTop=(pt+46)+'px'};
  /* 12.12: in Safari statt in der Web-App geöffnet (z. B. Link per AirDrop) → Hinweis mit „Link kopieren“, damit die Aufgabe im Lernordner landet */
  const safariHint=()=>{try{if(sa||rs||document.getElementById('cmSafHint'))return;const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);if(!ios)return;
   if(sessionStorage.getItem('cm-lo-in')||sessionStorage.getItem('cm-saf-x'))return}catch{return}
   const d=document.createElement('div');d.id='cmSafHint';d.setAttribute('role','note');d.style.cssText='box-sizing:border-box;max-width:860px;width:calc(100% - 20px);display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#fff4e8;border:1px solid #f0c27a;color:#7a4300;font:14.5px/1.4 -apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif';
   d.innerHTML='<span style="flex:1;min-width:220px"><b>Du bist in Safari.</b> Damit die Aufgabe <b>mit allem, was du schon gemacht hast,</b> in deinem Lernordner landet: Link kopieren, deinen Lernordner öffnen und dort auf <b>„Link einfügen“</b> tippen.<br><small style="opacity:.85">Tipp: QR-Codes immer mit <b>„QR scannen“</b> im Lernordner öffnen – nicht mit der Kamera.</small></span><button type="button" data-c style="min-height:40px;padding:0 14px;border:0;border-radius:10px;background:#e8790c;color:#fff;font:inherit;font-weight:700">Link kopieren</button><button type="button" data-x aria-label="Hinweis schließen" style="min-height:40px;width:40px;border:1px solid #f0c27a;border-radius:10px;background:#fff;color:#7a4300;font:inherit">✕</button>';
   const mvLink=async()=>{const items=[],seen=new Set(),add=(k,v)=>{if(!k||v==null||seen.has(k)||!/^(cm-|vt-draft-)/.test(k)||/^cm-(lernordner|restore-)/.test(k))return;seen.add(k);items.push([k,typeof v==='string'?v:JSON.stringify(v)])};
    try{for(const [k,v] of (window.cmStateItems?.()||[]))add(k,v)}catch{}for(const k of [...(window.cmStateKeys||[]),...WR,'cm-klasse-v1'])try{add(k,localStorage.getItem(k))}catch{}
    if(!items.some(([k])=>k!=='cm-klasse-v1'))return H0;const u8=new TextEncoder().encode(JSON.stringify({u:H0,t:document.title,ts:Date.now(),r:items}));let s;try{s='z'+b64u(new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()))}catch{s='j'+b64u(u8)}
    return new URL('lernordner.html',location.href).href+'#mv.'+s};
   d.querySelector('[data-c]').onclick=async e=>{const b=e.currentTarget;/* Safari: ClipboardItem mit Promise behält die Berührung, obwohl der Link erst gepackt wird */try{if(window.ClipboardItem&&navigator.clipboard?.write){await navigator.clipboard.write([new ClipboardItem({'text/plain':mvLink().catch(()=>H0).then(t=>new Blob([t],{type:'text/plain'}))})]);b.textContent='Kopiert ✓';return}}catch{}let L=H0;try{L=await mvLink()}catch{}try{await navigator.clipboard.writeText(L);b.textContent='Kopiert ✓'}catch{prompt('Link:',L)}};
   d.querySelector('[data-x]').onclick=()=>{try{sessionStorage.setItem('cm-saf-x','1')}catch{}d.remove()};document.body.prepend(d);
   /* „Abgeben“ steht fest oben rechts, der Hinweis beginnt darunter */const st=document.createElement('style');st.textContent='#cmSafHint{margin:10px auto 0}body:has(#who:not([hidden]),#cmab) #cmSafHint{margin-top:58px}body.has-who #cmSafHint~.wrap{padding-top:16px}';document.head.append(st)};
  const go=()=>{home(SUBJ);later();back();safariHint()};document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go()})();
 /* 11.91: Übersetzungs-Trainer – die Antworten (Satz 01 …) werden aus dem mitgeschickten Arbeitsstand aufgebaut, statt den Text doppelt zu übertragen */
 function ttAnswers(X,N){const w={},RT=['✗ noch nicht','≈ teilweise','✓ passt'];X=X||{};for(let i=0;i<N;i++){const x=X[i];if(!x)continue;
  if((x.tx||'').trim()||(x.vb||'').trim()||x.cmp)w['Satz '+String(i+1).padStart(2,'0')]=((x.tx||'').trim()||'(nichts geschrieben)')+(x.vb&&x.vb.trim()?'\n↳ Verbesserung: '+x.vb.trim():'')+(x.og&&x.cmp?'\n⚠ Musterübersetzung ohne eigene Übersetzung angesehen':'')+(x.r!=null?'\nSelbst: '+RT[x.r]:'')+(x.h?' · '+x.h+' Hilfe'+(x.h>1?'n':''):'')}
  return w}
 /* Empfang: kompakte Abgabe (wt = Anzahl Sätze) → Antworten aus r wiederherstellen */
 function ttExpand(j){try{if(!j||!j.wt||!Array.isArray(j.r))return j;const it=j.r.find(x=>Array.isArray(x)&&/^cm-texttrainer-/.test(String(x[0]))&&!/-rs$/.test(String(x[0])));if(!it)return j;return {...j,w:{...(j.w||{}),...ttAnswers(it[1]&&it[1].sent,j.wt)}}}catch{return j}}
 root.classroomTtAnswers=ttAnswers;root.classroomTtExpand=ttExpand;root.classroomQr=encode;root.classroomQrSvg=svg;root.classroomQrPack=pack;
 /* 12.85: QR-Code mit der Kamera lesen (z. B. Freischalt-Code der Lehrkraft) – jsQR wird bei Bedarf geladen */
 root.cmScanQr=(onText,title)=>{if(typeof document==='undefined')return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:4000;background:#0b1220;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;font:16px/1.4 -apple-system,BlinkMacSystemFont,Inter,sans-serif;color:#fff';
  o.innerHTML='<div style="font-weight:700">'+String(title||'QR-Code scannen').replace(/[<>&]/g,'')+'</div><video playsinline muted autoplay style="width:min(92vw,520px);aspect-ratio:1;object-fit:cover;border-radius:18px;background:#000"></video><div data-m style="min-height:1.4em;color:#cbd5e1"></div><button type="button" aria-label="Schließen" title="Schließen" style="position:fixed;top:14px;right:14px;width:48px;height:48px;padding:0;border-radius:999px;border:0;background:#ffffff26;color:#fff;display:grid;place-items:center"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  document.body.append(o);const v=o.querySelector('video'),msg=o.querySelector('[data-m]'),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});let st=null,alive=true,busy=false;
  const stop=()=>{alive=false;try{st&&st.getTracks().forEach(t=>t.stop())}catch{}o.remove()};o.querySelector('button').onclick=stop;
  const lib=()=>window.jsQR?Promise.resolve(window.jsQR):new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=new URL('vendor/jsqr.js',location.href).href;sc.onload=()=>window.jsQR?res(window.jsQR):rej();sc.onerror=rej;document.head.append(sc)});
  (async()=>{let J;try{J=await lib()}catch{msg.textContent='Der QR-Leser fehlt – bitte einmal mit Internet öffnen.';return}
   try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});if(!alive){stop();return}v.srcObject=st;await v.play().catch(()=>{})}catch{msg.textContent='Die Kamera ist nicht erlaubt.';return}
   const tick=async()=>{if(!alive)return;try{if(!busy&&v.videoWidth){const k=Math.min(1,900/Math.max(v.videoWidth,v.videoHeight));cv.width=Math.round(v.videoWidth*k);cv.height=Math.round(v.videoHeight*k);cx.drawImage(v,0,0,cv.width,cv.height);const c=J(cx.getImageData(0,0,cv.width,cv.height).data,cv.width,cv.height,{inversionAttempts:'dontInvert'});
     if(c&&c.data){busy=true;const ok=await onText(c.data);busy=false;if(ok!==false){stop();return}msg.textContent='Das ist nicht der richtige Code.'}}}catch{busy=false}setTimeout(tick,150)};tick()})()};
 /* 12.80: Abgabe als Datei (für IServ) – Name: Lerneinheit/Test, Datum (JJJJ-MM-TT), Vorname; Prüfsumme wie in einheit.html/abgabe.js */
 root.classroomSubFile=(title,name)=>{const d=new Date(),dt=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const c=s=>String(s||'').replace(/[\\/:*?"<>|.]+/g,' ').replace(/\s+/g,' ').trim();return (c(title).slice(0,60)||'Abgabe')+' '+dt+' '+(c(name)||'ohne Name')+'.cmabgabe'};
 root.classroomAbgHash=async d=>{const {h,...r}=d||{};const txt='cm-abgabe-v1|'+JSON.stringify(r);try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(txt));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24)}catch{let x=2166136261;for(let i=0;i<txt.length;i++){x^=txt.charCodeAt(i);x=Math.imul(x,16777619)>>>0}return ('f'+x.toString(16)).padEnd(24,'0')}};
 root.classroomSaveFile=async file=>{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return 'share'}const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);return 'download'};root.classroomRestoreCodes=restoreCodes;
})(typeof window!=='undefined'?window:globalThis);
