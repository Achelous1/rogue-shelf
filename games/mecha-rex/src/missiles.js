import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
import {cue} from './effects'
import {targets} from './upgrades'

const V=T.Vector3
const GAP=.35, SPEED=58, TRAIL_STEP=.68

// A single draw call for all exhaust trails. The puffs stay in world space,
// expand, drift upwards and fade independently of the missile that emitted them.
function smoke(root){
 const capacity=1152,geo=new T.BufferGeometry()
 const xyz=new T.BufferAttribute(new Float32Array(capacity*3),3)
 const birth=new T.BufferAttribute(new Float32Array(capacity).fill(-10),1)
 geo.setAttribute('position',xyz);geo.setAttribute('birth',birth)
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{time:{value:0},height:{value:1}},
  vertexShader:`
   attribute float birth;
   uniform float time,height;
   varying float age,seed;
   void main(){
    age=clamp((time-birth)/1.25,0.,1.);
    seed=fract(sin(birth*154.3)*1342.);
    vec3 p=position+vec3((seed-.5)*age,1.45*age*age,0.);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp((1.65+age*(2.7+seed))*height*projectionMatrix[1][1]/max(1.,-2.*eye.z),1.,154.);
   }`,
  fragmentShader:`
   varying float age,seed;
   void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float d=length(q)+.095*sin(q.x*6.+seed*17.)*sin(q.y*7.-age*3.);
    float opacity=(1.-smoothstep(.15,1.,d))*(1.-age)*.62;
    if(opacity<.01)discard;
    vec3 gray=mix(vec3(.13,.14,.16),vec3(.72,.75,.8),.55+.3*q.y+seed*.15);
    gl_FragColor=vec4(mix(vec3(1.,.45,.1),gray,smoothstep(0.,.09,age)),opacity);
    #include <colorspace_fragment>
   }`
 })
 const points=new T.Points(geo,mat),size=new T.Vector2()
 points.name='exhaust';points.frustumCulled=false
 points.onBeforeRender=renderer=>{mat.uniforms.height.value=renderer.getDrawingBufferSize(size).y}
 root.add(points)
 let cursor=0
 return {
  emit(p,time){
   xyz.setXYZ(cursor,p.x,p.y,p.z);birth.setX(cursor,time)
   cursor=(cursor+1)%capacity
   xyz.needsUpdate=birth.needsUpdate=true
  },
  tick(t){mat.uniforms.time.value=t}
 }
}

// Local +Z points toward the nose. The nozzle glow is visible from the cockpit.
function missileModel(){
 const group=new T.Group()
 const metal=new T.MeshPhongMaterial({color:0x586673,shininess:65})
 const band=new T.MeshPhongMaterial({color:0xff6d1d})
 const nozzle=new T.MeshBasicMaterial({color:0xffec9a})
 function body(a,b,len,z,m){
  const part=new T.Mesh(new T.CylinderGeometry(a,b,len,12).rotateX(Math.PI/2),m)
  part.position.z=z;group.add(part);return part
 }
 body(.29,.29,1.9,0,metal);body(.02,.29,.71,1.3,band)
 body(.31,.31,.16,.59,band);body(.26,.35,.25,-1,metal)
 for(let i=0;i<4;i++){
  const fin=new T.Mesh(new T.BoxGeometry(.26,.06,.64),metal)
  const a=i*Math.PI/2;fin.position.set(Math.cos(a)*.38,Math.sin(a)*.38,-.66)
  fin.rotation.z=a;group.add(fin)
 }
 // The casing and fins are rigid. Bake the local transforms and colours once.
 const parts=group.children.map(part=>{
  part.updateMatrix()
  const g=part.geometry.applyMatrix4(part.matrix)
  const colors=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3)
  for(let i=0;i<colors.count;i++)part.material.color.toArray(colors.array,i*3)
  g.setAttribute('color',colors)
  return g
 })
 group.clear()
 const hull=mergeGeometries(parts)
 for(const g of parts)g.dispose()
 metal.vertexColors=true;metal.color.setHex(0xffffff);band.dispose()
 group.add(new T.Mesh(hull,metal))
 body(.28,.035,1.85,-2.02,nozzle)
 const plume=body(.44,.03,2.85,-2.49,new T.MeshBasicMaterial({
  color:0xff6008,transparent:true,opacity:.74,blending:T.AdditiveBlending,depthWrite:false
 }))
 plume.name='plume'
 return group
}

