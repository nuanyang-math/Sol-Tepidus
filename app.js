'use strict';
const find = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const items = find('#items'), player = find('#player'), stage = find('#stage');
const entries = all('#items .entry'), search = find('#q');
const catalog = new Map(entries.filter(c=>!c.dataset.status).map(el=>[el.dataset.id,el]));
let filter = 'major', mode = 'grid', selected = '', noteTimer, lastAnchor;
const native = ['sigil','tarot'];
function render() {
  const q = search.value.trim().toLowerCase();
  let count = 0;
  for(const el of entries) {
    el.hidden = el.dataset.kind !== filter ||
      !(el.innerTextForSearch ??= (el.dataset.id+' '+el.textContent).toLowerCase()).includes(q);
    if(!el.hidden) count++;
  }
  items.className = mode + (filter==='mini' ? ' filtered':'');
  find('#empty').hidden = count>0;
  all('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===filter));
  all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===mode));
}
all('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
all('[data-view]').forEach(b=>b.onclick=()=>{mode=b.dataset.view;render()});
search.oninput=render;
find('#empty button').onclick=()=>{search.value='';render()};
// A single catalog drives the archive, gallery and direct game links.
if(matchMedia('(pointer:coarse)').matches)find('nav .xhs').href='https://xhslink.cn/o/6fejQWcufd5';
const details = {
 sigil:['SIGIL','#19dacf','法术构筑','键盘 / 鼠标',81],
 tarot:['GOLDEN DAWN','#f2c376','塔罗构筑','键盘 / 鼠标',77],
 economy:['ROOT：//WORLD','#3ce6cf','经济策略','开发中',49],
 club:['RECESS CLUB','#ffae63','逻辑推理','触屏 / 鼠标',73],
 night:['NIGHT SHIFT','#f9ab46','模拟经营','触屏 / 鼠标',86],
 popcorn:['POPCORN','#ffca38','增量休闲','触屏 / 鼠标',80],
 tide:['TIDAL BALANCE','#81d5e9','物理解谜','触屏 / 鼠标',76],
 store:['OPEN SHOP','#8ae5ae','空间规划','触屏 / 鼠标',80],
 forge:['FORGE','#ff843f','武器锻造','触屏 / 鼠标',80],
 inn:['SNOW INN','#afcfff','模拟经营','触屏 / 鼠标',80],
 problab:['PROBABILITY LAB','#bd9bff','互动数学','触屏 / 鼠标',82],
 erase:['ERASE IT ALL','#ff6265','增量休闲','触屏 / 鼠标',83]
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
const badgeOf=card=>{
  const key=card.dataset.id;
  return key==='sigil'?'sigil-icon.webp?v=studio':hasIcon(key)?key+'.webp?v=studio':imageOf(card);
};
function strip(){
  const r=el('rail');
  r.replaceChildren(...pool.map((card,i)=>{
    const b=document.createElement('button'), pic=document.createElement('img');
    const key=card.dataset.id,title=card.querySelector('h2').textContent;
    b.title=title;b.dataset.key=key;b.setAttribute('aria-label','查看'+title);b.className='frame';
    pic.alt='';pic.src=badgeOf(card);
    if(!hasIcon(key)&&key!=='sigil')pic.style.objectPosition=details[key][4]+'% 50%';
    if(card.dataset.kind==='major'){const label=document.createElement('span');label.textContent=key==='economy'?'ROOT：//WORLD':title.split(' · ')[0];b.append(label)}
    b.append(pic);b.onclick=()=>selectWork(card,true);
    b.addEventListener('focus',()=>{if(b.matches(':focus-visible')&&active!==card)selectWork(card,true)});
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
  const title=card.querySelector('h2').textContent;
  const ix=pool.indexOf(card), home=el('home');
  const link=card.querySelector('.poster');
  if(animate&&active!==card&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    el('art').animate([{opacity:.35,translate:'-2% 0'},{opacity:1,translate:'0 0'}],{duration:275,easing:'ease-out'});
    find('.dossier').animate([{opacity:.5,translate:'14px 0'},{opacity:1,translate:'0 0'}],{duration:210,easing:'ease-out'});
  }
  active=card;
  if(view==='library'&&animate){
    const prefix=card.dataset.kind==='mini'?'#mini':'#library';
    const hash=ix===0?prefix:prefix+'/'+id;
    if(location.hash!==hash)history.replaceState(history.state,'',location.pathname+hash);
  }
  home.style.setProperty('--tone',accent);home.dataset.current=id;
  Array.from(el('rail').children).forEach((b,j)=>b.setAttribute('aria-pressed',ix===j));
  centerRail(ix,animate);
  const artSource=id==='sigil'?'depths.webp':imageOf(card);
  home.style.setProperty('--cover','url("'+artSource+'")');
  home.style.setProperty('--focal',({club:100,forge:99,tide:92,store:96,erase:96,tarot:100,economy:50,problab:100,popcorn:96,inn:95,night:92}[id]||focal)+'%');
  linked(el('art'),link);el('art').setAttribute('aria-label',link.getAttribute('aria-label'));
  textOf('number',n2(ix+1));textOf('total',n2(pool.length));
  all('.filmCode').forEach(e=>e.textContent=word);textOf('filmword',word);textOf('filmname',card.dataset.status?'暂定名 · 开发中':title);
  textOf('word',card.dataset.status?'IN DEVELOPMENT':word);textOf('title',title);el('title').classList.toggle('long',title.length>=7);
  el('kindMark').innerHTML=iconOf('pad');
  textOf('category',card.dataset.status?'暂定名 · 开发中':card.dataset.kind==='major'?'中大型游戏':'小游戏');
  textOf('genre',genre);textOf('control',card.dataset.status?'Unity':control);textOf('accessLabel',card.dataset.status?'引擎':'操作');
  textOf('phrase',card.querySelector('.description').textContent);
  const crest=el('crest');
  const seal=new Image();seal.alt='';seal.src=badgeOf(card);
  if(id==='tarot'||id==='problab')seal.style.objectPosition=focal+'% center';
  const expand=document.createElement('span');expand.innerHTML=iconOf('wide');
  crest.replaceChildren(seal,expand);
  crest.setAttribute('aria-label','放大《'+title+'》封面');
  const actions=el('actions');
  const enter=document.createElement('a');
  enter.className='launch';linked(enter,link);
  enter.innerHTML='<span>'+(card.dataset.status?iconOf('wide')+'查看开发画面':iconOf('play')+(id==='tarot'?'网页试玩':'开始游戏'))+(id==='sigil'?'<small>149 MB</small>':id==='tarot'?'<small>103 MB</small>':'')+'</span>'+iconOf('start');
  actions.replaceChildren(enter,...Array.from(card.querySelectorAll('.extra a')).map(a=>a.cloneNode(true)));
  if(id==='tarot'){
    const screen=document.createElement('button');
    screen.className='more';screen.innerHTML='实机画面'+iconOf('wide');screen.onclick=()=>showPicture(card,1);
    actions.append(screen);
  }else if(actions.children.length===1){
    const copy=document.createElement('button');
    copy.className='more';copy.innerHTML='复制链接'+iconOf('link');copy.onclick=copyWork;
    actions.append(copy);
  }
}
function switchScope(scope){
  pool=entries.filter(card=>card.dataset.kind===scope);
  all('[data-scope]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scope===scope));
  strip();selectWork(pool.includes(active)?active:pool[0],true);
}
function cycle(by){selectWork(pool[(pool.indexOf(active)+by+pool.length)%pool.length],true)}
async function copyWork(){
  const url=el('art').href;
  try{await navigator.clipboard.writeText(url)}
  catch{return window.prompt('复制作品链接',url)}
  let t=el('pop');
  if(!t){t=document.createElement('div');t.id='pop';t.setAttribute('role','status');el('focus').append(t)}
  t.hidden=false;t.textContent='作品链接已复制';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,1800);
}
const games=entries.filter(card=>card.dataset.kind==='major');
const getByKey=id=>entries.find(c=>c.dataset.id===id);
const landing=el('landing'), picture=el('picture');
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// Respect the OS default until the visitor chooses a setting.
const motionButton=el('motionButton');
let preference='';
try{preference=localStorage.getItem('st-motion')||''}catch{}
function syncMotion(){
  const paused=preference?preference==='pause':reduced.matches;
  root.classList.toggle('motionOff',paused);
  root.classList.toggle('motionOn',!paused);
  motionButton.title=paused?'开启背景滚动':'暂停背景滚动';
  motionButton.setAttribute('aria-label',motionButton.title);
}
motionButton.onclick=()=>{
  preference=root.classList.contains('motionOff')?'play':'pause';
  try{localStorage.setItem('st-motion',preference)}catch{}
  syncMotion();
};
reduced.addEventListener?.('change',syncMotion);
syncMotion();
const homeTitle=document.title, theme=find('meta[name="theme-color"]');
const titleOf=card=>card.querySelector('h2').textContent;
const isPlainClick=e=>e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey;
let preview=0, page=0, view='';
const records=all('.historyTable tbody');
function showRecords(index){
  page=(index+records.length)%records.length;
  records.forEach((body,i)=>body.hidden=i!==page);
  textOf('recordPage',(page+1)+' / '+records.length);
}
el('nextPage').onclick=()=>showRecords(page+1);
el('priorPage').onclick=()=>showRecords(page-1);

function setPreview(index){
  preview=(index+games.length)%games.length;
  const game=games[preview],title=titleOf(game);
  const target='#library/'+game.dataset.id;
  textOf('showName',title);
  textOf('currentCount',n2(preview+1));
  textOf('gameCount',n2(games.length));
  el('coverLogo').hidden=game.dataset.id!=='tarot';
  el('inProgress').hidden=!game.dataset.status;
  el('enterLibrary').href=preview===0?'#library':target;
  el('showName').href=target;
  el('displayLink').href=target;
  el('displayLink').setAttribute('aria-label','查看《'+title+'》的游戏档案');
  const img=el('keyArt');
  img.alt=title;
  if(img.getAttribute('src')!==imageOf(game))img.src=imageOf(game);
  find('.viewer').style.setProperty('--lamp',details[game.dataset.id][1]);
}
const artSets={
  sigil:[['sigil-explore.webp','探索'],['sigil-boss.webp','战斗']],
  tarot:[['tarot-table.webp','牌桌'],['tarot-ritual.webp','仪式']],
  economy:[['economy-map.webp','区域变化'],['economy-story.webp','剧本选择']]
};
let slides=[],slide=0,subject;
function setArt(index){
  slide=(index+slides.length)%slides.length;
  const [src,caption]=slides[slide],image=el('largeArt'),title=titleOf(subject);
  image.src=src;
  image.alt=title+' · '+caption;
  el('largeLogo').hidden=subject.dataset.id!=='tarot'||slide!==0;
  el('picTurns').hidden=slides.length<2;
  textOf('pictureTitle',title+(slides.length>1?' / '+caption:''));
  textOf('picIndex',n2(slide+1)+' / '+n2(slides.length));
}
function showPicture(card,index=0){
  subject=card;
  slides=[[imageOf(card),card.dataset.status?'世界地图':'封面'],...(artSets[card.dataset.id]||[])];
  setArt(index);
  picture.showModal();
}
el('prevArt').onclick=()=>setArt(slide-1);
el('nextArt').onclick=()=>setArt(slide+1);
picture.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();setArt(slide+(e.key==='ArrowRight'?1:-1));
  }
});
swipe(find('.largeFrame'),by=>setArt(slide+by));

el('turnLeft').onclick=()=>setPreview(preview-1);
el('turnRight').onclick=()=>setPreview(preview+1);
el('viewBig').onclick=()=>showPicture(games[preview]);
el('crest').onclick=()=>showPicture(active);
el('dismiss').onclick=()=>picture.close();
picture.onclick=e=>{if(e.target===picture)picture.close()};
el('share').onclick=copyWork;
el('previous').onclick=()=>cycle(-1);el('next').onclick=()=>cycle(1);
all('[data-scope]').forEach(b=>b.onclick=()=>{
  if(active.dataset.kind!==b.dataset.scope)navigate(b.dataset.scope==='major'?'#library':'#mini');
});
document.addEventListener('keydown',e=>{
  if(!player.hidden||e.ctrlKey||e.metaKey||e.altKey||e.target===search||picture.open)return;
  if(!el('shelf').hidden){if(e.key==='Escape')closeShelf();return}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    const by=e.key==='ArrowRight'?1:-1;
    e.preventDefault();
    if(!landing.hidden){
      if(e.target.closest('#profile')||el('profile').getBoundingClientRect().top<innerHeight*.5)showRecords(page+by);
      else setPreview(preview+by);
      return;
    }
    cycle(by);
    if(e.target.closest('#rail'))el('rail').children[pool.indexOf(active)].focus({preventScroll:true});
  }
});
el('rail').addEventListener('wheel',e=>{
  const r=el('rail');
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&r.scrollWidth>r.clientWidth){
    e.preventDefault();r.scrollLeft+=e.deltaY;
  }
},{passive:false});
function swipe(node,turn){
  let start=null,suppress=false;
  node.addEventListener('touchstart',e=>{
    start=e.touches.length===1?e.touches[0]:null;
    suppress=false;
  },{passive:true});
  node.addEventListener('touchcancel',()=>{start=null},{passive:true});
  node.addEventListener('touchend',e=>{
    if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
    if(Math.abs(dx)>40&&Math.abs(dx)>1.5*Math.abs(dy)){suppress=true;turn(dx<0?1:-1)}
    start=null;
  },{passive:true});
  node.addEventListener('click',e=>{
    if(suppress&&e.detail){e.preventDefault();e.stopPropagation()}
    suppress=false;
  });
}
swipe(el('art'),cycle);
swipe(el('displayLink'),by=>setPreview(preview+by));
swipe(find('.historyTable'),by=>showRecords(page+by));
window.addEventListener('resize',()=>{if(view==='library')centerRail(pool.indexOf(active),false)});
if('scrollRestoration' in history)history.scrollRestoration='manual';

