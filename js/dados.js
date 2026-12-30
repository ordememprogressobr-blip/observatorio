// Banco no Supabase, com login por e-mail e senha
const BANCO=(()=>{
const pronto=!SUPABASE_URL.startsWith("COLE")&&!!window.supabase;
const sb=pronto?window.supabase.createClient(SUPABASE_URL,SUPABASE_CHAVE):null;
let mem=null,vez=0,canal=null;const ouvintes=[];
const avisar=()=>{if(mem)ouvintes.forEach(o=>o.ok())};
async function carregar(){const n=++vez,novo={lancamentos:{},planos:{},oficial:{}};
 for(let i=0;;i+=1000){const{data,error}=await sb.from("registros").select("colecao,id,dados").order("colecao").order("id").range(i,i+999);
  if(n!==vez)return;if(error)return ouvintes.forEach(o=>o.erro&&o.erro(error));
  data.forEach(r=>novo[r.colecao][r.id]=r.dados);if(data.length<1000)break}
 mem=novo;avisar()}
const checar=({data,error})=>{if(error||!data.length)throw error||new Error("sem permissão")};
const salvar=async linhas=>{checar(await sb.from("registros").upsert(linhas).select("id"));await carregar()};
const linha=(colecao,id,dados)=>({colecao,id,dados,atualizado:new Date().toISOString()});
const ouvir=(ok,erro)=>{ouvintes.push({ok,erro});if(mem)ok()};
return{sb,carregar,
ligar(){carregar();canal=sb.channel("registros").on("postgres_changes",{event:"*",schema:"public",table:"registros"},carregar).subscribe()},
collection:c=>({
 doc:id=>({set:d=>salvar([linha(c,id,d)]),delete:async()=>{checar(await sb.from("registros").delete().match({colecao:c,id}).select("id"));await carregar()}}),
 add:async d=>{const id=crypto.randomUUID();await salvar([linha(c,id,d)]);return{id}},
 onSnapshot:(f,e)=>ouvir(()=>f({docs:Object.entries(mem[c]).map(([id,d])=>({id,data:()=>d}))}),e)}),
doc:p=>{const[c,id]=p.split("/");return{onSnapshot:(f,e)=>ouvir(()=>f({exists:!!mem[c][id],data:()=>mem[c][id]}),e)}},
tudo:()=>{if(!mem)throw new Error("não carregado");const{oficial,...resto}=mem;return oficial.atual?{...resto,"oficial/atual":oficial.atual}:resto},
async importar(d){const l=[];for(const c of["lancamentos","planos"])for(const[id,v]of Object.entries(d[c]||{}))l.push(linha(c,id,v));
 if(d["oficial/atual"])l.push(linha("oficial","atual",d["oficial/atual"]));if(!l.length)throw new Error("formato");await salvar(l)}};
})();

document.addEventListener("DOMContentLoaded",async()=>{
const $=i=>document.getElementById(i),msg=t=>$("backupmsg").textContent=t,erro=t=>$("eerro").textContent=t,tela=$("entrar");
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
tela.addEventListener("cancel",e=>e.preventDefault());
const sb=BANCO.sb;
if(!sb){tela.showModal();$("ebotao").disabled=true;return erro(window.supabase?"Falta configurar o arquivo js/config.js.":"Sem conexão. Recarregue quando tiver internet.")}
async function abrir(usuario){const{data,error}=await sb.from("membros").select("email");
 if(error||!data.length){await sb.auth.signOut();tela.open||tela.showModal();return erro(error?"Não foi possível conferir o acesso.":usuario.email+" não está liberado.")}
 tela.close();BANCO.ligar()}
$("fentrar").onsubmit=async e=>{e.preventDefault();erro("");$("ebotao").disabled=true;
 const{data,error}=await sb.auth.signInWithPassword({email:$("email").value.trim(),password:$("senha").value});
 if(error)erro("Não foi possível entrar. Confira e-mail e senha.");else await abrir(data.user);$("ebotao").disabled=false};
$("sair").onclick=async()=>{await sb.auth.signOut();location.reload()};
$("exportar").onclick=()=>{try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(BANCO.tudo(),null,1)],{type:"application/json"}));a.download="observatorio-cre-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}catch(x){msg("Os dados ainda não carregaram.")}};
$("importar").onclick=()=>$("arquivo").click();
$("arquivo").onchange=async e=>{const f=e.target.files[0];if(!f)return;msg("Importando…");
 try{await BANCO.importar(JSON.parse(await f.text()));msg("Cópia importada.")}catch(x){msg("Não foi possível importar.")}e.target.value=""};
window.addEventListener("online",()=>tela.open||BANCO.carregar());
const{data}=await sb.auth.getSession();
if(data.session)await abrir(data.session.user);else tela.showModal();
});
