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
const originalTitle=document.title;
const theme=find('meta[name="theme-color"]');
const libraryURL=location.pathname;
function route() {
  const id = new URL(location.href).searchParams.get('play');
  const card = catalog.get(id);
  if(!card) {
    stage.replaceChildren();
    player.hidden=true;
    find('#home').hidden=false;
    document.title=originalTitle;
    theme.content='#f8f8f6';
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
items.addEventListener('click',event=>{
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
