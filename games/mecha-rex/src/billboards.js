import * as T from 'three'

// Facing the camera in the vertex shader lets a cloud of particles use one draw.
export function billboards(scene,map,limit,additive=false){
 const plain=new T.PlaneGeometry()
 const geo=new T.InstancedBufferGeometry()
 geo.setIndex(plain.index)
 geo.setAttribute('position',plain.attributes.position)
 geo.setAttribute('uv',plain.attributes.uv)
 const attr=(name,n)=>{
  const b=new T.InstancedBufferAttribute(new Float32Array(limit*n),n)
  b.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,b);return b
 }
 const data=attr('centerSize',4),rgba=attr('tint',4),angle=attr('spin',1)
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{tex:{value:map}},
  blending:additive?T.AdditiveBlending:T.NormalBlending,
  vertexShader:`
   attribute vec4 centerSize,tint;
   attribute float spin;
   varying vec2 st;
   varying vec4 color;
   void main(){
    st=uv;color=tint;
    vec4 eye=modelViewMatrix*vec4(centerSize.xyz,1.);
    float a=cos(spin),b=sin(spin);
    eye.xy+=mat2(a,b,-b,a)*position.xy*centerSize.w;
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   uniform sampler2D tex;
   varying vec2 st;
   varying vec4 color;
   void main(){
    gl_FragColor=texture2D(tex,st)*color;
    #include <colorspace_fragment>
   }`
 })
 const m=new T.Mesh(geo,material)
 m.frustumCulled=false;m.visible=false;m.renderOrder=additive?2:1;scene.add(m)
 let n=0
 function add(p,diameter,color,alpha,spin=0){
  if(n>=limit)return
  data.setXYZW(n,p.x,p.y,p.z,diameter)
  rgba.setXYZW(n,color.r,color.g,color.b,alpha)
  angle.setX(n++,spin)
 }
 function flush(){
  m.visible=n>0;geo.instanceCount=n
  if(n)for(const a of [data,rgba,angle]){
   a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true
  }
  n=0
 }
 return {add,flush}
}
