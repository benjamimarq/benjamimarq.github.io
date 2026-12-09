(function(){
'use strict';
var D=window.DATA,P=D.projects,H=D.heroes;
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(n,dec){return n.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
function decs(n){var s=String(n);var i=s.indexOf('.');return i<0?0:s.length-i-1}

/* ---------- capa: croquis em escada */
var panes=$('#panes');
panes.innerHTML=P.map(function(p,i){var h=H[i];
  return '<a class="pane" href="#projeto-'+(i+1)+'" aria-label="Abrir projeto '+p.n+': '+esc(p.nome)+'">'+
  '<img class="ph" src="'+h.photo+'" alt="" width="'+h.w+'" height="'+h.h+'">'+
  '<img class="sk" src="'+h.sketch+'" alt="" width="'+h.w+'" height="'+h.h+'">'+
  '<span class="go">Abrir →</span>'+
  '<span class="cap"><b>'+p.n+'</b><span>'+esc(p.curto)+'<br>'+esc(p.local)+' · '+esc(p.ano)+'</span></span></a>'}).join('');
$$('.pane',panes).forEach(function(a){
  a.addEventListener('pointermove',function(e){var r=a.getBoundingClientRect();a.style.setProperty('--x',(e.clientX-r.left)+'px');a.style.setProperty('--y',(e.clientY-r.top)+'px')});
  a.addEventListener('pointerleave',function(){a.style.setProperty('--x','50%');a.style.setProperty('--y','50%')});
});

/* ---------- índice */
var rows=$('#rows'),peek=$('#peek');
rows.innerHTML=P.map(function(p,i){
  return '<a class="row" href="#projeto-'+(i+1)+'" style="--c:'+p.cor+'" data-i="'+i+'">'+
  '<span class="rn">'+p.n+'</span><span class="rt">'+esc(p.nome)+'</span>'+
  '<span class="rm"><b>'+esc(p.tipo)+'</b>'+esc(p.local)+' · '+esc(p.ano)+'</span>'+
  '<span class="rm"><b>'+esc(p.meta[3][0])+'</b>'+esc(p.meta[3][1])+'</span>'+
  '<span class="ra" aria-hidden="true">→</span>'+
  '<img class="rth" src="'+p.img.hero[0].src+'" alt="" loading="lazy" width="64" height="64"></a>'}).join('');
$$('.row',rows).forEach(function(r){
  var p=P[+r.dataset.i];
  r.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;peek.src=p.img.hero[0].src;peek.classList.add('on')});
  r.addEventListener('pointermove',function(e){peek.style.left=(e.clientX+190)+'px';peek.style.top=e.clientY+'px'});
  r.addEventListener('pointerleave',function(){peek.classList.remove('on')});
});

/* ---------- contagem animada */
function countUp(node){
  var to=+node.dataset.to,d=+node.dataset.d||0;
  if(RM){node.textContent=fmt(to,d);return}
  var t0=null,dur=1100;
  function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur);k=1-Math.pow(1-k,3);node.textContent=fmt(to*k,d);if(k<1)requestAnimationFrame(step)}
  requestAnimationFrame(step);
}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;io.unobserve(e.target);
  if(e.target.classList.contains('bars'))e.target.classList.add('in');
  $$('[data-to]',e.target).forEach(countUp);
})},{threshold:.25}):null;
function watch(n){if(io)io.observe(n)}

/* ---------- perfil */
var stats=$('#stats');
stats.innerHTML=[[5,'+','anos de experiência'],[4,'','escritórios e órgãos'],[10,'','softwares de projeto']].map(function(s){
  return '<div class="stat"><b><span data-to="'+s[0]+'" data-d="0">'+s[0]+'</span>'+s[1]+'</b><span>'+s[2]+'</span></div>'}).join('');
watch(stats);
var bars=$('#bars');
bars.innerHTML=D.soft.map(function(s){
  return '<button type="button" class="bar" aria-pressed="false" data-s="'+esc(s[0])+'" style="--v:'+s[1]+'%"><span class="bn"><span>'+esc(s[0])+'</span><i>'+s[1]+'%</i></span><span class="bt"><span class="bf"></span></span></button>'}).join('');
watch(bars);

