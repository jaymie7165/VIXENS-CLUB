window.addEventListener('load',()=>setTimeout(()=>document.body.classList.add('open'),300));
setTimeout(()=>{const c=document.getElementById('curtains');if(c)c.style.display='none'},4200);
const sp=document.getElementById('spot');
addEventListener('pointermove',e=>{sp.style.setProperty('--x',e.clientX+'px');sp.style.setProperty('--y',e.clientY+'px')});
const EV=[["Pátek 21:00","Neon Friday","Hlavní show večera, hostující umělkyně a DJ set do rána."],["Sobota 22:00","Velvet Night","Burleskní program, živá hudba a koktejly za speciální ceny."],["Neděle 20:00","Ladies Night","Šampaňské pro dámy a překvapení od vedení."]];
document.getElementById('events').innerHTML=EV.map(e=>`<div class="card"><div class="when">${e[0]}</div><h3>${e[1]}</h3><p>${e[2]}</p></div>`).join('');
const M={"Koktejly":[["Vixen Kiss","vodka, malina, limetka, prosecco","$180"],["Velvet Rose","gin, růžová voda, citron","$160"],["Midnight Fox","rum, ostružina, zázvor","$170"],["Gold Rush","bourbon, med, citron","$175"]],
"Šampaňské":[["Moët Brut","láhev 0,75 l","$1 400"],["Veuve Clicquot","láhev 0,75 l","$1 900"],["Dom Pérignon","láhev 0,75 l","$4 200"],["Armand de Brignac","láhev 0,75 l","$7 500"]],
"Nealko":[["Pink Fizz","malina, tonic, máta","$80"],["Fox Lemonade","citron, med, zázvor","$70"],["Espresso","dvojité","$50"]]};
const tb=document.getElementById('tabs'),mn=document.getElementById('menu');
function show(k){[...tb.children].forEach(b=>b.classList.toggle('on',b.textContent===k));
mn.innerHTML=M[k].map(i=>`<div class="it"><div><b>${i[0]}</b><em>${i[1]}</em></div><hr><span class="p">${i[2]}</span></div>`).join('')}
Object.keys(M).forEach(k=>{const b=document.createElement('button');b.className='tab';b.textContent=k;b.onclick=()=>show(k);tb.appendChild(b)});show('Koktejly');
const out=document.getElementById('out'),cp=document.getElementById('cp');let txt='';
document.getElementById('f').onsubmit=e=>{e.preventDefault();
txt=`Rezervace Vixens\nJméno: ${n.value}\nCo: ${t.value}\nHostů: ${g.value}\nTermín: ${d.value||'neuvedeno'}\nPoznámka: ${m.value||'-'}`;
out.textContent=txt;out.style.display='block';cp.hidden=false};
cp.onclick=()=>navigator.clipboard.writeText(txt).then(()=>cp.textContent='Zkopírováno',()=>cp.textContent='Zkopíruj ručně');
const cv=document.getElementById('dust'),x=cv.getContext('2d');let P=[];
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener('resize',rs);
for(let i=0;i<70;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.6+.6,v:Math.random()*.4+.15,h:Math.random()<.3?330:42,a:Math.random()*6});
(function f(){x.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.y-=p.v;p.a+=.02;if(p.y<-10){p.y=cv.height+10;p.x=Math.random()*cv.width}
x.beginPath();x.arc(p.x+Math.sin(p.a)*14,p.y,p.r,0,6.3);x.fillStyle=`hsla(${p.h},90%,70%,${.25+Math.sin(p.a)*.2})`;x.shadowBlur=12;x.shadowColor=`hsl(${p.h},90%,60%)`;x.fill()});requestAnimationFrame(f)})();