export function missiles(s,fx,damage){
 const trail=smoke(fx.root),model=missileModel(),pool=[],flights=[]
 let pending=null
 function launch(volley,side,origin){
  let mesh=pool.find(o=>!o.visible)
  if(!mesh){
   mesh=model.clone();pool.push(mesh);fx.root.add(mesh)
  }
  const sin=Math.sin(s.yaw),cos=Math.cos(s.yaw)
  const start=origin.clone().add(new V(cos*side*2.55-sin*3,-3.42,-sin*side*2.55-cos*3))
  const end=volley.point.clone(),d=start.distanceTo(end)
  const lateral=side*Math.min(8,d*.105)*(1+.18*Math.floor(volley.index/2))
  const arc=new V(cos*lateral,Math.min(20,d*.18),-sin*lateral)
  const duration=Math.max(.44,d/SPEED+.13)
  mesh.name='missile';mesh.visible=true;mesh.position.copy(start)
  mesh.lookAt(end.clone().addScaledVector(arc,4))
  flights.push({mesh,start,end,arc,elapsed:0,duration,volley,carry:0})
  s.recoil=.03;s.impact.kick('launch',side);s.missileFlash=.16
  fx.puff(start,2.7,.19,true);cue('launch')
 }
 function fire(hit,origin){
  const enemy=hit.obj?.enemy?hit.obj:null
  const point=enemy?enemy.mesh.position.clone():hit.point.clone()
  const level=s.ranks.salvo
  const volley={point,enemy,rank:s.ranks.missile,launchedAt:s.time,hasAim:hit.dist<490,
   count:2+2*level,index:0,gap:GAP-.065*level}
  launch(volley,-1,origin)
  pending=volley
 }
 function impact(at,direct,{rank,count}){
  fx.blast(at,5.4,true);cue('major')
  if(at.y<9)s.city.ground.crater(at.x,at.z,11)
  const radius=17+4*(rank-1)
  // Split the military damage budget across the salvo, with a smaller bonus per extra pair.
  const share=o=>o?.enemy?(1+.05*(count-2))/count:.5
  damage(direct,'missile',share(direct))
  for(const o of targets(s,at,radius))if(o!==direct)damage(o,'splash',share(o))
  const distance=Math.hypot(at.x-s.x,at.z-s.z)
  const side=((at.x-s.x)*Math.cos(s.yaw)-(at.z-s.z)*Math.sin(s.yaw))/(distance||1)
  s.impact.kick('blast',side,Math.max(0,1-distance/155))
 }
 function advance(m,dt){
  const {mesh,start,end,arc,volley}=m
  m.elapsed+=dt
  const t=Math.min(1,m.elapsed/m.duration)
  // Keep the initial lock when the pilot turns. Never transfer it to a new unit.
  if(volley.enemy&&!volley.enemy.dead&&s.enemies.includes(volley.enemy))end.copy(volley.enemy.mesh.position)
  const next=start.clone().lerp(end,t).addScaledVector(arc,4*t*(1-t))
  const dir=next.clone().sub(mesh.position),dist=dir.length()
  if(dist<1e-6)return t===1
  dir.divideScalar(dist)
  // Sweep the entire segment so fast frames cannot skip thin facades or vehicles.
  // Allow a small tolerance at the aimed surface for floating point error.
  const range=t===1&&volley.hasAim?dist+.05:dist
  let hit=s.city.trace(mesh.position,dir,range)
  if(s.army)hit=s.army.trace(mesh.position,dir,hit)
  const p=new V()
  for(let d=TRAIL_STEP-m.carry;d<=Math.min(dist,hit.dist);d+=TRAIL_STEP){
   p.copy(mesh.position).addScaledVector(dir,d-1.3)
   if(p.distanceToSquared(start)>1.8)trail.emit(p,s.time-(1-d/dist)*dt)
  }
  m.carry=(m.carry+hit.dist)%TRAIL_STEP
  mesh.lookAt(next);mesh.position.copy(hit.point)
  mesh.getObjectByName('plume').scale.z=.88+Math.random()*.25
  if(hit.obj||hit.dist<dist||t===1){
   if(hit.obj||hit.dist<dist||volley.hasAim)impact(hit.point,hit.obj,volley)
   return true
  }
  return false
 }
 function tick(dt,origin){
  trail.tick(s.time)
  for(let i=flights.length-1;i>=0;i--){
   const m=flights[i]
   if(advance(m,dt)){
    m.mesh.visible=false;flights.splice(i,1)
   }
  }
  if(pending&&s.time-pending.launchedAt>=(pending.index+1)*pending.gap-1e-8){
   pending.index++
   launch(pending,pending.index%2?1:-1,origin)
   if(pending.index===pending.count-1)pending=null
  }
 }
 return {fire,tick}
}
