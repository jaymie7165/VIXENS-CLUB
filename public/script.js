const sp=document.getElementById('spot');
addEventListener('pointermove',e=>{sp.style.setProperty('--x',e.clientX+'px');sp.style.setProperty('--y',e.clientY+'px')});
const EV=[["Pátek 21:00","Neon Friday","Hlavní show večera, hostující umělkyně a DJ set do rána."],["Sobota 22:00","Velvet Night","Burleskní program, živá hudba a koktejly za speciální ceny."],["Neděle 20:00","Ladies Night","Šampaňské pro dámy a překvapení od vedení."]];
document.getElementById('events').innerHTML=EV.map(e=>`<div class="card"><div class="when">${e[0]}</div><h3>${e[1]}</h3><p>${e[2]}</p></div>`).join('');
const M={"Koktejly":[["Vixen Kiss","vodka, malina, limetka, prosecco","$180"],["Velvet Rose","gin, růžová voda, citron","$160"],["Midnight Fox","rum, ostružina, zázvor","$170"],["Gold Rush","bourbon, med, citron","$175"]],
"Šampaňské":[["Moët Brut","láhev 0,75 l","$1 400"],["Veuve Clicquot","láhev 0,75 l","$1 900"],["Dom Pérignon","láhev 0,75 l","$4 200"],["Armand de Brignac","láhev 0,75 l","$7 500"]],
"Nealko":[["Pink Fizz","malina, tonic, máta","$80"],["Fox Lemonade","citron, med, zázvor","$70"],["Espresso","dvojité","$50"]]};
const tb=document.getElementById('tabs'),mn=document.getElementById('menu');
function show(k){[...tb.children].forEach(b=>b.classList.toggle('on',b.textContent===k));
mn.innerHTML=M[k].map(i=>`<div class="it"><div><b>${i[0]}</b><span class="d">${i[1]}</span></div><span class="p">${i[2]}</span></div>`).join('')}
Object.keys(M).forEach(k=>{const b=document.createElement('button');b.className='tab';b.textContent=k;b.onclick=()=>show(k);tb.appendChild(b)});show('Koktejly');
const out=document.getElementById('out'),cp=document.getElementById('cp');let txt='';
document.getElementById('f').onsubmit=e=>{e.preventDefault();
txt=`Rezervace Vixens\nJméno: ${n.value}\nCo: ${t.value}\nHostů: ${g.value}\nTermín: ${d.value||'neuvedeno'}\nPoznámka: ${m.value||'-'}`;
out.textContent=txt;out.style.display='block';cp.hidden=false};
cp.onclick=()=>navigator.clipboard.writeText(txt).then(()=>cp.textContent='Zkopírováno',()=>cp.textContent='Zkopíruj ručně');
