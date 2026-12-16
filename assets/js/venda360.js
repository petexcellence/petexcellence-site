const P={Blue:{p:[69.90,89.90,109.90],g:[69.90,89.90,109.90],tag:'Saúde do dia a dia',it:['Consultas ilimitadas em horário comercial, com retorno em até 30 dias','Vacinas do ano','Medicação ambulatorial','Corte de unha'],cb:'3 consultas + vacinas do ano no particular passam de R$ 680; no Blue estão incluídas.'},
 Gold:{p:[89.00,109.00,129.00],g:[109.00,129.00,149.00],tag:'Prevenção completa',it:['Tudo do Blue','Exames de sangue, urina e fezes','Limpeza de tártaro com anestesia','Internação só junto com o tártaro'],cb:'Tártaro com anestesia e centro cirúrgico no particular: R$ 1.760 (pet até 10 kg). No Gold está incluído, após a carência.'},
 Platinum:{p:[109.90,129.90,149.90],g:[129.90,149.90,169.90],tag:'O mais escolhido',it:['Tudo do Gold','Internação com medicação','Cirurgia da lista com anestesia','Sedação e aferição de pressão'],cb:'Internação de 48 h com medicação no particular: R$ 910 (pet até 15 kg). No Platinum está incluída, após a carência.'},
 Black:{p:[289.90,339.90,399.90],g:[349.90,419.90,489.90],tag:'Cobertura completa',it:['Tudo do Platinum','2 diárias de semi-intensivo por ano','Reembolso de até R$ 500 por ano','Urgência fora do horário sem carência'],cb:'Para quem quer tranquilidade total: semi-intensivo e reembolso em qualquer clínica.'}};
const S={esp:null,faixa:null,porte:null,plano:null,pag:'cartao',passo:1};
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function preco(n){const x=P[n];if(S.porte==='g'){return x.g?x.g[S.faixa]:null}return x.p[S.faixa]}
function mostra(id){const e=document.getElementById(id);if(e.classList.contains('oculto')){e.classList.remove('oculto');e.classList.add('surge')}}
function rola(id){setTimeout(()=>document.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'}),120)}
document.querySelectorAll('[data-q]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('.op');if(!b)return;g.querySelectorAll('.op').forEach(o=>o.classList.remove('on'));b.classList.add('on');const q=g.dataset.q,v=b.dataset.v;
 if(q==='pag'){S.pag=v;document.getElementById('pag-txt').textContent=v==='combinado'?'Hoje: adesão no Pix e 1ª mensalidade no cartão, os dois no mesmo dia. Depois, a mensalidade cai sozinha no cartão.':'Hoje: adesão + 1ª mensalidade no cartão. Depois, a mensalidade cai sozinha no cartão. Pagamento pela página segura do Asaas.';return}
 S[q]=q==='faixa'?+v:v;
 if(q==='esp'){mostra('q-idade');document.getElementById('q-idade').querySelector('label').textContent='2. Que idade '+(v==='Gato'?'o seu gato':'o seu cão')+' tem?'}
 if(q==='faixa'){mostra('q-porte')}
 if(q==='porte'||(S.esp&&S.faixa!==null&&S.porte)){if(S.esp&&S.faixa!==null&&S.porte){planos();mostra('resultado');mostra('compra');if(q==='porte')rola('resultado')}}
}));
function planos(){const rec=S.faixa===2?'Black':'Platinum';if(!S.plano||!preco(S.plano))S.plano=rec;
 const el=document.getElementById('planos');el.innerHTML='';
 Object.keys(P).forEach(n=>{const v=preco(n),d=document.createElement('div');d.className='pl'+(n===rec?' rec':'')+(n===S.plano?' esc':'')+(v?'':' off');
  d.innerHTML=(n===rec?'<span class="tg">RECOMENDADO</span>':'')+'<h3>'+n+'</h3><div class="prova">'+P[n].tag+'</div>'+(v?'<div class="pr">'+brl(v)+'<small>/mês</small></div><div class="dia">'+brl(v/30)+' por dia</div>':'<div class="pr" style="font-size:18px">Só até 15 kg</div>')+'<ul>'+P[n].it.map(i=>'<li>'+i+'</li>').join('')+'</ul><div class="cb">'+P[n].cb+'</div>';
  if(v)d.addEventListener('click',()=>{S.plano=n;planos();atualiza()});el.appendChild(d)});
 document.getElementById('res-t').textContent='Planos para '+(S.esp==='Gato'?'o seu gato':'o seu cão')+' · '+['até 6 anos','7 a 11 anos','12 anos ou mais'][S.faixa];
 atualiza()}
function atualiza(){const v=preco(S.plano);const ex={Blue:'3 consultas e as vacinas do ano',Gold:'o tártaro com anestesia, os exames e as vacinas do ano',Platinum:'um ano com limpeza de tártaro, exames e internação',Black:'tártaro, internação, semi-intensivo e reembolso'}[S.plano];
 const part={Blue:685,Gold:2091.3,Platinum:2625.8,Black:4680.8}[S.plano];
 document.getElementById('econ').innerHTML='<div><div class="prova">Só com '+ex+' no particular, você gastaria a partir de</div><b>'+brl(part)+'</b> <span class="prova">· no '+S.plano+' o ano custa '+brl(v*12)+'</span></div><button class="bt" id="bt-quero">Quero o '+S.plano+'</button>';
 document.getElementById('bt-quero').addEventListener('click',abreCompra);
 ['rs','br'].forEach(k=>{document.getElementById(k+'-plano').textContent='Pet Excellence '+S.plano+' · '+(S.esp==='Gato'?'gato':'cão');document.getElementById(k+'-valor').textContent=brl(v)+'/mês'});
 document.getElementById('barra').classList.add('on');document.body.classList.add('com-barra')}
function abreCompra(){mostra('compra');rola('compra')}
new IntersectionObserver(es=>es.forEach(e=>document.getElementById('barra').style.visibility='visible'),{threshold:.05}).observe(document.getElementById('compra'));
document.getElementById('br-bt').addEventListener('click',abreCompra);
function passo(n){S.passo=n;if(n>=5){const br=document.getElementById('barra');if(br){br.classList.remove('on');document.body.classList.remove('com-barra')}}document.querySelectorAll('.pa').forEach(p=>p.classList.toggle('oculto',+p.dataset.p!==n));document.querySelectorAll('.ps').forEach((s,i)=>s.classList.toggle('on',i<(n>1?2:1)));}





