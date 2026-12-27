/* 12.38: Strich-Symbole statt Textzeichen.
   Ersetzt in sichtbarem Text die Zeichen ☰ ▾ ▸ › ‹ ✕ 🔒 🔓 ▶ ⠿ ✓ ⋯ ··· ⭐ ⚠ (1.713 auch 📝 📁 👁 ✦ 📘 📄 ⏱ ⏰ ⚙ ✂ 🔍 📖 💾 🎉 💪) durch Strich-Symbole (24er-Raster, Strichstärke 2, runde Enden).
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
  '⚠':S('<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>'),
  '📝':S('<path d="M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>'),
  '📁':S('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  '👁':S('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  '✦':S('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.8 10.6c.6.6.8 1.4.8 2.4h6c0-1 .2-1.8.8-2.4A6 6 0 0 0 12 3z"/>'),
  '📘':S('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>'),
  '📄':S('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  '⏱':S('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4M19 6l-1.5 1.5"/>'),
  '⏰':S('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M5 3L2 6M19 3l3 3"/>'),
  '⚙':S('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  '✂':S('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>'),
  '🔍':S('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>'),
  '📖':S('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
  '💾':S('<path d="M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v5h8M7 21v-7h10v7"/>'),
  '🎉':S('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'),
  '💪':S('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>')};/* 1.713: weitere Strich-Symbole statt Emojis */
 const RX=/···|⚠[︎️]?|[☰▾▴▸›‹✕▶⠿✓⋯]|🔒|🔓|⭐️?|(?:📝|📁|👁|✦|📘|📄|⏱|⏰|⚙|✂|🔍|📖|💾|🎉|💪)[︎️]?/;const RXG=new RegExp(RX.source,'g');
 const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','SELECT','OPTION','TITLE','NOSCRIPT','CODE','PRE','svg','SVG']);
 const css=document.createElement('style');css.textContent='.gi{display:inline-flex;align-items:center;justify-content:center;vertical-align:-.14em;line-height:1}.gi>svg{width:1.05em;height:1.05em;flex:none}.gi-t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.gi-star>svg{color:#e0a020}.gi-grip>svg{width:1.1em;height:1.1em}.gi-ok>svg{color:#2e8a4f}.gi-up>svg{color:var(--cm-akzent)}';(document.head||document.documentElement).append(css);
 const ok=t=>{for(let e=t.parentNode;e&&e.nodeType===1;e=e.parentNode){if(SKIP.has(e.nodeName)||e.isContentEditable||e.classList?.contains('gi')||e.hasAttribute?.('data-no-glyph'))return false}return true};
 function conv(t){const s=t.nodeValue;if(!s||!RX.test(s)||!ok(t))return;const f=document.createDocumentFragment();let last=0;s.replace(RXG,(m,i)=>{if(i>last)f.append(s.slice(last,i));const k=m.replace(/[︎️]/g,'');const sp=document.createElement('span');sp.className='gi'+(k==='⭐'?' gi-star':k==='⠿'?' gi-grip':k==='🎉'?' gi-ok':k==='💪'?' gi-up':'');sp.innerHTML=I[k];const tx=document.createElement('span');tx.className='gi-t';tx.textContent=m;sp.append(tx);f.append(sp);last=i+m.length;return m});if(last<s.length)f.append(s.slice(last));t.replaceWith(f)}
 function scan(root){if(!root)return;if(root.nodeType===3){conv(root);return}if(root.nodeType!==1&&root.nodeType!==11)return;if(root.nodeType===1&&SKIP.has(root.nodeName))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>RX.test(n.nodeValue||'')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(conv)}
 let pend=new Set(),planned=false;const flush=()=>{planned=false;const L=[...pend];pend.clear();for(const n of L)if(n.isConnected)scan(n)};
 const mo=new MutationObserver(recs=>{for(const r of recs){if(r.type==='characterData')pend.add(r.target);else r.addedNodes.forEach(n=>pend.add(n))}if(!planned&&pend.size){planned=true;queueMicrotask(flush)}});
 const start=()=>{scan(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
