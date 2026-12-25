// WhatsApp da academia, só números com 55. Vazio: os botões levam ao Facebook dela.
const ZAP="5519981831374",REDE="https://www.facebook.com/proteamtaekwondo";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const link=t=>ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:REDE;
$$("[data-zap]").forEach(a=>{a.href=link(a.dataset.zap);a.target="_blank";a.rel="noopener"});
$$(".logo .l").forEach((l,i)=>l.style.setProperty("--i",i));
if(!calmo)setTimeout(()=>document.documentElement.classList.remove("intro"),3400);

// menu e entradas
const barra=$(".barra");new IntersectionObserver(([e])=>{barra.classList.toggle("v",!e.isIntersecting);barra.inert=e.isIntersecting}).observe($(".topo"));
const ob=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");ob.unobserve(e.target)}}),{threshold:.15});$$(".entra,.dias").forEach(e=>ob.observe(e));

// horário de Rio Claro; ?t=2026-12-28T10:00 simula
function hora(){const q=new URLSearchParams(location.search).get("t");if(q){const[d,h]=q.split("T"),[H,M]=h.split(":");return{d,h:+H+M/60}}
const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:`${p.year}-${p.month}-${p.day}`,h:+p.hour+p.minute/60}}
const soma=(d,n)=>{const x=new Date(d+"T12:00:00Z");x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)},sem=d=>new Date(d+"T12:00:00Z").getUTCDay();
function feriado(d){const y=+d.slice(0,4),a=y%19,b=y/100|0,c=y%100,e=(b-(b/4|0)-((8*b+13)/25|0)+19*a+15)%30,f=e-(e/28|0)*(1-(29/(e+1)|0)*((21-a)/11|0)),j=(y+(y/4|0)+f+2-b+(b/4|0))%7,l=f-j,m=3+((l+40)/44|0),dia=l+28-31*(m/4|0),pa=`${y}-${String(m).padStart(2,0)}-${String(dia).padStart(2,0)}`;
return["01-01","04-21","05-01","07-09","09-07","10-12","11-02","11-15","11-20","12-25"].includes(d.slice(5))||[-47,-2,60].some(n=>soma(pa,n)==d)}
const H={1:[8,20],2:[8,20],3:[8,20],4:[8,20],5:[8,20],6:[9,11.5]},hh=v=>(v|0)+"h"+(v%1?"30":""),nomes=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
$$("#dias li").forEach((l,i)=>{l.style.setProperty("--n",i);const a=+l.dataset.a,f=+l.dataset.f;if(f){l.style.setProperty("--l",(a-8)/12*100+"%");l.style.setProperty("--w",(f-a)/12*100+"%")}});
function agora(){const{d,h}=hora(),s=sem(d),t=H[s],A=$("#agora"),B=$("#agora2"),li=$(`#dias [data-d="${s}"]`),fer=feriado(d);
$$("#dias .hoje").forEach(e=>e.classList.remove("hoje"));$("#dias svg")?.remove();li.classList.add("hoje");A.className="";
let nota="Horário de funcionamento. O das turmas, confirme pelo WhatsApp.";
if(fer){A.textContent="Hoje é feriado";B.textContent="Confirme o horário pelo WhatsApp";nota="Hoje é feriado: confirme pelo WhatsApp antes de ir."}
else if(t&&h>=t[0]&&h<t[1]){A.textContent="Aberta agora";A.className="on";B.textContent="Até as "+hh(t[1]);
$("i",li).insertAdjacentHTML("beforeend",`<svg viewBox="0 0 20 60" preserveAspectRatio="none" style="left:${(h-t[0])/(t[1]-t[0])*100}%" aria-hidden="true"><path fill="#fff" d="M9 0L4 13L11 22L5 36L12 45L8 60H12L17 44L10 35L16 21L9 12L14 0Z"/></svg>`);nota+=" A rachadura marca a hora de agora."}
else{let n=0,x=d;if(!(t&&h<t[0]))do{x=soma(x,1);n++}while(!H[sem(x)]||feriado(x));A.textContent="Fechada agora";B.textContent=`Abre ${n==0?"hoje":n==1?"amanhã":(sem(x)==6?"no ":"na ")+nomes[sem(x)]} às ${hh(H[sem(x)][0])}`}
$("#hnota").textContent=nota}agora();setInterval(agora,30000);

