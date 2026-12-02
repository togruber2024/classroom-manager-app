/* 15.70: gemeinsame Bausteine für die Prüfung deutscher Vokabel-Bedeutungen – an EINER Stelle für
   iPad-Tests (Lehrkraft-Auswertung), Vokabelzettel (Üben) und Übersetzungs-Trainer.
   cmMatch.segment: Eingabe ohne Komma („der die das“, „Angst haben fürchten“) in passende Stücke (bis 4 Wörter) zerlegen
   cmMatch.ngrams:  alle Wortfolgen einer Eingabe (für „mindestens eine Bedeutung je Ebene“)
   cmVocabOk(eingabe, lösung): eine Bedeutung prüfen (Schülerseite) – Klammern, Artikel, „etw./jdn.“ zählen nicht, ein Tippfehler ab 6 Buchstaben
   Tests: tests/vocab-match.test.cjs */
(function(root){
 const plain=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/j/g,'i');
 /* ok(stück) → false/null = passt nicht, sonst ein Objekt (optional mit cost: Tippfehler/Synonym kosten mehr) – günstigste vollständige Zerlegung gewinnt */
 function segment(words,ok,max=4){const N=words.length,B=Array(N+1).fill(null),C=Array(N+1).fill(Infinity);B[0]=[];C[0]=0;
  for(let i=1;i<=N;i++)for(let j=Math.max(0,i-max);j<i;j++){if(!B[j])continue;const c=words.slice(j,i).join(' '),r=ok(c);if(!r)continue;const cost=C[j]+1+(r.cost||0);if(cost<C[i]){C[i]=cost;B[i]=[...B[j],{c,r}]}}
  return B[N]}
 function ngrams(text,max=4){const ws=String(text||'').split(/\s+/).filter(Boolean),out=[];for(let i=0;i<ws.length;i++)for(let j=i+1;j<=Math.min(ws.length,i+max);j++)out.push(ws.slice(i,j).join(' '));return out}
 /* 15.69: Artikel nur weglassen, wenn danach noch etwas übrig ist – „der, die, das“ (Relativpronomen) ist selbst die Bedeutung */
 const ART=/\b(der|die|das|ein|eine|einen|sich|etw\.?|jdn\.?|jdm\.?|jmd\.?)\b/g,clean=x=>x.replace(/[^a-zäöüß\s-]/g,' ').replace(/\s+/g,' ').trim();
 const parts=m=>String(m||'').replace(/\([^)]*\)/g,' ').split(/[,;\/]| bzw\. | oder /).map(x=>{const p=plain(x),s=clean(p.replace(ART,' '));return s||clean(p)}).filter(Boolean);
 const lev=(a,b)=>{if(Math.abs(a.length-b.length)>1)return 9;const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
 const near=(x,y)=>x===y||(y.length>=6&&lev(x,y)<=1);
 /* 11.82: Klammern zählen nicht – „Angst haben (vor)“: richtig sind „Angst haben“ und „Angst haben vor“ */
 const all=m=>{const a=parts(m),b=parts(String(m||'').replace(/[()]/g,' '));return [...new Set([...a,...b])]};
 function vocabOk(inp,m){const v=parts(String(inp||'').replace(/[()]/g,' '))[0]||'';if(!v)return false;const A=all(m),one=x=>A.some(p=>near(x,p)||p.split(' ').some(w=>w.length>=4&&near(x,w)));if(one(v))return true;
  /* ohne Komma geschrieben – zählt, wenn sich die ganze Eingabe in richtige Bedeutungen zerlegen lässt */
  const ws=v.split(' ').filter(Boolean);return ws.length>1&&!!segment(ws,c=>A.includes(c)||one(c)?{}:null)}
 const api={plain,segment,ngrams,vocabOk};
 root.cmMatch=api;root.cmVocabOk=vocabOk;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
