{
const START=new Date(2026,8,4,0,0,0);
const loves=["Eu amo o jeito que você ri das minhas bobeiras.","Você é a parte mais bonita do meu dia.","Com você eu posso ser exatamente quem eu sou.","Nem a distância consegue diminuir o que eu sinto por você.","Você deixa tudo mais leve, até os dias difíceis.","Eu escolheria você em todos os céus possíveis.","Três meses e eu ainda fico boba quando sua mensagem chega.","Obrigada por cuidar de mim do seu jeitinho.","Esse é só o começo da nossa história."];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=id=>document.getElementById(id);
const hearts=(px,py,n=7)=>{for(let i=0;i<n;i++){const h=document.createElement('span');h.className='heart';h.textContent='♥';h.style.left=px+(Math.random()*70-35)+'px';h.style.top=py+'px';h.style.fontSize=12+Math.random()*14+'px';h.style.animationDelay=i*.07+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),2900)}};
/* céu de fundo */
const cv=$('stars'),x=cv.getContext('2d');let W,H,st=[],sh=[],t=0;
const fit=()=>{const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);st=Array.from({length:Math.round(W*H/2400)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.3,p:Math.random()*6}))};
fit();addEventListener('resize',fit);
const shoot=(n=1)=>{for(let k=0;k<n;k++)setTimeout(()=>sh.push({x:Math.random()*W*.6,y:Math.random()*H*.35,vx:7,vy:3,l:60}),k*170)};
(function loop(){t+=.016;x.clearRect(0,0,W,H);const day=document.body.classList.contains('day');
 for(const s of st){x.globalAlpha=day?.15:.45+.5*Math.sin(t*1.5+s.p);x.fillStyle='#fff';x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()}
 x.globalAlpha=1;
 sh=sh.filter(s=>s.l-->0);for(const s of sh){s.x+=s.vx;s.y+=s.vy;const g=x.createLinearGradient(s.x,s.y,s.x-s.vx*14,s.y-s.vy*14);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(1,'rgba(255,240,200,0)');x.strokeStyle=g;x.lineWidth=2.4;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-s.vx*14,s.y-s.vy*14);x.stroke()}
 if(!reduce&&Math.random()<.004)shoot();requestAnimationFrame(loop)})();
/* astro */
$('astro').onclick=e=>{const d=document.body.classList.toggle('day');$('phrase').textContent=d?'é dia… e o mesmo sol aquece nós duas ☀':'é noite… e a lua que eu vejo daqui é a mesma que você vê daí ★';hearts(e.clientX,e.clientY)};
/* contador */
const tick=()=>{let s=Math.max(0,Math.floor((Date.now()-START)/1000));$('td').textContent=Math.floor(s/86400);s%=86400;$('th').textContent=String(Math.floor(s/3600)).padStart(2,'0');s%=3600;$('tm').textContent=String(Math.floor(s/60)).padStart(2,'0');$('ts').textContent=String(s%60).padStart(2,'0')};
tick();setInterval(tick,1000);
/* fatos fofos */
{const F=$('facts');const up=()=>{const now=new Date(),ms=now-START,d=ms/864e5,f=Math.floor;
 const items=[[f(d),'manhãs pra te dar bom dia'],[f(d/29.53),'luas cheias no nosso céu'],[f(ms/1000*1.25).toLocaleString('pt-BR'),'batidas do meu coração por você'],[f(d),'boas noites, mesmo de longe'],[f(d),'pôres do sol pensando em você'],['∞','vezes que eu sorri por sua causa']];
 F.innerHTML='';for(const [n,t] of items){const c=document.createElement('div'),b=document.createElement('b');b.textContent=n;c.append(b,t);F.appendChild(c)}
 let m=now.getMonth()+(now.getDate()>=4?1:0),nx=new Date(now.getFullYear(),m,4),pv=new Date(now.getFullYear(),m-1,4);const p=Math.min(100,(now-pv)/(nx-pv)*100),left=Math.ceil((nx-now)/864e5),n=(nx.getFullYear()-2026)*12+nx.getMonth()-8;
 $('nd').textContent=n+' meses • '+nx.toLocaleDateString('pt-BR');$('nb').style.width=p+'%';$('nh').style.left=p+'%';$('nt').textContent=left<=1?'é amanhã! ♥':'faltam '+left+' dias pro nosso próximo mês ♥'};
 up();setInterval(up,1000)}
