/* Módulos de Matemática (LCT, Iscte) · motor comum dos slides interativos
   ----------------------------------------------------------------------
   Cada baralho (slides/<módulo>/<tema>/index.html) tem os diapositivos em <main id="stage">, carrega este
   ficheiro e depois um <script> com os seus widgets (W.<nome>), figuras (FIGS.<nome>) e perguntas (MCQS, BANCOS),
   e acaba com start(). Um <section class="slide"> usa um widget através de data-w="<nome>".
   O motor vem dos slides de Álgebra Linear e Aplicações. */
'use strict';
/* espaçamento dos intervalos: em ]-2,3[ o sinal é do número e, em [1,2[ \cup ]3,4[, a união precisa de espaço; o mesmo sinal em |-7| */
function intervalosTeX(t){return t.replace(/\\lim_/g,'\\lim\\limits_').replace(/(^|[^\\])\]\s*-/g,'$1]{-}').replace(/([\[\]])\s*\\cup\s*(?=[\[\]\\{])/g,'$1\\mathord{}\\cup\\mathord{}').replace(/(^|[=(+\-<>,{\s[]|\\[a-z]+|\\[;,])\|-/g,'$1|{-}')}
window.MathJax={
  tex:{inlineMath:[['\\(','\\)']],displayMath:[['\\[','\\]']],packages:{'[+]':['html']},
    macros:{' ':'\\;',R:'\\mathbb{R}',N:'\\mathbb{N}',Z:'\\mathbb{Z}',Q:'\\mathbb{Q}',C:'\\mathbb{C}',
      /* cores com significado: abcissa/cosseno a azul, ordenada/seno a laranja */
      az:['\\class{c-az}{#1}',1],lr:['\\class{c-lr}{#1}',1],vd:['\\class{c-vd}{#1}',1],rx:['\\class{c-rx}{#1}',1],vm:['\\class{c-vm}{#1}',1],tq:['\\class{c-tq}{#1}',1],cz:['\\class{c-cz}{#1}',1],
      ve:['\\overrightarrow{\\smash{#1}\\rule{0pt}{.55em}}',1],norm:['\\lVert #1\\rVert',1],ol:['\\overline{#1}',1],
      nA:['{}^{#1}\\!A_{#2}',2],nAr:["{}^{#1}\\!A'_{#2}",2],nC:['{}^{#1}C_{#2}',2],
      Re:'\\operatorname{Re}',Im:'\\operatorname{Im}',Arg:'\\operatorname{Arg}'}},
  svg:{fontCache:'global'},
  options:{enableMenu:false},
  startup:{typeset:true,ready:function(){MathJax.startup.defaultReady();MathJax.startup.input[0].preFilters.add(function(a){a.math.math=intervalosTeX(a.math.math)})},pageReady:function(){return MathJax.startup.defaultPageReady().then(function(){document.documentElement.classList.add('mj-ok');var l=document.getElementById('loading');if(l)l.classList.add('off')})}}
};

/* ---------- módulos e temas (ordem da matéria) ---------- */
const MODULOS=[
  {id:'geometria-trigonometria',nome:'Geometria e Trigonometria',temas:[
    ['pontos-retas','Pontos, retas e semiplanos'],
    ['circunferencia-regioes','Mediatriz, circunferência e regiões do plano'],
    ['sistemas-posicao-relativa','Sistemas e posição relativa de retas'],
    ['geometria-espaco','Geometria no espaço'],
    ['vetores-retas','Vetores e equações da reta'],
    ['trigonometria','Trigonometria'],
    ['produto-escalar','Produto escalar'],
    ['planos','Equações do plano']]},
  {id:'sucessoes-combinatoria-probabilidade',nome:'Sucessões, Combinatória e Probabilidade',temas:[
    ['sucessoes','Sucessões'],
    ['progressoes','Progressões'],
    ['limites-sucessoes','Limites de sucessões'],
    ['contagem','Combinatória'],
    ['probabilidade','Probabilidade'],
    ['probabilidade-condicionada','Probabilidade condicionada'],
    ['variaveis-aleatorias','Variáveis aleatórias discretas']]},
  {id:'funcoes-numeros-complexos',nome:'Funções e Números Complexos',temas:[
    ['funcoes','Generalidades sobre funções'],
    ['composta-inversa','Função afim, função composta e função inversa'],
    ['transformacoes-quadratica','Transformações de gráficos e função quadrática'],
    ['polinomios','Polinómios e funções polinomiais'],
    ['racionais-modulo-raizes','Funções racionais, módulo e raízes'],
    ['exponencial-logaritmo','Função exponencial e função logarítmica'],
    ['complexos-algebrica','Números complexos: forma algébrica'],
    ['complexos-trigonometrica','Números complexos: forma trigonométrica']]},
  {id:'derivadas-aplicacoes',nome:'Derivadas de Funções e Aplicações',temas:[
    ['trigonometricas','Funções e equações trigonométricas'],
    ['limites','Limites de funções'],
    ['continuidade','Continuidade'],
    ['assintotas','Assíntotas'],
    ['derivadas','Derivadas'],
    ['regra-cauchy','Regra de Cauchy'],
    ['monotonia-extremos','Monotonia, extremos e concavidades'],
    ['estudo-funcoes','Estudo completo de uma função']]}];
const MOD=+document.body.dataset.modulo||1;
const MODULO=MODULOS[MOD-1], TEMAS=MODULO.temas;
const TEMA=+document.body.dataset.tema||0;
if(TEMA)document.body.style.setProperty('--tema','"'+TEMA+'."');
/* endereços relativos ao baralho; nas cópias isoladas, data-site aponta para o site publicado */
const SITE=document.body.dataset.site||'../../../';
const PAGINA=SITE+'slides/'+MODULO.id+'/index.html';
const urlTema=(n,id)=>SITE+'slides/'+MODULO.id+'/'+TEMAS[n-1][0]+'/index.html'+(id?'#'+id:'');

/* ---------- barras, índice e diapositivo final (iguais em todos os baralhos) ---------- */
(function(){
  const ic=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
  const casa=ic('M3 11l9-8 9 8M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5M10 21v-6h4v6');
  document.body.insertAdjacentHTML('afterbegin',
    '<header class="topbar"><div class="tb-in"><a class="brand" href="'+PAGINA+'" title="Página do módulo">'+MODULO.nome+' <i>·</i> 2026/2027</a><span class="sec" id="secLbl"></span><span class="ttl" id="ttlLbl"></span></div><div class="prog"><i id="progBar"></i></div></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<nav class="bottombar" aria-label="Navegação"><div class="bb-in">'
    +'<button class="nbtn round" id="bPrev" aria-label="Anterior">'+ic('M15 18l-6-6 6-6')+'</button><span class="counter" id="counter"></span><button class="nbtn round" id="bNext" aria-label="Seguinte">'+ic('M9 18l6-6-6-6')+'</button><span class="sp"></span>'
    +'<a class="nbtn" href="'+PAGINA+'" aria-label="Página do módulo">'+casa+'<span class="lb">Página do módulo</span></a>'
    +'<button class="nbtn" id="bIdx" aria-label="Índice">'+ic('M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01')+'<span class="lb">Índice</span></button>'
    +'<button class="nbtn" id="bStudy" aria-pressed="false" aria-label="Modo estudo: mostrar todos os passos">'+ic('M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z')+'<span class="lb">Modo estudo</span></button>'
    +'<button class="nbtn" id="bFs" aria-label="Ecrã inteiro">'+ic('M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3')+'<span class="lb">Ecrã inteiro</span></button></div></nav>'
    +'<div class="idx" id="idx" hidden><div class="idx-in" role="dialog" aria-label="Índice"><div class="idx-cab"><div class="idx-top"><div class="idx-mod"><span class="kicker">Módulo</span><h3>'+MODULO.nome+'</h3></div><a class="btn" href="'+PAGINA+'">'+casa+'Página do módulo</a><button class="btn" id="idxClose">Fechar</button></div>'
    +'<div class="temas" aria-label="Temas">'+TEMAS.map((t,i)=>i+1===TEMA?'<span aria-current="page" title="'+t[1]+'">Tema '+(i+1)+'</span>':'<a href="'+urlTema(i+1)+'" title="'+t[1]+'">Tema '+(i+1)+'</a>').join('')+'</div>'
    +(TEMA?'<p class="idx-tema">Tema '+TEMA+' · '+TEMAS[TEMA-1][1]+'</p>':'')+'</div>'
    +'<div id="idxList"></div></div></div><div class="toast" id="toast"></div>');
  if(TEMA){
    const cartao=(n,rot,cor)=>'<a class="card linkcard" style="--c:var(--'+cor+')" href="'+urlTema(n)+'"><p class="kicker">'+rot+'</p><h3>Tema '+n+' · '+TEMAS[n-1][1]+'</h3></a>';
    document.getElementById('stage').insertAdjacentHTML('beforeend',
      '<section class="slide" data-id="continuar" data-title="E a seguir?" data-sec="Explorar em casa"><div class="wrap"><h2>E a seguir?</h2><p class="lead">Fim do Tema '+TEMA+', '+TEMAS[TEMA-1][1]+(TEMA<TEMAS.length?'':', o último do módulo '+MODULO.nome)+'.</p>'
      +'<div class="cols3 seguir">'+(TEMA<TEMAS.length?cartao(TEMA+1,'Tema seguinte','teal'):'')+(TEMA>1?cartao(TEMA-1,'Tema anterior','blue'):'')
      +'<a class="card linkcard" style="--c:var(--accent)" href="'+PAGINA+'"><p class="kicker">Página do módulo</p><h3>Todos os temas de '+MODULO.nome+'</h3></a></div>'
      +'<div class="box nota"><span class="k">Antes de avançar</span>Volte a <a data-go="flashcards" href="#flashcards">baralhar os flashcards</a>, reveja o <a data-go="resumo" href="#resumo">resumo</a> e tente os exercícios de <a data-go="para-casa" href="#para-casa">Para casa</a> sem olhar para as respostas.</div></div></section>')}
})();

/* ---------- utilitários ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const NS='http://www.w3.org/2000/svg';
function S(tag,at,par){const e=document.createElementNS(NS,tag);if(at)for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function T(par,x,y,txt,cls,extra){const t=S('text',Object.assign({x:x,y:y},cls?{class:cls}:{},extra||{}),par);t.textContent=txt;return t}
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
const AH='M0 0 L-11 -6 L-11 6Z';
function arrowAt(el,x,y,deg){el.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+deg.toFixed(1)+')')}

/* ---------- MathJax ---------- */
let mjQ=Promise.resolve();
function mjReady(){return new Promise(res=>{let n=0;(function poll(){const M=window.MathJax;if(M&&M.startup&&M.startup.promise&&M.typesetPromise){M.startup.promise.then(res,res)}else if(n++<500)setTimeout(poll,50);else res()})()})}
/* o visto ✓ fica na mesma linha da igualdade que confirma */
function juntarVisto(root){$$('mjx-container:not([display="true"])',root).forEach(m=>{const n=m.nextSibling;if(!n||n.nodeType!==3||m.parentElement.classList.contains('nw'))return;const r=/^\s*✓/.exec(n.data);if(!r)return;
  n.data=n.data.slice(r[0].length);const s=document.createElement('span');s.className='nw';m.replaceWith(s);s.append(m,' ✓')})}
/* fórmulas mais largas do que o espaço (telemóvel): encolhem até 70 %; se ainda assim não couberem, deslizam dentro da caixa */
function encolher(m,pw){const sv=m.firstElementChild;if(m._fs===undefined)m._fs=m.style.fontSize;m.style.fontSize=m._fs;if(!sv||!(pw>0))return false;
  const w=sv.getBoundingClientRect().width;if(w<=pw+1)return false;const r=pw/w;if(r<.7)return true;
  m.style.fontSize=(.985*r*parseFloat(getComputedStyle(m).fontSize)/parseFloat(getComputedStyle(m.parentElement).fontSize)).toFixed(3)+'em';return false}
function fixWide(root){juntarVisto(root);
  $$('mjx-container',root).forEach(m=>{if(m.getAttribute('display')==='true'){m.classList.remove('wide');m.classList.toggle('wide',encolher(m,m.clientWidth));return}
    let p=m.parentElement;while(p&&getComputedStyle(p).display==='inline')p=p.parentElement;if(!p)return;const c=getComputedStyle(p);
    m.classList.remove('wide');m.classList.toggle('wide',encolher(m,p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)))});
  $$('.cad>span',root).forEach(e=>{e.classList.remove('larga');e.classList.toggle('larga',e.scrollWidth>e.clientWidth+1)});
  /* grupos sem quebra que não cabem na linha: deixam de estar presos */
  $$('.nw',root).forEach(n=>{n.style.whiteSpace='';let p=n.parentElement;while(p&&getComputedStyle(p).display==='inline')p=p.parentElement;if(p&&p.clientWidth&&n.getBoundingClientRect().right>p.getBoundingClientRect().right+1)n.style.whiteSpace='normal'})}
function typeset(els){mjQ=mjQ.then(mjReady).then(()=>{if(window.MathJax&&MathJax.typesetPromise)return MathJax.typesetPromise(els)}).then(()=>{(els||[document]).forEach(e=>fixWide(e))}).catch(e=>console.warn('MathJax',e));return mjQ}
/* a pontuação a seguir a uma fórmula não pode passar sozinha para a linha seguinte */
const PONT=/(^|[^\\])(\\\((?:[^\\]|\\[^)])*\\\)[.,;:?!)»]+)/g;
const colaP=h=>h.replace(PONT,'$1<span class="nw">$2</span>');
function colaDOM(raiz){const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode()){const n=w.currentNode;if(n.nodeValue.includes('\\)')&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)&&!n.parentNode.classList.contains('nw'))L.push(n)}
  L.forEach(n=>{const v=n.nodeValue;let k=0,f=null;v.replace(PONT,(m,a,b,p)=>{f=f||document.createDocumentFragment();f.append(v.slice(k,p+a.length));const e=document.createElement('span');e.className='nw';e.textContent=b;f.append(e);k=p+m.length});if(f){f.append(v.slice(k));n.replaceWith(f)}})}
