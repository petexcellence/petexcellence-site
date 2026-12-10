(function(){var sec=document.getElementById('dm-sec');if(!sec)return;var dm=sec.querySelector('.dm'),mao=sec.querySelector('.dm-mao'),res=sec.querySelector('.dm-res'),alvos=[0,1,2].map(function(k){return sec.querySelector('[data-k="'+k+'"]')}),rodando=false,tm=[];
function esconde(){sec.classList.add('fora');tm.forEach(clearTimeout)}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#simular"],[data-plano]');if(a)esconde()},true);
function vai(el){var r=el.getBoundingClientRect(),c=dm.getBoundingClientRect();mao.style.transform='translate('+(r.left-c.left+r.width/2-12)+'px,'+(r.top-c.top+r.height/2-6)+'px)'}
function roda(){if(rodando||sec.classList.contains('fora'))return;rodando=true;window.__demoAte=Date.now()+2300;alvos.forEach(function(a){a.classList.remove('on')});res.classList.remove('on');vai(alvos[0]);mao.classList.add('on');
 alvos.forEach(function(a,i){tm.push(setTimeout(function(){vai(a)},250+i*650));tm.push(setTimeout(function(){a.classList.add('on')},520+i*650))});
 tm.push(setTimeout(function(){res.classList.add('on');mao.classList.remove('on');window.dispatchEvent(new Event('demo-fim'))},2300));tm.push(setTimeout(function(){rodando=false},4200))}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&x.intersectionRatio>.6)roda()})},{threshold:[.6]});io.observe(dm)}else roda();
})();
