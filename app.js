'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const brl=v=>Math.abs(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const BANK=8;
const AC={15:'Clientes a receber',52:'Fornecedores',61:'Salários a pagar',63:'FGTS a recolher',64:'INSS a recolher',67:'Simples Nacional a recolher',75:'Empréstimos bancários',76:'Empréstimos de sócios',90:'Lucros distribuídos aos sócios',301:'Energia elétrica',302:'Água e esgoto',303:'Aluguel',304:'Telefone e internet',305:'Manutenção e reparos',306:'Combustível',307:'Tarifas bancárias',308:'Material de uso e consumo',309:'Serviços de terceiros',310:'Juros e multas pagos',311:'Taxas de cartão',401:'Receita de vendas e serviços',402:'Rendimentos financeiros',403:'Juros e multas recebidos'};
const WORDS=[[/ENERGIA|ELETRIC|\bLUZ\b/,301],[/SANEAMENTO|AGUA|ESGOTO/,302],[/ALUGUEL|IMOB/,303],[/TELECOM|INTERNET|FIBRA/,304],[/POSTO|COMBUST/,306],[/TARIFA|TAR\b|CESTA/,307],[/FGTS/,63],[/INSS|DARF PREV/,64],[/SIMPLES|\bDAS\b/,67],[/SALARIO|FOLHA/,61],[/RENDIMENTO|APLIC/,402],[/MANUTENC|CONSERTO|REFRIGER/,305],[/EMPREST|FINANC/,75],[/DISTRIB|ATACAD|FORNEC|BOLETO/,52]];
const key=(m,v)=>(v<0?'-':'+')+m.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\d\W_]+/g,' ').trim();
// regra: [conta, vezes que já apareceu, valor médio]
const R=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[key(k.slice(1),k[0]==='-'?-1:1),v]));
const D=(...a)=>a.map(([n,ok])=>({n,ok:!!ok}));
const seed=()=>[
{id:1,n:'Padaria Trigo Bom',p:'Marta',docs:D(['Extrato bancário',1],['Notas de entrada',1],['Resumo do cartão',1],['Recibo do aluguel',0]),
 rules:R({'+PIX RECEBIDO VENDAS':[401,34,2100],'+CREDITO CARTAO':[15,22,6900],'-MOINHO SERRA DISTRIB':[52,18,3900],'-ENERGIA ELETRICA':[301,11,1540],'-SALARIOS FOLHA':[61,11,9800],'-FGTS DIGITAL':[63,11,790],'-DAS SIMPLES NACIONAL':[67,11,2850],'-TARIFA PACOTE':[307,11,79.9],'-ALUGUEL IMOB CENTRAL':[303,11,4200]}),
 raw:[['03','PIX RECEBIDO VENDAS',2340.5],['05','CREDITO CARTAO',7120.33],['05','SALARIOS FOLHA',-9840],['06','MOINHO SERRA DISTRIB',-4115.8],['10','ALUGUEL IMOB CENTRAL',-4200],['10','PIX JOAO P SILVA',-650],['12','ENERGIA ELETRICA',-4812.44],['13','CREDITO CARTAO',6884.1],['17','REFRIGERACAO POLO SUL',-1280],['19','FGTS DIGITAL',-787.2],['19','DAS SIMPLES NACIONAL',-2911.06],['24','PIX JOAO P SILVA',-650],['26','PIX RECEBIDO VENDAS',1985],['30','TARIFA PACOTE',-79.9]]},
{id:2,n:'Oficina Rota Sul',p:'Carlos',docs:D(['Extrato bancário',1],['Notas de entrada',1],['Notas de serviço',1]),
 rules:R({'+PIX RECEBIDO SERVICO':[401,41,880],'-AUTOPECAS NORTE':[52,26,1450],'-FIBRA TELECOM':[304,11,189.9],'-TARIFA PACOTE':[307,11,64.5],'-DAS SIMPLES NACIONAL':[67,11,1620],'-POSTO AVENIDA':[306,19,310]}),
 raw:[['03','PIX RECEBIDO SERVICO',920],['04','AUTOPECAS NORTE',-1388.7],['10','FIBRA TELECOM',-189.9],['12','PIX RECEBIDO SERVICO',1150],['13','POSTO AVENIDA',-295.4],['16','AUTOPECAS NORTE',-1612.35],['16','AUTOPECAS NORTE',-1612.35],['19','DAS SIMPLES NACIONAL',-1588.9],['24','BOLETO TINTAS SUL COM JUROS',-1050],['25','TED RECEBIDA R MENDES',8000],['30','TARIFA PACOTE',-64.5]]},
{id:3,n:'Clínica Bem Viver',p:'Renata',docs:D(['Extrato bancário',1],['Notas de serviço',1],['Repasse de convênios',0],['Folha de ponto',0]),
 rules:R({'+REPASSE CONVENIO VIDA':[15,20,15400],'-SALARIOS FOLHA':[61,11,18900],'-MATERIAL HOSPITALAR LTDA':[52,14,3200],'-RETIRADA SOCIOS':[90,11,12000],'-TARIFA PACOTE':[307,11,98]}),
 raw:[['05','SALARIOS FOLHA',-19120],['06','REPASSE CONVENIO VIDA',15980.25],['11','MATERIAL HOSPITALAR LTDA',-3044.6],['16','CONSERTO AR CONDICIONADO',-740],['18','RETIRADA SOCIOS',-12000],['24','REPASSE CONVENIO VIDA',14210.9],['30','TARIFA PACOTE',-98]]},
{id:4,n:'Mercado Boa Praça',p:'Luiz',docs:D(['Extrato bancário',1],['Notas de entrada',1],['Resumo do cartão',1]),
 rules:R({'+CREDITO CARTAO':[15,30,11200],'+PIX RECEBIDO VENDAS':[401,38,3100],'-ATACADO UNIAO':[52,29,8700],'-ENERGIA ELETRICA':[301,11,3150],'-SALARIOS FOLHA':[61,11,14300],'-TARIFA PACOTE':[307,11,79.9]}),
 raw:[['03','CREDITO CARTAO',11840.7],['05','SALARIOS FOLHA',-14280],['06','ATACADO UNIAO',-8420.15],['12','ENERGIA ELETRICA',-3207.8],['17','PIX RECEBIDO VENDAS',3315],['18','CREDITO CARTAO',10920.4],['24','ATACADO UNIAO',-9105.6],['30','TARIFA PACOTE',-79.9]]},
{id:5,n:'Studio Linha Reta',p:'Bianca',docs:D(['Extrato bancário',0],['Notas de serviço',0],['Contrato do novo aluguel',0]),rules:{},raw:[]}
].map(c=>{const raw=c.raw;delete c.raw;c.tx=[];add(c,raw.map(([d,m,v])=>({d:d+'/11/2026',m,v})));return c});