/* nas cadeias de texto dos widgets, $…$ e $$…$$ são fórmulas */
const lt=m=>m.replace(/</g,'\\lt ').replace(/>/g,'\\gt ');
const mt=h=>String(h).replace(/\$\$([^$]+)\$\$/g,(_,m)=>'\\['+lt(m)+'\\]').replace(/\$([^$]+)\$/g,(_,m)=>'\\('+frG(lt(m))+'\\)');
/* frações em linha com tamanho normal, exceto nos expoentes */
const frG=m=>m.replace(/(\^\{[^{}]*)?\\frac/g,(a,b)=>b!==undefined?a:'\\dfrac');
function setTeX(el,html){html=colaP(mt(html));try{if(window.MathJax&&MathJax.typesetClear)MathJax.typesetClear([el])}catch(e){}el.innerHTML=html;return typeset([el])}

/* ---------- números ---------- */
function fx(x,d){if(d==null)d=4;if(!isFinite(x))return '—';if(Math.abs(x)<0.5*Math.pow(10,-d))x=0;return x.toFixed(d).replace('-','−').replace('.',',')}

/* ---------- aritmética exata (racionais) ---------- */
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function Q(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return{n:n/g,d:d/g}}
const qadd=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d), qsub=(a,b)=>Q(a.n*b.d-b.n*a.d,a.d*b.d);
const qmul=(a,b)=>Q(a.n*b.n,a.d*b.d), qdiv=(a,b)=>Q(a.n*b.d,a.d*b.n);

/* ---------- motor dos diapositivos ---------- */
const slides=$$('.slide'), W={};
const stage=$('#stage'), secLbl=$('#secLbl'), ttlLbl=$('#ttlLbl'), counter=$('#counter'), progBar=$('#progBar');
let cur=-1, study=false;
{const v=store('lct-modulos-study');study=v===null?window.innerWidth<760:v==='1'}
function setStudy(v){study=v;document.body.classList.toggle('study',v);$('#bStudy').setAttribute('aria-pressed',String(v));store('lct-modulos-study',v?'1':'0')}
const steps=s=>$$('.step',s);
/* em ecrãs baixos, reduz um pouco a letra quando o diapositivo quase cabe; se faltar muito, fica com deslocamento vertical */
function ajustar(s){s.style.fontSize='';if(window.innerWidth<900)return;const H=s.clientHeight,falta=()=>s.scrollHeight-H;
  if(!H||falta()<=2||falta()>.25*H)return;const f=parseFloat(getComputedStyle(s).fontSize);
  for(const k of [.97,.94,.91,.88,.85,.82]){const px=f*k;if(px<13.5)break;s.style.fontSize=px.toFixed(2)+'px';if(falta()<=2)return}
  s.style.fontSize=''}
function restartDraw(s){$$('.draw',s).forEach(p=>{p.classList.remove('run');void p.getBoundingClientRect();p.classList.add('run')})}
function go(n,mode){n=clamp(n,0,slides.length-1);if(n===cur)return;
  const old=slides[cur];if(old){old.classList.remove('active');if(old._leave)old._leave()}
  slides.forEach((s,i)=>s.classList.toggle('past',i<n));
  const s=slides[n];cur=n;steps(s).forEach(e=>e.classList.toggle('on',mode==='end'));
  ajustar(s);s.classList.add('active');s.scrollTop=0;restartDraw(s);
  secLbl.textContent=rotSec(s.dataset.sec||'');ttlLbl.textContent=s.dataset.title||'';
  counter.textContent=(n+1)+' / '+slides.length;progBar.style.width=(100*(n+1)/slides.length)+'%';
  const id=s.dataset.id;if(location.hash.slice(1)!==id){try{history.replaceState(null,'','#'+id)}catch(e){try{location.hash=id}catch(_){}}}
  if(s._enter)s._enter();
  $$('#idxList li').forEach(li=>li.classList.toggle('cur',+li.dataset.i===n));
}
function next(){const s=slides[cur];if(!study){const h=steps(s).find(e=>!e.classList.contains('on'));if(h){h.classList.add('on');try{h.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}return}}go(cur+1,'start')}
function prev(){const s=slides[cur];if(!study){const on=steps(s).filter(e=>e.classList.contains('on'));if(on.length){on[on.length-1].classList.remove('on');return}}go(cur-1,'end')}
const idxOf=id=>slides.findIndex(s=>s.dataset.id===id);

/* diapositivos de secção: lista dos diapositivos de cada secção e trilho das secções */
function buildSecs(){const secs=slides.filter(s=>s.classList.contains('secao'));
  secs.forEach((s,k)=>{const i0=slides.indexOf(s);let h='';
    for(let i=i0+1;i<slides.length&&!slides[i].classList.contains('secao');i++){const t=slides[i],tt=t.dataset.title||'';
      const tg=/^(Exercício (aleatório|interativo)|Perguntas rápidas)/.test(tt)?'<i class="tg">exercício</i>':'';
      h+='<li data-go="'+t.dataset.id+'"><span>'+(i+1)+'</span><b>'+tt+'</b>'+tg+'</li>'}
    const nu=$('.sec-num',s),kk=$('.kicker',s);if(nu)nu.textContent=numSec(k);if(kk)kk.textContent='Tema '+TEMA+' · Secção '+(k+1)+' de '+secs.length;
    const l=$('[data-out=seclist]',s);if(l)l.innerHTML=h;
    const tr=$('[data-out=sectrack]',s);if(tr)tr.innerHTML='<span class="tiny muted" style="margin-right:.3em">Secções</span>'+secs.map((x,j)=>'<button data-go="'+x.dataset.id+'" title="'+x.dataset.title+'"'+(j===k?' aria-current="true"':'')+'>'+numSec(j)+'</button>').join('')})}
/* numeração das secções: tema.secção */
const numSec=k=>(TEMA?TEMA+'.':'')+(k+1);
const secoes=slides.filter(s=>s.classList.contains('secao')).map(s=>s.dataset.sec);
const rotSec=x=>{const k=secoes.indexOf(x);return k<0?(TEMA?'Tema '+TEMA:''):numSec(k)+' '+x};

/* índice */
const idx=$('#idx');
function buildIdx(){let h='',sec=null;slides.forEach((s,i)=>{const sc=s.dataset.sec||'Início';if(sc!==sec){if(sec!==null)h+='</ol>';h+='<h4>'+(secoes.includes(sc)?rotSec(sc):sc)+'</h4><ol>';sec=sc}h+='<li data-i="'+i+'"><button data-i="'+i+'"><span>'+(i+1)+'</span>'+s.dataset.title+'</button></li>'});$('#idxList').innerHTML=h+'</ol>'}
function openIdx(){idx.hidden=false;const c=$('#idxList li.cur button');if(c)c.focus()}
function closeIdx(){idx.hidden=true}
$('#idxList').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b){go(+b.dataset.i,'start');closeIdx()}});
idx.addEventListener('click',e=>{if(e.target===idx)closeIdx()});
$('#idxClose').addEventListener('click',closeIdx);

/* toast e ecrã inteiro */
let toastT=0;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
function fullscreen(){const d=document,el=d.documentElement;try{if(d.fullscreenElement){d.exitFullscreen().catch(()=>{})}else if(el.requestFullscreen){el.requestFullscreen().catch(()=>toast('O ecrã inteiro não está disponível aqui.'))}else toast('O ecrã inteiro não está disponível aqui.')}catch(e){toast('O ecrã inteiro não está disponível aqui.')}}

/* botões e teclado */
$('#bPrev').addEventListener('click',prev);$('#bNext').addEventListener('click',next);
$('#bIdx').addEventListener('click',()=>idx.hidden?openIdx():closeIdx());
$('#bStudy').addEventListener('click',()=>{setStudy(!study);toast(study?'Modo estudo: todos os passos visíveis.':'Modo aula: os passos aparecem um a um.')});
$('#bFs').addEventListener('click',fullscreen);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail>0)b.blur();const g=e.target.closest('[data-go]');if(g){e.preventDefault();const i=idxOf(g.dataset.go);if(i>=0)go(i,'start')}});
/* teclado e apontadores de apresentação (que costumam enviar PageDown/PageUp ou ↓/↑, por vezes F5/Esc) */
const NEXTK=['ArrowRight','ArrowDown','PageDown'],PREVK=['ArrowLeft','ArrowUp','PageUp'];
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key,tg=e.target;
  if(tg.closest&&tg.closest('input,textarea,select')){if(k==='Escape'){tg.blur();return}
    if(k==='PageDown'||k==='PageUp'||k==='ArrowDown'||k==='ArrowUp'){tg.blur()}else return}
  if(!idx.hidden){if(k==='Escape'||k==='i'||k==='I'){closeIdx();e.preventDefault()}return}
  const onBtn=tg.closest&&tg.closest('button');
  if(NEXTK.includes(k)||(k===' '&&!e.shiftKey&&!onBtn)){e.preventDefault();next()}
  else if(PREVK.includes(k)||(k===' '&&e.shiftKey&&!onBtn)){e.preventDefault();prev()}
  else if(k==='Home'){e.preventDefault();go(0,'start')}else if(k==='End'){e.preventDefault();go(slides.length-1,'start')}
  else if(k==='F5'){e.preventDefault();if(!document.fullscreenElement)fullscreen()}
  else if(k==='f'||k==='F'){fullscreen()}else if(k==='e'||k==='E'){$('#bStudy').click()}else if(k==='i'||k==='I'){openIdx()}
});
/* gestos */
let tx=null,ty=null;
stage.addEventListener('touchstart',e=>{const t=e.target;if(e.touches.length!==1||t.closest('input,button,canvas,.nosw,.seg,.opts')){tx=null;return}const mj=t.closest('mjx-container');if(mj&&mj.scrollWidth>mj.clientWidth+2){tx=null;return}tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy)){dx<0?next():prev()}},{passive:true});
window.addEventListener('hashchange',()=>{const i=idxOf(location.hash.slice(1));if(i>=0)go(i,'start')});

/* segmentos que alternam pilhas (genérico) */
function bindSegs(){$$('.seg[data-stack]').forEach(seg=>{const name=seg.dataset.stack,slide=seg.closest('.slide'),bs=$$('button',seg);
  const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$$('[data-stackof="'+name+'"]',slide).forEach(st=>Array.from(st.children).forEach((c,j)=>c.classList.toggle('on',i===j)));seg.dispatchEvent(new CustomEvent('segchange',{detail:i}))};
  bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));set(0)})}

