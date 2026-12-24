/* Demo (demo.html): Die App läuft dort in einem Rahmen mit Beispielklassen. Speicher und Datenbank liegen dann nur im Arbeitsspeicher bzw.
   unter eigenem Namen – echte Daten werden weder gelesen noch verändert. Muss in jedem Rahmen als erstes Skript laden. */
(()=>{let D;try{D=window.top.cmDemo}catch{}if(!D)return;window.cmDemo=D;
 /* Das Hauptfenster der App erkennt sich daran, dass es kein übergeordnetes Fenster hat */if(window.parent===window.top)window.parent=window;
 for(const n of ['localStorage','sessionStorage'])Object.defineProperty(window,n,{configurable:true,get:()=>D[n]});
 const F=IDBFactory.prototype;for(const n of ['open','deleteDatabase']){const o=F[n];F[n]=function(name,...a){return o.call(this,D.id+name,...a)}}
 /* fester Schultag, damit Stundenplan und Quartal zu den Beispieldaten passen */
 const T=Date;window.Date=new Proxy(T,{construct:(t,a)=>a.length?new t(...a):new t(t.now()+D.versatz),apply:t=>new t(t.now()+D.versatz).toString(),get:(t,k)=>k==='now'?()=>t.now()+D.versatz:t[k]});
 /* Klassennamen der Beispiele deutlich erfunden */
 let b;Object.defineProperty(window,'NOTENRECHNER_BEISPIEL_BACKUP',{configurable:true,get:()=>b,set:v=>{b=JSON.parse(JSON.stringify(v).replace(/"Klasse (\d+)[a-e]"/g,'"Klasse $1x"'))}});
})();