let uid=0;
function classify(c,t){
 const r=c.rules[key(t.m,t.v)];
 const twin=c.tx.some(o=>o!==t&&o.d===t.d&&o.m===t.m&&o.v===t.v&&o.i<t.i);
 if(twin)return{a:r?r[0]:'',s:'ask',w:'Mesma data, descrição e valor de outro lançamento. Pode ser duplicado.'};
 if(r&&r[2]&&Math.abs(t.v)>2*r[2])return{a:r[0],s:'ask',w:`Valor ${(Math.abs(t.v)/r[2]).toLocaleString('pt-BR',{maximumFractionDigits:1})} vezes a média deste cliente (${brl(r[2])}).`};
 if(r)return{a:r[0],s:'auto',w:`Igual a ${pl(r[1],'lançamento anterior','lançamentos anteriores')} deste cliente.`};
 const g=WORDS.find(([x])=>x.test(key(t.m,1)));
 if(g)return{a:g[1],s:'ask',w:`Primeira vez neste cliente. Pelo nome, parece ${AC[g[1]].toLowerCase()}.`};
 return{a:'',s:'ask',w:t.v>0?'Entrada sem histórico neste cliente. Pode ser venda, empréstimo ou aporte.':'Pagamento sem histórico neste cliente e sem pista no nome.'};
}
function add(c,list){for(const t of list){t.i=++uid;c.tx.push(t);Object.assign(t,classify(c,t))}}

const K='fechamento-v1';let S,undo=[];
try{const x=JSON.parse(localStorage.getItem(K));if(x&&x.length===5)S=x}catch{}
if(!S)S=seed();
uid=Math.max(0,...S.flatMap(c=>c.tx.map(t=>t.i)));
// Clientes com extrato real carregado nunca são gravados no navegador.
const save=()=>{try{const old=JSON.parse(localStorage.getItem(K))||seed();localStorage.setItem(K,JSON.stringify(S.map((c,i)=>c.real?old[i]:c)))}catch{}};
const mark=()=>{undo.push(JSON.stringify(S));if(undo.length>30)undo.shift()};
let tm;function toast(m,u){$('#toast span').textContent=m;$('#toast button').hidden=!u;$('#toast').hidden=false;clearTimeout(tm);tm=setTimeout(()=>$('#toast').hidden=true,7000)}

const live=c=>c.tx.filter(t=>t.s!=='out'),asks=c=>c.tx.filter(t=>t.s==='ask'),miss=c=>c.docs.filter(d=>!d.ok);
const go=c=>!c.tx.length?'documentos':asks(c).length?'revisao':'exportar';

const conta=c=>{const l=live(c),n=s=>l.filter(t=>t.s===s).length;return{l,A:n('auto'),O:n('ok'),Q:n('ask')}};
// Cada marca é um lançamento, em ordem de data. Com muitos lançamentos, vira barra proporcional.
function marcas(c){const{l,A,O,Q}=conta(c),alt=`${A} automáticos, ${O} decididos, ${Q} em dúvida`;
 if(!l.length)return '<div class="marcas vazio"></div>';
 return `<div class="marcas" role="img" aria-label="${alt}">${l.length>60?[['auto',A],['ok',O],['ask',Q]].map(([k,n])=>`<i class="m-${k}" style="flex:${n} 1 0;max-width:none"></i>`).join(''):l.map(t=>`<i class="m-${t.s}"></i>`).join('')}</div>`}