/* passos dos exercícios aleatórios */
function stepper(box,bN,bA){let k=0;
  function upd(scroll){const xs=$$('.xstep',box);xs.forEach((x,i)=>{x.classList.toggle('on',i<k);x.classList.toggle('last',i===k-1&&!x.classList.contains('fin'))});const done=k>=xs.length;bN.disabled=done;bA.disabled=done;
    if(scroll&&k>0){const l=xs[Math.min(k,xs.length)-1];try{l.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'})}catch(e){}}}
  bN.addEventListener('click',()=>{k++;upd(true)});bA.addEventListener('click',()=>{k=999;upd(true)});
  return{set(html){k=0;const p=setTeX(box,html);upd(false);return p.then(()=>upd(false))}}}
const XS=(k,body,fin)=>'<div class="xstep'+(fin?' fin':'')+'"><span class="xs-k">'+k+'</span>'+body+'</div>';

/* ======================================================================
   Números exatos e TeX
   ====================================================================== */
const toQ=x=>typeof x==='object'?x:Q(x);
const qn=a=>Q(-a.n,a.d), qz=a=>a.n===0, qeq=(a,b)=>a.n===b.n&&a.d===b.d, qv=a=>a.n/a.d;
function qT(a){a=toQ(a);if(a.d===1)return String(a.n);return(a.n<0?'-':'')+'\\frac{'+Math.abs(a.n)+'}{'+a.d+'}'}
const vecT=v=>'('+v.map(qT).join(',')+')';
/* polinómios (coeficientes inteiros, do maior grau para o menor) */
function polyT(c,v){v=v||'x';const n=c.length-1;let s='';
  c.forEach((a,i)=>{const e=n-i;if(a===0)return;const ab=Math.abs(a);let t=(e===0?String(ab):(ab===1?'':ab)+v+(e>1?'^'+e:''));
    s+=(a<0?(s?'-':'-'):(s?'+':''))+t});return s||'0'}
const parT=t=>/^-?\d+$/.test(t)&&!t.startsWith('-')?t:'('+t+')';
/* +3, -3, ou nada se for zero */
const sg=n=>{const t=qT(n);return qz(toQ(n))?'':(t[0]==='-'?t:'+'+t)};
/* coeficiente antes de uma letra: 1→'', -1→'-' */
const co=n=>{const q=toQ(n);return qeq(q,Q(1))?'':qeq(q,Q(-1))?'-':qT(q)};
/* termo com sinal: st(3,'x') → +3x */
const st=(n,v)=>{const q=toQ(n);return qz(q)?'':(q.n>0?'+':'')+co(q)+v};
/* (x-a), (x+a) ou x */
const xm=(a,v)=>{v=v||'x';const q=toQ(a);return qz(q)?v:v+sg(qn(q))};
const xmp=(a,v)=>{v=v||'x';return qz(toQ(a))?v:'('+xm(a,v)+')'};
/* reta y = mx + b */
const retaT=(m,b)=>{m=toQ(m);b=toQ(b);return qz(m)?qT(b):co(m)+'x'+sg(b)};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const f2=x=>fx(x,2);
function animate(dur,step,done){let raf=0;const t0=performance.now();const D=RM?1:dur;const f=now=>{const u=Math.min(1,(now-t0)/D);step(u);if(u<1)raf=requestAnimationFrame(f);else{raf=0;done&&done()}};raf=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf)}
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a};
/* vetores racionais exatos */
const qV=v=>v.map(toQ);
const dotQ=(u,v)=>u.reduce((s,x,i)=>qadd(s,qmul(toQ(x),toQ(v[i]))),Q(0));
const addV=(u,v)=>u.map((x,i)=>qadd(toQ(x),toQ(v[i])));
const subV=(u,v)=>u.map((x,i)=>qsub(toQ(x),toQ(v[i])));
const sclV=(k,v)=>v.map(x=>qmul(toQ(k),toQ(x)));
const zeroV=v=>v.every(x=>toQ(x).n===0);
const qabs=a=>a.n<0?qn(a):a;
/* raiz quadrada de um racional: TeX simplificado, a·√b/c */
function sqrtParts(n){let a=1,b=n;for(let k=2;k*k<=b;k++)while(b%(k*k)===0){b/=k*k;a*=k}return[a,b]}
function sqrtQ(q){q=toQ(q);if(q.n<0)return null;const[a1,b1]=sqrtParts(q.n*q.d);/* √(n/d)=√(nd)/d */const g=gcd(a1,q.d);return{a:a1/g,b:b1,c:q.d/g}}
function sqrtQT(q){const r=sqrtQ(q);if(!r)return'?';const num=(r.b===1?String(r.a):(r.a===1?'':r.a)+'\\sqrt{'+r.b+'}');return r.c===1?num:'\\frac{'+num+'}{'+r.c+'}'}
const sqrtQv=q=>Math.sqrt(qv(toQ(q)));
const isSq=q=>{const r=sqrtQ(q);return r&&r.b===1};
/* número decimal com vírgula (TeX) */
const dT=(x,d)=>fx(x,d==null?3:d).replace(/−/g,'-').replace(',','{,}');
/* ângulo entre vetores: exato quando possível */
function angInfo(uv,n2u,n2v){/* uv=⟨u,v⟩, n2u=‖u‖², n2v=‖v‖² (racionais) */const c2=qdiv(qmul(uv,uv),qmul(n2u,n2v)),s=Math.sign(qv(uv));
  const KN=[[Q(0),90,'\\frac{\\pi}{2}'],[Q(1,4),60,'\\frac{\\pi}{3}'],[Q(1,2),45,'\\frac{\\pi}{4}'],[Q(3,4),30,'\\frac{\\pi}{6}'],[Q(1),0,'0']];
  for(const[k,d,r]of KN)if(qeq(c2,k)){if(s>=0||d===90)return{deg:d,rad:r,exact:true};const D=180-d,R={60:'\\frac{2\\pi}{3}',45:'\\frac{3\\pi}{4}',30:'\\frac{5\\pi}{6}',0:'\\pi'}[d];return{deg:D,rad:R,exact:true}}
  const c=qv(uv)/Math.sqrt(qv(n2u)*qv(n2v));return{deg:Math.acos(Math.max(-1,Math.min(1,c)))*180/Math.PI,exact:false}}
/* fração ⟨u,v⟩/(‖u‖‖v‖) em TeX */
function cosT(uv,n2u,n2v){const p=qmul(n2u,n2v);const r=sqrtQ(p);const num=qT(uv);if(!r)return'?';
  const den=r.b===1?qT(qdiv(Q(r.a),Q(r.c))):sqrtQT(n2u)+'\\,'+sqrtQT(n2v);return'\\frac{'+num+'}{'+den+'}'}
const degT=a=>a.exact?a.deg+'^\\circ':'\\approx '+dT(a.deg,1)+'^\\circ';
/* coeficiente ⟨u,v⟩/‖v‖² e projeção */
const parQ=q=>{const t=qT(q);return t[0]==='-'?'\\left('+t+'\\right)':t};
const nf=x=>Math.abs(x-Math.round(x))<1e-9?String(Math.round(x)).replace('-','−'):f2(x);
const vtx=v=>'('+v.map(nf).join('; ')+')';
const dot2=(a,b)=>a[0]*b[0]+a[1]*b[1], nrm2=a=>Math.hypot(a[0],a[1]);
const ppT=x=>{const t=qT(x);return t[0]==='-'?'('+t+')':t};
const prodSumT=(u,v)=>u.map((x,i)=>ppT(x)+'\\cdot '+ppT(v[i])).join('+');
const sqSumT=u=>u.map(x=>ppT(x)+'^2').join('+');
function rootT(n2){/* √n2 com simplificação */const r=sqrtQT(n2),raw='\\sqrt{'+qT(n2)+'}';return isSq(n2)?raw+'='+r:(r===raw?raw:raw+'='+r)}
function randV(n,m){return[...Array(n)].map(()=>rnd(2*m+1)-m)}
const isPar=(u,v)=>{for(let i=0;i<u.length;i++)for(let j=0;j<u.length;j++)if(u[i]*v[j]!==u[j]*v[i])return false;return true};
const iDot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
const vecTt=v=>'('+v.map(x=>qT(x).replace(/\\frac/g,'\\tfrac')).join(',')+')';
/* vetores de ℝ³ (numéricos) */
const f3=x=>fx(x,3);
const add3=(a,b)=>a.map((x,i)=>x+b[i]),mul3=(c,a)=>a.map(x=>c*x),dot3=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),nz3=a=>{const L=Math.hypot(...a);return a.map(x=>x/L)},sub3=(a,b)=>a.map((x,i)=>x-b[i]);
/* TeX: c·v com sinal, para somas */
function cvT(c,v,first){c=toQ(c);if(c.n===0)return'';const neg=c.n<0,ab=neg?qn(c):c;const co=qeq(ab,Q(1))?'':(ab.d===1?qT(ab):'\\tfrac{'+ab.n+'}{'+ab.d+'}');return(neg?'-':(first?'':'+'))+co+vecT(v)}
function combT(cs,vs){let s='',first=true;cs.forEach((c,i)=>{const t=cvT(c,vs[i],first);if(t){s+=t;first=false}});return s||'0'}
/* rótulo SVG com índice: base, índice, resto */
function subT(par,x,y,base,sub,rest,col,cls){const t=S('text',{x:x.toFixed(1),y:y.toFixed(1),class:cls==null?'m':cls,style:'fill:'+col},par);const a=S('tspan',{},t);a.textContent=base;const b=S('tspan',{'baseline-shift':'sub',style:'font-size:.72em'},t);b.textContent=sub;if(rest){const c=S('tspan',{},t);c.textContent=rest}return t}
/* combinação linear de símbolos: [2,-1,0],[x,y,z] → 2x-y */
function lcT(c,v){let s='';c.forEach((a,i)=>{a=toQ(a);if(qz(a))return;const b=a.n<0?qn(a):a,co=v[i]===''?qT(b):(qeq(b,Q(1))?'':qT(b));s+=(a.n<0?'-':(s?'+':''))+co+v[i]});return s||'0'}
const eqT=(r,v)=>lcT(r.slice(0,-1),v)+'='+qT(r[r.length-1]);
/* sistema com as incógnitas alinhadas em coluna, sempre pela mesma ordem */
const sisT=(M,v)=>{const m=v.length;return'\\left\\{\\begin{alignedat}{'+(m+1)+'}'+M.map(r=>{let p=true;const c=r.slice(0,m).map((a,i)=>{a=toQ(a);if(qz(a))return i?'&&':'';const b=a.n<0?qn(a):a,t=(qeq(b,Q(1))?'':qT(b))+v[i],s=a.n<0?'-':p?'':'+';p=false;return i?'&{}'+s+'{}&'+t:s+t});return c.join('')+(p?'0':'')+'&{}={}&'+qT(r[m])}).join('\\\\')+'\\end{alignedat}\\right.'};
const listaT=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];

/* ======================================================================
   Vista 3D em SVG (projeção simples, arrastar para rodar)
   ====================================================================== */
function View3D(svg,U,opt){opt=opt||{};let az=opt.az!=null?opt.az:-2.3,el=opt.el!=null?opt.el:.38,spin=!RM&&opt.spin!==false,drag=null,raf=0;const g=S('g',{},svg);const V={g:g,U:U,draw:()=>{}};
  V.pr=p=>{const ca=Math.cos(az),sa=Math.sin(az),x1=p[0]*ca-p[1]*sa,y1=p[0]*sa+p[1]*ca;return[200+U*x1,200-U*(y1*Math.sin(el)+p[2]*Math.cos(el))]};
  V.depth=p=>{const ca=Math.cos(az),sa=Math.sin(az);return -(p[0]*sa+p[1]*ca)*Math.cos(el)+p[2]*Math.sin(el)};
  V.clear=()=>{g.innerHTML=''};
  V.ln=(p,q,st,par)=>{const a=V.pr(p),b=V.pr(q);return S('line',{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:b[0].toFixed(1),y2:b[1].toFixed(1),style:st},par||g)};
  V.poly=(ps,st,par)=>S('polygon',{points:ps.map(V.pr).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:st},par||g);
  V.path=(ps,st,par)=>S('polyline',{points:ps.map(V.pr).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:st,fill:'none'},par||g);
  V.txt=(p,t,col,dx,dy)=>{const q=V.pr(p);return T(g,q[0]+(dx||0),q[1]+(dy||0),t,'m',{style:'fill:'+col})};
  V.arr=(p,col,w,lab,from,dash)=>{from=from||[0,0,0];const a=V.pr(from),b=V.pr(p),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<2)return;const ux=dx/L,uy=dy/L,h=Math.min(11,L*.6);
    S('line',{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:(b[0]-ux*h*.8).toFixed(1),y2:(b[1]-uy*h*.8).toFixed(1),style:'stroke:'+col+';stroke-width:'+w+';stroke-linecap:round'+(dash?';stroke-dasharray:6 5':'')},g);
    S('polygon',{points:[[b[0],b[1]],[b[0]-ux*h-uy*h*.5,b[1]-uy*h+ux*h*.5],[b[0]-ux*h+uy*h*.5,b[1]-uy*h-ux*h*.5]].map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),style:'fill:'+col},g);
    if(lab)T(g,b[0]+ux*14-6,b[1]+uy*14+5,lab,'m',{style:'fill:'+col})};
  V.axes=(r,lab)=>{[[1,0,0,'x'],[0,1,0,'y'],[0,0,1,'z']].forEach(([a,b,c,l])=>{V.ln([-r*.75*a,-r*.75*b,-r*.75*c],[r*a,r*b,r*c],'stroke:var(--muted);stroke-width:1.2;opacity:.5');if(lab!==false){const q=V.pr([(r+.18)*a,(r+.18)*b,(r+.18)*c]);T(g,q[0]-4,q[1]+5,l,'m',{style:'fill:var(--muted)'})}})};
  V.dot=(p,col,r)=>{const q=V.pr(p);return S('circle',{cx:q[0].toFixed(1),cy:q[1].toFixed(1),r:r||4,style:'fill:'+col},g)};
  function loop(){if(spin&&!drag){az+=.0035;V.draw()}raf=requestAnimationFrame(loop)}
  svg.style.cursor='grab';svg.style.touchAction='none';
  svg.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.handle'))return;drag={x:e.clientX,y:e.clientY};svg.style.cursor='grabbing';try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const k=360/Math.max(200,svg.getBoundingClientRect().width);az+=(e.clientX-drag.x)*.01*k;el=clamp(el+(e.clientY-drag.y)*.01*k,-.3,1.45);drag={x:e.clientX,y:e.clientY};V.draw()});
  ['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>{drag=null;svg.style.cursor='grab'}));
  V.setSpin=v=>{spin=v&&!RM;if(opt.btn)opt.btn.setAttribute('aria-pressed',String(spin))};
  V.toggleSpin=()=>V.setSpin(!spin);
  V.start=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};V.stop=()=>cancelAnimationFrame(raf);
  if(opt.btn){opt.btn.addEventListener('click',V.toggleSpin);V.setSpin(spin)}
  return V}


