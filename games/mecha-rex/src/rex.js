import {finish} from './surfaces'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const pi=Math.PI, V=T.Vector3
function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent?.add(g);return g
}
function metal(color,shine=35,specular=0x687682){
 return new T.MeshPhongMaterial({color,shininess:shine,specular,flatShading:true})
}
const armor=metal(0x454f5e), steel=metal(0x929daa), dark=metal(0x171d26), skin=metal(0x524944,12,0x312d28), gum=metal(0x551721), tooth=metal(0xffe1ab), glow=new T.MeshBasicMaterial({color:0xff641b}),hot=new T.MeshBasicMaterial({color:0xffe3a3}),red=new T.MeshBasicMaterial({color:0xff1a0a})
function mesh(g,geo,mat,x,y,z){
 const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m
}
function plate(g,m,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 const p=mesh(g,new RoundedBoxGeometry(w,h,d,1,Math.min(.16,w*.17,h*.17,d*.17)),m,x,y,z)
 p.rotation.set(rx,ry,rz);return p
}
function oval(g,m,x,y,z,w,h,d,tilt=0){
 const b=mesh(g,new T.SphereGeometry(1,24,16),m,x,y,z);b.scale.set(w,h,d);b.rotation.x=tilt;return b
}
function strut(g,m,r,s,a,b,n=10){
 const v=new V(...a),u=new V(...b),c=v.clone().lerp(u,.5)
 const obj=mesh(g,new T.CylinderGeometry(s,r,v.distanceTo(u),n),m,...c.toArray())
 obj.quaternion.setFromUnitVectors(new V(0,1,0),u.sub(v).normalize());return obj
}
// Cross sections run from the snout towards the back of the head.
function sculpt(g,m,sections){
 const p=[],ids=[],uv=[],N=40
 const controls=sections.map(([z,y,w,h])=>new V(z,y,w))
 const line=new T.CatmullRomCurve3(controls)
 const thick=new T.CatmullRomCurve3(sections.map(([z,y,w,h])=>new V(z,y,h)))
 sections=Array.from({length:46},(_,i)=>{
   const q=line.getPoint(i/45);return [q.x,q.y,q.z,thick.getPoint(i/45).z]
 })
 sections.forEach(([z,y,w,h],i)=>{
  for(let j=0;j<N;j++){
   uv.push(j/N*4,z*.53);let t=j/N*2*pi,sign=a=>Math.sign(a)*Math.pow(Math.abs(a),.72)
   p.push(w*sign(Math.cos(t)),y+h*sign(Math.sin(t)),z)
   if(i){let a=i*N+j,b=i*N+(j+1)%N;ids.push(a-N,b-N,a,b-N,b,a)}
  }
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals()
 mesh(g,geo,m,0,0,0)
}
function batch(root){
 for(const child of [...root.children])if(child.isGroup)batch(child)
 const groups=new Map()
 for(const o of [...root.children]){
  if(!o.isMesh)continue
  o.updateMatrix()
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry
  if(o.material===skin&&o.scale.x>1.2){
   const uv=g.attributes.uv
   for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*5,uv.getY(j)*3)
  }
  g.applyMatrix4(o.matrix)
  if(!groups.has(o.material))groups.set(o.material,[])
  groups.get(o.material).push(g);root.remove(o)
 }
 for(const [mat,list] of groups){
  let o=mesh(root,mergeGeometries(list),mat,0,0,0);o.castShadow=true;o.receiveShadow=true
 }
}
function hose(g,m,r,points){
 const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p)))
 mesh(g,new T.TubeGeometry(curve,18,r,8,false),m,0,0,0)
}
function axle(g,s,x,y,z,r){
 const disc=(m,d,k,w)=>strut(g,m,r*d,r*d,[x,y,z],[x+s*r*k,y,z],w)
 disc(dark,1,.21,20);disc(steel,.83,.27,20);disc(armor,.68,.32,16);disc(dark,.48,.36,16);disc(glow,.31,.37,16);disc(steel,.21,.39,6)
 for(let j=0;j<8;j++){
  let a=j*pi/4,Y=y+.72*r*Math.sin(a),Z=z+.72*r*Math.cos(a)
  strut(g,dark,r*.088,r*.088,[x+s*r*.26,Y,Z],[x+s*r*.34,Y,Z],6)
 }
}
function halo(g,x,y,z,size,hex){
 const c=document.createElement('canvas');c.width=c.height=64
 let ctx=c.getContext('2d'),glo=ctx.createRadialGradient(32,32,0,32,32,32)
 glo.addColorStop(0,'#ffffffff');glo.addColorStop(.22,'#ffffff77');glo.addColorStop(.6,'#ffffff14');glo.addColorStop(1,'#ffffff00')
 ctx.fillStyle=glo;ctx.fillRect(0,0,64,64)
 const o=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),color:hex,blending:T.AdditiveBlending,depthWrite:false}))
 o.position.set(x,y,z);o.scale.setScalar(size);g.add(o)
}
export function makeRex(){
 finish(armor,steel,dark,skin,gum,tooth)
 const extra=[],root=group(),body=group(root,0,5.6,0)
 oval(body,skin,0,.2,0,2.15,2.25,3.75,.24)
 oval(body,armor,0,1,.1,2.3,1.96,3.15,.15)
 oval(body,dark,0,2.25,-2.5,1.57,2.75,1.83,-.48)
 oval(body,skin,0,2.8,-3,1.43,2.42,1.66,-.53)
 for(let i=0;i<6;i++){
  plate(body,i%2?armor:steel,0,2.95-.049*i*i,-1.35+i*.89,3.1-i*.25,.58,1,.18*i)
  plate(body,dark,0,3.27-.049*i*i,-1.35+i*.89,.96,.21,.64,.18*i)
  plate(body,glow,0,3.39-.049*i*i,-1.35+i*.89,.64,.05,.16,.18*i)
 }
 const head=group(body,0,4,-3.9),jaw=group(head,0,-.22,.45)
 sculpt(head,skin,[[-4.35,.26,0,0],[-4.19,.32,.78,.44],[-3.69,.39,1.06,.67],[-2.5,.44,1.08,.69],[-1.48,.62,1.22,.95],[-.55,.49,1.49,1.29],[.75,.4,1.47,1.44],[1.6,.14,.74,.84],[1.67,0,0,0]])
 sculpt(jaw,skin,[[-4.55,-.27,0,0],[-4.38,-.28,.75,.35],[-3.82,-.34,.97,.38],[-2.1,-.36,1.08,.32],[-.9,-.23,1.29,.58],[.12,-.1,1.08,.56],[.65,0,0,0]])
 oval(jaw,gum,0,-.03,-2.48,.89,.23,1.89)
 oval(head,gum,0,-.17,-2.12,1.01,.16,1.96)
 oval(head,gum,0,-.36,-.65,1.12,.85,.65)
 for(let i=0;i<6;i++)plate(head,i%2?armor:steel,0,1.1+Math.min(i,.5+i*.55)*.185,-3.52+i*.83,1.34+i*.15,.27,.99,.23)
 oval(jaw,metal(0x902e3c),0,.09,-2.3,.66,.22,1.47,-.12)
 plate(head,dark,0,1.64,.16,2.5,.31,1.55)
 for(let i=0;i<6;i++)plate(head,armor,0,1.825,.8-i*.23,1.86,.12,.11)
 let legs=[]
 for(const s of [-1,1]){
  for(let i=0;i<15;i++){
   let z=-4.04+i*.215,x=s*(.99+(i/14)*.11-(i<3?.29/(i+1):0)),h=.38+.2*Math.sin(i*2.2)**2
   strut(head,tooth,.12,.083,[x,-.09,z],[x*.99,-h*.6,z+.009],12)
   strut(head,tooth,.083,.005,[x*.99,-h*.6,z+.009],[x*.90,-h-.10,z+.105],12)
   strut(jaw,tooth,.11,.012,[x*.9,-.08,z-.3],[x*.86,h*.65,z-.26],8)
  }
  for(let j=0;j<3;j++){
   let x=s*(.11+j*.2)
   strut(head,tooth,.126,0,[x,-.05,-4.12],[x*.96,-.48,-4.07])
  }
  oval(head,skin,s*.87,.61,-3.86,.156,.216,.318)
  oval(head,dark,s*.929,.62,-3.92,.114,.125,.169)
  for(let j=0;j<3;j++){
   plate(head,armor,s*(.74+j*.135),1.01+j*.137,-3.46+j*.66,.47,.22,.78,.21,0,-s*.6)
   strut(head,steel,.061,.061,[s*(.87+j*.13),1.055+j*.137,-3.46+j*.66],[s*(.915+j*.13),1.112+j*.137,-3.46+j*.66],6)
  }
  axle(head,s,1.56,-.13,.22,.51)
  halo(head,s*1.62,1,-1.2,1.52,0xff2106)
  halo(head,s*1.5,.73,-1.45,.75,0xff8408)
  plate(jaw,armor,s*1.01,-.46,-1.22,.37,.48,1.67,-.17,s*-.22)
  for(let j=0;j<4;j++){
   plate(jaw,dark,s*(1.04+j*.046),-.45,-1.93+j*.22,.16,.3,.082,.27)
   hose(body,j%2?armor:dark,.091,[[s*(1.35+j*.07),3.68,-3.52],[s*(1.72+j*.05),3.18,-2.98],[s*(1.83+j*.066),2.62,-2.41],[s*2.09,1.43,-1]])
  }
  for(let j=0;j<5;j++){
   plate(body,j%2?dark:armor,s*(1.66+.13*Math.sin(j*.8)),.37+j*.34,-.21,1.31,.54,2.79,-.29,s*.1,s*.18)
  }
  oval(head,dark,s*1.22,.71,-1.33,.16,.36,.46)
  oval(head,glow,s*1.354,.74,-1.37,.12,.17,.2)
  oval(head,hot,s*1.45,.76,-1.42,.05,.09,.1)
  plate(head,armor,s*1.22,1.18,-.66,.74,.46,2.19,-.24,s*-.16,s*-.36)
  plate(head,dark,s*1.53,.98,.09,.58,.87,1.86,-.12)
  plate(head,steel,s*1.82,1.02,.16,.12,.58,1.13,-.12)
  strut(head,dark,.32,.34,[s*1.6,1,-.76],[s*1.6,1,-1.02])
  strut(head,red,.22,.2,[s*1.6,1,-1.03],[s*1.6,1,-1.1])
  oval(head,hot,s*1.6,1,-1.11,.1,.1,.06)
  for(let i=0;i<4;i++)plate(head,dark,s*1.9,1,.5-i*.23,.05,.45,.1,-.3)
  for(let i=0;i<3;i++)plate(head,i===0?steel:armor,s*1.41,-.04+i*.06,-.42+i*.55,.42,1,.67,.32,.04*s,-.12*s)
  for(let i=0;i<4;i++){
   plate(body,armor,s*1.34,1.74+i*.54,-2.33-i*.46,.5,1.12,1.86,-.58,0,s*.31)
   strut(body,steel,.12,.12,[s*(1.55+i*.12),1.6,-2.16],[s*(1.25+i*.1),3.72,-3.08])
  }
  for(let j=0;j<4;j++)plate(body,j%2?armor:steel,s*.72,1+j*.46,-4.03-j*.15,1.65,.54,.46,-.25,0,s*.47)
  for(let j=0;j<4;j++){
   plate(body,j%2?armor:dark,s*.77,.7-j*.48,-3.68+j*.37,1.71,.61,.85,-.49,s*-.19,s*.29)
   plate(body,steel,s*1.23,.78-j*.48,-3.995+j*.37,.5,.077,.125,-.49,s*-.19,s*.29)
  }
  axle(body,s,2.1,.32,-2.32,.42)
  plate(body,glow,s*.8,2,-4.66,.94,.12,.09,0,0,s*.47)
  // Rocket pods and dorsal cannons
  let pod=group(body,s*2.44,1.74,-1.42)
  plate(pod,dark,0,0,0,1.9,1.87,2.62)
  plate(pod,steel,0,.02,.13,2.04,2.01,2.32)
  plate(pod,armor,s,0,.13,.16,1.66,1.81)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   let x=i*.55,y=j*.55
   strut(pod,armor,.27,.26,[x,y,-1.25],[x,y,-1.42])
   strut(pod,dark,.228,.228,[x,y,-1.42],[x,y,-1.45])
   strut(pod,glow,.15,.09,[x,y,-1.455],[x,y,-1.51])
  }
  for(let i=-1;i<=1;i+=2){
   for(let j=-1;j<=1;j+=2){
    strut(pod,dark,.115,.115,[s*1.07,i*.72,.13+j*.76],[s*1.116,i*.72,.13+j*.76],10)
    strut(pod,steel,.074,.074,[s*1.1,i*.72,.13+j*.76],[s*1.14,i*.72,.13+j*.76],6)
   }
   plate(pod,dark,s*1.081,i*.48,.11,.04,.15,1.78)
   plate(pod,glow,s*1.109,i*.48,.28,.028,.076,.78)
  }
  for(let j=0;j<8;j++)plate(pod,dark,s*1.09,0,-.57+j*.19,.046,.64,.11,.35)
  axle(pod,s,.89,-.74,.58,.51)
  plate(pod,armor,0,0,1.39,1.6,1.68,.22)
  for(let j=0;j<6;j++)plate(pod,j===4?glow:dark,0,.62-j*.23,1.51,1.35,.14,.09)
  for(let j=0;j<3;j++)hose(body,j===1?steel:dark,.105,[[s*(2.1+j*.34),1.08,.11],[s*(2.01+j*.23),.98,1.23],[s*(1.72+j*.15),1.4,1.79],[s*1.44,1.4,1.52]])
  const cannon=group(body,s*1.63,3.24,.1);cannon.rotation.x=.13
  plate(cannon,dark,0,0,0,1.21,1.12,3)
  plate(cannon,armor,0,.24,.24,1.34,.95,2.86)
  for(let j=0;j<6;j++)plate(cannon,steel,0,.73,1.25-j*.32,1.07,.08,.13)
  for(let j=0;j<2;j++){
   let y=j*.78-.32
   strut(cannon,steel,.35,.28,[0,y,-1],[0,y,-4.45])
   strut(cannon,dark,.38,.36,[0,y,-3.93],[0,y,-4.55])
   strut(cannon,glow,.24,.24,[0,y,-4.51],[0,y,-4.57])
   strut(cannon,dark,.17,.17,[0,y,-4.55],[0,y,-4.59])
   for(let i=0;i<6;i++){
    let z=-1.55-i*.14
    strut(cannon,i===4?glow:dark,.37,.37,[0,y,z],[0,y,z-.089],16)
   }
   strut(cannon,armor,.37,.37,[0,y,-3.68],[0,y,-3.81],16)
   plate(cannon,glow,s*.305,y,-2.68,.06,.13,1.84)
  }
  for(let j=0;j<4;j++)plate(cannon,glow,0,.43-j*.228,1.688,.86,.084,.06)
  axle(cannon,s,.64,.12,.07,.51)
  for(let i=0;i<3;i++){
   const mount=group(cannon,s*(.96+.53*(i===2)),i===1?-.3:.32,0)
   extra.push({mount,i})
   plate(mount,armor,0,0,.14,.61,.64,2.62)
   plate(mount,dark,0,0,.84,.69,.68,.61)
   strut(mount,steel,.24,.18,[0,0,-1],[0,0,-4])
   for(let j=0;j<4;j++)strut(mount,j===1?glow:dark,.25,.25,[0,0,-1.3-j*.22],[0,0,-1.45-j*.22])
   strut(mount,dark,.24,.24,[0,0,-3.48],[0,0,-4.04])
   strut(mount,glow,.16,.16,[0,0,-4.04],[0,0,-4.09])
   plate(mount,glow,0,0,1.47,.44,.12,.05)
  }
  halo(cannon,0,.13,1.78,1.54,0xff6209)
  strut(body,skin,.51,.33,[s*1.88,.82,-2.53],[s*2.37,-.73,-1.95])
  strut(body,armor,.43,.28,[s*2.37,-.73,-1.95],[s*2.5,-1.34,-3.28])
  for(let i=0;i<3;i++)strut(body,steel,.15,0,[s*(2.34+i*.2),-1.3,-3.23],[s*(2.4+i*.2),-1.94,-3.73])
  const leg=group(root,s*1.62,5.37,.63),shin=group(leg,0,-2.62,-1.09),foot=group(shin,0,-2.25,1.26)
  oval(leg,skin,0,-.68,-.24,1.17,1.87,1.52,.44)
  plate(leg,armor,s*.7,-.9,-.29,1.03,2.89,2.34,.44)
  plate(leg,steel,s*1.19,-.61,-.18,.22,1.96,1.95,.44)
  for(let i=0;i<3;i++)plate(leg,dark,s*1.32,-.37-i*.28,-.24,.08,.12,1.11,.44)
  strut(shin,dark,.82,.82,[-.82,0,0],[.82,0,0])
  strut(shin,steel,.55,.55,[s*.8,0,0],[s*.92,0,0])
  strut(shin,glow,.3,.3,[s*.93,0,0],[s*.96,0,0])
  strut(shin,armor,.79,.52,[0,0,0],[0,-1.55,1.45])
  strut(shin,dark,.56,.57,[0,-1.55,1.45],[0,-2.46,1.27])
  for(let i=-1;i<=1;i+=2)strut(shin,steel,.14,.15,[i*.47,-.45,-.33],[i*.47,-2.03,.98])
  plate(foot,armor,0,.01,-.41,1.39,.89,2.23)
  for(let i=-1;i<=1;i++){
   plate(foot,steel,i*.62,-.1,-1.37,.61,.62,1.25,0,-.23*i)
   strut(foot,dark,.31,.01,[i*.69,-.07,-1.83],[i*.91,-.46,-2.65])
  }
  plate(shin,armor,0,.04,-.59,1.53,1.19,.78,-.16)
  plate(shin,dark,0,.13,-.99,1.23,.52,.13,-.16)
  plate(shin,glow,0,.13,-1.064,.77,.076,.045,-.16)
  plate(shin,steel,0,-.97,.05,1.25,1.42,.43,-.78)
  for(let j=0;j<3;j++)plate(shin,dark,0,-.66-j*.21,-.61+j*.205,.95,.109,.11,-.78)
  axle(shin,s,.92,0,0,.6)
  axle(leg,s,1.25,-.35,.57,.69)
  for(let j=-1;j<=1;j+=2){
   strut(shin,armor,.21,.21,[j*.62,-.34,.78],[j*.62,-1.14,1.68])
   strut(shin,steel,.11,.11,[j*.62,-1.14,1.68],[j*.62,-2.32,1.23])
   plate(foot,dark,.62*j,.19,-.38,.33,.38,1.84)
  }
  plate(shin,armor,0,-1.49,1.82,1.29,1.05,.48,.29)
  for(let i=0;i<4;i++)plate(shin,dark,0,-1.24-i*.18,2.12-i*.055,1.07,.1,.08)
  legs.push({leg,shin,foot,s})
 }
 let tail=group(body,0,.1,2)
 for(let i=0;i<10;i++){
  let r=1.53-i*.14,y=-i*.34+i*i*.018
  strut(tail,i%2?armor:dark,r,r-.15,[0,y,i],[0,y-.32+i*.036,i+1])
  plate(tail,steel,0,y+r-.11,i+.37,1.14*r,.26,1.1,-.24+i*.03)
  for(let s of [-1,1]){
   plate(tail,armor,s*r*.81,y+.18,i+.5,.31*r,r*1.13,1,-.12,0,s*-.26)
   if(i<7)plate(tail,glow,s*r*.96,y+.21,i+.58,.044,.085,.48,-.12)
  }
  if(i%2===0)plate(tail,glow,0,y+r+.03,i+.37,.69*r,.04,.13,-.24+i*.03)
 }
 batch(root)
 return {root,mouth(out){return head.localToWorld(out.set(0,-.94,-4.15))},equip(level){for(const {mount,i} of extra)mount.visible=i<level},animate(t,phase,moving,bite,pitch,breath=0){
  body.position.y=5.58+Math.sin(t*2.3)*.07+moving*.19*Math.cos(2*phase)-bite*.65
  body.rotation.z=Math.sin(phase)*.046*moving
  tail.rotation.y=.14*Math.sin(t*1.8)+moving*.09*Math.cos(phase)
  head.rotation.x=pitch*.6+.046*Math.cos(t*2)+bite*.22
  jaw.rotation.x=-.28-.095*Math.cos(t*2)-bite*.35-breath*.38
  for(const {leg,shin,foot,s} of legs){
   let angle=s*Math.sin(phase)*moving*.4,lift=Math.max(0,s*Math.cos(phase))*moving
   leg.rotation.x=angle+.15*lift;shin.rotation.x=-.56*lift-angle*.36;foot.rotation.x=-leg.rotation.x-shin.rotation.x
   leg.position.y=5.37-.36*Math.abs(angle)
  }
 }}
}
