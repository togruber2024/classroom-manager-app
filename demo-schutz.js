/* Demo (demo.html): Die App läuft dort in einem Rahmen mit Beispielklassen. Speicher und Datenbank liegen dann nur im Arbeitsspeicher bzw.
   unter eigenem Namen – echte Daten werden weder gelesen noch verändert. Muss in jedem Rahmen als erstes Skript laden. */
(()=>{let D;try{D=window.top.cmDemo}catch{}if(!D)return;window.cmDemo=D;
 /* Das Hauptfenster der App erkennt sich daran, dass es kein übergeordnetes Fenster hat */if(window.parent===window.top)window.parent=window;
 for(const n of ['localStorage','sessionStorage'])Object.defineProperty(window,n,{configurable:true,get:()=>D[n]});
 const F=IDBFactory.prototype;for(const n of ['open','deleteDatabase']){const o=F[n];F[n]=function(name,...a){return o.call(this,D.id+name,...a)}}
 /* fester Schultag, damit Stundenplan und Quartal zu den Beispieldaten passen */
 const T=Date;window.Date=new Proxy(T,{construct:(t,a)=>a.length?new t(...a):new t(t.now()+D.versatz),apply:t=>new t(t.now()+D.versatz).toString(),get:(t,k)=>k==='now'?()=>t.now()+D.versatz:t[k]});
 /* Die Beispieldaten umfassen das ganze Schuljahr – die Demo zeigt den Stand am Anfang des 2. Quartals (passend zum festen Schultag) */
 function stand(d,bis){const nur=(o,k)=>Object.fromEntries(Object.entries(o||{}).filter(([x])=>k.has(x)));d.kopfnoten={};delete d.periodDates['2. Halbjahr'];for(const o of [d.themen,d.aufgaben])for(const r in o)o[r]=Object.fromEntries(Object.entries(o[r]).filter(([t])=>t<=bis));
  for(const [fach,L] of Object.entries(d.classesBySubject)){const seiten=new Set();
   for(const c of L){if(c.abitur){c.abitur.arbeit={thema:'',datum:'',aufgaben:[]};for(const e of Object.values(c.abitur.noten))delete e.teile}const hj=c.examGroups[0].id,werte=d.subjectStates[fach+'::class::'+c.id].customValues,alle=c.examGroups;c.examGroups=alle.filter(g=>g.halfYearId===hj);
    for(const g of alle)if(!c.examGroups.includes(g))for(const k of g.pages)delete werte[k];
    for(const g of c.examGroups){g.pages.forEach((k,i)=>{seiten.add(k);const v=werte[k];if(g.type==='semester')delete v.finalGrades;
     for(const art of ['tasks','assignments']){if(!v[art])continue;const da=v[art].filter(t=>t.date<=bis),ids=new Set(da.map(t=>t.id));if(g.type!=='exam')v[art]=da.map(t=>'weight' in t?{...t,weight:100/da.length}:t);
      for(const s of v.students){for(const f of ['grades','rawScores','statuses'])if(s[f])s[f]=nur(s[f],ids);if(g.type==='performance'&&i)delete s.quarterReview}}})}}
   const q=d.customSubjects.find(x=>x.id===fach)||d.builtInExtraPages[fach];q.pages=q.pages.filter(k=>seiten.has(k));q.pageNames=nur(q.pageNames,seiten);q.pageSystems=nur(q.pageSystems,seiten)}}
 /* Klassennamen der Beispiele deutlich erfunden */
 const geladen=window.NOTENRECHNER_BEISPIEL_BACKUP;let b;Object.defineProperty(window,'NOTENRECHNER_BEISPIEL_BACKUP',{configurable:true,get:()=>b,set:v=>{b=JSON.parse(JSON.stringify(v).replace(/"Klasse (\d+)[a-e]"/g,'"Klasse $1x"'));stand(b.data,'2026-11-07')}});
 /* in der Auslieferung stehen die Beispieldaten schon davor */if(geladen)window.NOTENRECHNER_BEISPIEL_BACKUP=geladen;
})();
