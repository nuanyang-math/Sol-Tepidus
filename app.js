'use strict';
const find = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const items = find('#items'), player = find('#player'), stage = find('#stage');
const entries = all('.entry'), search = find('#q');
const catalog = new Map(entries.filter(el=>el.dataset.kind==='game').map(el=>[el.dataset.id,el]));
let filter = 'all', mode = 'grid', selected = '', noteTimer, lastAnchor;
const native = ['sigil','seam','ant'];
function render() {
  const q = search.value.trim().toLowerCase();
  let count = 0;
  for(const el of entries) {
    el.hidden = (filter !== 'all' && el.dataset.kind !== filter) ||
      !(el.innerTextForSearch ??= (el.dataset.id+' '+el.textContent).toLowerCase()).includes(q);
    if(!el.hidden) count++;
  }
  items.className = mode + (filter==='game' || q ? ' filtered':'') + (filter==='site' ? ' sites':'');
  find('#empty').hidden = count>0;
  all('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===filter));
  all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===mode));
}
all('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
all('[data-view]').forEach(b=>b.onclick=()=>{mode=b.dataset.view;render()});
search.oninput=render;
find('#empty button').onclick=()=>{search.value='';filter='all';render()};
// A single catalog drives the archive, gallery and direct game links.
if(matchMedia('(pointer:coarse)').matches)find('nav .xhs').href='https://xhslink.cn/o/6fejQWcufd5';
const details = {
 sigil:['SIGIL','#19dacf','法术构筑','键盘 / 鼠标',81],
 atlas:['MATH ATLAS','#82b4ff','互动数学','小学至本科',80],
 club:['RECESS CLUB','#ffae63','逻辑推理','触屏 / 鼠标',73],
 night:['NIGHT SHIFT','#f9ab46','模拟经营','触屏 / 鼠标',86],
 popcorn:['POPCORN','#ffca38','增量休闲','触屏 / 鼠标',80],
 tide:['TIDAL BALANCE','#81d5e9','物理解谜','触屏 / 鼠标',76],
 store:['OPEN SHOP','#8ae5ae','空间规划','触屏 / 鼠标',80],
 forge:['FORGE','#ff843f','武器锻造','触屏 / 鼠标',80],
 inn:['SNOW INN','#afcfff','模拟经营','触屏 / 鼠标',80],
 problab:['PROBABILITY LAB','#bd9bff','互动数学','触屏 / 鼠标',82],
 erase:['ERASE IT ALL','#ff6265','增量休闲','触屏 / 鼠标',83],
 ant:['ANT STEP','#68debd','空间解谜','鼠标',81],
 seam:['SEAM','#ffa15b','几何解谜','鼠标',82],
 symgen:['SYM GEN','#75d8bf','心理科普','前沿综述',83]
};
let pool=entries, active=entries[0], toastTimer;
const el=id=>document.getElementById(id);
const iconOf=name=>'<svg aria-hidden="true" class="ico"><use href="#i-'+name+'"/></svg>';
const hasIcon=id=>['club','night','popcorn','erase','store','forge','inn','tide'].includes(id);
const n2=num=>String(num).padStart(2,'0');
const textOf=(id,s)=>{el(id).textContent=s};
const imageOf=card=>card.querySelector('.poster img').getAttribute('src');
function linked(a,source) {
  a.setAttribute('href',source.getAttribute('href'));
  if(source.target){a.target='_blank';a.rel='noopener'}
  else {a.removeAttribute('target');a.removeAttribute('rel')}
}
function strip(){
  const r=el('rail');
  r.replaceChildren(...pool.map((card,i)=>{
    const b=document.createElement('button'), pic=document.createElement('img');
    const key=card.dataset.id,title=card.querySelector('h2').textContent;
    b.title=title;b.setAttribute('aria-label','查看'+title);b.className='frame';
    pic.alt='';pic.src=key==='sigil'?'depths.webp':hasIcon(key)?key+'.webp':imageOf(card);
    pic.style.objectPosition=key==='sigil'?'50% 76%':details[key][4]+'% 50%';
    b.append(pic);b.onclick=()=>selectWork(card,true);
    b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))selectWork(card,true)});
    return b;
  }));
  r.classList.toggle('short',pool.length<5);
}
function centerRail(index,smooth){
  const rail=el('rail'),b=rail.children[index];if(!b)return;
  const x=b.offsetLeft+(b.offsetWidth-rail.clientWidth)/2;
  if (smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches)rail.scrollTo({left:x,behavior:'smooth'});
  else rail.scrollLeft=x;
}
function selectWork(card,animate=false){
  if(!card)return;
  const id=card.dataset.id;
  const [word,accent,genre,control,focal]=details[id];
  const isSite=card.dataset.kind==='site', title=card.querySelector('h2').textContent;
  const ix=pool.indexOf(card), home=el('home');
  const link=card.querySelector('.poster');
  if(animate&&active!==card&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    el('art').animate([{opacity:.35,translate:'-2% 0'},{opacity:1,translate:'0 0'}],{duration:275,easing:'ease-out'});
    find('.dossier').animate([{opacity:.5,translate:'14px 0'},{opacity:1,translate:'0 0'}],{duration:210,easing:'ease-out'});
  }
  active=card;
  home.style.setProperty('--tone',accent);home.dataset.current=id;
  Array.from(el('rail').children).forEach((b,j)=>b.setAttribute('aria-pressed',ix===j));
  centerRail(ix,animate);
  const artSource=id==='sigil'?'depths.webp':imageOf(card);
  home.style.setProperty('--cover','url("'+artSource+'")');
  home.style.setProperty('--focal',({club:100,forge:99,tide:92,store:96,erase:96,ant:97,seam:100,symgen:92,problab:100,popcorn:96,inn:95,night:92}[id]||focal)+'%');
  linked(el('art'),link);el('art').setAttribute('aria-label',link.getAttribute('aria-label'));
  textOf('number',n2(ix+1));textOf('total',n2(pool.length));
  textOf('code',word);textOf('filmword',word);textOf('filmname',title);
  textOf('word',word);textOf('title',title);el('title').classList.toggle('long',title.length>=7);
  el('kindMark').innerHTML=iconOf(isSite?'globe':'pad');
  textOf('category',isSite?(id==='symgen'?'协作网站':'个人网站'):'独立游戏');
  textOf('genre',genre);textOf('control',control);textOf('accessLabel',isSite?(id==='symgen'?'负责':'学段'):'操作');
  textOf('phrase',card.querySelector('.description').textContent);
  const crest=el('crest');
  crest.replaceChildren();
  if(id==='sigil'){
    const seal=new Image();seal.alt='';seal.src='rune.webp';crest.append(seal);
  }else if(hasIcon(id)){
    const seal=new Image();seal.alt='';seal.src=id+'.webp';crest.append(seal);
  }else {
    crest.innerHTML=iconOf(isSite?'globe':'pad');
  }
  const actions=el('actions');
  const enter=document.createElement('a');
  enter.className='launch';linked(enter,link);
  enter.innerHTML='<span>'+iconOf(isSite?'arrow':'play')+(isSite?'访问网站':'开始游戏')+(id==='sigil'?'<small>149 MB</small>':'')+'</span>'+iconOf('start');
  actions.replaceChildren(enter,...Array.from(card.querySelectorAll('.extra a')).map(a=>a.cloneNode(true)));
  if(actions.children.length===1){
    const copy=document.createElement('button');
    copy.className='more';copy.innerHTML='复制链接'+iconOf('link');copy.onclick=copyWork;
    actions.append(copy);
  }
}
function switchScope(scope){
  pool=entries.filter(card=>scope==='all'||card.dataset.kind===scope);
  all('[data-scope]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scope===scope));
  strip();selectWork(pool.includes(active)?active:pool[0],true);
}
function cycle(by){selectWork(pool[(pool.indexOf(active)+by+pool.length)%pool.length],true)}
function shelf(on){
  document.querySelector('footer').hidden=!on;
  el('shelf').hidden=!on;
  el('focus').hidden=on;
  document.documentElement.classList.toggle('browsing',on);
  window.scrollTo(0,0);
  if(on){
    filter='all';mode='grid';search.value='';render();
    el('back').focus({preventScroll:true});
  }else{
    el('openShelf').focus({preventScroll:true});
    centerRail(pool.indexOf(active),false);
  }
}
async function copyWork(){
  const url=el('art').href;
  try{await navigator.clipboard.writeText(url)}
  catch{return window.prompt('复制作品链接',url)}
  let t=el('pop');
  if(!t){t=document.createElement('div');t.id='pop';t.setAttribute('role','status');el('focus').append(t)}
  t.hidden=false;t.textContent='作品链接已复制';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,1800);
}
el('share').onclick=copyWork;
el('previous').onclick=()=>cycle(-1);el('next').onclick=()=>cycle(1);
el('openShelf').onclick=()=>shelf(true);el('back').onclick=()=>shelf(false);
all('[data-scope]').forEach(b=>b.onclick=()=>switchScope(b.dataset.scope));
document.addEventListener('keydown',e=>{
  if(!player.hidden||e.ctrlKey||e.metaKey||e.altKey||e.target===search)return;
  if(!el('shelf').hidden){if(e.key==='Escape')shelf(false);return}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();cycle(e.key==='ArrowRight'?1:-1);
    if(e.target.closest('#rail'))el('rail').children[pool.indexOf(active)].focus({preventScroll:true});
  }
});
el('rail').addEventListener('wheel',e=>{
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&el('rail').scrollWidth>el('rail').clientWidth){
    e.preventDefault();el('rail').scrollLeft+=e.deltaY;
  }
},{passive:false});
let startTouch=null, skipClick=false;
el('art').addEventListener('touchstart',e=>{startTouch=e.touches[0];skipClick=false},{passive:true});
el('art').addEventListener('touchend',e=>{
  if(!startTouch)return;
  const a=e.changedTouches[0],dx=a.clientX-startTouch.clientX,dy=a.clientY-startTouch.clientY;
  if(Math.abs(dx)>40&&Math.abs(dx)>1.5*Math.abs(dy)){skipClick=true;cycle(dx<0?1:-1)}
  startTouch=null;
},{passive:true});
el('art').addEventListener('click',e=>{if(skipClick){e.preventDefault();e.stopPropagation();skipClick=false}});
window.addEventListener('resize',()=>centerRail(pool.indexOf(active),false));
switchScope('all');