/* diagramas: setas entre as caixas [data-n], a partir das indicadas em data-de; a seta desenha-se quando a caixa aparece */
W.diag={init(s){const D=$('[data-diag]',s),sv=$('svg.lig',D),qu=D.classList.contains('quadro'),N={},L=[];$$('[data-n]',D).forEach(e=>{N[e.dataset.n]=e});
  $$('[data-de]',D).forEach(e=>e.dataset.de.split(' ').forEach(a=>L.push({a:N[a],b:e,g:S('g',{class:'li'},sv)})));
  const R=e=>({x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight,c:e.offsetLeft+e.offsetWidth/2});
  function sync(){const st=document.body.classList.contains('study');L.forEach(l=>l.g.classList.toggle('on',st||!l.b.classList.contains('step')||l.b.classList.contains('on')))}
  function dr(){if(!D.offsetWidth)return;sv.setAttribute('viewBox','0 0 '+D.offsetWidth+' '+D.offsetHeight);L.forEach(({a,b,g})=>{const p=R(a),q=R(b);let d,x=q.c,y=q.y-3,an=90,lx,ly;
      if(!qu){const e=Math.sign(q.c-p.c),x0=p.c+e*p.w*.22,y0=p.y+p.h+4;x=q.c-e*q.w*.18;d='M'+x0+' '+y0+'L'+x+' '+y;an=Math.atan2(y-y0,x-x0)*180/Math.PI}
      else if(q.y<p.y+p.h&&p.y<q.y+q.h){x=q.x-3;y=(Math.max(p.y,q.y)+Math.min(p.y+p.h,q.y+q.h))/2;an=0;d='M'+(p.x+p.w)+' '+y+'H'+x}
      else if(q.c>p.x&&q.c<p.x+p.w)d='M'+q.c+' '+(p.y+p.h)+'V'+y;
      else if('baixo' in b.dataset)d='M'+p.c+' '+(p.y+p.h)+'V'+(p.y+p.h+q.y)/2+'H'+q.c+'V'+y;
      else{const e=q.c<p.x,x0=e?p.x:p.x+p.w,y0=p.y+p.h/2;d='M'+x0+' '+y0+'H'+q.c+'V'+y;lx=(x0+q.c)/2;ly=y0-6}
      g.innerHTML='';S('path',{class:'fio',d:d,pathLength:1},g);const h=S('path',{class:'pt',d:AH},g);arrowAt(h,x,y,an);if(b.dataset.r&&lx)T(g,lx,ly,b.dataset.r,'',{'text-anchor':'middle'})})}
  sync();dr();new MutationObserver(sync).observe(D,{attributes:true,subtree:true,attributeFilter:['class']});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  if(window.ResizeObserver){const o=new ResizeObserver(dr);o.observe(D);Object.values(N).forEach(e=>o.observe(e))}}};

/* ======================================================================
   Widgets genéricos: perguntas rápidas e flashcards
   ====================================================================== */
W.mcq={init(s){const nn=$('[data-out=n]',s),q=$('[data-out=q]',s),ops=$('[data-out=opts]',s),fb=$('[data-out=fb]',s),sc=$('[data-out=score]',s);
  const MCQ=MCQS[s.dataset.set].map(normQ);let i=0;const st=MCQ.map(()=>null);
  function show(){const it=MCQ[i];nn.textContent='Pergunta '+(i+1)+' de '+MCQ.length;ops.innerHTML='';
    it[1].forEach((o,j)=>{const b=document.createElement('button');b.innerHTML='<b>'+'ABCD'[j]+')</b> '+mt(o);b.addEventListener('click',()=>ans(j));ops.appendChild(b)});
    setTeX(q,it[0]);typeset([ops]);paint()}
  function paint(){const it=MCQ[i],a=st[i];$$('button',ops).forEach((b,j)=>{b.disabled=a!==null;b.className=a===null?'':(j===it[2]?'right':(j===a?'wrong':''))});
    if(a===null){fb.innerHTML='<span class="muted small">Escolha uma opção.</span>'}else setTeX(fb,(a===it[2]?'<span class="good">Certo!</span> ':'<span class="bad">Não está certo.</span> ')+it[3]);
    const ok=st.filter((x,j)=>x===MCQ[j][2]).length,tot=st.filter(x=>x!==null).length;sc.textContent='acertos: '+ok+' / '+tot}
  function ans(j){if(st[i]!==null)return;st[i]=j;paint()}
  $('[data-act=next]',s).addEventListener('click',()=>{i=(i+1)%MCQ.length;show()});$('[data-act=prev]',s).addEventListener('click',()=>{i=(i-1+MCQ.length)%MCQ.length;show()});show()}};
W.flash={init(s){const box=$('[data-out=cards]',s),cards=()=>$$('.flash',box);
  box.addEventListener('click',e=>{const f=e.target.closest('.flash');if(f)f.classList.toggle('virado')});
  box.addEventListener('keydown',e=>{const f=e.target.closest('.flash');if(f&&e.key==='Enter'){f.classList.toggle('virado');e.preventDefault()}});
  $('[data-act=flipall]',s).addEventListener('click',()=>{const cs=cards(),any=cs.some(c=>!c.classList.contains('virado'));cs.forEach(c=>c.classList.toggle('virado',any))});
  $('[data-act=shuffle]',s).addEventListener('click',()=>{const cs=shuf(cards());cs.forEach(c=>{c.classList.remove('virado');box.appendChild(c)})})}};
/* barra de etapas genérica: <div class="stagebar" data-out="sb"> + texto [data-out=st] */
function stageBar(sb,labels,onSet){const bs=labels.map((l,i)=>{const b=document.createElement('button');b.innerHTML=mt(l);b.addEventListener('click',()=>set(i));sb.appendChild(b);return b});
  function set(i){bs.forEach((b,j)=>b.classList.toggle('on',j===i));onSet(i)}typeset([sb]);return{set:set,n:labels.length}}

/* ======================================================================
   Plano em SVG com janela [x0,x1]×[y0,y1] (quadrada) e setas entre pontos
   ====================================================================== */
let clipB=0;
function PlaneB(svg,box,opt){opt=opt||{};const[x0,x1,y0,y1]=box,U=400/(x1-x0),X=x=>(x-x0)*U,Y=y=>400-(y-y0)*U,id='cb'+(clipB++);
  S('defs',{},svg).innerHTML='<clipPath id="'+id+'"><rect x="0" y="0" width="400" height="400" rx="12"/></clipPath>';
  const root=S('g',{'clip-path':'url(#'+id+')'},svg),base=S('g',{},root),dyn=S('g',{},root),top=S('g',{},svg);
  if(!opt.noGrid){for(let k=Math.ceil(x0);k<=x1;k++)S('line',{x1:X(k),y1:0,x2:X(k),y2:400,class:'g0'},base);for(let k=Math.ceil(y0);k<=y1;k++)S('line',{x1:0,y1:Y(k),x2:400,y2:Y(k),class:'g0'},base)}
  if(!opt.noAx){S('line',{x1:0,y1:Y(0),x2:400,y2:Y(0),class:'ax0'},base);S('line',{x1:X(0),y1:0,x2:X(0),y2:400,class:'ax0'},base)}
  const P={U:U,X:X,Y:Y,box:box,dyn:dyn,top:top,base:base,svg:svg,
    clear(){dyn.innerHTML='';top.innerHTML=''},
    seg(p,q,st,par){return S('line',{x1:X(p[0]).toFixed(1),y1:Y(p[1]).toFixed(1),x2:X(q[0]).toFixed(1),y2:Y(q[1]).toFixed(1),style:st||''},par||dyn)},
    path(pts,st,par,closed){return S(closed?'polygon':'polyline',{points:pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),style:st||'',fill:closed?undefined:'none'},par||dyn)},
    line(d,st,par,through){/* reta que passa por through (ou pela origem) com direção d */const L=Math.hypot(d[0],d[1]);if(L<1e-9)return;const u=[d[0]/L,d[1]/L],c=through||[0,0],R=3*(x1-x0);return P.seg([c[0]-R*u[0],c[1]-R*u[1]],[c[0]+R*u[0],c[1]+R*u[1]],st,par)},
    arrow(p,q,col,w,label,par,lo){par=par||dyn;const ax=X(p[0]),ay=Y(p[1]),bx=X(q[0]),by=Y(q[1]),L=Math.hypot(bx-ax,by-ay);if(L<2)return;const ux=(bx-ax)/L,uy=(by-ay)/L,sh=Math.max(0,L-9);
      S('line',{x1:ax.toFixed(1),y1:ay.toFixed(1),x2:(ax+ux*sh).toFixed(1),y2:(ay+uy*sh).toFixed(1),style:'stroke:'+col+';stroke-width:'+(w||3)+';stroke-linecap:round'},par);
      const h=S('path',{d:AH,style:'fill:'+col},par);arrowAt(h,bx,by,Math.atan2(uy,ux)*180/Math.PI);
      if(label){const o=lo||[0,0];T(par,bx+ux*15-7+o[0],by+uy*15+7+o[1],label,'m',{style:'fill:'+col+';font-size:22px'})}},
    dot(p,col,r,par){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:r||4,style:'fill:'+col},par||dyn)},
    txt(p,t,col,dx,dy,par,cls){cls=cls==null?'m':cls;return T(par||dyn,X(p[0])+(dx||0),Y(p[1])+(dy||0),t,cls,{style:'fill:'+(col||'var(--ink)')+';font-size:'+(cls==='m'?20:16)+'px'})},
    arc(a1,a2,r,col,par){/* arco centrado na origem, de a1 a a2 (radianos, sentido positivo), raio em px */let d=a2-a1;while(d<0)d+=2*Math.PI;while(d>2*Math.PI)d-=2*Math.PI;
      const cx=X(0),cy=Y(0),p1=[cx+r*Math.cos(a1),cy-r*Math.sin(a1)],p2=[cx+r*Math.cos(a1+d),cy-r*Math.sin(a1+d)];
      return S('path',{d:'M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+' A'+r+' '+r+' 0 '+(d>Math.PI?1:0)+' 0 '+p2[0].toFixed(1)+' '+p2[1].toFixed(1),style:'fill:none;stroke:'+col+';stroke-width:2'},par||dyn)},
    right(p,d1,d2,col,par){/* marca de ângulo reto no ponto p entre as direções d1 e d2 */const s=12/U,n=v=>{const L=Math.hypot(v[0],v[1])||1;return[v[0]/L*s,v[1]/L*s]};const a=n(d1),b=n(d2);
      return P.path([[p[0]+a[0],p[1]+a[1]],[p[0]+a[0]+b[0],p[1]+a[1]+b[1]],[p[0]+b[0],p[1]+b[1]]],'stroke:'+(col||'var(--muted)')+';stroke-width:1.5;fill:none',par)},
    handle(p,cls){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:9,class:'handle'+(cls?' '+cls:'')},top)},
    toWorld(e){const m=svg.getScreenCTM();if(!m)return[0,0];const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(m.inverse());return[q.x/U+x0,(400-q.y)/U+y0]}};
  return P}
