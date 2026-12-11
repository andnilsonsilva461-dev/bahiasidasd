/* Animações e comportamento geral do site */
(()=>{
const {$,$$,IMG,SEED,HERO}=Site;
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const WA="https://wa.me/5581987892706?text="+encodeURIComponent("Olá! Quero enviar meu projeto para orçamento.");
$$("[data-wa]").forEach(a=>a.href=WA);
$$("img[data-i]").forEach(im=>im.src=IMG[+im.dataset.i]);
{const t=$("#bg .t");for(let r=0;r<2;r++)IMG.slice(0,6).forEach(s=>{const i=document.createElement("img");i.src=s;i.alt="";t.appendChild(i)})}
addEventListener("scroll",()=>$("#hd").classList.toggle("s2",scrollY>20),{passive:true});

/* títulos em linhas com máscara */
$$("[data-lines]").forEach(h=>{h.innerHTML=h.innerHTML.split(/<br\s*\/?>/i).map(x=>'<span class="ln"><i>'+x+'</i></span>').join("")});

/* entradas e saídas: .in liga ao entrar na tela e desliga ao sair */
const io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;clearTimeout(t._t);if(e.isIntersecting)t._t=setTimeout(()=>t.classList.add("in"),(+t.dataset.d||0)*90);else t.classList.remove("in")}),{threshold:.12});
Site.watch=e=>io.observe(e);
const startReveal=()=>$$("[data-in]").forEach(Site.watch);

/* abertura: contador, barra e revelação em círculo */
const intro=$("#intro");
if(RM||!intro){intro&&intro.remove();startReveal()}
else{
 document.body.classList.add("lock");
 const cols=$$("#intro .cnt b");cols.forEach(b=>b.innerHTML=[...Array(10).keys()].join("<br>"));
 const t0=performance.now()+200,step=n=>{const v=String(n).padStart(3,"0");cols.forEach((b,i)=>b.style.transform="translateY("+(-(+v[i])*34)+"px)")};
 step(0);(function f(){const p=Math.min(1,Math.max(0,(performance.now()-t0)/3500));step(Math.round(p*100));if(p<1)requestAnimationFrame(f)})();
 setTimeout(startReveal,4150);
 setTimeout(()=>{intro.remove();document.body.classList.remove("lock")},5300);
}

/* carrossel do hero (respeita as fotos escondidas no painel) */
const trk=$("#trk");let H=[],ci=0,tm;
function go(n){ci=(n+H.length)%H.length;const w=trk.children[0].offsetWidth+parseFloat(getComputedStyle(trk).columnGap||18);trk.style.transform="translateX("+(-ci*w)+"px)";$$(".sl").forEach((s,i)=>s.classList.toggle("on",i===ci));$("#cnt").textContent=String(ci+1).padStart(2,"0")+" / "+String(H.length).padStart(2,"0");const b=$("#pbar i");b.style.animation="none";b.offsetWidth;b.style.animation="";clearTimeout(tm);tm=setTimeout(()=>go(ci+1),5200)}
Site.rebuildCarousel=()=>{trk.textContent="";const A=HERO.map(k=>SEED.find(x=>x.k===k));H=A.filter(x=>!Site.hidden.has(x.k));if(!H.length&&!(Site.heroRemote||[]).length)H=A;H=H.concat(Site.heroRemote||[]);
 H.forEach((h,n)=>{const s=document.createElement("div");s.className="sl v"+(n%3);s.innerHTML='<div class="sz sm1"><img alt=""></div><div class="sz sm2"><img alt=""></div><div class="sz sm3"><img alt=""></div><span class="pill">Seu projeto, nossa execução</span><div class="cap"></div>';$$("img",s).forEach((im,k)=>{im.src=h.s;im.alt=k?"":h.t});$(".cap",s).textContent=h.t;trk.appendChild(s)});ci=0;go(0)};
$("#pv").onclick=()=>go(ci-1);$("#nx").onclick=()=>go(ci+1);addEventListener("resize",()=>go(ci));Site.rebuildCarousel();

/* paralaxe (data-p, data-r) e progresso de rolagem (data-s → --c) */
const PX=$$("[data-p]"),SC=$$("[data-s]"),TL=$("#tl");let tk=false;
function frame(){tk=false;const vh=innerHeight;
 PX.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<-300||r.top>vh+300)return;const m=r.top+r.height/2-vh/2;e.style.transform="translate3d(0,"+(-m*parseFloat(e.dataset.p)).toFixed(1)+"px,0)"+(e.dataset.r?" rotate("+(m*parseFloat(e.dataset.r)).toFixed(2)+"deg)":"")});
 SC.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom<-250||r.top>vh+250)return;const p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));e.style.setProperty("--c",Math.min(1,Math.max(0,1-Math.abs(p-.5)*2.1)).toFixed(3))});
 if(TL){const r=TL.getBoundingClientRect();TL.style.setProperty("--tp",Math.min(1,Math.max(0,(vh*.72-r.top)/r.height)).toFixed(3))}}
if(RM){SC.forEach(e=>e.style.setProperty("--c","1"));TL&&TL.style.setProperty("--tp","1")}
else{addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});addEventListener("resize",frame);frame()}


/* privacidade e medição: o Google Analytics só carrega com autorização */
{const GA=(window.SITE_CONFIG||{}).gaId||"",cs=$("#cs"),ok=/^G-[A-Z0-9]{4,}$/.test(GA)&&GA!=="G-XXXXXXXXXX";
 const st={g(){try{return localStorage.getItem("augusto-consent")}catch(e){return null}},s(v){try{localStorage.setItem("augusto-consent",v)}catch(e){}}};
 const on=()=>{if(!ok||window.__gaOn)return;window.__gaOn=1;window["ga-disable-"+GA]=false;const t=document.createElement("script");t.async=true;t.src="https://www.googletagmanager.com/gtag/js?id="+GA;document.head.appendChild(t);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",GA,{anonymize_ip:true})};
 const off=()=>{if(ok)window["ga-disable-"+GA]=true;document.cookie.split(";").forEach(c=>{const n=c.split("=")[0].trim();if(n.indexOf("_ga")===0){document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain="+location.hostname}})};
 $("#csY").onclick=()=>{st.s("yes");cs.hidden=true;on()};$("#csN").onclick=()=>{st.s("no");cs.hidden=true;off()};$("#csR").onclick=()=>{cs.hidden=false};
 const v=st.g();if(v==="yes")on();else if(!v){setTimeout(()=>{cs.hidden=false},RM?1200:5800);if(innerWidth<900)addEventListener("scroll",()=>{if(scrollY>160&&!cs.hidden&&!st.g())cs.hidden=true},{passive:true})}}
})();
