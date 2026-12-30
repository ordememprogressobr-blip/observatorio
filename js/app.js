// nome, máximo, categoria, limite, período, como enviar
const A=[
["Nominata dos Oficiais",20,"Obrigatórias",1,"g","12 Oficiais, envio manual"],
["Relatório da Secretaria",50,"Obrigatórias",1,"g","Relatório assinado"],
["Relatório da Tesouraria",50,"Obrigatórias",1,"g","Entradas e saídas, assinado"],
["Relatório da Hospitalaria",50,"Relatórios",1,"g","Filantropia e Tronco da Solidariedade"],
["Arrecadação de Fundos",100,"Relatórios",2,"g","Informar o valor (mín. R$ 100)"],
["Atividade Filantrópica",70,"Relatórios",3,"m","Relatório com fotos"],
["Atividade Ritualística",50,"Relatórios",2,"m","Somente presencial"],
["Atividade Sustentável",50,"Relatórios",2,"g","Sem palestra; a tabela do edital diz 30"],
["Atividade do Mês",100,"Relatórios",1,"m","Tema divulgado pelo Gabinete"],
["Clube do Hi Dad",30,"Relatórios",1,"m","Somente presencial"],
["Cópia/Título ao Capítulo",75,"Relatórios",1,"t","Lei, moção ou título"],
["Entretenimento",70,"Relatórios",3,"m","Relatório com fotos"],
["Capacitações GE/GCE",45,"Relatórios",0,"","Relatório"],
["Recrutamento",50,"Relatórios",1,"m","Relatório"],
["Trabalho com a Maçonaria",50,"Relatórios",2,"g","Junto com a Loja"],
["Visita a outros Capítulos",20,"Relatórios",0,"","Mín. 3 ativos; +5 em outra cidade"],
["Iniciação",20,"Cerimônias",0,"","Ato e print, via pacote; por iniciado"],
["Iniciação ao Grau DeMolay",20,"Cerimônias",0,"","Ato e print, via pacote; por membro"],
["Investidura",0,"Cerimônias",0,"","Ato e print; 10 por investido"],
["Castelo dos Escudeiros",100,"Organizações",0,"","Print do SISDM ou relatório"],
["Clube de Mães e Amigos",100,"Organizações",0,"","Print do SISDM ou relatório"],
["Irmã de Coração",100,"Organizações",0,"","Ato e foto, ou relatório"],
["Colégio Alumni",100,"Organizações",0,"","Print do SISDM ou relatório"],
["Regularização de Sênior",0,"Membros",0,"","Print do SISDM; 10 por sênior"],
["Concessão de Premiação",20,"Membros",5,"g","Print do pacote e foto da entrega"],
["Barra de Mérito",20,"Membros",3,"g","Por premiado"],
["Representante DeMolay",80,"Membros",0,"","50, ou 80 via Tuébor"],
["Comitiva CONBODE",0,"Membros",0,"","Automática; 5 por membro"],
["Aprovação no Capítulo Estadual/Supremo",0,"Membros",0,"","Automática; 5 ou 15 por membro"],
["CNIE",300,"Projetos",0,"","Automática"],
["Projetos do Gabinete Estadual",100,"Projetos",0,"","Automática"],
["Projetos do Gabinete Nacional",100,"Projetos",0,"","Após divulgação"],
["Ranking de Projetos do GE",0,"Projetos",0,"","Conforme edital do projeto"],
["Ranking de Projetos do GN",100,"Projetos",0,"","Comprovante: 100, 75 ou 50"],
["Conclusão Clube Ágape",150,"Projetos",1,"g","Automática"],
["Conclusão Caneta de Ouro",150,"Projetos",1,"g","Automática"],
["Conclusão Tesoureiro de Ouro",150,"Projetos",1,"g","Automática"],
["Conclusão Hospitaleiro de Ouro",150,"Projetos",1,"g","Automática"],
["Conclusão Diretoria de Excelência",150,"Projetos",1,"g","Automática"]];
const COR={"Obrigatórias":"#c92a37","Relatórios":"#b7791f","Cerimônias":"#7b4fd6","Organizações":"#1f8a70","Membros":"#2f6fd6","Projetos":"#a8456f"};
const $=i=>document.getElementById(i),info=n=>A.find(a=>a[0]===n)||[n,0,"Relatórios",0,"",""];
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const br=d=>d?d.split("-").reverse().join("/"):"—",num=n=>n.toLocaleString("pt-BR");
const data=s=>new Date(s+"T00:00:00"),hoje=new Date();hoje.setHours(0,0,0,0);
const dias=(a,b)=>Math.round((b-a)/864e5),iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const atual=hoje.getFullYear()<2027?"2026.2":"2027.1",PRAZO={"2026.2":new Date(2027,1,28),"2027.1":new Date(2027,3,25)};
const rotulo={g:" por gestão",m:" por mês",t:" na campanha"},CAMPOS=["atividade","gestao","status","pontos","envio","aprov","devol","obs"];
let itens=[],col=null,editando=null,confirmar=false,ocupado=false,carregado=false,gestao="",cat="",tela="painel";
const pts=l=>l.filter(i=>i.status==="Aprovada").reduce((s,i)=>s+(+i.pontos||0),0);
const P={
grupo:"M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3.300 2.700-6 6-6s6 2.700 6 6M16 5.200a3 3 0 010 5.600M18 14.500c1.800.900 3 2.900 3 5.500",
pena:"M4 20l4-1L19 8a2.100 2.100 0 00-3-3L5 16zM14 7l3 3M12 20h8",
moedas:"M12 3v18M16.500 7.500C16 6 14.300 5 12 5c-2.500 0-4.300 1.300-4.300 3.300 0 4.700 9 2.400 9 7.200 0 2.100-2 3.500-4.700 3.500-2.500 0-4.300-1.100-4.800-2.800",
maocoracao:"M12 11S7.500 8.300 7.500 5.600A2.300 2.300 0 0112 4.800a2.300 2.300 0 014.500.800C16.500 8.300 12 11 12 11zM3 14h4l4 2h3a1.500 1.500 0 010 3h-4M14 18l5-3c1.500-.800 3 1 1.500 2.200L15 21H7l-4-1",
dinheiro:"M2 6h20v12H2zM12 15a3 3 0 100-6 3 3 0 000 6zM5 9v.01M19 15v.01",
coracao:"M12 20s-8-4.800-8-10.500A4.500 4.500 0 0112 6.700a4.500 4.500 0 018 2.800C20 15.200 12 20 12 20z",
espada:"M20 4l-1 4-9 9-3-3 9-9zM5 12l7 7M7.500 16.500L4 20",
folha:"M5 19C3 9 10 4 20 4c0 10-5 17-13 14M4 21c2-5 6-8 11-11",
calendario:"M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4",
livro:"M12 6c-2-1.500-5-2-8-1v13c3-1 6-.500 8 1 2-1.500 5-2 8-1V5c-3-1-6-.500-8 1zM12 6v13",
pergaminho:"M7 3h12v15a3 3 0 01-3 3H6a3 3 0 01-3-3v-2h10v2a3 3 0 003 3M7 3v13M10 8h6M10 12h6",
festa:"M4 20l5-13 8 8zM14 4v2M18 6l-2 2M20 11h-2M7 14l3 3",
capelo:"M2 9l10-5 10 5-10 5zM6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6",
novo:"M10 11a4 4 0 100-8 4 4 0 000 8zM3 21c0-4 3-7 7-7 2 0 3.500.700 4.700 1.800M19 14v6M16 17h6",
esquadro:"M12 3a2 2 0 100 4 2 2 0 000-4zM11 7L5 21M13 7l6 14M3 12l9 8 9-8",
rota:"M12 10a3 3 0 100-.010M12 22s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12z",
estrela:"M12 3l2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800z",
coroa:"M3 8l4.500 4L12 5l4.500 7L21 8l-2 11H5z",
escudo:"M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6z",
castelo:"M4 21V5h3v3h3V5h4v3h3V5h3v16zM10 21v-4a2 2 0 014 0v4",
casa:"M3 11l9-7 9 7M5 10v11h14V10M12 18s-3-1.700-3-3.600c0-1.700 2.200-2 3-.700.800-1.300 3-1 3 .700 0 1.900-3 3.600-3 3.600z",
flor:"M12 9a3 3 0 100 6 3 3 0 000-6zM12 9c-3-8 3-8 0 0M15 12c8-3 8 3 0 0M12 15c3 8-3 8 0 0M9 12c-8 3-8-3 0 0",
colunas:"M3 9l9-6 9 6zM5 12v6M10 12v6M14 12v6M19 12v6M3 21h18",
cracha:"M5 5h14v16H5zM9 3h6v4H9zM9 15l2 2 4-4",
presente:"M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C9 7 7 6 7 4.500S10 2 12 7c2-5 5-4 5-2.500S15 7 12 7z",
medalha:"M12 21a6 6 0 100-12 6 6 0 000 12zM8.500 10L5 3h5l2 4 2-4h5l-3.500 7M12 13v4",
barra:"M3 9h18v6H3zM8 9v6M16 9v6",
onibus:"M5 4h14v13H5zM5 11h14M8 14v.01M16 14v.01M7 17v3M17 17v3",
lampada:"M9 18h6M10 21h4M12 3a6 6 0 00-3.500 11c.700.600 1 1.300 1 2h5c0-.700.300-1.400 1-2A6 6 0 0012 3z",
trofeu:"M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 4.500 3.500 5M17 6h3c0 3-1 4.500-3.500 5M12 14v4M8 21h8M10 18h4",
megafone:"M3 10v4h4l10 5V5L7 10zM7 14l1 6h3l-1-5M20 9v6",
globo:"M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 2.500 3 15.500 0 18-3-2.500-3-15.500 0-18z",
cafe:"M5 9h12v6a5 5 0 01-5 5h-2a5 5 0 01-5-5zM17 10h1.500a2.500 2.500 0 010 5H17M8 3v3M12 3v3"};
const I=["grupo","pena","moedas","maocoracao","dinheiro","coracao","espada","folha","calendario","livro","pergaminho","festa","capelo","novo","esquadro","rota","estrela","coroa","escudo","castelo","casa","flor","colunas","cracha","presente","barra","medalha","onibus","capelo","lampada","megafone","globo","trofeu","trofeu","cafe","pena","moedas","maocoracao","coroa"];
const ico=n=>{const k=A.findIndex(a=>a[0]===n),e=el("span",null,"ico"),N="http://www.w3.org/2000/svg",v=document.createElementNS(N,"svg"),c=document.createElementNS(N,"path");v.setAttribute("viewBox","0 0 24 24");v.setAttribute("aria-hidden","true");c.setAttribute("d",P[I[k]]||P.estrela);v.append(c);e.append(v);e.style.setProperty("--c",COR[info(n)[2]]);return e};
let OF=null,subf="ranking";
function subFarol(){document.querySelectorAll("[data-sub]").forEach(d=>d.hidden=d.dataset.sub!==subf);botoes($("subfarol"),[["ranking","Top 10"],["nosso","Nosso"],["melhorias","Melhorias"]],subf,v=>{subf=v;subFarol()})}
const N=["Arrecadação","Filantrópica","Ritualística","Sustentável","Atividade do Mês","Hi Dad","Título ao Capítulo","Entretenimento","Capacitações","Recrutamento","Maçonaria","Visitas","Projetos GE","Projetos GN","Ranking GE","Ranking GN","Iniciação","Grau DeMolay","Investidura","Castelo","Clube de Mães","Irmã de Coração","Colégio Alumni","Sênior","CONBODE","Capítulo Estadual","Supremo Capítulo","Representante","Barra de Mérito","Premiações","Clube Ágape","Caneta de Ouro","Tesoureiro de Ouro","Hospitaleiro de Ouro","Diretoria de Excelência","CNIE","Nominata 2026.2","Nominata 2027.1","Secretaria 2026.2","Secretaria 2027.1","Tesouraria 2026.2","Tesouraria 2027.1","Hospitalaria 2026.2","Hospitalaria 2027.1"];
const CHAVE=[6,7,8,9,10,11,13,15,16,17,22];
function oficial(o){OF=o;const c=[...o.capitulos].sort((a,b)=>b.total-a.total),cae=c.find(y=>y.num===559),nome=k=>N[k-6],v=(x,k)=>+x.v[k]||0,max=k=>Math.max(...c.map(x=>v(x,k)));
$("oflido").textContent="Lido em "+o.lido+". Toque em um Capítulo para ver forças e fraquezas.";
const abertos=new Set([...document.querySelectorAll("#oficial details[open]")].map(d=>d.dataset.n));
$("oficial").replaceChildren(...c.map((x,i)=>{const d=el("details"),s=el("summary",null,"row"),m=el("span",x.nome,"meio"),nos=x.num===559;d.dataset.n=x.nome;d.open=abertos.has(x.nome);
const tr=el("div",null,"trilho"),b=el("i");tr.style.setProperty("--c",nos?"var(--ouro)":"#c92a37");b.style.width=x.total/c[0].total*100+"%";tr.append(b);m.append(tr);if(nos)m.style.color="var(--ouro)";
s.append(el("span",(i+1)+"º","fim"),m,el("span",num(x.total),"fim"));
const ks=N.map((n,j)=>j+6),com=ks.filter(k=>v(x,k)).sort((a,b)=>v(x,b)-v(x,a)),lugar=k=>1+c.filter(y=>v(y,k)>v(x,k)).length,quem=k=>c.find(y=>v(y,k)===max(k)).nome;
const corpo=el("div",null,"ficha"),sec=(t,cls)=>corpo.append(el("h3",t,cls)),par=(t,val,sub,classe)=>{const p=el("div",null,"par"),m=el("div");m.append(el("div",t));if(sub)m.append(el("div",sub,"mu"));p.append(m,el("span",val,"fim "+(classe||"")));corpo.append(p)},nota=t=>corpo.append(el("p",t,"mu"));
const resumo=el("div",null,"minis"),mini=(val,t)=>{const m=el("div");m.append(el("b",val),el("span",t,"mu"));resumo.append(m)};
mini(String(com.length),"atividades pontuadas");mini(String(com.filter(k=>lugar(k)===1).length),"lideranças");mini(com.length?Math.round(v(x,com[0])/x.total*100)+"%":"–",com.length?"vem de "+nome(com[0]):"sem pontos");corpo.append(resumo);
nota(i?num(c[i-1].total-x.total)+" pontos atrás do "+i+"º ("+c[i-1].nome+")."+(i>1?" "+num(c[0].total-x.total)+" atrás do líder.":""):c[1]?"Líder, "+num(x.total-c[1].total)+" pontos à frente do 2º.":"Líder.");
sec("Forças: entre os 3 primeiros","ok");const fortes=com.filter(k=>lugar(k)<=3).sort((a,b)=>lugar(a)-lugar(b)||v(x,b)-v(x,a));
fortes.forEach(k=>par(nome(k),num(v(x,k)),lugar(k)+"º entre os 10 · "+Math.round(v(x,k)/x.total*100)+"% do total dele","med"+lugar(k)));if(!fortes.length)nota("Não está no pódio de nenhuma atividade.");
const atras=ks.filter(k=>v(x,k)&&lugar(k)>3).sort((a,b)=>(max(b)-v(x,b))-(max(a)-v(x,a)));
if(atras.length){sec("Pontua, mas fica atrás","al");atras.forEach(k=>par(nome(k),num(v(x,k)),lugar(k)+"º · melhor: "+quem(k)+", "+num(max(k))+" (faltam "+num(max(k)-v(x,k))+")"))}
const zero=CHAVE.concat(12,18,23,24).filter(k=>!v(x,k)&&max(k)).sort((a,b)=>max(b)-max(a));
if(zero.length){sec("Fraquezas: sem pontos","Recusada");zero.forEach(k=>par(nome(k),"0","Melhor entre os 10: "+quem(k)+", "+num(max(k))))}
const eles=cae&&cae!==x?ks.map(k=>[k,v(x,k)-v(cae,k)]):[];
if(eles.length){sec("Comparado com o Caetiteense","");const lado=(t,sinal)=>{const l=eles.filter(y=>y[1]*sinal>0).sort((a,b)=>(b[1]-a[1])*sinal);nota(t+": "+(l.length?l.map(y=>nome(y[0])+" ("+num(Math.abs(y[1]))+")").join(", "):"em nada")+".")};lado("Ele ganha da gente em",1);lado("Nós ganhamos em",-1)}
d.append(s,corpo);return d}));
const t=el("table"),th=el("thead"),tb=el("tbody"),h=el("tr");h.append(el("th","Capítulo","fixa"),el("th","Total"));
N.forEach(n=>{const q=el("th",n);q.scope="col";h.append(q)});th.append(h);
c.forEach((x,i)=>{const r=el("tr",null,x.num===559?"nosso":""),f=el("th",(i+1)+"º "+x.nome,"fixa");f.scope="row";r.append(f,el("td",num(x.total),"tot"));
N.forEach((n,j)=>{const q=v(x,j+6),lugar=q?1+c.filter(o2=>v(o2,j+6)>q).length:0,td=el("td",num(q),!q?"nada":lugar===1?"med1":"");if(lugar===1)td.title=lugar+"º lugar em "+n;r.append(td)});tb.append(r)});
t.append(th,tb);const sx=$("matriz").scrollLeft;$("matriz").replaceChildren(t);$("matriz").scrollLeft=sx;
const eu=c.findIndex(x=>x.num===559);if(eu>=0){$("fpos").textContent=(eu+1)+"º";$("fpts").textContent=num(c[eu].total);$("fdif").textContent=eu?num(c[0].total-c[eu].total)+" pontos para alcançar "+c[0].nome:c[1]?num(c[0].total-c[1].total)+" pontos de vantagem sobre "+c[1].nome:""}
$("podio").replaceChildren(...[1,0,2].filter(k=>c[k]).map(k=>{const x=c[k],d=el("div",null,"degrau vidro p"+(k+1)+(x.num===559?" nos":""));d.append(el("b",(k+1)+"º"),el("span",x.nome),el("strong",num(x.total)));return d}));
if(carregado)sugerir();
const nos=cae,P=[],add=(t,sub)=>{const r=el("div",null,"row"),m=el("span",null,"meio");m.append(el("div",t),el("div",sub,"mu"));r.append(m);P.push(r)};
if(nos){const pos=c.indexOf(nos)+1,ref=pos===1?c[1]:c[0],dif=CHAVE.concat(12,18,23,24,27,35).map(k=>[k,v(nos,k)-v(ref,k)]);
add("Caetiteense em "+pos+"º",pos===1?num(nos.total-ref.total)+" pontos à frente do 2º":num(ref.total-nos.total)+" pontos atrás de "+ref.nome);
const f=(sinal)=>dif.filter(y=>y[1]*sinal>0).sort((a,b)=>(b[1]-a[1])*sinal).slice(0,4).map(y=>nome(y[0])+" "+(sinal>0?"+":"−")+num(Math.abs(y[1]))).join(", ");
add("Ganhamos de "+ref.nome+" em",f(1)||"nenhuma");add("Perdemos para "+ref.nome+" em",f(-1)||"nenhuma")}
const ninguem=[10,14,44,46,48,41].filter(k=>c.every(x=>!v(x,k))).map(nome);
if(ninguem.length)add("Ninguém dos 10 pontuou",ninguem.join(", ")+". Chance de abrir vantagem.");
$("panorama").replaceChildren(...P)}
let caixa="";
function emAnalise(){document.querySelectorAll("[data-caixa]").forEach(b=>b.setAttribute("aria-expanded",b.dataset.caixa===caixa));$("boxanalise").hidden=!caixa;if(!caixa)return;
if(caixa==="analise"){$("caixatit").textContent="Em análise";const l=itens.filter(i=>(!gestao||i.gestao===gestao)&&(i.status==="Enviada"||i.status==="Devolvida")).sort((a,b)=>(a.envio||"").localeCompare(b.envio||""));
if(!l.length)return vazio("emanalise","Nenhuma atividade em análise.");
return $("emanalise").replaceChildren(...l.map(i=>{const r=linha(ico(i.atividade),i.atividade,i.gestao+(i.envio?" · enviada "+br(i.envio):" · sem data de envio"),null,"button");r.append(el("span",i.status,"pill "+i.status));r.onclick=()=>abrir(i);return r}))}
const l=itens.filter(i=>i.gestao===caixa);$("caixatit").textContent="Atividades de "+caixa;
if(!l.length)return vazio("emanalise","Nenhuma atividade lançada em "+caixa+".");
const g={};l.forEach(i=>(g[i.atividade]=g[i.atividade]||[]).push(i));const abertos=new Set([...document.querySelectorAll("#emanalise details[open]")].map(d=>d.dataset.n));
$("emanalise").replaceChildren(...Object.keys(g).sort((a,b)=>a.localeCompare(b,"pt-BR")).map(n=>{const v=g[n],d=el("details"),sm=el("summary",null,"row"),m=el("span",null,"meio");d.dataset.n=n;d.open=abertos.has(n);
m.append(el("div",n),el("div",v.length+(v.length>1?" lançamentos":" lançamento"),"mu"));sm.append(ico(n),m,el("span",num(pts(v)),"fim"));d.append(sm);
[...v].sort((a,b)=>a.criado-b.criado).forEach((i,k)=>{const x=el("div",null,"sublinha"),t=el("span",null,"meio"),bt=el("button","Ver detalhes");t.append(el("div",(k+1)+"º envio · "+num(+i.pontos||0)+" pontos"),el("div",i.status+(i.envio?" · enviada "+br(i.envio):""),"mu"));bt.type="button";bt.onclick=()=>abrir(i);x.append(t,bt);d.append(x)});return d}))}
document.querySelectorAll("[data-caixa]").forEach(b=>b.onclick=()=>{caixa=caixa===b.dataset.caixa?"":b.dataset.caixa;emAnalise();if(caixa)$("boxanalise").scrollIntoView({behavior:"smooth",block:"nearest"})});
function analise(vis){const g=gestao||atual,ap=vis.filter(i=>i.status==="Aprovada"),total=pts(ap);
const por=A.map(a=>{const l=ap.filter(i=>i.atividade===a[0]);return{a,l,p:pts(l)}});
const item=(n,t,sub)=>linha(ico(n),t,sub);
const F=por.filter(x=>x.p).sort((x,y)=>y.p-x.p).slice(0,3).map(x=>item(x.a[0],x.a[0],num(x.p)+" pontos, "+Math.round(x.p/total*100)+"% do total"));
const cheias=por.filter(x=>x.a[1]&&x.l.length&&x.l.every(i=>+i.pontos>=x.a[1]));
if(cheias.length)F.push(item(cheias[0].a[0],"Nota máxima em todos os envios",cheias.map(x=>x.a[0]).join(", ")));
$("fortes").replaceChildren(...(F.length?F:[el("div","Ainda não há pontos neste filtro.","vazio")]));sugerir()}
function sugerir(){const g=atual,ap=itens.filter(i=>i.status==="Aprovada"),S=[];
const add=(nivel,a,titulo,ganho,texto)=>S.push({nivel,a,titulo,ganho,texto});
const semEnvio=a=>!itens.some(i=>i.atividade===a[0]&&i.status!=="Recusada"&&(a[4]!=="g"||i.gestao===g));
A.filter(a=>a[2]==="Obrigatórias"&&semEnvio(a)).forEach(a=>add(0,a[0],"Enviar "+a[0],a[1],"Obrigatória de "+g+", prazo "+br(iso(PRAZO[g]))+". "+a[5]+"."));
A.filter(a=>a[2]==="Relatórios"&&a[1]&&semEnvio(a)).forEach(a=>add(a[1]>=100?0:1,a[0],"Começar "+a[0],a[1],a[5]+(a[3]?". Limite: "+a[3]+rotulo[a[4]]:"")+"."));
A.filter(a=>a[1]&&a[2]==="Relatórios"&&a[0]!=="Visita a outros Capítulos").forEach(a=>{const l=ap.filter(i=>i.atividade===a[0]);if(!l.length)return;const perda=l.reduce((t,i)=>t+Math.max(0,a[1]-i.pontos),0);
if(perda>=15)add(1,a[0],"Melhorar a nota em "+a[0],perda,"Média de "+num(Math.round(pts(l)/l.length))+" em "+a[1]+". Os "+num(perda)+" pontos são o que ficou para trás: antes de enviar, confira fotos, texto e assinaturas.")});
if(OF){const c=[...OF.capitulos].sort((x,y)=>y.total-x.total),nos=c.find(x=>x.num===559),ref=c.find(x=>x.num!==559);
if(nos&&ref)[[7,"Atividade Filantrópica"],[8,"Atividade Ritualística"],[22,"Iniciação"],[23,"Iniciação ao Grau DeMolay"],[15,"Recrutamento"],[13,"Entretenimento"],[6,"Arrecadação de Fundos"]].forEach(([k,n])=>{const d=(+ref.v[k]||0)-(+nos.v[k]||0);if(d>=50)add(1,n,"Alcançar "+ref.nome+" em "+n,d,"Eles têm "+num(+ref.v[k])+" e nós "+num(+nos.v[k]||0)+" no farol lido.")})}
A.filter(a=>a[2]==="Organizações"&&semEnvio(a)).forEach(a=>add(2,a[0],a[0],a[1],a[5]+". Vale uma vez."));
A.filter(a=>a[2]==="Projetos"&&a[1]&&a[4]==="g"&&semEnvio(a)).forEach(a=>add(2,a[0],a[0],a[1],"Depende de o projeto estar inscrito e ser concluído."));
if(semEnvio(info("CNIE")))add(2,"CNIE","Concluir a CNIE",300,"Depende da conclusão em 2026.2 e dos prazos de 2027.1.");
const soma=S.filter(x=>x.nivel<2).reduce((t,x)=>t+x.ganho,0);
$("potencial").textContent=S.length+" sugestões, em ordem de prioridade.";
const nomes=["Fazer agora","Ganhar terreno","Metas maiores"],L=[];
nomes.forEach((n,k)=>{const l=S.filter(x=>x.nivel===k).sort((x,y)=>y.ganho-x.ganho);if(!l.length)return;L.push(el("h2",n));
l.forEach(x=>{const d=el("article",null,"sug vidro n"+k),topo=el("div",null,"row"),m=el("span",null,"meio"),bt=el("button","Planejar");m.append(el("strong",x.titulo),el("div",x.texto,"mu"));
topo.append(ico(x.a),m);bt.type="button";bt.onclick=()=>{limparP();$("pativ").value=x.a;pdica();ver("plano")};const pe=el("div",null,"sugpe");pe.append(el("span","até +"+num(x.ganho)+" pontos","ok"),bt);d.append(topo,pe);L.push(d)})});
$("fracos").replaceChildren(...(L.length?L:[el("p","Nenhuma sugestão no momento.","mu")]))}
function farol(vis){const col=A.map(a=>{const l=vis.filter(i=>i.atividade===a[0]);return[a[0],pts(l),l.some(i=>i.status==="Enviada"||i.status==="Devolvida")]}).sort((a,b)=>b[1]-a[1]);
const t=el("table"),h=el("tr"),r=el("tr"),f=el("th","Capítulo Caetiteense","fixa");f.rowSpan=1;h.append(f);r.append(el("td",num(pts(vis)),"fixa"));
col.forEach(([n,p,an],k)=>{const th=el("th");th.scope="col";th.append(el("div",p?(k+1)+"º":"–","mu"),ico(n),el("div",n));h.append(th);const td=el("td",num(p)),luz=el("i",null,"luz"),cor=an?"var(--al)":p?"var(--ok)":"var(--er)";luz.style.setProperty("--c",cor);luz.title=an?"Em análise":p?"Pontuou":"Sem pontos";td.append(luz);r.append(td)});
const th=el("thead"),tb=el("tbody");th.append(h);tb.append(r);t.append(th,tb);const x=$("farol").scrollLeft;$("farol").replaceChildren(t);$("farol").scrollLeft=x}
const linha=(esq,titulo,sub,fim,tag)=>{const r=el(tag||"div",null,"row"),m=el("span",null,"meio");m.append(el("div",titulo));if(sub)m.append(el("div",sub,"mu"));r.append(esq,m);if(fim!=null)r.append(el("span",fim,"fim"));if(tag==="button")r.type="button";return r};
const vazio=(id,t)=>$(id).replaceChildren(el("div",t,"vazio"));

