const files={
  "auto":"assets/audio/auto.mp3",
  "light":"assets/audio/light.mp3",
  "dark":"assets/audio/dark.mp3",
  "meow":"assets/audio/meow.mp3",
  "happy":"assets/audio/happy.mp3",
  "lick":"assets/audio/lick.mp3",
  "angry":"assets/audio/angry.mp3",
  "walk":"assets/audio/walk.mp3",
  "run":"assets/audio/run.mp3",
  "sprint":"assets/audio/sprint.mp3",
  "jump":"assets/audio/jump.mp3",
  "sleep":"assets/audio/sleep.mp3",
  "pounce":"assets/audio/pounce.mp3",
  "curious":"assets/audio/curious.mp3"
}
const mixer=(()=>{
 files.nap=files.sleep
 const button=document.getElementById('audio')
 let ctx,muted=false,theme='auto',active=false,track=null,effect=null,themeId=0,fxId=0,cache=new Map()
 try{muted=localStorage.getItem('kiki-muted')==='1'}catch{}
 function render(){
  button.setAttribute('aria-pressed',String(!muted))
  button.title=muted?'enable sound':'mute sound'
  button.setAttribute('aria-label',button.title)
 }
 function load(key){
  if(!cache.has(key)){
    let path=files[key]
    const data=path.startsWith('data:')?Promise.resolve(Uint8Array.from(atob(path.split(',')[1]),c=>c.charCodeAt(0)).buffer):fetch(path).then(r=>{if(!r.ok)throw Error(key);return r.arrayBuffer()})
    cache.set(key,data.then(b=>ctx.decodeAudioData(b)).catch(err=>{cache.delete(key);throw err}))
  }
  return cache.get(key)
 }
 function end(voice,time){
  if(!voice)return
  const now=ctx.currentTime,g=voice.gain.gain
  g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,now+time);voice.source.stop(now+time+.02)
 }
 function launch(buffer,loop,volume,fade){
  const source=ctx.createBufferSource(),gain=ctx.createGain()
  source.buffer=buffer;source.loop=loop;source.connect(gain);gain.connect(ctx.destination)
  gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(volume,ctx.currentTime+fade)
  source.onended=()=>{source.disconnect();gain.disconnect()}
  source.start();return {source,gain}
 }
 async function bed(){
  const id=++themeId,key=theme
  if(!active||muted||!ctx)return
  if(track?.key===key)return
  try{
   let b=await load(key)
   if(id!==themeId||muted)return
   end(track,.75);track={...launch(b,true,.23,.85),key}
  }catch(e){console.warn('background audio unavailable',e)}
 }
 function enable(){
  if(muted)return
  try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)()
   if(ctx.state!=='running')ctx.resume().catch(()=>{})
   if(!active){active=true;bed()}
  }catch(e){console.warn('audio unavailable',e)}
 }
 function setTheme(key,user=false){
  const change=theme!==key;theme=key
  if(user){if(active&&change)bed();else enable()}
 }
 async function cue(key,user){
  const id=++fxId
  if(user)enable()
  end(effect,.055);effect=null
  if(!active||muted||!files[key])return
  try{
   const buffer=await load(key)
   if(id!==fxId||muted)return
   effect=launch(buffer,['sleep','nap'].includes(key),({meow:.65,sleep:.32,nap:.32,angry:.42,walk:.52,run:.48,sprint:.45})[key]||.6,.008)
  }catch(e){console.warn('action audio unavailable',e)}
 }
 button.onclick=()=>{
  muted=!muted;render()
  try{localStorage.setItem('kiki-muted',muted?'1':'0')}catch{}
  if(muted){themeId++;fxId++;end(track,.1);end(effect,.05);track=effect=null;active=false}
  else{enable();if(['nap','sleep'].includes(pet.state.name))cue(pet.state.name,false)}
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden)ctx.suspend().catch(()=>{})
  else if(active&&!muted)ctx.resume().catch(()=>{})
 })
 render()
 return {setTheme,cue}
})()
document.getElementById('year').textContent=new Date().getFullYear()