let minutos=1;try{minutos=+localStorage.getItem('confere-min')||1}catch{}
const tempo=n=>{const m=Math.round(n*minutos),h=Math.floor(m/60);return h?`${pl(h,'hora','horas')}${m%60?` e ${pl(m%60,'minuto','minutos')}`:''}`:pl(m,'minuto','minutos')};
function painel(){
 const all=S.flatMap(live),n=all.length,a=all.filter(t=>t.s==='auto').length,q=all.filter(t=>t.s==='ask').length,o=n-a-q,m=S.reduce((s,c)=>s+miss(c).length,0);
 return `<section class="topo"><h1>${q?`${pl(q,'lançamento espera','lançamentos esperam')} sua decisão`:'Nenhum lançamento espera decisão'}</h1><p class="mute">Cada marca abaixo é um lançamento do mês. O que o site já conhecia do cliente foi classificado. Em vermelho, o que só você pode resolver.</p>${n?`<p class="ganho"><b>${Math.round(a/n*100)}% classificado sozinho.</b> Se à mão você leva <input type="number" id="min" name="min" min="0.1" max="60" step="any" inputmode="decimal" autocomplete="off" value="${minutos}" aria-label="Minutos por lançamento"> min por lançamento, são <b id="ganho" data-n="${a}">${tempo(a)}</b> a menos neste mês.</p>`:''}</section>
 <section class="lista"><div class="cl cab"><span>Cliente</span><span>Documentos</span><span>Lançamentos de novembro</span><span></span></div>${S.map(c=>{const{l,A,O,Q}=conta(c),d=miss(c).length;
 return `<div class="cl"><h2>${esc(c.n)}</h2><div class="d ${d?'warn':'mute'}">${d?pl(d,'falta','faltam'):'Completos'}</div>
 <div class="bw">${marcas(c)}<div class="small mute">${l.length?[A&&pl(A,'automático','automáticos'),O&&`<span class="dec">${pl(O,'decidido','decididos')}</span>`,Q&&`<span class="warn">${Q} em dúvida</span>`].filter(Boolean).join(', '):'O extrato ainda não chegou'}</div></div>
 <a class="btn go ${Q?'pri':''}" href="#c${c.id}-${go(c)}">${!c.tx.length?'Cobrar documentos':Q?`Revisar ${Q}`:'Exportar'}<span class="sr"> de ${esc(c.n)}</span></a></div>`}).join('')}
 <div class="cl total"><b>Total</b><b class="d">${m?pl(m,'falta','faltam'):'Completos'}</b><b class="bw">${pl(n,'lançamento','lançamentos')}: ${a} automáticos, ${pl(o,'decidido','decididos')}, ${q} em dúvida</b><button class="go" data-a="reset">Recomeçar exemplo</button></div></section>`}

const msg=c=>`Olá, ${c.p}! Tudo bem?\n\nPara fechar o mês de novembro (${c.n}), ainda preciso de:\n${miss(c).map(d=>'- '+d.n).join('\n')}\n\nPode me enviar por aqui? Assim que chegar, eu sigo com o fechamento.\n\nObrigado!`;
function documentos(c){const f=miss(c);return `<div class="two"><section class="st"><h2>${f.length?`${pl(f.length,'documento falta','documentos faltam')}`:'Todos os documentos chegaram'}</h2><div>${c.docs.map((d,i)=>`<div class="doc"><div>${esc(d.n)}<div class="small ${d.ok?'mute':'warn'}">${d.ok?'Recebido':'Faltando'}</div></div><button data-a="doc" data-i="${i}">${d.ok?'Voltar a faltar':'Marcar recebido'}</button></div>`).join('')}</div>
 <h2>Ler extrato bancário</h2><p class="mute">Abra um arquivo OFX. Ele é lido só neste navegador e não é enviado nem gravado.</p><div class="row"><input type="file" id="ofx" accept=".ofx,.OFX,.txt"><label class="btn pri" for="ofx">Abrir arquivo OFX</label><button data-a="demo">Usar extrato de exemplo</button></div>
 <h2>O extrato veio em PDF?</h2><p class="mute"><label for="colar">Abra o PDF, copie o texto do extrato e cole aqui. O site lê as linhas e confere o saldo.</label></p><textarea id="colar" name="extrato" autocomplete="off" spellcheck="false" placeholder="26/11/2026 PIX RECEBIDO 1.840,00 C…"></textarea><div class="row"><button class="pri" data-a="lertxt">Ler texto</button><button data-a="extxt">Colar exemplo</button></div><div id="previa" class="st" aria-live="polite"></div></section>
 <section class="zone">${f.length?`<h2>Mensagem de cobrança</h2><textarea id="msg" aria-label="Mensagem de cobrança">${esc(msg(c))}</textarea><div class="row"><button class="pri" data-a="copymsg">Copiar mensagem</button></div><p class="small mute">Na versão real, o site enviaria a cobrança e um link para o cliente mandar os arquivos.</p>`:`<h2>Nada a cobrar</h2><p>Siga para a revisão dos lançamentos.</p><div><a class="btn pri" href="#c${c.id}-${go(c)}">Continuar</a></div>`}</section></div>`}

const semPista=c=>asks(c).filter(t=>!t.a&&!t.r&&!t.sp);
const pergunta=c=>`Olá, ${c.p}! Tudo bem?\n\nPreciso da sua ajuda para identificar ${semPista(c).length===1?'este lançamento':'estes lançamentos'} no extrato da empresa (${c.n}):\n\n${semPista(c).map((t,i)=>`${i+1}. ${t.d.slice(0,5)}, ${t.v<0?'saída':'entrada'} de ${brl(t.v)}, "${t.m}"`).join('\n')}\n\nMe diga, para cada um, o que foi e se é da empresa ou pessoal. Se tiver nota ou recibo, pode mandar junto.\n\nObrigado!`;
const opts=a=>`<option value="">Escolha a conta…</option>`+Object.entries(AC).map(([k,n])=>`<option value="${k}" ${+a===+k?'selected':''}>${k} ${n}</option>`).join('');
// Tela do cliente: lançamentos iguais viram uma pergunta só. A resposta sugere a conta; quem confirma é o contador.
const RESP={sai:[['Compra de mercadoria',52],['Serviço prestado à empresa',309],['Conserto ou manutenção',305],['Gasto pessoal ou retirada do sócio',90],['Outra coisa','']],
 ent:[['Venda ou serviço',401],['Cliente pagou conta atrasada',15],['Dinheiro que o sócio colocou',76],['Empréstimo do banco',75],['Outra coisa','']]};
