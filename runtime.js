// Each package is retrieved only when its game is launched.
(async function () {
  'use strict';
  const query = new URLSearchParams(location.search);
  const key = query.get('game');
  const data = window.packs;
  const native = key==='sigil';
  const text = document.getElementById('message');
  const note = document.getElementById('note');
  const bar = document.getElementById('progress');
  const wait = document.getElementById('wait');
  const canvas = document.querySelector('canvas');
  const fail = e => {
    console.error(e);
    text.textContent='游戏未能启动';
    note.textContent=e?.message || String(e);
    bar.hidden=true;
    wait.querySelector('button').hidden=false;
    wait.querySelector('a').hidden=false;
  };
  if(!Object.hasOwn(data,key) || key==='godot') {
    text.textContent='这个游戏链接已经失效';
    bar.hidden=true;
    wait.querySelector('a').hidden=false;
    return;
  }
  const decoder = new TextDecoder();
  const parts = native ? [...data.godot,...data[key]] : data[key];
  const size = parts.reduce((n,p)=>n+p[1],0);
  const bytes={};
  const mb = n => (n/1048576).toFixed(1);
  const get = window.fetch.bind(window);
  function update(name, value) {
    bytes[name]=value;
    const sum = Object.values(bytes).reduce((a,b)=>a+b,0);
    bar.max = size; bar.value = sum;
    note.textContent=mb(sum)+' / '+mb(size)+' MB';
    text.textContent = sum >= size ? '正在加载场景' : '正在读取游戏';
  }
  async function getPart([name,packed,len], dest, at) {
    let last;
    for (let attempt=0;attempt<3;attempt++) {
      try {
        const response=await get(name);
        if (!response.ok) throw Error('资源下载失败 '+response.status);
        let count=0, pos=at;
        const input=response.body.pipeThrough(new TransformStream({
          transform(chunk,output) {count+=chunk.length; update(name,count);output.enqueue(chunk);}
        })).pipeThrough(new DecompressionStream('gzip')).getReader();
        for (;;) {
          const {done,value}=await input.read();
          if (done) break;
          dest.set(value,pos);pos+=value.length;
        }
        if(pos!==at+len)throw Error('游戏文件不完整');
        return;
      } catch(err){last=err;update(name,0)}
    }
    throw last;
  }
  async function unpack(list) {
    const output = new Uint8Array(list.reduce((n,p)=>n+p[2],0));
    let i=0, offset=0;
    async function next() {
      while(i<list.length) {
        const part=list[i++], start=offset;
        offset+=part[2];
        await getPart(part,output,start);
      }
    }
    await Promise.all(Array.from({length:Math.min(4,list.length)},next));
    return output;
  }
  function submitReady() {window.parent.postMessage({type:'SolReady',key},location.origin)}
  function script(src) {
    return new Promise((resolve,reject)=>{
      const el=document.createElement('script');
      el.onload=resolve; el.onerror=()=>reject(Error('未能加载引擎'));
      el.src=src;document.head.append(el);
    });
  }
  async function goldenDawn(){
    if(!window.WebAssembly||!window.WebGL2RenderingContext)throw Error('《塔罗》需要 WebGL 2 和 WebAssembly。请使用电脑浏览器打开。');
    canvas.style.cssText='width:100%;height:100%;display:block;touch-action:none';
    wait.style.zIndex='2';
    const heading='《塔罗 · 黄金黎明》';
    const load=unpack(data.tarot.filter(p=>p[0].startsWith('tarot-d')));
    const code=unpack(data.tarot.filter(p=>p[0].startsWith('tarot-w')));
    const [dataUrl,codeUrl]=await Promise.all([
      load.then(a=>URL.createObjectURL(new Blob([a],{type:'application/octet-stream'}))),
      code.then(a=>URL.createObjectURL(new Blob([a],{type:'application/wasm'}))),
      script('dawn.loader.js')
    ]);
    try{
      const config={
        dataUrl,codeUrl,frameworkUrl:'dawn.framework.js',streamingAssetsUrl:'StreamingAssets',
        productName:'Golden Dawn',companyName:'Sol-Tepidus',productVersion:'3.0.0',
        devicePixelRatio:Math.max(.7,Math.min(2,window.devicePixelRatio,2000/Math.max(1,innerWidth))),
        showBanner:(message,level)=>{if(level==='error')fail(Error(message));else console.warn(message)}
      };
      await createUnityInstance(canvas,config,progress=>{
        bar.max=100;bar.value=100*progress;text.textContent='正在布置牌桌';
        note.textContent=heading+'  ·  '+Math.floor(progress*100)+'%';
      });
      wait.remove();canvas.focus();submitReady();
    }finally{
      URL.revokeObjectURL(dataUrl);URL.revokeObjectURL(codeUrl);
    }
  }

  async function godot() {
    await script('play.js');
    const missing=Engine.getMissingFeatures({threads:false});
    if(missing.length) throw Error('当前设备需要支持 '+missing.join(' / '));
    const engine = new Engine({executable:'play',canvas,canvasResizePolicy:2,focusCanvas:true,
      onExit:()=>window.parent.postMessage({type:'SolQuit',key},location.origin)});
    // The engine and packs are stream-inflated from regular files on static hosts.
    window.fetch=async (input,init)=>{
      if(typeof input==='string' && input.endsWith('play.wasm')) {
        const binary=await unpack(data.godot);
        return new Response(binary,{headers:{'Content-type':'application/wasm','Content-length':binary.length}});
      }
      return get(input,init);
    };
    const job=unpack(data[key]).then(buf=>engine.preloadFile(buf.buffer,'game.pck'));
    await Promise.all([engine.init('play'),job]);
    window.fetch=get;
    await engine.start({args:['--main-pack','game.pck']});
    wait.remove();
    canvas.focus();
    submitReady();
  }
  function web(bytes) {
    const offset = new DataView(bytes.buffer).getUint32(0,true)+4;
    const table=JSON.parse(decoder.decode(bytes.subarray(4,offset)));
    const raw = path => {
      const [at,n] = table[path];
      return bytes.subarray(offset+at,offset+at+n);
    };
    const urls = Object.create(null);
    const mime={js:'text/javascript',webp:'image/webp',png:'image/png',svg:'image/svg+xml',jpg:'image/jpeg',css:'text/css',mp3:'audio/mpeg',wav:'audio/wav'};
    function relative(name,from='index.html') {
      if (/^(?:data:|blob:|https?:|#)/.test(name)) return name;
      const base=new URL(from,'https://local.invalid/');
      return new URL(name,base).pathname.slice(1);
    }
    function make(path) {
      if (urls[path]) return urls[path];
      if (!table[path]) return path;
      const ext=path.split('.').pop();
      let file=raw(path);
      if (ext==='css') file=decoder.decode(file).replace(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/g,(m,p)=>{
        const f=relative(p,path);
        return table[f]?'url("'+make(f)+'")':m;
      });
      if (key==='night' && ext==='js') file=decoder.decode(file).replace(/(\bfrom\s*["'])(\.\.?\/[^"']+\.js)(["'])/g,(m,a,p,b)=>a+make(relative(p,path))+b);
      return urls[path]=URL.createObjectURL(new Blob([file],{type:mime[ext]||'application/octet-stream'}));
    }
    for (const filename of Object.keys(table)) if(!/\.(txt|html)$/.test(filename)) make(filename);
    const html=decoder.decode(raw('index.html')).replace(/\b(src|href)=(["'])(\.?\/?[\w./-]+\.[a-z0-9]+)\2/gi,(m,attr,q,p)=>{
      const url=urls[relative(p)];
      return url?attr+'='+q+url+q:m;
    });
    window.gameURL=val=> typeof val==='string' && !/^(?:data:|blob:|https?:)/.test(val) ? urls[relative(val)]||val : val;
    for (const proto of [HTMLImageElement.prototype,HTMLScriptElement.prototype]) {
      const desc=Object.getOwnPropertyDescriptor(proto,'src');
      Object.defineProperty(proto,'src',{...desc,set(value){desc.set.call(this,window.gameURL(value))}});
    }
    document.open();
    document.write(html.replace(/<head>/i,'<head><link rel="icon" href="sun.svg">'));
    document.close();
    window.addEventListener('load',submitReady,{once:true});
  }
  try{
    if(typeof DecompressionStream==='undefined')throw Error('请使用支持解压功能的新版 Chrome、Edge、Firefox 或 Safari。');
    if(key==='tarot')await goldenDawn();
    else if(native)await godot();
    else web(await unpack(data[key]));
  }catch(err){fail(err)}
})();
