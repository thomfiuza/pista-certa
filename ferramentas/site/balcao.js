'use strict';
// A interface é demonstrativa. Os três fontes acadêmicos e seus registros de console são independentes.
const D = JSON.parse(document.getElementById('dados').textContent);
const $ = s => document.querySelector(s);
const el = (tag, classe='', texto='') => {const z=document.createElement(tag);if(classe)z.className=classe;if(texto!=='')z.textContent=texto;return z;};
function icone(nome,classe='ico') {const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),u=document.createElementNS(ns,'use');s.setAttribute('class',classe);s.setAttribute('aria-hidden','true');u.setAttribute('href','#'+nome);s.append(u);return s;}
function link(texto,rota,classe='button outline'){const a=el('a',classe,texto);a.href='#'+rota;return a;}
const LIMITE=10, CLASSES=['','Possível','Forte'];
const ART=['','art-garrafa','art-casaco','art-caderno'];
function exemplos(){return [[1,1,2],[1,1,1],[2,1,1]].map(([tipo,cor,local],i)=>({id:i+1,tipo,cor,local}));}
const vazio=()=>({tipo:'',cor:'',local:''});
let objetos=exemplos(),consulta=null,ultimo=null,rascunhos={buscar:vazio(),cadastrar:vazio()};
let atual='',formModo='buscar',origemExemplo='inicio',localExemplo=1;
const profRotas=new Set(['professor','codigo','testes','matriz','relatorio','executar']);
const nomesPag={inicio:'Achados e perdidos do campus',buscar:'Procurar objeto',cadastrar:'Cadastrar achado',resultado:'Resultado da busca',exemplo:'Exemplo da garrafa azul',confirmacao:'Cadastro concluído',acervo:'Objetos no balcão',professor:'Para o professor',codigo:'Código e requisitos',testes:'Testes e resultados',matriz:'Verificação complementar',relatorio:'Relatório e ficha',executar:'Executar no meu compilador'};
const aliases={balcao:'inicio',principal:'professor',avaliacao:'professor',requisitos:'codigo',cenarios:'testes',ficha:'relatorio',regra:'exemplo',resultados:'resultado',conteudo:'inicio'};
function resolver(nome){const k=aliases[nome]||nome;return Object.hasOwn(nomesPag,k)?k:document.body.dataset.entrada;}
function navegar(para){const r=resolver(para);if(r==='exemplo' && atual!=='exemplo'){origemExemplo=profRotas.has(atual)?'professor':'inicio';localExemplo=1;}
    // A página continua funcionando em prévias de iframe que não permitem alterar a URL.
    if(location.hash!=='#'+r){try{const u=new URL(location.href);u.hash=r;history.pushState({tela:r},'',u.href);}catch(_){/* a tela ainda muda em memória */}}
    mostrar(r,true);
}
function mostrar(nome,foco){let rota=resolver(nome);if(rota==='resultado'&&!consulta)rota='buscar';if(rota==='confirmacao'&&!ultimo)rota='cadastrar';atual=rota;
    const vista=({buscar:'formulario',cadastrar:'formulario',exemplo:'resultado'})[rota]||rota;
    document.querySelectorAll('[data-view]').forEach(s=>{s.hidden=s.dataset.view!==vista;});
    const prof=profRotas.has(rota);document.body.classList.toggle('teacher',prof);
    for(const [id,ativo] of [['#nav-balcao',!prof],['#nav-prof',prof]]){if(ativo)$(id).setAttribute('aria-current','page');else $(id).removeAttribute('aria-current');}
    document.title='Pista Certa · '+nomesPag[rota];
    if(rota==='inicio')resumoBalcao();
    if(rota==='acervo'){listaAcervo();$('#reset-info').textContent='';}
    if(rota==='buscar'||rota==='cadastrar')prepararFormulario(rota);
    if(rota==='resultado'||rota==='exemplo'){resultado(rota==='exemplo');$('#reason').open=nome==='regra';}
    if(rota==='confirmacao'){ $('#saved-title').textContent='Objeto cadastrado: #'+ultimo.id;$('#recibo').replaceChildren(linhaObjeto(ultimo));}
    if(prof)prepararProfessor(rota);
    if(foco){const h=document.querySelector('[data-view]:not([hidden]) h1');if(h)h.focus({preventScroll:true});window.scrollTo(0,0);}
}
function nomeDoObjeto(o){const cor=(o.tipo===1?['','azul','preta','verde']:['','azul','preto','verde'])[o.cor];return D.tipos[o.tipo]+' '+cor;}
function figura(o){const n=el('span','item-illustration');n.dataset.cor=o.cor;n.append(icone(ART[o.tipo],'art'));return n;}
function linhaObjeto(o){const it=el('div','item'),who=el('div','who'),loc=el('small');loc.append(icone('i-local'),document.createTextNode(D.locais[o.local]));who.append(el('strong','',nomeDoObjeto(o)),loc);it.append(figura(o),who,el('span','id-label','#'+o.id));return it;}
function pintarAcervo(alvo,max){const itens=objetos.slice(0,max);$(alvo).replaceChildren(...itens.map(linhaObjeto));if(!itens.length)$(alvo).append(el('p','message','Ainda não há objetos cadastrados.'));}
function resumoBalcao(){$('#home-count').textContent=objetos.length+(objetos.length===1?' objeto':' objetos');pintarAcervo('#home-items',3);}
function listaAcervo(){$('#acervo-total').textContent=`${objetos.length} de ${LIMITE} fichas ocupadas nesta demonstração.`;pintarAcervo('#acervo-list',LIMITE);}
function prepararFormulario(modo){formModo=modo;const busca=modo==='buscar',bloq=busca?objetos.length===0:objetos.length>=LIMITE;
    $('#form-kicker').textContent=busca?'Perdi um objeto':'Encontrei um objeto';$('#form-title').textContent=busca?'Que objeto você perdeu?':'O que você encontrou?';
    $('#form-lead').textContent=busca?'Escolha o tipo, a cor e o local onde acha que o perdeu. Vamos comparar essas pistas com os objetos do balcão.':'Descreva o achado e onde ele foi encontrado. Uma nova ficha ficará disponível para as buscas nesta página.';
    $('#form-go').textContent=busca?'Procurar objetos':'Cadastrar objeto';$('#form-note').textContent=busca?'As sugestões aparecem na próxima tela.':`${objetos.length} de ${LIMITE} fichas ocupadas.`;
    $('#form-lugar').replaceChildren(el('b','','3.'),document.createTextNode(busca?' Onde perdeu?':' Onde encontrou?'));
    $('#ficha-form').hidden=bloq;$('#form-empty').hidden=!bloq;
    if(bloq){$('#form-empty-title').textContent=busca?'O balcão está vazio':'O balcão está cheio';$('#form-empty-text').textContent=busca?'Cadastre um objeto encontrado antes de procurar. Se quiser, veja um exemplo separado com três fichas.':'O limite da demonstração é de 10 objetos. Nenhuma ficha foi substituída. Você ainda pode consultar os itens.';
      $('#form-empty-links').replaceChildren(...(busca?[link('Cadastrar o primeiro objeto','cadastrar','button action'),link('Ver o exemplo da garrafa','exemplo')]:[link('Ver as 10 fichas','acervo','button action'),link('Procurar um objeto','buscar')]));return;}
    const d=rascunhos[modo];document.querySelectorAll('input[name="tipo"]').forEach(r=>{r.checked=r.value===String(d.tipo);});$('#form-cor').value=d.cor;$('#form-local').value=d.local;
}
function lerFicha(){return {tipo:$('#ficha-form input[name="tipo"]:checked')?.value||'',cor:$('#form-cor').value,local:$('#form-local').value};}
function pontuar(o,q){if(o.tipo!==q.tipo)return 0;return Number(o.cor===q.cor)+Number(o.local===q.local);}
function ordenar(itens,q){const ordem=[];for(const nivel of [2,1])for(const o of itens)if(pontuar(o,q)===nivel)ordem.push([o,nivel]);return ordem;}
function resultado(exemplo){const lista=exemplo?exemplos():objetos,q=exemplo?{tipo:1,cor:1,local:localExemplo}:consulta,sugestoes=ordenar(lista,q);
    $('#result-kicker').textContent=exemplo?'Exemplo guiado · a garrafa azul':'Resultado da busca';$('#result-title').textContent=sugestoes.length===0?'Nenhum objeto combina':sugestoes.length===1?'1 objeto para conferir':`${sugestoes.length} objetos para conferir`;
    $('#result-query').textContent=`Você procura: ${nomeDoObjeto(q)} · ${D.locais[q.local]}.`;
    $('#example-tools').hidden=!exemplo;$('#trocar-local').textContent='Trocar o local para '+D.locais[localExemplo===1?2:1];
    const back=$('#result-back');back.href=exemplo?'#'+origemExemplo:'#buscar';back.textContent=exemplo?(origemExemplo==='professor'?'← Para o professor':'← Voltar ao balcão'):'← Alterar a busca';
    $('#ajustar').textContent=exemplo?'Fazer minha própria busca':'Alterar a busca';const arr=[];
    for(const [o,p] of sugestoes){const box=el('article','result-card'),who=el('div','who');const motivo=p===2?'A cor e o local coincidem.':o.cor===q.cor?'A cor coincide, mas o local é outro.':'O local coincide, mas a cor é outra.';
      who.append(el('strong','',nomeDoObjeto(o)),el('small','',`Ficha #${o.id} · ${D.locais[o.local]}`),el('p','',motivo));box.append(figura(o),who,el('span',`pill ${p===2?'strong':'maybe'}`,CLASSES[p]+(p===2?' · 2 pistas':' · 1 pista')));arr.push(box);}
    if(!arr.length){const z=el('div','emptybox');z.append(el('h2','','Nenhuma sugestão para essas pistas'),el('p','','Tente alterar a cor ou o local. Um objeto de outro tipo nunca aparece na lista.'));arr.push(z);}
    $('#result-list').replaceChildren(...arr);$('#result-note').textContent=sugestoes.length?'O número da ficha indica qual item conferir. Mesmo uma sugestão forte não confirma quem é o dono.':'';
    const body=$('#trace');body.replaceChildren();for(const o of lista){const tr=el('tr'),ok=o.tipo===q.tipo,head=el('th','','#'+o.id);head.scope='row';tr.append(head);for(const t of [ok?'Igual':'Diferente',ok?(o.cor===q.cor?'Sim':'Não'):'—',ok?(o.local===q.local?'Sim':'Não'):'—',String(pontuar(o,q))])tr.append(el('td','',t));body.append(tr);}
}
function enviarFicha(e){e.preventDefault();const modo=formModo;if(atual!==modo)return;if(!$('#ficha-form').reportValidity())return;const d=lerFicha(),q={tipo:+d.tipo,cor:+d.cor,local:+d.local};if(!Object.values(q).every(n=>[1,2,3].includes(n)))return;
    if(modo==='cadastrar'){if(objetos.length>=LIMITE){prepararFormulario(modo);return;}ultimo={id:objetos.length+1,...q};objetos.push(ultimo);rascunhos.cadastrar=vazio();navegar('confirmacao');}
    else{consulta=q;rascunhos.buscar=d;navegar('resultado');}
}
function reiniciar(usarExemplos){objetos=usarExemplos?exemplos():[];consulta=null;ultimo=null;rascunhos={buscar:vazio(),cadastrar:vazio()};listaAcervo();$('#reset-info').textContent=usarExemplos?'Demonstração restaurada com três fichas de exemplo.':'Demonstração reiniciada sem objetos.';}
function iniciar(){iniciarProfessor();$('#ficha-form').addEventListener('change',()=>{rascunhos[formModo]=lerFicha()});$('#ficha-form').addEventListener('submit',enviarFicha);
    $('#trocar-local').onclick=()=>{localExemplo=localExemplo===1?2:1;resultado(true);};$('#ajustar').addEventListener('click',()=>{if(atual==='exemplo')rascunhos.buscar={tipo:'1',cor:'1',local:String(localExemplo)};});
    $('#procurar-este').onclick=()=>{if(!ultimo)return;const {tipo,cor,local}=ultimo;consulta={tipo,cor,local};rascunhos.buscar={...consulta};navegar('resultado');};
    $('#reset-demo').onclick=()=>reiniciar(true);$('#reset-zero').onclick=()=>reiniciar(false);
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();if(a.id==='pular'){document.querySelector('[data-view]:not([hidden]) h1')?.focus();return;}navegar(a.getAttribute('href').slice(1));});
    const sincronizar=()=>mostrar(location.hash.slice(1)||document.body.dataset.entrada,true);
    window.addEventListener('popstate',sincronizar);window.addEventListener('hashchange',sincronizar);
    mostrar(location.hash.slice(1)||document.body.dataset.entrada,false);
}