import * as T from 'three'
import {billboards} from './billboards'

// Bake a ragged, hot-core sprite once. Spin and overlap it in a single
// instanced draw instead of evaluating turbulence per fragment every frame.
function fireTexture(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(128,128)
 const lattice=Float32Array.from({length:4096},()=>Math.random()-.5)
 const sample=(x,y)=>lattice[(x&63)+64*(y&63)]
 function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y)
  const u=T.MathUtils.smoothstep(x-i,0,1),v=T.MathUtils.smoothstep(y-j,0,1)
  return T.MathUtils.lerp(T.MathUtils.lerp(sample(i,j),sample(i+1,j),u),
   T.MathUtils.lerp(sample(i,j+1),sample(i+1,j+1),u),v)
 }
 for(let i=0;i<16384;i++){
  const x=(i%128-64)/64,y=((i>>7)-64)/64
  const r=Math.hypot(x,y),t=.78-r+.58*noise(x*4,y*4)+.35*noise(x*9,y*9)+.2*noise(x*25,y*25)+.09*noise(x*48,y*48)
  pixels.data.set([255,48+320*t,8+385*Math.max(0,t-.36),255*T.MathUtils.smoothstep(t,0,.29)*(1-T.MathUtils.smoothstep(r,.81,1))],4*i)
 }
 ctx.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 return map
}

export function fireJet(scene){
 const texture=fireTexture(),batch=billboards(scene,texture,80,false,true)
 const pos=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3(),along=new T.Vector3()
 const color=new T.Color(),spark=new T.Color(0xffe993)
 let flow=0
 function breathe(mouth,end,time,yaw,third,dt){
  const length=mouth.distanceTo(end)
  if(length<.1)return
  along.subVectors(end,mouth).normalize()
  right.set(Math.cos(yaw),0,-Math.sin(yaw))
  up.crossVectors(right,along).normalize()
  // Keep the first-person nozzle below the sight even at steep elevations.
  const near=third?mouth:mouth.clone().addScaledVector(up,-1.8)
  // Integrate travel so a moving target never resets the particle phase.
  flow=(flow+dt*64/Math.max(13,length))%20
  for(let i=0;i<76;i++){
   const ember=i>=48,core=i<22
   const t=(flow*(ember?1.35:1)+i*.618034)%1
   const a=i*2.4+time*3.6+t*4
   const size=1.5+length*t*.28
   const spread=size*(core ? .09 : ember ? .78 : .36)
   pos.lerpVectors(near,end,t)
   pos.addScaledVector(right,Math.cos(a)*spread)
   pos.addScaledVector(up,Math.sin(a*1.37)*spread+size*t*t*.19)
   const fade=1-T.MathUtils.smoothstep(t,.68,1)
   if(ember)batch.add(pos,.09+size*.032,spark,fade,a)
   else{
    color.setRGB(1,core?1.48:.53,core ? .92 : .23)
    batch.add(pos,size*(core?1.28:.91),color,fade*(core ? .71 : .48),a)
   }
  }
 }
 return {breathe,texture,flush:batch.flush}
}