// as três tábuas
const T=[["O que treinar?",[["Taekwondo","treinar taekwondo"],["Treino funcional","fazer treino funcional"],["Os dois","treinar taekwondo e funcional"]]],
["Quando?",[["De manhã","Prefiro de manhã."],["À tarde","Prefiro à tarde."],["No começo da noite","Prefiro no começo da noite."],["No sábado","Prefiro no sábado."]]],
["Já treinou?",[["Nunca treinei","Nunca treinei."],["Já treinei antes","Já treinei antes."],["Treino hoje em dia","Já treino hoje em dia."]]]];
const palco=$("#palco"),tab=$("#tab"),op=$("#opcoes"),ras=$("#rastro"),pil=$$(".pilha li"),rot=pil.map(l=>l.textContent);let n=0,r=[],teclado=false;
function poe(){op.innerHTML="";op.hidden=true;tab.hidden=false;$(".tx",tab).textContent=T[n][0];tab.setAttribute("aria-label",`Tábua ${n+1} de 3: ${T[n][0]} Aperte para quebrar.`);if(!calmo)tab.animate([{transform:"translateY(-120%) rotate(-5deg)",opacity:0},{transform:"translateY(3%)",opacity:1,offset:.75},{transform:"none"}],{duration:420,easing:"cubic-bezier(.4,0,.6,1)"});if(teclado)tab.focus()}
function mostra(){op.hidden=false;
if(n<3){op.innerHTML=T[n][1].map((o,i)=>`<button type="button" class="op" data-i="${i}">${o[0]}</button>`).join("")}
else{const m=`Olá! Vi o site da Pro Team e quero ${r[0]}. ${r[1]} ${r[2]} Quais são as turmas?`;op.innerHTML=`<p class="msg">${m}</p><div class="fim"><a class="bt" target="_blank" rel="noopener" href="${link(m)}">${ZAP?"Enviar no WhatsApp":"Falar com a academia"}</a><button type="button" class="lk">Quebrar de novo</button></div>`}
if(!calmo)[...op.children].forEach((e,i)=>e.animate([{opacity:0,transform:"scale(.94)"},{opacity:1,transform:"none"}],{duration:260,delay:130+i*60,fill:"backwards"}));if(teclado)$("button,a",op).focus({preventScroll:true})}
op.addEventListener("click",e=>{teclado=e.detail==0;const b=e.target.closest("button");if(!b)return;
if(b.classList.contains("lk")){n=0;r=[];pil.forEach((l,i)=>{l.className="";l.textContent=rot[i]});return poe()}
const o=T[n][1][b.dataset.i];r[n]=o[1];pil[n].textContent=o[0];pil[n].className="ok";n++;n<3?poe():mostra()});