;(()=>{
const assets={
  "idle":"assets/sprites/idle.png",
  "walk":"assets/sprites/walk.png",
  "run":"assets/sprites/run.png",
  "sprint":"assets/sprites/sprint.png",
  "jump":"assets/sprites/jump.png",
  "crouch":"assets/sprites/crouch.png",
  "meow":"assets/sprites/meow.png",
  "love":"assets/sprites/love.png",
  "lick":"assets/sprites/lick.png",
  "angry":"assets/sprites/angry.png",
  "leave":"assets/sprites/leave.png",
  "sit":"assets/sprites/sit.png",
  "sleep":"assets/sprites/sleep.png",
  "stretch":"assets/sprites/stretch.png",
  "pounce":"assets/sprites/pounce.png",
  "curious":"assets/sprites/curious.png",
  "startled":"assets/sprites/startled.png",
  "happy":"assets/sprites/happy.png",
  "nap":"assets/sprites/nap.png",
  "sunrise_sky":"assets/layers/sunrise/sky.png",
  "sunrise_wisps":"assets/layers/sunrise/wisps.png",
  "sunrise_clouds":"assets/layers/sunrise/clouds.png",
  "sunrise_hills":"assets/layers/sunrise/hills.png",
  "sunrise_water":"assets/layers/sunrise/water.png",
  "sunrise_shore":"assets/layers/sunrise/shore.png",
  "sunrise_path": "assets/layers/sunrise/path.png",
  "sunrise_flowers":"assets/layers/sunrise/flowers.png",
  "sunrise_leaves":"assets/layers/sunrise/leaves.png",
  "midnight_sky":"assets/layers/midnight/sky.png",
  "midnight_wisps":"assets/layers/midnight/wisps.png",
  "midnight_clouds":"assets/layers/midnight/clouds.png",
  "midnight_hills":"assets/layers/midnight/hills.png",
  "midnight_water": "assets/layers/midnight/water.png",
  "midnight_shore": "assets/layers/midnight/shore.png",
  "midnight_path": "assets/layers/midnight/path.png",
  "midnight_flowers": "assets/layers/midnight/flowers.png",
  "midnight_leaves": "assets/layers/midnight/leaves.png",
  "sunset_clouds": "assets/layers/sunset/clouds.png",
  "sunset_flowers": "assets/layers/sunset/flowers.png",
  "sunset_hills": "assets/layers/sunset/hills.png",
  "sunset_leaves": "assets/layers/sunset/leaves.png",
  "sunset_path": "assets/layers/sunset/path.png",
  "sunset_shore": "assets/layers/sunset/shore.png",
  "sunset_sky": "assets/layers/sunset/sky.png",
  "sunset_water": "assets/layers/sunset/water.png",
  "sunset_wisps": "assets/layers/sunset/wisps.png"
}, manifest={"idle":{"frames":24,"speed":0},"walk":{"frames":8,"speed":2},"run":{"frames":6,"speed":4},"sprint":{"frames":4,"speed":7},"jump":{"frames":14,"speed":0},"crouch":{"frames":16,"speed":0},"meow":{"frames":19,"speed":0},"love":{"frames":22,"speed":0},"lick":{"frames":20,"speed":0},"angry":{"frames":18,"speed":0},"leave":{"frames":12,"speed":5},"sit":{"frames":22,"speed":0},"sleep":{"frames":30,"speed":0},"stretch":{"frames":21,"speed":0},"pounce":{"frames":16,"speed":3},"curious":{"frames":19,"speed":0},"startled":{"frames":14,"speed":0},"happy":{"frames":21,"speed":0},"nap":{"frames":28,"speed":0}}, names=Object.keys(manifest), layout={"themes":["sunrise","sunset","midnight"],"size":[448,180],"viewport":[320,180],"ground":149,"pan":[2,6,9,14,18,22,27,40,50],"rate":[0,0.035,0.07,0.13,0.22,0.35,1,1.13,1.32],"keys":["sky","wisps","clouds","hills","water","shore","path","flowers","leaves"]},layers=layout.keys
const images={}
const ready=Promise.all(Object.entries(assets).map(([n,src])=>new Promise((resolve,reject)=>{let im=images[n]=new Image();im.onload=resolve;im.onerror=reject;im.src=src})))
function paint(g,s){
 const w=g.canvas.width/2
 g.imageSmoothingEnabled=false;g.clearRect(0,0,w,180)
 let {t,x,y,dir,name,f,pan}=s
 let mode=s.mode||'sunset'
 function layer(i){
 let im=images[mode+'_'+layers[i]],dx=Math.round((448-w)/2+pan*layout.pan[i]+(i===2?15*Math.sin(t/110):0)+(s.camera||0)*layout.rate[i])
 for(let j=Math.floor(dx/448);j*448<dx+w;j++){
 g.save();g.translate(j*448-dx,0);if(j%2){g.translate(448,0);g.scale(-1,1)}g.drawImage(im,0,0);g.restore()
 }}
 if(!s.bare){
  for(let i=0;i<7;i++)layer(i)
  for(let j=0;j<13;j++){
   let u=Math.round((j*59+w*10000-Math.floor(t/4))%w),v=Math.round(108+Math.sin(j+t*.16)*3+j%6)
   g.fillStyle='#ffe5a2';g.fillRect(u,v,1+j%5,1)
  }
  for(let i=0;i<3;i++){
   let u=Math.round(w+32-(t*.76+i*12)%(w+90)),v=Math.round(47+6*Math.sin(t*.06)+i*i)
   g.fillStyle='#493456';for(let r of [-1,1])g.fillRect(u+(r===1?1:-3),v+Math.round(Math.sin(t*.56+i)),3,1);g.fillRect(u,v,1,1)
  }
  if(y>=144){g.fillStyle='#59395299';g.fillRect(Math.round(x)-18,148,36,3);g.fillRect(Math.round(x)-13,151,26,1)}
 }
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(['meow','curious','sleep','startled'].includes(name)?1:dir,1);g.drawImage(images[name],128*f,0,128,128,-64,-116,128,128);g.restore()
 if(!s.bare){
  layer(7);layer(8)
  for(let j=1;j<21;j++){let u=w/2+Math.sin(j*8+t*.012)*(w/2-5),v=138+Math.sin(j+t*.067)*22
   if(Math.cos(t*.14+j)>0){g.fillStyle='#fff3ac';g.fillRect(Math.round(u),Math.round(v),1,1)}}
 }
}
function schedule(date,choice){
 const h=(date.getUTCHours()+5+Math.floor((date.getUTCMinutes()+30)/60))%24
 return {sleep:h>=1&&h<6,mode:choice==='light'?'sunrise':choice==='dark'?'midnight':'sunset'}
}
window.KikiEngine={ready,paint,images,manifest,schedule}
class Kikiset extends HTMLElement{
 connectedCallback(){
  if(this.started){this.observer.observe(this);this.loop();return}
  this.started=true
  let root=this.attachShadow({mode:'open'})
  root.innerHTML=`<style>:host{display:block;position:relative;user-select:none}canvas{display:block;width:100%;height:auto;image-rendering:pixelated;touch-action:none;cursor:crosshair}canvas:focus-visible{outline:2px solid #ffc885}</style><canvas width="640" height="360" tabindex="0" aria-label="kiki, interactive cat"></canvas>`
  let c=root.querySelector('canvas'),g=c.getContext('2d'),s=this.state={x:160,y:149,dir:1,t:0,f:0,name:'sit',pan:0,bare:this.hasAttribute('transparent')}
  let w=320
  const resize=()=>{
   let next=Math.max(320,Math.min(432,Math.round(this.clientWidth*320/Math.min(868,Math.max(1,window.innerWidth-32)))))
   if(next!==w){s.x*=next/w;if(goal!==null)goal*=next/w;w=next}
   c.width=w*2;g.setTransform(2,0,0,2,0,0);if(loaded)paint(g,s)
  }
  let target=0,goal=null,age=0,drag=null,auto=true,last=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  const pos=e=>{let r=c.getBoundingClientRect();return [(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*180/r.height]}
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))

  let pinned=false
  const act=(n,automatic=false)=>{
   if(!names.includes(n))return
   if(!automatic){pinned=n==='nap'||n==='sleep'}
   mixer.cue(n,!automatic)
   s.x=clamp(s.x,20,w-20);s.y=149;age=s.f=0;s.name=n;goal=null;auto=automatic
   if(n==='leave')s.dir=s.x<w/2?-1:1
   else if(manifest[n].speed)s.dir=s.x>w/2?-1:1
   this.dispatchEvent(new CustomEvent('action',{detail:n}))
  }
  let choice=this.getAttribute('theme')||'auto', loaded=false,stamp=-1
  const update=()=>{
    const {sleep,mode}=schedule(new Date(),choice)
    if(sleep!==s.asleep){s.asleep=sleep;if(!pinned)act(sleep?'sleep':paused?'sit':'walk',true)}
    if(s.mode!==mode){s.mode=mode;this.dispatchEvent(new CustomEvent('themechange',{detail:mode}))}
    if(loaded)paint(g,s)
  }
  this.theme=v=>{choice=v;update()}
  resize();this.observer=new ResizeObserver(resize);this.observer.observe(this);update()
  this.play=n=>{paused=false;drag=null;act(n)}
  this.pause=v=>{paused=v}
  this.isPaused=()=>paused
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);let [x,y]=pos(e);drag={x,y,cat:Math.abs(x-s.x)<28&&Math.abs(y-s.y+20)<38,moved:false}}
  c.onpointermove=e=>{let [x,y]=pos(e);target=clamp(x/(w/2)-1,-1,1)
    if(drag&&drag.cat&&Math.hypot(x-drag.x,y-drag.y)>3){if(!drag.moved)mixer.cue('drag',true);drag.moved=true;s.x=clamp(x,21,w-21);s.y=clamp(y+18,50,149);s.name='jump';s.f=6;paint(g,s)}}
  c.onpointerleave=()=>target=0
  c.onpointercancel=()=>{drag=null;act('sit');paint(g,s)}
  c.onpointerup=e=>{if(!drag)return;let [x]=pos(e);paused=false
    if(drag.cat)act(drag.moved?'jump':'love')
    else {act(Math.abs(x-s.x)>105?'sprint':'walk');goal=clamp(x,21,w-21);s.dir=goal>s.x?1:-1}
    drag=null}
  c.onkeydown=e=>{let n=({' ':'jump',m:'meow',h:'love',ArrowLeft:'walk',ArrowRight:'walk'})[e.key];if(n){e.preventDefault();this.play(n);if(e.key.startsWith('Arrow'))s.dir=e.key==='ArrowLeft'?-1:1}}
  const tick=()=>{
   s.t++;s.pan+=.21*(target-s.pan)
   if(drag)return
   age++;let a=manifest[s.name];s.f=age%a.frames
   if(s.name==='sit'){s.f=3+(age%18);return}if(s.name==='sleep')return
   if(s.name==='nap'){s.f=age<7?age:7+age%14;return}
   if(s.name==='leave'){
    s.x+=s.dir*a.speed*2
    if(s.x<-85||s.x>w+85){s.dir*=-1;s.x=s.dir>0?20:w-20;act(s.asleep?'sleep':'curious',true)}
    return
   }
   if(goal!==null&&Math.abs(goal-s.x)<=2*a.speed){s.x=goal;act('love',true);return}
   s.x+=a.speed*(s.name==="walk"&&goal===null?1:2)*s.dir
   if(goal===null&&(s.x<20||s.x>w-20)){s.dir*=-1;s.x=clamp(s.x,20,w-20)}
   if(goal===null&&age>=Math.max(a.frames,s.name==='walk'?40:a.speed&&s.name!=='pounce'?20:0)){
    act(s.asleep?'sleep':s.name==='curious'?'sit':'curious',true)
   }
  }
  this.loop=()=>{cancelAnimationFrame(this.raf);const draw=now=>{if(Math.floor(now/1000)!==stamp){stamp=Math.floor(now/1000);update()}if(!paused&&now-last>=98){last=now;tick();paint(g,s)}this.raf=requestAnimationFrame(draw)};this.raf=requestAnimationFrame(draw)}
  ready.then(()=>{loaded=true;paint(g,s);if(this.isConnected)this.loop()})
 }
 disconnectedCallback(){this.observer.disconnect();cancelAnimationFrame(this.raf)}
}
if(!customElements.get('kikiset-pet'))customElements.define('kikiset-pet',Kikiset)
})()
;