/* arrastar pontos num PlaneB: pts = [{get(),set(p)}], devolve índice arrastado */
function dragPts(P,pts,onMove,snap){let d=-1;const svg=P.svg;
  svg.addEventListener('pointerdown',e=>{const p=P.toWorld(e);let best=-1,bd=1e9;pts.forEach((h,i)=>{if(h.off&&h.off())return;const q=h.get(),dd=Math.hypot(p[0]-q[0],p[1]-q[1])*P.U;if(dd<bd){bd=dd;best=i}});if(best<0||bd>30)return;d=best;try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  svg.addEventListener('pointermove',e=>{if(d<0)return;let p=P.toWorld(e);const[x0,x1,y0,y1]=P.box,m=.25;p=[clamp(p[0],x0+m,x1-m),clamp(p[1],y0+m,y1-m)];
    if(snap!==false){const s=snap||.5,q=[Math.round(p[0]/s)*s,Math.round(p[1]/s)*s];if(Math.hypot(p[0]-q[0],p[1]-q[1])<.16)p=q}
    pts[d].set([Math.round(p[0]*100)/100,Math.round(p[1]*100)/100]);onMove(d)});
  ['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>{d=-1}))}

/* ======================================================================
   Peças comuns dos exercícios e dos treinos
   ====================================================================== */
/* botões de escolha: ops = [[chave, rótulo], …]; devolve a função que escolhe */
function segBtns(seg,ops,on,ini){const bs=ops.map(([k,l])=>{const b=document.createElement('button');b.type='button';b.innerHTML=mt(l);b.addEventListener('click',()=>set(k));seg.appendChild(b);return b});
  function set(k){ops.forEach((o,i)=>bs[i].setAttribute('aria-pressed',String(o[0]===k)));on(k)}
  ops.forEach((o,i)=>bs[i].setAttribute('aria-pressed',String(o[0]===(ini===undefined?ops[0][0]:ini))));typeset([seg]);return set}
/* exercício aleatório com resolução passo a passo: gen(tipo) devolve {en, h, fim} */
function exAleat(s,tipos,gen){const en=$('[data-out=enun]',s),sp=stepper($('[data-out=steps]',s),$('[data-act=next]',s),$('[data-act=all]',s)),seg=$('[data-out=tseg]',s);let tp=tipos?tipos[0][0]:null;
  function nw(){let r=null;for(let i=0;i<500&&!r;i++)r=gen(tp);if(!r)return;setTeX(en,r.en);sp.set(r.h);if(r.fim)r.fim()}
  if(tipos&&seg)segBtns(seg,tipos,k=>{tp=k;nw()});
  $('[data-act=new]',s).addEventListener('click',nw);nw()}
/* exercícios de classificação com itens por ordem aleatória: BANCOS[set] = {ops:[…], it:[[enunciado, índice certo, explicação], …]} ou {ops, gen()} */
const MCQS={},BANCOS={};
W.banco={init(s){const B=BANCOS[s.dataset.set],q=$('[data-out=q]',s),ops=$('[data-out=opts]',s),fb=$('[data-out=fb]',s),sc=$('[data-out=score]',s);let fila=[],it=null,ok=0,tot=0,done=false;
  function nq(){if(B.gen)it=itBanco(B);else{if(!fila.length)fila=shuf(B.it.slice());it=fila.pop()}
    done=false;const O=it[3]||B.ops;ops.innerHTML='';O.forEach((o,j)=>{const b=document.createElement('button');b.type='button';b.innerHTML=mt(o);b.addEventListener('click',()=>ans(j,b));ops.appendChild(b)});typeset([ops]);
    setTeX(q,'<div>'+it[0]+'</div>');fb.innerHTML='<span class="muted small">Escolha uma opção.</span>';const f=$('svg[data-q]',s);if(f&&it[4]){f.innerHTML='';it[4](f)}}
  function ans(j,b){if(done)return;done=true;tot++;const c=j===it[1];if(c)ok++;$$('button',ops).forEach((x,i)=>{x.disabled=true;if(i===it[1])x.classList.add('right')});if(!c)b.classList.add('wrong');
    setTeX(fb,(c?'<span class="good">Certo!</span> ':'<span class="bad">Não está certo.</span> ')+it[2]);sc.textContent='acertos: '+ok+' / '+tot}
  $('[data-act=new]',s).addEventListener('click',nq);nq();sc.textContent='acertos: 0 / 0'}};
/* plano ax+by+cz=d recortado pelo cubo [-r,r]³ numa vista 3D */
function plano3(V,p,r,cor,op){const[a,b,c,d]=p,E=[],K=[-r,r];
  for(let i=0;i<3;i++)for(const u of K)for(const v of K){const co=[a,b,c],j=(i+1)%3,k=(i+2)%3;if(Math.abs(co[i])<1e-9)continue;const x=(d-co[j]*u-co[k]*v)/co[i];if(Math.abs(x)<=r+1e-9){const q=[0,0,0];q[i]=x;q[j]=u;q[k]=v;if(!E.some(e=>Math.hypot(e[0]-q[0],e[1]-q[1],e[2]-q[2])<1e-6))E.push(q)}}
  if(E.length<3)return null;const ct=mul3(1/E.length,E.reduce(add3)),n=nz3([a,b,c]),e1=nz3(sub3(E[0],ct)),e2=[n[1]*e1[2]-n[2]*e1[1],n[2]*e1[0]-n[0]*e1[2],n[0]*e1[1]-n[1]*e1[0]];
  E.sort((p,q)=>Math.atan2(dot3(sub3(p,ct),e2),dot3(sub3(p,ct),e1))-Math.atan2(dot3(sub3(q,ct),e2),dot3(sub3(q,ct),e1)));
  return V.poly(E,'fill:'+cor+';fill-opacity:'+(op||.16)+';stroke:'+cor+';stroke-width:1.4;stroke-opacity:.7')}

/* ======================================================================
   Gráficos de funções: eixos com escalas próprias
   Graf(svg,{x:[a,b],y:[c,d],tx,ty,fx,fy}) lê a dimensão do viewBox
   ====================================================================== */
let clipG=0;
/* estilo das retas auxiliares: a cor pode ser um nome de K e o tracejado só os números */
const trac=(cor,st)=>'stroke:'+(K[cor]||cor||'var(--muted)')+';stroke-width:1.8;'+(st==null?'stroke-dasharray:6 5':/^\d/.test(st)?'stroke-dasharray:'+st:st);
function Graf(svg,o){const vb=svg.viewBox.baseVal,W=vb.width||480,H=vb.height||340,[x0,x1]=o.x,[y0,y1]=o.y,UX=W/(x1-x0),UY=H/(y1-y0),X=x=>(x-x0)*UX,Y=y=>H-(y-y0)*UY,id='cg'+(clipG++);
  S('defs',{},svg).innerHTML='<clipPath id="'+id+'"><rect x="0" y="0" width="'+W+'" height="'+H+'" rx="12"/></clipPath>';
  const root=S('g',{'clip-path':'url(#'+id+')'},svg),base=S('g',{},root),dyn=S('g',{},root),top=S('g',{},svg);
  const tx=o.tx===undefined?1:o.tx,ty=o.ty===undefined?1:o.ty,cp=v=>String(Math.round(v*1000)/1000).replace('-','−').replace('.',','),fX=o.fx||cp,fY=o.fy||cp;
  const ay=clamp(Y(0),0,H),ax=clamp(X(0),0,W);
  if(tx)for(let k=Math.ceil(x0/tx-1e-9);k*tx<=x1+1e-9;k++){if(!o.semGrelha)S('line',{x1:X(k*tx),y1:0,x2:X(k*tx),y2:H,class:'g0'},base);if(k!==0&&X(k*tx)>10&&X(k*tx)<W-14&&!o.semNum){const l=fX(k*tx,k);if(l)T(base,X(k*tx),ay>H-20?H-5:ay+15,l,'tk',{'text-anchor':'middle'})}}
  if(ty)for(let k=Math.ceil(y0/ty-1e-9);k*ty<=y1+1e-9;k++){if(!o.semGrelha)S('line',{x1:0,y1:Y(k*ty),x2:W,y2:Y(k*ty),class:'g0'},base);if(k!==0&&Y(k*ty)>12&&Y(k*ty)<H-8&&!o.semNum){const l=fY(k*ty,k);if(l)T(base,ax<26?ax+5:ax-6,Y(k*ty)+4,l,'tk',{'text-anchor':ax<26?'start':'end'})}}
  S('line',{x1:0,y1:Y(0),x2:W-2,y2:Y(0),class:'ax0'},base);S('line',{x1:X(0),y1:H,x2:X(0),y2:2,class:'ax0'},base);
  if(y0<=0&&y1>=0){S('path',{d:'M'+(W-1)+' '+Y(0)+'l-9 -4.5v9z',class:'axp'},base);T(base,W-14,Y(0)-9,o.lx||'x','m',{style:'font-size:15px'})}
  if(x0<=0&&x1>=0){S('path',{d:'M'+X(0)+' 1l-4.5 9h9z',class:'axp'},base);T(base,X(0)+9,14,o.ly||'y','m',{style:'font-size:15px'})}
  const P={X:X,Y:Y,W:W,H:H,UX:UX,UY:UY,box:[x0,x1,y0,y1],dyn:dyn,base:base,top:top,svg:svg,clear(){dyn.innerHTML='';top.innerHTML=''},
    seg(p,q,st,par){return S('line',{x1:X(p[0]).toFixed(1),y1:Y(p[1]).toFixed(1),x2:X(q[0]).toFixed(1),y2:Y(q[1]).toFixed(1),style:st||''},par||dyn)},
    path(pts,st,par,closed){return S(closed?'polygon':'polyline',{points:pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),style:st||'',fill:closed?undefined:'none'},par||dyn)},
    /* gráfico de f em [a,b]; parte a linha onde f não está definida ou dá um salto */
    fn(f,cor,a,b,w,extra,par){a=a==null?x0:a;b=b==null?x1:b;const n=420,L=[];let c=[],ant=null;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||(ant!==null&&Math.abs(y-ant)>(y1-y0)*2.5)){if(c.length>1)L.push(c);c=[];ant=isFinite(y)?y:null;if(isFinite(y))c.push([x,y]);continue}c.push([x,clamp(y,y0-3*(y1-y0),y1+3*(y1-y0))]);ant=y}if(c.length>1)L.push(c);
      return L.map(q=>P.path(q,'fill:none;stroke:'+(cor||'var(--teal)')+';stroke-width:'+(w||2.6)+';stroke-linejoin:round;'+(extra||''),par))},
    area(f,a,b,cor,par){const q=[[a,0]];for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;q.push([x,f(x)])}q.push([b,0]);return P.path(q,'fill:'+(cor||'var(--teal)')+';fill-opacity:.16;stroke:none',par,true)},
    dot(p,cor,r,par){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:r||4.5,style:'fill:'+(cor||'var(--teal)')},par||dyn)},
    oco(p,cor,r,par){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:r||4.5,class:'oco',style:'stroke:'+(cor||'var(--teal)')},par||dyn)},
    vl(x,cor,st,par){return P.seg([x,y0],[x,y1],trac(cor,st),par)},
    hl(y,cor,st,par){return P.seg([x0,y],[x1,y],trac(cor,st),par)},
    /* linhas de leitura: do eixo x ao ponto e do ponto ao eixo y */
    ler(p,par){P.seg([p[0],0],p,'stroke:var(--blue);stroke-width:1.6;stroke-dasharray:4 4',par);P.seg([0,p[1]],p,'stroke:var(--accent);stroke-width:1.6;stroke-dasharray:4 4',par)},
    txt(p,t,cor,dx,dy,par,cls){cls=cls==null?'m':cls;return T(par||dyn,X(p[0])+(dx||0),Y(p[1])+(dy||0),t,cls,{style:'fill:'+(cor||'var(--ink)')+(cls==='m'?'':';font-size:14px')})},
    handle(p){return S('circle',{cx:X(p[0]).toFixed(1),cy:Y(p[1]).toFixed(1),r:9,class:'handle'},top)},
    toWorld(e){const m=svg.getScreenCTM();if(!m)return[0,0];const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(m.inverse());return[r.x/UX+x0,(H-r.y)/UY+y0]}};
  return P}
/* arrastar na horizontal: devolve a abcissa */
function arrastaX(P,on){let d=false;const s=P.svg,m=e=>on(clamp(P.toWorld(e)[0],P.box[0],P.box[1]));s.style.cursor='ew-resize';
  s.addEventListener('pointerdown',e=>{d=true;try{s.setPointerCapture(e.pointerId)}catch(_){}m(e);e.preventDefault()});s.addEventListener('pointermove',e=>{if(d)m(e)});['pointerup','pointercancel'].forEach(k=>s.addEventListener(k,()=>{d=false}))}
/* etiquetas em múltiplos de π: passo π/den */
const fPi=den=>(v,k)=>{const g=gcd(k,den)||1,n=k/g,d=den/g;return(n<0?'−':'')+(Math.abs(n)===1?'':Math.abs(n))+'π'+(d===1?'':'/'+d)};
/* fração de π em TeX: piT(3,4) → 3π/4 */
function piT(n,d){const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}if(n===0)return'0';const a=Math.abs(n),t=(a===1?'':a)+'\\pi';return(n<0?'-':'')+(d===1?t:'\\frac{'+t+'}{'+d+'}')}

/* ======================================================================
   Reta real com intervalos: RetaReal(svg,[x0,x1],[[a,b,fechadoA,fechadoB,cor],…],{pontos:[[x,rótulo,cor]]})
   a = -Infinity ou b = Infinity prolongam o intervalo até à margem
   ====================================================================== */