const grupos=c=>{const g={};for(const t of semPista(c))(g[key(t.m,t.v)]??=[]).push(t);return Object.values(g)};
function cliente(c){const g=grupos(c);
 return `<p class="aviso">Esta é a tela que o cliente abriria no celular. <a href="#c${c.id}-revisao">Voltar ao escritório</a></p>
 <form id="resp" class="cel">${!g.length?`<h1>Tudo respondido</h1><p>Obrigado, ${esc(c.p)}! Não há mais nada para você responder agora.</p>`:`<div class="st"><h1>${esc(c.p)}, o que foi isto?</h1><p>Seu contador encontrou ${pl(g.length,'movimento','movimentos')} no extrato da ${esc(c.n)} que só você sabe explicar.</p></div>
 ${g.map(l=>{const t=l[0],i=t.i,d=t.dr||{};return `<fieldset data-g="${i}"><legend>${t.v<0?'Saíram':'Entraram'} ${brl(t.v)}${l.length>1?` <small>${l.length} vezes</small>`:''}</legend><p class="mute">${esc(t.m)}, ${l.length>1?'nos dias':'no dia'} ${l.map(x=>esc(x.d.slice(0,5))).join(' e ')}</p>
 ${RESP[t.v<0?'sai':'ent'].map(([n],k)=>`<label class="op"><input type="radio" name="o${i}" value="${k}" ${d.o===k?'checked':''}><span>${n}</span></label>`).join('')}
 <label class="small mute" for="n${i}">Quer explicar melhor? (opcional)</label><input type="text" id="n${i}" name="n${i}" autocomplete="off" maxlength="200" value="${esc(d.n||'')}">
 <div class="anexo"><input type="file" id="f${i}" accept="image/*,.pdf"><label class="btn" for="f${i}">${d.f?'Trocar recibo':'Anexar recibo'}</label> <span class="small mute">${esc(d.f||'')}</span></div></fieldset>`}).join('')}
 <button class="pri" type="submit">Enviar respostas</button><p class="erro warn" id="eresp" role="alert"></p><p class="small mute">Neste protótipo, nada sai do seu navegador. Do recibo, guardamos só o nome do arquivo.</p>`}</form>`}
function rascunho(fs){const i=+fs.dataset.g,o=fs.querySelector('input[type=radio]:checked'),f=$('#f'+i).files[0],t=cur.tx.find(x=>x.i===i);
 t.dr={o:o?+o.value:null,n:$('#n'+i).value.trim(),f:f?f.name:t.dr?.f||''};save();return t}
document.addEventListener('submit',e=>{if(e.target.id!=='resp')return;e.preventDefault();const c=cur,fs=[...e.target.querySelectorAll('fieldset')],ts=fs.map(rascunho);
 const falta=ts.findIndex(t=>t.dr.o===4&&!t.dr.n);
 if(falta>=0){$('#eresp').textContent='Você marcou “Outra coisa”. Explique com poucas palavras o que foi.';return $('#n'+ts[falta].i).focus()}
 const ok=ts.filter(t=>t.dr.o!==null);if(!ok.length){$('#eresp').textContent='Escolha uma resposta em pelo menos um movimento.';return}
 const gs=grupos(c);mark();
 for(const t of ok){const[n,a]=RESP[t.v<0?'sai':'ent'][t.dr.o],{n:nota,f}=t.dr;for(const x of gs.find(l=>l.includes(t))){x.r={o:n,n:nota,f};x.a=a;delete x.dr}}
 save();draw();scrollTo(0,0);toast(`${pl(ok.length,'resposta enviada','respostas enviadas')} ao contador.`,1)});
// Divisão: t.sp é o rascunho em edição; t.p são as partes confirmadas [conta, valor].
const partes=t=>t.p||[[t.a,Math.abs(t.v)]];
const contas=t=>partes(t).map(([a,v])=>`${a} ${AC[a]}${t.p?`: ${brl(v)}`:''}`);
const cents=s=>{const n=/^\s*(\d{1,3}(\.\d{3})+|\d+)([,.]\d{1,2})?\s*$/.test(s)?num(/,/.test(s)||/\.\d{3}(\.|$)/.test(s.trim())?s.replace(/\./g,''):s):NaN;return Math.round(n*100)};
const resto=t=>Math.round(Math.abs(t.v)*100)-t.sp.reduce((s,p)=>s+(cents(p.v)||0),0);
const falta=t=>{const f=resto(t);return f?`${f>0?'Faltam':'Passou'} ${brl(f/100)}`:'Soma certa'};
const dividir=t=>`${t.sp.map((p,k)=>`<div class="parte"><select id="p${t.i}-${k}" name="conta" autocomplete="off" aria-label="Conta da parte ${k+1}" data-pa="${t.i}-${k}">${opts(p.a)}</select><input type="text" id="v${t.i}-${k}" name="valor" inputmode="decimal" autocomplete="off" aria-label="Valor da parte ${k+1}" placeholder="0,00" data-pv="${t.i}-${k}" value="${esc(p.v)}">${t.sp.length>2?`<button class="txt" data-a="menos" data-t="${t.i}" data-k="${k}">Tirar<span class="sr"> parte ${k+1}</span></button>`:''}</div>`).join('')}<div class="row sp"><button class="txt" data-a="mais" data-t="${t.i}">Mais uma parte</button><span id="falta${t.i}" aria-live="polite">${falta(t)}</span></div>`;
const resposta=t=>t.r?`${t.r.o}${t.r.n?`: “${t.r.n}”`:''}${t.r.f?`. Recibo: ${t.r.f}`:''}`:'';

