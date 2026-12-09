/* 1.719: Enter löst „Weiter“ aus – nach dem Prüfen (Eingabefeld gesperrt oder nicht mehr im Fokus) führt ein zweites Enter zur nächsten Aufgabe.
   Gilt auf allen Schülerseiten. In aktiven Eingabefeldern bleibt Enter bei der Seite (z. B. „Prüfen“). */
(()=>{if(window.__enterNext)return;window.__enterNext=1;
 const editable=t=>!!t&&t.nodeType===1&&(t.isContentEditable||t.matches('textarea,select,input:not([readonly]):not([disabled]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=reset])'));
 const vis=b=>!b.disabled&&b.offsetParent!==null&&b.getClientRects().length>0;
 document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey||e.defaultPrevented)return;const t=e.target;if(editable(t))return;if(t&&t.closest&&t.closest('button,a,summary,[role=button]'))return;
  const L=[...document.querySelectorAll('button')].filter(b=>vis(b)&&/^\s*(Weiter|Nächste)/.test(b.textContent||''));if(!L.length)return;const b=L.find(x=>/\b(pri|primary)\b/.test(x.className))||L[L.length-1];e.preventDefault();b.click()},true);
})();