const originalTitle=document.title;
const theme=find('meta[name="theme-color"]');
const libraryURL=location.pathname;
function route() {
  document.documentElement.classList.toggle('playing',catalog.has(new URL(location.href).searchParams.get('play')));
  const id = new URL(location.href).searchParams.get('play');
  const card = catalog.get(id);
  if(!card) {
    stage.replaceChildren();
    player.hidden=true;
    find('#home').hidden=false;
    document.title=originalTitle;
    theme.content='#0c0c0d';
    if (selected && lastAnchor) {
      lastAnchor.focus({preventScroll:true});
      window.scrollTo(0, history.state?.top||0);
    }
    selected='';
    return;
  }
  if (selected===id) return;
  selected=id;
  const title=card.querySelector('h2').textContent;
  document.title=title+' · Sol-Tepidus';
  theme.content='#1c1c1f';
  find('#home').hidden=true;
  player.hidden=false;
  find('#message').hidden=true;
  find('#now').textContent=title;
  const frame=document.createElement('iframe');
  frame.title=title;
  frame.allow='autoplay; fullscreen; gamepad';
  frame.src='run.html?game='+id;
  stage.className=native.includes(id)?'':'portrait';
  stage.replaceChildren(frame);
  frame.focus();
}
find('#home').addEventListener('click',event=>{
  const link=event.target.closest('a[href^="?play="]');
  if(!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button!==0) return;
  event.preventDefault();
  lastAnchor=link;
  history.replaceState({top:scrollY},'',location.href);
  history.pushState({fromCatalog:true},'',link.href);
  route();
});
function closeGame() {
  if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  if(history.state?.fromCatalog) history.back();
  else {history.replaceState(null,'',libraryURL); route()}
}
find('#return').onclick=e=>{e.preventDefault();closeGame()};
window.addEventListener('message',e=>{
  if(e.origin!==location.origin || e.source!==stage.firstElementChild?.contentWindow || e.data?.key!==selected) return;
  if(e.data.type==='SolQuit')closeGame();
  if(e.data.type==='SolReady')stage.firstElementChild?.focus();
});
window.addEventListener('popstate',route);
function note(msg,ms=2400) {
  const el=find('#message');
  el.textContent=msg;
  el.hidden=false;
  clearTimeout(noteTimer);
  noteTimer=setTimeout(()=>el.hidden=true,ms);
}
find('#copy').onclick=async()=>{
  try {await navigator.clipboard.writeText(location.href);note('游戏链接已复制')}
  catch {note(location.href,7000)}
};
if(!document.fullscreenEnabled)find('#full').hidden=true;
find('#full').onclick=async()=>{
  try{await stage.requestFullscreen();stage.firstElementChild?.focus()}
  catch{note('当前浏览器不支持全屏')}
};
document.addEventListener('fullscreenchange',()=>{stage.firstElementChild?.focus()});
route();