A.forEach(a=>$("atividade").add(new Option(a[0],a[0])));
const usados=(a,g,envio,fora)=>itens.filter(i=>i.id!==fora&&i.atividade===a[0]&&i.status!=="Recusada"&&(a[4]==="t"||(a[4]==="g"&&i.gestao===g)||(a[4]==="m"&&envio&&(i.envio||"").slice(0,7)===envio.slice(0,7)))).length;
function dica(){const a=info($("atividade").value),p=+$("pontos").value,t=[a[5]];if(a[1])t.push("até "+a[1]+" pontos");if(a[3])t.push(a[3]+rotulo[a[4]]);
if(a[1]&&p>a[1])t.push("⚠ acima do máximo");if(a[3]&&usados(a,$("gestao").value,$("envio").value,editando&&editando.id)>=a[3])t.push("⚠ limite já atingido");
$("dica").textContent=t.join(" · ");$("ldevol").hidden=!["Devolvida","Recusada"].includes($("status").value)}
CAMPOS.forEach(i=>$(i).addEventListener("input",dica));

function abrir(i,nome){origem=null;editando=i||null;confirmar=false;$("f").reset();$("erro").textContent="";
$("gestao").value=i?i.gestao:(gestao||atual);if(nome)$("atividade").value=nome;
if(i){const m={atividade:i.atividade,status:i.status,pontos:i.pontos||"",envio:i.envio||"",aprov:i.aprovacao||"",devol:i.devolucao||"",obs:i.obs||""};for(const k in m)$(k).value=m[k]}
$("titulo").textContent=i?"Editar lançamento":"Novo lançamento";$("excluir").hidden=!i;$("excluir").textContent="Excluir lançamento";dica();$("folha").showModal()}
$("novo").onclick=()=>abrir();$("fechar").onclick=()=>$("folha").close();
$("excluir").onclick=async()=>{if(!confirmar){confirmar=true;$("excluir").textContent="Toque de novo para excluir";return}try{await col.doc(editando.id).delete();$("folha").close()}catch(x){$("erro").textContent="Não foi possível excluir."}};
$("f").onsubmit=async e=>{e.preventDefault();if(!col||ocupado)return;
const p=Number($("pontos").value)||0,st=$("status").value,en=$("envio").value,ap=$("aprov").value;
const erro=st==="Aprovada"&&p<=0?"Informe a pontuação.":p<0?"A pontuação não pode ser negativa.":en&&ap&&ap<en?"A aprovação não pode ser anterior ao envio.":"";
$("erro").textContent=erro;if(erro)return;
const d={atividade:$("atividade").value,gestao:$("gestao").value,status:st,pontos:p,envio:en,aprovacao:ap,devolucao:$("devol").value,obs:$("obs").value.trim(),criado:editando?editando.criado:Date.now()};
ocupado=true;$("salvar").disabled=true;
try{if(editando)await col.doc(editando.id).set(d);else{const novo=await col.add(d),x=planos.find(k=>k.id===origem);if(x&&novo){const{id,...resto}=x;await colP.doc(id).set({...resto,lancamento:novo.id})}}$("folha").close()}
catch(x){$("erro").textContent="Não foi possível salvar. Confira sua permissão e tente de novo."}
ocupado=false;$("salvar").disabled=false};

