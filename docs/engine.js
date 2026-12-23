(function(root){
'use strict';
const labels=['FAIL','WARNING','PASS','GO'];
function gate(n){return n<=1500?0:n<=2400?1:n<=2700?2:3}
function evaluate(w,h,critical){
 const a=w.slice(0,6),b=w.slice(6);
 const sum=x=>x.reduce((t,v)=>t+v,0);
 const complete=x=>x.every(v=>v!==null);
 const missing=[...w.map((x,i)=>x===null?'W'+(i+1):null),...h.map((x,i)=>x===null?'H'+(i+1):null)].filter(Boolean);
 const veto=h.flatMap((v,i)=>v===0&&critical[i]?['H'+(i+1)]:[]);
 const low=w.flatMap((v,i)=>v!==null&&v<=1?['W'+(i+1)]:[]);
 const c=sum(h);
 const components=[complete(a)?40*sum(a)/30:null,complete(b)?40*sum(b)/30:null,complete(h)?100*c/30:null];
 const n=missing.length?null:40*sum(a)+40*sum(b)+100*c;
 const base=n===null?null:gate(n);
 const reasons=[];
 let result=base;
 if(veto.length){result=0;reasons.push('Veto crítico confirmado: '+veto.join(', ')+' não atingiu a meta predefinida.')}
 else if(missing.length){result=null;reasons.push('Aguardando avaliação: '+missing.join(', ')+'.')}
 else if(sum(a)===0||sum(b)===0){result=0;reasons.push('Soma zero no bloco W '+(sum(a)===0&&sum(b)===0?'estratégico e no tático':sum(a)===0?'estratégico':'tático')+'.')}
 else {
  if(c<4){result=Math.min(result,1);reasons.push(c+' de 6 metas H atingidas: decisão limitada a WARNING.')}
  else if(c<6){result=Math.min(result,2);reasons.push(c+' de 6 metas H atingidas: decisão limitada a PASS.')}
  if(low.length){result=Math.min(result,2);reasons.push('W com nota 0 ou 1: '+low.join(', ')+'. A decisão não pode ser GO.')}
  if(!reasons.length)reasons.push('Nenhum veto ou limite adicional se aplica.');
 }
 return {status:result===null?'HOLD':labels[result],base:base===null?null:labels[base],score:n===null?null:n/30,components,missing,c,reasons};
}
const api={evaluate,gate};if(typeof module!=='undefined')module.exports=api;else root.HMA=api;
})(globalThis);
