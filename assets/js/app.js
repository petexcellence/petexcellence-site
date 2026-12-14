const PRICES={ // Anexo II: [porte][faixa] -> preço (tabela de 14/12/2026)
  Blue:{p:[69.90,89.90,109.90],g:[69.90,89.90,109.90]},
  Gold:{p:[89.00,109.00,129.00],g:[109.00,129.00,149.00]},
  Platinum:{p:[109.90,129.90,149.90],g:[129.90,149.90,169.90]},
  Black:{p:[289.90,339.90,399.90],g:[349.90,419.90,489.90]}
};
const INFO={
  Blue:{cb:'Consultas ilimitadas em horário comercial e as vacinas do ano por menos que um café por dia.',tag:'Saúde do dia a dia',items:['Consultas ilimitadas em horário comercial','Vacinas do ano','Medicação ambulatorial','Corte de unha','Mesmo valor para qualquer peso']},
  Gold:{cb:'Tártaro com anestesia e centro cirúrgico no particular: R$ 1.760 (pet até 10 kg). No Gold está incluído, após a carência.',tag:'Prevenção completa',items:['Tudo do Blue','Exames de sangue, urina e fezes','Limpeza de tártaro com anestesia','Internação só junto com o tártaro']},
  Platinum:{cb:'Uma internação de 48 h no particular custa a partir de R$ 1.460; no Platinum ela está incluída, após a carência.',tag:'O mais escolhido',items:['Tudo do Gold','Internação com medicação','Cirurgia eletiva com anestesia','Sedação e aferição de pressão']},
  Black:{cb:'2 diárias de semi-intensivo por ano e reembolso de até R$ 500 por ano em qualquer clínica.',tag:'Cobertura completa',items:['Tudo do Platinum','2 diárias de semi-intensivo por ano','Reembolso de até R$ 500 por ano','Urgência fora do horário sem carência']}
};
const WA='5527981584468';
const AGES=['até 6 anos','de 7 a 11 anos','12 anos ou mais'];
const $=id=>document.getElementById(id);
let state={sp:'Cão',band:0,big:false,pick:null};
const band=()=>state.band;
const bandTxt=['Faixa jovem, até 6 anos e 11 meses','Faixa adulto, de 7 a 11 anos e 11 meses','Faixa sênior, a partir de 12 anos'];
const brl=v=>'R$ '+v.toFixed(2).replace('.',',');
function price(t){const tab=state.big?PRICES[t].g:PRICES[t].p;return tab?tab[state.band]:null}
function recommend(){return state.band===2?'Black':'Platinum'}
function render(){
  const rec=recommend(); if(!state.pick)state.pick=rec;
  const box=$('plans'); box.textContent='';
  ['Blue','Gold','Platinum','Black'].forEach(t=>{
    const v=price(t), el=document.createElement('article'); el.className='plan'+(t===rec?' on':''); el.dataset.tier=t;
    el.innerHTML=(t===rec?'<span class="rec">RECOMENDADO PARA ESTA FAIXA</span>':'')+
      '<div><div class="name"></div><div class="tag"></div></div><div class="price"></div><ul></ul><button type="button" class="pick"></button>';
    el.querySelector('.name').textContent=t; el.querySelector('.tag').textContent=INFO[t].tag;
    el.querySelector('.price').innerHTML=v?'<small>por mês</small><b></b>':'<small>porte acima de 15 kg</small><em>consulte a recepção</em>';
    if(v)el.querySelector('.price b').textContent=brl(v);
    INFO[t].items.forEach(i=>{const li=document.createElement('li');li.textContent=i;el.querySelector('ul').appendChild(li)});
    if(v){const pd=document.createElement('p');pd.className='perday';pd.innerHTML='<b></b> <span></span>';pd.querySelector('b').textContent=brl(v/30)+' por dia.';pd.querySelector('span').textContent=INFO[t].cb;el.insertBefore(pd,el.querySelector('.pick'))}
    const btn=el.querySelector('.pick'); btn.setAttribute('aria-pressed',String(state.pick===t)); btn.textContent=state.pick===t?'Plano escolhido':'Escolher '+t;
    btn.addEventListener('click',()=>{state.pick=t;render();document.getElementById('assinar').scrollIntoView({behavior:'smooth'})});
    box.appendChild(el);
  });
  const v=price(state.pick);
  $('summary').innerHTML='Plano <b></b> para '+(state.sp==='Cão'?'cão':'gato')+', '+AGES[state.band]+', '+(state.big?'acima de 15 kg':'até 15 kg')+(v?': <b></b> por mês.':'.');
  const bs=$('summary').querySelectorAll('b'); bs[0].textContent=state.pick; if(bs[1])bs[1].textContent=brl(v);
}
const RACAS={'Cão':['Sem raça definida (SRD)','Tenho dúvidas','Shih-tzu','Yorkshire','Lhasa apso','Poodle','Spitz alemão','Maltês','Pinscher','Dachshund','Buldogue francês','Pug','Beagle','Border collie','Labrador','Golden retriever','Pastor alemão','Rottweiler','Pit bull','Husky siberiano','Outra'],'Gato':['Sem raça definida (SRD)','Tenho dúvidas','Persa','Siamês','Maine coon','Angorá','Ragdoll','Sphynx','British shorthair','Outra']};
function fillRacas(){const r=$('raca');const cur=r.value;r.textContent='';const o0=document.createElement('option');o0.value='';o0.textContent='Raça do pet';r.appendChild(o0);RACAS[state.sp].forEach(x=>{const o=document.createElement('option');o.textContent=x;r.appendChild(o)});if(RACAS[state.sp].includes(cur))r.value=cur}
function campos(){const v=price(state.pick);return {plano:state.pick,valor:v?v.toFixed(2):'',especie:state.sp,faixa:AGES[state.band],porte:state.big?'acima de 15 kg':'até 15 kg',tutor:$('nome').value.trim(),tel:$('tel').value.trim(),cpf:$('cpf').value.trim(),email:$('email').value.trim(),cep:$('cep').value.trim(),end:$('end').value.trim(),num:$('num').value.trim(),anos:state.anos,kg:state.kg,sim:new Date().toLocaleDateString('sv-SE'),aceite:$('aceite').checked?aceiteAgora():'',pet:$('pet').value.trim(),raca:$('raca').value,sexo:state.sexo||'',nasc:$('nasc').value,saude:saudeTxt(),pag:$('pag').value,como:$('como').value,ind:$('ind').value.trim(),vend:vendCodigo(),indc:indCliente(),teste:testeCod(),nascEst:state.nascEst?'1':''}}
// Código do colaborador que vendeu (CEO, 13/11/2026): vem no link (?v=CODIGO) ou é digitado em "Indicado por"; fica guardado no aparelho
function testeCod(){try{return (new URLSearchParams(location.search).get('teste')||'').replace(/[^a-f0-9]/gi,'').slice(0,40)}catch(_){return ''}}
(function(){if(!testeCod())return;const b=document.createElement('div');b.textContent='Modo teste do CEO – valor simbólico de R$ 5,00 por mensalidade';b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:9999;background:#FBBF24;color:#111;font:600 13px Inter,sans-serif;text-align:center;padding:6px';document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(b));if(document.body)document.body.appendChild(b)})();
function indCliente(){try{const q=new URLSearchParams(location.search).get('ind');if(q){const c=q.trim().toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,30);if(c)localStorage.setItem('pe360_indc',c);return c}return localStorage.getItem('pe360_indc')||''}catch(_){return ''}}
function vendCodigo(){try{const q=new URLSearchParams(location.search).get('v');if(q){const c=q.trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,20);if(c)localStorage.setItem('pe360_vend',c);return c}return localStorage.getItem('pe360_vend')||''}catch(_){return ''}}
document.addEventListener('DOMContentLoaded',()=>{const c=vendCodigo(),i=document.getElementById('ind');if(c&&i&&!i.value){i.value=c;i.dispatchEvent(new Event('input',{bubbles:true}))}});
function message(){
  const c=campos(), v=price(state.pick);
  const code='PE1|'+Object.entries(c).map(([k,x])=>k+'='+encodeURIComponent(x||'')).join('|');
  return 'Olá! Quero assinar o Plano de Saúde Pet Excellence.\n'+
   'Plano: '+c.plano+(v?' ('+brl(v)+'/mês)':'')+'\n'+
   'Pet: '+(c.pet||'-')+' · '+c.especie+' · '+(c.raca||'raça não informada')+' · '+c.anos+' anos · '+c.kg+' kg\n'+
   (c.sexo?'Sexo: '+c.sexo+'\n':'')+(c.nasc?'Nascimento: '+c.nasc.split('-').reverse().join('/')+(state.nascEst?' (estimado pelo tutor; idade a confirmar pelo veterinário)':'')+'\n':'')+(c.email?'E-mail: '+c.email+'\n':'')+'Adesão: '+c.pag+'\n'+(c.saude?'Saúde: '+c.saude+'\n':'')+'Tutor: '+(c.tutor||'-')+' · '+(c.tel||'')+'\n'+
   (new Date().toISOString().slice(0,10)<='2027-02-28'?'Campanha de verão: adesão até 28/02/2027, todos os exames do plano sem carência.\n':'')+(c.aceite?'Aceite: Li e concordo com o contrato v'+CV_VERSAO+' em '+c.aceite+'.\n':'')+'Cadastro (não apagar): '+code;
}
$('spDog').addEventListener('click',()=>{state.sp='Cão';fillRacas();$('spDog').setAttribute('aria-pressed','true');$('spCat').setAttribute('aria-pressed','false');render()});
$('spCat').addEventListener('click',()=>{state.sp='Gato';fillRacas();$('spCat').setAttribute('aria-pressed','true');$('spDog').setAttribute('aria-pressed','false');render()});
document.querySelectorAll('[data-age]').forEach(b=>b.addEventListener('click',()=>{state.band=+b.dataset.age;{const v=[3,9,13][state.band];state.anos=v;$('rAge').value=v;$('oAge').textContent=v+' anos'}state.pick=null;document.querySelectorAll('[data-age]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));
document.querySelectorAll('[data-wt]').forEach(b=>b.addEventListener('click',()=>{state.big=b.dataset.wt==='1';{const v=state.big?25:8;state.kg=v;$('rWt').value=v;$('oWt').textContent=v+' kg'}document.querySelectorAll('[data-wt]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));

async function buscaCep(raw){const c=String(raw).replace(/\D/g,'');if(c.length!==8)return null;
 const tries=[async()=>{const r=await fetch('https://viacep.com.br/ws/'+c+'/json/');const j=await r.json();if(j.erro)return null;return {rua:j.logradouro,bairro:j.bairro,cidade:j.localidade,uf:j.uf}},
  async()=>{const r=await fetch('https://brasilapi.com.br/api/cep/v1/'+c);if(!r.ok)return null;const j=await r.json();return {rua:j.street,bairro:j.neighborhood,cidade:j.city,uf:j.state}}];
 for(const t of tries){try{const x=await t();if(x)return x}catch(_){}}return false}
$('cep').addEventListener('input',async()=>{const el=$('cep');let d=el.value.replace(/\D/g,'').slice(0,8);el.value=d.length>5?d.slice(0,5)+'-'+d.slice(5):d;if(d.length!==8){$('cepMsg').textContent='';return}
 $('cepMsg').textContent='Buscando endereço…';const a=await buscaCep(d);
 if(a){$('end').value=[a.rua,a.bairro,(a.cidade||'')+(a.uf?'/'+a.uf:'')].filter(Boolean).join(', ');$('cepMsg').textContent='Endereço encontrado. Complete com o número.';$('num').focus()}
 else{$('cepMsg').textContent=a===null?'CEP não encontrado. Confira ou digite o endereço.':'Não foi possível buscar agora. Digite o endereço.'}});
function setBand(n){state.band=n;state.pick=null;document.querySelectorAll('[data-age]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.age===n)))}
function setBig(b){state.big=b;document.querySelectorAll('[data-wt]').forEach(x=>x.setAttribute('aria-pressed',String((x.dataset.wt==='1')===b)))}
state.anos=3;state.kg=8;
$('rAge').addEventListener('input',e=>{const v=+e.target.value;state.anos=v;$('oAge').textContent=v===0?'< 1 ano':(v===20?'20+ anos':v+(v===1?' ano':' anos'));const n=v<7?0:(v<12?1:2);if(n!==state.band)setBand(n);render()});
$('rWt').addEventListener('input',e=>{const v=+e.target.value;state.kg=v;$('oWt').textContent=(v===60?'60+':v)+' kg';setBig(v>15);render()});

function press(sel,b){document.querySelectorAll(sel).forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
document.querySelectorAll('[data-sexo]').forEach(b=>b.addEventListener('click',()=>{state.sexo=b.dataset.sexo;press('[data-sexo]',b)}));
document.querySelectorAll('[data-doenca]').forEach(b=>b.addEventListener('click',()=>{state.doenca=b.dataset.doenca;press('[data-doenca]',b);$('saudeBox').hidden=state.doenca!=='Sim'}));
document.querySelectorAll('#doencas button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))));
document.querySelectorAll('[data-como]').forEach(b=>b.addEventListener('click',()=>{state.saudeComo=b.dataset.como;press('[data-como]',b);$('saudeDesc').hidden=state.saudeComo!=='desc';if(!$('saudeDesc').hidden)$('saudeDesc').focus()}));
function saudeTxt(){if(state.doenca!=='Sim')return state.doenca||'';const l=[...document.querySelectorAll('#doencas button[aria-pressed="true"]')].map(b=>b.textContent);
 let t='Sim'+(l.length?': '+l.join(', '):'');if(state.saudeComo==='consulta')t+=' (explicar na consulta)';const d=$('saudeDesc').value.trim();if(state.saudeComo==='desc'&&d)t+=' – '+d;return t}
// Contrato, coberturas (CAT) e cvHTML vêm de assets/js/contrato360.js – o mesmo da página nova (14/12/2026)
function aceiteAgora(){const d=new Date(),p=n=>String(n).padStart(2,'0');return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()+' '+p(d.getHours())+':'+p(d.getMinutes())}
function cvDadosPagina(aceite){const c=campos(),v=price(state.pick);return {numero:'(definido na ativação)',plano:state.pick,tutor:c.tutor,cpf:c.cpf,end:[c.end,c.num].filter(Boolean).join(', '),cep:c.cep,tel:c.tel,email:c.email,pet:c.pet,especie:c.especie,raca:c.raca,sexo:c.sexo,idade:c.anos,peso:c.kg,saude:c.saude,valor:v,bonus:/Pix/.test(c.pag)&&!/^(Blue|Gold)$/.test(state.pick),sim:c.sim,aceite:aceite?{quando:aceite,canal:'WhatsApp'}:null}}
$('verContrato').addEventListener('click',()=>{$('dlgCorpo').innerHTML='<iframe id="cvFrame" title="Seu contrato ilustrado" style="width:100%;height:70vh;border:0;background:#E9EEF7"></iframe>';$('cvFrame').srcdoc=cvHTML(cvDadosPagina($('aceite').checked?aceiteAgora():null),CAT,NAO_COBRE,LOGO_CV,FOTO_CV);try{$('dlgContrato').showModal()}catch(_){$('dlgContrato').setAttribute('open','')}});
$('dlgAceito').addEventListener('click',()=>{$('aceite').checked=true;$('dlgContrato').close();$('aceite').scrollIntoView({block:'center'})});
$('dlgFechar').addEventListener('click',()=>$('dlgContrato').close());
document.querySelectorAll('#cQuer button').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))));
$('cCpf').addEventListener('input',e=>{let d=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=d.replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2')});
$('cEnviar').addEventListener('click',()=>{const cpf=$('cCpf').value.replace(/\D/g,''),pet=$('cPet').value.trim();if(cpf.length!==11){$('cErr').hidden=false;return}$('cErr').hidden=true;
 const q=[...document.querySelectorAll('#cQuer button[aria-pressed="true"]')].map(b=>b.textContent);
 const m='CONSULTA DO PLANO\nCPF: '+$('cCpf').value+'\nPet: '+(pet||'-')+'\nQuero ver: '+(q.join(', ')||'resumo')+'\nCódigo (não apagar): PC1|cpf='+cpf+'|pet='+encodeURIComponent(pet)+'|quer='+encodeURIComponent(q.join(', '));
 const a=document.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()});
/* área do assinante – cancelamento */
document.querySelectorAll('#xUso button,#xMot button').forEach(b=>b.addEventListener('click',()=>{const g=b.parentElement;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));simCanc()}));
$('xCpf').addEventListener('input',e=>{let d=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=d.replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2')});
['xValor','xAtiv'].forEach(i=>$(i).addEventListener('input',simCanc));
function brlx(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function simCanc(){const v=parseFloat(String($('xValor').value).replace(/\./g,'').replace(',','.')),at=$('xAtiv').value,u=(document.querySelector('#xUso [aria-pressed="true"]')||{}).dataset?.v;
  if(!(v>0)||!at||!u){$('xRes').hidden=true;return null}
  const hj=new Date(),a=new Date(at+'-01T12:00');let meses=(hj.getFullYear()-a.getFullYear())*12+(hj.getMonth()-a.getMonth())+1;meses=Math.max(1,meses);
  const ciclo=Math.floor((meses-1)/12)+1,mesCiclo=meses-(ciclo-1)*12,rest=Math.max(0,12-mesCiclo-1);
  const fim=new Date(hj);fim.setDate(fim.getDate()+30);const fimTxt=fim.toLocaleDateString('pt-BR');
  const pct=ciclo===1?0.8:0.5,sem=u!=='sim'||rest===0,acerto=sem?0:Math.round(rest*v*pct*100)/100;
  const motivo=u==='obito'?'falecimento do pet':(u==='nao'?'no ciclo o pet usou só consultas, vacinas ou unha':(rest===0?'o aviso termina na renovação do ciclo':''));
  $('xRes').hidden=false;
  $('xRes').textContent=`Você está no ciclo ${ciclo}, mês ${mesCiclo} de 12.\nO plano continua valendo até ${fimTxt} (30 dias de aviso) e a mensalidade desse mês é cobrada normalmente.\n`+(sem?`Sem valor de acerto: ${motivo}.`:`Acerto do contrato: ${Math.round(pct*100)}% de ${rest} mensalidade(s) que faltam para completar o ano (${ciclo===1?'1º ano de contrato':ciclo+'º ano'}) × ${brlx(v)} = ${brlx(acerto)}. Pode ser por Pix ou no cartão, à vista ou nas datas de vencimento.\nAntes de decidir: trocar para um plano menor costuma sair mais em conta e mantém o cuidado.`);
  return {ciclo,mesCiclo,rest,pct,acerto,fimTxt,motivo,u,v}}
function pedidoCanc(tipo){const r=simCanc(),cpf=$('xCpf').value.replace(/\D/g,''),pet=$('xPet').value.trim();if(!r||cpf.length!==11){$('xErr').hidden=false;return}$('xErr').hidden=true;
  const mot=(document.querySelector('#xMot [aria-pressed="true"]')||{}).textContent||'';
  const quer=tipo==='troca'?'Troca para plano menor':'Cancelamento';
  const m=(tipo==='troca'?'TROCA PARA PLANO MENOR':'PEDIDO DE CANCELAMENTO')+'\nCPF: '+$('xCpf').value+'\nPet: '+(pet||'-')+'\nMensalidade: '+brlx(r.v)+' · ciclo '+r.ciclo+', mês '+r.mesCiclo+'\nSimulação: '+(r.acerto?'acerto de '+brlx(r.acerto):'sem acerto')+'\nMotivo: '+(mot||'-')+'\nCódigo (não apagar): PC1|cpf='+cpf+'|pet='+encodeURIComponent(pet)+'|quer='+encodeURIComponent(quer)+'|acerto='+r.acerto.toFixed(2)+'|motivo='+encodeURIComponent(mot);
  const a=document.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
$('xEnviar').addEventListener('click',()=>pedidoCanc('canc'));$('xTroca').addEventListener('click',()=>pedidoCanc('troca'));
$('lerContrato').addEventListener('click',e=>{e.preventDefault();$('verContrato').click()});
$('form').addEventListener('submit',e=>{
  e.preventDefault();
  if(!$('nome').value.trim()||!$('pet').value.trim()||!$('tel').value.trim()||!$('aceite').checked){$('err').textContent='Preencha nome, WhatsApp e nome do pet e marque “Li e concordo” para continuar.';$('err').hidden=false;return}
  $('err').hidden=true; const m=message(); $('msg').textContent=m; $('msg').hidden=false;
  const a=document.createElement('a'); a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m); a.target='_blank'; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove();
  try{obrigado('wa')}catch(_){}
});
$('copy').addEventListener('click',()=>{
  const m=message(); $('msg').textContent=m; $('msg').hidden=false;
  try{navigator.clipboard.writeText(m).then(()=>{$('copy').textContent='Mensagem copiada'},()=>{selectMsg()})}catch(_){selectMsg()}
});
function selectMsg(){const r=document.createRange();r.selectNodeContents($('msg'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('copy').textContent='Mensagem selecionada'}

// ===== Compra rápida (29/10) =====
// Links seguros do Asaas (adesão + assinatura no cartão). Preencher quando o CEO enviar; vazio = segue pelo WhatsApp.
const ASAAS_LINK={Blue:'',Gold:'',Platinum:'',Black:''};
state.modo='compra';state.nascEst=false;
const aP=()=>state.sexo==='Fêmea'?'a':'o';const AP=()=>aP().toUpperCase();
function primeiro(n){return (n||'').trim().split(/\s+/)[0]||''}
function idadeDe(iso){if(!iso)return null;const d=new Date(iso+'T12:00:00'),h=new Date();if(isNaN(d)||d>h)return null;let m=(h.getFullYear()-d.getFullYear())*12+(h.getMonth()-d.getMonth());if(h.getDate()<d.getDate())m--;return {a:Math.floor(m/12),m:m%12}}
function idadeTexto(x){if(!x)return '';const p=[];if(x.a)p.push(x.a+(x.a===1?' ano':' anos'));if(x.m||!x.a)p.push(x.m+(x.m===1?' mês':' meses'));return p.join(' e ')}
function aplicaIdade(){const x=idadeDe($('nasc').value);const t=$('idadeTxt');if(!x){t.textContent=$('nasc').value?'Confira a data: ela está no futuro.':'';return}
 t.textContent=(state.nascEst?'Idade aproximada: ':'Idade: ')+idadeTexto(x)+(state.nascEst?' (data estimada)':'');
 const r=$('rAge');r.value=Math.min(20,x.a);r.dispatchEvent(new Event('input'))}
$('nasc').addEventListener('input',()=>{state.nascEst=false;$('estBox').hidden=true;aplicaIdade();atualizaHiper()});
$('naoSeiNasc').addEventListener('click',()=>{$('estBox').hidden=!$('estBox').hidden;if(!$('estBox').hidden)$('idadeAprox').focus()});
$('idadeAprox').addEventListener('change',e=>{const v=+e.target.value;if(!e.target.value)return;const d=new Date();d.setMonth(d.getMonth()-Math.round(v*12));d.setDate(1);$('nasc').value=d.toLocaleDateString('sv-SE');state.nascEst=true;aplicaIdade();atualizaHiper()});
// espécie no formulário (sincroniza com o simulador)
document.querySelectorAll('[data-fsp]').forEach(b=>b.addEventListener('click',()=>{$(b.dataset.fsp==='Gato'?'spCat':'spDog').click()}));
// lista de raças clicável
function listaRacas(){const box=$('racaLista'),q=$('racaBusca').value.trim().toLowerCase(),cur=$('raca').value;box.textContent='';
 const l=RACAS[state.sp].filter(x=>!q||x.toLowerCase().includes(q));
 l.forEach(x=>{const b=document.createElement('button');b.type='button';b.textContent=x;b.setAttribute('aria-pressed',String(x===cur));b.addEventListener('click',()=>{escolheRaca(x)});box.appendChild(b)});
 if(q&&!RACAS[state.sp].some(x=>x.toLowerCase()===q)){const b=document.createElement('button');b.type='button';b.textContent='Usar “'+$('racaBusca').value.trim()+'”';b.addEventListener('click',()=>escolheRaca($('racaBusca').value.trim()));box.appendChild(b)}}
function escolheRaca(x){const r=$('raca');if(![...r.options].some(o=>o.value===x)){const o=document.createElement('option');o.textContent=x;r.appendChild(o)}r.value=x;$('racaBusca').value=x;listaRacas();atualizaHiper()}
$('racaBusca').addEventListener('input',()=>{$('raca').value='';listaRacas()});
{const f0=fillRacas;fillRacas=function(){f0();try{listaRacas()}catch(_){}}}
// faixa de peso (sincroniza com o simulador)
document.querySelectorAll('[data-kg]').forEach(b=>b.addEventListener('click',()=>{const r=$('rWt');r.value=b.dataset.kg;r.dispatchEvent(new Event('input'));press('[data-kg]',b);state.pesoOk=true;atualizaHiper()}));
// não sei (comorbidades)
document.querySelectorAll('[data-doenca]').forEach(b=>b.addEventListener('click',()=>{$('naoSeiMsg').hidden=state.doenca!=='Não sei'}));
// forma de pagamento
function pagBox(){const v=$('pag').value;$('pixBox').hidden=!/Pix/.test(v);$('cartaoBox').hidden=!/cartão/.test(v)}
$('pag').addEventListener('change',pagBox);
function copiaTexto(t,btn,ok){try{navigator.clipboard.writeText(t).then(()=>{btn.textContent=ok},()=>{btn.textContent=t})}catch(_){btn.textContent=t}}
$('copyPix').addEventListener('click',()=>copiaTexto('67311711000158',$('copyPix'),'Chave copiada ✓'));
// modo: comprar agora × WhatsApp
function modo(m){state.modo=m;document.querySelectorAll('[data-modo]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.modo===m)));
 $('howtoWa').hidden=m!=='wa';$('comprar').hidden=m!=='compra';$('enviarWa').className=m==='wa'?'btn':'btn ghost';
 $('etapa2').querySelector('small').textContent=m==='wa'?'Opcional pelo WhatsApp: se preferir, a equipe completa com você.':'Seu contrato já está preenchido. Falta só o endereço, o CPF e escolher como pagar.'}
document.querySelectorAll('[data-modo]').forEach(b=>b.addEventListener('click',()=>{modo(b.dataset.modo);$('nome').focus()}));
// frase personalizada enquanto preenche
function atualizaHiper(){const n=primeiro($('nome').value),p=$('pet').value.trim(),h=$('hiper');if(!n&&!p){h.hidden=true;return}
 const v=price(state.pick);h.hidden=false;
 h.textContent=(n?n+', ':'')+(p?aP()+' '+p+' ':'seu pet ')+'fica protegid'+aP()+' no '+state.pick+(v?' por '+brl(v)+' por mês':'')+', com a Univet 24 horas por perto.'}
['nome','pet'].forEach(id=>$(id).addEventListener('input',atualizaHiper));
{const r0=render;render=function(){r0();try{atualizaHiper();const k=state.kg;if(state.pesoOk||k){const t=k<=5?'4':k<=10?'8':k<=15?'13':k<=25?'20':'35';press('[data-kg]',document.querySelector('[data-kg="'+t+'"]'))}}catch(_){}}}
// argumentos (quebra de objeção) com o nome do tutor e do pet
function argumentos(n,p){const v=price(state.pick);return [
 ['“Será que cabe no bolso?”','Por '+(v?brl(v):'um valor fixo')+' por mês, '+n+', '+aP()+' '+p+' tem consultas, vacinas e exames com valor previsível. Uma única ida de emergência costuma custar mais que meses de plano.'],
 ['“E se eu precisar de madrugada?”','A Univet é 24 horas, todos os dias, com equipe especializada. '+AP()+' '+p+' é atendid'+aP()+' por quem já conhece a história d'+(aP()==='a'?'ela':'ele')+'.'],
 ['“Vai ter burocracia?”','Não tem operadora no meio: os procedimentos do plano já estão autorizados. Você chega e '+aP()+' '+p+' é atendid'+aP()+'.'],
 ['“E se '+(aP()==='a'?'ela':'ele')+' já tiver alguma doença?”','Aceitamos pets com doenças e comorbidades, sem carência extra. Se você não souber, o veterinário avalia '+aP()+' '+p+' na primeira consulta.'],
 ['“E as carências?”','Consultas em horário comercial e vacinas valem desde a ativação.'+(new Date().toISOString().slice(0,10)<='2027-02-28'?' E, na campanha de verão (adesão até 28/02/2027), todos os exames do plano também ficam sem carência.':'')],
 ['“E se eu mudar de ideia?”','O cancelamento é pelo WhatsApp ou e-mail, com 30 dias de aviso, como está no contrato que você leu.']]}
function obrigado(via){const c=campos(),n=primeiro(c.tutor)||'tutor',p=c.pet||'seu pet',v=price(state.pick),box=$('obrigado'),link=ASAAS_LINK[state.pick];
 const pix=/Pix/.test(c.pag),cart=/cartão/.test(c.pag);
 let passo='';
 if(via==='compra'){
  if(cart)passo='<div class="passo"><b>Último passo: adesão e cartão</b><span>No link seguro do Asaas você paga a adesão'+(v?' de '+brl(v)+' (uma mensalidade)':' (uma mensalidade)')+' e cadastra o cartão de crédito recorrente, já com a 1ª mensalidade'+(v?' de '+brl(v):'')+'.</span><div class="pixrow"><button type="button" class="btn sm" id="oPagar">'+(link?'Pagar adesão e cadastrar o cartão':'Receber meu link seguro pelo WhatsApp')+'</button></div></div>';
  else if(pix)passo='<div class="passo"><b>Último passo: Pix da adesão ('+(v?brl(v)+', uma mensalidade':'uma mensalidade')+')</b><span>Chave Pix (CNPJ): <b>67.311.711/0001-58</b>, Pet Excellence Ltda.</span><div class="pixrow"><button type="button" class="btn sm" id="oPix">Copiar chave Pix</button><button type="button" class="btn ghost sm" id="oComp">Enviar o comprovante pelo WhatsApp</button></div><span>Assim que o Pix cair, enviamos o link seguro para cadastrar o cartão da mensalidade.</span></div>';
  else passo='<div class="passo"><b>Último passo: adesão na recepção</b><span>Seu cadastro e o contrato ficam prontos. Na recepção da Univet você paga a adesão e cadastra o cartão.</span><div class="pixrow"><button type="button" class="btn sm" id="oComp">Confirmar pelo WhatsApp</button></div></div>';
 }else passo='<div class="passo"><b>Recebemos seu cadastro pelo WhatsApp</b><span>Nossa equipe confirma os dados, envia o contrato para assinar e o link seguro do cartão.</span></div>';
 box.innerHTML='<p class="kicker">TUDO CERTO</p><h3></h3><p id="oTxt"></p>'+passo+
  '<div class="passo"><b>Sua área do assinante</b><span>Consulte carências, saldo da franquia e histórico d'+aP()+' '+esc(p)+' quando quiser.</span><div class="pixrow"><button type="button" class="btn ghost sm" id="oArea">Entrar na minha área</button></div></div>'+
  '<p style="color:var(--ink)">Por que '+aP()+' '+esc(p)+' está em boas mãos, '+esc(n)+':</p><div class="args">'+argumentos(esc(n),esc(p)).map(a=>'<div><b>'+a[0]+'</b>'+a[1]+'</div>').join('')+'</div>';
 box.querySelector('h3').textContent='Obrigado, '+n+'! '+AP()+' '+p+' já está quase protegid'+aP()+'.';
 box.querySelector('#oTxt').textContent='Seu contrato do plano '+state.pick+(v?' ('+brl(v)+'/mês)':'')+' está preenchido com os seus dados e os d'+aP()+' '+p+'. '+(state.nascEst?'A idade d'+aP()+' '+p+' foi estimada e pode ser ajustada pelo médico-veterinário na consulta.':'');
 const q=id=>box.querySelector('#'+id);
 if(q('oPagar'))q('oPagar').addEventListener('click',()=>{if(link)window.open(link,'_blank','noopener');abreWa(message()+'\n\nPagamento: '+(link?'abri o link seguro do cartão.':'quero receber o link seguro do cartão (adesão + mensalidade).'))});
 if(q('oPix'))q('oPix').addEventListener('click',()=>copiaTexto('67311711000158',q('oPix'),'Chave copiada ✓'));
 if(q('oComp'))q('oComp').addEventListener('click',()=>abreWa(message()+'\n\nAdesão: '+(pix?'segue o comprovante do Pix.':'vou pagar na recepção.')));
 q('oArea').addEventListener('click',()=>{try{$('cCpf').value=c.cpf;$('cPet').value=c.pet}catch(_){}$('cliente').scrollIntoView({behavior:'smooth'})});
 box.hidden=false;box.scrollIntoView({behavior:'smooth',block:'start'});try{box.focus({preventScroll:true})}catch(_){}}
function esc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function abreWa(m){const a=document.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
// ===== Venda online pelo Univet 360 (CEO, 11/11/2026): grava a venda, código de assinatura por e-mail, contrato em PDF e links do Asaas =====
const API_VENDA='https://gestao.univetvitoria.com.br/api/venda-plano';
let venda=null;
async function postVenda(o){try{const r=await fetch(API_VENDA,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});return await r.json()}catch(_){return {erro:'Sem conexão com o sistema.',rede:true}}}
function contratoAssinado(){const d=cvDadosPagina(aceiteAgora());d.aceite={quando:aceiteAgora(),canal:'página de vendas · código por e-mail'};return cvHTML(d,CAT,NAO_COBRE,LOGO_CV,FOTO_CV)}
function caixaCodigo(mail){const box=$('obrigado');
 box.innerHTML='<p class="kicker">ASSINATURA DO CONTRATO</p><h3>Digite o código que enviamos para '+esc(mail||'o seu e-mail')+'</h3>'+
  '<p>É a sua assinatura eletrônica: confirma que foi você quem leu e aceitou o contrato. Não chegou? Olhe também a caixa de spam ou promoções.</p>'+
  '<div class="pixrow" style="flex-wrap:wrap;gap:10px"><input id="vCod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" aria-label="Código de 6 dígitos" style="font-size:22px;letter-spacing:6px;width:9ch;text-align:center">'+
  '<button type="button" class="btn" id="vAssinar">Assinar contrato</button><button type="button" class="btn ghost sm" id="vReenviar">Reenviar código</button></div>'+
  '<p class="err" id="vErr" hidden></p>';
 box.hidden=false;box.scrollIntoView({behavior:'smooth',block:'start'});const q=id=>box.querySelector('#'+id);
 q('vCod').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,6)});
 q('vCod').addEventListener('keydown',e=>{if(e.key==='Enter')q('vAssinar').click()});
 setTimeout(()=>{try{q('vCod').focus()}catch(_){}},400);
 q('vReenviar').addEventListener('click',async()=>{const r=await postVenda({acao:'reenviar',id:venda.id,token:venda.token});const er=q('vErr');er.hidden=false;er.textContent=r.erro||'Enviamos um novo código.'});
 q('vAssinar').addEventListener('click',async()=>{const cod=q('vCod').value;const er=q('vErr');if(cod.length!==6){er.hidden=false;er.textContent='Digite os 6 números do código.';return}
  const bt=q('vAssinar');bt.disabled=true;bt.textContent='Assinando…';er.hidden=true;
  const r=await postVenda({acao:'assinar',id:venda.id,token:venda.token,codigo:cod,html:contratoAssinado(),versao:CV_VERSAO});
  bt.disabled=false;bt.textContent='Assinar contrato';
  if(r.erro){er.hidden=false;er.textContent=r.erro;return}
  vendaConcluida(r)});}
function vendaConcluida(r){obrigado('compra');const box=$('obrigado'),ps=box.querySelector('.passo');if(!ps)return;const v=price(state.pick);
 const a=(u,t,cls)=>'<a class="btn '+(cls||'sm')+'" href="'+esc(u)+'" target="_blank" rel="noopener">'+t+'</a>';
 let h='<b>Contrato nº '+esc(r.numero)+' assinado ✓</b><span>'+(r.enviado?'A cópia em PDF foi para o seu e-mail.':'A cópia em PDF vai chegar no seu e-mail.')+'</span>';
 if(r.links&&r.links.adesao){const tot=r.total||(v?2*v:0);h+='<span style="margin-top:6px">Agora é só um pagamento, na página segura do Asaas (nós nunca vemos o seu cartão):</span><div class="pixrow" style="flex-wrap:wrap;gap:8px">'+
   a(r.links.adesao,'Pagar agora: adesão + 1ª mensalidade'+(tot?' ('+brl(tot)+')':''),'sm')+'</div>'+
   '<span style="font-size:13px">'+(r.forma==='cartao'?'No cartão, as próximas mensalidades'+(v?' ('+brl(v)+')':'')+' são cobradas sozinhas todo mês, sem digitar o cartão de novo. ':'')+'O plano é ativado assim que o pagamento for confirmado. O link também está no seu e-mail.</span>'}
 else if(r.forma==='recepcao')h+='<span>Na recepção da Univet você paga a adesão e cadastra o cartão da mensalidade.</span>';
 else h+='<span>'+esc(r.aviso||'O link seguro de pagamento vai chegar pelo WhatsApp em instantes.')+'</span>';
 ps.innerHTML=h;box.scrollIntoView({behavior:'smooth',block:'start'})}
$('comprar').addEventListener('click',async()=>{
 const falta=[];if(!$('nome').value.trim())falta.push('nome');if(!$('pet').value.trim())falta.push('nome do pet');if(!$('tel').value.trim())falta.push('WhatsApp');if(!$('email').value.trim())falta.push('e-mail');if(!$('cpf').value.trim())falta.push('CPF');if(!$('end').value.trim())falta.push('endereço');if(!$('aceite').checked)falta.push('“Li e concordo”');
 if(falta.length){$('err').textContent='Para comprar agora, falta: '+falta.join(', ')+'.';$('err').hidden=false;return}
 $('err').hidden=true;$('msg').textContent=message();
 const bt=$('comprar');bt.disabled=true;const t0=bt.textContent;bt.textContent='Enviando…';
 const r=await postVenda({acao:'iniciar',dados:Object.assign(campos(),{aceite:true})});
 bt.disabled=false;bt.textContent=t0;
 if(r.erro&&r.rede){obrigado('compra');return}
 if(r.erro){$('err').textContent=r.erro;$('err').hidden=false;$('err').scrollIntoView({block:'center'});return}
 venda={id:r.id,token:r.token,forma:r.forma};caixaCodigo(r.email)});
fillRacas();render();pagBox();modo('compra');
// Contrato atualizado aberto pelo app Pet Excellence 360 (?contrato=Gold|Platinum|Black): modelo da versão atual, sem dados pessoais na URL (CEO, 01/12/2026)
(function(){try{const p=new URLSearchParams(location.search).get('contrato');if(!/^(Blue|Gold|Platinum|Black)$/.test(p||''))return;state.pick=p;render();
 const d=cvDadosPagina(null);Object.assign(d,{valor:null,bonus:false,numero:'o mesmo do seu plano',tutor:'',cpf:'',end:'',cep:'',tel:'',email:'',pet:'',especie:'',raca:'',sexo:'',idade:null,peso:''});
 $('dlgCorpo').innerHTML='<p style="margin:0 0 8px;font-size:14px">Contrato atualizado · versão '+CV_VERSAO+'. Sua mensalidade e as carências já cumpridas continuam as mesmas.</p><iframe id="cvFrame" title="Contrato atualizado" style="width:100%;height:70vh;border:0;background:#E9EEF7"></iframe>';
 $('cvFrame').srcdoc=cvHTML(d,CAT,NAO_COBRE,LOGO_CV,FOTO_CV);try{$('dlgContrato').showModal()}catch(_){$('dlgContrato').setAttribute('open','')}}catch(e){}})();
