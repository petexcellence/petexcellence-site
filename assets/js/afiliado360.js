// Área do afiliado Pet Excellence 360 (CEO, 12/12/2026): cadastro (18+, documento e selfie, termo), entrada por código no e-mail
// com "lembrar neste celular", link pessoal, artes para as redes, meta do mês, vendas e comissões, convite de afiliados.
(function(){
const API='https://gestao.univetvitoria.com.br/api/afiliado',SITE='https://petexcellence.com.br/';
const $=s=>document.querySelector(s),Q=new URLSearchParams(location.search),DEMO=Q.get('demo')==='1'||!!window.AF_DEMO;
const brl=v=>'R$ '+Number(v||0).toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const msg=(el,t,ok)=>{$(el).innerHTML=t?'<div class="msg '+(ok?'o':'e')+'">'+esc(t)+'</div>':''};
async function api(b){try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return await r.json()}catch(e){return{erro:'Sem conexão. Tente de novo.'}}}
let SESS=null;try{SESS=localStorage.getItem('pe-afil')||sessionStorage.getItem('pe-afil')}catch(e){}
const IND=(Q.get('a')||'').replace(/[^A-Za-z0-9]/g,'').toUpperCase(),VAGA=Math.min(3,Math.max(0,parseInt(Q.get('vaga'),10)||0));
if(IND){$('#indPor').textContent='Você foi convidado por um afiliado ('+IND+')'+(VAGA?', para a '+VAGA+'ª vaga da rede dele':'')+'.';$('#indPor').classList.remove('oculto')}

// abas
const aba=c=>{$('#fCad').classList.toggle('oculto',!c);$('#fEnt').classList.toggle('oculto',c);$('#abCad').className=c?'':'sec';$('#abEnt').className=c?'sec':''};
$('#abCad').onclick=()=>aba(true);$('#abEnt').onclick=()=>aba(false);
// convite do 360 (CEO, 14/12/2026): nome e e-mail do login chegam cifrados no #c= (nada legível no link)
(async()=>{const m=/[#&]c=([A-Za-z0-9_-]+)/.exec(location.hash);if(!m)return;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 const r=await api({acao:'prefill',t:m[1]});if(r&&r.ok){if(r.nome&&!$('#cNome').value)$('#cNome').value=r.nome;if(r.email&&!$('#cEmail').value)$('#cEmail').value=r.email;aba(true)}})();
$('#cTipo').onchange=()=>{const m=$('#cTipo').value==='mei';$('#bCnpj').classList.toggle('oculto',!m);$('#chTxt').textContent=m?'CNPJ':'CPF'};

// fotos: reduz no próprio celular antes de enviar (documento e selfie)
const fotos={doc:null,selfie:null};
function reduz(file,max){return new Promise((ok,no)=>{const i=new Image(),u=URL.createObjectURL(file);i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.82))};i.onerror=no;i.src=u})}
[['doc','#btDoc','#fDoc','#pDoc'],['selfie','#btSelf','#fSelf','#pSelf']].forEach(([k,bt,inp,pv])=>{$(bt).onclick=()=>$(inp).click();
 $(inp).onchange=async e=>{const f=e.target.files[0];if(!f)return;try{fotos[k]=await reduz(f,1400);$(pv).src=fotos[k];$(pv).classList.remove('oculto');$(bt).textContent='Trocar foto'}catch(x){msg('#cMsg','Não deu para ler esta foto. Tente outra.')}}});

// cadastro
$('#btCad').onclick=async()=>{const d={nome:$('#cNome').value.trim(),cpf:$('#cCpf').value,nascimento:$('#cNasc').value,email:$('#cEmail').value.trim(),celular:$('#cCel').value,tipo:$('#cTipo').value,cnpj:$('#cCnpj').value,doc:fotos.doc,selfie:fotos.selfie,aceite:$('#cAceite').checked,indicado_por:IND,vaga:VAGA||null,versao:'termo-afiliado-2026.12c'};
 if(d.nascimento){const n=new Date(d.nascimento+'T12:00:00'),l=new Date();l.setFullYear(l.getFullYear()-18);if(n>l)return msg('#cMsg','O programa de afiliados é só para maiores de 18 anos.')}
 if(!d.aceite)return msg('#cMsg','Para continuar, leia e aceite o termo do afiliado.');
 $('#btCad').disabled=true;$('#btCad').textContent='Enviando…';
 const r=DEMO?{ok:true,codigo:'AFMICA1'}:await api({acao:'cadastrar',dados:d});
 $('#btCad').disabled=false;$('#btCad').textContent='Criar meu cadastro';
 if(r.erro)return msg('#cMsg',r.erro);
 msg('#cMsg','Cadastro feito! Seu código é '+r.codigo+'. Agora entre com o seu e-mail para ver o seu link.',true);
 setTimeout(()=>{aba(false);$('#eEmail').value=d.email},1800)};

// entrar: código no e-mail
let etapa=1;
$('#btEnt').onclick=async()=>{const email=$('#eEmail').value.trim();if(!email)return msg('#eMsg','Informe o e-mail do cadastro.');
 $('#btEnt').disabled=true;
 if(etapa===1){const r=DEMO?{ok:true}:await api({acao:'pedir_codigo',email});$('#btEnt').disabled=false;if(r.erro)return msg('#eMsg',r.erro);
  etapa=2;$('#bCod').classList.remove('oculto');$('#btEnt').textContent='Entrar';msg('#eMsg','Se este e-mail tiver cadastro, o código de 6 números chegou agora (veja também o lixo eletrônico).',true);$('#eCod').focus();return}
 const r=DEMO?{ok:true,sessao:'demo'}:await api({acao:'entrar',email,codigo:$('#eCod').value,lembrar:$('#eLembrar').checked});$('#btEnt').disabled=false;
 if(!r.ok)return msg('#eMsg',r.erro||'Não foi possível entrar.');
 SESS=r.sessao;try{($('#eLembrar').checked?localStorage:sessionStorage).setItem('pe-afil',SESS)}catch(e){}
 abrir()};

// ganho estimado por venda (adesão = 1 mensalidade; líquido ≈ menos taxa do cartão e imposto da Pet; 60%)
const MEDIA={Blue:69.90,Gold:89.00,Platinum:109.90,Black:289.90},FAT=.90;
let PCT=.6;const ganho=n=>{const pl=n*MEDIA.Platinum*FAT*PCT;return brl(pl)+' (Platinum)'};

const DADOS_DEMO={ok:true,nome:'Mica Teste',codigo:'AFMICA1',tipo:'pf',meta:5,conferido:false,mes_vendas:2,rede:1,regras:{ligado:true,n1:10,n2:5,n3:3},
 vendas:[{numero:'PE-2026-0101',pet:'Thor',cliente:'Ana',plano:'Platinum',status:'Ativo',data:'2026-12-03',com:{situacao:'aguardando'}},{numero:'PE-2026-0094',pet:'Luna',cliente:'Carla',plano:'Gold',status:'Ativo',data:'2026-11-18',com:{situacao:'liberada',bruto:37.74,inss:4.15,irrf:0,liquido:33.59,id:'x',rpa:true}}],
 bonus:[{nivel:1,numero:'PE-2026-0099',plano:'Black',situacao:'aguardando',liquido:null}]};

async function abrir(){const d=DEMO?DADOS_DEMO:await api({acao:'painel',sessao:SESS});
 if(d.erro){try{localStorage.removeItem('pe-afil');sessionStorage.removeItem('pe-afil')}catch(e){}SESS=null;$('#vArea').classList.add('oculto');$('#vInicio').classList.remove('oculto');if(d.erro!=='sessao')msg('#eMsg',d.erro);aba(false);return}
 $('#vInicio').classList.add('oculto');$('#vArea').classList.remove('oculto');window.scrollTo(0,0);
 $('#aNome').textContent=String(d.nome||'').split(' ')[0];
 const link=SITE+'?v='+d.codigo;$('#aLink').textContent=link;
 const c=$('#aConf');if(!d.conferido){c.className='msg e';c.textContent='Estamos conferindo o seu documento. Você já pode divulgar; o Pix das comissões é liberado depois da conferência.';c.classList.remove('oculto')}else c.classList.add('oculto');
 // textos e artes
 const texto='Conhece o plano de saúde Pet Excellence 360? Os procedimentos já estão autorizados: sem guia, sem ligar para operadora, numa clínica 24 h em Vitória. A partir de R$ 69,90/mês. Simule em 3 toques: '+link;
 artes(link);
 const share=async(arte)=>{const blob=arte?await new Promise(ok=>$(arte).toBlob(ok,'image/jpeg',.9)):null;
  if(blob&&navigator.canShare){const f=new File([blob],'pet-excellence-360.jpg',{type:'image/jpeg'});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:texto});return true}catch(e){return true}}}
  return false};
 const baixar=(id,nome)=>{const a=document.createElement('a');a.href=$(id).toDataURL('image/jpeg',.9);a.download=nome;a.click()};
 const copia=(t,ok)=>{try{navigator.clipboard.writeText(t);alert(ok)}catch(e){prompt('Copie:',t)}};
 $('#shWa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(texto),'_blank');
 $('#shSt').onclick=async()=>{if(!(await share('#cvStory'))){baixar('#cvStory','status-pet-excellence.jpg');copia(texto,'Arte salva e texto copiado. Abra o WhatsApp › Atualizações › Status e escolha a arte.')}};
 $('#shIg').onclick=async()=>{if(!(await share('#cvFeed'))){baixar('#cvFeed','post-pet-excellence.jpg');copia(texto,'Arte salva e texto copiado. Abra o Instagram, escolha a arte e cole o texto na legenda. Ponha o link na bio.')}};
 $('#shStory').onclick=async()=>{if(!(await share('#cvStory'))){baixar('#cvStory','story-pet-excellence.jpg');copia(link,'Arte salva e link copiado. No story, use o adesivo "Link" e cole.')}};
 $('#shFb').onclick=()=>window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link),'_blank');
 $('#shTt').onclick=async()=>{if(!(await share('#cvStory'))){baixar('#cvStory','tiktok-pet-excellence.jpg');copia(texto,'Arte salva e texto copiado. No TikTok, crie com a foto e cole o texto. Ponha o link na bio.')}};
 $('#shCp').onclick=()=>copia(link,'Link copiado.');$('#shTx').onclick=()=>copia(texto,'Texto copiado.');
 $('#shBx').onclick=()=>{baixar('#cvFeed','post-pet-excellence.jpg');setTimeout(()=>baixar('#cvStory','story-pet-excellence.jpg'),400)};
 // meta
 const CAT=[['Bronze',0,60],['Prata',5,65],['Ouro',15,70]];const nv=(d.vendas||[]).filter(v=>v.com&&['liberada','agendada','paga'].includes(v.com.situacao)).length;
 const ci=CAT.filter(c=>nv>=c[1]).length-1,ca=CAT[ci],px=CAT[ci+1];PCT=ca[2]/100;
 $('#aCat').innerHTML='Sua categoria: <b>'+ca[0]+' · '+ca[2]+'%</b> da adesão líquida'+(px?' · faltam '+(px[1]-nv)+' venda(s) para '+px[0]+' ('+px[2]+'%)':' · categoria máxima');
 const sel=$('#aMeta');sel.innerHTML=[1,2,3,5,8,10,15,20,30].map(n=>'<option '+(n===d.meta?'selected':'')+'>'+n+'</option>').join('');
 const pinta=()=>{const m=+sel.value,f=d.mes_vendas||0;$('#aGanho').textContent=ganho(m);$('#aBarra').style.width=Math.min(100,f/m*100)+'%';$('#aProg').textContent=f+' de '+m+' planos este mês'+(f>=m?' · meta batida!':' · faltam '+(m-f))};
 sel.onchange=()=>{pinta();if(!DEMO)api({acao:'meta',sessao:SESS,meta:+sel.value})};pinta();
 // vendas
 const SIT={aguardando:['aguardando a 1ª mensalidade','am'],liberada:['liberada','ok'],agendada:['Pix agendado','ok'],paga:['paga','ok'],cancelada:['cancelada','']};
 const V=d.vendas||[];
 $('#aVendas').innerHTML=V.length?'<table><tr><th>Plano</th><th>Situação</th><th>Você recebe</th></tr>'+V.map(v=>{const k=v.com||{},s=SIT[k.situacao]||['aguardando ativação','am'];
  return '<tr><td>'+esc(v.plano)+' · '+esc(v.pet)+'<br><span class="m" style="font-size:12px">'+esc(v.cliente)+' · '+esc((v.data||'').split('-').reverse().join('/'))+'</span></td><td><span class="tag '+s[1]+'">'+s[0]+'</span></td><td>'+(k.liquido!=null?brl(k.liquido)+(k.rpa?'<br><a href="#" data-rpa="'+k.id+'" style="color:var(--c);font-size:12px">ver recibo</a>':''):'—')
   +(d.tipo==='mei'&&k.situacao==='liberada'&&!k.nota?'<br><a href="#" data-nota="'+k.id+'" style="color:var(--o);font-size:12px">enviar nota fiscal</a>':'')+'</td></tr>'}).join('')+'</table>'
  :'<p class="m">Nenhuma venda ainda. Comece pelo WhatsApp: mande o seu link para 10 pessoas que você conhece e que têm pet.</p>';
 document.querySelectorAll('[data-rpa]').forEach(a=>a.onclick=async e=>{e.preventDefault();const r=await api({acao:'rpa',sessao:SESS,id:a.dataset.rpa});if(r.html){const w=window.open('','_blank');w.document.write(r.html)}});
 document.querySelectorAll('[data-nota]').forEach(a=>a.onclick=e=>{e.preventDefault();const i=document.createElement('input');i.type='file';i.accept='application/pdf';i.onchange=()=>{const f=i.files[0];if(!f)return;if(f.size>3e6)return alert('A nota precisa ter até 3 MB.');const rd=new FileReader();rd.onload=async()=>{const r=await api({acao:'nota',sessao:SESS,id:a.dataset.nota,pdf:rd.result,nome:f.name});alert(r.ok?'Nota enviada.':(r.erro||'Não foi possível enviar.'));abrir()};rd.readAsDataURL(f)};i.click()});
 // rede
 const R=d.regras||{};
 if(R.ligado){$('#aRede').classList.remove('oculto');const conv=SITE+'afiliado.html?a='+d.codigo;$('#aConv').textContent=conv;
  const tconv='Estou indicando o plano de saúde pet Pet Excellence 360 e ganhando a cada venda. Entrar é grátis: '+conv;
  $('#cvWa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(tconv),'_blank');$('#cvCp').onclick=()=>copia(tconv,'Convite copiado.');
  $('#aRedeN').textContent='';
   const PV=[0,R.n1||10,R.n2||7,R.n3||5],VG=d.vagas||[1,2,3].map(v=>({vaga:v,nome:null}));
   const box=$('#aVagas');if(box){box.innerHTML=VG.map(x=>'<div class="vg'+(x.nome?' ok':'')+'"><b>'+x.vaga+'ª vaga · '+PV[x.vaga]+'%</b><span>'+(x.nome?x.nome+' · cadastro concluído':'livre')+'</span>'+(x.nome?'':'<button data-vg="'+x.vaga+'">Convidar para esta vaga</button>')+'</div>').join('');
    box.querySelectorAll('[data-vg]').forEach(b=>b.onclick=()=>{const v=b.dataset.vg,l=SITE+'afiliado.html?a='+d.codigo+'&vaga='+v,t='Quero você na minha equipe de vendas do plano de saúde pet Pet Excellence 360. Entrar é grátis, é só fazer o cadastro: '+l;if(navigator.share)navigator.share({text:t}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')})}
  const B=d.bonus||[];$('#aBonus').innerHTML=B.length?'<table><tr><th>Venda do seu time</th><th>Situação</th><th>Você recebe</th></tr>'+B.map(k=>{const s=SIT[k.situacao]||['aguardando','am'];return '<tr><td>'+esc(k.plano)+' · nível '+k.nivel+'</td><td><span class="tag '+s[1]+'">'+s[0]+'</span></td><td>'+(k.liquido!=null?brl(k.liquido):'—')+'</td></tr>'}).join('')+'</table>':''}
 $('#btSair').onclick=async()=>{if(!DEMO)await api({acao:'sair',sessao:SESS});try{localStorage.removeItem('pe-afil');sessionStorage.removeItem('pe-afil')}catch(e){}location.href='afiliado.html'};
}

// artes com o link do afiliado (feed 1080x1350 e story 1080x1920), montadas no próprio celular
function artes(link){const img=new Image();img.onload=()=>{[['#cvFeed',1080,1350],['#cvStory',1080,1920]].forEach(([id,W,H])=>{const c=$(id);c.width=W;c.height=H;const x=c.getContext('2d');
  const k=Math.max(W/img.width,H*.62/img.height),iw=img.width*k,ih=img.height*k;x.fillStyle='#0A2533';x.fillRect(0,0,W,H);x.drawImage(img,(W-iw)/2,0,iw,ih);
  const fim=Math.min(ih,H),g=x.createLinearGradient(0,fim*.55,0,fim);g.addColorStop(0,'rgba(10,37,51,0)');g.addColorStop(1,'rgba(10,37,51,1)');x.fillStyle=g;x.fillRect(0,0,W,fim+2);
  const y0=H*(H>1500?.6:.56);x.fillStyle='#FF7A1A';x.beginPath();x.roundRect(70,y0-70,130,58,12);x.fill();x.fillStyle='#fff';x.font='800 40px Inter';x.fillText('360',92,y0-26);
  x.fillStyle='#E8F4F8';x.font='700 46px Inter';x.fillText('Pet Excellence',220,y0-26);
  x.font='700 72px Inter';x.fillStyle='#fff';x.fillText('Procedimentos',70,y0+70);x.fillStyle='#7FD3E6';x.fillText('já autorizados.',70,y0+155);
  x.fillStyle='#CFE3EA';x.font='400 40px Inter';x.fillText('Sem guia, sem ligar para operadora.',70,y0+230);x.fillText('Clínica 24 h em Vitória. A partir de R$ 69,90/mês.',70,y0+285);
  x.fillStyle='#FF7A1A';x.beginPath();x.roundRect(70,H-230,W-140,120,24);x.fill();x.fillStyle='#fff';x.font='700 40px Inter';x.textAlign='center';
  x.fillText('Simule em 3 toques',W/2,H-180);x.font='600 34px Inter';x.fillText(link.replace('https://',''),W/2,H-132);x.textAlign='left'})};
 img.src='assets/img/nova/h-tutora.jpg'}

if(Q.get('demo')==='1'||(SESS&&!window.AF_DEMO))abrir();
})();