let cepUlt='';async function buscaCep(){const c=document.getElementById('f-cep').value.replace(/\D/g,''),tx=document.getElementById('cep-txt');if(c.length!==8||c===cepUlt)return;cepUlt=c;const f0=document.getElementById('f-end');f0.placeholder='Buscando o endereço…';tx.style.display='none';
 let e=null;try{const r=await fetch('https://viacep.com.br/ws/'+c+'/json/');const j=await r.json();if(!j.erro&&j.localidade)e=[j.logradouro,j.bairro,j.localidade+'/'+j.uf]}catch(_){}
 if(!e){try{const r=await fetch('https://brasilapi.com.br/api/cep/v1/'+c);const j=await r.json();if(j.city)e=[j.street,j.neighborhood,j.city+'/'+j.state]}catch(_){}}
 const f=document.getElementById('f-end');if(e){f.value=e.filter(Boolean).join(', ');f.placeholder='Aparece sozinho pelo CEP';setTimeout(()=>{try{document.getElementById('f-num').focus()}catch(_){}},50)}else{f.value='';f.placeholder='Escreva o endereço (rua, bairro e cidade)';f.focus()}}
['input','change','blur'].forEach(ev=>document.getElementById('f-cep').addEventListener(ev,buscaCep));

document.getElementById('bt-sim').addEventListener('click',()=>{const b=document.getElementById('simular');setTimeout(()=>{b.classList.remove('pisca');void b.offsetWidth;b.classList.add('pisca')},500)});
(function(){const box=document.querySelector('.nums4');if(!box)return;let vis=false,tm=[];
function conta(){tm.forEach(clearInterval);tm=[];box.querySelectorAll('[data-n]').forEach(n=>{const f=+n.dataset.n,suf=n.dataset.s||'';let v=0;n.textContent='0';const st=Math.max(1,Math.ceil(f/40));const t=setInterval(()=>{v=Math.min(f,v+st);n.textContent=v.toLocaleString('pt-BR')+(v>=f?suf:'');if(v>=f)clearInterval(t)},30);tm.push(t)})}
function quando(){const fim=window.__demoAte||0,d=fim-Date.now();if(d>0)setTimeout(conta,d+150);else conta()}
let feito=false;new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!feito){feito=true;quando()}}),{threshold:.3}).observe(box);
window.addEventListener('demo-fim',()=>{if(vis)setTimeout(conta,150)});})();

const SL=[...document.querySelectorAll(".topo .fundo")],HT=[...document.querySelectorAll("#h1t .h1f")];let sk=0;const tsl=()=>{const v=SL[sk].querySelector("video");if(v){try{v.currentTime=0;v.play().catch(()=>{})}catch(e){}}setTimeout(()=>{SL[sk].classList.remove("on");HT[sk]&&HT[sk].classList.remove("on");sk=(sk+1)%SL.length;SL[sk].classList.add("on");HT[sk]&&HT[sk].classList.add("on");tsl()},+(SL[sk].dataset.t||4000))};tsl();
(function(){const SC=[...document.querySelectorAll('.demo .sc')],D=document.getElementById('dedo'),fone=document.querySelector('.demo'),BL=[...document.querySelectorAll('.bl li[data-b]')];
const ir=n=>{SC.forEach((x,i)=>x.classList.toggle('on',i===n));BL.forEach(l=>l.classList.toggle('ativo',+l.dataset.b===({1:1,2:2,3:3,4:3,5:5,6:6,7:7,8:8,9:9})[n]));const r6=document.getElementById('rl6');if(r6&&n!==6&&r6.parentElement)r6.parentElement.scrollTop=0};
const mover=(el,dx,dy)=>{const r=el.getBoundingClientRect(),f=fone.getBoundingClientRect();D.style.left=(r.left-f.left+(dx||r.width/2)-19)+'px';D.style.top=(r.top-f.top+(dy||r.height/2)-19)+'px'};
const toque=el=>{D.classList.add('tap');el&&el.classList.add('tap');setTimeout(()=>{D.classList.remove('tap');el&&el.classList.remove('tap')},220)};
const fora=()=>{D.style.top='110%'};const NT=document.getElementById('notif');let ntT=0;const avisa=(t,ms)=>{if(!NT)return;document.getElementById('nt2').textContent=t;NT.classList.add('on');clearTimeout(ntT);ntT=setTimeout(()=>NT.classList.remove('on'),ms||2600)};const w=ms=>new Promise(r=>setTimeout(r,ms));
setInterval(()=>{const c=document.getElementById('dcod');if(!c)return;c.classList.add('troca');setTimeout(()=>{const n=String(Math.floor(100000+Math.random()*899999));c.textContent=n.slice(0,3)+' '+n.slice(3);c.classList.remove('troca')},250)},2500);
// sequência (CEO, 12/12/2026): início › carteirinha › exames › hemograma › mensalidades › carências › agenda de remédios (toque) › book de fotos › Saúde em Dia (rola) › Descobertas
// rolagem suave do Saúde em Dia; se o cliente tocar/rolar o celular da demonstração, vira manual (CEO, 12/12/2026)
let rolaAnim=0;function rola(el,alvo,ms){if(!el)return;const ini=el.scrollTop,t0=performance.now(),id=++rolaAnim;const pas=t=>{if(id!==rolaAnim)return;const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;el.scrollTop=ini+(alvo-ini)*e;if(k<1)requestAnimationFrame(pas)};requestAnimationFrame(pas)}
let manual=false,volta=0,pos=0;
// a demonstração anda sozinha; rolar a página por cima dela NÃO para (CEO, 14/12/2026). Tocar no celular (ou arrastar para o lado) passa para a próxima tela;
// depois de 12 s sem mexer, ela volta a andar sozinha de onde parou.
const PASSOS=[
 async v=>{ir(1);fora();await w(400);avisa('Vacina V10 da Mica em 12 dias. Toque para agendar.',2400);await w(1300);const c=document.getElementById('dcod');if(c&&v()){mover(c);await w(500);toque(c)}await w(900)},
 async v=>{ir(3);await w(600);const eh=document.getElementById('exh');if(v()){mover(eh);await w(550);toque(eh)}await w(280)},
 async v=>{ir(4);fora();await w(2000)},
 async v=>{ir(2);await w(600);const bp=document.getElementById('btp');if(v()){mover(bp);await w(550);toque(bp)}await w(1000);fora();await w(500)},
 async v=>{ir(5);avisa('Consulta da Mica marcada: amanhã, 10h, na Univet.',2600);await w(3000)},
 async v=>{ir(8);avisa('Hora do remédio da Mica: 8h.',2600);const t=document.getElementById('agt');if(t){t.textContent='lembrete ativo';t.className='tg2 ok'}await w(3000)},
 async v=>{ir(9);avisa('O laudo do hemograma da Mica chegou.',2600);await w(3000);const t=document.getElementById('agt');if(t){t.textContent='lembrar';t.className='tg2 am'}},
 async v=>{ir(6);await w(700);const r6=document.getElementById('rl6');if(r6&&v())rola(r6.parentElement,560,4600);await w(2600);if(v())BL.forEach(l=>l.classList.toggle('ativo',l.dataset.b==='7'));await w(3200)}];
let tok=0;async function roda(t){const vivo=()=>t===tok&&!manual;while(vivo()){await PASSOS[pos](vivo);if(!vivo())return;pos=(pos+1)%PASSOS.length}}
// passar à mão: mostra a tela do passo pedido (sem o dedo), com a notificação dele
const mostra=async n=>{pos=(n+PASSOS.length)%PASSOS.length;rolaAnim++;fora();const meu=++tok;await PASSOS[pos](()=>false);if(meu===tok)fora()};
const pausa=()=>{manual=true;clearTimeout(volta);volta=setTimeout(()=>{manual=false;pos=(pos+1)%PASSOS.length;tok++;roda(tok)},12000)};
const passa=d=>{pausa();mostra(pos+d)};
let x0=null,y0=null;fone.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
fone.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){fone.dataset.arrastou='1';passa(dx<0?1:-1)}},{passive:true});
fone.addEventListener('click',e=>{if(fone.dataset.arrastou){delete fone.dataset.arrastou;return}const vb=e.target.closest('[data-video]'),im=e.target.closest('img.cz');
 if(vb||im){pausa();const z=document.createElement('div');z.id='zoomApp';z.innerHTML='<b aria-label="Fechar">×</b>'+(vb?'<video src="'+vb.dataset.video+'" controls autoplay playsinline></video>':'<img src="'+im.src+'" alt="">');z.addEventListener('click',ev=>{if(ev.target.tagName!=='VIDEO')z.remove()});document.body.appendChild(z);return}
 const r6=document.getElementById('rl6');if(r6&&r6.closest('.sc.on')&&r6.parentElement.scrollTop<200){pausa();rola(r6.parentElement,560,900);return}
 passa(1)});