function revisao(c){const q=asks(c);
 if(!c.tx.length)return `<div class="zone"><h2>Ainda não há extrato</h2><p>Abra um arquivo OFX em Documentos para começar.</p><div><a class="btn pri" href="#c${c.id}-documentos">Ir para documentos</a></div></div>`;
 return `<section><h2>${q.length?`${pl(q.length,'dúvida','dúvidas')} para decidir`:'Tudo decidido'}</h2>${q.length?`<p class="mute" style="margin:8px 0 18px">Sua resposta vale também para os próximos lançamentos iguais deste cliente.</p>`:`<p style="margin-block:12px"><a class="btn pri" href="#c${c.id}-exportar">Ir para exportação</a></p>`}
 ${semPista(c).length?`<details class="zone"><summary>Perguntar ao cliente sobre ${pl(semPista(c).length,'lançamento sem pista','lançamentos sem pista')}</summary><textarea id="perg" aria-label="Pergunta ao cliente">${esc(pergunta(c))}</textarea><div><button class="pri" data-a="copyperg">Copiar pergunta</button> <a class="btn" href="#r${c.id}">Ver a tela do cliente</a></div><p class="small mute" style="margin-top:12px">Na versão real, a mensagem levaria um link para essa tela.</p></details>`:''}
 ${q.map(t=>{const sai=t.v<0,val=`<b>${brl(t.v)}</b>`,
  escolha=t.sp?`<span class="lado">${sai?'Débito':'Crédito'}</span>${dividir(t)}<span class="erro warn" id="e${t.i}" role="alert"></span>`:`<label for="s${t.i}">${sai?'Débito':'Crédito'}</label><select id="s${t.i}" name="conta" autocomplete="off" data-t="${t.i}" aria-describedby="e${t.i}">${opts(t.a)}</select>${val}<span class="erro warn" id="e${t.i}" role="alert"></span>`,
  banco=`<span class="lado">${sai?'Crédito':'Débito'}</span><span class="fixo">${BANK} Banco conta movimento</span>${val}`;
  return `<article class="ask"><div class="oq"><h3>${esc(t.m)}</h3><div class="mute">${esc(t.d)}, ${sai?'saída':'entrada'}</div>${t.r?`<p class="dec"><b>O cliente respondeu:</b> ${esc(resposta(t))}</p>`:`<p>${esc(t.w)}</p>`}</div>
  <div class="razonete${t.sp?' div':''}"><div>${sai?escolha:banco}</div><div>${sai?banco:escolha}</div></div>
  <div class="acoes"><button class="pri" data-a="ok" data-t="${t.i}">Confirmar</button><button data-a="split" data-t="${t.i}">${t.sp?'Não dividir':'Dividir'}</button><button data-a="out" data-t="${t.i}">Descartar</button></div></article>`}).join('')}</section>
 <section class="st"><div class="row sp"><h2>Já classificados</h2><div style="flex:0 1 300px"><input type="search" id="q" name="busca" autocomplete="off" placeholder="Ex.: energia…" aria-label="Buscar lançamento"></div></div><div id="done">${done(c,'')}</div></section>`}
function done(c,q){q=q.toLowerCase();const l=c.tx.filter(t=>t.s!=='ask'&&(t.m+' '+(t.s==='out'?'':contas(t).join(' '))).toLowerCase().includes(q));
 return l.length?`<table class="stack zebra"><thead><tr><th>Data</th><th>Descrição</th><th>Conta</th><th class="r">Valor</th><th></th></tr></thead><tbody>${l.map(t=>`<tr><td data-l="Data">${esc(t.d)}</td><td data-l="Descrição">${esc(t.m)}<div class="small mute">${esc(t.w)}</div></td><td data-l="Conta">${t.s==='out'?'Descartado':contas(t).map(esc).join('<br>')}</td><td data-l="Valor" class="r">${t.v<0?'−':'+'} ${brl(t.v)}</td><td data-l="Mudar"><button class="txt" data-a="re" data-t="${t.i}">Rever</button></td></tr>`).join('')}</tbody></table>`:'<p class="mute">Nenhum lançamento encontrado.</p>'}