/* sol e lua */
{const alt={sun:['É o que você faz com os meus dias: aquece, ilumina e deixa tudo mais leve.','Mesmo de longe, é você que ilumina os meus dias. ☀'],moon:['É o que você é nas minhas noites: calma, abrigo e a minha luz favorita.','Em todas as fases, inteira ou pela metade, eu continuo escolhendo você. ☾']};
 document.querySelectorAll('.sl').forEach(c=>c.onclick=e=>{const k=c.dataset.k,on=!c.classList.contains('lit'),p=c.querySelector('p');c.classList.toggle('lit',on);p.style.opacity=0;setTimeout(()=>{p.textContent=alt[k][on?1:0];p.style.opacity=1},350);
  if(on){document.body.classList.toggle('day',k==='sun');$('phrase').textContent=k==='sun'?'é dia… e o mesmo sol aquece nós duas ☀':'é noite… e a lua que eu vejo daqui é a mesma que você vê daí ★';(k==='sun'?$('slM'):$('slS')).classList.remove('lit');
   if(k==='sun')for(let i=0;i<12;i++){const r=document.createElement('i');r.className='ray';r.style.rotate=i*30+'deg';c.appendChild(r);setTimeout(()=>r.remove(),1000)}
   else for(let i=0;i<14;i++){const d=document.createElement('i');d.className='dot';d.textContent='★';d.style.left=Math.random()*90+5+'%';d.style.top=Math.random()*80+5+'%';d.style.animationDelay=i*.07+'s';c.appendChild(d);setTimeout(()=>d.remove(),2600)}
   hearts(e.clientX,e.clientY,6);if(k==='moon')shoot(3)}})}
/* pedido */
$('wf').addEventListener('submit',e=>{e.preventDefault();const i=$('wi'),v=i.value.trim();if(!v)return;const r=i.getBoundingClientRect(),w=document.createElement('div');w.className='fly';w.textContent='★ '+v;w.style.left=r.left+10+'px';w.style.top=r.top+8+'px';document.body.appendChild(w);i.value='';$('wmsg').textContent='';
 requestAnimationFrame(()=>requestAnimationFrame(()=>{w.style.left=W*.4+'px';w.style.top='-40px';w.style.opacity='0';w.style.transform='scale(.4)'}));
 setTimeout(()=>{w.remove();shoot(6);st.push({x:W*.5,y:40,r:2.6,p:0});$('wmsg').textContent='Seu pedido virou estrela. Que ele se realize, comigo do seu lado ★'},2400)});
/* pegar estrela */
let order=[...loves].sort(()=>Math.random()-.5),oi=0;
$('catch').onclick=e=>{const b=e.currentTarget.getBoundingClientRect(),f=document.createElement('div');f.className='fall';f.textContent='★';f.style.left=Math.random()*(W-60)+20+'px';f.style.top='-50px';document.body.appendChild(f);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.left=b.left+b.width/2-14+'px';f.style.top=b.top-20+'px';f.style.transform='rotate(360deg)'}));
 const c=$('caught');c.style.opacity=0;
 setTimeout(()=>{f.remove();hearts(b.left+b.width/2,b.top);c.textContent=order[oi++%order.length];c.style.opacity=1},1100)};
