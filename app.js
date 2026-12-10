(function(){
'use strict';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function decs(n){var s=String(n);var i=s.indexOf('.');return i<0?0:s.length-i-1}

/* ---------- idioma */
var LANG='pt',D=window.DATA,P=D.projects,H=D.heroes;
function fmt(n,dec){return n.toLocaleString(LANG==='en'?'en-US':'pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
var UI={
pt:{
 nav:['Projetos','Perfil','Experiência','Contato'],
 hero_label:'Arquitetura e urbanismo · 2026',hero_h1:'porti<br>fólio',hero_role:'Arquiteto e Urbanista — Goiânia, GO',
 hero_hint:'Passe o cursor sobre um croqui para ver o projeto. Clique para abrir.',hero_count:'<b>05</b> projetos, 2022 — 2026',
 idx_label:'Projetos',idx_h2:'cinco projetos',
 pf_label:'Perfil',pf_h2:'arquiteto e urbanista',
 pf_lead:'Arquiteto e Urbanista, com mais de cinco anos de experiência em projetos arquitetônicos e modelagem BIM. Atuação em todas as etapas de projeto, do estudo preliminar ao executivo, com domínio de Revit. Foco em precisão técnica, funcionalidade e qualidade estética, integrando viabilidade construtiva, sensibilidade espacial e atenção aos detalhes.',
 pf_note:'Experiência de arquitetura em lojas da marca TXC, em Barra do Garças, Londrina e no Pará, durante a atuação na Carto Arquitetura.',
 edu_label:'Formação',edu_course:'Arquitetura e Urbanismo',soft_label:'Softwares',
 tip0:'Clique em um software para ver onde foi usado.',
 tip1:function(n){return 'Mostrando onde '+n+' foi usado, na seção Experiência.'},
 ex_label:'Experiência profissional',ex_h2:'trajetória',fclr:'Limpar filtro',
 f1:function(n,k,v){return n+(v?' (via '+v+')':'')+' aparece em '+k+(k===1?' experiência':' experiências')+'.'},
 ct_label:'Obrigado',ct_h2:'vamos<br>conversar.',ct_email:'E-mail',ct_local:'Local',ct_port:'Portifólio',
 ct_local_v:'Goiânia, GO — Brasil',ct_port_v:'Versão em PDF sob solicitação',copy:'Copiar',copied:'Copiado',selected:'Selecionado',
 foot:'Guilherme Benjamim — Portifólio 2026',
 stats:['anos de experiência','escritórios e órgãos','softwares de projeto'],
 areas:'Áreas de atuação',resp:'Responsabilidades',soft:'Softwares',
 open:'Abrir →',openproj:'Abrir projeto',back:'← Projetos',prev:'Projeto anterior',next:'Próximo projeto',
 concept:'Conceito',plans:'Plantas',plans_h:'implantação e layout',plans_s:'Escolha uma prancha e clique na imagem para ampliar, com zoom e arraste.',
 sec:'Cortes e fachadas',sec_h:'leitura técnica',mass:'Volumetria',rooms:'Ambientes',rooms_h:'espaços internos',
 gal:'Galeria',gal_h:'imagens do projeto',fact:'Ficha técnica',fact_h:'dados e materiais',mats:'Materiais',
 proc:'Processo',proc_h:'fluxo de produção',proc_s:'Do recebimento da fruta à expedição, a planta separa área suja, área limpa e administração.',
 nextlbl:'Próximo projeto · ',enlarge:'Ampliar +',enl_img:'Ampliar imagem',enl:'Ampliar: ',enl_cover:'Ampliar imagem de capa',image:'imagem',
 lb_fit:'Ajustar',lb_x:'Fechar',lb_out:'Diminuir zoom',lb_in:'Aumentar zoom',lb_prev:'Imagem anterior',lb_next:'Próxima imagem',lb_zoom:'Imagem ampliada',
 lb_help:'Role para dar zoom · arraste para mover · duplo clique alterna o zoom · setas trocam de imagem',
 title:'Portifólio Guilherme Benjamim',projtitle:'Projeto ',
 desc:'Portifólio de Guilherme Benjamim, arquiteto e urbanista em Goiânia, GO: cinco projetos com plantas, cortes e imagens ampliáveis, perfil e experiência.',
 lang_lbl:'Idioma',open_proj:'Abrir projeto '
},
en:{
 nav:['Projects','Profile','Experience','Contact'],
 hero_label:'Architecture and urbanism · 2026',hero_h1:'port<br>folio',hero_role:'Architect and Urban Planner — Goiânia, Brazil',
 hero_hint:'Hover a sketch to reveal the project. Click to open.',hero_count:'<b>05</b> projects, 2022 — 2026',
 idx_label:'Projects',idx_h2:'five projects',
 pf_label:'Profile',pf_h2:'architect and urban planner',
 pf_lead:'Architect and Urban Planner with more than five years of experience in architectural design and BIM modeling. Working across every design stage, from preliminary study to construction documents, with strong command of Revit. Focused on technical precision, functionality and aesthetic quality, combining constructability, spatial sensitivity and attention to detail.',
 pf_note:'Architecture experience on TXC brand stores in Barra do Garças, Londrina and Pará, while working at Carto Arquitetura.',
 edu_label:'Education',edu_course:'Architecture and Urbanism',soft_label:'Software',
 tip0:'Click a software to see where it was used.',
 tip1:function(n){return 'Showing where '+n+' was used, in the Experience section.'},
 ex_label:'Professional experience',ex_h2:'career',fclr:'Clear filter',
 f1:function(n,k,v){return n+(v?' (via '+v+')':'')+' appears in '+k+(k===1?' role':' roles')+'.'},
 ct_label:'Thank you',ct_h2:'let’s<br>talk.',ct_email:'E-mail',ct_local:'Location',ct_port:'Portfolio',
 ct_local_v:'Goiânia, GO — Brazil',ct_port_v:'PDF version on request',copy:'Copy',copied:'Copied',selected:'Selected',
 foot:'Guilherme Benjamim — Portfolio 2026',
 stats:['years of experience','firms and agencies','design tools'],
 areas:'Areas of practice',resp:'Responsibilities',soft:'Software',
 open:'Open →',openproj:'Open project',back:'← Projects',prev:'Previous project',next:'Next project',
 concept:'Concept',plans:'Plans',plans_h:'site plan and layout',plans_s:'Pick a sheet and click the image to enlarge it, with zoom and pan.',
 sec:'Sections and elevations',sec_h:'technical reading',mass:'Massing',rooms:'Interiors',rooms_h:'interior spaces',
 gal:'Gallery',gal_h:'project images',fact:'Fact sheet',fact_h:'data and materials',mats:'Materials',
 proc:'Process',proc_h:'production flow',proc_s:'From fruit intake to shipping, the plan separates the dirty area, the clean area and administration.',
 nextlbl:'Next project · ',enlarge:'Enlarge +',enl_img:'Enlarge image',enl:'Enlarge: ',enl_cover:'Enlarge cover image',image:'image',
 lb_fit:'Fit',lb_x:'Close',lb_out:'Zoom out',lb_in:'Zoom in',lb_prev:'Previous image',lb_next:'Next image',lb_zoom:'Enlarged image',
 lb_help:'Scroll to zoom · drag to pan · double-click toggles zoom · arrow keys switch images',
 title:'Guilherme Benjamim Portfolio',projtitle:'Project ',
 desc:'Portfolio of Guilherme Benjamim, architect and urban planner in Goiânia, Brazil: five projects with plans, sections and zoomable images, profile and experience.',
 lang_lbl:'Language',open_proj:'Open project '
}};
function T(k){var v=UI[LANG][k];return v===undefined?k:v}

/* bandeiras desenhadas em SVG */
function flagBR(){return '<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true"><rect width="28" height="20" fill="#009C3B"/><path d="M14 2.2 25.6 10 14 17.8 2.4 10z" fill="#FFDF00"/><circle cx="14" cy="10" r="4.4" fill="#002776"/><path d="M9.8 8.8Q14 7.6 18.2 11.2" stroke="#fff" stroke-width=".9" fill="none"/></svg>'}
function flagUS(){
  var s='<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true"><defs><clipPath id="fcU"><path d="M0 0H28L0 20z"/></clipPath><clipPath id="fcK"><path d="M28 0V20H0z"/></clipPath></defs>',h=20/13,i,j;
  s+='<g clip-path="url(#fcU)"><rect width="28" height="20" fill="#B22234"/>';
  for(i=0;i<6;i++)s+='<rect y="'+((2*i+1)*h).toFixed(3)+'" width="28" height="'+h.toFixed(3)+'" fill="#fff"/>';
  s+='<rect width="11.4" height="'+(7*h).toFixed(3)+'" fill="#3C3B6E"/>';
  for(i=0;i<4;i++)for(j=0;j<5;j++)s+='<circle cx="'+(1.3+j*2.2).toFixed(2)+'" cy="'+(1.2+i*1.9).toFixed(2)+'" r=".42" fill="#fff"/>';
  s+='</g><g clip-path="url(#fcK)"><rect width="28" height="20" fill="#012169"/>'+
   '<path d="M0 0L28 20M28 0L0 20" stroke="#fff" stroke-width="3.6"/>'+
   '<path d="M0 0L28 20M28 0L0 20" stroke="#C8102E" stroke-width="1.2"/>'+
   '<path d="M14 0V20M0 10H28" stroke="#fff" stroke-width="6"/>'+
   '<path d="M14 0V20M0 10H28" stroke="#C8102E" stroke-width="3.4"/></g>'+
   '<path d="M28 0L0 20" stroke="#fff" stroke-width=".9"/>';
  return s+'</svg>';
}
function langSwitch(){
  return '<span class="lang" role="group" aria-label="Idioma / Language">'+
   '<button type="button" data-lang="pt" aria-pressed="'+(LANG==='pt')+'" aria-label="Português (Brasil)" title="Português">'+flagBR()+'</button>'+
   '<button type="button" data-lang="en" aria-pressed="'+(LANG==='en')+'" aria-label="English (US / UK)" title="English (US / UK)">'+flagUS()+'</button></span>';
}

/* textos estáticos do HTML */
function applyStatic(){
  var u=UI[LANG];
  function set(sel,val,html){var e=$(sel);if(e){if(html)e.innerHTML=val;else e.textContent=val}}
  ['projetos','perfil','experiencia','contato'].forEach(function(s,i){set('.top nav a[data-sec='+s+']',u.nav[i])});
  set('.hero .label',u.hero_label);set('.hero h1',u.hero_h1,1);set('.hero-meta p:nth-child(2)',u.hero_role);
  set('.hero-hint',u.hero_hint);set('.hero-count',u.hero_count,1);
  set('#projetos .sec-head .label',u.idx_label);set('#idx-t',u.idx_h2);
  set('.pf-body>.label',u.pf_label);set('#pf-t',u.pf_h2);set('.lead',u.pf_lead);set('.note',u.pf_note);
  set('.edu>.label',u.edu_label);set('.edu p:last-child',u.edu_course);set('.soft-head .label',u.soft_label);
  set('#experiencia .sec-head .label',u.ex_label);set('#ex-t',u.ex_h2);set('#filterclr',u.fclr);
  set('.ct-grid>div:first-child .label',u.ct_label);set('#ct-t',u.ct_h2,1);
  set('.ct-row:nth-child(1)>.label',u.ct_email);set('.ct-row:nth-child(2)>.label',u.ct_local);set('.ct-row:nth-child(3)>.label',u.ct_port);
  set('.ct-row:nth-child(2)>.ct-val',u.ct_local_v);set('.ct-row:nth-child(3)>.ct-val',u.ct_port_v);
  set('#copy',u.copy);set('.foot',u.foot);
  set('#lbfit',u.lb_fit);set('#lbx',u.lb_x);set('.lb-help',u.lb_help);
  [['#lbout','lb_out'],['#lbin','lb_in'],['#lbprev','lb_prev'],['#lbnext','lb_next'],['#lbx','lb_x'],['#lb','lb_zoom']].forEach(function(p){var e=$(p[0]);if(e)e.setAttribute('aria-label',u[p[1]])});
  var m=$('meta[name=description]');if(m)m.setAttribute('content',u.desc);
  document.documentElement.lang=LANG==='en'?'en':'pt-BR';
  $('#langsw').innerHTML=langSwitch();
}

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

/* ---------- seções da página (reconstruídas ao trocar de idioma) */
var panes=$('#panes'),rows=$('#rows'),peek=$('#peek'),stats=$('#stats'),bars=$('#bars'),jobsEl=$('#jobs');
var cur=null,filter=$('#filter'),ftxt=$('#filtertxt'),tip=$('#softtip');
var ALIAS={'Office':'Excel'};
function buildHome(first){
  panes.innerHTML=P.map(function(p,i){var h=H[i];
    return '<a class="pane" href="#projeto-'+(i+1)+'" aria-label="'+T('open_proj')+p.n+': '+esc(p.nome)+'">'+
    '<img class="ph" src="'+h.photo+'" alt="" width="'+h.w+'" height="'+h.h+'">'+
    '<img class="sk" src="'+h.sketch+'" alt="" width="'+h.w+'" height="'+h.h+'">'+
    '<span class="go">'+T('open')+'</span>'+
    '<span class="cap"><b>'+p.n+'</b><span>'+esc(p.curto)+'<br>'+esc(p.local)+' · '+esc(p.ano)+'</span></span></a>'}).join('');
  $$('.pane',panes).forEach(function(a){
    a.addEventListener('pointermove',function(e){var r=a.getBoundingClientRect();a.style.setProperty('--x',(e.clientX-r.left)+'px');a.style.setProperty('--y',(e.clientY-r.top)+'px')});
    a.addEventListener('pointerleave',function(){a.style.setProperty('--x','50%');a.style.setProperty('--y','50%')});
  });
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
  var nums=[5,4,10],sd=T('stats');
  stats.innerHTML=[['5','+'],['4',''],['10','']].map(function(s,i){
    return '<div class="stat"><b><span data-to="'+nums[i]+'" data-d="0">'+s[0]+'</span>'+s[1]+'</b><span>'+sd[i]+'</span></div>'}).join('');
  bars.innerHTML=D.soft.map(function(s){
    return '<button type="button" class="bar" aria-pressed="false" data-s="'+esc(s[0])+'" style="--v:'+s[1]+'%"><span class="bn"><span>'+esc(s[0])+'</span><i>'+s[1]+'%</i></span><span class="bt"><span class="bf"></span></span></button>'}).join('');
  if(first){watch(stats);watch(bars)}else{bars.classList.add('in')}
  jobsEl.innerHTML=D.exp.map(function(j,i){
    return '<article class="job" data-open="'+(i===0)+'" data-i="'+i+'">'+
    '<button type="button" class="job-h" aria-expanded="'+(i===0)+'" aria-controls="jp'+i+'">'+
    '<span class="jp">'+esc(j.per)+'</span>'+
    '<span class="jc">'+esc(j.cargo)+'<small>'+esc(j.org)+'</small></span>'+
    '<span class="jt">'+(j.tipo?esc(j.tipo):'')+'</span><span class="jx" aria-hidden="true">+</span></button>'+
    '<div class="job-p" id="jp'+i+'">'+
    '<div><h4>'+T('areas')+'</h4><div class="chips">'+j.areas.map(function(a){return '<span class="chip">'+esc(a)+'</span>'}).join('')+'</div></div>'+
    '<div><h4>'+T('resp')+'</h4><ul class="resp">'+j.resp.map(function(a){return '<li>'+esc(a)+'</li>'}).join('')+'</ul></div>'+
    '<div><h4>'+T('soft')+'</h4><div class="chips">'+j.soft.map(function(a){return '<span class="chip sw" data-sw="'+esc(a)+'">'+esc(a)+'</span>'}).join('')+'</div></div>'+
    '</div></article>'}).join('');
  $$('.job-h',jobsEl).forEach(function(b){b.addEventListener('click',function(){
    var job=b.parentNode,o=job.dataset.open!=='true';job.dataset.open=o;b.setAttribute('aria-expanded',o)})});
  $$('.bar',bars).forEach(function(b){b.addEventListener('click',function(){
    var on=cur!==b.dataset.s;setFilter(on?b.dataset.s:null);
    if(on)$('#experiencia').scrollIntoView({behavior:RM?'auto':'smooth'});
  })});
  setFilter(null);
}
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
  if(name)ftxt.textContent=UI[LANG].f1(name,n,key!==name?key:'');
  tip.textContent=name?UI[LANG].tip1(name):T('tip0');
}
$('#filterclr').addEventListener('click',function(){setFilter(null)});

/* ---------- contato */
$('#copy').addEventListener('click',function(){
  var b=this,t=$('#mail').textContent;
  function ok(){b.textContent=T('copied');setTimeout(function(){b.textContent=T('copy')},1800)}
  try{navigator.clipboard.writeText(t).then(ok,fallback)}catch(e){fallback()}
  function fallback(){try{var r=document.createRange();r.selectNodeContents($('#mail'));var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent=T('selected')}catch(e){}}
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
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);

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
var proj=$('#proj'),curP=-1;
function figs(list,cls){
  return list.map(function(it,i){
    return '<figure class="ph-f '+(cls||'')+'"><img src="'+it.src+'" alt="'+esc(it.alt||'')+'" loading="lazy" width="'+it.w+'" height="'+it.h+'"><figcaption>'+esc(it.cap||it.alt||'')+'</figcaption><button type="button" data-lb="'+i+'" aria-label="'+T('enl')+esc(it.alt||T('image'))+'"></button></figure>'}).join('');
}
function viewerHTML(id,list){
  if(!list||!list.length)return '';
  return '<div class="viewer" data-v="'+id+'">'+
  '<div class="vframe" tabindex="0" role="button" aria-label="'+T('enl_img')+'"><img alt=""><span class="zb">'+T('enlarge')+'</span></div>'+
  '<div class="vcap"><div class="vtabs">'+list.map(function(it,i){return '<button type="button" data-t="'+i+'" aria-pressed="'+(i===0)+'">'+esc(it.alt)+'</button>'}).join('')+'</div><p></p></div></div>';
}
function render(i){
  var p=P[i],g=p.img,nx=P[(i+1)%P.length];
  var h='';
  h+='<div class="pj-bar"><button type="button" id="pjx">'+T('back')+'</button><span class="mid"><b>'+p.n+'</b> / 05 · '+esc(p.curto)+'</span><span class="pj-r">'+langSwitch()+'<span class="nav"><a href="#projeto-'+(((i+4)%5)+1)+'" aria-label="'+T('prev')+'">←</a><a href="#projeto-'+(((i+1)%5)+1)+'" aria-label="'+T('next')+'">→</a></span></span></div>';
  h+='<header class="pj-hero" style="--c:'+p.cor+'"><div class="pj-top"><div><p class="pj-num">'+p.n+' — '+esc(p.tipo)+'</p><h1>'+p.linhas.map(esc).join('<br>')+'</h1></div>'+
     '<dl class="pj-meta">'+p.meta.map(function(m){return '<div><dt>'+esc(m[0])+'</dt><dd>'+esc(m[1])+'</dd></div>'}).join('')+'</dl></div>'+
     '<div class="pj-cover" tabindex="0" role="button" data-cover aria-label="'+T('enl_cover')+'"><img src="'+g.hero[0].src+'" alt="'+esc(g.hero[0].alt)+'" width="'+g.hero[0].w+'" height="'+g.hero[0].h+'"></div></header>';
  h+='<div class="pj-nums" style="--c:'+p.cor+'"><ul>'+p.numeros.map(function(n){return '<li><b><span data-to="'+n[0]+'" data-d="'+decs(n[0])+'">'+fmt(n[0],decs(n[0]))+'</span>'+(n[1]?'<small>'+esc(n[1])+'</small>':'')+'</b><span>'+esc(n[2])+'</span></li>'}).join('')+'</ul></div>';
  h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('concept')+'</span></div><div class="concept"><div class="tx"><p class="big">'+esc(p.conceito)+'</p><ol class="pts">'+p.pontos.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ol></div><div class="cgrid" data-g="conceito">'+figs(g.conceito)+'</div></div></div></section>';
  h+='<div class="imer" data-g="imersao" tabindex="0" role="button" aria-label="'+T('enl_img')+'"><img src="'+g.imersao[0].src+'" alt="'+esc(g.imersao[0].alt)+'" loading="lazy" width="'+g.imersao[0].w+'" height="'+g.imersao[0].h+'"><p>'+esc(p.imersaoCap)+'</p></div>';
  if(p.fluxo){
    var f=p.fluxo;
    h+='<section class="pj-sec ink fluxo" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('proc')+'</span><h2>'+T('proc_h')+'</h2><p class="sub">'+T('proc_s')+'</p></div>'+
       '<ol class="steps">'+f.passos.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol><div class="zonas">'+f.zonas.map(function(z){return '<div class="zona"><h4>'+esc(z[0])+'</h4><ul>'+z[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'}).join('')+'</div></div></section>';
  }
  h+='<section class="pj-sec alt" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('plans')+'</span><h2>'+T('plans_h')+'</h2><p class="sub">'+T('plans_s')+'</p></div>'+viewerHTML('plantas',g.plantas)+'</div></section>';
  if(g.cortes&&g.cortes.length)h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('sec')+'</span><h2>'+T('sec_h')+'</h2></div>'+viewerHTML('cortes',g.cortes)+'</div></section>';
  h+='<section class="pj-sec ink" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('mass')+'</span><h2>'+esc(p.axosTitulo.toLowerCase())+'</h2><p class="sub">'+esc(p.axosSub)+'</p></div><div class="agrid ax" data-g="axos">'+figs(g.axos)+'</div></div></section>';
  h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('rooms')+'</span><h2>'+T('rooms_h')+'</h2><p class="sub">'+esc(p.ambTxt)+'</p></div><div class="agrid" data-g="ambientes">'+figs(g.ambientes.map(function(a,k){return Object.assign({},a,{cap:p.ambCaps[k]||a.alt})}))+'</div></div></section>';
  if(g.galeria&&g.galeria.length)h+='<section class="pj-sec alt" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('gal')+'</span><h2>'+T('gal_h')+'</h2></div><div class="ggrid" data-g="galeria">'+figs(g.galeria)+'</div></div></section>';
  h+='<section class="pj-sec" style="--c:'+p.cor+'"><div class="in"><div class="sh"><span class="label">'+T('fact')+'</span><h2>'+T('fact_h')+'</h2></div><div class="ficha"><table class="ftab"><tbody>'+p.ficha.map(function(r){return '<tr><th scope="row">'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>'}).join('')+'</tbody></table><div><p class="label mats-t">'+T('mats')+'</p><div class="mats" data-g="mat">'+g.mat.map(function(m,k){return '<figure class="ph-f"><img src="'+m.src+'" alt="'+esc(m.alt)+'" loading="lazy" width="'+m.w+'" height="'+m.h+'"><figcaption>'+esc(m.cap||m.alt)+'</figcaption><button type="button" data-lb="'+k+'" aria-label="'+T('enl')+esc(m.alt)+'"></button></figure>'}).join('')+'</div></div></div></div></section>';
  h+='<a class="pj-next" href="#projeto-'+(((i+1)%5)+1)+'" style="--c:'+nx.cor+'"><img src="'+nx.img.hero[0].src+'" alt="" loading="lazy"><div class="in"><div><p class="label">'+T('nextlbl')+nx.n+'</p><h2>'+nx.linhas.map(esc).join('<br>')+'</h2></div><span class="arr" aria-hidden="true">→</span></div></a>';
  proj.innerHTML=h;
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
  $$('.pj-nums',proj).forEach(watch);
}
function openProj(i){
  if(curP===i&&!proj.hidden)return;
  curP=i;render(i);proj.scrollTop=0;proj.hidden=false;document.body.classList.add('lock');
  requestAnimationFrame(function(){proj.classList.add('open')});
  document.title=T('projtitle')+P[i].n+' · Guilherme Benjamim';
  var b=$('#pjx');if(b)b.focus({preventScroll:true});
}
function closeProj(){
  if(proj.hidden)return;
  if(/^#projeto-/.test(location.hash))location.hash='#projetos';else hideProj();
}
function hideProj(){
  proj.classList.remove('open');proj.hidden=true;proj.innerHTML='';curP=-1;document.body.classList.remove('lock');
  document.title=T('title');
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

/* ---------- trocar idioma */
function setLang(l,first){
  if(l!=='pt'&&l!=='en')l='pt';
  LANG=l;D=l==='en'&&window.DATA_EN?window.DATA_EN:window.DATA;P=D.projects;H=D.heroes;
  if(L.open)closeLb();
  applyStatic();buildHome(first);
  if(!proj.hidden&&curP>=0){var st=proj.scrollTop;render(curP);proj.scrollTop=st;document.title=T('projtitle')+P[curP].n+' · Guilherme Benjamim'}
  else document.title=T('title');
  $$('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lang]');if(b)setLang(b.dataset.lang)});

setLang('pt',true);
onScroll();route();
})();