function RetaReal(svg,j,ints,o){o=o||{};svg.innerHTML='';const vb=svg.viewBox.baseVal,W=vb.width,H=vb.height,m=26,X=x=>m+(x-j[0])/(j[1]-j[0])*(W-2*m),y=H-30;
  S('line',{x1:4,y1:y,x2:W-12,y2:y,class:'ax0'},svg);S('path',{d:'M'+(W-4)+' '+y+'l-10 -5v10z',class:'axp'},svg);
  const nums=o.nums||(()=>{const r=[];for(let k=Math.ceil(j[0]);k<=j[1];k++)r.push(k);return r})();
  nums.forEach(k=>{const v=Array.isArray(k)?k[0]:k,l=Array.isArray(k)?k[1]:String(k).replace('-','−').replace('.',',');S('line',{x1:X(v),y1:y-4,x2:X(v),y2:y+4,class:'ax0'},svg);T(svg,X(v),y+20,l,'tk',{'text-anchor':'middle'})});
  ints.forEach((I,i)=>{const[a,b,fa,fb,cor]=I,c=cor||'var(--teal)',h=y-13-(I[5]!=null?I[5]:i)*13,xa=isFinite(a)?X(a):6,xb=isFinite(b)?X(b):W-14;
    S('rect',{x:xa,y:h,width:Math.max(0,xb-xa),height:Math.max(2,y-h),style:'fill:'+c+';fill-opacity:.12'},svg);S('line',{x1:xa,y1:h,x2:xb,y2:h,style:'stroke:'+c+';stroke-width:2.6'},svg);
    [[a,xa,fa],[b,xb,fb]].forEach(([v,x,f])=>{if(!isFinite(v))return;S('line',{x1:x,y1:h,x2:x,y2:y,style:'stroke:'+c+';stroke-width:1.6'},svg);S('circle',{cx:x,cy:y,r:5,class:f?'':'oco',style:f?'fill:'+c:'stroke:'+c},svg)})});
  (o.pontos||[]).forEach(([x,l,c])=>{S('circle',{cx:X(x),cy:y,r:5,style:'fill:'+(c||'var(--accent)')},svg);if(l)T(svg,X(x),y-10,l,'m',{'text-anchor':'middle',style:'fill:'+(c||'var(--accent)')})});return X}
/* intervalo em TeX */
const intT=(a,b,fa,fb)=>(isFinite(a)&&fa?'[':']')+(isFinite(a)?qT(a):'-\\infty')+','+(isFinite(b)?qT(b):'+\\infty')+(isFinite(b)&&fb?']':'[');

/* ======================================================================
   Tabelas de sinal e de variação: tabSinal([cabeçalho do x],[[nome,[células],classe],…])
   células: '+', '-', '0', 'nd' (não definida), 'up', 'dn' ou texto
   ====================================================================== */
function tabSinal(cab,linhas){const cel=c=>{c=String(c);if(c==='+')return'<td class="pos">+</td>';if(c==='-')return'<td class="neg">−</td>';if(c==='nd')return'<td class="nd">n.d.</td>';if(c==='up')return'<td class="seta c-vd">↗</td>';if(c==='dn')return'<td class="seta c-vm">↘</td>';return'<td>'+c+'</td>'};
  return'<div class="tbl-wrap"><table class="sinal"><tr><th>$x$</th>'+cab.map(c=>'<th>'+(c===''?'':'$'+c+'$')+'</th>').join('')+'</tr>'+linhas.map(l=>'<tr'+(l[2]?' class="'+l[2]+'"':'')+'><th>'+l[0]+'</th>'+l[1].map(cel).join('')+'</tr>').join('')+'</table></div>'}
/* sinal de um produto/quociente de fatores: raízes ordenadas zs; fs=[[nome,f],…]; den: índices dos fatores do denominador */
function tabProduto(zs,fs,den,nome){den=den||[];const zv=zs.map(z=>typeof z==='object'?z.n/z.d:z),pts=[];for(let i=0;i<=zs.length;i++){pts.push({v:i===0?(zs.length?zv[0]-1:0):i===zs.length?zv[i-1]+1:(zv[i-1]+zv[i])/2});if(i<zs.length)pts.push({v:zv[i],z:true})}
  const sn=x=>Math.abs(x)<1e-9?'0':x>0?'+':'-',cab=['-\\infty'];zs.forEach(z=>cab.push('',qT(z)));cab.push('','+\\infty');
  const lin=(g)=>['',...pts.map(g),''],R=fs.map(([n,f])=>[n,lin(p=>sn(f(p.v)))]);
  const tot=lin(p=>{let s=1,nd=false;fs.forEach(([n,f],i)=>{const v=f(p.v);if(den.includes(i)&&Math.abs(v)<1e-9)nd=true;s*=Math.abs(v)<1e-9?0:Math.sign(v)});return nd?'nd':sn(s)});
  return tabSinal(cab,R.concat([[nome,tot,'res']]))}

/* cursores: defs=[[nome,rótulo,mín,máx,passo,valor],…]; draw({nome:valor}) */
function cursores(s,defs,draw,fmt){const box=$('[data-out=ctl]',s),v={},E={};box.classList.add('curs');
  defs.forEach(([k,l,a,b,p,x])=>{v[k]=x;const L=document.createElement('label');L.innerHTML='<span>'+mt(l)+'</span><input type="range" min="'+a+'" max="'+b+'" step="'+p+'" value="'+x+'"><output></output>';box.appendChild(L);const i=$('input',L),o=$('output',L);E[k]=[i,o];
    i.setAttribute('aria-label',l.replace(/[$\\{}]/g,''));i.addEventListener('input',()=>{v[k]=parseFloat(i.value);upd()})});
  const f=fmt||{};function upd(){defs.forEach(d=>{E[d[0]][1].textContent=String((f[d[0]]||nf)(v[d[0]])).replace(/\{,\}/g,',')});draw(v)}
  typeset([box]);upd();return{v:v,set(k,x){v[k]=x;E[k][0].value=x;upd()},upd:upd}}

/* figuras fixas: <svg data-fig="nome"> desenha-se com FIGS.nome(svg) */
const FIGS={};
function desenharFigs(r){$$('svg[data-fig]',r).forEach(e=>{const f=FIGS[e.dataset.fig];if(!f){console.error('figura em falta: '+e.dataset.fig);return}try{f(e)}catch(x){console.error('figura '+e.dataset.fig,x)}})}
/* grupo que aparece com um passo do diapositivo */
const gStep=par=>S('g',{class:'step'},par);

/* W.passos: animação por etapas. ETAPAS[set]={n:n.º de etapas, draw(svg,i), txt:[…]} com botões Anterior/Seguinte */
const ETAPAS={};
W.etapas={init(s){const E=ETAPAS[s.dataset.set],svg=$('svg',s),tx=$('[data-out=txt]',s),nn=$('[data-out=n]',s),bp=$('[data-act=prev]',s),bn=$('[data-act=next]',s);let i=0,tot=E.txt.length;const est=E.init?E.init(svg):null;
  function m(){E.draw(svg,i,est);setTeX(tx,E.txt[i]);nn.textContent='Passo '+(i+1)+' de '+tot;bp.disabled=i===0;bn.disabled=i===tot-1}
  bp.addEventListener('click',()=>{i--;m()});bn.addEventListener('click',()=>{i++;m()});m()}};