// parte a tábua na linha riscada, de p a q (medidas dentro da tábua)
function quebra(p,q){if(tab.hidden)return;const W=tab.offsetWidth,A=tab.offsetHeight,dx=q[0]-p[0],dy=q[1]-p[1],D=Math.hypot(dx,dy),ux=dx/D,uy=dy/D,c=[];
const poe1=(t)=>{const x=p[0]+ux*t,y=p[1]+uy*t;if(x>-.5&&x<W+.5&&y>-.5&&y<A+.5)c.push([t,Math.min(W,Math.max(0,x)),Math.min(A,Math.max(0,y))])};
if(ux){poe1(-p[0]/ux);poe1((W-p[0])/ux)}if(uy){poe1(-p[1]/uy);poe1((A-p[1])/uy)}c.sort((a,b)=>a[0]-b[0]);if(c.length<2)return;
const a=c[0].slice(1),b=c.at(-1).slice(1),L=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.max(5,L/34|0),J=[a];if(L<20)return;
for(let i=1;i<N;i++){const k=(i+(Math.random()-.5)*.6)/N,j=(i%2?1:-1)*(4+Math.random()*11);J.push([a[0]+ux*L*k-uy*j,a[1]+uy*L*k+ux*j])}J.push(b);
const per=([x,y])=>y<=.5?x:x>=W-.5?W+y:y>=A-.5?W+A+W-x:2*W+A+A-y,cant=[[0,[0,0]],[W,[W,0]],[W+A,[W,A]],[2*W+A,[0,A]]],P=2*(W+A);
const volta=(s,e)=>{const o=(e-s+P)%P;return cant.map(([t,v])=>[(t-s+P)%P,v]).filter(x=>x[0]>0&&x[0]<o).sort((m,n)=>m[0]-n[0]).map(x=>x[1])};
const pol=[[...J,...volta(per(b),per(a))],[...J.slice().reverse(),...volta(per(a),per(b))]];tab.hidden=true;
if(!calmo){pol.forEach((v,i)=>{const e=document.createElement("div");e.className="peca";e.innerHTML=`<span class="tx">${T[n][0]}</span>`;e.style.clipPath=`polygon(${v.map(k=>k[0].toFixed(1)+"px "+k[1].toFixed(1)+"px").join()})`;
const m=v.reduce((s,k)=>[s[0]+k[0]/v.length,s[1]+k[1]/v.length],[0,0]);e.style.transformOrigin=`${m[0]}px ${m[1]}px`;palco.append(e);
// cada metade se afasta da linha do corte e depois cai.
const z=(m[0]-a[0])*-uy+(m[1]-a[1])*ux>0?1:-1,ax=-uy*z,ay=ux*z;
e.animate([{transform:"none",easing:"cubic-bezier(.1,.8,.3,1)"},{transform:`translate(${ax*46}px,${ay*46}px) rotate(${z*4}deg)`,offset:.26,easing:"cubic-bezier(.6,0,1,.7)"},{transform:`translate(${ax*170}px,${ay*90+innerHeight*.9}px) rotate(${z*38}deg)`}],{duration:900,fill:"forwards"}).onfinish=()=>e.remove()});
const ox=tab.offsetLeft||palco.offsetWidth*.02,oy=palco.offsetHeight*.08,pt=(k,j)=>`${(a[0]+ux*L*k-uy*j+ox).toFixed(1)} ${(a[1]+uy*L*k+ux*j+oy).toFixed(1)}`;
let s=`<path fill="#fff" d="M${pt(-.08,0)}Q${pt(.6,-26)} ${pt(1.08,0)}Q${pt(.6,12)} ${pt(-.08,0)}Z"/>`;for(let i=0;i<14;i++){const k=Math.random(),t=6+Math.random()*16;s+=`<path class="las" fill="#fec526" d="M${pt(k,0)}L${pt(k+t/L,3)}L${pt(k+t/L*2,-1)}Z"/>`}
ras.innerHTML=s;ras.firstChild.animate([{opacity:1},{opacity:0}],{duration:260,fill:"forwards"});
$$(".las",ras).forEach(l=>{l.style.transformBox="fill-box";l.style.transformOrigin="center";const v=(Math.random()-.5)*260,h=(Math.random()-.5)*260;l.animate([{transform:"none",opacity:1,easing:"ease-out"},{transform:`translate(${v*.7}px,${h*.7-50}px) rotate(200deg)`,opacity:1,offset:.45,easing:"ease-in"},{transform:`translate(${v}px,${h+320}px) rotate(560deg)`,opacity:0}],{duration:850,fill:"forwards"})});
palco.animate([{transform:"translate(0,0)"},{transform:`translate(${ux*9}px,${uy*9}px)`},{transform:`translate(${-ux*5}px,${-uy*5}px)`},{transform:"none"}],{duration:190})}
mostra()}
let ini=null;const pos=e=>{const b=tab.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
// a quebra acontece ao soltar ou quando o risco já passou de quase metade da tábua
tab.addEventListener("pointerdown",e=>{if(e.button)return;ini=pos(e)});
addEventListener("pointermove",e=>{if(!ini)return;const q=pos(e);if(Math.hypot(q[0]-ini[0],q[1]-ini[1])>tab.offsetWidth*.45){const p=ini;ini=null;teclado=false;quebra(p,q)}});
addEventListener("pointerup",e=>{if(!ini)return;const p=ini,q=pos(e);ini=null;teclado=false;Math.hypot(q[0]-p[0],q[1]-p[1])>24?quebra(p,q):quebra([p[0]-50,p[1]+9],[p[0]+50,p[1]-9])});
addEventListener("pointercancel",()=>ini=null);
tab.addEventListener("click",e=>{if(e.detail==0){teclado=true;const W=tab.offsetWidth,A=tab.offsetHeight;quebra([0,A*.62],[W,A*.4])}});
poe();