function ver(v){tela=v;document.querySelectorAll("[data-tela]").forEach(s=>s.hidden=s.dataset.tela!==v);document.querySelectorAll("nav button").forEach(b=>b.dataset.v===v?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));scrollTo(0,0)}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>ver(b.dataset.v));
function botoes(cont,ops,sel,fn){cont.replaceChildren(...ops.map(([v,t])=>{const b=el("button",t);b.type="button";b.setAttribute("aria-pressed",v===sel);b.onclick=()=>{fn(v);desenhar()};return b}))}

function resumo(vis){const g={};vis.filter(i=>i.status==="Aprovada"&&(!cat||info(i.atividade)[2]===cat)).forEach(i=>(g[i.atividade]=g[i.atividade]||[]).push(i));
const r=Object.entries(g).map(([n,l])=>[n,pts(l),l]).sort((a,b)=>b[1]-a[1]);
if(!r.length)return vazio("resumo","Nada aprovado neste filtro.");
const abertos=new Set([...document.querySelectorAll("#resumo details[open]")].map(d=>d.dataset.n));
$("resumo").replaceChildren(...r.map(([n,t,l])=>{const d=el("details"),s=el("summary",null,"row"),m=el("span",null,"meio"),tr=el("div",null,"trilho"),b=el("i");d.dataset.n=n;d.open=abertos.has(n);
b.style.width=Math.max(3,t/r[0][1]*100)+"%";tr.style.setProperty("--c",COR[info(n)[2]]);tr.append(b);m.append(el("div",n),tr,el("div",l.length+(l.length>1?" lançamentos":" lançamento"),"mu"));
s.append(ico(n),m,el("span",num(t),"fim"));d.append(s);
[...l].sort((a,b)=>a.criado-b.criado).forEach((i,k)=>{const x=el("div",null,"sublinha"),info2=el("span",null,"meio"),bt=el("button","Ver detalhes");
info2.append(el("div",(k+1)+"º envio · "+num(+i.pontos||0)+" pontos"),el("div",i.gestao+(i.envio?" · enviada "+br(i.envio):""),"mu"));bt.type="button";bt.onclick=()=>abrir(i);x.append(info2,bt);d.append(x)});return d}))}

