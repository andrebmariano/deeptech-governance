'use strict';
const W=[
 ['What? · O quê?','Qual problema ou oportunidade tecnológica o projeto resolve?','Ficha do problema e requisitos do sensor no ambiente industrial.'],
 ['Why? · Por quê?','Por que esta solução vale o esforço e como se diferencia?','Comparação de benefícios com a alternativa hoje usada pelo cliente.'],
 ['Where? · Onde?','Em qual mercado e ambiente de uso? Que exigências externas se aplicam?','Segmento de entrada, condições de instalação e requisitos regulatórios aplicáveis.'],
 ['When? · Quando?','Qual é o horizonte de execução e retorno? Quais são as dependências?','Cronograma com datas de ensaio, demonstração e marcos de retorno.'],
 ['Who? · Quem?','Quem executa, decide e complementa as competências necessárias?','Matriz de responsabilidades entre laboratório, startup e parceiro industrial.'],
 ['Which? · Qual alternativa?','Que rotas tecnológicas foram comparadas e por que uma foi escolhida?','Matriz de alternativas de sensoriamento com custo e desempenho.'],
 ['Whose? · De quem?','De quem são a tecnologia, os dados e os direitos de uso?','Registro de titularidade e condições de licenciamento da universidade.'],
 ['Whom? · Para quem?','Quem usa, compra e adota a solução? Que evidências sustentam isso?','Entrevistas registradas com operadores e compradores do segmento definido.'],
 ['Why else? · Que outros efeitos?','Quais efeitos indiretos, riscos e benefícios devem ser considerados?','Registro de consumo energético, descarte e medidas de mitigação.'],
 ['What level? · Qual maturidade?','Em que nível está a tecnologia e que evidência apoia a avaliação?','Relatórios de bancada e de integração, com lacuna para o próximo marco.'],
 ['Where next? · Para onde depois?','Como o projeto passa do laboratório ao piloto e, depois, à escala?','Plano de transferência com recursos e gargalos para o primeiro lote.'],
 ['Why impact? · Qual impacto?','Qual valor científico, social ou econômico se espera, e para quem?','Linha de base e indicador para testar a redução esperada de desperdício.']
];
const H=[
 ['How? · Como?','O procedimento e os controles acordados foram cumpridos?','Protocolo executado, equipamentos identificados e desvios registrados.'],
 ['How long? · Quanto tempo?','O marco foi entregue dentro do prazo e da tolerância aprovados?','Registro das datas de ensaio comparadas ao cronograma aprovado.'],
 ['How much? · Quanto custa?','Custos e esforço ficaram dentro do limite acordado?','Planilha de gastos e horas da equipe conferida contra o teto do marco.'],
 ['How well? · Com que qualidade?','O resultado atendeu às especificações de desempenho e aceitação?','Relatório com a precisão medida e o limite de aceitação do sensor.'],
 ['How measured? · Como medir?','Os registros obrigatórios e indicadores estão completos e rastreáveis?','Dados brutos, calibração e relatórios ligados às métricas do ensaio.'],
 ['How scaled? · Como escalar?','A evidência de replicação ou preparação para escala atende ao marco?','Plano de lote-piloto e verificação da disponibilidade dos insumos.']
];
const anchors=['Ausência confirmada','Hipótese sem evidência','Plano definido','Evidência inicial','Evidência revisada e suficiente','Critério cumprido; limitações explícitas'];
const hc=['Meta não atingida','Meta atingida'];
const $=id=>document.getElementById(id);
const state={w:Array(12).fill(null),h:Array(6).fill(null),critical:Array(6).fill(false)};
const ui={};
function add(def,i,type) {
 const isH=type==='h', code=type.toUpperCase()+(i+1), levels=isH?hc:anchors;
 const field=document.createElement('article');
 field.className='criterion';
 field.innerHTML=`<div class="criterionHead"><span class="code">${code}</span><h3 id="label-${code}"><label for="range-${code}">${def[0]}</label></h3><output class="value" for="range-${code}">—</output></div>
 <p>${def[1]}</p>
 <input type="range" min="0" max="${levels.length-1}" step="1" value="0" id="range-${code}" aria-describedby="meaning-${code}">
 <div class="range-labels"><span>0 · ${isH?'Não atingida':'Ausência confirmada'}</span><span>${levels.length-1} · ${isH?'Atingida':'Critério cumprido'}</span></div>
 <div class="responseRow"><span id="meaning-${code}">Sem avaliação</span><button class="mark" type="button">Confirmar 0</button></div>
 <details><summary>Exemplo e registro de evidência</summary><p><strong>Exemplo:</strong> ${def[2]}</p><label class="blockLabel">${isH?'Meta, unidade e tolerância':'Critério e evidência mínima para este marco'}<input class="planned" placeholder="Registre o que foi combinado"></label><label class="blockLabel">Fonte, registro ou observação<input class="evidence" placeholder="Ex.: relatório de ensaio, seção 3"></label></details>
 ${isH?'<label class="critical"><input type="checkbox"> Meta crítica definida antes da avaliação</label>':''}`;
 $('panel-'+(isH?2:i<6?0:1)).append(field);
 const range=field.querySelector('[type=range]'), confirm=field.querySelector('.mark'), check=field.querySelector('[type=checkbox]'), meaning=$('meaning-'+code), value=field.querySelector('output');
 ui[code]={field,range,check,planned:field.querySelector('.planned'),evidence:field.querySelector('.evidence')};
 function select(value){state[type][i]=value;sync();render()}
 function sync(){
  const v=state[type][i], unused=v===null;
  range.value=unused?0:v;
  range.setAttribute('aria-valuetext',unused?'Sem avaliação. Use as setas ou confirme zero.':v+' de '+(levels.length-1)+': '+levels[v]);
  value.textContent=unused?'—':v+' / '+(levels.length-1);
  field.classList.toggle('unused',unused);
  meaning.textContent=unused?'Sem avaliação':levels[v];
  confirm.textContent=unused?'Confirmar 0':'Deixar sem avaliação';
  confirm.setAttribute('aria-label',confirm.textContent+' para '+code);
  if(check)check.checked=state.critical[i];
 }
 range.addEventListener('input',()=>select(Number(range.value)));
 range.addEventListener('change',()=>select(Number(range.value)));
 confirm.addEventListener('click',()=>select(state[type][i]===null?Number(range.value):null));
 if(check)check.addEventListener('change',()=>{state.critical[i]=check.checked;render()});
 ui[code].sync=sync;
 sync();
}
W.forEach((v,i)=>add(v,i,'w'));H.forEach((v,i)=>add(v,i,'h'));
const actions={
 HOLD:'Suspenda a decisão e reúna a evidência faltante. Não é uma nota baixa nem uma reprovação.',
 FAIL:'Interrompa o avanço neste marco e trate o impedimento antes de reavaliar.',
 WARNING:'Revise o planejamento ou a execução e corrija as deficiências antes de avançar.',
 PASS:'Continue internamente, condicionado à correção das lacunas e aos requisitos do marco.',
 GO:'Avance para o próximo marco definido e verifique as exigências de transição.'
};
const fmt=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2,minimumFractionDigits:2});
function render(){
 const r=HMA.evaluate(state.w,state.h,state.critical);
 $('score').textContent=r.score===null?'—':fmt.format(r.score);
 $('badge').textContent=r.status; $('badge').dataset.status=r.status;
 $('mobile-status').textContent=r.status; $('mobile-score').textContent=r.score===null?'NRF —':fmt.format(r.score)+' / 100';
 $('scorebar').style.width=(r.score??0)+'%';
 $('decision').textContent=actions[r.status];
 $('base').textContent=r.base?'Classificação apenas pela nota: '+r.base+'.':'A nota global só é calculada quando os 18 itens estão avaliados.';
 $('reasons').replaceChildren(...r.reasons.map(t=>Object.assign(document.createElement('div'),{textContent:t})));
 ['strategic','tactical','control'].forEach((id,i)=>{$(id).textContent=(r.components[i]===null?'—':fmt.format(r.components[i]))+' / '+(i===2?20:40)});
 $('progress').value=18-r.missing.length;
 $('progress-label').textContent=(18-r.missing.length)+' de 18 itens avaliados';
 return r;
}
function tab(n,focus=false){
 for(let i=0;i<3;i++){const b=$('tab-'+i);b.setAttribute('aria-selected',String(i===n));b.tabIndex=i===n?0:-1;$('panel-'+i).hidden=i!==n;}
 if(focus)$('tab-'+n).focus();
}
for(let i=0;i<3;i++){
 $('tab-'+i).onclick=()=>tab(i);
 $('tab-'+i).onkeydown=e=>{const keys={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2};if(e.key in keys){e.preventDefault();tab(keys[e.key],true)}};
}
function populate(mode){
 const dirty=Object.values(ui).some(u=>u.planned.value||u.evidence.value)||['project','milestone','contract'].some(id=>$(id).value)||[...state.w,...state.h].some(v=>v!==null)||state.critical.some(Boolean);
 if(dirty&&mode==='clear'&&!window.confirm('Limpar os dados e pontuações desta avaliação?'))return;
 if(dirty&&mode!=='clear'&&$('project').value!=='Caso fictício · Sensor industrial'&&!window.confirm('Substituir a avaliação atual pelo exemplo fictício?'))return;
 state.w.fill(mode==='clear'?null:5);
 state.h=mode==='clear'?Array(6).fill(null):mode==='warning'?[1,1,0,0,0,0]:Array(6).fill(1);
 state.critical.fill(false);
 for(const u of Object.values(ui)){u.planned.value='';u.evidence.value='';u.sync();}
 $('project').value=mode==='clear'?'':'Caso fictício · Sensor industrial';
 $('milestone').value=mode==='clear'?'':'Demonstrar desempenho em bancada';
 $('contract').value=mode==='clear'?'':'Exercício fictício para testar a regra. Nesta demonstração nenhuma meta H foi classificada como crítica.';
 tab(mode==='clear'?0:2);render();
}
$('exampleA').onclick=()=>populate('warning');$('exampleB').onclick=()=>populate('go');$('reset').onclick=()=>populate('clear');
$('export').onclick=()=>{
 const report={metodo:'HMA 12W6H',versao:'1.0',data:new Date().toISOString(),projeto:$('project').value,marco:$('milestone').value,contrato:$('contract').value,itens:Object.entries(ui).map(([item,u])=>{const h=item[0]==='H',i=Number(item.slice(1))-1;return {item,pontuacao:(h?state.h:state.w)[i],...(h?{metaCritica:state.critical[i]}:{}),criterio:u.planned.value,evidencia:u.evidence.value}}),resultado:render()};
 const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='12w6h-avaliacao.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
render();

const about = $('about-dialog');
$('about-open').addEventListener('click', () => about.showModal());
about.addEventListener('close', () => $('about-open').focus());
