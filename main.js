
/* ===== SET THIS: your free key from web3forms.com (emails go to the address you registered there) ===== */
var WEB3FORMS_KEY="674dd364-ff34-4b6e-b7ca-3b50cba29f6b";
document.querySelectorAll('form[action*="web3forms"]').forEach(function(f){f.querySelector('[name=access_key]').value=WEB3FORMS_KEY;f.querySelector('[name=redirect]').value=location.origin+location.pathname.replace(/[^\/]*$/,'')+'thanks.html';f.addEventListener('submit',function(){var c=[].slice.call(f.querySelectorAll('input[name=service]:checked')).map(function(x){return x.value});var h=f.querySelector('[name=services]');if(h){h.value=c.join(', ');f.querySelectorAll('input[name=service]').forEach(function(x){x.disabled=true})}})});
var bg=document.querySelector('.burger'),nv=document.getElementById('nav');bg.onclick=function(){bg.setAttribute('aria-expanded',nv.classList.toggle('open'))};
document.getElementById('yr').textContent=new Date().getFullYear();
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});document.querySelectorAll('.rv').forEach(function(x){io.observe(x)});
document.querySelectorAll('form.ms').forEach(function(f){var fs=f.querySelectorAll('fieldset'),pr=f.querySelectorAll('.prog i'),lb=f.querySelector('.stl'),bk=f.querySelector('.bk'),nx=f.querySelector('.nx'),sb=f.querySelector('.sb'),i=0;
function go(n){i=n;fs.forEach(function(x,j){x.classList.toggle('a',j===n)});pr.forEach(function(x,j){x.classList.toggle('d',j<=n)});lb.textContent='Step '+(n+1)+' of '+fs.length+': '+fs[n].dataset.l;bk.style.visibility=n?'visible':'hidden';nx.hidden=n===fs.length-1;sb.hidden=n!==fs.length-1}
nx.onclick=function(){var ok=true;fs[i].querySelectorAll('input,select,textarea').forEach(function(e){if(ok&&!e.checkValidity()){e.reportValidity();ok=false}});if(ok){go(i+1);f.scrollIntoView({behavior:'smooth',block:'start'})}};
bk.onclick=function(){go(i-1)};f.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'&&i<fs.length-1){e.preventDefault();nx.click()}});go(0)});
var q=new URLSearchParams(location.search),sv=q.get('service'),ps=q.get('position');
if(sv)document.querySelectorAll('input[name=service]').forEach(function(c){if(sv.split(',').indexOf(c.value)>-1)c.checked=true});
if(ps){var sl=document.querySelector('select[name=position]');if(sl)sl.value=ps}
var ob=document.getElementById('opts');if(ob){var bc=document.querySelectorAll('#bchips span'),bl=document.getElementById('bld'),cp=document.getElementById('bcap');
var SN=['Cleaning','Security','Pest Control','Stewarding','Car Wash','Manpower'];
ob.querySelectorAll('button').forEach(function(b){b.onclick=function(){ob.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var s=b.dataset.s.split(',').map(Number);bc.forEach(function(c,j){c.classList.toggle('on',s.indexOf(j)>-1)});cp.textContent=b.dataset.c;bl.href='request-quote.html?service='+encodeURIComponent(s.length>5?'Multiple Services':s.map(function(k){return SN[k]}).join(','))+'#form'}});ob.querySelectorAll('button')[1].click()}