A.forEach(a=>{const l=el("label"),c=el("input");c.type="checkbox";c.value=a[0];c.addEventListener("change",()=>{rotuloAtiv();lista()});l.append(c,el("span",a[0]));$("opcoes").append(l)});
const marcadas=()=>[...document.querySelectorAll("#opcoes input:checked")].map(c=>c.value);
function rotuloAtiv(){const m=marcadas();$("resativ").textContent=!m.length?"Todas as atividades":m.length===1?m[0]:m.length+" atividades selecionadas"}
function desmarcar(){document.querySelectorAll("#opcoes input").forEach(c=>c.checked=false);rotuloAtiv()}
$("limparativ").onclick=()=>{desmarcar();lista()};
let base="aprovacao";
const SVG=(t,at,txt)=>{const e=document.createElementNS("http://www.w3.org/2000/svg",t);for(const k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;return e};
const mesCurto=m=>["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"][+m.slice(5)-1];
const meses=()=>{const L=[],d=new Date(2026,6,1);while(d<=hoje||!L.length){L.push(iso(d).slice(0,7));d.setMonth(d.getMonth()+1)}return L};
// barra com topo arredondado e base reta
const barra=(x,y,w,h,cor)=>{const r=Math.min(4,h,w/2);return SVG("path",{d:`M${x} ${y+h}V${y+r}Q${x} ${y} ${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h}Z`,style:"fill:"+cor})};
function toque(svg,x,w,leitura,texto){const a=SVG("rect",{x,y:0,width:w,height:180,class:"alvo"}),f=()=>$(leitura).textContent=texto;a.addEventListener("click",f);a.addEventListener("pointerenter",f);a.append(SVG("title",{},texto));svg.append(a)}
function graficos(l){const M=meses(),N=M.length,passo=320/N,ap=l.filter(i=>i.status==="Aprovada");
const P=M.map(m=>pts(ap.filter(i=>(i[base]||"").slice(0,7)===m)));
const novo=()=>SVG("svg",{viewBox:"0 0 320 180",role:"img"}),eixo=v=>{v.append(SVG("path",{d:"M0 158H320",style:"stroke:rgba(255,255,255,.2);stroke-width:1"}));M.forEach((m,i)=>v.append(SVG("text",{x:passo*i+passo/2,y:174,"text-anchor":"middle"},mesCurto(m))))};
const nm=m=>mesCurto(m)+"/"+m.slice(2,4);
// 1: pontos por mês
let v=novo(),max=Math.max(1,...P),w=Math.min(30,passo*.6);eixo(v);P.forEach((p,i)=>{const cx=passo*i+passo/2,h=p/max*128;if(p){v.append(barra(cx-w/2,158-h,w,h,"#e0a81c"),SVG("text",{x:cx,y:152-h,"text-anchor":"middle",class:"val"},num(p)))}toque(v,passo*i,passo,"l1",nm(M[i])+": "+num(p)+" pontos")});$("g1").replaceChildren(v);
const total=P.reduce((a,b)=>a+b,0);$("l1").textContent=num(total)+" pontos datados no período. Toque em um mês.";
const fora=pts(ap.filter(i=>!i[base]));$("gsem").textContent=fora?num(fora)+" pontos estão sem data de "+(base==="envio"?"envio":"aprovação")+" e não aparecem nos meses. Preencha as datas para o gráfico ficar completo.":"";
// 2: acumulado
let soma=0;const C=P.map(p=>soma+=p),mc=Math.max(1,soma),xy=C.map((c,i)=>[passo*i+passo/2,158-c/mc*128]),linhaD="M"+xy.map(q=>q.join(" ")).join("L");v=novo();eixo(v);
v.append(SVG("path",{d:linhaD+`L${xy[N-1][0]} 158L${xy[0][0]} 158Z`,style:"fill:rgba(224,168,28,.16)"}),SVG("path",{d:linhaD,style:"fill:none;stroke:#e0a81c;stroke-width:2;stroke-linejoin:round"}),SVG("circle",{cx:xy[N-1][0],cy:xy[N-1][1],r:4.5,style:"fill:#e0a81c;stroke:#1c1218;stroke-width:2"}),SVG("text",{x:xy[N-1][0],y:xy[N-1][1]-10,"text-anchor":"middle",class:"val"},num(soma)));
C.forEach((c,i)=>toque(v,passo*i,passo,"l2","Até "+nm(M[i])+": "+num(c)+" pontos"));$("g2").replaceChildren(v);$("l2").textContent="Soma mês a mês dos pontos datados.";
// tabela
const t=el("table"),h=el("tr");["Mês","Pontos","Acumulado"].forEach(x=>h.append(el("th",x)));t.append(h);M.forEach((m,i)=>{const r=el("tr");[nm(m),num(P[i]),num(C[i])].forEach(x=>r.append(el("td",x)));t.append(r)});$("gtab").replaceChildren(t)}
function seletorBase(){botoes($("base"),[["aprovacao","Pela aprovação"],["envio","Pelo envio"]],base,v=>base=v)}
const dentro=d=>{const a=$("de").value,b=$("ate").value;return !!d&&(!a||d>=a)&&(!b||d<=b)};
const temPeriodo=()=>!!($("de").value||$("ate").value);
const noPeriodo=i=>{if(!temPeriodo())return true;const t=$("tipo").value;return t==="ambos"?dentro(i.envio)||dentro(i.aprovacao):dentro(i[t])};
const filtrados=()=>{const sel=marcadas(),s=$("fstatus").value,o=$("ordem").value;
return itens.filter(i=>noPeriodo(i)&&(!gestao||i.gestao===gestao)&&(!s||i.status===s)&&(!sel.length||sel.includes(i.atividade))).sort((a,b)=>o==="pontos"?b.pontos-a.pontos:o==="nome"?a.atividade.localeCompare(b.atividade):b.criado-a.criado)};
function lista(){if(!carregado)return;const l=filtrados(),p=temPeriodo();graficos(l);
const env=p?l.filter(i=>dentro(i.envio)):l,apr=l.filter(i=>i.status==="Aprovada"&&(!p||dentro(i.aprovacao)));
$("penv").textContent=num(env.length);$("papr").textContent=num(apr.length);$("ppts").textContent=num(pts(apr));
const sem=itens.filter(i=>(!gestao||i.gestao===gestao)&&(!i.envio||!i.aprovacao)).length;
$("semdata").textContent=p&&sem?sem+" lançamentos estão com data de envio ou aprovação em branco e podem ficar de fora do período.":"";
$("conta").textContent=l.length+(l.length===1?" registro":" registros")+" na lista";
if(!l.length)return vazio("lista","Nenhum lançamento encontrado.");
$("lista").replaceChildren(...l.map(i=>{const r=linha(ico(i.atividade),i.atividade,i.gestao+(i.envio?" · enviada "+br(i.envio):"")+(i.aprovacao?" · aprovada "+br(i.aprovacao):""),num(+i.pontos||0),"button");
if(i.obs)r.querySelector(".meio").append(el("div",i.obs,"mu"));r.querySelector(".meio").append(el("span",i.status,"pill "+i.status));r.onclick=()=>abrir(i);return r}))}
["fstatus","ordem","tipo","de","ate"].forEach(i=>["input","change"].forEach(t=>$(i).addEventListener(t,lista)));
$("limparp").onclick=()=>{$("de").value=$("ate").value=$("fstatus").value="";desmarcar();$("tipo").value="ambos";gestao="";desenhar()};

function guia(){const g=gestao||atual,mes=iso(hoje);const nm=hoje.toLocaleDateString("pt-BR",{month:"long",year:"numeric"});$("guiames").textContent=nm[0].toUpperCase()+nm.slice(1);$("guiagest").textContent="Gestão "+atual;$("guiainfo").textContent="Envios disponíveis em "+g+" (limites mensais: mês atual). Toque em uma atividade para lançar.";
$("guia").replaceChildren(...A.filter(a=>!cat||a[2]===cat).map(a=>{let v="sem limite",c="mu";if(a[3]){const q=a[3]-usados(a,g,mes);v=q>0?q+(q>1?" envios disponíveis":" envio disponível"):"limite atingido";c=q>0?"ok":"al"}
const b=linha(ico(a[0]),a[0],a[5]+(a[1]?" · até "+a[1]:""),null,"button");b.append(el("span",v,"pill "+c));b.onclick=()=>abrir(null,a[0]);return b}))}

function desenhar(){
subFarol();
seletorBase();
document.querySelectorAll("[data-gestoes]").forEach(c=>botoes(c,[["","Tudo"],["2026.2","2026.2"],["2027.1","2027.1"]],gestao,v=>gestao=v));
["cats","cats2"].forEach(c=>botoes($(c),["","Obrigatórias","Relatórios","Cerimônias","Organizações","Membros","Projetos"].map(x=>[x,x||"Todas"]),cat,v=>cat=v));
if(!carregado)return;const vis=itens.filter(i=>!gestao||i.gestao===gestao);
$("total").textContent=num(pts(vis));$("sub").textContent="pontos aprovados em "+vis.filter(i=>i.status==="Aprovada").length+" lançamentos";
$("s1").textContent=num(pts(itens.filter(i=>i.gestao==="2026.2")));$("s2").textContent=num(pts(itens.filter(i=>i.gestao==="2027.1")));$("s3").textContent=vis.filter(i=>i.status==="Enviada"||i.status==="Devolvida").length;
resumo(vis);farol(vis);analise(vis);emAnalise();lista();guia();plano()}
$("copiar").onclick=async()=>{const t=["Gestão\tAtividade\tSituação\tPontos\tEnvio\tAprovação\tObservação",...filtrados().map(i=>[i.gestao,i.atividade,i.status,i.pontos,br(i.envio),br(i.aprovacao),(i.obs||"").replace(/\s+/g," ")].join("\t"))].join("\n");try{await navigator.clipboard.writeText(t);$("copiar").textContent="Copiado ✓"}catch(x){$("copiar").textContent="Não foi possível copiar"}};

// planejamento
let planos=[],colP=null,mes=iso(hoje).slice(0,7),pEdit=null,pApagar=null,origem=null,pOcupado=false;
const nomeMes=m=>new Date(m+"-01T00:00:00").toLocaleDateString("pt-BR",{month:"long",year:"numeric"}),gestaoDe=m=>m<"2027-01"?"2026.2":"2027.1";
A.forEach(a=>$("pativ").add(new Option(a[0],a[0])));
// planos deste mês que ainda vão ocupar um envio
const reservados=(a,fora)=>planos.filter(x=>x.id!==fora&&x.atividade===a[0]&&!itens.some(i=>i.id===x.lancamento)&&(a[4]==="m"?x.mes===mes:gestaoDe(x.mes)===gestaoDe(mes))).length;
const livres=(a,fora)=>a[3]-usados(a,gestaoDe(mes),mes+"-01")-reservados(a,fora);
function pdica(){const a=info($("pativ").value),t=[a[5]];if(a[1])t.push("até "+a[1]+" pontos");if(a[3])t.push(a[3]+rotulo[a[4]]);if(a[3]&&livres(a,pEdit&&pEdit.id)<=0)t.push("⚠ limite já preenchido");$("pdica").textContent=t.join(" · ")}
$("pativ").onchange=pdica;
function limparP(){pEdit=null;$("fp").reset();$("perro").textContent="";$("ptitulo").textContent="Planejar atividade";$("psalvar").textContent="Adicionar ao plano";$("pcancelar").hidden=true;pdica()}
$("pcancelar").onclick=limparP;
const irMes=n=>{const d=new Date(mes+"-01T00:00:00");d.setMonth(d.getMonth()+n);mes=iso(d).slice(0,7);limparP();plano()};
$("mesant").onclick=()=>irMes(-1);$("mesprox").onclick=()=>irMes(1);
$("fp").onsubmit=async e=>{e.preventDefault();if(!colP||pOcupado)return;const dt=$("pdata").value;
const d={mes:dt?dt.slice(0,7):mes,atividade:$("pativ").value,data:dt,resp:$("presp").value.trim(),nota:$("pnota").value.trim(),lancamento:pEdit&&pEdit.lancamento||"",criado:pEdit?pEdit.criado:Date.now()};
pOcupado=true;$("psalvar").disabled=true;
try{pEdit?await colP.doc(pEdit.id).set(d):await colP.add(d);mes=d.mes;limparP();plano()}catch(x){$("perro").textContent="Não foi possível salvar o plano. Confira sua permissão e tente de novo."}
pOcupado=false;$("psalvar").disabled=false};
function plano(){$("ptexto").hidden=true;$("mesnome").textContent=nomeMes(mes);
const l=planos.filter(x=>x.mes===mes).sort((a,b)=>a.atividade.localeCompare(b.atividade,"pt-BR")||(a.data||"9").localeCompare(b.data||"9")||a.criado-b.criado),lanc=x=>itens.find(i=>i.id===x.lancamento);
$("plq").textContent=l.length;$("ple").textContent=l.filter(lanc).length;$("plp").textContent=num(totalPossivel(l));$("plc").textContent=num(pts(l.map(lanc).filter(Boolean)));
if(!l.length)vazio("planos","Nada planejado para este mês.");else $("planos").replaceChildren(...l.map(x=>{const i=lanc(x),box=el("div",null,"plano"),r=linha(ico(x.atividade),x.atividade,(x.data?br(x.data):"Sem data")+(x.resp?" · "+x.resp:""));
r.append(el("span",i?i.status+(i.status==="Aprovada"?" · "+num(+i.pontos||0)+" pts":""):x.data&&x.data<iso(hoje)?"Atrasada":"Planejada","pill "+(i?i.status:x.data&&x.data<iso(hoje)?"Recusada":"")));box.append(r);if(x.nota)box.append(el("div",x.nota,"mu"));
const bs=el("div",null,"botoes"),b=(t,fn)=>{const k=el("button",t);k.type="button";k.onclick=fn;bs.append(k)};
if(i)b("Ver envio",()=>abrir(i));else b("Registrar envio",()=>{abrir(null,x.atividade);origem=x.id;$("gestao").value=gestaoDe(x.mes);$("status").value="Enviada";$("envio").value=iso(hoje);$("obs").value=x.nota||"";dica()});
b("Editar",()=>{pEdit=x;$("pativ").value=x.atividade;$("pdata").value=x.data;$("presp").value=x.resp;$("pnota").value=x.nota;$("ptitulo").textContent="Editar plano";$("psalvar").textContent="Salvar alteração";$("pcancelar").hidden=false;pdica();$("ptitulo").scrollIntoView({behavior:"smooth"})});
b(pApagar===x.id?"Confirmar exclusão":"Excluir",async()=>{if(pApagar!==x.id){pApagar=x.id;plano();return}pApagar=null;try{await colP.doc(x.id).delete()}catch(e){$("perro").textContent="Não foi possível excluir."}});
box.append(bs);return box}));
const per={m:0,g:1,t:2},sug=A.filter(a=>a[3]&&a[2]!=="Projetos"&&livres(a)>0).sort((x,y)=>per[x[4]]-per[y[4]]||x[0].localeCompare(y[0],"pt-BR"));
if(!sug.length)vazio("sugestoes","Todos os limites já estão preenchidos.");else{const tit={m:"Envio mensal",g:"Envio semestral · "+gestaoDe(mes),t:"Uma vez na campanha"},L=[];let ult="";
sug.forEach(a=>{if(a[4]!==ult){ult=a[4];L.push(el("div",tit[ult],"grupotit"))}const q=livres(a),r=linha(ico(a[0]),a[0],q+(q>1?" envios disponíveis":" envio disponível")+(a[1]?" · até "+a[1]+" pontos cada":""),null,"button");
r.onclick=()=>{limparP();$("pativ").value=a[0];pdica();$("ptitulo").scrollIntoView({behavior:"smooth"})};L.push(r)});$("sugestoes").replaceChildren(...L)}
pdica()}

const UNIT={"Investidura":10,"Regularização de Sênior":10,"Comitiva CONBODE":5};
const linhasPlano=x=>(x.nota||"").split("\n").map(t=>t.replace(/^\s*[-•]\s*/,"").trim()).filter(Boolean);
function possiveis(nome,lst){const a=info(nome),n=lst.reduce((t,x)=>t+Math.max(1,linhasPlano(x).length),0);return (a[1]||UNIT[nome]||0)*(a[3]?Math.min(n,a[3]):n)}
const totalPossivel=l=>[...new Set(l.map(x=>x.atividade))].reduce((t,n)=>t+possiveis(n,l.filter(x=>x.atividade===n)),0);
function textoPlano(){const l=planos.filter(x=>x.mes===mes).sort((a,b)=>a.atividade.localeCompare(b.atividade,"pt-BR")||(a.data||"9").localeCompare(b.data||"9")||a.criado-b.criado),g=new Map();
l.forEach(x=>{if(!g.has(x.atividade))g.set(x.atividade,[]);const linhas=linhasPlano(x);g.get(x.atividade).push(...(linhas.length?linhas:["A definir"]))});
const nome=new Date(mes+"-01T00:00:00").toLocaleDateString("pt-BR",{month:"long"}).toUpperCase();
return "*PLANEJAMENTO CRE - "+nome+"*\n\n"+[...g].map(([a,i])=>{const q=possiveis(a,l.filter(x=>x.atividade===a));return a+(q?" (até "+num(q)+" pontos)":"")+"\n"+i.map(t=>"- "+t).join("\n")}).join("\n\n")+"\n\n*Pontos possíveis no mês: "+num(totalPossivel(l))+"*"}
$("pcopiar").onclick=async()=>{const r=$("pcopiart"),cx=$("ptexto");cx.hidden=true;
if(!planos.some(x=>x.mes===mes)){r.textContent="Nada para copiar"}else{const t=textoPlano();try{await navigator.clipboard.writeText(t);r.textContent="Copiado ✓"}catch(e){cx.value=t;cx.hidden=false;cx.select();r.textContent="Selecione e copie"}}
setTimeout(()=>r.textContent="Copiar",2500)};

// preserva o formulário aberto quando a página é atualizada
const h=self.claude?.hot;
h?.snapshot?.(()=>({tela,subf,caixa,aberto:$("folha").open,id:editando&&editando.id,campos:CAMPOS.map(k=>$(k).value),mes,plano:["pativ","pdata","presp","pnota"].map(k=>$(k).value)}));
let volta=h?.data||null;
desenhar();
(async()=>{const falha=()=>{$("aviso").textContent="Não foi possível carregar. Recarregue a página.";$("sub").textContent="sem dados"};
const db=BANCO;if(!db)return falha();col=db.collection("lancamentos");colP=db.collection("planos");
colP.onSnapshot(s=>{planos=s.docs.map(d=>({...d.data(),id:d.id}));$("psalvar").disabled=false;plano()},()=>{$("perro").textContent="Não foi possível carregar o planejamento."});
db.doc("oficial/atual").onSnapshot(s=>{if(s.exists)oficial(s.data());else $("oflido").textContent="Farol oficial ainda não carregado."},()=>{$("oflido").textContent="Não foi possível carregar o farol oficial."});
col.onSnapshot(s=>{itens=s.docs.map(d=>{const x=d.data();return{...x,id:d.id,gestao:x.gestao||"2026.2",status:x.status||"Aprovada"}});carregado=true;$("salvar").disabled=false;desenhar();
if(volta){const v=volta;volta=null;subf=v.subf||"ranking";caixa=v.caixa||"";ver(v.tela||"painel");subFarol();emAnalise();if(v.plano){mes=v.mes;plano();["pativ","pdata","presp","pnota"].forEach((k,n)=>$(k).value=v.plano[n])}if(v.aberto){abrir(itens.find(i=>i.id===v.id));CAMPOS.forEach((k,n)=>$(k).value=v.campos[n]);dica()}}},falha)})();