/* ---------- experiência */
var jobsEl=$('#jobs');
jobsEl.innerHTML=D.exp.map(function(j,i){
  return '<article class="job" data-open="'+(i===0)+'" data-i="'+i+'">'+
  '<button type="button" class="job-h" aria-expanded="'+(i===0)+'" aria-controls="jp'+i+'">'+
  '<span class="jp">'+esc(j.per)+'</span>'+
  '<span class="jc">'+esc(j.cargo)+'<small>'+esc(j.org)+'</small></span>'+
  '<span class="jt">'+(j.tipo?esc(j.tipo):'')+'</span><span class="jx" aria-hidden="true">+</span></button>'+
  '<div class="job-p" id="jp'+i+'">'+
  '<div><h4>Áreas de atuação</h4><div class="chips">'+j.areas.map(function(a){return '<span class="chip">'+esc(a)+'</span>'}).join('')+'</div></div>'+
  '<div><h4>Responsabilidades</h4><ul class="resp">'+j.resp.map(function(a){return '<li>'+esc(a)+'</li>'}).join('')+'</ul></div>'+
  '<div><h4>Softwares</h4><div class="chips">'+j.soft.map(function(a){return '<span class="chip sw" data-sw="'+esc(a)+'">'+esc(a)+'</span>'}).join('')+'</div></div>'+
  '</div></article>'}).join('');
$$('.job-h',jobsEl).forEach(function(b){b.addEventListener('click',function(){
  var job=b.parentNode,o=job.dataset.open!=='true';job.dataset.open=o;b.setAttribute('aria-expanded',o)})});
var ALIAS={'Office':'Excel'};
var cur=null,filter=$('#filter'),ftxt=$('#filtertxt'),tip=$('#softtip');
function setFilter(name){
  cur=name;
  $$('.bar',bars).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===name)});
  var key=name?(ALIAS[name]||name):null,n=0;
  $$('.job',jobsEl).forEach(function(job){
    var hit=!!key&&D.exp[+job.dataset.i].soft.indexOf(key)>=0;
    job.classList.toggle('hit',hit);job.classList.toggle('dim',!!key&&!hit);
    if(hit){n++;job.dataset.open='true';$('.job-h',job).setAttribute('aria-expanded','true')}
    $$('.chip.sw',job).forEach(function(c){c.classList.toggle('m',!!key&&c.dataset.sw===key)});
  });
  filter.hidden=!name;
  if(name)ftxt.textContent=name+(key!==name?' (via '+key+')':'')+' aparece em '+n+(n===1?' experiência':' experiências')+'.';
  tip.textContent=name?'Mostrando onde '+name+' foi usado, na seção Experiência.':'Clique em um software para ver onde foi usado.';
}
$$('.bar',bars).forEach(function(b){b.addEventListener('click',function(){
  var on=cur!==b.dataset.s;setFilter(on?b.dataset.s:null);
  if(on)$('#experiencia').scrollIntoView({behavior:RM?'auto':'smooth'});
})});
$('#filterclr').addEventListener('click',function(){setFilter(null)});

