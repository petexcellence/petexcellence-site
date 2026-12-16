// Área da EQUIPE Univet na página de vendas (CEO, 16/12/2026): entra com o login do 360, busca o cliente do 360
// (nome, CPF ou telefone), sugere o plano e manda o link já preenchido (ou só o link) pelo WhatsApp.
// A venda fica no código da colaboradora (?v=) e aparece em "Minhas vendas". Nada de CPF/endereço na tela.
(function(){
const API='https://gestao.univetvitoria.com.br/api/venda-plano',SITE='https://petexcellence.com.br/';
const $=s=>document.querySelector(s),dig=x=>String(x||'').replace(/\D/g,'');
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const brl=v=>'R$ '+Number(v||0).toFixed(2).replace('.',',');
const msg=(el,t,ok)=>{$(el).innerHTML=t?'<div class="msg '+(ok?'o':'e')+'">'+esc(t)+'</div>':''};
async function api(b){try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return await r.json()}catch(e){return{erro:'Sem conexão. Tente de novo.'}}}
const K='pe-equipe';let S=null;try{S=JSON.parse(localStorage.getItem(K)||sessionStorage.getItem(K)||'null')}catch(e){}
const guarda=(s,lembrar)=>{S=s;try{(lembrar?localStorage:sessionStorage).setItem(K,JSON.stringify(s))}catch(e){}};
const limpa=()=>{S=null;try{localStorage.removeItem(K);sessionStorage.removeItem(K)}catch(e){}};
// chamada com a sessão do 360; se venceu, renova uma vez
async function comSessao(b){let r=await api(Object.assign({},b,{tok:S&&S.access}));
 if(r&&r.erro==='sessao'&&S&&S.refresh){const n=await api({acao:'equipe_renovar',refresh:S.refresh});if(n.ok){guarda(Object.assign(S,{access:n.access,refresh:n.refresh}),!!localStorage.getItem(K));r=await api(Object.assign({},b,{tok:S.access}))}}
 if(r&&r.erro==='sessao'){limpa();sai();msg('#qMsg','Sua sessão terminou. Entre de novo.')}return r}

// abrir o formulário de entrada da equipe
const abreEq=e=>{e&&e.preventDefault();['#fCad','#fEnt'].forEach(x=>$(x).classList.add('oculto'));$('#fEq').classList.remove('oculto');$('#abCad').className='sec';$('#abEnt').className='sec';setTimeout(()=>$('#qEmail').focus(),50)};
$('#abEq').addEventListener('click',abreEq);
['#abCad','#abEnt'].forEach(x=>$(x).addEventListener('click',()=>$('#fEq').classList.add('oculto')));
if(location.hash==='#equipe')abreEq();

$('#btEq').onclick=async()=>{const email=$('#qEmail').value.trim(),senha=$('#qSenha').value;if(!email||!senha)return msg('#qMsg','Informe o e-mail e a senha do 360.');
 $('#btEq').disabled=true;$('#btEq').textContent='Entrando…';const r=await api({acao:'equipe_entrar',email,senha});$('#btEq').disabled=false;$('#btEq').textContent='Entrar';
 if(!r.ok)return msg('#qMsg',r.erro||'Não foi possível entrar.');$('#qSenha').value='';
 guarda({access:r.access,refresh:r.refresh,nome:r.nome,primeiro:r.primeiro,codigo:r.codigo},$('#qLembrar').checked);abre()};

function sai(){$('#vEq').classList.add('oculto');$('#vInicio').classList.remove('oculto');abreEq()}
$('#qSair').onclick=()=>{limpa();location.href='afiliado.html'};

// modos: cliente da Univet · cliente novo · só o link
let modo='cli',cli=null,pet=null;
const modos={cli:['#qtCli','#qpCli'],novo:['#qtNovo','#qpNovo'],puro:['#qtPuro','#qpPuro']};
Object.keys(modos).forEach(m=>$(modos[m][0]).onclick=()=>{modo=m;Object.keys(modos).forEach(k=>{$(modos[k][0]).className=k===m?'':'sec';$(modos[k][1]).classList.toggle('oculto',k!==m)});$('#qLinkBox').classList.add('oculto');msg('#qGerMsg','')});

// busca no 360
let tb=0;$('#qBusca').addEventListener('input',()=>{clearTimeout(tb);cli=null;pet=null;tb=setTimeout(busca,350)});
async function busca(){const q=$('#qBusca').value.trim();if(q.length<3){$('#qRes').innerHTML='';return}
 $('#qRes').innerHTML='<p class="m">Buscando…</p>';const r=await comSessao({acao:'equipe_buscar',q});if(!r.ok){$('#qRes').innerHTML='';return}
 const L=r.clientes||[];if(!L.length){$('#qRes').innerHTML='<p class="m">Ninguém encontrado no 360. Use "Cliente novo".</p>';return}
 $('#qRes').innerHTML=L.map((c,i)=>'<div class="vg" data-i="'+i+'" style="border:1px solid rgba(127,211,230,.25);border-radius:12px;padding:10px 12px;margin:8px 0;cursor:pointer"><b>'+esc(c.nome)+'</b><div class="m" style="font-size:13px">'+esc([c.cpf,c.tel].filter(Boolean).join(' · '))+'</div>'
  +(c.planos.length?'<div style="font-size:13px;color:var(--ok)">Já tem plano: '+esc(c.planos.join(', '))+' · o próximo pet tem 5% de desconto</div>':'')
  +'<div class="pets" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'+(c.pets.length?c.pets.map(p=>'<button type="button" class="sec" data-p="'+p.id+'" style="padding:6px 10px;font-size:13px">'+esc(p.n)+'</button>').join(''):'<span class="m" style="font-size:13px">sem pet no cadastro: o cliente digita o pet na página</span>')+'</div></div>').join('');
 $('#qRes').querySelectorAll('[data-i]').forEach(d=>d.addEventListener('click',e=>{const c=L[+d.dataset.i];cli=c;const b=e.target.closest('[data-p]');pet=b?b.dataset.p:(cli.pets[0]?cli.pets[0].id:null);
  $('#qRes').querySelectorAll('[data-i]').forEach(x=>x.style.background=x===d?'rgba(52,211,153,.10)':'');d.querySelectorAll('[data-p]').forEach(x=>x.className=x.dataset.p===pet?'':'sec')}))}

// gerar o link
let ULT={link:'',tel:''};
$('#qGerar').onclick=async()=>{msg('#qGerMsg','');const pl=$('#qPlano').value;let r;
 if(modo==='puro'){ULT={link:SITE+'?v='+encodeURIComponent(S.codigo)+(pl?'&p='+pl:'')+'#simular',tel:''};mostra('');return}
 if(modo==='cli'){if(!cli)return msg('#qGerMsg','Toque no cliente (e no pet) da lista.');r=await comSessao({acao:'link_cliente',tutor_id:cli.id,paciente_id:pet||'',vend:S.codigo,pl})}
 else{const nome=$('#qnNome').value.trim(),tel=$('#qnTel').value,pt=$('#qnPet').value.trim();if(!nome&&!pt)return msg('#qGerMsg','Informe ao menos o nome do cliente ou do pet.');
  r=await comSessao({acao:'link_rapido',nome,tel,email:$('#qnEmail').value.trim(),pets:pt?[{n:pt,e:$('#qnEsp').value==='Gato'?'Felina':'Canina'}]:[],vend:S.codigo,pl})}
 if(!r||!r.ok)return msg('#qGerMsg',(r&&r.erro)||'Não consegui gerar o link.');
 ULT={link:r.link,tel:r.tel||(modo==='novo'?dig($('#qnTel').value):'')};mostra(r.validoAte)};
function mostra(ate){$('#qLink').textContent=ULT.link;$('#qLinkBox').classList.remove('oculto');$('#qValido').textContent=ate?'O link preenchido vale até '+ate.split('-').reverse().join('/')+'. O cliente confere, escolhe o plano, assina e paga.':'O cliente preenche, escolhe o plano, assina e paga.'}
const texto=()=>{const n=modo==='cli'&&cli?String(cli.nome).split(' ')[0]:modo==='novo'?$('#qnNome').value.trim().split(' ')[0]:'';
 return 'Olá'+(n?', '+n:'')+'! Aqui é '+S.primeiro+', da Univet Vitória. Com o plano Pet Excellence os procedimentos do seu pet já ficam autorizados: consulta, exames, vacinas e muito mais, com carteirinha no celular. É só conferir, escolher o plano, assinar e pagar pelo celular, em poucos minutos: '+ULT.link};
$('#qWa').onclick=()=>{const f=dig(ULT.tel);window.open('https://wa.me/'+(f.length>=10?(f.startsWith('55')?f:'55'+f):'')+'?text='+encodeURIComponent(texto()),'_blank')};
$('#qShare').onclick=async()=>{if(navigator.share){try{await navigator.share({text:texto()})}catch(e){}}else $('#qWa').click()};
$('#qCopia').onclick=()=>{try{navigator.clipboard.writeText(texto());alert('Mensagem com o link copiada.')}catch(e){prompt('Copie:',texto())}};

async function vendas(){const r=await comSessao({acao:'equipe_vendas'});const V=(r&&r.vendas)||[];
 $('#qVendas').innerHTML=V.length?'<table><tr><th>Plano · pet</th><th>Situação</th></tr>'+V.map(v=>'<tr><td>'+esc(v.plano)+' · '+esc(v.pet)+(v.teste?' <span class="tag am">teste</span>':'')+'<br><span class="m" style="font-size:12px">'+esc(v.cliente)+' · '+esc((v.data||'').split('-').reverse().join('/'))+' · '+esc(v.numero)+(v.mensalidade?' · '+brl(v.mensalidade)+'/mês':'')+'</span></td><td><span class="tag '+(/Ativo/.test(v.situacao)?'ok':/Cancel/.test(v.situacao)?'':'am')+'">'+esc(v.situacao)+'</span></td></tr>').join('')+'</table>'
  :'<p class="m">Nenhuma venda ainda pelo seu código.</p>'}

function abre(){$('#vInicio').classList.add('oculto');$('#vArea').classList.add('oculto');$('#vEq').classList.remove('oculto');window.scrollTo(0,0);
 $('#qNome').textContent=S.primeiro||'';$('#qCod').textContent=S.codigo||'';vendas()}
if(S&&S.access&&!/[?&]demo=1/.test(location.search))abre();
})();
