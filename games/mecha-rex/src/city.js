import {spatial} from './spatial'
import {terrain} from './terrain'
import * as T from 'three'
import data from './map.json'
const [buildings,roads]=data
const random=Math.random,choose=a=>a[Math.floor(random()*a.length)],V=T.Vector3
function paint(size,draw){
 const c=document.createElement('canvas');c.width=c.height=size
 const ctx=c.getContext('2d');draw(ctx,size)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=size>1024?4:1
 return t
}
function windows(type){
 return paint(512,c=>{
 const glass=['#365467','#466175','#3d5366','#4e5155','#536b7a','#436071'][type]
 const walls=['#9eaab2','#212f3c','#c1b9ac','#9c9389','#455060','#bbc0bf'][type]
 c.fillStyle=walls;c.fillRect(0,0,512,512)
 const h=[47,62,38,46,57,42][type],w=[26,30,31,22,29,26][type]
 for(let i=0;i<512;i+=32)for(let j=0;j<512;j+=64){
  c.fillStyle='#151d29';c.fillRect(i,j,w+1,h+2)
  c.fillStyle=random()>.935?choose(['#ffcb84','#fff3d2','#ffd896']):glass;c.fillRect(i+2,j+2,w-2,h-2)
  c.fillStyle='rgba(6,14,25,'+random()*.54+')';c.fillRect(i+1,j+1,w-1,h-1)
  c.fillStyle='rgba(219,242,255,'+random()*.25+')';c.fillRect(i+2,j+2,w-2,random()*(h-4))
  c.fillStyle='#ffffff70';c.fillRect(i,j+h+2,32,1)
  if(type%2===1){c.fillStyle='#172331';c.fillRect(i,j+h*.64,32,2)}
 }
 })
}
export function roadMap(c,mini=false){
 const trace=(p)=>{c.beginPath();p.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.stroke()}
 c.fillStyle=mini?'#0a151ad9':'#80848a';c.fillRect(-640,-640,1280,1280)
 c.lineCap='round';c.lineJoin='round'
 for(let pass=0;pass<2;pass++)for(let [p,w] of roads){
  c.strokeStyle=pass?(mini?'#506676':'#424851'):'#939498'
  c.lineWidth=pass?w:w+4;trace(p)
 }
 if(mini)return
 c.lineCap='butt'
 for(let [p,w] of roads){
  if(w<8)continue
  for(let j=1;j<p.length;j++){
   let [x,z]=p[j-1],[a,b]=p[j],d=Math.hypot(a-x,b-z)
   c.save();c.translate(x,z);c.rotate(Math.atan2(b-z,a-x))
   c.strokeStyle='#dadcd9';c.lineWidth=.23;c.setLineDash([4,5])
   const n=Math.round(w/3.4)
   for(let i=1;i<n;i++)trace([[0,w*i/n-w/2],[d,w*i/n-w/2]])
   c.restore()
  }
 }
 c.save();c.rotate(-.368)
 c.fillStyle='#414852';c.fillRect(-17.5,-20,35,40)
 for(let k=0;k<4;k++){
  c.rotate(Math.PI/2)
  for(let x of [2.5,6,9.5,13]){
   c.fillStyle='#e1e4e3';c.fillRect(x-.26,34,.52,5)
   c.beginPath();c.moveTo(x-1.15,34);c.lineTo(x,31);c.lineTo(x+1.15,34);c.fill()
  }
 }
 for(let k=0;k<4;k++){
  c.rotate(Math.PI/2);c.fillStyle='#dadbd7'
  for(let i=-16;i<=16;i+=1.35)c.fillRect(i,-26,.74,5)
  c.fillRect(-16,-28,15,.5);c.fillStyle='#eda84e';c.fillRect(-.21,-560,.42,532)
 }
 c.restore()
 for(let i=0;i<180000;i++){c.fillStyle=random()>.5?'#10161d11':'#ffffff0a';c.fillRect(random()*1280-640,random()*1280-640,.7,.7)}
}
function signMap(){
 return paint(1024,c=>{
 let names=['메가 커피','강남 스퀘어','한빛 증권','서울 약국','PC  ARENA','강남  치과','노래방','K - MART','태양 은행','도시 서점','24시 편의점','스포츠 센터','서울 빌딩','한강 부동산','강남 호텔','테헤란로']
 c.textAlign='center';c.textBaseline='middle';c.font='bold 55px KR, sans-serif'
 names.forEach((name,i)=>{
  const y=Math.floor(i/2)*128,x=i%2*512
  c.fillStyle=['#f9bc34','#085872','#162434','#0b7869','#16152b','#1d6393','#bc2a3b','#db6c20'][i%8];c.fillRect(x,y,512,128)
  c.fillStyle=i%8?'white':'#21170c';c.fillText(name,x+256,y+64,480)
  c.fillRect(x+16,y+15,480,3)
 })
 })
}
function floorHit(poly,x,z,r){
 let inside=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  let [a,b]=poly[i],[u,v]=poly[j],dx=u-a,dz=v-b
  if((b>z)!=(v>z)&&x<dx*(z-b)/dz+a)inside=!inside
  let f=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
  if((a+dx*f-x)**2+(b+dz*f-z)**2<r*r)return true
 }
 return inside
}
export function city(scene){
 const solid=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const materials=Array.from({length:6},(_,i)=>new T.MeshLambertMaterial({map:windows(i),vertexColors:true,side:T.DoubleSide}))
 materials.push(solid,new T.MeshBasicMaterial({map:signMap(),side:T.DoubleSide,vertexColors:true}))
 const chunks=new Map(),blocks=[],obstacles=[],actors=[]
 const ground=terrain(scene,paint(4096,(c,n)=>{c.scale(n/1280,n/1280);c.translate(640,640);roadMap(c)}))
 const props=[],buildingsByTile=[]
 function bucket(i){
  if(!chunks.has(i))chunks.set(i,{p:[],colors:[],uv:[],roadside:i>=10006,i:i%8})
  return chunks.get(i)
 }
 function triangle(b,o,a,c,d,uv,colors){
  b.p.push(...a,...c,...d);b.uv.push(...uv);b.colors.push(...colors)
 }
 function quad(b,o,a,c,d,e,color,uv=[0,0,1,1],shade=1){
  const [u,v,r,s]=uv,col=new T.Color(color).toArray(),low=col.map(q=>q*shade)
  triangle(b,o,a,c,d,[u,v,r,v,r,s],[...low,...low,...col])
  triangle(b,o,d,e,a,[r,s,u,s,u,v],[...col,...col,...low])
 }
 function box(b,o,x,y,z,w,h,d,color){
  const p=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
  for(let i=0;i<4;i++){
   let [a,f]=p[i],[u,v]=p[(i+1)%4]
   quad(b,o,[a,y,f],[u,y,v],[u,y+h,v],[a,y+h,f],color,undefined,.72)
  }
  quad(b,o,...p.map(([a,f])=>[a,y+h,f]),color)
 }
 for(const [p,h] of buildings){
  const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]),x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2
  const radius=Math.max(...p.map(([a,b])=>Math.hypot(a-x,b-z)))
  // Use actual ground area rather than the bounding rectangle of a narrow or L-shaped lot.
  const area=Math.abs(p.reduce((sum,[a,b],i)=>{
   const [u,v]=p[(i+1)%p.length]
   return sum+a*v-b*u
  },0))*.5
  const hp=T.MathUtils.clamp(Math.round(16+.48*h+.36*Math.sqrt(area)),22,96)
  const o={x,z,h,p,radius,hp,max:hp,spans:[],kind:'건물'}
  blocks.push(o)
  const tile=8*(Math.floor((x+700)/220)+Math.floor((z+700)/220)*8)
  const walls=bucket(tile+Math.floor(random()*6)),roof=bucket(tile+6),sign=bucket(tile+7)
  for(const b of [walls,roof,sign])o.spans.push([b,b.p.length/3])
  const shade=choose([0xffffff,0xe4e7eb,0xd8d4ce,0xb9c7cd,0xabb0b9])
  for(let i=0;i<p.length;i++){
   const [a,b]=p[i],[u,v]=p[(i+1)%p.length],l=Math.hypot(u-a,v-b)
   quad(walls,o,[a,0,b],[u,0,v],[u,h,v],[a,h,b],shade,[0,0,Math.round(l/1.8)/16,Math.round(h/3.55)/8],.36)
   if(l>9&&h>9&&random()<.76){
    const k=Math.floor(random()*16),U=k%2/2,W=1-Math.floor(k/2)/8
    for(let side of [-.16,.16]){
     const point=(f,y)=>[a+(u-a)*f+(v-b)*side/l,y,b+(v-b)*f-(u-a)*side/l]
     const f=Math.min(.45,8/l)
     quad(sign,o,point(.5-f,3.7),point(.5+f,3.7),point(.5+f,6.9),point(.5-f,6.9),0xffffff,[U,W-.125,U+.5,W])
    }
   }
  }
  for(const face of T.ShapeUtils.triangulateShape(p.map(a=>new T.Vector2(...a)),[])){
   triangle(roof,o,...face.map(i=>[p[i][0],h,p[i][1]]),[0,0,0,0,0,0],Array(9).fill(.3))
  }
  if(radius>10&&floorHit(p,x,z,.01)){
   box(roof,o,x,h,z,6,2.5,6,0x92999c)
   if(h>50){box(roof,o,x,h+2.5,z,.42,7,.42,0x4d5860);box(roof,o,x,h+9.5,z,.52,.52,.52,0xff501d)}
  }
  for(const span of o.spans)span.push(span[0].p.length/3)
 }
 // Roadside objects are individual destructibles that share rendering batches.

 function prop(x,z,kind){
  if(Math.abs(x*.933-z*.36)<16.6||Math.abs(x*.36+z*.933)<16.6)return
  if(blocks.some(o=>Math.hypot(o.x-x,o.z-z)<o.radius+1&&floorHit(o.p,x,z,1)))return
  const sidewalk=bucket(10006+8*(Math.floor((x+700)/80)+20*Math.floor((z+700)/80)))
  const o={x,z,kind,h:7,hp:1,max:1,spans:[[sidewalk,sidewalk.p.length/3]],radius:1.3}
  obstacles.push(o)
  if(kind==='가로수'){
   box(sidewalk,o,x,0,z,.4,4,.4,0x57473b)
   for(let i=0;i<4;i++){
    let leaf=new T.DodecahedronGeometry(i?1.38:2)
    leaf.translate(x+(i?Math.cos(i*2.1):0),i===0?5.35:4,z+(i?Math.sin(i*2.1):0))
    const p=leaf.attributes.position
    for(let k=0;k<p.count;k+=3){
     let col=new T.Color(choose([0x4e7249,0x74934d,0x46693f,0x6d8547])).multiplyScalar(i?.73:1.1).toArray()
     const v=j=>[p.getX(j),p.getY(j),p.getZ(j)]
     triangle(sidewalk,o,v(k),v(k+1),v(k+2),[0,0,0,0,0,0],[...col,...col,...col])
    }
    leaf.dispose()
   }
  }else{
   box(sidewalk,o,x,0,z,.21,7,.21,0x394048)
   box(sidewalk,o,x,6.8,z,2.8,.24,.45,0xb7c9cf)
   box(sidewalk,o,x,6.72,z,2.54,.1,.43,0xffde94)
   box(sidewalk,o,x,1,z,.3,1,.32,0xff972c)
  }
  o.spans[0].push(sidewalk.p.length/3)
 }
 for(let [p,w] of roads){
  if(w<10)continue
  for(let i=1;i<p.length;i++){
   const [a,b]=p[i-1],[u,v]=p[i],d=Math.hypot(u-a,v-b),dx=(u-a)/d,dz=(v-b)/d
   for(let j=7;j<d;j+=14)prop(a+dx*j-dz*(w*.5+2),b+dz*j+dx*(w*.5+2),random()>.48?'가로수':'가로등')
  }
 }
 for(const b of chunks.values()){
  if(!b.p.length)continue
  const g=new T.BufferGeometry()
  for(const [name,attr,n] of [['position','p',3],['color','colors',3],['uv','uv',2]]){
   g.setAttribute(name,new T.Float32BufferAttribute(b[attr],n));delete b[attr]
  }
  g.computeVertexNormals();g.computeBoundingBox()
  const mesh=new T.Mesh(g,materials[b.i])
  mesh.receiveShadow=true;mesh.castShadow=b.i!==7;b.mesh=mesh;scene.add(mesh)
  mesh.matrixAutoUpdate=false
  g.computeBoundingSphere()
  ;(b.i===6&&b.roadside?props:buildingsByTile).push(mesh)
 }
 // A single dynamic instance buffer contains all traffic and pedestrians.
 const traffic=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),12500)
 traffic.frustumCulled=false;traffic.castShadow=true;scene.add(traffic)
 const contactMap=paint(64,c=>{
  const gradient=c.createRadialGradient(32,32,0,32,32,32)
  gradient.addColorStop(0,'#fff');gradient.addColorStop(.6,'#fffe');gradient.addColorStop(1,'#fff0')
  c.fillStyle=gradient;c.fillRect(0,0,64,64)
 })
 const contacts=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x10131b,map:contactMap,transparent:true,opacity:.63,depthWrite:false}),1600)
 contacts.frustumCulled=false;scene.add(contacts)
 const wheel=new T.InstancedMesh(new T.CylinderGeometry(.37,.37,.25,10).rotateZ(Math.PI/2),new T.MeshLambertMaterial({color:0x12161b}),3500)
 wheel.frustumCulled=false;scene.add(wheel)
 const dummy=new T.Object3D(),color=new T.Color()
 let index=0
 function actor(p,w,human,offset){
  let [x,z]=p[0],[u,v]=p[1],d=Math.hypot(u-x,v-z),dx=(u-x)/d,dz=(v-z)/d
  const side=human?w/2+1+random()*1.6:(w>8?choose([-4,0,4]):0)
  actors.push({x:0,z:0,ox:x-dz*side,oz:z+dx*side,dx,dz,d,angle:Math.atan2(dx,dz),offset,speed:human?1+random():5+random()*6,human,h:human?1.85:1.6,radius:human?.43:2.18,kind:human?'보행자':'차량',hp:1,max:1,paint:choose(human?[0xee583d,0x283359,0xffb446,0x333637,0x8697af]:[0xe9ecee,0x292d35,0xd69529,0xe2e4ef,0xa9261c,0x1f5594,0x444f5e])})
 }
 for(const [p,w] of roads){
  if(w<6)continue
  for(let i=1;i<p.length;i++){
   let [a,b]=p[i-1],[u,v]=p[i],l=Math.hypot(u-a,v-b)
   if(l<18)continue
   for(let j=6;j<l;j+=w>9?13:38)actor([p[i-1],p[i]],w,false,j)
   for(let j=8;j<l;j+=w>9?16:34)actor([p[i-1],p[i]],w,true,j)
  }
 }
 const indexer=spatial(blocks,obstacles,actors,ground,floorHit)
 function move(dt,t,px,pz,lean=false,yaw=0,third=false){
  const sin=Math.sin(yaw),cos=Math.cos(yaw)
  for(const m of props){
   const {center,radius}=m.geometry.boundingSphere
   m.visible=(center.x-px)**2+(center.z-pz)**2<(radius+(lean?145:245))**2
  }
  for(const m of buildingsByTile){
   const {center,radius}=m.geometry.boundingSphere
   m.visible=(center.x-px)**2+(center.z-pz)**2<(radius+520)**2
  }
  index=0;let tires=0,shadows=0
  for(const o of actors){
   if(o.dead)continue
   o.offset=(o.offset+dt*o.speed)%o.d;o.x=o.ox+o.dx*o.offset;o.z=o.oz+o.dz*o.offset
   const dx=px-o.x,dz=pz-o.z,d2=dx*dx+dz*dz
   if(d2>(o.human?(lean?90:115):(lean?178:230))**2||dx*sin+dz*cos<(third?-48:-10))continue
   let base=ground.height(o.x,o.z)
   dummy.position.set(o.x,base+.048,o.z);dummy.rotation.y=o.angle
   dummy.scale.set(o.human?1.4:3.21,1,o.human?1.38:6.38)
   dummy.updateMatrix();contacts.setMatrixAt(shadows++,dummy.matrix)
   function part(x,y,z,w,h,d,c){
    dummy.position.set(o.x+x*o.dz+z*o.dx,y+base,o.z+z*o.dz-x*o.dx);dummy.rotation.y=o.angle;dummy.scale.set(w,h,d);dummy.updateMatrix()
    if(c===-1){wheel.setMatrixAt(tires++,dummy.matrix);return}
    traffic.setMatrixAt(index,dummy.matrix);traffic.setColorAt(index++,color.setHex(c))
   }
   if(d2>(lean?53:100)**2){
    if(o.human){
     part(0,.84,0,.49,1.5,.38,o.paint);part(0,1.71,0,.34,.36,.35,0xdab191)
    }else{
     part(0,.58,0,1.95,.96,4.48,o.paint);part(0,1.26,-.22,1.74,.69,2.72,0x233b4e)
    }
    continue
   }
   if(o.human){
    const swing=.23*Math.sin(t*8+o.ox)
    part(0,1.06,0,.52,.74,.33,o.paint);part(0,1.63,0,.32,.39,.33,0xe1ac86)
    part(0,1.8,0,.35,.13,.37,0x272323)
    for(let s of [-1,1]){part(.13*s,.39,s*swing,.19,.78,.23,0x232637);part(.33*s,1.06,-s*swing,.14,.64,.2,o.paint)}
   }else{
    part(0,.64,0,1.95,.78,4.48,o.paint);part(0,1.22,-.22,1.74,.62,2.72,0x1b3144);part(0,1.56,-.22,1.69,.1,2.45,o.paint)
    for(let s of [-1,1]){
     part(0,.35,s*1.42,1.7,.3,.36,0x15191e)
     for(let a of [-1,1])part(a*.92,.36,s*1.42,1,1,1,-1)
     part(0,.48,s*2.24,1.66,.16,.08,0x22262b)
     part(0,.66,s*2.26,.48,.16,.04,0xf6f3db)
     part(.875*s,1.25,-.32,.04,.5,.11,o.paint)
     part(s*.64,.77,-2.25,.55,.24,.05,0xff2b11);part(s*.64,.77,2.25,.55,.24,.05,0xfff4cf)
    }
   }
  }
  indexer.update()
  for(const [m,n] of [[contacts,shadows],[wheel,tires],[traffic,index]]){
   m.count=n
   if(!n)continue
   for(const attr of [m.instanceMatrix,m.instanceColor])if(attr){
    attr.clearUpdateRanges();attr.addUpdateRange(0,n*attr.itemSize);attr.needsUpdate=true
   }
  }
 }
 const all=[...blocks,...obstacles,...actors]
 function remove(o){
  for(const [b,start,end] of o.spans||[]){
   if(start===end)continue
   const pos=b.mesh.geometry.attributes.position
   pos.array.fill(0,start*3,end*3);pos.addUpdateRange(start*3,(end-start)*3);pos.needsUpdate=true
  }
 }
 const {trace,nearby,blocked}=indexer
 return {move,remove,nearby,trace,blocks,all,ground,blocked}
}