// começa sempre pela tela do app quando a seção aparece (CEO, 09/12/2026)
if(matchMedia('(prefers-reduced-motion: reduce)').matches)ir(1);else{ir(1);const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(!manual){tok++;roda(tok)}}else{tok++;manual=false;clearTimeout(volta)}}),{threshold:.35});io.observe(fone)}})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.rv').forEach(el=>io.observe(el));

// ---- venda de verdade (mesmo sistema da página anterior) ----
const API='https://gestao.univetvitoria.com.br/api/venda-plano',FX=['até 6 anos','de 7 a 11 anos','12 anos ou mais'];
const $=id=>document.getElementById(id);let venda=null;const CLI={};
const dig=x=>String(x||'').replace(/\D/g,'');
// vendedor = o link da compra; sem código no endereço, vale o link mais recente aberto neste aparelho (até 30 dias)
function vend(){try{const q=new URLSearchParams(location.search).get('v');if(q){const c=q.trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,20);if(c){localStorage.setItem('pe360_vend',c);localStorage.setItem('pe360_vend_em',String(Date.now()))}return c}const em=+localStorage.getItem('pe360_vend_em')||0;if(em&&Date.now()-em>30*864e5){localStorage.removeItem('pe360_vend');return ''}return localStorage.getItem('pe360_vend')||''}catch(_){return ''}}
function teste(){try{return (new URLSearchParams(location.search).get('teste')||'').replace(/[^a-f0-9]/gi,'').slice(0,40)}catch(_){return ''}}
vend();
// plano sugerido no link puro da equipe (?p=Platinum) – o cliente pode trocar (CEO, 16/12/2026)
(function(){try{const p=new URLSearchParams(location.search).get('p');if(p&&P[p])S.plano=p}catch(_){}})();
if(teste()){const b=document.createElement('div');b.textContent='Modo teste do CEO – valor simbólico de R$ 5,00 por mensalidade';b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:9999;background:#FBBF24;color:#111;font:600 13px Inter,sans-serif;text-align:center;padding:6px';document.body.appendChild(b)}
function dados(aceite){const v=preco(S.plano);return {plano:S.plano,valor:v?v.toFixed(2):'',especie:S.esp==='Gato'?'Gato':'Cão',faixa:FX[S.faixa],porte:S.porte==='g'?'acima de 15 kg':'até 15 kg',tutor:$('f-nome').value.trim(),tel:$('f-tel').value.trim(),cpf:$('f-cpf').value.trim(),email:$('f-email').value.trim(),cep:$('f-cep').value.trim(),end:$('f-end').value.trim(),num:$('f-num').value.trim(),pet:$('f-pet').value.trim(),sexo:$('f-sexo').value,raca:CLI.raca||'',nasc:$('f-nasc').value,kg:CLI.kg||'',cli:CLI.c||'',anos:'',sim:new Date().toLocaleDateString('sv-SE'),aceite:aceite||'',pag:S.pag==='combinado'?'Combinado: adesão no Pix + mensalidade no cartão':'Cartão de crédito',vend:vend(),teste:teste(),saude:'',como:'página 360',ind:''}}
function dadosContrato(c,aceite){return {numero:'(definido na ativação)',plano:c.plano,tutor:c.tutor,cpf:c.cpf,end:[c.end,c.num].filter(Boolean).join(', '),cep:c.cep,tel:c.tel,email:c.email,pet:c.pet,especie:c.especie,raca:c.raca,sexo:c.sexo,nasc:c.nasc,idade:null,peso:'',saude:'',valor:preco(c.plano),bonus:false,sim:c.sim,aceite:aceite?{quando:aceite,canal:'página de vendas · código por e-mail'}:null}}
let ctrPlano=null;
function mostraContrato(){const pl=ctrPlano||S.plano||'Platinum';const sv=S.plano,sp=S.porte;S.plano=pl;if(S.faixa===null){S.faixa=0;S.porte='p';S.esp='Cão'}const c=dados('');S.plano=sv;S.porte=sp;c.plano=pl;if(S.faixa===null){c.faixa=FX[0];c.porte='até 15 kg';c.especie='Cão'}
 const d=dadosContrato(c,null);if(!d.valor){const t={Blue:69.9,Gold:89,Platinum:109.9,Black:289.9}[pl];d.valor=t}
 const fr=$('ctr-frame');fr.onload=()=>{const dd=fr.contentDocument;(dd.fonts&&dd.fonts.ready?dd.fonts.ready:Promise.resolve()).then(()=>setTimeout(()=>paginarCV(dd),80))};fr.srcdoc=cvHTML(d,CAT,NAO_COBRE,LOGO_CV,FOTO_CV);document.querySelectorAll('.ctr-pl button').forEach(b=>b.classList.toggle('on',b.dataset.p===pl))}
function abreDlg(id){try{$(id).showModal()}catch(_){$(id).setAttribute('open','')}}
function fechaDlg(id){try{$(id).close()}catch(_){$(id).removeAttribute('open')}}
function abreContrato(e,pl){e&&e.preventDefault&&e.preventDefault();ctrPlano=pl||null;mostraContrato();abreDlg('dlg-ctr')}
document.querySelectorAll('.ctr-pl button').forEach(b=>b.addEventListener('click',()=>{ctrPlano=b.dataset.p;mostraContrato()}));
$('ctr-pdf').addEventListener('click',()=>{try{const w=$('ctr-frame').contentWindow;w.focus();w.print()}catch(_){}});
document.querySelectorAll('.ctr-click .card').forEach(c=>c.addEventListener('click',e=>abreContrato(e)));
// coberturas do plano (mesma tabela do contrato – CAT)
const CIR_PLANO='Correção de oto-hematoma · Redução de prolapso retal (sutura em bolsa) · Dermorrafia (sutura de ferida) – simples · Amputação de dígito (falange) – simples · Orquiectomia – cão ou gato · Ovariossalpingo-histerectomia (OSH) eletiva – cadela ou gata · Cesariana · Cistotomia · Herniorrafia umbilical · Mastectomia total unilateral – cadela (vinculada à OSH) ou gata · Nodulectomia – simples (até 2 cm) ou intermediária (2 a 5 cm) · Desbridamento cirúrgico · Limpeza de miíase (inclusive grau avançado) · Retirada de berne · Retirada de espinho (ouriço-cacheiro)';
// preço no particular (tabela da clínica, dez/2026, pet até 10 kg) de cada item da franquia – para mostrar quanto ela vale
const PR={consulta_hc:180,consulta_fh:320,vac_can_ad:95,vac_can_fi:95,antirrabica:50,vac_fel_ad:90,vac_fel_fi:90,unha:45,med_amb:90,sedacao:590,hemograma:82.8,creatinina:48.3,ureia:55.2,glicose:28.75,fa:55.2,proteinas:69,ggt:74.75,alt:48.3,ast:48.3,eas:59.8,copro:51.75,pressao:60,internacao:555,semi:1200,tartaro:2900,cir_hc:5170,cir_fh:5170,reembolso:1};
const brl2=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});

