import * as T from 'three'
// Replace impacted road tiles with a denser mesh. Shared world coordinates keep edges continuous.
export function terrain(scene,map){
 const mat=new T.MeshLambertMaterial({map,vertexColors:true}),tiles=[],size=80,half=640
 const segments=48
 function geometry(x,z,n){
  const g=new T.PlaneGeometry(size,size,n,n)
  g.rotateX(-Math.PI/2)
  const pos=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<pos.count;i++)uv.setXY(i,.5+(pos.getX(i)+x)/1280,.5-(pos.getZ(i)+z)/1280)
  g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(pos.count*3).fill(1),3))
  return g
 }
 // One grid for undamaged roads. Replace just the affected six indices
 // when a crater needs a fine mesh, and restore them at the next sortie.
 const base=new T.PlaneGeometry(1280,1280,16,16).rotateX(-Math.PI/2)
 const original=base.index.array.slice()
 base.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(base.attributes.position.count*3).fill(1),3))
 const road=new T.Mesh(base,mat);road.receiveShadow=true;scene.add(road)
 for(let z=-600;z<half;z+=size)for(let x=-600;x<half;x+=size){
  tiles.push({position:new T.Vector3(x,0,z),offset:tiles.length*6,mesh:null})
 }
 function crater(cx,cz,radius){
  for(const o of tiles){
   const x=cx-o.position.x,z=cz-o.position.z
   if(Math.abs(x)>40+radius||Math.abs(z)>40+radius)continue
   if(!o.mesh){
    base.index.array.fill(0,o.offset,o.offset+6);base.index.needsUpdate=true
    o.mesh=new T.Mesh(geometry(o.position.x,o.position.z,segments),mat)
    o.mesh.receiveShadow=true;o.mesh.position.copy(o.position);scene.add(o.mesh)
   }
   const {position:p,color:c}=o.mesh.geometry.attributes
   const lo=n=>Math.max(0,Math.floor((n+40-radius)*segments/size))
   const hi=n=>Math.min(segments,Math.ceil((n+40+radius)*segments/size))
   const endX=hi(x),endZ=hi(z)
   let changed=false
   for(let row=lo(z);row<=endZ;row++)for(let col=lo(x);col<=endX;col++){
    const i=row*(segments+1)+col
    let u=Math.hypot(p.getX(i)-x,p.getZ(i)-z)/radius
    if(u>=1)continue
    const v=Math.min(1,(1-u)*2.9),y=-Math.min(2.9,radius*.21)*(1-u*u)*v
    if(p.getY(i)<=y)continue
    changed=true;p.setY(i,y)
    let k=Math.min(c.getX(i),1-v*(.69+.18*Math.random()))
    c.setXYZ(i,k,k*.97,k*.93)
   }
   if(changed){p.needsUpdate=c.needsUpdate=true;o.mesh.geometry.computeVertexNormals()}
  }
 }
 function height(x,z){
  const t=tiles[Math.floor((x+half)/size)+16*Math.floor((z+half)/size)]
  if(!t?.mesh)return 0
  const i=((x-t.position.x)/size+.5)*segments,j=((z-t.position.z)/size+.5)*segments
  const a=Math.floor(i),b=Math.floor(j),p=t.mesh.geometry.attributes.position
  const row=n=>T.MathUtils.lerp(p.getY(a+n*(segments+1)),p.getY(a+1+n*(segments+1)),i-a)
  return T.MathUtils.lerp(row(b),row(b+1),j-b)
 }
 function restore(){
  for(let o of tiles)if(o.mesh){
   scene.remove(o.mesh);o.mesh.geometry.dispose();o.mesh=null
  }
  base.index.array.set(original);base.index.needsUpdate=true
 }
 return {crater,height,restore}
}
