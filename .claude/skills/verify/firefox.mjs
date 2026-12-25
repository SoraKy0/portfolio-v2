// Drives real Firefox over WebDriver BiDi
import {spawn} from 'node:child_process';
import {mkdirSync,rmSync,writeFileSync} from 'node:fs';
export async function firefox(dir,{reduced=false,width=1366,height=768}={}){
  rmSync(dir,{recursive:true,force:true});mkdirSync(dir,{recursive:true});
  if(reduced)writeFileSync(dir+'/user.js','user_pref("ui.prefersReducedMotion", 1);\n');
  const p=spawn('firefox',['--headless','--no-remote','--profile',dir,'--remote-debugging-port','0','about:blank']);
  const url=await new Promise((r,j)=>{let b='';p.stderr.on('data',d=>{b+=d;const m=b.match(/BiDi listening on (ws:\S+)/);if(m)r(m[1])});setTimeout(()=>j(new Error('no bidi '+b)),20000)});
  const ws=new WebSocket(url+'/session');await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
  let id=0;const wait_=new Map(),errors=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id!=null){wait_.get(m.id)?.(m);wait_.delete(m.id)}else if(m.method==='log.entryAdded'&&m.params.level==='error')errors.push(m.params.text)};
  const send=(method,params={})=>new Promise((r,j)=>{wait_.set(++id,m=>m.type==='error'?j(new Error(method+': '+m.message)):r(m.result));ws.send(JSON.stringify({id,method,params}))});
  await send('session.new',{capabilities:{}});await send('session.subscribe',{events:['log.entryAdded']});
  const context=(await send('browsingContext.getTree')).contexts[0].context;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const size=(w,h)=>send('browsingContext.setViewport',{context,viewport:{width:w,height:h}});await size(width,height);
  // counts sounds without changing the page's behaviour
  await send('script.addPreloadScript',{functionDeclaration:`()=>{window.__s=0;for(const k of ['OscillatorNode','AudioBufferSourceNode']){const o=window[k].prototype.start;window[k].prototype.start=function(...a){window.__s++;return o.apply(this,a)}}}`});
  const ev=async x=>{const r=await send('script.evaluate',{expression:`(async()=>JSON.stringify(await (${x})))()`,target:{context},awaitPromise:true});if(r.type==='exception')throw new Error(r.exceptionDetails.text);return r.result.value===undefined?undefined:JSON.parse(r.result.value)};
  const go=async u=>{await send('browsingContext.navigate',{context,url:u,wait:'complete'});await wait(900)};
  const pos=(sel,scroll=true)=>ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});${scroll?"e.scrollIntoView({block:'nearest'});":''}const r=e.getBoundingClientRect();return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`);
  const mouse=actions=>send('input.performActions',{context,actions:[{type:'pointer',id:'m',parameters:{pointerType:'mouse'},actions}]});
  const move=async(x,y,d=0)=>mouse([{type:'pointerMove',x,y,duration:d}]);
  const click=async(sel,n=1,gap=0)=>{const[x,y]=await pos(sel);const a=[{type:'pointerMove',x,y}];for(let i=0;i<n;i++)a.push({type:'pointerDown',button:0},{type:'pointerUp',button:0},{type:'pause',duration:gap});await mouse(a)};
  const K={Tab:'\uE004',Enter:'\uE007',Esc:'\uE00C',Right:'\uE014',Left:'\uE012'};
  const key=async(...ks)=>send('input.performActions',{context,actions:[{type:'key',id:'k',actions:ks.flatMap(k=>[{type:'keyDown',value:K[k]||k},{type:'keyUp',value:K[k]||k}])}]});
  const shot=async f=>writeFileSync(f,Buffer.from((await send('browsingContext.captureScreenshot',{context})).data,'base64'));
  const state=()=>ev(`({open:document.querySelector('dialog').open,title:document.querySelector('#p-title').textContent,hash:location.hash,focus:document.activeElement.dataset.id||document.activeElement.id||document.activeElement.className||document.activeElement.tagName})`);
  return {ev,go,click,move,mouse,key,shot,state,wait,size,pos,errors,send,context,close:()=>{ws.close();p.kill()}};
}
