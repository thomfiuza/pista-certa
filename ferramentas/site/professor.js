// O material técnico é consultado sob demanda. Não participa da busca do balcão.
const LINGUAS={portugol:'Portugol Studio',c:'C11',python:'Python 3'}, EXT={portugol:'por',c:'c',python:'py'};
const resumos={T01:'Ao buscar sem nenhum cadastro, o programa deve avisar que o balcão está vazio.',T02:'O casaco não entra na lista de garrafas. A garrafa #2 combina nas duas pistas e vem antes da #1.',T03:'Um item acerta só o tipo; outro acerta cor e local, mas tem tipo diferente. Nenhum deve aparecer.',T04:'Quando dois objetos têm apenas uma pista certa, o menor número de ficha aparece primeiro.',T05:'Cinco entradas inválidas são recusadas antes de concluir o cadastro. Apenas a ficha #1 deve existir.',T06:'A tentativa de cadastrar o 11º objeto é recusada sem apagar o décimo.'};
function preencher(id,op){const s=$(id);for(const [v,t] of Object.entries(op))s.add(new Option(t,v));}
function baixar(id,nome,txt,tipo='text/plain'){const a=$(id);a.download=nome;a.href='data:'+tipo+';charset=utf-8,'+encodeURIComponent(txt);}
function iniciarProfessor(){
    iniciarExterno();
    for(const id of ['#req-lang','#teste-lang','#mat-lang'])preencher(id,LINGUAS);
    D.req.forEach((r,i)=>$('#req-select').add(new Option(r.nome,i)));$('#req-select').value='1';
    for(const [id,c] of Object.entries(D.basicos))$('#teste-select').add(new Option(id+' · '+c.titulo,id));$('#teste-select').value='T02';
    for(const [id,labels] of [['#q-tipo',D.tipos],['#q-cor',D.cores],['#q-local',D.locais]])labels.slice(1).forEach((v,i)=>$(id).add(new Option(v,i+1)));
    for(const id of ['#req-select','#req-lang'])$(id).onchange=renderCodigo;
    for(const id of ['#teste-select','#teste-lang'])$(id).onchange=renderTeste;
    for(const id of ['#lote','#mat-lang','#q-tipo','#q-cor','#q-local'])$(id).onchange=renderMatriz;
    $('#req-caso').addEventListener('click',()=>{$('#teste-select').value=D.req[+$('#req-select').value].caso;$('#teste-lang').value=$('#req-lang').value;});
}
function prepararProfessor(rota){if(rota==='executar')renderExterno(false);if(rota==='codigo')renderCodigo();if(rota==='testes')renderTeste();if(rota==='matriz')renderMatriz();}
function renderCodigo(){const r=D.req[+$('#req-select').value],lang=$('#req-lang').value,nome='pista_certa.'+EXT[lang];$('#req-title').textContent=r.curto;$('#req-intro').textContent=r.ideia;const t=$('#recortes');t.replaceChildren();
    for(const bloco of r.blocos){const d=bloco.registros[lang],box=el('div','codeframe'),cap=el('div','codecap'),a=el('a','','L'+d.ini+'–'+d.fim+' no GitHub ↗');a.href=d.url;a.target='_blank';a.rel='noopener noreferrer';cap.append(el('b','',bloco.nome),a);const pre=el('pre','console dark',d.texto.split('\n').map((s,i)=>String(d.ini+i).padStart(2,' ')+'  '+s).join('\n'));pre.tabIndex=0;box.append(cap,pre);t.append(box);}
    $('#req-caso').textContent='Conferir o teste '+r.caso+' →';$('#fonte-inteiro').textContent=D.codigos[lang];$('#fonte-inteiro').scrollTop=0;$('#fonte-download').textContent='Baixar '+nome+' ↓';baixar('#fonte-download',nome,D.codigos[lang]);
}
function renderTeste(){const id=$('#teste-select').value,k=$('#teste-lang').value,c=D.basicos[id],esp=c.esperado.join('\n'),obs=c.observado[k].join('\n');$('#teste-title').textContent=c.titulo;$('#teste-resumo').textContent=resumos[id];$('#esperado').textContent=esp;$('#obtido').textContent=obs;$('#teste-status').textContent=esp===obs?'✓ Resultado igual ao esperado. As linhas de menus e perguntas foram ocultadas nos dois quadros.':'O resultado diverge do esperado.';
    $('#entrada-caso').textContent=c.entrada.trimEnd();$('#saida-caso').textContent=c.logs[k].trimEnd();for(const sel of ['#entrada-caso','#saida-caso','#esperado','#obtido'])$(sel).scrollTop=0;baixar('#download-in',c.arquivo+'.txt',c.entrada);baixar('#download-out',k+'_'+c.arquivo+'.txt',c.logs[k]);$('#captura').href=D.base+'testes/capturas/'+k+'/'+c.arquivo+'.png';
}
function renderMatriz(){const l=$('#lote').value,k=$('#mat-lang').value,key=['#q-tipo','#q-cor','#q-local'].map(s=>$(s).value).join(''),linhas=D.consultas[k][l][key];const graus=new Map();for(const s of linhas){const m=s.match(/^(FORTE|POSSÍVEL) #(\d+) \| /);if(m)graus.set(+m[2],m[1]);}
    const body=$('#grade tbody');body.replaceChildren();for(let cor=1;cor<=3;cor++){const tr=el('tr'),th=el('th','',D.cores[cor]);th.scope='row';tr.append(th);for(let local=1;local<=3;local++){const id=(cor-1)*3+local,g=graus.get(id),td=el('td',g==='FORTE'?'strong':g?'maybe':'off');td.append(el('span','mat-id','#'+id),el('span','grade-word',g==='FORTE'?'Forte':g?'Possível':'Não exibido'));tr.append(td);}body.append(tr);}
    $('#matrix-obs').textContent=`${graus.size} de 9 fichas exibidas · ${LINGUAS[k]} · lote ${l}.`;$('#mat-log').textContent=linhas.join('\n');baixar('#lote-in','entrada_lote'+l+'.txt',D.entradasLote[l]);baixar('#lote-out',k+'_lote'+l+'.txt',D.stdout[k][l]);if(!$('#comparacoes').hasAttribute('href'))baixar('#comparacoes','comparacoes_pista_certa.csv','\uFEFF'+D.csv,'text/csv');const c=D.contagens[k];$('#mat-totais').textContent=`Resultado da versão ${LINGUAS[k]}: ${c.FORTE} fortes, ${c['POSSÍVEL']} possíveis e ${c['NÃO EXIBIDO']} não exibidos.`;$('#mat-versoes').textContent=Object.values(D.meta).map(x=>x.ambiente).join(' / ')+'.';
}