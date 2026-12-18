import {billboards} from './billboards'
import * as T from 'three'
const V=T.Vector3,rand=Math.random,clamp=T.MathUtils.clamp
const gray=new T.Color()
const broken=[0x666967,0x89857e,0x484b51,0xaca59b,0x373838]

// Billowing clouds with a ragged edge and shaded clumps, shared by every collapse.
function dustTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=192
 const c=canvas.getContext('2d')
 for(let i=0;i<145;i++){
  const theta=rand()*6.28,d=rand()*59,x=96+d*Math.cos(theta),y=96+d*Math.sin(theta)
  const r=12+rand()*27,g=c.createRadialGradient(x,y-r*.23,1,x,y,r),k=150+Math.floor(rand()*64)
  g.addColorStop(0,'rgba('+(k+20)+','+(k+12)+','+k+',.53)')
  g.addColorStop(.64,'rgba('+k+','+(k-8)+','+(k-18)+',.24)')
  g.addColorStop(1,'rgba(110,104,98,0)')
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex
}

export function collapses(root,rumble){
 const clouds=[],active=[],map=dustTexture(),dummy=new T.Object3D()
 const dustBatch=billboards(root,map,90),white=new T.Color(0xffffff)
 const rock=new T.DodecahedronGeometry(1),attr=rock.attributes.position
 for(let i=0;i<attr.count;i++){
  const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i)
  const k=.95+.24*Math.sin(57*x+33*y+18*z)
  attr.setXYZ(i,x*k,y*k,z*k)
 }
 rock.computeVertexNormals()
 const rubble=new T.InstancedMesh(rock,new T.MeshLambertMaterial(),3600)
 rubble.count=0;rubble.frustumCulled=false;rubble.receiveShadow=true;rubble.castShadow=true
 rubble.name='concrete';root.add(rubble)
 let cursor=0
 function settle(x,z,size){
  const k=rand()*.75+.45
  dummy.position.set(x,.09+size*.18*k,z)
  dummy.scale.set(size*k,size*(.14+.31*rand()),size*(.29+.47*rand()))
  dummy.rotation.set(rand()-.5,rand()*6.28,rand()-.5)
  dummy.updateMatrix();rubble.setMatrixAt(cursor,dummy.matrix)
  rubble.setColorAt(cursor,gray.setHex(broken[Math.floor(rand()*broken.length)]))
  cursor=(cursor+1)%3600;rubble.count=Math.min(3600,rubble.count+1)
  rubble.instanceMatrix.needsUpdate=rubble.instanceColor.needsUpdate=true
 }
 function dust(x,y,z,dx,dz,size){
  let o=clouds.find(e=>!e.visible)
  if(!o){
   if(clouds.length>=90)return
   o={position:new V(),angle:0};clouds.push(o)
  }
  o.position.set(x,y,z);o.visible=true;o.angle=(rand()-.5)*1.4
  Object.assign(o,{age:0,size,life:2.2+rand()*2,dx,dz,lift:1.3+rand()*2})
 }
 function collapse(o,source){
  const {h,p,x,z,radius}=o
  const [batch,first]=o.spans[0],wall=batch.mesh
  const tint=new T.Color().fromBufferAttribute(wall.geometry.attributes.color,first+2)
  const levels=clamp(Math.round(h/3.55),2,26),height=h/levels
  const pos=[],uv=[],col=[],pieces=[],bays=[]
  const faces=T.ShapeUtils.triangulateShape(p.map(a=>new T.Vector2(...a)),[])
  const direction=Math.atan2(source.z-z,source.x-x)
  const nx=Math.cos(direction),nz=Math.sin(direction)
  function add(a,b,c,color){
   for(const v of [a,b,c]){
    pos.push(v[0],v[1],v[2]);uv.push(v[3]||0,v[4]||0)
    col.push(color.r,color.g,color.b)
   }
  }
  // Each piece has its own centre of gravity and release time. The side nearest
  // the attacker fails first. Upper storeys momentarily bridge the failing ones.
  function piece(start,panel,loose=false){
   const center=new V(),n=pos.length-start
   for(let j=start;j<pos.length;j+=3){center.x+=pos[j];center.y+=pos[j+1];center.z+=pos[j+2]}
   center.multiplyScalar(3/n)
   const dx=center.x-x,dz=center.z-z,d=Math.hypot(dx,dz)||1
   const exposed=clamp((dx*nx+dz*nz)/radius,-1,1)
   const frac=center.y/h
   // Variation is concentrated near the failed supports. Keep upper
   // panels aligned through the first half of the downward movement.
   const delay=.18*(1-exposed)+frac*.49+rand()*(.02+.1*(1-frac))
   const kick=loose?1+rand()*4:panel?(rand()-.31)*3:(rand()-.5)*.95
   pieces.push({start,end:pos.length,center,delay,
    vx:dx/d*kick,vz:dz/d*kick,
    fall:10+rand()*(.25+(1-frac)*2.4),tilt:panel?(rand()>.5?1:-1)*(1.24+rand()*.59):.12+rand()*.34,
    spin:(rand()-.5)*(loose?6:1),ax:dz/d,az:-dx/d,loose,panel,
    rest:.21+frac*Math.min(h*.031,2.2)+rand()*.55,done:false})
  }
  for(let i=0;i<p.length;i++){
   const [a,b]=p[i],[u,v]=p[(i+1)%p.length],len=Math.hypot(u-a,v-b)
   if(len<.05)continue
   const count=clamp(Math.ceil(len/5.4),1,13),U=Math.round(len/1.8)/16,W=Math.round(h/3.55)/8
   // Adjacent rows share irregular cut lines. Keep the original window UVs.
   function row(k){
    const points=[]
    for(let j=0;j<=2*count;j++){
     const t=(j+(j&&j<2*count?(rand()-.5)*.45:0))/(2*count)
     const f=(k+(k&&k<levels?(rand()-.5)*.27:0))/levels
     points.push([a+(u-a)*t,h*f,b+(v-b)*t,U*t,W*f])
    }
    return points
   }
   let base=row(0)
   for(let k=0;k<levels;k++){
    const top=row(k+1)
    const shade=tint.clone().multiplyScalar(.37+.63*(k+.5)/levels)
    for(let j=0;j<count*2;j+=2){
     const loose=rand()<.14
     const start=pos.length
     for(let q=j;q<j+2;q++){
      add(base[q],base[q+1],top[q+1],shade)
      add(top[q+1],top[q],base[q],shade)
     }
     piece(start,true,loose)
     if(k===0)bays.push(base[j+1])
    }
    base=top
   }
  }
  const split=pos.length/3
  // Floor plates follow the actual building footprint. When the glass peels
  // away, their edges, dark interiors and load-bearing columns become visible.
  for(let k=1;k<=levels;k++){
   const y=k*height
   const top=gray.setHex(k===levels?0x969691:0x605f5b)
   for(const indices of faces){
    const start=pos.length,tri=indices.map(i=>[p[i][0],y,p[i][1]])
    add(...tri,top)
    const edge=gray.clone().multiplyScalar(.82)
    for(let j=0;j<3;j++){
     const a=tri[j],b=tri[(j+1)%3],c=[b[0],y-.42,b[2]],d=[a[0],y-.42,a[2]]
     add(a,b,c,edge);add(c,d,a,edge)
    }
    piece(start,false)
   }
   for(const [a,b] of bays){
    const X=a*.92+x*.08,Z=b*.92+z*.08
    const start=pos.length,metal=gray.setHex(0x484747)
    const post=(dx,dz)=>{
     const p1=[X-dx,y-height,Z-dz],p2=[X+dx,y-height,Z+dz],p3=[X+dx,y,Z+dz],p4=[X-dx,y,Z-dz]
     add(p1,p2,p3,metal);add(p3,p4,p1,metal)
    }
    post(.27,0);post(0,.27);piece(start,true)
   }
  }
  const geo=new T.BufferGeometry()
  const xyz=new T.Float32BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',xyz);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.addGroup(0,split,0);geo.addGroup(split,xyz.count-split,1)
  const mats=[wall.material.clone(),new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,shininess:3})]
  mats[0].flatShading=mats[1].flatShading=true
  const mesh=new T.Mesh(geo,mats)
  mesh.name='collapse';mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;root.add(mesh)
  const duration=Math.sqrt(h/10)+1.25
  const a={mesh,mats,pos,xyz,pieces,bays,x,z,h,radius,nx,nz,time:0,duration,burst:0}
  active.push(a)
  if(active.length>8)finish(active.shift())
  for(let j=0;j<Math.min(8,bays.length);j++){
   const [X,,Z]=bays[Math.floor(j*bays.length/8)]
   dust(X,1,Z,(X-x)/radius*6,(Z-z)/radius*6,9+rand()*7)
  }
 }
 function finish(a){
  root.remove(a.mesh);a.mesh.geometry.dispose();a.mats.forEach(m=>m.dispose())
  for(const [X,,Z] of a.bays)for(let j=0;j<8;j++){
   const k=.08+rand()*1.03
   settle(a.x+(X-a.x)*k+rand()*4-2,a.z+(Z-a.z)*k+rand()*4-2,1+rand()*3.8)
  }
 }
 const v=new V(),rot=new T.Quaternion(),euler=new T.Euler()
 function tick(dt){
  for(let i=active.length-1;i>=0;i--){
   const a=active[i];a.time+=dt
   if(a.time>a.duration){finish(a);active.splice(i,1);continue}
   const {pieces,pos,xyz,bays,x,z,radius}=a
   if(a.time>a.burst){
    if(!a.burst)rumble()
    a.burst+=.155
    const frac=a.time/a.duration
    // Move the front of crushed concrete up the facade, then back to street level.
    const line=a.h*.36*Math.sin(Math.PI*frac)
    for(let j=0;j<5;j++){
     const [X,,Z]=bays[Math.floor(rand()*bays.length)]
     const lift=j<2?1:Math.max(1,line*(.47+.65*rand()))
     const u=(X-x)/radius,v=(Z-z)/radius
     dust(X+u*3,lift,Z+v*3,u*13,v*13,Math.min(30,radius*.53+9+rand()*12))
    }
   }
   for(const b of pieces){
    const t=a.time-b.delay
    if(t<=0||b.done)continue
    const {center:c,rest}=b
    const drop=b.fall*t*t
    const y=Math.max(rest,c.y-drop),f=clamp(drop/Math.max(.1,c.y-rest),0,1)
    const free=b.loose?1:clamp(f*2.3-.35,0,1)
    const tilt=b.tilt*(b.loose?Math.sqrt(f):f*f)
    rot.setFromEuler(euler.set(b.ax*tilt,b.spin*f*free,b.az*tilt))
    const drift=drop*.048
    const X=c.x+b.vx*t*free+a.nx*drift,Z=c.z+b.vz*t*free+a.nz*drift
    for(let j=b.start;j<b.end;j+=3){
     v.fromArray(pos,j).sub(c).applyQuaternion(rot)
     xyz.array[j]=X+v.x;xyz.array[j+1]=Math.max(.06,y+v.y);xyz.array[j+2]=Z+v.z
    }
    if(y<=rest){
     b.done=true
     if(b.panel&&rand()<.13)settle(X,Z,1+rand()*2)
    }
   }
   xyz.needsUpdate=true
  }
  for(const o of clouds)if(o.visible){
   o.age+=dt/o.life
   if(o.age>=1){o.visible=false;continue}
   const k=Math.exp(-o.age*5)*dt
   o.position.x+=o.dx*k;o.position.z+=o.dz*k;o.position.y+=dt*o.lift
   o.angle+=.09*dt
   dustBatch.add(o.position,o.size*(.33+Math.sqrt(o.age)*1.22),white,.8*(1-o.age),o.angle)
  }
  dustBatch.flush()
 }
 function dispose(){
  for(const a of active){root.remove(a.mesh);a.mesh.geometry.dispose();a.mats.forEach(m=>m.dispose())}
  map.dispose();rubble.dispose()
 }
 // Avoid showing a fresh health bar through the still falling tower.
 function obscures(from,to){
  const dx=to.x-from.x,dz=to.z-from.z
  return active.some(a=>{
   const t=((a.x-from.x)*dx+(a.z-from.z)*dz)/(dx*dx+dz*dz||1)
   if(t<=0||t>=1||Math.hypot(from.x+t*dx-a.x,from.z+t*dz-a.z)>a.radius)return false
   return from.y+t*(to.y-from.y)<a.h-10*Math.max(0,a.time-.72)**2
  })
 }
 return {collapse,obscures,tick,dispose}
}
