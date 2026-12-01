// Material de execução fora do site: só texto e arquivos; não interpreta o código do usuário.
const orientacaoExt={
    portugol:{como:'No Studio, abra o .por e execute. No Webstudio, clique em Abrir arquivo, escolha o .por e depois Executar.',comando:'',stdin:'No Webstudio, espere o primeiro menu e cole a entrada na área Saída. Se estiver digitando, confirme cada linha com Enter.',limite:'Dialeto do Portugol Studio, com programa { } e funcao inicio(). VisuAlg tem outra gramática: renomear o arquivo para .alg não o converte.'},
    c:{como:'Selecione C com console (C99 ou posterior; C11 recomendado). Se o site oferecer main.c, substitua o exemplo inteiro pelo fonte. No terminal, na pasta do arquivo:',comando:'gcc -std=c11 pista_certa.c -o pista_certa',stdin:'Em editor online, cole os números em Entrada / stdin e execute. Em um terminal, depois de compilar, rode ./pista_certa (ou pista_certa.exe no Windows).',limite:'O programa usa a biblioteca padrão de C e sintaxe de C99. Acentos requerem UTF-8. A versão MinGW foi executada sob Wine; não houve ensaio em MSVC, Windows ou macOS nativos.'},
    python:{como:'Selecione Python 3 com f-strings (3.6+). Cole o programa completo em main.py ou abra o .py do kit. Não precisa de pip. No terminal, na pasta do arquivo:',comando:'python3 pista_certa.py',stdin:'Em editor online, informe a entrada em stdin antes de executar. No terminal, use python3 pista_certa.py (no Windows, py -3 pista_certa.py) e responda um valor por linha.',limite:'Não é Python 2. O arquivo entregue usa apenas recursos embutidos, incluindo f-strings. O mínimo sintático não significa que todas as versões ou serviços foram ensaiados.'}
};
function limparResultadoExt(){ $('#ext-real').value=''; $('#ext-veredito').textContent=''; delete $('#ext-veredito').dataset.situacao; }
function renderExterno(mudou=true){
    const k=$('#ext-lang').value, ext=EXT[k], nome='pista_certa.'+ext, caso=D.basicos[$('#ext-caso').value], guia=orientacaoExt[k];
    $('#ext-como').textContent=guia.como; $('#ext-comando').textContent=guia.comando; $('#ext-comando').hidden=!guia.comando; $('#ext-webstudio').hidden=k!=='portugol';
    $('#ext-fonte-texto').textContent=D.codigos[k]; $('#ext-fonte').textContent='Baixar .'+ext+' ↓'; baixar('#ext-fonte',nome,D.codigos[k]);
    $('#ext-entrada').textContent=caso.entrada.trimEnd(); $('#ext-esperado').textContent=caso.esperado.join('\n');
    baixar('#ext-in',caso.arquivo+'.txt',caso.entrada); baixar('#ext-out','saida_'+caso.arquivo+'.txt',caso.logs[k]);
    $('#ext-stdin').textContent=guia.stdin; $('#ext-limite').textContent=guia.limite;
    $('#ext-ambientes').replaceChildren(...D.portabilidade.filter(x=>x.linguagem===k).map(x=>el('li','',x.ambiente+' · '+x.alvo)));
    $('#ext-copy-msg').textContent=''; $('#ext-in-msg').textContent='';
    if(mudou)limparResultadoExt();
}
async function copiarExterno(texto,mensagem,id){
    const status=$(id);status.textContent='';
    try{if(!navigator.clipboard || !navigator.clipboard.writeText)throw new Error('sem permissão');await navigator.clipboard.writeText(texto);status.textContent=mensagem;}
    catch(_){const dlg=$('#ext-manual'),area=$('#ext-manual-txt');area.value=texto;if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');area.focus();area.select();status.textContent='Use a seleção manual ou baixe o arquivo.';}
}
function compararExterno(valor,caso,k){
    const linhas=s=>s.replace(/\r\n/g,'\n').replace(/\n+$/,'').split('\n'),ref=linhas(caso.logs[k]);
    if(!valor.trim())return [false,'Cole a saída integral do seu programa antes de comparar.'];
    // Aceita o rodapé conhecido do Webstudio só DEPOIS de comparar integralmente o restante.
    const real=linhas(valor.replace(/\r\n/g,'\n').replace(/\n+Programa finalizado\. Tempo de execução: [^\n]+\n*$/,''));
    const entrada=linhas(caso.entrada),eco=[];let proxima=0;
    for(const linha of ref){eco.push(linha);if(/^(Menu|Tipo|Cor|Local):  /.test(linha))eco.push(entrada[proxima++]);}
    const versoes=proxima===entrada.length?[ref,eco]:[ref];let melhor=-1,alvo=ref;
    for(const seq of versoes){let i=0;while(i<seq.length&&i<real.length&&seq[i]===real[i])i++;
        if(i===seq.length&&i===real.length)return [true,'Confere: '+(seq===eco?'o programa e o eco das entradas correspondem':'a saída corresponde')+' ao registro integral deste caso.'];
        if(i>melhor){melhor=i;alvo=seq;}}
    const tr=s=>s===undefined?'[fim do texto]':s.slice(0,125);
    return [false,`Primeira diferença na linha ${melhor+1}. Esperado: ${tr(alvo[melhor])}\nRecebido: ${tr(real[melhor])}\nConfira a entrada e eventuais avisos extras da sua IDE.`];
}
function iniciarExterno(){
    for(const [id,c] of Object.entries(D.basicos))$('#ext-caso').add(new Option(id+' · '+c.titulo,id));$('#ext-caso').value='T02';
    for(const id of ['#ext-lang','#ext-caso'])$(id).addEventListener('change',()=>renderExterno());
    $('#ext-copiar-codigo').onclick=()=>copiarExterno(D.codigos[$('#ext-lang').value],'Código completo copiado.','#ext-copy-msg');
    $('#ext-copiar-entrada').onclick=()=>copiarExterno(D.basicos[$('#ext-caso').value].entrada,'Entrada copiada, uma resposta por linha.','#ext-in-msg');
    $('#ext-fechar').onclick=()=>{const d=$('#ext-manual');if(typeof d.close==='function')d.close();else d.removeAttribute('open');};
    $('#ext-comparar').onclick=()=>{const[ok,texto]=compararExterno($('#ext-real').value,D.basicos[$('#ext-caso').value],$('#ext-lang').value);const s=$('#ext-veredito');s.textContent=texto;s.dataset.situacao=ok?'ok':'rever';};
    $('#ext-real').addEventListener('input',()=>{$('#ext-veredito').textContent='';delete $('#ext-veredito').dataset.situacao;});
    $('#req-executar').addEventListener('click',()=>{$('#ext-lang').value=$('#req-lang').value;limparResultadoExt();});
}