// medalha do plano (Gold ouro, Platinum platina, Black) – CEO 09/12/2026
function medalha(pl,tam){const c={Blue:['#E3EEFF','#7FB0F0','#1E5BB4','#123F86'],Gold:['#FFF1B8','#E9B949','#A97B16','#7A5608'],Platinum:['#FFFFFF','#D9DEE5','#A7B0BC','#6E7987'],Black:['#5A6270','#2A2F37','#0B0C0F','#C9CED6']}[pl]||['#fff','#ccc','#999','#666'];const id='md'+pl+Math.random().toString(36).slice(2,6);
 return `<svg class="medalha" viewBox="0 0 64 64" width="${tam||48}" height="${tam||48}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs><path d="M20 40 14 62l9-5 5 7 4-20zM44 40l6 22-9-5-5 7-4-20z" fill="${c[2]}" opacity=".9"/><circle cx="32" cy="26" r="22" fill="url(#${id})" stroke="${c[3]}" stroke-width="2"/><circle cx="32" cy="26" r="16.5" fill="none" stroke="${pl==='Black'?'#C9CED6':'#fff'}" stroke-opacity=".6" stroke-width="1.5"/><g fill="${pl==='Black'?'#E8ECF1':c[3]}"><ellipse cx="32" cy="31" rx="6.2" ry="5"/><ellipse cx="24.5" cy="24" rx="2.6" ry="3.3"/><ellipse cx="29.5" cy="19.5" rx="2.6" ry="3.3"/><ellipse cx="34.5" cy="19.5" rx="2.6" ry="3.3"/><ellipse cx="39.5" cy="24" rx="2.6" ry="3.3"/></g></svg>`}