/* resposta numérica escrita pelo aluno: aceita 3/4, 0,75 e −2 */
function lerNum(t){t=String(t).trim().replace(/−/g,'-').replace(/\s/g,'').replace(',','.');const m=/^(-?\d+(?:\.\d+)?)(?:\/(-?\d+(?:\.\d+)?))?$/.exec(t);if(!m)return NaN;return m[2]?parseFloat(m[1])/parseFloat(m[2]):parseFloat(m[1])}
/* exercício de resposta escrita: gen() → {en, campos:[[rótulo,valor],…], sol} */
function exResp(s,gen){const en=$('[data-out=enun]',s),box=$('[data-out=campos]',s),fb=$('[data-out=fb]',s);let g,I=[];
  function nv(){g=null;for(let i=0;i<200&&!g;i++)g=gen();setTeX(en,g.en);box.innerHTML='';I=g.campos.map(([l,v])=>{const w=document.createElement('label');w.innerHTML=mt(l)+' ';const x=document.createElement('input');x.type='text';x.setAttribute('inputmode','text');x.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')ver()});w.appendChild(x);box.appendChild(w);return x});typeset([box]);fb.innerHTML='<span class="muted small">Escreva a resposta e carregue em Verificar. Pode usar frações, como 3/4.</span>'}
  function ver(){let ok=0,vz=0;I.forEach((x,i)=>{x.classList.remove('right','wrong');if(!x.value.trim()){vz++;return}if(Math.abs(lerNum(x.value)-g.campos[i][1])<(g.tol||1e-6)){ok++;x.classList.add('right')}else x.classList.add('wrong')});
    if(ok===I.length)setTeX(fb,'<span class="good">Certo!</span> '+g.sol);else fb.innerHTML=vz===I.length?'<span class="muted small">Escreva primeiro a resposta.</span>':'<span class="bad">Não está certo.</span> Tente de novo ou veja a resolução.'}
  $('[data-act=ver]',s).addEventListener('click',ver);$('[data-act=sol]',s).addEventListener('click',()=>setTeX(fb,g.sol));$('[data-act=new]',s).addEventListener('click',nv);nv()}

/* plano cartesiano quadrado com números nos eixos: Plano(svg,[x0,x1,y0,y1],{passo}) */
function Plano(svg,box,o){o=o||{};const P=PlaneB(svg,box,o),[x0,x1,y0,y1]=box,p=o.passo||1,ax=clamp(P.X(0),0,400),ay=clamp(P.Y(0),0,400);
  if(!o.semNum){for(let k=Math.ceil(x0/p);k*p<=x1;k++){const v=k*p,X=P.X(v);if(v&&X>9&&X<384)T(P.base,X,ay>382?394:ay+15,String(v).replace('-','−').replace('.',','),'tk',{'text-anchor':'middle'})}
    for(let k=Math.ceil(y0/p);k*p<=y1;k++){const v=k*p,Y=P.Y(v);if(v&&Y>18&&Y<392)T(P.base,ax<22?ax+5:ax-5,Y+4,String(v).replace('-','−').replace('.',','),'tk',{'text-anchor':ax<22?'start':'end'})}}
  if(y0<=0&&y1>=0){S('path',{d:'M400 '+P.Y(0)+'l-9 -4.5v9z',class:'axp'},P.base);T(P.base,386,P.Y(0)-8,'x','m',{style:'font-size:15px'})}
  if(x0<=0&&x1>=0){S('path',{d:'M'+P.X(0)+' 0l-4.5 9h9z',class:'axp'},P.base);T(P.base,P.X(0)+8,14,'y','m',{style:'font-size:15px'})}
  /* reta y=mx+b, reta vertical x=c e ponto com nome */
  P.reta=(m,b,st,par)=>P.seg([x0-1,m*(x0-1)+b],[x1+1,m*(x1+1)+b],st,par);
  P.vert=(c,st,par)=>P.seg([c,y0-1],[c,y1+1],st,par);
  P.pt=(p,l,cor,dx,dy,par)=>{const g=S('g',{},par||P.dyn);P.dot(p,cor||'var(--ink)',5,g);if(l)P.txt(p,l,cor||'var(--ink)',dx==null?9:dx,dy==null?-9:dy,g);return g};
  P.circ=(c,r,st,par)=>S('circle',{cx:P.X(c[0]).toFixed(1),cy:P.Y(c[1]).toFixed(1),r:(r*P.U).toFixed(1),style:st||'fill:none;stroke:var(--teal);stroke-width:2.6'},par||P.dyn);
  return P}
/* pontos em TeX: pT([1,2]) e, com as cores das coordenadas, pcT([1,2]) */
const pT=v=>{v=v.map(toQ);return v.some(x=>x.d!==1)?'\\left('+v.map(qT).join(',\\,')+'\\right)':'('+v.map(qT).join(',')+')'};
const CORC=['az','lr','vd'];
const pcT=v=>{v=v.map(toQ);const c=v.map((x,i)=>'\\'+CORC[i]+'{'+qT(x)+'}');return v.some(x=>x.d!==1)?'\\left('+c.join(',\\,')+'\\right)':'('+c.join(',')+')'};
const cor2=(i,x)=>'\\'+CORC[i]+'{'+ppT(x)+'}';
/* inteiro ao acaso entre a e b, e inteiro não nulo */
const entre=(a,b)=>a+rnd(b-a+1);
const nz=(a,b)=>{let x=0;while(!x)x=entre(a,b);return x};

/* cores pelo nome curto e estilos de linha: L_('tq',2.6,'6 5') */
const K={az:'var(--blue)',lr:'var(--accent)',vd:'var(--green)',rx:'var(--purple)',vm:'var(--red)',tq:'var(--teal)',cz:'var(--muted)',ink:'var(--ink)'};
const L_=(c,w,tr)=>'fill:none;stroke:'+(K[c]||c)+';stroke-width:'+(w||2.6)+';stroke-linecap:'+(tr?'butt;stroke-dasharray:'+tr:'round');
const LX=L_('az',3),LY=L_('lr',3),LT=L_('tq',2.8);
/* sombrear os pontos (x,y) que verificam uma condição f(x,y) */
function regiao(P,f,cor,op,par){const W=P.W||400,H=P.H||400,[x0,x1,y0,y1]=P.box,e=2;let d='';
  for(let j=0;j<H;j+=e){const y=y1-(j+e/2)/H*(y1-y0);let a=-1;for(let i=0;i<=W;i+=e){const ok=i<W&&f(x0+(i+e/2)/W*(x1-x0),y);if(ok&&a<0)a=i;if(!ok&&a>=0){d+='M'+a+' '+j+'H'+i+'V'+(j+e)+'H'+a+'z';a=-1}}}
  return S('path',{d:d,style:'fill:'+(K[cor]||cor||K.tq)+';fill-opacity:'+(op||.2)+';stroke:none'},par||P.dyn)}
/* capa animada: cenas 0..n-1; em cada uma, desenha(P,k,u) com u de 0 a 1 e a legenda leg(k) */
function capaCenas(o){W.capa={init(s){const P=o.init($('svg',s)),cap=$('[data-out=cap]',s);let st=null,tm=0;
  function cena(k,an){if(cap)setTeX(cap,o.leg(k));if(!an||RM){o.draw(P,k,1);return}st=animate(o.dur||1500,u=>o.draw(P,k,ease(u)),()=>{tm=setTimeout(()=>cena((k+1)%o.n,true),o.pausa||2200)})}
  const pára=()=>{clearTimeout(tm);if(st)st();st=null};cena(0);s._enter=()=>{pára();if(!RM)tm=setTimeout(()=>cena(o.n>1?1:0,true),1800)};s._leave=()=>{pára();cena(0)}}}}
/* perguntas escritas como [pergunta, resposta certa, [erradas], explicação]: a ordem das opções é baralhada */
function normQ(q){if(typeof q[1]!=='string')return q;const O=shuf([q[1],...q[2]]);return[q[0],O,O.indexOf(q[1]),q[3]]}
/* gerador de perguntas: gen() devolve {q, ok, maus:[…], exp, fig} e as opções repetidas são eliminadas */
function itBanco(B){for(let i=0;i<400;i++){const r=B.gen();if(!r)continue;if(Array.isArray(r))return r;const m=shuf([...new Set(r.maus.filter(x=>x!==r.ok))]),n=r.n||4;if(m.length<n-1)continue;const O=r.ordem?[...new Set([r.ok,...r.maus])].sort((a,b)=>r.ordem.indexOf(a)-r.ordem.indexOf(b)):shuf([r.ok,...m.slice(0,n-1)]);return[r.q,O.indexOf(r.ok),r.exp,O,r.fig]}}
/* caixa em HTML para os textos dos widgets */
const BX=(c,k,h)=>'<div class="box '+c+'"><span class="k">'+k+'</span>'+h+'</div>';
/* equação do 2.º grau com coeficientes inteiros: discriminante, soluções exatas e resolução em TeX */
function eq2(a,b,c,v){v=v||'x';const D=b*b-4*a*c,[k,r]=D>0?sqrtParts(D):[0,1],rac=D>=0&&(D===0||r===1),R=D<0?[]:D===0?[Q(-b,2*a)]:rac?[Q(-b-k,2*a),Q(-b+k,2*a)].sort((p,q)=>qv(p)-qv(q)):null;
  const f=H2`\frac{${-b===0?0:-b}\pm\sqrt{${ppT(b)}^2-4\cdot ${ppT(a)}\cdot ${ppT(c)}}}{2\cdot ${ppT(a)}}`,g=D<0?'':H2`\frac{${-b===0?0:-b}\pm ${r===1?k:'\\sqrt{'+D+'}'}}{${2*a}}`;
  return{D:D,R:R,num:D<0?0:D===0?1:2,eq:lcT([a,b,c],[v+'^2',v,''])+'=0',form:v+'='+f,meio:g,sol:D<0?'':R?R.map(x=>v+'='+qT(x)).join('\\;\\lor\\;'):v+'='+g}}
function H2(s,...a){return String.raw(s,...a)}

/* ======================================================================
   Figuras no espaço. v3(svg,U,desenha,{cx,cy,az,el,spin}): (cx,cy) é a posição da origem no desenho
   Cores dos eixos: x a azul, y a laranja, z a verde
   ====================================================================== */
function v3(svg,U,des,o){o=Object.assign({az:-2.05,el:.3,spin:false,cx:200,cy:200},o||{});svg.setAttribute('viewBox',(200-o.cx)+' '+(200-o.cy)+' 400 400');const V=View3D(svg,U,o);V.draw=()=>{V.clear();des(V)};V.draw();return V}
function eixos3(V,L,o){o=o||{};const C=[K.az,K.lr,K.vd],n=['x','y','z'],neg=o.neg||[0,0,0];[0,1,2].forEach(i=>{const e=[0,0,0],a=[0,0,0];e[i]=L[i];a[i]=-neg[i];V.ln(a,[0,0,0],'stroke:var(--muted);stroke-width:1.1;opacity:.6');V.arr(e,C[i],1.8);const q=V.pr(e),z=V.pr([0,0,0]),d=Math.hypot(q[0]-z[0],q[1]-z[1])||1;T(V.g,q[0]+(q[0]-z[0])/d*12-4,q[1]+(q[1]-z[1])/d*12+5,n[i],'m',{style:'fill:'+C[i]});
  if(!o.semNum)for(let k=-Math.floor(neg[i]);k<L[i]-.3;k+=o.passo||1){if(!k)continue;const p=[0,0,0];p[i]=k;const t=V.pr(p);S('circle',{cx:t[0].toFixed(1),cy:t[1].toFixed(1),r:1.7,style:'fill:var(--muted)'},V.g);T(V.g,t[0]+(i===1?0:-9),t[1]+(i===1?15:3),String(k).replace('-','−'),'tk',{'text-anchor':i===1?'middle':'end'})}})}
/* caminho Ox, Oy, Oz até ao ponto p, com as três coordenadas às cores */
function coord3(V,p,cor,lab,w){V.ln([0,0,0],[p[0],0,0],L_('az',w||3));V.ln([p[0],0,0],[p[0],p[1],0],L_('lr',w||3));V.ln([p[0],p[1],0],p,L_('vd',w||3));V.dot(p,cor||K.ink,5);if(lab)V.txt(p,lab,cor||K.ink,10,-8)}
/* arestas de um paralelepípedo de vértices opostos a e b */
function caixa3(V,a,b,st){st=st||'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4';const c=i=>[i&1?b[0]:a[0],i&2?b[1]:a[1],i&4?b[2]:a[2]];[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[4,5],[4,6],[3,7],[5,7],[6,7]].forEach(([i,j])=>V.ln(c(i),c(j),st))}
/* circunferência no espaço: centro C, raio r, no plano dos vetores unitários u e v */
const circ3=(V,C,r,u,v,st,fill)=>{const P=[];for(let i=0;i<=72;i++){const t=i*Math.PI/36;P.push(C.map((c,k)=>c+r*(Math.cos(t)*u[k]+Math.sin(t)*v[k])))}return fill?V.poly(P,st):V.path(P,st)};
function esfera3(V,C,r,cor){cor=K[cor]||cor||K.tq;const q=V.pr(C);S('circle',{cx:q[0].toFixed(1),cy:q[1].toFixed(1),r:(r*V.U).toFixed(1),style:'fill:'+cor+';fill-opacity:.13;stroke:'+cor+';stroke-width:2'},V.g);circ3(V,C,r,[1,0,0],[0,1,0],'stroke:'+cor+';stroke-width:1.1;opacity:.7;stroke-dasharray:4 4')}
/* plano paralelo a um plano coordenado: eixo i (0,1,2) = c, entre -r e r (ou nos limites dados) */
function planoEixo(V,i,c,lim,cor,op){const[a,b]=[0,1,2].filter(k=>k!==i),P=[[0,0],[1,0],[1,1],[0,1]].map(([s,t])=>{const p=[0,0,0];p[i]=c;p[a]=lim[a][s];p[b]=lim[b][t];return p});V.poly(P,'fill:'+(K[cor]||cor||K.tq)+';fill-opacity:'+(op||.2)+';stroke:'+(K[cor]||cor||K.tq)+';stroke-width:1.5')}

/* ======================================================================
   Trigonometria: valores exatos nos múltiplos de 30° e 45° e circunferência trigonométrica
   Cores: cosseno a azul, seno a laranja, tangente a verde
   ====================================================================== */
const TRV={sin:{0:'0',30:'\\frac{1}{2}',45:'\\frac{\\sqrt{2}}{2}',60:'\\frac{\\sqrt{3}}{2}',90:'1'},tan:{0:'0',30:'\\frac{\\sqrt{3}}{3}',45:'1',60:'\\sqrt{3}'}};
/* ângulo do 1.º quadrante correspondente a g (graus) */
const ref1=g=>{g=((g%360)+360)%360;return g<=90?g:g<=180?180-g:g<=270?g-180:360-g};
/* trigT('sin',210) → -1/2 em TeX; null se não estiver definida */
function trigT(f,g){if(f==='cos')return trigT('sin',g+90);g=((g%360)+360)%360;const r=ref1(g);if(f==='tan'&&r===90)return null;const neg=f==='sin'?g>180:g>90&&g<180||g>270,v=TRV[f][r];return v==='0'?'0':(neg?'-':'')+v}
const trigV=(f,g)=>Math[f](g*Math.PI/180);
/* amplitude em TeX: graus ou radianos */
const gT=g=>g+'^\\circ',rT=g=>piT(g,180);
function trigC(svg,L){L=L||1.42;const P=PlaneB(svg,[-L,L,-L,L],{noGrid:true});P.circ=(c,r,st,par)=>S('circle',{cx:P.X(c[0]).toFixed(1),cy:P.Y(c[1]).toFixed(1),r:(r*P.U).toFixed(1),style:st||L_('tq',2.4)},par||P.dyn);P.circ([0,0],1,'fill:none;stroke:var(--ink);stroke-width:1.8;opacity:.55',P.base);
  [[1,0,'1',6,16],[-1,0,'−1',-20,16],[0,1,'1',6,-6],[0,-1,'−1',6,17]].forEach(([x,y,t,a,b])=>T(P.base,P.X(x)+a,P.Y(y)+b,t,'tk'));S('path',{d:'M400 '+P.Y(0)+'l-9 -4.5v9z',class:'axp'},P.base);S('path',{d:'M'+P.X(0)+' 0l-4.5 9h9z',class:'axp'},P.base);T(P.base,386,P.Y(0)-8,'x','m',{style:'font-size:15px'});T(P.base,P.X(0)+8,14,'y','m',{style:'font-size:15px'});
  P.pto=g=>[trigV('cos',g),trigV('sin',g)];
  /* arco orientado de 0 até g graus (em espiral se der mais de uma volta) */
  P.giro=(g,col,r0,par)=>{r0=r0||30;const n=Math.max(6,Math.ceil(Math.abs(g)/5)),q=[];let a=0;for(let i=0;i<=n;i++){const t=g*i/n*Math.PI/180,r=r0+Math.abs(t)/(2*Math.PI)*13;q.push([200+r*Math.cos(t),200-r*Math.sin(t)])}if(Math.abs(g)<4)return;const c=K[col]||col||K.rx;S('polyline',{points:q.slice(0,-1).map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' '),style:'fill:none;stroke:'+c+';stroke-width:2.2'},par||P.dyn);const u=q[q.length-1],v=q[q.length-2];a=Math.atan2(u[1]-v[1],u[0]-v[0])*180/Math.PI;arrowAt(S('path',{d:'M0 0 L-9 -4.5 L-9 4.5Z',style:'fill:'+c},par||P.dyn),u[0],u[1],a)};
  /* raio e, se pedido, cosseno e seno do ângulo g */
  P.angulo=(g,o)=>{o=o||{};const p=P.pto(g),q=o.par||P.dyn;if(o.cs){P.seg([0,0],[p[0],0],L_('az',o.w||5),q);P.seg([p[0],0],p,L_('lr',o.w||5),q)}P.seg([0,0],p,L_(o.cor||'ink',o.fino?1.6:2.2),q);P.dot(p,K[o.cor||'ink'],o.r||5,q);if(o.lab){const L=[p[0]*1.16,p[1]*1.16];T(q,P.X(L[0]),P.Y(L[1])+6,o.lab,'m',{'text-anchor':'middle',style:'fill:'+K[o.cor||'ink']})}return p};
  return P}
/* arrastar um ângulo na circunferência trigonométrica: devolve graus arredondados a passo */
function arrastaAng(P,on,passo){let d=false;const s=P.svg,m=e=>{const p=P.toWorld(e);let g=Math.atan2(p[1],p[0])*180/Math.PI;if(g<0)g+=360;const e5=[0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360].find(x=>Math.abs(x-g)<3.5);g=e5!==undefined?e5%360:Math.round(g/(passo||1))*(passo||1);on(g)};s.style.cursor='grab';s.style.touchAction='none';
  s.addEventListener('pointerdown',e=>{d=true;try{s.setPointerCapture(e.pointerId)}catch(_){}m(e);e.preventDefault()});s.addEventListener('pointermove',e=>{if(d)m(e)});['pointerup','pointercancel'].forEach(k=>s.addEventListener(k,()=>{d=false}))}

/* gráfico de uma sucessão: pontos (n, u_n) para n = a, …, b (com hastes opcionais até ao eixo) */
function suc(P,f,a,b,cor,r,hastes,par){for(let n=a;n<=b;n++){const y=f(n);if(!isFinite(y))continue;if(hastes)P.seg([n,0],[n,y],'stroke:'+(cor||'var(--accent)')+';stroke-width:1.3;opacity:.5',par);P.dot([n,y],cor||'var(--accent)',r||5,par)}}
/* número decimal em TeX sem zeros à direita: 1,05 e não 1,050 */
const dZ=(x,d)=>{const t=dT(x,d);return t.includes('{,}')?t.replace(/0+$/,'').replace(/\{,\}$/,''):t};
/* base de uma potência: entre parênteses se for negativa ou fração */
const potB=q=>{q=toQ(q);return q.d>1||q.n<0?'\\left('+qT(q)+'\\right)':qT(q)};

/* ======================================================================
   Probabilidades: diagrama de Venn e árvore de probabilidades
   Cores: A a azul, B a laranja, interseção a roxo
   ====================================================================== */
/* venn(svg, partes, {nums:[só A, A∩B, só B, fora], la, lb, disj}): partes = letras de 'aibf' a sombrear */
function venn(svg,partes,o){o=o||{};svg.innerHTML='';svg.setAttribute('viewBox','0 0 440 300');const r=92,d=o.disj?206:112,x1=220-d/2,x2=220+d/2,y=152,g=S('g',{},svg),cor=o.cor||K.rx,
    A=t=>[x1+r*Math.cos(t),y-r*Math.sin(t)],B=t=>[x2+r*Math.cos(t),y-r*Math.sin(t)],arc=(f,a,b)=>{const q=[];for(let i=0;i<=48;i++)q.push(f(a+(b-a)*i/48));return q},P=q=>'M'+q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z',th=o.disj?0:Math.acos(d/2/r),pi=Math.PI,R='M10 26H430V290H10Z',
    F=o.disj?{a:P(arc(A,0,2*pi)),b:P(arc(B,0,2*pi)),i:'',f:R+P(arc(A,0,2*pi))+P(arc(B,0,2*pi))}:{i:P(arc(A,-th,th).concat(arc(B,pi-th,pi+th))),a:P(arc(A,th,2*pi-th).concat(arc(B,pi+th,pi-th))),b:P(arc(B,pi+th,3*pi-th).concat(arc(A,th,-th))),f:R+P(arc(A,th,2*pi-th).concat(arc(B,pi+th,3*pi-th)))};
  (partes||'').split('').forEach(k=>{if(F[k])S('path',{d:F[k],'fill-rule':'evenodd',style:'fill:'+cor+';fill-opacity:.3'},g)});
  S('rect',{x:10,y:26,width:420,height:264,rx:4,style:'fill:none;stroke:var(--muted);stroke-width:1.6'},g);
  [[x1,K.az,o.la||'A',-1],[x2,K.lr,o.lb||'B',1]].forEach(([x,c,l,s])=>{S('circle',{cx:x,cy:y,r,style:'fill:none;stroke:'+c+';stroke-width:2.6'},g);T(g,x+s*78,y-70,l,'m',{'text-anchor':s<0?'end':'start',style:'fill:'+c+';font-size:22px'})});
  T(g,22,50,o.lu||'E','m',{style:'fill:var(--muted);font-size:19px'});
  if(o.nums){const X=o.disj?[x1,0,x2]:[x1-34,220,x2+34];o.nums.forEach((n,i)=>{if(n===''||n==null)return;T(g,i<3?X[i]:404,i<3?y+7:276,String(n),'',{'text-anchor':i<3?'middle':'end',style:'font-size:20px;font-weight:600;fill:var(--ink)'})})}
  return g}
/* texto SVG com barra por cima das letras seguidas de U+0305 (acontecimento contrário) */
function barraSup(e,t){String(t).split(/(.\u0305)/).forEach(q=>{if(!q)return;const s=document.createElementNS('http://www.w3.org/2000/svg','tspan');s.textContent=q.replace('\u0305','');if(q.includes('\u0305'))s.setAttribute('text-decoration','overline');e.appendChild(s)})}
/* arvP(svg, [[nome, prob, [[nome, prob],…]],…], {hl:[[i,j],…], fim:(i,j)=>texto}): árvore com dois níveis */
function arvP(svg,N,o){o=o||{};svg.innerHTML='';svg.setAttribute('viewBox','0 0 460 320');const g=S('g',{},svg),tot=N.reduce((s,n)=>s+n[2].length,0),H=300/tot,hl=(i,j)=>o.hl&&o.hl.some(q=>q[0]===i&&(j==null||q[1]===j)),tx=(x,y,t,c,a,sz)=>{const e=T(g,x,y,'','',{'text-anchor':a||'middle',style:'font-size:'+(sz||16)+'px;font-weight:600;fill:'+c});barraSup(e,t);return e};let k=0;
  const li=(a,b,c,e,cor,on)=>S('line',{x1:a,y1:b,x2:c,y2:e,style:'stroke:'+(on===false?'var(--line2,var(--muted))':cor)+';stroke-width:'+(on?3.2:2)+(on===false?';opacity:.45':'')},g);
  N.forEach((n,i)=>{const ys=n[2].map(()=>10+H*(k+++.5)),y=(ys[0]+ys[ys.length-1])/2,on=o.hl?hl(i):undefined;li(18,160,146,y,K.az,on);tx(78,(160+y)/2+(y<160?-10:y>160?20:-8),n[1],K.az);tx(166,y+6,n[0],'var(--ink)','middle',17);
    n[2].forEach((m,j)=>{const z=ys[j],w=o.hl?hl(i,j):undefined;li(188,y,316,z,K.lr,w);tx(250,(y+z)/2+(z<y?-9:z>y?19:-8),m[1],K.lr);tx(336,z+6,m[0],'var(--ink)','middle',17);if(o.fim)tx(364,z+6,o.fim(i,j),w===false?'var(--muted)':K.rx,'start',15)})});
  S('circle',{cx:18,cy:160,r:4.5,style:'fill:var(--ink)'},g);return g}

/* ======================================================================
   Gráficos definidos por nós: usados nos exercícios de leitura de gráficos
   ====================================================================== */
/* função suave que passa nos nós [[x,y],…] e tem extremos (ou patamares) exatamente nos nós */
const fSuave=N=>x=>{for(let i=0;i<N.length-1;i++){const[a,p]=N[i],[b,q]=N[i+1];if(x>=a-1e-9&&x<=b+1e-9)return p+(q-p)*(1-Math.cos(Math.PI*(x-a)/(b-a)))/2}return NaN};
/* linha poligonal pelos nós */
const fPoli=N=>x=>{for(let i=0;i<N.length-1;i++){const[a,p]=N[i],[b,q]=N[i+1];if(x>=a-1e-9&&x<=b+1e-9)return p+(q-p)*(x-a)/(b-a)}return NaN};
/* nós aleatórios que alternam subida e descida; m = número de nós */
function nosAl(m,x0,x1,y0,y1){for(let t=0;t<200;t++){const X=[];while(X.length<m){const x=entre(x0,x1);if(!X.includes(x))X.push(x)}X.sort((a,b)=>a-b);if(X.some((x,i)=>i&&x-X[i-1]<2))continue;const N=[[X[0],entre(y0,y1)]];let s=pick([1,-1]),ok=true;for(let i=1;i<m;i++){const L=[];for(let y=y0;y<=y1;y++)if((y-N[i-1][1])*s>=2)L.push(y);if(!L.length){ok=false;break}N.push([X[i],pick(L)]);s=-s}if(ok)return N}return[[-4,-2],[-1,3],[2,-1],[4,2]]}
/* desenha o gráfico com os extremos do domínio marcados (cheio ou aberto) */
function grafN(P,N,f,cor,ab,fe){P.fn(f,cor||K.tq,N[0][0],N[N.length-1][0],3);[[N[0],ab],[N[N.length-1],fe]].forEach(([p,c])=>c===false?P.oco(p,cor||K.tq,5):P.dot(p,cor||K.tq,5))}

/* número complexo a+bi em TeX (a e b inteiros ou frações) e nomes dos eixos do plano complexo */
const zT=(a,b)=>{/* a+bi com a,b inteiros ou Q */const A=toQ(a),B=toQ(b);if(qz(A)&&qz(B))return'0';if(qz(B))return qT(A);const u=qabs(B),c=qeq(u,Q(1))?'':qT(u);return(qz(A)?'':qT(A))+(B.n<0?'-':(qz(A)?'':'+'))+c+'i'};
const eixosC=P=>$$('text',P.svg).forEach(t=>{const c=t.textContent.trim();if(c==='x'){t.textContent='Re';t.setAttribute('text-anchor','end')}if(c==='y')t.textContent='Im'});

/* ---------- quadro branco: ecrã todo branco, para escrever no quadro sem desligar o projetor ----------
   Botão «Quadro branco» ou tecla Q. Volta ao mesmo diapositivo com Q, Esc, o apontador ou o botão do canto. */
(function(){
  const fs=document.getElementById('bFs');if(!fs)return;
  fs.insertAdjacentHTML('beforebegin','<button class="nbtn" id="bQuadro" aria-label="Quadro branco" title="Quadro branco (tecla Q)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v12H3zM8 21l4-5 4 5"/></svg><span class="lb">Quadro branco</span></button>');
  document.body.insertAdjacentHTML('beforeend','<div class="qbranco" id="qBranco" role="dialog" aria-modal="true" aria-label="Quadro branco" tabindex="-1" hidden><button type="button">Voltar aos slides (Q)</button></div>');
  const q=document.getElementById('qBranco'),bt=document.getElementById('bQuadro'),d=document;
  const fundo=['stage','idx'].map(i=>d.getElementById(i)).concat([...d.querySelectorAll('.topbar,.bottombar')]).filter(Boolean);
  const SAIR=['q','Q','Escape','Enter',' ','ArrowRight','ArrowLeft','ArrowDown','ArrowUp','PageDown','PageUp'];
  let antes=null,tempo=0,vigia=null,pus=false;
  /* o botão e o cursor só aparecem quando o rato se mexe */
  const mostrar=()=>{q.classList.add('ativo');clearTimeout(tempo);tempo=setTimeout(()=>q.classList.remove('ativo'),2500)};
  /* enquanto se escreve no quadro, o computador não apaga o ecrã */
  const acordado=async()=>{try{const v=await navigator.wakeLock.request('screen');if(q.hidden)v.release();else vigia=v}catch(_){}};
  function abrir(){
    antes=d.activeElement;q.hidden=false;fundo.forEach(e=>{e.inert=true});q.focus({preventScroll:true});mostrar();acordado();
    /* em ecrã inteiro também desaparecem os separadores do browser */
    pus=false;if(!d.fullscreenElement&&d.documentElement.requestFullscreen)d.documentElement.requestFullscreen().then(()=>{if(q.hidden)d.exitFullscreen().catch(()=>{});else pus=true}).catch(()=>{})}
  function fechar(){
    if(q.hidden)return;q.hidden=true;clearTimeout(tempo);fundo.forEach(e=>{e.inert=false});
    if(vigia){vigia.release().catch(()=>{});vigia=null}
    if(pus&&d.fullscreenElement)d.exitFullscreen().catch(()=>{});pus=false;
    if(antes&&antes!==bt&&antes!==d.body&&antes.focus)antes.focus({preventScroll:true});else if(d.activeElement)d.activeElement.blur()}
  bt.addEventListener('click',abrir);q.firstChild.addEventListener('click',fechar);
  ['pointermove','pointerdown'].forEach(k=>q.addEventListener(k,mostrar));
  d.addEventListener('fullscreenchange',()=>{if(!d.fullscreenElement)fechar()});
  d.addEventListener('visibilitychange',()=>{if(!d.hidden&&!q.hidden)acordado()});
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(q.hidden){if((e.key==='q'||e.key==='Q')&&!e.repeat&&!(e.target.closest&&e.target.closest('input:not([type=range]),textarea,select'))){e.preventDefault();e.stopPropagation();abrir()}return}
    e.stopPropagation();if(SAIR.includes(e.key)){e.preventDefault();if(!e.repeat)fechar()}},true);
})();


/* ---------- arranque: chamar no fim do script de cada baralho ---------- */
function start(){colaDOM($('#stage')||document.body);desenharFigs(document);buildIdx();buildSecs();bindSegs();
  slides.forEach(s=>{const k=s.dataset.w;if(k&&W[k]){try{W[k].init(s)}catch(e){console.error('widget '+k,e)}}else if(k)console.error('widget em falta: '+k)});
  setStudy(study);const i0=idxOf(location.hash.slice(1));go(i0>=0?i0:0,'start');
  setTimeout(()=>{const l=$('#loading');if(l)l.classList.add('off')},9000);
  mjReady().then(()=>{fixWide(document);if(slides[cur])ajustar(slides[cur])});
  let rzT=0;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{fixWide(document);if(slides[cur])ajustar(slides[cur])},200)})}

