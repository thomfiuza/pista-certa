'use strict';
const $ = s => document.querySelector(s);
const D = JSON.parse($('#dados').textContent);
const nomes = {tipo:['','Garrafa','Casaco','Caderno'],cor:['','Azul','Preta','Verde'],local:['','Biblioteca','Quadra','Laboratório']};
const icons = ['','bottle','coat','book'];
const icon = nome => `<svg class="icon" aria-hidden="true"><use href="#i-${nome}"/></svg>`;
const exemplo = () => [[1,1,2],[1,1,1],[2,1,1]].map(([tipo,cor,local],i)=>({id:i+1,tipo,cor,local}));
let acervo = exemplo(), consulta={tipo:1,cor:1,local:1}, modo='buscar', ext='por', idCaso='T02';
function pontos(o,q){ if(o.tipo!==q.tipo) return 0; return Number(o.cor===q.cor)+Number(o.local===q.local); }
function dica(o,q){return o.cor===q.cor && o.local===q.local ? 'Cor e local coincidem.' : o.cor===q.cor ? 'Só a cor coincide.' : 'Só o local coincide.';}
function render(){
  const ordem = acervo.map(o=>({o,p:pontos(o,consulta)})).filter(x=>x.p>0).sort((a,b)=>b.p-a.p || a.o.id-b.o.id);
  $('#contagem').textContent=`${ordem.length} ${ordem.length===1?'candidato':'candidatos'}`;
  $('#criterios').textContent=`Última busca: ${nomes.tipo[consulta.tipo]} · ${nomes.cor[consulta.cor]} · ${nomes.local[consulta.local]}`;
  $('#resultados').innerHTML=ordem.map(({o,p})=>`<div class="candidate"><span class="item-ico">${icon(icons[o.tipo])}</span><div class="desc"><strong>#${o.id} · ${nomes.tipo[o.tipo]}</strong><small>${nomes.cor[o.cor]} · ${nomes.local[o.local]}</small><small>${dica(o,consulta)}</small></div><span class="stamp ${p===2?'green':'amber'}">${p===2?'Forte':'Possível'}</span></div>`).join('') || `<p class="empty">${acervo.length?'Nenhum candidato encontrado.':'Nenhum objeto cadastrado.'}</p>`;
  $('#rastro').innerHTML=acervo.map(o=>`<tr><th scope="row">#${o.id}</th><td>${o.tipo===consulta.tipo?'Igual':'Diferente'}</td><td>${o.tipo!==consulta.tipo?'—':o.cor===consulta.cor?'Sim':'Não'}</td><td>${o.tipo!==consulta.tipo?'—':o.local===consulta.local?'Sim':'Não'}</td><td>${pontos(o,consulta)}</td></tr>`).join('')||'<tr><td colspan="5">Sem objetos para comparar.</td></tr>';
  $('#capacidade').textContent=`${acervo.length} / 10`;
  $('#fichas').innerHTML=acervo.map(o=>`<span class="ficha"><b>#${o.id}</b>${icon(icons[o.tipo])}${nomes.tipo[o.tipo]} · ${nomes.cor[o.cor]} · ${nomes.local[o.local]}</span>`).join('')||'<span class="helper">A portaria está vazia. Use Cadastrar para adicionar o primeiro objeto.</span>';
}
function trocarModo(n){modo=n;$('#modo-buscar').setAttribute('aria-pressed',n==='buscar');$('#modo-cadastrar').setAttribute('aria-pressed',n==='cadastrar');$('#acao').textContent=n==='buscar'?'Consultar pistas':'Cadastrar objeto';$('#form-hint').textContent=n==='buscar'?'Informe o que a pessoa lembra do objeto.':'Informe as características do objeto encontrado.';$('#aviso').textContent='';}
$('#modo-buscar').onclick=()=>trocarModo('buscar');$('#modo-cadastrar').onclick=()=>trocarModo('cadastrar');
$('#atendimento').onsubmit=e=>{e.preventDefault();const q={tipo:+$('#tipo').value,cor:+$('#cor').value,local:+$('#local').value};if(modo==='buscar'){consulta=q;render();$('#aviso').textContent='Consulta atualizada.';}else if(acervo.length>=10){$('#aviso').textContent='Cadastro cheio. Limite: 10 objetos.';}else{acervo.push({id:acervo.length+1,...q});render();$('#aviso').textContent=`Objeto cadastrado: #${acervo.length}.`;}};
function reiniciar(vazio){acervo=vazio?[]:exemplo();consulta={tipo:1,cor:1,local:1};for(const campo of ['tipo','cor','local']) $('#'+campo).value='1';trocarModo('buscar');render();$('#aviso').textContent=vazio?'Sessão reiniciada sem objetos.':'Caso T02 restaurado.';}
$('#restaurar').onclick=()=>reiniciar(false);$('#esvaziar').onclick=()=>reiniciar(true);
const ambiente={por:'Abra o .por no Portugol Studio e clique em Executar.',c:'Compile: gcc -std=c11 pista_certa.c -o pista_certa',py:'Execute: python3 pista_certa.py (no Windows, py -3 pista_certa.py).'};
function renderCodigo(){const full=$('#completo').checked, arq=`pista_certa.${ext}`;$('#fonte').textContent=full?D.codigos[ext]:D.funcoes[ext];$('#fonte').scrollTop=0;$('#codefile').textContent=arq;$('#code-view').textContent=full?'Arquivo completo':'Função pontuar';$('#como').textContent=ambiente[ext];const baixar=$('#baixar-fonte');baixar.download=arq;baixar.href='data:text/plain;charset=utf-8,'+encodeURIComponent(D.codigos[ext]);baixar.innerHTML=`Baixar .${ext} ${icon('down')}`;document.querySelectorAll('[data-ext]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ext===ext));}
$('#linguagens').onclick=e=>{const b=e.target.closest('[data-ext]');if(b){ext=b.dataset.ext;renderCodigo();}};$('#completo').onchange=renderCodigo;
const casosInfo={
 T01:['Cadastro vazio','O atendimento distingue uma portaria vazia de uma consulta em que nenhum objeto combina. Aqui não há nada para comparar.'],
 T02:['Prioridade e tipo','O casaco #3 é azul e veio da biblioteca, mas não é uma garrafa. A garrafa #2 aparece antes da #1 porque coincide nas duas pistas.'],
 T03:['Nenhum candidato','Uma garrafa coincide só no tipo. Um casaco coincide na cor e no local, mas falha no tipo. Nenhum deve aparecer na lista.'],
 T04:['Empate entre pistas','Uma garrafa coincide só no local; a outra, só na cor. Ambas valem um ponto, e #1 sai antes de #2 pela ordem de cadastro.'],
 T05:['Entrada inválida','Cinco tentativas inválidas são recusadas no campo atual. Depois da correção, há um único objeto cadastrado e ele pode ser encontrado.'],
 T06:['Capacidade máxima','O 11º cadastro é recusado. Uma busca posterior ainda encontra o caderno #10, sem sobrescrever o último objeto.']
};
$('#casos').innerHTML=Object.entries(casosInfo).map(([id,[nome]])=>`<button class="case" data-caso="${id}" aria-pressed="false"><span>${id}</span>${nome}</button>`).join('');
function renderTeste(){const caso=D.casos[idCaso], lang=$('#test-lang').value;$('#test-id').textContent='CASO / '+idCaso;$('#test-titulo').textContent=casosInfo[idCaso][0];$('#test-explica').textContent=casosInfo[idCaso][1];const bruto=caso.saida[lang].trimEnd();$('#test-out').textContent=$('#test-full').checked?bruto:bruto.split('\n').filter(l=>! /^(PISTA CERTA|Menu:|Tipo:|Cor:|Local:|Objeto cadastrado:|Triagem encerrada\.)/.test(l)).join('\n');$('#test-in').textContent=caso.entrada.trimEnd();$('#test-out').scrollTop=0;document.querySelectorAll('[data-caso]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.caso===idCaso));}
$('#casos').onclick=e=>{const b=e.target.closest('[data-caso]');if(b){idCaso=b.dataset.caso;renderTeste();}};$('#test-lang').onchange=renderTeste;$('#test-full').onchange=renderTeste;
render();renderCodigo();renderTeste();