function abreCob(pl){const t=cvT(pl),E=cvEsc,ent=Object.entries(CAT).filter(([k,v])=>v[t]),lin=ent.map(e=>e[1]);
 const val=(k,v)=>{const r=v[t],p=PR[k];if(!p||r[0]===0)return null;return v.valor?r[0]:r[0]*p*r[2]};
 let totF=0;ent.forEach(([k,v])=>{if(/^vac_(can_fi|fel)|^cir_fh/.test(k))return;const x=val(k,v);if(x)totF+=x});
 const nome=v=>v.n.replace(/ \(informe.*\)$/,'');
 const g={};lin.forEach(v=>{const c=v[t][1];(g[c]=g[c]||[]).push(nome(v).split(';')[0].replace(/, sem custo$/,'').replace(/ \(dose anual\)| \(esquema inicial\)/,'').replace(/ \(.*\)$/,'').replace(/^(Exame|Procedimento|Vacina) – /,''))});
 const tl=Object.keys(g).map(Number).sort((a,b)=>a-b).map(c=>`<div class="cr"><b>${c===0?'Na hora':c+' dias'}</b><ul>${[...new Set(g[c])].map(x=>'<li>'+E(x)+'</li>').join('')}</ul></div>`).join('');
 const ECO={Platinum:{a:1688.70,c:[['Ano com cirurgia','6 consultas, emergência à noite, vacinas, exames da franquia, medicação e sedação, tártaro grau avançado com anestesia, mastectomia com anestesia e centro cirúrgico e 4 dias de internação com medicação',14026.05],['Ano sem cirurgia','6 consultas, emergência à noite, vacinas, exames da franquia, medicação e sedação, tártaro grau avançado com anestesia e 4 dias de internação com medicação',8856.05]]},Black:{a:4548.70,c:[['Ano com cirurgia e semi-intensivo','o ano com cirurgia do Platinum + 2 diárias de semi-intensivo + reembolso de R$ 500',16926.05]]}}[pl];
 const graf=ECO?`<h4>Quanto você economiza no ano</h4><div class="gr">${ECO.c.map(([n,d,v])=>{const pp=Math.round(ECO.a/v*100);return `<div class="gr-c"><div class="gr-t"><b>${n}</b><span>${E(d)}</span></div><div class="gr-l"><span>Particular</span><i style="width:100%" class="gp"></i><em>${brl2(v)}</em></div><div class="gr-l"><span>No ${pl}</span><i style="width:${pp}%" class="gq"></i><em>${brl2(ECO.a)}</em></div><div class="gr-e">Economia de <b>${brl2(v-ECO.a)}</b> no ano</div></div>`}).join('')}</div><div class="cb-max">Só a franquia do ${pl} no ano, sem contar as consultas (ilimitadas), vale até <b>${brl2(totF)}</b> no particular. Cada consulta a mais soma R$ 180.</div><p class="cb-n">Preços da tabela particular da clínica, cão acima de 40 kg e até 6 anos (os valores mais altos da tabela): anestesia inalatória R$ 2.080, mastectomia R$ 2.910, tártaro grau avançado R$ 820, diária de internação R$ 320 + medicação R$ 235, semi-intensivo R$ 1.200, sedação R$ 590, centro cirúrgico R$ 180. Consultas em horário comercial são ilimitadas, cada uma com 1 retorno em até 30 dias. ${pl} = adesão + 12 mensalidades do porte acima de 15 kg. Valores de referência: o mesmo procedimento pode ter valor diferente conforme o tempo, a complexidade do caso, o porte, o horário ou a necessidade de outro profissional; a cobertura do plano não muda.${pl==='Platinum'?' O plano cobre 1 cirurgia por ano: se forem duas no mesmo ano (ex.: mastectomia + castração), cobre uma, a de maior valor, e a outra é particular. A limpeza de tártaro e a anestesia dela não contam como cirurgia: não tiram a cirurgia do ano.':''}</p>`:'';
 const tab=ent.map(([k,v])=>{const r=v[t],x=val(k,v);const vt=x?brl2(x):(r[0]===0&&PR[k]?brl2(PR[k])+' cada':'—');return `<tr><td>${E(nome(v))}${r[2]<1?' <span style="color:#FBBF24">(cobertura '+Math.round(r[2]*100)+'%)</span>':''}<span class="vlm">vale ${vt}</span></td><td>${r[0]===0?'ilimitado':(v.valor?'até R$ 500':r[0])}</td><td>${r[1]===0?'na hora':r[1]+' dias'}</td><td>${Math.round(r[2]*100)}%</td><td class="vl">${vt}</td></tr>`}).join('');
 $('cb-nm').innerHTML='<img class="cb-logo" src="assets/img/planos/'+pl.toLowerCase()+'360.png" alt="'+pl+'">'+'<span>O que cobre o <b>'+pl+'</b></span>';const dg=$('dlg-cob');dg.classList.remove('dlg-blue','dlg-gold','dlg-plat','dlg-black','lt');dg.classList.add({Blue:'dlg-blue',Gold:'dlg-gold',Platinum:'dlg-plat',Black:'dlg-black'}[pl]);if(pl!=='Black')dg.classList.add('lt');
 $('cb-c').innerHTML=`<div class="cb-aut"><b>✓ Já autorizado.</b> O que está na franquia, dentro da quantidade e fora da carência, o veterinário indica e faz na hora: sem guia e sem pedir autorização. Você só confirma o atendimento com o código do app.</div>${graf}<h4>Carências: quando cada serviço passa a valer</h4><div class="cb-tl2">${tl}</div><h4 class="h4c">Coberturas por ano de contrato <small>franquia ≈ ${brl2(totF)}/ano no particular</small></h4><table><tr><th>Serviço</th><th>Quantidade/ano</th><th>Carência</th><th>Cobertura</th><th>Vale no particular</th></tr>${tab}</table><p class="cb-n">Valores da tabela particular da clínica (dez/2026) para pet até 10 kg; pets maiores valem mais. Cirurgia: exemplo da castração (OSH) com anestesia e centro cirúrgico; limpeza de tártaro com anestesia e centro cirúrgico; internação = diária + medicação de internação.</p>
 <p class="cb-n">As quantidades renovam a cada 12 meses e não acumulam. Está no plano, dentro da quantidade e fora da carência? Já está autorizado.${t==='U'?' Blue: o mesmo valor para qualquer peso, muda só pela idade.':''}${t==='G'?' No Gold, a anestesia e a internação valem só para a limpeza de tártaro.':''}</p>
 ${(t==='P'||t==='B')?`<h4>Cirurgias eletivas cobertas (1 por ano, à escolha)</h4><p style="font-size:13.5px;color:#D7EAF0;line-height:1.55">${E(CIR_PLANO)}.</p><p class="cb-n">A anestesia do plano vale para essas cirurgias e para a limpeza de tártaro.</p>`:''}
 ${t==='B'?'<div class="cb-blk"><b>Só no Black</b><ul><li><b>Semi-intensivo:</b> 2 diárias por ano.</li><li><b>Reembolso de até R$ 500 por ano</b>, em qualquer clínica, inclusive aqui: use para hemogasometria, transfusão de sangue, exames extras e o que o seu pet precisar.</li></ul></div>':'<p class="cb-n">Semi-intensivo e reembolso para outros cuidados (como hemogasometria e transfusão) são do Black.</p>'}
 <div class="cb-img"><b>📷 Clube de desconto em imagem</b><span>Raio-x, ultrassom e ecocardiograma com desconto, na unidade de imagem que atende dentro da clínica.</span></div>
 <p class="cb-n">Fora da cobertura: ${E(NAO_COBRE.replace(/ transfusão de sangue \(no Black, pode ser solicitada por reembolso\),/,'').replace(/ semi-intensiva fora do Black,/,'').replace(/ hemogasometria,/,''))}</p>
 <div class="cb-a"><a class="bt sec" href="#" id="cb-ctr">📄 Ver o contrato do ${pl}</a><a class="bt" href="#simular" id="cb-sim">Simular o ${pl}</a></div>`;
 $('cb-ctr').addEventListener('click',e=>{fechaDlg('dlg-cob');abreContrato(e,pl)});
 $('cb-sim').addEventListener('click',()=>fechaDlg('dlg-cob'));
 abreDlg('dlg-cob')}