const cel=s=>String(s).replace(/[;"\r\n]+/g,' ').replace(/^[=+\-@\s]+/,'');
const csv=c=>['Data;ContaDebito;ContaCredito;Valor;Historico',...live(c).flatMap(t=>partes(t).map(([a,v])=>[t.d,t.v<0?a:BANK,t.v<0?BANK:a,v.toFixed(2).replace('.',','),cel(t.m)].join(';')))].join('\r\n');
const fname=c=>'lancamentos-'+c.n.toLowerCase().normalize('NFD').replace(/[^a-z ]/g,'').replace(/ +/g,'-')+'-'+live(c)[0].d.slice(3).split('/').reverse().join('-')+'.csv';
let dl=null;
function exportar(c){const q=asks(c).length,l=live(c),f=miss(c);
 if(!l.length)return `<div class="zone"><h2>Nada para exportar ainda</h2><p>Primeiro leia o extrato do cliente.</p><div><a class="btn pri" href="#c${c.id}-documentos">Ir para documentos</a></div></div>`;
 if(q)return `<div class="zone"><h2>${pl(q,'dúvida impede','dúvidas impedem')} a exportação</h2><p>O arquivo só sai quando todo lançamento tem conta definida.</p><div><a class="btn pri" href="#c${c.id}-revisao">Decidir agora</a></div></div>`;
 return `<div class="two"><section class="st"><h2>${pl(l.length,'lançamento pronto','lançamentos prontos')}</h2><p>${brl(l.filter(t=>t.v>0).reduce((s,t)=>s+t.v,0))} em entradas e ${brl(l.filter(t=>t.v<0).reduce((s,t)=>s+t.v,0))} em saídas, contra a conta ${BANK} Banco conta movimento.${l.some(t=>t.p)?` Com as divisões, o arquivo tem ${l.reduce((s,t)=>s+partes(t).length,0)} linhas.`:''}</p>${f.length?`<p class="warn">Atenção: ainda falta ${esc(f.map(d=>d.n.toLowerCase()).join(', '))}.</p>`:''}<div class="row">${dl?'<button class="pri" data-a="save">Baixar CSV</button>':''}<button class="${dl?'':'pri'}" data-a="copycsv">Copiar CSV</button></div></section>
 <section class="zone"><h2>Para entrar no Questor</h2><p>O Questor lê o CSV junto com um arquivo de layout .NLI. A ordem das colunas abaixo é uma proposta e precisa ser acertada com esse layout antes do uso real. Os códigos de conta também são fictícios.</p></section></div><pre tabindex="0">${esc(csv(c))}</pre>`}

const T={documentos,revisao,exportar};let cur=null;
function draw(){const rc=location.hash.match(/^#r(\d)$/),cr=rc&&S.find(x=>x.id==rc[1]);if(cr){cur=cr;app.innerHTML=cliente(cr);return}
 const m=location.hash.match(/^#c(\d)-(\w+)$/),c=m&&S.find(x=>x.id==m[1]),t=c&&T[m[2]]?m[2]:null;cur=t?c:null;
 app.innerHTML=t?`<div class="st"><a class="volta" href="#painel">Todos os clientes</a><h1>${esc(c.n)}</h1></div><nav class="tabs" aria-label="Etapas">${[['documentos','Documentos',miss(c).length],['revisao','Revisão',asks(c).length],['exportar','Exportar',0]].map(([k,n,x])=>`<a href="#c${c.id}-${k}" ${k===t?'aria-current="page"':''}>${n}${x?` (${x})`:''}</a>`).join('')}</nav>${T[t](c)}`:painel()}

const num=s=>{s=s.trim();if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');return parseFloat(s)};
function readOfx(txt){return txt.split(/<STMTTRN>/i).slice(1).map(b=>{const g=k=>(b.match(new RegExp('<'+k+'>([^<\\r\\n]*)','i'))||[,''])[1].trim();const d=g('DTPOSTED');
 return{d:`${d.slice(6,8)}/${d.slice(4,6)}/${d.slice(0,4)}`,m:(g('MEMO')||g('NAME')||'SEM DESCRICAO').replace(/&amp;/g,'&'),v:num(g('TRNAMT')),f:g('FITID')}}).filter(t=>t.v&&/^\d\d\/\d\d\/\d{4}$/.test(t.d))}
function load(c,all,real){const seen=new Set(c.tx.filter(t=>t.f).map(t=>t.f+t.d+t.v)),list=all.filter(t=>!t.f||!seen.has(t.f+t.d+t.v));
 if(!all.length)return toast('Nenhum lançamento encontrado. Confira se o arquivo é OFX.');
 if(!list.length)return toast('Este extrato já foi lido. Nada foi duplicado.');
 mark();if(real&&!c.real){c.real=true;c.tx=[];c.rules={}}list.forEach(t=>{if(real)t.real=true});add(c,list);const e=c.docs.find(d=>d.n==='Extrato bancário');if(e)e.ok=true;
 const n=list.filter(t=>t.s==='auto').length;save();location.hash=`c${c.id}-revisao`;draw();toast(`${pl(list.length,'lançamento lido','lançamentos lidos')}, ${n} já ${n===1?'classificado':'classificados'}.`,1)}
// Lê o texto copiado de um extrato em PDF: data, descrição, valor e, se houver, saldo na mesma linha.
// O sinal vem de "-", "D" ou "C". Sem marca, é deduzido pelo saldo; se não der, a linha fica para conferência.
const MOEDA=/([-+−]\s?)?(?:R\$\s?)?([-−])?(\d{1,3}(?:\.\d{3})+|\d+),(\d{2})(?!\d)(?:\s?([DC])\b|\s?([-−])(?=\s|$))?/g;
function lerTexto(txt){const list=[],ruins=[];let ini=null,fim=null,ant=null;
 const cent=m=>{const n=+(m[3].replace(/\./g,'')+m[4]),neg=/[-−]/.test((m[1]||'')+(m[2]||'')+(m[6]||''))||m[5]==='D',pos=/\+/.test(m[1]||'')||m[5]==='C';return{n:neg?-n:n,marca:neg||pos}};
 const ano=(txt.match(/\b\d{2}\/\d{2}\/(20\d{2})\b/)||[,'2026'])[1];
 for(const l of txt.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){
  const ms=[...l.matchAll(MOEDA)];if(!ms.length){if(/^\d{2}\/\d{2}/.test(l))ruins.push(l);continue}
  const v=ms.map(cent);
  if(/\bSALDO\b/i.test(l)){const s=v[v.length-1].n;if(ini===null&&!list.length)ini=s;else fim=s;ant=s;continue}
  const d=l.match(/^(\d{2})\/(\d{2})(?:\/(\d{4}|\d{2}))?\b/);
  if(!d||+d[1]>31||+d[2]>12){ruins.push(l);continue}
  const desc=l.slice(d[0].length,ms[0].index).replace(/\s+/g,' ').trim();let x=v[0].n;const s=v.length>1?v[v.length-1].n:null;
  if(!v[0].marca){if(s!==null&&ant!==null&&Math.abs(s-ant)===Math.abs(x))x=s-ant;else{ruins.push(l);if(s!==null)ant=fim=s;continue}}
  if(!desc||!x){ruins.push(l);continue}
  if(s!==null)ant=fim=s;else if(ant!==null)ant+=x;
  list.push({d:`${d[1]}/${d[2]}/${d[3]?(d[3].length===2?'20'+d[3]:d[3]):ano}`,m:desc,v:x/100})}
 const soma=list.reduce((a,t)=>a+Math.round(t.v*100),0);
 return{list,ruins,ini,fim,dif:ini!==null&&fim!==null?fim-ini-soma:null}}
const EXEMPLO=`25/11/2026 SALDO ANTERIOR 5.210,40
25/11/2026 PIX RECEBIDO VENDAS 1.840,00 C 7.050,40
26/11/2026 MOINHO SERRA DISTRIB 3.980,25 D 3.070,15
27/11/2026 PIX M SOUZA 900,00 D 2.170,15
30/11/2026 CREDITO CARTAO 6.720,80 C 8.890,95
SALDO FINAL 8.890,95`;
let lido=null;
const sinal=n=>(n<0?'− ':'')+brl(n/100);
function previa(){const{list,ruins,ini,fim,dif}=lido;
 const s=dif===null?'<p>Não encontrei saldo inicial e final no texto, então confira os valores antes de adicionar.</p>'
  :dif?`<p class="warn"><b>O saldo não bate.</b> Diferença de ${sinal(dif)}. Pode faltar uma linha ou haver valor lido errado.</p>`
  :`<p><b>O saldo bate.</b> Começa em ${sinal(ini)} e termina em ${sinal(fim)}.</p>`;
 return `<h3>${pl(list.length,'lançamento lido','lançamentos lidos')}</h3>${list.length?s:'<p>Cada linha precisa ter data, descrição e valor, como no exemplo.</p>'}
 ${ruins.length?`<p class="warn">${pl(ruins.length,'linha não foi entendida e ficou','linhas não foram entendidas e ficaram')} de fora:</p><ul>${ruins.slice(0,8).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${ruins.length>8?`<p>E mais ${ruins.length-8}.</p>`:''}`:''}
 ${list.length?`<table class="previa"><thead><tr><th>Data</th><th>Descrição</th><th class="r">Valor</th></tr></thead><tbody>${list.map(t=>`<tr><td>${esc(t.d)}</td><td>${esc(t.m)}</td><td class="r">${t.v<0?'−':'+'} ${brl(t.v)}</td></tr>`).join('')}</tbody></table><div><button class="pri" data-a="addtxt">Adicionar ${pl(list.length,'lançamento','lançamentos')}</button></div>`:''}`}
const DEMO=[['20261127','FIBRA TELECOM',-199.9],['20261127','PIX RECEBIDO VENDAS',1420],['20261130','PAPELARIA CENTRAL',-86.3],['20261130','RENDIMENTO APLICACAO',12.71],['20261130','TARIFA PACOTE',-79.9]].map(([d,m,v],i)=>`<STMTTRN><DTPOSTED>${d}<TRNAMT>${v}<FITID>EX${i}<MEMO>${m}</STMTTRN>`).join('\n');
const copy=async s=>{try{await navigator.clipboard.writeText(s);toast('Copiado.')}catch{toast('O navegador não deixou copiar. Selecione o texto e copie.')}};

document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,c=cur,t=c&&c.tx.find(x=>x.i==b.dataset.t);
 if(a==='pular')return app.focus();
 if(a==='undo'){if(undo.length){S=JSON.parse(undo.pop());save();draw()}$('#toast').hidden=true;return}
 if(a==='reset'){mark();uid=0;S=seed();save();draw();return toast('Exemplo reiniciado.',1)}
 if(a==='doc'){mark();const d=c.docs[b.dataset.i];d.ok=!d.ok;save();draw();return toast(d.ok?`${d.n}: recebido.`:`${d.n}: faltando.`,1)}
 if(a==='copymsg')return copy($('#msg').value);
 if(a==='copyperg')return copy($('#perg').value);
 if(a==='extxt'){$('#colar').value=EXEMPLO}
 if(a==='extxt'||a==='lertxt'){lido=lerTexto($('#colar').value);lido.real=$('#colar').value.trim()!==EXEMPLO;$('#previa').innerHTML=previa();return}
 if(a==='addtxt')return load(c,lido.list,lido.real);
 if(a==='copycsv')return copy(csv(c));
 if(a==='save'){try{await dl.save({filename:fname(c),data:csv(c)})}catch{toast('O arquivo não foi baixado. Use Copiar CSV.')}return}
 if(a==='demo')return load(c,readOfx(DEMO),false);
 if(a==='split'){mark();if(t.sp)delete t.sp;else t.sp=[{a:t.a||'',v:''},{a:'',v:''}];save();draw();return $(t.sp?`#p${t.i}-0`:'#s'+t.i).focus({preventScroll:true})}
 if(a==='mais'||a==='menos'){mark();if(a==='mais'){const f=resto(t);t.sp.push({a:'',v:f>0?(f/100).toFixed(2).replace('.',','):''})}else t.sp.splice(b.dataset.k,1);save();draw();return $(`#p${t.i}-${a==='mais'?t.sp.length-1:0}`).focus({preventScroll:true})}
 if(a==='ok'&&t.sp){const k=t.sp.findIndex(p=>!p.a||!(cents(p.v)>0)),f=resto(t),er=$('#e'+t.i);
  if(k>=0){er.textContent=t.sp[k].a?'Informe o valor, como 50,00.':'Escolha a conta desta parte.';return $(`#${t.sp[k].a?'v':'p'}${t.i}-${k}`).focus()}
  if(f){er.textContent=`As partes precisam somar ${brl(t.v)}. ${falta(t)}.`;return $(`#v${t.i}-${t.sp.length-1}`).focus()}
  mark();t.p=t.sp.map(p=>[+p.a,cents(p.v)/100]);delete t.sp;t.a='';t.s='ok';t.w=`Dividido por você em ${t.p.length} partes.${t.r?` O cliente respondeu: ${resposta(t)}`:''}`;save();draw();return toast('Divisão confirmada.',1)}
 if(a==='re'){mark();if(t.p){t.sp=t.p.map(([a,v])=>({a,v:v.toFixed(2).replace('.',',')}));delete t.p}t.s='ask';t.w='Você pediu para rever este lançamento.';save();draw();return toast('Voltou para a lista de dúvidas.',1)}
 if(a==='out'){mark();delete t.sp;t.s='out';t.w='Descartado por você. Não vai para o arquivo.';save();draw();return toast('Lançamento descartado.',1)}
 if(a==='ok'){const v=+$('#s'+t.i).value;if(!v){const x=$('#s'+t.i);x.setAttribute('aria-invalid','true');$('#e'+t.i).textContent='Escolha a conta para confirmar.';x.focus();return}
  mark();const k=key(t.m,t.v),r=c.rules[k],fresh=!r;t.a=v;t.s='ok';t.w=t.r?`Decidido por você. O cliente respondeu: ${resposta(t)}`:'Decidido por você.';
  c.rules[k]=[v,(r&&r[0]===v?r[1]:0)+1,r&&r[0]===v?r[2]:Math.abs(t.v)];let n=0;
  if(fresh)for(const o of asks(c))if(key(o.m,o.v)===k){const z=classify(c,o);if(z.s==='auto'){o.a=v;o.s='ok';o.w='Mesma decisão que você tomou em outro igual.';n++}}
  save();draw();toast(n?`Confirmado, e aplicado a mais ${n} igual${n>1?'is':''}.`:'Confirmado.',1);const f=app.querySelector('.ask select');if(f)f.focus({preventScroll:true})}
});
document.addEventListener('change',async e=>{if(e.target.dataset.pa){const[i,k]=e.target.dataset.pa.split('-');cur.tx.find(x=>x.i==i).sp[k].a=+e.target.value||'';$('#e'+i).textContent='';return save()}
 const fs=e.target.closest('fieldset[data-g]');if(fs){const t=rascunho(fs);$('#eresp').textContent='';if(e.target.type==='file'){fs.querySelector('.anexo span').textContent=t.dr.f;fs.querySelector('.anexo label').textContent='Trocar recibo'}return}
 if(e.target.dataset.t){const t=cur.tx.find(x=>x.i==e.target.dataset.t);t.a=+e.target.value||'';e.target.removeAttribute('aria-invalid');$('#e'+t.i).textContent='';save()}
 if(e.target.id==='ofx'&&e.target.files[0]){const c=cur,b=await e.target.files[0].arrayBuffer();let s;try{s=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{s=new TextDecoder('windows-1252').decode(b)}load(c,readOfx(s),true)}});
document.addEventListener('input',e=>{if(e.target.id==='min'){const v=+e.target.value;if(v>0&&v<=60){minutos=v;try{localStorage.setItem('confere-min',v)}catch{}$('#ganho').textContent=tempo($('#ganho').dataset.n)}return}
 if(e.target.dataset.pv){const[i,k]=e.target.dataset.pv.split('-'),t=cur.tx.find(x=>x.i==i);t.sp[k].v=e.target.value;$('#e'+i).textContent='';$('#falta'+i).textContent=falta(t);save();return}
 if(e.target.id==='q')$('#done').innerHTML=done(cur,e.target.value)});
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});
draw();
// Download: usa o recurso do visualizador quando existir; em um site comum, o do navegador.
const nativo={save({filename,data}){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}};
(async()=>{try{dl=window.claude?.use?await window.claude.use('downloads'):nativo;if(dl&&/exportar$/.test(location.hash))draw()}catch{}})();