/* constelação */
{const cg=$('cg'),cl=$('cl'),N=10;let nx=0,P=[];
const cdraw=()=>{const pts=P.slice(0,nx);if(nx===N)pts.push(P[0]);cl.innerHTML='<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#ffd98a" stroke-opacity=".75" stroke-width="1.6" vector-effect="non-scaling-stroke"/>'};
const build=()=>{cg.querySelectorAll('.cs,#gal').forEach(b=>b.remove());cl.innerHTML='';cl.style.opacity='';cg.classList.remove('done','named');nx=0;P=[];$('cmsg').textContent='';$('nf').hidden=true;$('creset').hidden=true;
 for(let i=0;i<N;i++){const a=i/N*Math.PI*2,hx=16*Math.sin(a)**3,hy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)),px=50+hx*2.6,py=46+hy*2.6;P.push([px,py]);
  const b=document.createElement('button');b.className='cs';b.style.left=px+'%';b.style.top=py+'%';b.setAttribute('aria-label','estrela '+(i+1));const s=document.createElement('span');s.textContent=i+1;b.append(s);
  b.onclick=()=>{if(b.classList.contains('ok'))return;if(i!==nx){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');$('cmsg').textContent='Ops, essa não! Procura a estrela '+(nx+1)+' ★';return}b.classList.add('ok');nx++;$('cmsg').textContent='';cdraw();
   if(nx===N){cg.classList.add('done');const r=cg.getBoundingClientRect();hearts(r.left+r.width/2,r.top+r.height/2,12);shoot(4);$('cmsg').textContent='É um coração! Agora dê o nosso nome para essa constelação ★';$('nf').hidden=false}};
  cg.appendChild(b)}};
$('nf').addEventListener('submit',e=>{e.preventDefault();const v=$('ni').value.trim();if(!v)return;$('nf').hidden=true;$('ni').value='';$('cmsg').textContent='';cg.classList.add('named');
 const g=document.createElement('div');g.id='gal';for(let k=0;k<320;k++){const arm=k%3,f=(k/320)**.8,a=f*Math.PI*4.5+arm*Math.PI*2/3,R=3+f*46,s=document.createElement('i');s.style.left=50+Math.cos(a)*R+(Math.random()-.5)*6+'%';s.style.top=50+Math.sin(a)*R+(Math.random()-.5)*6+'%';s.style.opacity=.4+Math.random()*.6;s.style.animationDelay=Math.random()*2+'s';g.appendChild(s)}cg.appendChild(g);
 setTimeout(()=>{cl.style.opacity=0;cg.querySelectorAll('.cs').forEach((c,k)=>{c.style.transitionDelay=k*.09+'s';c.classList.add('merge')});g.classList.add('on')},1300);
 const r=cg.getBoundingClientRect();setTimeout(()=>{hearts(r.left+r.width/2,r.top+r.height*.45,14);shoot(8)},2600);
 setTimeout(()=>{$('cmsg').textContent='Agora a nossa constelação brilha no céu, pra sempre ★';$('creset').hidden=false},4200);st.push({x:W*.5,y:50,r:2.8,p:0})});
$('creset').onclick=build;build();}
/* surpresa */
const ec=$('ecl');for(let i=0;i<40;i++){const s=document.createElement('i');s.className='estar';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';ec.appendChild(s)}
$('openenv').onclick=e=>{ec.classList.add('on');{let km=400;const ti=setInterval(()=>{km=Math.max(0,km-7);$('ekm').textContent='≈ '+km+' km';if(!km)clearInterval(ti)},40)}$('openenv').style.display='none';setTimeout(()=>{$('letter').classList.add('on');hearts(e.clientX,e.clientY,12);shoot(5)},reduce?0:3000)};
/* menu */
const panes=[...document.querySelectorAll('.panes>section')],names=['início','nós duas','sol & lua','pedido','estrela','constelação','surpresa'],tb=$('tabs'),pg=$('pg');let cur=0;
const go=i=>{cur=(i+panes.length)%panes.length;panes.forEach((p,k)=>p.classList.toggle('cur',k===cur));[...tb.children].forEach((b,k)=>{b.classList.toggle('on',k===cur);if(k===cur)tb.scrollTo({left:b.offsetLeft-tb.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})});[...pg.children].forEach((d,k)=>d.classList.toggle('on',k===cur))};
names.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>go(i);tb.appendChild(b);pg.appendChild(document.createElement('i'))});
$('hm').onclick=()=>go(0);$('pv').onclick=()=>go(cur-1);$('nx').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
go(0);
}
