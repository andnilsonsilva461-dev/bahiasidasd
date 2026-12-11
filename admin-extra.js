/* Painel administrativo: abas (Catálogo, Hero e Contato). Funciona com o Supabase (Vercel) e com o banco do link de teste. */
(()=>{
const {$,$$,SEED,HERO,hidden:hid}=Site,B=Site.backend;
let hero=[],pendingId=null;
const DEF_MSG="Olá! Quero enviar meu projeto para orçamento.";
function tab(t){[["cat","pnCat"],["hero","pnHero"],["con","pnCon"]].forEach(([k,id])=>$("#"+id).hidden=k!==t);$$(".ptabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.pt===t))}
$$(".ptabs button").forEach(b=>b.onclick=()=>tab(b.dataset.pt));
function applyWA(n){const d=String(n||"").replace(/\D/g,"");if(d.length<10)return;const full=d.startsWith("55")?d:"55"+d;$$("[data-wa]").forEach(a=>a.href="https://wa.me/"+full+"?text="+encodeURIComponent(DEF_MSG))}
function shrink(f){return createImageBitmap(f).then(bm=>{const k=Math.min(1,2400/Math.max(bm.width,bm.height)),c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,"image/jpeg",.88))})}
function row(src,title,tag,buttons){const d=document.createElement("div");d.className="arow";const im=document.createElement("img");im.src=src;im.alt="";d.appendChild(im);
  const box=document.createElement("div");const t=document.createElement("div");t.className="atit";t.textContent=title;const s=document.createElement("div");s.className="asub";s.textContent=tag;const bb=document.createElement("div");bb.className="abtn";
  buttons.forEach(([label,fn,disabled,danger])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.disabled=!!disabled;if(danger)b.className="danger";b.onclick=async()=>{try{await fn()}catch(e){$("#hMsg").textContent="Não foi possível concluir. "+((e&&e.message)||"")}};bb.appendChild(b)});
  box.append(t,s,bb);d.appendChild(box);return d}
async function swap(i,j){if(j<0||j>=hero.length)return;await B.heroOrder(hero[i],hero[j])}
function heroList(){const b=$("#hs");b.textContent="";
  HERO.forEach(k=>{const it=SEED.find(x=>x.k===k);if(!it)return;const off=hid.has(k);
    b.appendChild(row(it.s,it.t,off?"Foto de fábrica · oculta":"Foto de fábrica",[[off?"Mostrar":"Ocultar",()=>B.setHidden(k,!off)]]))});
  hero.forEach((it,i)=>{const del=()=>{if(pendingId!==it.id){pendingId=it.id;heroList();return}pendingId=null;return B.heroRemove(it)};
    b.appendChild(row(it.s,it.t||"Foto do hero","Enviada",[["↑",()=>swap(i,i-1),i===0],["↓",()=>swap(i,i+1),i===hero.length-1],[pendingId===it.id?"Confirmar":"Remover",del,false,true]]))});
  $("#hsEmpty").hidden=!!b.children.length}
Site.onHero=l=>{hero=(l||[]).slice().sort((a,b)=>a.o-b.o);Site.heroRemote=hero.map(x=>({k:"r"+x.id,s:x.s,t:x.t||"Foto do hero"}));if(Site.rebuildCarousel)Site.rebuildCarousel();heroList()};
Site.onConfig=c=>{c=c||{};if(c.whatsapp){$("#cW").value=c.whatsapp;applyWA(c.whatsapp)}};
$("#hGo").onclick=async function(){const f=[...$("#hF").files],m=$("#hMsg");if(!f.length){m.textContent="Escolha ao menos uma foto.";return}
  const t=$("#hT").value.trim();let ok=0;this.disabled=true;
  for(let i=0;i<f.length;i++){m.textContent="Enviando "+(i+1)+" de "+f.length+"…";try{await B.heroUpload(await shrink(f[i]),t,i);ok++}catch(e){m.textContent="Falha na foto "+(i+1)+": "+((e&&e.message)||"erro")}}
  this.disabled=false;$("#hF").value="";if(ok===f.length)m.textContent=ok+(ok>1?" fotos adicionadas ao hero.":" foto adicionada ao hero.")};
$("#cGo").onclick=async function(){const d=$("#cW").value.replace(/\D/g,""),m=$("#cMsg");if(d.length<10){m.textContent="Informe o número com DDD.";return}
  this.disabled=true;try{await B.setConfig("whatsapp",d);applyWA(d);m.textContent="Número salvo. Os botões de WhatsApp já usam o novo número."}catch(e){m.textContent="Não foi possível salvar."}this.disabled=false};
if(Site._hero)Site.onHero(Site._hero);if(Site._cfg)Site.onConfig(Site._cfg);
const _open=$("#admBtn").onclick;$("#admBtn").onclick=(ev)=>{tab("cat");_open&&_open(ev)};
})();
