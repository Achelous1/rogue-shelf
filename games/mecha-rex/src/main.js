import {aimView,maxPitch} from './aim'
import {motion,motionBlur} from './impact'
import {flamethrower,flameRange} from './flame'
import {missiles} from './missiles'
import {damageAmount} from './damage'
import {army} from './army'
import {initProgress,award,offers,upgrade,loadout,automatic,targets} from './upgrades'
import * as T from 'three'
import {city} from './city'
import {FX,sound,cue} from './effects'
import {makeRex} from './rex'
import {HUD} from './hud'
const $=id=>document.getElementById(id),V=T.Vector3,clamp=T.MathUtils.clamp
let combat=true,selection=[],state='menu',renderer,rex,scene,camera,stage,cityScene,sun,effects,s,controls={},tapped={},enabled=true,drag=null,stick=[0,0],angle=-.48,zoom=1,orbit=.14,auto=true,scale=1,prev=performance.now()
const world=$('world'),hud=$('hud'),nav=document.querySelector('nav')
const heldButtons=new Map()
let flameBurst=0
const pointer=matchMedia('(pointer:coarse)')
const touch=()=>pointer.matches||innerWidth<700
for(let i=0;i<56;i++){
 const e=document.createElement('i')
 e.style.cssText='left:'+Math.random()*97+'%;top:'+(81+Math.random()*29)+'%;animation-delay:'+(-Math.random()*10)+'s;animation-duration:'+(4+Math.random()*6)+'s'
 $('fire').append(e)
}
function screen(next){
 state=next
 for(let id of ['menu','hangar','play','gameOver'])$(id).hidden=next!==id&&!(id==='play'&&['pause','pauseHelp','level'].includes(next))
 $('overlay').hidden=!['loading','help','pauseHelp','pause','modes','level'].includes(next)
 $('pausePanel').hidden=next!=='pause';$('help').hidden=!next.toLowerCase().includes('help')
 $('modes').hidden=next!=='modes';$('level').hidden=next!=='level'
 $('overlay').classList.toggle('choosing',next==='level')
 $('loading').hidden=next!=='loading'
 nav.hidden=['play','loading','level','modes'].includes(next)
 for(const button of heldButtons.keys())button.classList.remove('held')
 heldButtons.clear();flameBurst=0
 controls={};tapped={};drag=null;stick=[0,0];$('stick').firstChild.style.transform=''
 if(next!=='play'&&document.pointerLockElement)document.exitPointerLock()
}
function action(id,fn){$(id).onclick=e=>{e.stopPropagation();e.currentTarget.blur();sound();cue('click');fn()}}
action('how',()=>screen('help'));action('close',()=>screen(state==='help'?'menu':'pause'))
action('back',()=>screen('menu'));action('pauseHow',()=>screen('pauseHelp'))
action('home',()=>screen('menu'))
function gameOver(battle){
 screen('gameOver');cue('over')
 $('gameOver').classList.toggle('defeat',battle)
 $('battleReport').hidden=$('again').hidden=!battle
 $('ending').textContent=battle?'기체 파괴  ·  HP 0':'게임 오버'
 if(battle){
  $('battleReport').textContent='제 '+s.wave+'파  ·  '+Math.floor(s.time)+'초 생존  ·  Lv.'+s.level+'\n적 '+s.kills+'대 격파  ·  '+s.score.toLocaleString()+'점'
 }
 $(battle?'again':'retry').focus()
}
action('date',()=>gameOver(false))
action('again',()=>load('play'))
action('retry',()=>screen('menu'))
action('sound',()=>{
 enabled=!enabled;sound(enabled)
 icon('sound',enabled?'audio':'silent',enabled?'소리 끄기':'소리 켜기')
})
function icon(id,src,title){$(id).querySelector('use').setAttribute('href','#'+src);$(id).title=title;$(id).setAttribute('aria-label',title)}
function fullIcon(){document.fullscreenElement?icon('full','shrink','전체 화면 종료'):icon('full','expand','전체 화면')}
document.addEventListener('fullscreenchange',fullIcon)
if(!document.fullscreenEnabled)$('full').hidden=true
action('full',()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{$('full').hidden=true})})
// Bind once, outside the simulation loop. A new sortie keeps the pilot's settings.
const sensitivity={x:1,y:1}
function bindSensitivity(id,axis){
 const input=$(id),output=$(id+'Value')
 function update(){
  const percent=input.valueAsNumber
  sensitivity[axis]=percent/100
  output.value=percent+'%'
  input.setAttribute('aria-valuetext',output.value)
 }
 const key='rexSensitivity'+axis.toUpperCase()
 try{
  const saved=Number(localStorage.getItem(key))
  if(saved>=+input.min&&saved<=+input.max)input.value=saved
 }catch{}
 function save(){try{localStorage.setItem(key,input.value)}catch{}}
 input.oninput=update
 input.onchange=save
 update()
 return ()=>{input.value=input.defaultValue;update();save()}
}
const resetX=bindSensitivity('aimX','x'),resetY=bindSensitivity('aimY','y')
action('resetAim',()=>{resetX();resetY()})
const quality=$('quality')
let blurWorld,software=false,adaptive=1,frames=0,total=0,stable=0,shadowDue=0
try{quality.value=localStorage.getItem('rexQuality')||'auto'}catch{}
function initialQuality(){
 adaptive=software?.64:touch()?.9:1
 frames=total=stable=shadowDue=0
}
function lean(){
 return quality.value==='fast'||(quality.value==='auto'&&(software||touch()||adaptive<.79))
}
quality.onchange=()=>{
 try{localStorage.setItem('rexQuality',quality.value)}catch{}
 initialQuality();resize()
}
function resize(){
 if(!renderer)return
 const ratio=innerWidth/innerHeight
 const hangar=state==='hangar',fast=quality.value==='fast'
 const limit=hangar?1550000:fast?350000:quality.value==='fine'?1900000:touch()?720000:1400000
 scale=hangar?1:fast?(software?.52:.68):quality.value==='fine'?1:adaptive
 const shadows=hangar||!lean()
 renderer.shadowMap.enabled=shadows
 if(sun&&shadows){sun.shadow.needsUpdate=true;shadowDue=0}
 camera.aspect=ratio;camera.fov=hangar?38:ratio<1?82:68;camera.updateProjectionMatrix()
 const density=Math.min(fast?1:1.5,devicePixelRatio,Math.sqrt(limit/(innerWidth*innerHeight)))*scale
 if(world.width!==Math.floor(innerWidth*density)||world.height!==Math.floor(innerHeight*density))
  renderer.setDrawingBufferSize(innerWidth,innerHeight,density)
}
addEventListener('resize',resize)
function init(){
 if(renderer)return
 renderer=new T.WebGLRenderer({canvas:world,antialias:!touch(),alpha:false,powerPreference:'high-performance'})
 blurWorld=motionBlur(renderer)
 const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info')
 software=!!info&&/swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
 initialQuality()
 renderer.shadowMap.type=T.PCFShadowMap
 camera=new T.PerspectiveCamera(65,1,.15,1050)
 rex=makeRex()
 stage=new T.Scene();stage.background=new T.Color(0x09111d);stage.fog=new T.FogExp2(0x0a1524,.013)
 const spot=(x,y,z,col,intensity)=>{
  let light=new T.DirectionalLight(col,intensity);light.position.set(x,y,z);stage.add(light);return light
 }
 const key=spot(10,22,-9,0xffecd3,2.35);key.castShadow=true
 Object.assign(key.shadow.camera,{left:-16,right:16,top:16,bottom:-16});key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.045
 spot(-10,6,8,0xff7a39,3);spot(-6,7,-10,0xc6e4ff,1.05);spot(0,10,12,0x72bfff,2.8)
 stage.add(new T.HemisphereLight(0xd6ebff,0xa5bbd8,1.55))
 const platform=new T.Mesh(new T.CylinderGeometry(12,12.8,.6,72),new T.MeshPhongMaterial({color:0x283442,shininess:18}))
 platform.position.y=-.34;platform.receiveShadow=true;stage.add(platform)
 for(let i of [8.4,11.5,11.75]){
  let ring=new T.Mesh(new T.RingGeometry(i,i+.09,110),new T.MeshBasicMaterial({color:i===11.5?0xff6d22:0x627283}))
  ring.rotation.x=-Math.PI*.5;stage.add(ring)
 }
 let grid=new T.GridHelper(140,90,0x294254,0x294254);grid.position.y=-.54;stage.add(grid)
}
function setup(){
 if(cityScene)return
 cityScene=new T.Scene();cityScene.background=new T.Color(0xc2d2df);cityScene.fog=new T.FogExp2(0xaebfce,.0047)
 cityScene.add(new T.HemisphereLight(0xfff8ec,0xa9b5d2,1.75))
 sun=new T.DirectionalLight(0xffe1b4,2.15);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-113,right:113,top:113,bottom:-113,near:10,far:460});sun.shadow.mapSize.setScalar(touch()?768:1024);sun.shadow.normalBias=.15;sun.shadow.bias=-.0002
 cityScene.add(sun,sun.target)
 const sky=new T.Mesh(new T.SphereGeometry(760,40,24),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 float hash(vec2 n){return fract(sin(dot(n,vec2(14.315,81.93)))*43758.55);}
 float noise(vec2 n){vec2 f=fract(n);n=floor(n);f=f*f*(3.-2.*f);return mix(mix(hash(n),hash(n+vec2(1,0)),f.x),mix(hash(n+vec2(0,1)),hash(n+vec2(1,1)),f.x),f.y);}
 void main(){
 vec3 d=normalize(dir);float h=max(d.y,0.);
 vec2 p=d.xz/(h+.08)*3.;float n=0.;float m=.54;
 for(int i=0;i<5;i++){n+=m*noise(p);p=p*2.12+3.2;m*=.51;}
 vec3 col=mix(vec3(.74,.80,.85),vec3(.18,.38,.62),sqrt(h));
 col=mix(col,vec3(.98,.94,.93),smoothstep(.45,.72,n)*smoothstep(0.,.22,h)*.83);
 gl_FragColor=vec4(col,1.);
 }`
 }))
 sky.renderOrder=100;cityScene.add(sky);cityScene.userData.sky=sky
}
let town,aimTilt=0,aimPitch=0
function reset(){
 if(town){
  town.ground.restore()
  for(const o of town.all){
   if(o.dead&&o.spans)for(let [b,a,z,data] of o.spans)if(data){
    const p=b.mesh.geometry.attributes.position;p.array.set(data,a*3);p.needsUpdate=true
   }
   o.dead=false;o.hp=o.max
  }
  s.army?.clean();effects.dispose();cityScene.remove(effects.root)
 }else town=city(cityScene)
 const root=new T.Group();cityScene.add(root);effects={...FX(root),root}
 s={x:17,z:43,yaw:.373,pitch:-.109,phase:0,time:0,speed:0,score:0,count:0,combo:0,timer:0,hit:0,impact:motion(),finish:0,hitTone:0,recoil:0,gun:0,missile:0,stomp:0,bite:0,third:false,noticeT:0,eventT:0,city:town,shots:0,damaged:new Set(),smokeAt:0}
 aimTilt=aimPitch=0
 initProgress(s,combat);rex.equip(0)
 if(combat)s.army=army(s,effects,damage)
 s.flame=flamethrower()
 s.rockets=missiles(s,effects,damage);s.missileFlash=0
 $('frame').hidden=false;scene=cityScene;scene.add(rex.root);rex.root.visible=false
}
function load(mode){
 screen('loading')
 setTimeout(()=>{
  try{
   init()
   if(mode==='hangar'){
    rex.equip(0);scene=stage;scene.add(rex.root);rex.root.visible=true;rex.root.position.set(0,0,0);rex.root.rotation.y=0;angle=-.48;auto=true;zoom=1;orbit=.14
   }else{setup();reset();cue('roar')}
   screen(mode);resize();prev=performance.now()
   if(mode==='play')lock()
  }catch(err){
   console.error(err);$('loading').textContent='게임을 불러오지 못했습니다. WebGL 2 지원 브라우저에서 다시 시도하세요.'
  }
 },40)
}
action('start',()=>screen('modes'))
action('cancelMode',()=>screen('menu'))
action('survival',()=>{combat=true;load('play')})
action('free',()=>{combat=false;load('play')})
action('view',()=>load('hangar'))
action('restart',()=>load('play'))
function lock(){
 if(!touch()&&!document.pointerLockElement)try{hud.requestPointerLock?.()?.catch(()=>{})}catch{}
}
function pause(){
 if(state!=='play')return
 $('stats').textContent='파괴 '+s.count+'개   ·   '+s.score.toLocaleString()+'점'
 $('equipment').textContent=(combat?'생존 모드  ·  제 '+s.wave+'파  ·  HP '+s.hp+'/'+s.maxHp:'자유 파괴')+'  ·  Lv.'+s.level+'\n'+loadout(s)
 screen('pause')
}
function resume(){screen('play');lock();prev=performance.now()}
action('stop',pause);action('resume',resume)
function message(t){s.notice=t;s.noticeT=1.45}
function levelUp(){
 s.xp-=s.need;s.level++;s.need=100+45*(s.level-1)
 selection=offers(s)
 $('levelTitle').textContent='LEVEL '+String(s.level).padStart(2,'0')
 $('cards').replaceChildren(...selection.map((offer,i)=>{
  const button=document.createElement('button')
  const tag=offer.label==='자동 무기 해금'?'new':offer.label==='무기 강화'?'weapon':'support'
  button.className='card '+tag;button.dataset.key=offer.key
  button.innerHTML='<small>'+offer.label+'<kbd>'+(i+1)+'</kbd></small><svg aria-hidden="true"><use href="#art-'+offer.icon+'"/></svg><b>'+offer.name+'</b><span>'+(offer.key==='repair'?'HP +60':'LV. '+offer.level)+'</span><p>'+offer.text+'</p>'
  button.onclick=()=>select(i)
  return button
 }))
 screen('level');cue('level')
}
function select(index){
 if(state!=='level'||!selection[index])return
 message(upgrade(s,selection[index].key));rex.equip(s.ranks.barrels);cue('click')
 if(s.xp>=s.need)levelUp()
 else resume()
}
function toggle(){
 s.third=!s.third;s.pitch=Math.min(s.pitch,maxPitch(s.third));$('frame').hidden=s.third
 message(s.third?'3인칭  ·  추적 시점':'1인칭  ·  조종석 시점');cue('click')
}
action('camera',toggle)
window.addEventListener('blur',pause)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
document.addEventListener('pointerlockchange',()=>{
 // A lock requested at launch can arrive after the pause menu opens.
 if(document.pointerLockElement===hud&&state!=='play')document.exitPointerLock()
 else if(!document.pointerLockElement&&state==='play')pause()
})
addEventListener('keydown',e=>{
 if(e.repeat)return
 if(state==='level'){
  if(['1','2','3'].includes(e.key))select(Number(e.key)-1)
  return
 }
 if(e.code==='Escape'||e.code==='KeyP'){
  if(state==='pause')resume()
  else if(state==='play')pause()
  else if(state==='pauseHelp')screen('pause')
  else if(state==='help'||state==='hangar'||state==='gameOver'||state==='modes')screen('menu')
  return
 }
 if(state!=='play')return
 if(e.code==='KeyV')toggle()
 controls[e.code]=tapped[e.code]=true
 if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
})
addEventListener('keyup',e=>controls[e.code]=false)
function look(dx,dy){
 dx*=sensitivity.x;dy*=sensitivity.y
 aimTilt=clamp(aimTilt+dx*5,-1,1);aimPitch=clamp(aimPitch+dy*5,-1,1);s.yaw-=dx;s.pitch=clamp(s.pitch-dy,-1.37,maxPitch(s.third))
}
function startAim(e){
 drag={x:e.clientX,y:e.clientY,id:e.pointerId}
}
hud.oncontextmenu=$('touch').oncontextmenu=e=>e.preventDefault()
hud.onpointerdown=e=>{
 if(state!=='play')return
 if(e.pointerType==='mouse'){
  lock();const k=e.button===2?'missile':'gun';controls[k]=tapped[k]=true
 }
 if(!drag||e.pointerType==='mouse')startAim(e)
 if(!document.pointerLockElement)hud.setPointerCapture(e.pointerId)
}
$('hangar').onwheel=e=>{e.preventDefault();zoom=clamp(zoom+e.deltaY*.00065,.59,1.38);auto=false}
$('hangar').onpointerdown=e=>{
 if(e.target.tagName==='BUTTON')return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId};auto=false;$('hangar').setPointerCapture(e.pointerId)
}
addEventListener('pointermove',e=>{
 if(state==='play'&&document.pointerLockElement){look(e.movementX*.00235,e.movementY*.00235);return}
 if(!drag||drag.id!==e.pointerId)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(state==='play'){
  const scale=e.pointerType==='mouse' ? .00235 : .005
  look(dx*scale,dy*scale)
 }
 if(state==='hangar'){angle+=dx*.009;orbit=clamp(orbit+dy*.006,-.12,1.1)}
 drag.x=e.clientX;drag.y=e.clientY
})
function release(e){
 if(drag?.id===e.pointerId)drag=null
 if(e.pointerType==='mouse')controls[e.button===2?'missile':'gun']=false
}
addEventListener('pointerup',release);addEventListener('pointercancel',release)
for(let b of document.querySelectorAll('#touch button')){
 const key=b.dataset.key
 b.onpointerdown=e=>{
  if(state!=='play'||heldButtons.has(b))return
  b.setPointerCapture(e.pointerId)
  heldButtons.set(b,e.pointerId);b.classList.add('held')
  controls[key]=tapped[key]=true
  // A quick tap can start and finish between frames. Give it two flame pulses.
  if(key==='KeyR'&&!s.flame.cooling)flameBurst=.24
  // Capture keeps the finger in control even after it slides outside the fire button.
  if(key==='gun'||key==='KeyR')startAim(e)
 }
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
  if(heldButtons.get(b)!==e.pointerId)return
  heldButtons.delete(b);b.classList.remove('held')
  controls[key]=false
  if(e.type!=='pointerup'){
   tapped[key]=false
   if(key==='KeyR')flameBurst=0
  }
  if(drag?.id===e.pointerId)drag=null
 }
}
const pad=$('stick')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{
 if(!pad.hasPointerCapture(e.pointerId))return
 let r=pad.getBoundingClientRect(),dx=e.clientX-r.x-r.width/2,dz=e.clientY-r.y-r.height/2,d=Math.max(r.width*.42,Math.hypot(dx,dz))
 stick=[dx/d,dz/d];pad.firstChild.style.transform='translate('+stick[0]*r.width*.36+'px,'+stick[1]*r.width*.36+'px)'
}
pad.onlostpointercapture=()=>{stick=[0,0];pad.firstChild.style.transform=''}
function damage(o,attack,share=1){
 if(!o||o.dead)return
 o.hp=Math.max(0,o.hp-damageAmount(o,attack,s.ranks)*share);s.hit=.15
 if(o.hp<1e-6)o.hp=0
 if((attack==='gun'||attack==='missile')&&!s.hitTone){
  s.hitTone=.08
  if(o.enemy||o.p)cue(o.enemy?'steel':'concrete')
 }
 if(o.hp>0){
  if(o.p&&o.hp<o.max*.32)s.damaged.add(o)
  return
 }
 if(o.enemy||o.p||o.kind==='차량')s.finish=.21
 const distance=Math.hypot(s.x-o.x,s.z-o.z)
 const side=((o.x-s.x)*Math.cos(s.yaw)-(o.z-s.z)*Math.sin(s.yaw))/(distance||1)
 if(o.enemy||o.p)s.impact.kick(o.p?'collapse':'blast',side,Math.max(.09,1-distance/160))
 else if(distance<9&&o.kind==='차량')s.impact.kick('ram',side,.67)
 s.damaged.delete(o)
 o.dead=true
 if(o.spans){
  for(let span of o.spans){
   let [b,a,z]=span
   if(z>a&&!span[3])span[3]=b.mesh.geometry.attributes.position.array.slice(a*3,z*3)
  }
  town.remove(o)
 }
 s.combo=Math.min(99,s.combo+1);s.timer=3.2;s.count++
 const xp=award(s,o)
 const pts=(o.enemy?750:o.p?500:o.kind==='차량'?100:25)*Math.min(s.combo,10);s.score+=pts
 s.event=(o.human?'보행자 충돌':o.kind+' 파괴')+'   +'+pts.toLocaleString()+'  ·  +'+xp+' XP';s.eventT=1
 if(o.enemy){
  o.mesh.visible=false;s.kills++
  effects.blast(o.mesh.position,3.8,true);cue('major');return
 }
 let pt=new V(o.x,1,o.z)
 if(o.p){
  effects.collapse(o,s)
  cue('major')
 }else if(!o.human)effects.blast(pt,o.kind==='차량'?2.8:1.3)
 else effects.puff(pt,2,.7,false)
}
function step(dt){
 s.time+=dt;effects.tick(dt)
 if(s.time>=s.smokeAt){
  s.smokeAt=s.time+.42
  for(const o of s.damaged){
   if(Math.hypot(s.x-o.x,s.z-o.z)>165)continue
   const [a,b]=o.p[0],[c,d]=o.p[1]
   effects.puff(new V((a+c)/2,o.h-.5,(b+d)/2),8,3.8,false)
  }
 }
 for(let key of ['grace','hurt','hit','finish','hitTone','timer','noticeT','eventT','gun','missile','missileFlash','stomp','bite'])s[key]=Math.max(0,s[key]-dt)
 if(!s.timer)s.combo=0
 s.recoil*=Math.exp(-10*dt)
 const key=k=>controls[k]||tapped[k]?1:0
 look((key('ArrowRight')-key('ArrowLeft'))*dt*1.7,(key('ArrowDown')-key('ArrowUp'))*dt*1.3)
 let side=key('KeyD')-key('KeyA')+stick[0],forward=key('KeyW')-key('KeyS')-stick[1],n=Math.hypot(side,forward)
 let sin=Math.sin(s.yaw),cos=Math.cos(s.yaw),run=key('ShiftLeft')||key('ShiftRight')||Math.hypot(...stick)>.92
 let speed=(run?28:14)*(1+.1*s.ranks.boost)*Math.min(1,n)
 s.speed+=(speed-s.speed)*(1-Math.exp(-9*dt))
 if(n>.01){
  let d=s.speed*dt/n,dx=(side*cos-forward*sin)*d,dz=(-forward*cos-side*sin)*d
  let x=clamp(s.x+dx,-490,490),z=clamp(s.z+dz,-558,556)
  if(x!==s.x+dx||z!==s.z+dz)message('작전 구역 경계')
  const near=town.nearby(x,z,4.6)
  for(let o of near)if(!o.p)damage(o,1)
  if(!near.some(o=>o.p)){s.x=x;s.z=z}
  else{
   if(!town.nearby(x,s.z,4.6).some(o=>o.p))s.x=x
   if(!town.nearby(s.x,z,4.6).some(o=>o.p))s.z=z
   for(let o of near)if(o.p)damage(o,dt*(run?13:5))
  }
  let old=s.phase;s.phase+=dt*s.speed*.42
  if(Math.floor(old/Math.PI)!==Math.floor(s.phase/Math.PI)){cue('step');s.impact.kick('step',Math.floor(s.phase/Math.PI)%2?1:-1,run?1:.61)}
 }
 if(s.echo&&s.time>=s.echo.at){
  const {point,radius,share}=s.echo;s.echo=null
  effects.ring(point,radius,0xff8246);cue('major');s.impact.kick('stomp',0,.54)
  for(const o of targets(s,point,radius))damage(o,'stomp',share)
 }
 if(key('Space')&&!s.stomp){
  const radius=34+5*(s.ranks.stomp-1)
  if(s.ranks.echo)s.echo={point:new V(s.x,0,s.z),at:s.time+.7,radius,share:.30+.10*s.ranks.echo}
  town.ground.crater(s.x,s.z,16);s.stomp=s.stompTime;s.impact.kick('stomp');s.bite=.7;cue('roar');cue('major')
  effects.ring(new V(s.x,0,s.z),radius)
  for(let i=0;i<12;i++)effects.blast(new V(s.x+9*Math.sin(i*.524),.2,s.z+9*Math.cos(i*.524)),2.6)
  for(let o of targets(s,new V(s.x,0,s.z),radius))damage(o,'stomp')
 }
 const move=Math.min(1,s.speed/13),pitch=s.pitch
 const elevation=town.ground.height(s.x,s.z)
 const origin=new V(s.x,elevation+10.9+Math.sin(s.time*2)*.06+move*.22*Math.cos(s.phase*2),s.z)
 const center=origin.clone();center.y=elevation+7
 if(s.army){
  s.army.tick(dt,center)
  if(s.hp<=0){gameOver(true);return}
 }
 s.rockets.tick(dt,origin)
 automatic(s,dt,effects,damage,origin)
 const {dir,hit,sight=hit}=aimView(s,camera,origin,pitch,dt)
 s.target=hit.obj?.p&&hit.obj.hp===hit.obj.max&&effects.obscures(origin,hit.point)?null:hit.obj
 s.aimPoint=sight.point
 s.flame.tick(s,dt,!!key('KeyR')||flameBurst>0,origin,dir,hit,damage,effects)
 flameBurst=s.flame.cooling?0:Math.max(0,flameBurst-dt)
 if((key('gun')||key('KeyF'))&&!s.gun){
  s.gun=.104/(1+.15*(s.ranks.gun-1));s.recoil=.013;s.shots++
  const n=1+s.ranks.barrels
  s.impact.kick('gun',s.shots%2?1:-1,1+s.ranks.barrels*.095)
  cue('shot')
  for(let i=0;i<n;i++){
   const side=(s.shots+i)%2?1:-1,offset=side*(1.7+.68*i)
   const from=origin.clone().add(new V(cos*offset-sin*3,-1.45-.42*(i%2),-sin*offset-cos*3))
   // Extra barrels have distinct trajectories, with the first shot on the crosshair.
   let strike=hit
   if(i){
    const spread=side*.012*Math.ceil(i/2)
    const aimDir=dir.clone().add(new V(cos*spread,.003*i,-sin*spread)).normalize()
    strike=town.trace(origin,aimDir)
    if(s.army)strike=s.army.trace(origin,aimDir,strike)
   }
   effects.beam(from,strike.point,.12);effects.puff(from,1.8,.15,true)
   if(strike.dist<490){
    effects.blast(strike.point,i?.7:1.35)
    if(strike.point.y<1)town.ground.crater(strike.point.x,strike.point.z,3.3)
    damage(strike.obj,'gun',strike.obj?.enemy?(1+.38*(n-1))/n:1)
   }
  }
 }
 if((key('missile')||key('KeyE'))&&!s.missile){
  s.missile=s.missileTime
  s.rockets.fire(hit,origin)
 }
 town.move(dt,s.time,s.x,s.z,lean(),s.yaw,s.third);tapped={}
 rex.root.position.set(s.x,elevation,s.z);rex.root.rotation.y=s.yaw;rex.root.visible=s.third
 if(s.third||s.flame.active)rex.animate(s.time,s.phase,move,s.bite,pitch+s.recoil,s.flame.open)
 if(s.flame.active){
  const reach=flameRange(s.ranks.flame)
  const end=hit.dist<reach?hit.point:origin.clone().addScaledVector(dir,reach)
  const mouth=rex.mouth(new V())
  // Close cover can be nearer than the animated snout.
  if(mouth.distanceTo(origin)>hit.dist)mouth.lerpVectors(origin,end,.42)
  effects.breathe(mouth,end,s.time,s.yaw,s.third,dt)
 }
 s.impact.update(s,camera,dt,move,side,forward,aimTilt,aimPitch)
 aimTilt*=Math.exp(-6*dt);aimPitch*=Math.exp(-6*dt)
 sun.position.set(s.x+42,220,s.z-92);sun.target.position.set(s.x,0,s.z)
 scene.userData.sky.position.copy(camera.position)
 sun.shadow.autoUpdate=false
 if(renderer.shadowMap.enabled&&s.time>=shadowDue){
  sun.shadow.needsUpdate=true;shadowDue=s.time+(quality.value==='fine'?.033:.095)
 }
 effects.flush();camera.updateMatrixWorld()
 HUD(s,camera)
 if(s.xp>=s.need)levelUp()
}
function render(now){
 requestAnimationFrame(render)
 let raw=(now-prev)/1000,dt=clamp(raw,0,.09);prev=now
 if(state!=='hangar'&&state!=='play')return
 if(state==='play')step(dt)
 else{
  if(auto)angle-=dt*.135
  let d=zoom*Math.max(26,30/Math.max(.45,camera.aspect))
  camera.position.set(Math.sin(angle)*d*Math.cos(orbit),5+Math.sin(orbit)*d,-Math.cos(angle)*d*Math.cos(orbit))
  camera.lookAt(0,5.4+(1-zoom)*4,Math.min(0,(zoom-1)*5));rex.animate(now*.001,0,0,.16,0)
 }
 if(state==='play'&&quality.value==='auto'&&raw>0){
  total+=Math.min(raw,.12);frames++
  if(frames>=24||total>.85){
   const avg=total/frames,old=adaptive
   stable=avg<.018?stable+total:0
   if(avg>.024&&frames>=6)adaptive=Math.max(.54,adaptive*.85)
   else if(stable>4&&adaptive<1){adaptive=Math.min(1,adaptive+.06);stable=0}
   if(old!==adaptive)resize()
   frames=0;total=0
  }
 }
 drawScene()
}
function drawScene(){
 renderer.render(scene,camera)
 if(state==='play'&&quality.value!=='fast')return blurWorld(s.impact,lean())
 return false
}
requestAnimationFrame(render)
