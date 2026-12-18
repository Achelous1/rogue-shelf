import * as T from 'three'
// Same geometry as the render batches, indexed per destructible. A short sweep
// for a missile only visits the cells crossed since the preceding frame.
const CELL=32,cell=x=>Math.floor(x/CELL)
const key=(x,z)=>x+z*1024
export function spatial(blocks,props,actors,ground,floorHit){
 const grid=new Map(),a=new T.Vector3(),b=a.clone(),c=a.clone(),point=a.clone()
 const ray=new T.Ray(),sphere=new T.Sphere()
 let stamp=0
 function insert(o,minX,minZ,maxX,maxZ,moving){
  for(let x=cell(minX);x<=cell(maxX);x++)for(let z=cell(minZ);z<=cell(maxZ);z++){
   const id=key(x,z)
   let bucket=grid.get(id)
   if(!bucket){bucket={solid:[],dynamic:[]};grid.set(id,bucket)}
   ;(moving?bucket.dynamic:bucket.solid).push(o)
  }
 }
 for(const o of [...blocks,...props]){
  const bounds=o.bounds=new T.Box3()
  for(const [batch,start,end] of o.spans){
   if(start===end)continue
   const p=batch.mesh.geometry.attributes.position
   for(let i=start;i<end;i++)bounds.expandByPoint(a.fromBufferAttribute(p,i))
  }
  const {min,max}=bounds
  insert(o,min.x,min.z,max.x,max.z,false)
 }
 function update(){
  for(const entry of grid.values())entry.dynamic.length=0
  for(const o of actors)if(!o.dead){
   const r=o.human?1:2.2
   insert(o,o.x-r,o.z-r,o.x+r,o.z+r,true)
  }
 }
 function area(x,z,r,y,buildingOnly){
  const result=buildingOnly?false:[]
  const id=++stamp
  for(let i=cell(x-r);i<=cell(x+r);i++)for(let j=cell(z-r);j<=cell(z+r);j++){
   const entry=grid.get(key(i,j))
   if(!entry)continue
   for(let k=0;k<(buildingOnly?1:2);k++){
    const list=k?entry.dynamic:entry.solid
    for(const o of list){
     if(o.dead||o.visit===id)continue
     o.visit=id
     if(buildingOnly&&(!o.p||o.h<=y))continue
     const dx=x-o.x,dz=z-o.z
     if(dx*dx+dz*dz>=(o.radius+r)**2)continue
     if(o.p&&!floorHit(o.p,x,z,r))continue
     if(buildingOnly)return true
     result.push(o)
    }
   }
  }
  return result
 }
 function trace(origin,dir,range=490,wallsOnly=false,buildingsOnly=false){
  ray.set(origin,dir)
  const id=++stamp
  let dist=range,obj
  let x=cell(origin.x),z=cell(origin.z)
  const sx=dir.x<0?-1:1,sz=dir.z<0?-1:1
  const dx=dir.x?CELL/Math.abs(dir.x):Infinity,dz=dir.z?CELL/Math.abs(dir.z):Infinity
  let tx=dir.x?((x+(sx>0?1:0))*CELL-origin.x)/dir.x:Infinity
  let tz=dir.z?((z+(sz>0?1:0))*CELL-origin.z)/dir.z:Infinity
  for(;;){
   const entry=grid.get(key(x,z))
   if(entry){
    for(const o of entry.solid){
     if(o.dead||o.visit===id||(buildingsOnly&&!o.p))continue
     o.visit=id
     const box=o.bounds
     if(!box.containsPoint(origin)&&(!ray.intersectBox(box,point)||point.distanceToSquared(origin)>dist*dist))continue
     for(const [batch,start,end] of o.spans){
      if(start===end)continue
      const p=batch.mesh.geometry.attributes.position
      for(let j=start;j<end;j+=3){
       a.fromBufferAttribute(p,j);b.fromBufferAttribute(p,j+1);c.fromBufferAttribute(p,j+2)
       if(ray.intersectTriangle(a,b,c,false,point)){
        const d=point.distanceTo(origin)
        if(d<=dist){dist=d;obj=o}
       }
      }
     }
    }
    if(!wallsOnly)for(const o of entry.dynamic){
     if(o.dead||o.visit===id)continue
     o.visit=id
     if(Math.min(origin.y,origin.y+dir.y*dist)>3.1)continue
     sphere.center.set(o.x,o.h*.5+ground.height(o.x,o.z),o.z);sphere.radius=o.human?1:2.2
     if(ray.intersectSphere(sphere,point)&&point.distanceToSquared(origin)<dist*dist){
      dist=point.distanceTo(origin);obj=o
     }
    }
   }
   if(Math.min(tx,tz)>dist)break
   if(tx<tz){tx+=dx;x+=sx}else{tz+=dz;z+=sz}
  }
  if(!wallsOnly&&(origin.y<=0||(dir.y<0&&-origin.y/dir.y<dist))){
   for(let t=origin.y<=0?0:-origin.y/dir.y;t<dist;t+=.6){
    if(origin.y+t*dir.y<=ground.height(origin.x+t*dir.x,origin.z+t*dir.z)+.001){dist=t;obj=null;break}
   }
  }
  return {obj,dist,point:origin.clone().addScaledVector(dir,dist)}
 }
 return {update,trace,nearby:(x,z,r)=>area(x,z,r,0,false),blocked:(x,z,r,y)=>area(x,z,r,y,true)}
}