document.querySelectorAll('.pl2[data-plano]').forEach(c=>c.addEventListener('click',e=>{if(e.target.closest('a'))return;abreCob(c.dataset.plano)}));
$('cb-x').addEventListener('click',()=>fechaDlg('dlg-cob'));
document.querySelectorAll('#bt-contrato,.lk-contrato').forEach(a=>a.addEventListener('click',abreContrato));
$('dlg-x').addEventListener('click',()=>{try{$('dlg-ctr').close()}catch(_){$('dlg-ctr').removeAttribute('open')}});
async function post(o){try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});return await r.json()}catch(_){return {erro:'Sem conexão. Tente de novo ou fale com a gente no WhatsApp (27) 98158-4468.'}}}
function erro(id,t){const e=$(id);if(!t){e.classList.add('oculto');return}e.textContent=t;e.classList.remove('oculto')}
['f-cpf','f-tel','f-cep'].forEach(id=>$(id).addEventListener('input',e=>{let v=dig(e.target.value);if(id==='f-cpf')v=v.slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2');if(id==='f-tel')v=v.slice(0,11).replace(/^(\d{2})(\d)/,'($1) $2').replace(/(\d{5})(\d{1,4})$/,'$1-$2');if(id==='f-cep')v=v.slice(0,8).replace(/(\d{5})(\d)/,'$1-$2');e.target.value=v}));
$('form-dados').addEventListener('submit',async ev=>{ev.preventDefault();const c=dados(aceiteAgora()),f=[];
 if(c.tutor.split(/\s+/).length<2)f.push('nome completo');if(dig(c.cpf).length!==11&&!(CLI.c&&c.cpf===CLI.cpf))f.push('CPF');if(!c.nasc)f.push('data de nascimento do pet');if(dig(c.tel).length<10)f.push('WhatsApp com DDD');if(!/^\S+@\S+\.\S+$/.test(c.email))f.push('e-mail');if(!c.pet)f.push('nome do pet');if(!$('f-sexo').value)f.push('sexo do pet');if(!c.end)f.push('endereço (digite o CEP)');if(!$('f-aceite').checked)f.push('“Li e concordo”');
 if(!S.plano||!preco(S.plano))f.push('simulação do plano');
 if(f.length){erro('erro1','Falta: '+f.join(', ')+'.');return}erro('erro1','');
 const b=$('bt-assinar');b.disabled=true;b.textContent='Enviando…';const r=await post({acao:'iniciar',dados:Object.assign(c,{aceite:aceiteAgora()})});b.disabled=false;b.textContent='Receber código e assinar';
 if(r.erro){if(r.faixa!=null)ajustaFaixa(r.faixa);erro('erro1',r.erro);return}venda={id:r.id,token:r.token,dados:c};$('cod-txt').textContent='Enviamos 6 números para '+(r.email||c.email)+'. Olhe também o spam ou promoções.';passo(4);setTimeout(()=>{try{$('f-cod').focus()}catch(_){}},300)});
$('f-cod').addEventListener('input',e=>{e.target.value=dig(e.target.value).slice(0,6)});
$('bt-reenv').addEventListener('click',async e=>{e.preventDefault();if(!venda)return;const r=await post({acao:'reenviar',id:venda.id,token:venda.token});erro('erro2',r.erro||'Enviamos um novo código.')});
$('bt-fim').addEventListener('click',async()=>{const cod=$('f-cod').value;if(cod.length!==6){erro('erro2','Digite os 6 números do código.');return}
 const b=$('bt-fim');b.disabled=true;b.textContent='Assinando…';erro('erro2','');
 const html=cvHTML(dadosContrato(venda.dados,aceiteAgora()),CAT,NAO_COBRE,LOGO_CV,FOTO_CV);
 const r=await post({acao:'assinar',id:venda.id,token:venda.token,codigo:cod,html,versao:CV_VERSAO});b.disabled=false;b.textContent='Assinar contrato';
 if(r.erro){erro('erro2',r.erro);return}
 const v=preco(S.plano);const st={id:venda.id,token:venda.token,numero:r.numero,enviado:r.enviado,links:r.links||{},adesao:r.adesao,mensalidade:r.mensalidade,total:r.total||(v?2*v:0),forma:r.forma,aviso:r.aviso,desc:!!(v&&r.total&&r.total<2*v-0.01),nome:(venda.dados.tutor||'').split(' ')[0],pet:venda.dados.pet,t:Date.now()};
 try{localStorage.setItem('pe-venda',JSON.stringify(st))}catch(_){}
 pagTela(st,{});passo(5);$('fim').scrollIntoView({behavior:'smooth',block:'center'});acompanha(st)});

// Pagamento (CEO, 12/12/2026): o pagamento abre o Asaas na mesma aba e o Asaas devolve o cliente para cá.
// Pago fica cinza ("pago ✓"); tudo pago → "Parabéns, você acaba de entrar para a família Pet Excellence" + baixar o app.
const APP360='https://gestao.univetvitoria.com.br/assinante/app';
const asaasId='<img class="asaas-pg" src="assets/img/asaas-logo.png" alt="Asaas"><p class="asaas-id">Asaas Gestão Financeira Instituição de Pagamento S.A. · CNPJ 19.540.550/0001-21 · autorizada pelo Banco Central do Brasil · código bancário 461</p>';
function botPag(link,texto,pago,txtPago){return pago?'<div class="bt pago">✓ '+txtPago+'</div>':'<a class="bt" style="width:100%" href="'+encodeURI(link)+'">'+texto+'</a>'}
function pagTela(st,sit){const L=st.links||{},nome=sit.nome||st.nome||'',pet=sit.pet||st.pet||'';
 const ativo=sit.status==='Ativo'||(sit.adesao_paga&&sit.mensalidade_paga);
 let h='<div class="fim-ok"><b>Contrato nº '+st.numero+' assinado ✓</b><p>'+(st.enviado?'A cópia em PDF foi para o seu e-mail.':'A cópia em PDF vai chegar no seu e-mail.')+'</p>';
 if(st.desc)h+='<p>Como você já tem outro pet no plano, a mensalidade deste tem 5% de desconto. A adesão não tem desconto.</p>';
 if(ativo){h+='<div class="parabens"><b>Parabéns'+(nome?', '+nome:'')+'!</b><p>Você acaba de entrar para a família Pet Excellence. Está tudo certo: o plano'+(pet?' d'+(/a$/i.test(pet)?'a ':'o ')+pet:'')+' já está valendo.</p><a class="bt" style="width:100%" href="'+APP360+'">Baixar o app Pet Excellence 360</a><p style="font-size:13px;margin-top:10px">No Android, toque em Instalar. No iPhone: Compartilhar › Adicionar à Tela de Início. Entre com o seu CPF e os 4 últimos números do celular. O link do app também foi para o seu e-mail.</p></div><div class="parabens" style="background:rgba(255,122,26,.10);border-color:rgba(255,122,26,.45)"><b style="font-size:18px;color:#FF9A4D">Venda conosco</b><p>Gostou? Seja afiliado Pet Excellence: link próprio, artes prontas para as redes e 60% da adesão de cada plano vendido pelo seu link. Para maiores de 18 anos.</p><a class="bt" style="width:100%" href="afiliado.html">Quero vender com a Pet Excellence</a></div>'}
 else if(L.adesao&&L.mensalidade){h+=asaasId+'<p>São dois pagamentos, hoje, na página segura do Asaas. Depois de cada um, você volta para esta página.</p>'+botPag(L.adesao,'1. Adesão no Pix'+(st.adesao?' ('+brl(st.adesao)+')':''),sit.adesao_paga,'Adesão paga')+'<div style="height:10px"></div>'+botPag(L.mensalidade,'2. 1ª mensalidade no cartão'+(st.mensalidade?' ('+brl(st.mensalidade)+')':''),sit.mensalidade_paga,'1ª mensalidade paga')+'<p style="font-size:13px;margin-top:10px">'+(sit.adesao_paga||sit.mensalidade_paga?'Falta só '+(sit.adesao_paga?'a 1ª mensalidade no cartão':'a adesão no Pix')+'. ':'')+'As próximas mensalidades são cobradas sozinhas no cartão todo mês.</p>'}
 else if(L.adesao){h+=asaasId+'<p>Agora é só um pagamento, na página segura do Asaas. Depois, você volta para esta página.</p>'+botPag(L.adesao,'Pagar agora: adesão + 1ª mensalidade'+(st.total?' ('+brl(st.total)+')':''),sit.adesao_paga,'Pagamento feito')+'<p style="font-size:13px;margin-top:10px">'+(st.forma==='cartao'?'No cartão, as próximas mensalidades são cobradas sozinhas todo mês. ':'')+'O plano é ativado assim que o pagamento for confirmado.</p>'}
 else h+='<p>'+(st.aviso||'O link seguro de pagamento vai chegar em instantes.')+'</p>';
 $('fim').innerHTML=h+'</div>'}
let acomp=null;function acompanha(st){clearInterval(acomp);let n=0;const tick=async()=>{n++;const r=await post({acao:'situacao',id:st.id,token:st.token}).catch(()=>({}));if(r&&r.ok){pagTela(st,r);if(r.status==='Ativo'||(r.adesao_paga&&r.mensalidade_paga)){clearInterval(acomp);try{localStorage.removeItem('pe-venda')}catch(_){}}}if(n>400)clearInterval(acomp)};tick();acomp=setInterval(tick,4000)}
// voltou do Asaas (ou recarregou a página) com uma venda em andamento: mostra a situação do pagamento
(function(){let st=null;try{st=JSON.parse(localStorage.getItem('pe-venda')||'null')}catch(_){}if(!st||!st.id||Date.now()-st.t>3*864e5)return;
 if(!/[?&]pago=/.test(location.search)&&Date.now()-st.t>6*36e5)return;
 const abre=()=>{try{mostra('compra');pagTela(st,{});passo(5);$('fim').scrollIntoView({block:'center'});acompanha(st)}catch(_){}};if(document.readyState==='complete')abre();else addEventListener('load',abre)})();

// nascimento → faixa de idade certa (o 360 muda a categoria no momento certo com essa data)
function marca(q,v){document.querySelectorAll('[data-q='+q+'] .op').forEach(o=>o.classList.toggle('on',o.dataset.v===String(v)))}
function ajustaFaixa(fx){if(S.faixa===fx)return false;S.faixa=fx;marca('faixa',fx);mostra('q-porte');if(S.esp&&S.porte){planos();mostra('resultado')}return true}
function faixaNasc(d){const a=(Date.now()-Date.parse(d))/(365.25*864e5);return a<7?0:a<12?1:2}
$('f-nasc').max=new Date().toLocaleDateString('sv-SE');
$('f-nasc').addEventListener('change',()=>{const d=$('f-nasc').value,t=$('nasc-txt');if(!d){t.textContent='';return}const a=(Date.now()-Date.parse(d))/(365.25*864e5);if(a<0||a>30){t.className='dica al';t.textContent='Confira a data.';return}
 const fx=faixaNasc(d),ant=S.faixa,mud=ajustaFaixa(fx);const anos=Math.floor(a),m=Math.floor((a-anos)*12);
 t.className='dica '+(mud&&ant!==null?'al':'ok');t.textContent=(anos?anos+(anos>1?' anos':' ano'):'')+(anos&&m?' e ':'')+(m||!anos?m+(m===1?' mês':' meses'):'')+' · faixa '+['jovem (até 6 anos)','adulto (7 a 11 anos)','sênior (12 anos ou mais)'][fx]+(mud&&ant!==null?' – ajustamos o valor do plano.':'')});
$('lk-asaas').addEventListener('click',e=>{e.preventDefault();$('asaas-txt').classList.toggle('oculto')});
// link pessoal enviado pelo 360 (?c=): cadastro já preenchido
async function preencheC(c){const r=await post({acao:'cliente',c});if(!r.ok){return false}
 if(r.previa){const b=document.createElement('div');b.textContent='Prévia da direção: o código e o contrato vão para '+(r.previaEmail||'o seu e-mail')+', valor simbólico, sem cobrança. O cliente não recebe nada.';b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:9999;background:#FBBF24;color:#1a1200;font:600 13px Inter,system-ui,sans-serif;padding:8px 12px;text-align:center';document.body.appendChild(b)}
 CLI.c=c;CLI.cpf=r.cpf;mostraEnvio(r.vendedor||(()=>{const v=new URLSearchParams(location.search).get('v')||'';return /^[A-Za-z]{3,20}$/.test(v)?v.charAt(0)+v.slice(1).toLowerCase():''})());const put=(id,v)=>{if(v&&!$(id).value){$(id).value=v;$(id).dispatchEvent(new Event('input',{bubbles:true}))}};
 put('f-nome',r.nome);put('f-email',r.email);put('f-tel',r.tel);if(r.cpf){$('f-cpf').value=r.cpf;$('f-cpf').addEventListener('focus',function(){if(this.value===CLI.cpf){this.value='';CLI.cpf='#'}},{once:true})}
 if(r.cep){$('f-cep').value=r.cep.replace(/(\d{5})(\d)/,'$1-$2');cepUlt=r.cep}if(r.end){$('f-end').value=r.end}else buscaCep();
 if(r.plano&&P[r.plano])S.plano=r.plano;
 const pets=r.pets||[];const escolhe=pt=>{CLI.raca=pt.r;CLI.kg=pt.kg;$('f-pet').value=pt.n||'';if(/^m/i.test(pt.s||''))$('f-sexo').value='Macho';else if(/^f/i.test(pt.s||''))$('f-sexo').value='Fêmea';
  const esp=/gat|fel/i.test(pt.e||'')?'Gato':'Cão';S.esp=esp;marca('esp',esp);mostra('q-idade');
  if(pt.kg){const g=+pt.kg>15?'g':'p';S.porte=g;marca('porte',g)}
  if(pt.nasc){$('f-nasc').value=pt.nasc;$('f-nasc').dispatchEvent(new Event('change'))}
  if(S.esp&&S.faixa!==null&&S.porte){planos();mostra('resultado');mostra('compra')}
  document.querySelectorAll('#pets-ops .op').forEach(o=>o.classList.toggle('on',o.textContent===pt.n))};
 if(pets.length>1){$('pets-ops').innerHTML='';pets.forEach(pt=>{const b=document.createElement('button');b.type='button';b.className='op';b.textContent=pt.n;b.addEventListener('click',()=>escolhe(pt));$('pets-ops').appendChild(b)});$('c-pets').classList.remove('oculto')}
 const sel=pets.find(x=>x.sel)||pets[0];if(sel)escolhe(sel);
 const n1=(r.nome||'').split(' ')[0];$('pre-ok').innerHTML='Olá'+(n1?', <b>'+cvEsc(n1)+'</b>':'')+'! '+(r.rapido?'Preparamos esta página para você'+(sel&&sel.n?' e '+cvEsc(sel.n):'')+'. Complete o que falta, escolha o plano e assine.':'Seus dados do cadastro da Univet já estão aqui. É só conferir, escolher o plano e assinar.')+(r.plano&&P[r.plano]?' <br>Plano sugerido: <b>'+cvEsc(r.plano)+'</b>. Se preferir outro, é só tocar nele.':'');$('pre-ok').classList.remove('oculto');
 if(!(S.esp&&S.faixa!==null&&S.porte)){mostra('compra')}
 if(!r.proprio)setTimeout(()=>{const alvo=S.esp&&S.faixa!==null&&S.porte?'resultado':'simular';document.getElementById(alvo).scrollIntoView({behavior:'smooth',block:'start'})},400);return true}
(function(){const c=new URLSearchParams(location.search).get('c');if(c)preencheC(c)})();
// Cliente que já é do 360 (CEO, 16/12/2026): digitou o CPF → código no e-mail do cadastro → a página se preenche sozinha.
// Nada do cadastro aparece antes do código (protege os dados de quem só sabe o CPF de outra pessoa).
(function(){const f=$('f-cpf');if(!f)return;let ult='',tk=null;const box=document.createElement('div');box.id='cpf360';box.className='oculto';box.style.cssText='margin:8px 0 4px;padding:12px 14px;border-radius:12px;background:rgba(127,211,230,.12);border:1px solid rgba(127,211,230,.45);font-size:14px;line-height:1.45';(f.closest('.g2')||f.parentElement).after(box);
 const cpfOk=c=>{if(c.length!==11||/^(\d)\1+$/.test(c))return false;const dv=k=>{let s=0;for(let i=0;i<k;i++)s+=+c[i]*(k+1-i);const r=(s*10)%11;return r===10?0:r};return dv(9)===+c[9]&&dv(10)===+c[10]};
 const fecha=()=>{box.classList.add('oculto');box.innerHTML=''};
 f.addEventListener('input',async()=>{const c=dig(f.value);if(CLI.c||c.length!==11||c===ult||!cpfOk(c)){if(c.length<11)fecha();return}ult=c;
  const r=await post({acao:'cpf_360',cpf:c});if(!r||!r.achou){fecha();return}
  const desc=r.planos_ativos>0&&r.planos_ativos<4?'<div style="margin-top:6px">Você já tem plano com a gente: este pet tem <b>5% de desconto</b> na mensalidade.</div>':'';
  if(r.sem_email){box.innerHTML='<b>Você já é cliente da Univet.</b> Ao assinar, ligamos este plano ao seu cadastro.'+desc;box.classList.remove('oculto');return}
  tk=r.t;box.innerHTML='<b>Você já é cliente da Univet!</b> Para trazer os seus dados (endereço, pets e contatos), digite o código que enviamos para '+cvEsc(r.email||'o seu e-mail')+':'+desc+'<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><input id="cpf360c" inputmode="numeric" maxlength="6" placeholder="6 números" style="flex:1;min-width:120px;padding:10px;border-radius:10px;border:1px solid #9cc;font:600 16px Inter,sans-serif;letter-spacing:3px"><button type="button" class="bt" id="cpf360b" style="padding:10px 16px">Usar meus dados</button></div><a href="#" id="cpf360n" style="display:inline-block;margin-top:8px;font-size:13px;color:inherit;opacity:.8">Prefiro digitar</a><div id="cpf360e" style="color:#F87171;font-size:13px;margin-top:4px"></div>';box.classList.remove('oculto');
  $('cpf360n').onclick=e=>{e.preventDefault();fecha()};
  $('cpf360b').onclick=async()=>{const cod=dig($('cpf360c').value);if(cod.length!==6){$('cpf360e').textContent='Digite os 6 números.';return}$('cpf360b').disabled=true;
   const x=await post({acao:'cpf_360_ok',t:tk,codigo:cod,pl:S.plano||''});$('cpf360b').disabled=false;if(!x.ok){$('cpf360e').textContent=x.erro||'Não deu certo. Tente de novo.';return}
   fecha();await preencheC(x.c);CLI.c=x.c;try{$('pre-ok').scrollIntoView({behavior:'smooth',block:'center'})}catch(_){}}})})();
document.querySelectorAll('#clinica .galeria>div').forEach(g=>{g.style.cursor='pointer';g.title='Conheça a Univet Vitória';g.addEventListener('click',()=>window.open('https://www.univetvitoria.com.br/','_blank','noopener'))});

// nome de quem enviou o link (colaborador logado no 360) – CEO 09/12/2026
function mostraEnvio(nome){if(!nome)return;const n=cvEsc(nome),h='<span class="ev-av">'+n.charAt(0)+'</span><span><span class="ev-k">Convite especial</span><span class="ev-n">'+n+'</span><span class="ev-s">da equipe Univet Vitória, convida você para a família <b>Pet Excellence</b></span></span>';['env-h','env-f'].forEach(id=>{$(id).innerHTML=h;$(id).classList.remove('oculto')})}
(function(){const q=new URLSearchParams(location.search);if(q.get('c'))return;const v=(q.get('v')||'').trim();if(/^[A-Za-zÀ-ú]{3,20}$/.test(v))mostraEnvio(v.charAt(0).toUpperCase()+v.slice(1).toLowerCase())})();
document.querySelectorAll('.eco-t button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.eco-t button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.eco-c').forEach(c=>c.classList.toggle('oculto',c.dataset.i!==b.dataset.i))}));

// enviar a página a alguém (CEO, 09/12/2026): compartilhar do celular; leva o código de quem trouxe (?v=)
document.querySelectorAll('[data-compart]').forEach(b=>b.addEventListener('click',async()=>{const q=new URLSearchParams(location.search);let v=(q.get('v')||'').trim();try{if(!v){const em=+localStorage.getItem('pe360_vend_em')||0;if(Date.now()-em<30*864e5)v=localStorage.getItem('pe360_vend')||''}}catch(e){}
 const url='https://petexcellence.com.br/'+(/^[A-Za-z0-9]{2,20}$/.test(v)?'?v='+encodeURIComponent(v):''),txt='Conheça o plano Pet Excellence: os procedimentos do pet já ficam autorizados, com carteirinha no celular. Dá para simular e assinar em poucos minutos:';
 if(navigator.share){try{await navigator.share({title:'Plano Pet Excellence',text:txt,url});return}catch(e){if(e&&e.name==='AbortError')return}}try{navigator.clipboard&&navigator.clipboard.writeText(txt+' '+url)}catch(e){}const w=document.createElement('a');w.href='https://wa.me/?text='+encodeURIComponent(txt+' '+url);w.target='_blank';w.rel='noopener';document.body.appendChild(w);w.click();w.remove()}));

// simulação só abre ao tocar em "Simular" (CEO, 09/12/2026)
function abreSim(){const e=document.getElementById('sim-sec');if(e&&e.classList.contains('oculto')){e.classList.remove('oculto');e.classList.add('surge')}}
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href="#simular"]');if(!a)return;ev.preventDefault();const mp=(a.textContent||'').match(/Simular o (Blue|Gold|Platinum|Black)/);if(mp){S.plano=mp[1];if(S.faixa!==null&&S.porte)try{planos()}catch(_){}}abreSim();setTimeout(()=>document.getElementById('simular').scrollIntoView({behavior:'smooth',block:'start'}),60)},true);
(function(){const q=new URLSearchParams(location.search);if(q.get('c')||q.get('teste')||location.hash==='#simular')abreSim()})();

// Some o aviso de 'Falta: …' assim que a pessoa volta a preencher (verificação 11/12/2026)
document.getElementById('form-dados').addEventListener('input',()=>{const e=document.getElementById('erro1');if(e)e.classList.add('oculto')});
// prévia da tela de pagamento para a direção ver sem pagar nada (?previa-pag): pendente → adesão paga (cinza) → tudo pago (Parabéns)
(function(){if(!/[?&]previa-pag/.test(location.search))return;const st={id:'',token:'',numero:'PE-2026-PREVIA',enviado:true,links:{adesao:'#',mensalidade:'#'},adesao:89.9,mensalidade:89.9,total:179.8,forma:'combinado',nome:'Ana',pet:'Mica',t:Date.now()};
 const ir=()=>{try{mostra('compra');passo(5);pagTela(st,{});$('fim').scrollIntoView({block:'center'});setTimeout(()=>pagTela(st,{adesao_paga:true}),4000);setTimeout(()=>pagTela(st,{adesao_paga:true,mensalidade_paga:true,status:'Ativo',nome:'Ana',pet:'Mica'}),8000)}catch(e){}};
 if(document.readyState==='complete')ir();else addEventListener('load',ir)})();
