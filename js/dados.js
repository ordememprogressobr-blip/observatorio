// Banco no Neon, acessado pela função /api/registros
const BANCO=(()=>{
let mem=null,marca="",vez=0;const ouvintes=[];
async function api(metodo,corpo,busca=""){const r=await fetch("/api/registros"+busca,{method:metodo,cache:"no-store",headers:corpo?{"Content-Type":"application/json"}:{},body:corpo&&JSON.stringify(corpo)});
 if(!r.ok)throw new Error("erro "+r.status);return r.json()}
async function carregar(){const n=++vez;try{const linhas=await api("GET");if(n!==vez)return;
  const texto=JSON.stringify(linhas);if(texto===marca)return;marca=texto;
  mem={lancamentos:{},planos:{},oficial:{}};linhas.forEach(r=>mem[r.colecao][r.id]=r.dados);ouvintes.forEach(o=>o.ok())}
 catch(e){if(!mem)ouvintes.forEach(o=>o.erro&&o.erro(e))}}
const salvar=async linhas=>{await api("POST",{linhas});await carregar()};
const ouvir=(ok,erro)=>{ouvintes.push({ok,erro});if(mem)ok()};
return{carregar,
ligar(){carregar();setInterval(()=>document.hidden||carregar(),20000);window.addEventListener("focus",carregar);window.addEventListener("online",carregar)},
collection:c=>({
 doc:id=>({set:d=>salvar([{colecao:c,id,dados:d}]),delete:async()=>{await api("DELETE",null,"?colecao="+c+"&id="+encodeURIComponent(id));await carregar()}}),
 add:async d=>{const id=crypto.randomUUID();await salvar([{colecao:c,id,dados:d}]);return{id}},
 onSnapshot:(f,e)=>ouvir(()=>f({docs:Object.entries(mem[c]).map(([id,d])=>({id,data:()=>d}))}),e)}),
doc:p=>{const[c,id]=p.split("/");return{onSnapshot:(f,e)=>ouvir(()=>f({exists:!!mem[c][id],data:()=>mem[c][id]}),e)}},
tudo:()=>{if(!mem)throw new Error("não carregado");const{oficial,...resto}=mem;return oficial.atual?{...resto,"oficial/atual":oficial.atual}:resto},
async importar(d){const l=[];for(const c of["lancamentos","planos"])for(const[id,v]of Object.entries(d[c]||{}))l.push({colecao:c,id,dados:v});
 if(d["oficial/atual"])l.push({colecao:"oficial",id:"atual",dados:d["oficial/atual"]});if(!l.length)throw new Error("formato");await salvar(l)}};
})();

document.addEventListener("DOMContentLoaded",async()=>{
const $=i=>document.getElementById(i),msg=t=>$("backupmsg").textContent=t;
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
BANCO.ligar();
$("exportar").onclick=()=>{try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(BANCO.tudo(),null,1)],{type:"application/json"}));a.download="observatorio-cre-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}catch(x){msg("Os dados ainda não carregaram.")}};
$("importar").onclick=()=>$("arquivo").click();
$("arquivo").onchange=async e=>{const f=e.target.files[0];if(!f)return;msg("Importando…");
 try{await BANCO.importar(JSON.parse(await f.text()));msg("Cópia importada.")}catch(x){msg("Não foi possível importar.")}e.target.value=""};
});
