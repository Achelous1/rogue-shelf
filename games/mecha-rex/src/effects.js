import {fireJet} from './fire-jet'
import {billboards} from './billboards'
import {collapses} from './collapse'
import * as T from 'three'
const V=T.Vector3,rand=Math.random
export function FX(scene){
 const ruins=collapses(scene,()=>cue('rumble'))
 const debris=[],lights=[],pool=[],lines=[]
 const g=new T.BoxGeometry(),chunk=new T.InstancedMesh(g,new T.MeshLambertMaterial(),1100)
 chunk.frustumCulled=false;scene.add(chunk)
 const dummy=new T.Object3D(),color=new T.Color()
 const floor=new T.CylinderGeometry(1,1,.025,16),char=new T.MeshBasicMaterial({color:0x252326})
 const marks=new T.InstancedMesh(floor,char,110)
 marks.frustumCulled=false;marks.count=0;scene.add(marks)
 let markIndex=0
 const tex=document.createElement('canvas');tex.width=tex.height=128
 let c=tex.getContext('2d'),gradient=c.createRadialGradient(64,64,0,64,64,64)
 gradient.addColorStop(0,'white');gradient.addColorStop(.42,'#ffffffaa');gradient.addColorStop(1,'#ffffff00')
 c.fillStyle=gradient;c.fillRect(0,0,128,128)
 let map=new T.CanvasTexture(tex)
 const jet=fireJet(scene)
 const smoke=billboards(scene,map,175),flame=billboards(scene,map,175,true)
 function puff(p,size,life,fire){
  let o=pool.find(o=>!o.visible)
  if(!o&&pool.length<175){
   o={position:new V(),vel:new V(),color:new T.Color()};pool.push(o)
  }
  if(!o)return
  o.visible=true;o.position.copy(p);o.size=size;o.life=life;o.fire=fire;o.age=0
  o.color.setHex(fire?0xff8b16:rand()>.6?0x514c49:0x847e75)
  o.vel.set(rand()-.5,1+rand()*3,rand()-.5)
 }
 function flush(){
  for(const o of pool)if(o.visible){
   const batch=o.fire?flame:smoke
   batch.add(o.position,o.size*(.45+o.age),o.color,(1-o.age)*(o.fire?1:.62))
  }
  smoke.flush();flame.flush();jet.flush()
 }
 function blast(p,s=1,big=false){
  if(p.y<4&&!big){
   dummy.position.set(p.x,p.y<.5?p.y-.02:.035,p.z)
   dummy.rotation.set(0,0,0);dummy.scale.set(s*1.2,1,s);dummy.updateMatrix()
   marks.setMatrixAt(markIndex,dummy.matrix);marks.instanceMatrix.needsUpdate=true
   marks.count=Math.min(110,marks.count+1);markIndex=(markIndex+1)%110
  }
  puff(p,s*5,.3,true)
  for(let j=0;j<(big?13:3);j++){
   let q=p.clone().add(new V((rand()-.5)*s*2,rand()*s,(rand()-.5)*s*2))
   puff(q,s*(2+rand()*2),big?2+rand()*2:.85,false)
   puff(q,s*2.6,.2+rand()*.45,true)
  }
  for(let i=0;i<(big?72:10);i++){
   let spark=rand()<.36
   debris.push({p:p.clone().add(new V(0,big?rand()*s*3:0,0)),v:new V(rand()-.5,rand()*.85,rand()-.5).multiplyScalar(Math.min(45,11+s*4)),s:s*(spark?.038:.06+rand()*.31),spark,col:spark?0xff9513:rand()>.6?0x9ea1a5:0x414144,life:spark?.65:2+rand()*2})
  }
  if(debris.length>1050)debris.splice(0,debris.length-1050)
  if(big)ring(p,s*3)
 }
 function ring(p,r,color=0xffbc6b){
  let m=new T.Mesh(new T.RingGeometry(.95,1,60),new T.MeshBasicMaterial({color,transparent:true,side:T.DoubleSide,depthWrite:false}))
  m.rotation.x=-Math.PI/2;m.position.set(p.x,.25,p.z);scene.add(m);lights.push({m,r,t:0})
 }
 const tracer=new T.MeshBasicMaterial({color:0xffdf79})
 const beams=new Map([[0xffdf79,tracer]])
 function beam(a,b,w=.09,tint=0xffdf79,life=.068){
  if(!beams.has(tint))beams.set(tint,new T.MeshBasicMaterial({color:tint}))
  let o=new T.Mesh(g,beams.get(tint));o.position.copy(a).lerp(b,.5);o.scale.set(w,w,a.distanceTo(b));o.lookAt(b)
  scene.add(o);lines.push({o,life})
 }
 function tick(dt){
  ruins.tick(dt)
  for(const l of [...lines])if((l.life-=dt)<=0){scene.remove(l.o);lines.splice(lines.indexOf(l),1)}
  for(const l of [...lights]){
   l.t+=dt*1.9;l.m.scale.setScalar(l.r*Math.sqrt(l.t));l.m.material.opacity=Math.max(0,1-l.t)
   if(l.t>=1){scene.remove(l.m);l.m.material.dispose();l.m.geometry.dispose();lights.splice(lights.indexOf(l),1)}
  }
  for(const o of pool)if(o.visible){
   o.age+=dt/o.life;o.position.addScaledVector(o.vel,dt)
   if(o.age>=1)o.visible=false
  }
  let n=0
  for(let i=debris.length-1;i>=0;i--){
   let d=debris[i];d.v.y-=32*dt;d.p.addScaledVector(d.v,dt)
   if(d.p.y<d.s*.45){d.p.y=d.s*.45;d.v.y*=-.22;d.v.x*=.6;d.v.z*=.6}
   if((d.life-=dt)<0){debris.splice(i,1);continue}
   dummy.position.copy(d.p);dummy.rotation.set(d.life*4,i,d.life*2)
   dummy.scale.setScalar(Math.min(1,d.life*3)*d.s);if(d.spark)dummy.scale.y*=5
   dummy.updateMatrix();chunk.setMatrixAt(n,dummy.matrix);chunk.setColorAt(n++,color.setHex(d.col))
  }
  chunk.count=n
  if(n)for(const b of [chunk.instanceMatrix,chunk.instanceColor]){
   b.clearUpdateRanges();b.addUpdateRange(0,n*b.itemSize);b.needsUpdate=true
  }
 }
 tick(0)
 function dispose(){
  ruins.dispose()
  const unique=new Set([g,floor,char,map,jet.texture,marks,...beams.values(),chunk])
  scene.traverse(o=>{if(o.material)unique.add(o.material);if(o.geometry&&!o.isSprite)unique.add(o.geometry)})
  scene.clear();for(const r of unique)r.dispose()
 }
 return {flush,breathe:jet.breathe,hiss:()=>cue('flame'),collapse:ruins.collapse,obscures:ruins.obscures,tick,blast,beam,puff,ring,dispose}
}
let ac,master,noise,muted=false
export function sound(on){
 if(!ac&&window.AudioContext){
  ac=new AudioContext();master=ac.createGain();master.connect(ac.destination)
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
  let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 }
 ac?.resume()
 if(on!==undefined)muted=!on
 if(master)master.gain.value=muted?0:.42
}
function note(f,end,length,volume,type){
 if(!ac||muted)return
 let t=ac.currentTime,g=ac.createGain(),o
 if(type==='noise'){
  o=ac.createBufferSource();o.buffer=noise
  let filter=ac.createBiquadFilter();filter.frequency.setValueAtTime(f,t);filter.frequency.exponentialRampToValueAtTime(end,t+length)
  o.connect(filter);filter.connect(g)
 }else{
  o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+length);o.connect(g)
 }
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+length)
 g.connect(master);o.start();o.stop(t+length)
}
export function cue(kind){
 if(kind==='flame'){note(1080,190,.36,.52,'noise');note(210,70,.31,.55,'noise')}
 if(kind==='rumble'){note(480,38,3.15,1.14,'noise');note(84,25,2.75,.8,'triangle')}
 if(kind==='steel'){note(1720,810,.102,.175,'sine');note(3200,490,.085,.47,'noise')}
 if(kind==='concrete'){note(1700,104,.115,.36,'noise');note(162,42,.11,.19,'triangle')}
 if(kind==='hurt'){note(190,36,.38,.65,'sawtooth');note(1700,150,.41,.7,'noise')}
 if(kind==='launch'){note(1850,260,.78,.74,'noise');note(225,63,.49,.43,'triangle')}
 if(kind==='incoming')note(250,70,.35,.28,'triangle')
 if(kind==='level'){note(523,1046,.5,.33,'sine');note(784,1568,.66,.25,'sine')}
 if(kind==='zap')note(950,155,.22,.17,'sawtooth')
 if(kind==='over'){note(330,55,1.1,.5,'triangle');note(494,82,1.25,.26,'sine')}
 if(kind==='click')note(660,1080,.12,.2,'sine')
 if(kind==='step'){note(96,24,.55,.76,'sine');note(780,90,.5,.62,'noise')}
 if(kind==='shot'){note(190,40,.25,.54,'triangle');note(5800,260,.32,.69,'noise')}
 if(kind==='major'){note(140,21,1.45,.94,'sine');note(3400,70,1.95,1.54,'noise')}
 if(kind==='roar'){note(100,26,1.75,.55,'sawtooth');note(116,36,1.64,.29,'triangle');note(950,100,1.82,.78,'noise')}
}
