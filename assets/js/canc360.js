(function(){var $=function(i){return document.getElementById(i)};if(!$('xc-v'))return;var u=null;
function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
document.querySelectorAll('#xc-u button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('#xc-u button').forEach(function(x){x.classList.toggle('on',x===b)});u=b.dataset.v;sim()})});
['xc-v','xc-a'].forEach(function(i){$(i).addEventListener('input',sim)});
$('d-canc').addEventListener('toggle',function(){if(!$('xc-v').value&&window.S&&S.plano){}});
function sim(){var v=parseFloat(String($('xc-v').value).replace(/\./g,'').replace(',','.')),at=$('xc-a').value,r=$('xc-r');
 if(!(v>0)||!at||!u){r.hidden=true;return}
 var hj=new Date(),a=new Date(at+'-01T12:00');var meses=Math.max(1,(hj.getFullYear()-a.getFullYear())*12+(hj.getMonth()-a.getMonth())+1);
 var ciclo=Math.floor((meses-1)/12)+1,mc=meses-(ciclo-1)*12,rest=Math.max(0,12-mc-1);
 var fim=new Date(hj);fim.setDate(fim.getDate()+30);
 var pct=ciclo===1?0.8:0.5,sem=u!=='sim'||rest===0,ac=sem?0:Math.round(rest*v*pct*100)/100;
 var mot=u==='obito'?'falecimento do pet':(u==='nao'?'no ano de contrato o pet usou só consultas, vacinas ou corte de unha':'o aviso termina na renovação do contrato');
 var t='Você está no '+ciclo+'º ano de contrato, mês '+mc+' de 12.\nO plano continua valendo até '+fim.toLocaleDateString('pt-BR')+' (30 dias de aviso), e a mensalidade desse período é cobrada normalmente.\n';
 if(meses===1&&u==='nao')t='Se faz menos de 7 dias que você contratou e o pet não usou o plano, o cancelamento é gratuito.\n'+t;
 t+=sem?'Sem valor de acerto: '+mot+'.':'Acerto do contrato: '+Math.round(pct*100)+'% de '+rest+' mensalidade(s) que faltam para completar o ano × '+brl(v)+' = '+brl(ac)+'.';
 t+='\nPara cancelar, peça pelo app, WhatsApp ou e-mail. Simulação conforme o contrato.';
 r.textContent=t;r.hidden=false}
})();