/* ---------- contato */
$('#copy').addEventListener('click',function(){
  var b=this,t=$('#mail').textContent;
  function ok(){b.textContent='Copiado';setTimeout(function(){b.textContent='Copiar'},1800)}
  try{navigator.clipboard.writeText(t).then(ok,fallback)}catch(e){fallback()}
  function fallback(){try{var r=document.createRange();r.selectNodeContents($('#mail'));var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selecionado'}catch(e){}}
});

/* ---------- topo: progresso e seção ativa */
var prog=$('#prog'),navs=$$('.top nav a'),secs=['projetos','perfil','experiencia','contato'].map(function(id){return document.getElementById(id)});
function onScroll(){
  var h=document.documentElement,max=h.scrollHeight-innerHeight;
  prog.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
  var y=scrollY+innerHeight*.35,act=null;
  secs.forEach(function(s){if(s.offsetTop<=y)act=s.id});
  navs.forEach(function(a){a.classList.toggle('on',a.dataset.sec===act)});
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

/* ---------- lightbox */
var lb=$('#lb'),stage=$('#lbstage'),img=$('#lbimg'),lcap=$('#lbcap'),lcount=$('#lbcount');
var L={list:[],i:0,s:1,x:0,y:0,fit:1,nw:1,nh:1,open:false,ret:null};
function apply(){img.style.transform='translate('+L.x+'px,'+L.y+'px) scale('+L.s+')'}
function fitImg(){
  var W=stage.clientWidth,Hh=stage.clientHeight;
  L.fit=Math.min(W/L.nw,Hh/L.nh,1.6);
  L.s=L.fit;L.x=(W-L.nw*L.s)/2;L.y=(Hh-L.nh*L.s)/2;apply();
}
function zoomAt(f,cx,cy){
  var ns=Math.max(L.fit*.5,Math.min(L.fit*8,L.s*f));f=ns/L.s;
  L.x=cx-(cx-L.x)*f;L.y=cy-(cy-L.y)*f;L.s=ns;apply();
}
function showLb(i){
  L.i=(i+L.list.length)%L.list.length;var it=L.list[L.i];
  img.onload=function(){L.nw=img.naturalWidth;L.nh=img.naturalHeight;img.style.width=L.nw+'px';img.style.height=L.nh+'px';fitImg()};
  img.style.background=it.bg||'#EFEDE8';
  img.alt=it.alt||'';img.src=it.src;
  if(img.complete&&img.naturalWidth){img.onload()}
  lcap.textContent=it.cap||it.alt||'';
  lcount.textContent=L.list.length>1?(L.i+1)+' / '+L.list.length:'';
  $('#lbprev').hidden=$('#lbnext').hidden=L.list.length<2;
}
function openLb(list,i){
  L.list=list;L.open=true;L.ret=document.activeElement;lb.hidden=false;showLb(i);$('#lbx').focus();
}
function closeLb(){lb.hidden=true;L.open=false;if(L.ret&&L.ret.focus)try{L.ret.focus()}catch(e){}}
$('#lbx').addEventListener('click',closeLb);
$('#lbprev').addEventListener('click',function(){showLb(L.i-1)});
$('#lbnext').addEventListener('click',function(){showLb(L.i+1)});
$('#lbin').addEventListener('click',function(){zoomAt(1.4,stage.clientWidth/2,stage.clientHeight/2)});
$('#lbout').addEventListener('click',function(){zoomAt(1/1.4,stage.clientWidth/2,stage.clientHeight/2)});
$('#lbfit').addEventListener('click',fitImg);
stage.addEventListener('wheel',function(e){e.preventDefault();var r=stage.getBoundingClientRect();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)},{passive:false});
var ptrs={},last=null,pd=0;
stage.addEventListener('pointerdown',function(e){
  ptrs[e.pointerId]={x:e.clientX,y:e.clientY};try{stage.setPointerCapture(e.pointerId)}catch(x){}
  stage.classList.add('drag');last={x:e.clientX,y:e.clientY};pd=0;
});
stage.addEventListener('pointermove',function(e){
  if(!ptrs[e.pointerId])return;
  ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
  var ids=Object.keys(ptrs);
  if(ids.length>=2){
    var a=ptrs[ids[0]],b=ptrs[ids[1]],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(pd){var r=stage.getBoundingClientRect();zoomAt(d/pd,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top)}
    pd=d;return;
  }
  L.x+=e.clientX-last.x;L.y+=e.clientY-last.y;last={x:e.clientX,y:e.clientY};apply();
});
function up(e){delete ptrs[e.pointerId];pd=0;if(!Object.keys(ptrs).length)stage.classList.remove('drag');else{var k=Object.keys(ptrs)[0];last=ptrs[k]}}
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('dblclick',function(e){
  var r=stage.getBoundingClientRect();
  if(L.s>L.fit*1.2)fitImg();else zoomAt(Math.min(3,L.fit*3)/L.s,e.clientX-r.left,e.clientY-r.top);
});
addEventListener('resize',function(){if(L.open)fitImg()});

/* ---------- projeto em tela cheia */
var proj=$('#proj'),curP=-1,projRet=null;
function figs(list,cls){
  return list.map(function(it,i){
    return '<figure class="ph-f '+(cls||'')+'"><img src="'+it.src+'" alt="'+esc(it.alt||'')+'" loading="lazy" width="'+it.w+'" height="'+it.h+'"><figcaption>'+esc(it.cap||it.alt||'')+'</figcaption><button type="button" data-lb="'+i+'" aria-label="Ampliar: '+esc(it.alt||'imagem')+'"></button></figure>'}).join('');
}
function viewerHTML(id,list,label){
  if(!list||!list.length)return '';
  return '<div class="viewer" data-v="'+id+'">'+
  '<div class="vframe" tabindex="0" role="button" aria-label="Ampliar imagem"><img alt=""><span class="zb">Ampliar +</span></div>'+
  '<div class="vcap"><div class="vtabs">'+list.map(function(it,i){return '<button type="button" data-t="'+i+'" aria-pressed="'+(i===0)+'">'+esc(it.alt)+'</button>'}).join('')+'</div><p></p></div></div>';
}
function render(i){
  var p=P[i],g=p.img,nx=P[(i+1)%P.length],pv=P[(i+P.length-1)%P.length];
  var h='';
  h+='<div class="pj-bar"><button type="button" id="pjx">← Projetos</button><span class="mid"><b>'+p.n+'</b> / 05 · '+esc(p.curto)+'</span><span class="nav"><a href="#projeto-'+(((i+4)%5)+1)+'" aria-label="Projeto anterior">←</a><a href="#projeto-'+(((i+1)%5)+1)+'" aria-label="Próximo projeto">→</a></span></div>';
  h+='<header class="pj-hero" style="--c:'+p.cor+'"><div class="pj-top"><div><p class="pj-num">'+p.n+' — '+esc(p.tipo)+'</p><h1>'+p.linhas.map(esc).join('<br>')+'</h1></div>'+
     '<dl class="pj-meta">'+p.meta.map(function(m){return '<div><dt>'+esc(m[0])+'</dt><dd>'+esc(m[1])+'</dd></div>'}).join('')+'</dl></div>'+
     '<div class="pj-cover" tabindex="0" role="button" data-cover aria-label="Ampliar imagem de capa"><img src="'+g.hero[0].src+'" alt="'+esc(g.hero[0].alt)+'" width="'+g.hero[0].w+'" height="'+g.hero[0].h+'"></div></header>';
  h+='<div class="pj-nums" style="--c:'+p.cor+'"><ul>'+p.numeros.map(function(n){return '<li><b><span data-to="'+n[0]+'" data-d="'+decs(n[0])+'">'+fmt(n[0],decs(n[0]))+'</span>'+(n[1]?'<small>'+esc(n[1])+'</small>':'')+'</b><span>'+esc(n[2])+'</span></li>'}).join('')+'</ul></div>';
  h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Conceito</span></div><div class="concept"><div class="tx"><p class="big">'+esc(p.conceito)+'</p><ol class="pts">'+p.pontos.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ol></div><div class="cgrid" data-g="conceito">'+figs(g.conceito)+'</div></div></div></section>';
  h+='<div class="imer" data-g="imersao" tabindex="0" role="button" aria-label="Ampliar imagem"><img src="'+g.imersao[0].src+'" alt="'+esc(g.imersao[0].alt)+'" loading="lazy" width="'+g.imersao[0].w+'" height="'+g.imersao[0].h+'"><p>'+esc(p.imersaoCap)+'</p></div>';
  if(p.fluxo){
    var f=p.fluxo;
    h+='<section class="pj-sec ink fluxo" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Processo</span><h2>fluxo de produção</h2><p class="sub">Do recebimento da fruta à expedição, a planta separa área suja, área limpa e administração.</p></div>'+
       '<ol class="steps">'+f.passos.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol><div class="zonas">'+f.zonas.map(function(z){return '<div class="zona"><h4>'+esc(z[0])+'</h4><ul>'+z[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'}).join('')+'</div></div></section>';
  }
  h+='<section class="pj-sec alt" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Plantas</span><h2>implantação e layout</h2><p class="sub">Escolha uma prancha e clique na imagem para ampliar, com zoom e arraste.</p></div>'+viewerHTML('plantas',g.plantas)+'</div></section>';
  if(g.cortes&&g.cortes.length)h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Cortes e fachadas</span><h2>leitura técnica</h2></div>'+viewerHTML('cortes',g.cortes)+'</div></section>';
  h+='<section class="pj-sec ink" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Volumetria</span><h2>'+esc(p.axosTitulo.toLowerCase())+'</h2><p class="sub">'+esc(p.axosSub)+'</p></div><div class="agrid ax" data-g="axos">'+figs(g.axos)+'</div></div></section>';
  h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Ambientes</span><h2>espaços internos</h2><p class="sub">'+esc(p.ambTxt)+'</p></div><div class="agrid" data-g="ambientes">'+figs(g.ambientes.map(function(a,k){return Object.assign({},a,{cap:p.ambCaps[k]||a.alt})}))+'</div></div></section>';
  if(g.galeria&&g.galeria.length)h+='<section class="pj-sec alt" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Galeria</span><h2>imagens do projeto</h2></div><div class="ggrid" data-g="galeria">'+figs(g.galeria)+'</div></div></section>';
  h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">Ficha técnica</span><h2>dados e materiais</h2></div><div class="ficha"><table class="ftab"><tbody>'+p.ficha.map(function(r){return '<tr><th scope="row">'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'}).join('')+'</tbody></table><div><p class="label mats-t">Materiais</p><div class="mats" data-g="mat">'+g.mat.map(function(m,k){return '<figure class="ph-f"><img src="'+m.src+'" alt="'+esc(m.alt)+'" loading="lazy" width="'+m.w+'" height="'+m.h+'"><figcaption>'+esc(m.cap||m.alt)+'</figcaption><button type="button" data-lb="'+k+'" aria-label="Ampliar: '+esc(m.alt)+'"></button></figure>'}).join('')+'</div></div></div></div></section>';
  h+='<a class="pj-next" href="#projeto-'+(((i+1)%5)+1)+'" style="--c:'+nx.cor+'"><img src="'+nx.img.hero[0].src+'" alt="" loading="lazy"><div class="in"><div><p class="label">Próximo projeto · '+nx.n+'</p><h2>'+nx.linhas.map(esc).join('<br>')+'</h2></div><span class="arr" aria-hidden="true">→</span></div></a>';
  proj.innerHTML=h;
  /* viewers */
  $$('.viewer',proj).forEach(function(v){
    var list=g[v.dataset.v],idx=0,frame=$('.vframe',v),im=$('img',frame),cap=$('.vcap p',v);
    function set(k,first){
      idx=k;var it=list[k];
      function go(){im.src=it.src;im.alt=it.alt||'';frame.style.setProperty('--vbg',it.bg||'#EFEDE8');cap.textContent=it.cap||it.alt||'';im.classList.remove('sw')}
      if(first||RM)go();else{im.classList.add('sw');setTimeout(go,180)}
      $$('.vtabs button',v).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.t===k)});
    }
    $$('.vtabs button',v).forEach(function(b){b.addEventListener('click',function(){set(+b.dataset.t)})});
    function open(){openLb(list,idx)}
    frame.addEventListener('click',open);
    frame.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
    set(0,true);
  });
  /* grupos de figuras */
  $$('[data-g]',proj).forEach(function(c){
    var key=c.dataset.g,list=g[key];if(!list)return;
    if(key==='ambientes')list=list.map(function(a,k){return Object.assign({},a,{cap:p.ambCaps[k]||a.alt})});
    if(c.classList.contains('imer')){
      var o=function(){openLb(list,0)};c.addEventListener('click',o);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();o()}});return;
    }
    $$('[data-lb]',c).forEach(function(b){b.addEventListener('click',function(){openLb(list,+b.dataset.lb)})});
  });
  var cv=$('[data-cover]',proj);
  function oc(){openLb(g.hero,0)}cv.addEventListener('click',oc);cv.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();oc()}});
  $('#pjx').addEventListener('click',closeProj);
  $$('[data-to]',proj).forEach(function(n){n.dataset.k='1'});
  $$('.pj-nums',proj).forEach(watch);
  proj.scrollTop=0;
}
function openProj(i){
  if(curP===i&&!proj.hidden)return;
  if(proj.hidden)projRet=document.activeElement;
  curP=i;render(i);proj.hidden=false;document.body.classList.add('lock');
  requestAnimationFrame(function(){proj.classList.add('open')});
  document.title='Projeto '+P[i].n+' · Guilherme Benjamim';
  var b=$('#pjx');if(b)b.focus({preventScroll:true});
}
function closeProj(){
  if(proj.hidden)return;
  if(/^#projeto-/.test(location.hash))location.hash='#projetos';else hideProj();
}
function hideProj(){
  proj.classList.remove('open');proj.hidden=true;proj.innerHTML='';curP=-1;document.body.classList.remove('lock');
  document.title='Portifólio Guilherme Benjamim';
  if(lb&&!lb.hidden)closeLb();
}
function route(){
  var m=/^#projeto-([1-5])$/.exec(location.hash);
  if(m)openProj(+m[1]-1);else if(!proj.hidden)hideProj();
}
addEventListener('hashchange',route);
addEventListener('keydown',function(e){
  if(L.open){
    if(e.key==='Escape'){e.preventDefault();closeLb()}
    else if(e.key==='ArrowLeft')showLb(L.i-1);
    else if(e.key==='ArrowRight')showLb(L.i+1);
    else if(e.key==='+'||e.key==='=')zoomAt(1.3,stage.clientWidth/2,stage.clientHeight/2);
    else if(e.key==='-')zoomAt(1/1.3,stage.clientWidth/2,stage.clientHeight/2);
    else if(e.key==='0')fitImg();
    return;
  }
  if(!proj.hidden){
    if(e.key==='Escape'){closeProj()}
    else if(e.key==='ArrowRight'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))location.hash='#projeto-'+(((curP+1)%5)+1);
    else if(e.key==='ArrowLeft'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))location.hash='#projeto-'+(((curP+4)%5)+1);
  }
});
route();
})();
