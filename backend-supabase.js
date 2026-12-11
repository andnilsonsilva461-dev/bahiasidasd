/* Banco de dados e fotos pelo Supabase (site hospedado na Vercel) */
(()=>{
const C=window.SUPABASE_CONFIG||{};
const sb=(window.supabase&&/^https:/.test(C.url||"")&&C.anonKey)?window.supabase.createClient(C.url,C.anonKey):null;
const pub=p=>C.url+"/storage/v1/object/public/catalogo/"+p;
let emit={items(){},hidden(){},auth(){}};
const B=Site.backend={mode:"supabase",hasLogin:true,
 async init(e){emit=e;if(!sb)return;await B.refresh();
  const g=await sb.auth.getSession();emit.auth(!!g.data.session,!!g.data.session);
  sb.auth.onAuthStateChange((_,s)=>emit.auth(!!s,!!s))},
 async refresh(){if(!sb)return;
  const a=await sb.from("catalogo").select("*").order("criado_em",{ascending:true});
  if(a.data)emit.items(a.data.filter(x=>Site.CATS.some(c=>c[0]===x.categoria)).map(x=>({id:x.id,c:x.categoria,t:x.titulo||"Nova execução",s:pub(x.caminho),f:x.completo===true,x:{p:x.caminho}})));
  const h=await sb.from("catalogo_ocultas").select("chave");
  emit.hidden(new Set((h.data||[]).map(x=>parseInt(String(x.chave).slice(1))).filter(k=>!isNaN(k))));
  const hr=await sb.from("hero").select("*").order("ordem",{ascending:true});if(hr.data&&emit.hero)emit.hero(hr.data.map(x=>({id:x.id,s:pub(x.caminho),t:x.titulo||"",o:Number(x.ordem)||0,x:{p:x.caminho}})));
  const cf=await sb.from("config").select("*");if(cf.data&&emit.config)emit.config(Object.fromEntries(cf.data.map(x=>[x.chave,x.valor])))},
 async login(email,password){if(!sb)return "O Supabase ainda não foi configurado (arquivo config.js).";const r=await sb.auth.signInWithPassword({email,password});return r.error?"E-mail ou senha incorretos.":""},
 async logout(){if(sb)await sb.auth.signOut()},
 async upload(blob,cat,title,completo,i){const p=cat+"/"+Date.now()+"-"+i+".jpg";
  const u=await sb.storage.from("catalogo").upload(p,blob,{contentType:"image/jpeg",cacheControl:"31536000"});if(u.error)throw u.error;
  let r=await sb.from("catalogo").insert({categoria:cat,titulo:title,caminho:p,completo});
  if(r.error&&/completo/.test(r.error.message||""))r=await sb.from("catalogo").insert({categoria:cat,titulo:title,caminho:p});
  if(r.error){await sb.storage.from("catalogo").remove([p]);throw r.error}},
 async remove(it){const r=await sb.from("catalogo").delete().eq("id",it.id);if(r.error)throw r.error;await sb.storage.from("catalogo").remove([it.x.p]);await B.refresh()},
 async setFlag(it,v){const r=await sb.from("catalogo").update({completo:v}).eq("id",it.id);if(r.error)throw r.error;await B.refresh()},
 async setHidden(k,on){const t=sb.from("catalogo_ocultas");const r=on?await t.upsert({chave:"s"+k}):await t.delete().eq("chave","s"+k);if(r.error)throw r.error;await B.refresh()},
 async heroUpload(blob,title,i){const p="hero/"+Date.now()+"-"+i+".jpg";const u=await sb.storage.from("catalogo").upload(p,blob,{contentType:"image/jpeg",cacheControl:"31536000"});if(u.error)throw u.error;const r=await sb.from("hero").insert({caminho:p,titulo:title,ordem:Date.now()+i});if(r.error){await sb.storage.from("catalogo").remove([p]);throw r.error}await B.refresh()},
 async heroRemove(it){const r=await sb.from("hero").delete().eq("id",it.id);if(r.error)throw r.error;await sb.storage.from("catalogo").remove([it.x.p]);await B.refresh()},
 async heroOrder(a,b){const r1=await sb.from("hero").update({ordem:b.o}).eq("id",a.id);const r2=await sb.from("hero").update({ordem:a.o}).eq("id",b.id);if(r1.error||r2.error)throw (r1.error||r2.error);await B.refresh()},
 async setConfig(k,v){const r=await sb.from("config").upsert({chave:k,valor:v});if(r.error)throw r.error;await B.refresh()}
};
})();
