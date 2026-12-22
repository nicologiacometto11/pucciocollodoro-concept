/* Barretta comune: torna all'elenco e passa da un concept all'altro. Sparisce scorrendo giù, torna scorrendo su. */
(()=>{
const C=[['PuccioCollodoro-1-Lente.html','Lente'],['PuccioCollodoro-2-Percorso.html','Percorso'],['PuccioCollodoro-3-Materia.html','Materia'],['PuccioCollodoro-6-Maisonpt2.html','Maison'],['PuccioCollodoro-7-Isola.html','Isola']];
const i=C.findIndex(c=>location.pathname.endsWith(c[0]));if(i<0)return;
const a=C[(i+4)%5],z=C[(i+1)%5];
const st=document.createElement('style');
st.textContent=`.cbar{position:fixed;left:50%;bottom:18px;z-index:70;transform:translateX(-50%);display:flex;align-items:center;background:rgba(20,20,20,.86);color:#fff;border-radius:999px;padding:4px;font:500 13px/1 system-ui,-apple-system,"Helvetica Neue",sans-serif;letter-spacing:0;white-space:nowrap;transition:transform .35s ease,opacity .35s ease}
.cbar.off:not(:focus-within){transform:translate(-50%,80px);opacity:0}
.cbar a{display:flex;align-items:center;height:36px;padding:0 14px;border-radius:999px;color:#fff;text-decoration:none}
.cbar a:hover{background:rgba(255,255,255,.16)}
.cbar a:focus-visible{outline:2px solid #fff;outline-offset:-3px}
.cbar b{font-weight:500;opacity:.65;margin-left:8px}
@media (prefers-reduced-motion:reduce){.cbar{transition:none}}`;
document.head.append(st);
const n=document.createElement('nav');n.className='cbar';n.setAttribute('aria-label','Concept');
n.innerHTML=`<a href="${a[0]}" aria-label="Concept precedente: ${a[1]}">←</a><a href="index.html">Tutti i concept<b>${i+1}/5</b></a><a href="${z[0]}" aria-label="Concept successivo: ${z[1]}">→</a>`;
document.body.append(n);
let y=scrollY;addEventListener('scroll',()=>{if(Math.abs(scrollY-y)<6)return;n.classList.toggle('off',scrollY>y&&scrollY>80);y=scrollY},{passive:true});
})();
