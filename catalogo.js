/* Catálogo (abas, grade, "ver catálogo completo") e painel administrativo.
   Conversa com o banco por meio de Site.backend (Supabase na Vercel, banco do Claude no link de teste). */
(()=>{
const {$,$$,CATS,SEED,hidden:hid}=Site,B=Site.backend,LB=Object.fromEntries(CATS);
let tab="todas",full=false,remote=[],cf=null,logged=false,admin=false;
const all=()=>SEED.filter(x=>!hid.has(x.k)).concat(remote),inT=t=>t==="todas"?all():all().filter(i=>i.c===t);

function render(){
 const tb=$("#tabs");tb.textContent="";
 [["todas","Todos"]].concat(CATS).forEach(c=>{const b=document.createElement("button");b.className="tab";b.setAttribute("role","tab");b.setAttribute("aria-selected",c[0]===tab);b.append(c[1]);b.onclick=()=>{tab=c[0];full=false;render()};tb.appendChild(b)});
 const g=$("#grid");g.textContent="";
 const L0=inT(tab),L1=L0.filter(x=>!x.f),L=L1.concat(L0.filter(x=>x.f)),NB=L1.length,CAP=Math.min(NB,9),LIM=(full||!NB)?L.length:CAP;
 L.slice(0,LIM).forEach((it,n)=>{const a=document.createElement("article");a.className="pj v"+(n%3);a.dataset.d=n%2;
  a.innerHTML='<div class="pjm"><div class="pz pm1"><img alt=""></div><div class="pz pm2"><img alt=""></div><div class="pz pm3"><img alt=""></div></div><div class="pjt"><h3></h3><p class="pjd"></p><div class="pja"><button class="pjb" type="button">Detalhes</button><span class="pjc"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M3 3h8l10 10-8 8L3 11V3Zm4.5 2.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/></svg><i></i></span></div></div>';
  $$("img",a).forEach((im,k)=>{im.src=it.s;im.alt=k?"":it.t;im.loading="lazy";im.decoding="async"});
  $("h3",a).textContent=it.t;$(".pjd",a).textContent=it.d||"Execução sob medida pela Augusto.";$(".pjc i",a).textContent=LB[it.c];
  const open=()=>{$("#lb img").src=it.s;$("#lb").hidden=false};$(".pjb",a).onclick=open;$(".pjm",a).onclick=open;
  g.appendChild(a);a.classList.add("in")});
 const mb=$("#more");mb.hidden=!NB||L.length<=CAP;mb.textContent=full?"Ver menos":"Ver todos os projetos";
 adminList();
}
$("#more").onclick=()=>{full=!full;render()};
$("#lb").onclick=function(){this.hidden=true};

/* painel: lista de fotos do catálogo escolhido */
function thumb(it,label,fn,toggle){const d=document.createElement("div");d.className="th"+(it.f?" f":"");const im=document.createElement("img");im.src=it.s;im.alt=it.t;d.appendChild(im);
 const r=document.createElement("button");r.textContent=(label==="Remover"&&cf===it.id)?"Confirmar":label;
 r.onclick=async()=>{if(label==="Remover"&&cf!==it.id){cf=it.id;adminList();return}cf=null;try{await fn()}catch(e){msg("Não foi possível concluir. "+((e&&e.message)||""))}};d.appendChild(r);
 if(toggle){const t=document.createElement("button");t.className="tg";t.textContent=it.f?"Destacar":"Só completo";t.onclick=async()=>{try{await B.setFlag(it,!it.f)}catch(e){msg("Não foi possível mover.")}};d.appendChild(t)}return d}
function adminList(){const b=$("#al"),rb=$("#alr"),c=$("#admCat").value;b.textContent="";rb.textContent="";
 SEED.filter(i=>i.c===c&&!hid.has(i.k)).forEach(it=>b.appendChild(thumb(Object.assign({},it,{id:"s"+it.k}),"Remover",()=>B.setHidden(it.k,true))));
 remote.filter(i=>i.c===c).forEach(it=>b.appendChild(thumb(it,"Remover",()=>B.remove(it),true)));
 if(!b.children.length)b.textContent="Nenhuma foto neste catálogo.";
 SEED.filter(i=>i.c===c&&hid.has(i.k)).forEach(it=>rb.appendChild(thumb(Object.assign({},it,{id:"h"+it.k}),"Restaurar",()=>B.setHidden(it.k,false))));
 $("#alrt").hidden=!rb.children.length}
const msg=t=>$("#admMsg").textContent=t;

/* envio de fotos */
async function shrink(f){const bm=await createImageBitmap(f),k=Math.min(1,2400/Math.max(bm.width,bm.height)),c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,"image/jpeg",.88))}
$("#admGo").onclick=async function(){const f=[...$("#admF").files];if(!f.length){msg("Escolha ao menos uma foto.");return}if(!logged){msg("Entre como administrador primeiro.");return}
 const c=$("#admCat").value,t=$("#admT").value.trim(),comp=$("#admDest").value==="c";let ok=0;this.disabled=true;
 for(let i=0;i<f.length;i++){msg("Enviando "+(i+1)+" de "+f.length+"…");try{await B.upload(await shrink(f[i]),c,t,comp,i);ok++}catch(e){msg("Falha na foto "+(i+1)+": "+((e&&e.message)||"erro"))}}
 this.disabled=false;$("#admF").value="";if(ok===f.length){msg(ok+(ok>1?" fotos adicionadas.":" foto adicionada."));tab=c}await B.refresh();render()};

/* abrir/fechar painel e login */
function fillCats(){const s=$("#admCat");if(s.options.length)return;CATS.forEach(c=>{const o=document.createElement("option");o.value=c[0];o.textContent=c[1];s.appendChild(o)});s.onchange=adminList}
function ui(){$("#lg").hidden=logged||!B.hasLogin;$("#pn").hidden=!logged;$("#admBtn").hidden=!(B.hasLogin||admin);fillCats();adminList()}
$("#admBtn").onclick=()=>{$("#adm").hidden=false;ui();($("#lg").hidden?$("#admX"):$("#lgE")).focus()};
$("#lg").onsubmit=async e=>{e.preventDefault();const m=$("#lgM");m.textContent="Entrando…";const er=await B.login($("#lgE").value.trim(),$("#lgS").value);m.textContent=er||"";$("#lgS").value=""};
$("#out").onclick=()=>B.logout&&B.logout();
$("#admX").onclick=()=>$("#adm").hidden=true;$("#adm").onclick=e=>{if(e.target.id==="adm")$("#adm").hidden=true};
addEventListener("keydown",e=>{if(e.key==="Escape"){$("#adm").hidden=true;$("#lb").hidden=true}});

fillCats();render();
B.init({
 items:l=>{remote=l;render()},
 hero:l=>{Site._hero=l;Site.onHero&&Site.onHero(l)},
 config:c=>{Site._cfg=c;Site.onConfig&&Site.onConfig(c)},
 hidden:s=>{hid.clear();s.forEach(k=>hid.add(k));Site.rebuildCarousel();render()},
 auth:(lg,ad)=>{logged=lg;admin=ad;ui()}
});
})();
