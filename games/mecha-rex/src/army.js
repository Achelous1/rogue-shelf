import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {cue} from './effects'

const V=T.Vector3, PI=Math.PI
// One shared vertex-coloured mesh per vehicle type, with the rotors animated separately.
function model(air){
 const parts=[]
 const olive=0x5a664a,steel=0x364036,dark=0x1d242b,glass=0x244961,red=0xff2915
 function add(g,col,x,y,z){
  g.translate(x,y,z)
  const c=new T.Color(col),a=[]
  for(let i=0;i<g.attributes.position.count;i++)a.push(c.r,c.g,c.b)
  g.setAttribute('color',new T.Float32BufferAttribute(a,3));parts.push(g)
 }
 const box=(col,x,y,z,w,h,d,rx=0)=>add(new T.BoxGeometry(w,h,d).rotateX(rx),col,x,y,z)
 const tube=(col,x,y,z,r,h,rx=0,rz=0)=>add(new T.CylinderGeometry(r,r,h,10).rotateX(rx).rotateZ(rz),col,x,y,z)
 if(air){
  add(new T.SphereGeometry(1,14,10).scale(1.75,1.62,3.8),olive,0,0,0)
  add(new T.SphereGeometry(1,14,10).scale(1.52,1.17,2.1),glass,0,.24,-1.84)
  box(dark,0,.48,-3.58,.16,1.86,.22,.58)
  box(steel,0,1,1.2,2.55,1.16,3.75)
  tube(dark,0,1.93,0,.22,1.28)
  add(new T.CylinderGeometry(.36,.95,7,8).rotateX(1.4),olive,0,.7,5.2)
  box(steel,0,1.94,8.4,.39,3.5,1.24,.3)
  box(red,0,3.6,8.91,.46,.25,1.32)
  box(olive,0,1.26,6.94,4,.17,1)
  box(dark,0,-1.06,-2.76,.9,.75,1.05)
  box(red,0,-1.15,-3.32,.6,.3,.1)
  for(let i of [-1,1]){
   box(steel,i*2.75,0,.29,3.25,.28,1.85)
   tube(dark,i*3.54,-.48,.2,.58,2.66,PI/2)
   for(let j of [-1,1])tube(red,i*3.54+j*.2,-.48,-1.17,.145,.1,PI/2)
   tube(dark,i*.97,1.14,2.1,.45,2.48,PI/2)
   box(dark,i*1.26,-1.5,.43,.18,1.48,.21)
   tube(dark,i*1.26,-2.19,.44,.41,.36,0,PI/2)
  }
 }else{
  box(olive,0,.05,0,4.96,1.63,7.6)
  box(olive,0,.22,-3.65,4.94,1.34,1.72,-.5)
  tube(steel,0,1,0,1.99,.49)
  box(olive,0,1.55,.22,3.8,1.2,3.95)
  box(steel,0,1.7,-1.76,1.42,.93,.82)
  tube(steel,0,1.85,-4.31,.25,5.8,PI/2+.077)
  tube(dark,0,2.04,-6.94,.33,1.03,PI/2+.077)
  tube(steel,.76,2.22,.42,.69,.28)
  tube(dark,-1.36,3.18,1.31,.036,2.91)
  box(dark,-.78,2.31,0,.94,.41,.66)
  box(red,-.78,2.3,-.35,.75,.2,.09)
  for(let i of [-1,1]){
   box(dark,2.23*i,-.76,0,1.25,1.6,7.84)
   box(steel,2.36*i,.22,0,1.29,.62,8.07)
   for(let j=-3;j<=3;j++){
    tube(steel,i*2.84,-.83,j*1.05,.52,.15,0,PI/2)
    box(olive,i*2.9,.03,j*1.12,.34,.97,1.02)
   }
   box(red,i*2.27,.33,-4.08,.8,.28,.14)
   box(dark,i*1.89,1.68,0,.12,.38,3.24)
   box(0xf5d690,i*1.88,.66,-4.27,.58,.26,.25)
  }
 }
 const result=mergeGeometries(parts)
 for(const geo of parts)geo.dispose()
 return result
}
export function army(s,fx,damage){
 const town=s.city, units=s.enemies, rounds=[]
 const hulls=[model(false),model(true)]
 const paint=new T.MeshLambertMaterial({vertexColors:true})
 const blade=new T.BoxGeometry(13,.085,.32),rotor=new T.MeshLambertMaterial({color:0x242831})
 const shell=new T.SphereGeometry(.58,8,6),hot=new T.MeshBasicMaterial({color:0xff4729})
 const ray=new T.Ray(),sphere=new T.Sphere(),point=new V()
 let spawnIn=0,serial=0,elapsed=0
 function clean(){
  // The shared assets may no longer have a visible instance at the end of a run.
  for(const obj of [...hulls,paint,blade,rotor,shell,hot])obj.dispose()
 }
 function spawn(air,angle,d){
  const x=s.x-Math.sin(angle)*d,z=s.z-Math.cos(angle)*d
  if(Math.abs(x)>540||Math.abs(z)>600)return false
  const y=air?19+Math.random()*3:town.ground.height(x,z)+1.55
  if(town.blocked(x,z,air?5:3,y-1)||units.some(o=>Math.hypot(o.x-x,o.z-z)<12))return false
  const origin=new V(s.x,town.ground.height(s.x,s.z)+8,s.z)
  const delta=new V(x,y,z).sub(origin)
  if(town.trace(origin,delta.clone().normalize(),delta.length(),true).obj)return false
  const mesh=new T.Mesh(hulls[+air],paint)
  mesh.castShadow=true;mesh.position.set(x,y,z)
  if(air){
   const hub=new T.Group();hub.position.y=2.56
   for(let i=0;i<2;i++){const m=new T.Mesh(blade,rotor);m.rotation.y=i*PI/2;hub.add(m)}
   mesh.add(hub)
  }
  const hp=(air?9:12)+Math.floor((s.wave-1)*1.7)
  units.push({enemy:true,kind:air?'공격 헬기':'전차',air,x,z,y,hp,max:hp,mesh,radius:air?3.5:3.25,
   contact:0,reload:2.7+serial%4*.87,blocked:0,phase:serial++*2.3,visible:true})
  fx.root.add(mesh)
  return true
 }
 // Rank angular sectors by their distance from the existing formation. Probe
 // several openings per sector so urban street canyons still provide valid spawns.
 function reinforce(air=serial%3===1 || (s.wave>2&&serial%4===0),preferred){
  const bearings=units.filter(u=>!u.dead).map(u=>Math.atan2(s.x-u.x,s.z-u.z))
  const sectors=[]
  for(let i=0;i<12;i++){
   const a=s.yaw+i*PI/6
   const separation=Math.min(PI,...bearings.map(b=>Math.acos(Math.cos(a-b))))
   const weight=preferred==null?0:8*Math.cos(a-preferred)
   sectors.push({a,score:separation+weight+Math.random()*.36})
  }
  sectors.sort((a,b)=>b.score-a.score)
  for(const {a} of sectors){
   for(let attempt=0;attempt<3;attempt++){
    const angle=a+(Math.random()-.5)*(attempt?.48:.14)
    if(spawn(air,angle,attempt===2?36+Math.random()*13:52+Math.random()*38))return true
   }
  }
  return false
 }
 function trace(origin,dir,hit){
  ray.set(origin,dir)
  for(const u of units){
   if(u.dead)continue
   sphere.center.copy(u.mesh.position);sphere.radius=u.radius
   if(ray.intersectSphere(sphere,point)&&origin.distanceTo(point)<hit.dist){
    hit={obj:u,point:point.clone(),dist:origin.distanceTo(point)}
   }
  }
  return hit
 }
 function shoot(u,player){
  const pos=u.mesh.position.clone();pos.y+=u.air?-1:1.78
  const dir=player.clone().sub(pos),range=dir.length()
  dir.normalize()
  if(town.trace(pos,dir,range,true).obj)return
  const obj=new T.Mesh(shell,hot);obj.position.copy(pos)
  fx.root.add(obj)
  rounds.push({obj,from:pos,vel:dir.multiplyScalar(u.air?69:57),left:range,damage:(u.air?7:11)+Math.floor(s.wave*.8)})
  fx.puff(pos,4,.22,true);cue('incoming')
 }
 function tick(dt,player){
  const wave=1+Math.floor(s.time/30)
  if(wave!==s.wave){
   s.wave=wave;s.notice='제 '+wave+'파  ·  증원 부대 접근';s.noticeT=2;spawnIn=0
  }
  if(!serial){
   if(!spawn(false,s.yaw,72))reinforce(false,s.yaw)
   const flank=Math.random()<.5?1:-1
   reinforce(true,s.yaw+flank*PI/2)
   reinforce(false,s.yaw+PI)
   spawnIn=4
  }
  spawnIn-=dt
  if(spawnIn<=0&&units.length<Math.min(12,3+s.wave)){
   reinforce();spawnIn=Math.max(1.25,4.3-s.wave*.31)
  }
  elapsed-=dt
  for(let i=units.length-1;i>=0;i--){
   const u=units[i],dx=player.x-u.x,dz=player.z-u.z,d=Math.hypot(dx,dz)||.001
   if(u.dead||d>165||u.blocked>5){
    fx.root.remove(u.mesh);units.splice(i,1);continue
   }
   u.contact=Math.max(0,u.contact-dt)
   if(!u.air&&d<6.8&&!u.contact){
    damage(u,'ram');u.contact=.55
    if(u.dead)continue
   }
   if(elapsed<=0){
    const path=player.clone().sub(u.mesh.position)
    u.visible=!town.trace(u.mesh.position,path.clone().normalize(),path.length(),true).obj
   }
   u.blocked=u.visible?0:u.blocked+dt
   const advance=(d>(u.air?64:24)?(u.air?10:7):0)*dt
   const side=u.air?Math.sin(s.time*.86+u.phase)*5*dt:0
   const x=u.x+(dx*advance-dz*side)/d,z=u.z+(dz*advance+dx*side)/d
   if(!town.blocked(x,z,u.air?4:3,u.y-1)&&!units.some(v=>u!==v&&u.air===v.air&&Math.hypot(x-v.x,z-v.z)<9)){
    u.x=x;u.z=z
   }
   u.y=u.air?19+2*Math.sin(s.time+u.phase):town.ground.height(u.x,u.z)+1.55
   u.mesh.position.set(u.x,u.y,u.z);u.mesh.rotation.y=Math.atan2(-dx,-dz)
   if(u.air){u.mesh.children[0].rotation.y+=dt*22;u.mesh.rotation.x=-.12;u.mesh.rotation.z=-Math.sin(s.time*.86+u.phase)*.09}
   u.reload-=dt
   if(u.reload<=0&&u.visible&&d<132){
    shoot(u,player);u.reload=Math.max(1.65,(u.air?3.4:4.6)-s.wave*.13)+Math.random()*.65
   }
  }
  if(elapsed<=0)elapsed=.28
  for(let i=rounds.length-1;i>=0;i--){
   const b=rounds[i],p=b.obj.position,start=p.clone(),speed=b.vel.length()
   const travel=Math.min(speed*dt,b.left),dir=b.vel.clone().normalize()
   const wall=town.trace(start,dir,travel,true)
   p.addScaledVector(dir,wall.dist);b.left-=travel
   fx.beam(start,p,.33,0xff4621,.12)
   if(!wall.obj&&p.distanceTo(player)<5.6){
    if(!s.grace){
     s.hp=Math.max(0,s.hp-b.damage);s.hurt=.56;s.grace=.42
     s.hitFrom=Math.atan2(b.from.x-s.x,s.z-b.from.z);s.impact.kick('hurt',Math.sin(s.hitFrom+s.yaw));cue('hurt')
    }
    b.left=0
   }
   if(b.left<=0||wall.obj){
    fx.puff(p,5,.28,true);fx.root.remove(b.obj);rounds.splice(i,1)
   }
  }
 }
 return {tick,trace,clean}
}
