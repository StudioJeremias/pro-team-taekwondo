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
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