let pet=document.querySelector('kikiset-pet'),nav=document.querySelector('nav')
for(let n of ["idle","walk","run","sprint","jump","crouch","meow","love","lick","angry","leave","sit","sleep","stretch","pounce","curious","startled","happy","nap"]){let b=document.createElement('button');b.textContent=n;b.onclick=()=>{pet.play(n)};nav.append(b)}
function show(n){document.querySelector('output').textContent=n;for(let b of nav.children)b.setAttribute('aria-pressed',b.textContent===n)}
let modes=document.querySelectorAll('#modes button'),mode='auto'

try{mode=localStorage.getItem('kikiset-mode-v2')||'auto'}catch{}
function clock(){document.getElementById('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' ist'}
function select(v,user=false){mixer.setTheme(v,user);pet.theme(v);document.body.className=pet.state.mode;for(let b of modes)b.setAttribute('aria-pressed',b.value===v);try{localStorage.setItem('kikiset-mode-v2',v)}catch{}}
for(let b of modes)b.onclick=()=>select(b.value,true)
pet.addEventListener('themechange',e=>document.body.className=e.detail)
clock();setInterval(clock,10000);select(['auto','light','dark'].includes(mode)?mode:'auto')
show(pet.state.name);pet.addEventListener('action',e=>show(e.detail))