function navigate(target,extra={}){
  history.replaceState({...history.state,top:scrollY},'',location.href);
  history.pushState(extra,'',target);
  route();
}
el('openShelf').onclick=()=>navigate('#works/'+active.dataset.kind,{fromLibrary:true});
function closeShelf(){
  if(history.state?.fromLibrary)history.back();
  else navigate(filter==='mini'?'#mini':'#library');
}
el('back').onclick=closeShelf;
function route(returning=false){
  if(picture.open)picture.close();
  const url=new URL(location.href),id=url.searchParams.get('play'),card=catalog.get(id);
  const previous=view;
  const remembered=returning?history.state?.top:undefined;
  if(id!==null&&!card){
    url.searchParams.delete('play');url.hash='#library';
    history.replaceState(null,'',url);
  }
  const section=url.hash.split('/')[0],wanted=url.hash.split('/')[1];
  view=card?'game':section==='#works'?'works':(section==='#library'||section==='#mini')?'library':'home';
  const isHome=view==='home',isShelf=view==='works',isPlay=view==='game';
  root.classList.toggle('playing',isPlay);
  root.classList.toggle('lobbyMode',isHome);
  root.classList.toggle('browsing',isShelf);
  el('home').classList.toggle('onLanding',isHome);
  el('home').hidden=isPlay;
  player.hidden=!isPlay;
  landing.hidden=!isHome;
  el('focus').hidden=view!=='library';
  el('shelf').hidden=find('footer').hidden=!isShelf;
  textOf('brandName',isHome?'个人主页':'返回主页');
  find('.brand').setAttribute('aria-label',isHome?'Sol-Tepidus 个人主页':'返回个人主页');
  theme.content=isPlay?'#1c1c1f':'#0c0c0d';
  if(isPlay){
    if(selected===id)return;
    selected=id;
    const title=titleOf(card);
    document.title=title+' · Sol-Tepidus';
    el('message').hidden=true;
    el('return').href=location.pathname+(card.dataset.kind==='major'?'#library/':'#mini/')+id;
    textOf('now',title);
    const frame=document.createElement('iframe');
    frame.title=title;
    frame.allow='autoplay; fullscreen; gamepad';
    frame.src='run.html?game='+id+'&v=studio';
    stage.className=native.includes(id)?'':'portrait';
    stage.replaceChildren(frame);
    frame.focus();
    return;
  }
  if(selected){stage.replaceChildren();selected=''}
  if(isHome){
    document.title=homeTitle;
    if(previous!=='home')setPreview(preview);
    const sectionNode=el(section==='#profile'?'profile':section==='#sites'?'sites':'top');
    if(previous&&remembered===undefined){
      if(sectionNode!==el('top'))sectionNode.focus({preventScroll:true});
      else find('.brand').focus({preventScroll:true});
    }
    window.scrollTo({top:remembered??(sectionNode.getBoundingClientRect().top+scrollY),behavior:!reduced.matches&&previous==='home'&&!returning?'smooth':'instant'});
    return;
  }
  if(isShelf){
    document.title='作品一览 · Sol-Tepidus';
    if(previous!=='game'||!lastAnchor){filter=wanted==='mini'?'mini':'major';mode='grid';search.value='';render()}
    el('back').focus({preventScroll:true});
  }else{
    document.title='游戏库 · Sol-Tepidus';
    const scope=section==='#mini'?'mini':'major';
    const preference=getByKey(wanted);
    if(!el('rail').childElementCount||previous==='home'||previous==='library'||scope!==active.dataset.kind){
      active=(preference?.dataset.kind===scope?preference:null)||entries.find(c=>c.dataset.kind===scope);
      switchScope(scope);
    }
    centerRail(pool.indexOf(active),false);
    if(previous==='works')el('openShelf').focus({preventScroll:true});
    else if(previous==='home'||previous==='library')el('rail').children[pool.indexOf(active)]?.focus({preventScroll:true});
  }
  if(previous==='game'&&lastAnchor&&lastAnchor.isConnected)lastAnchor.focus({preventScroll:true});
  window.scrollTo(0,remembered??0);
}
el('home').addEventListener('click',event=>{
  const link=event.target.closest('a[href^="?play="],a[href^="#"]');
  if(!link||!isPlainClick(event)||event.defaultPrevented)return;
  event.preventDefault();
  if(link.hash==='#library/economy'&&view!=='home'&&link.closest('#art,#actions,.entry')){
    showPicture(getByKey('economy'));return;
  }
  if(link.getAttribute('href').startsWith('?play=')){
    lastAnchor=link;
    navigate(link.href,{fromCatalog:true});
  }else if(link.hash==='#top'&&view==='home'&&!location.hash){
    window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
  }else navigate(link.hash==='#top'?location.pathname:location.pathname+link.hash);
});
function closeGame(){
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  if(history.state?.fromCatalog)history.back();
  else {history.replaceState(null,'',el('return').href);route()}
}
el('return').onclick=e=>{if(isPlainClick(e)){e.preventDefault();closeGame()}};

window.addEventListener('message',e=>{
  if(e.origin!==location.origin || e.source!==stage.firstElementChild?.contentWindow || e.data?.key!==selected) return;
  if(e.data.type==='SolQuit')closeGame();
  if(e.data.type==='SolReady')stage.firstElementChild?.focus();
});
window.addEventListener('popstate',()=>route(true));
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
