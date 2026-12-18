import {Vector3,MathUtils} from 'three'

const RANGE=490
const cast=(s,start,dir,length)=>{
 const hit=s.city.trace(start,dir,length)
 return s.army?s.army.trace(start,dir,hit):hit
}

// The view is determined by player input alone. In particular a change of
// target depth must never feed back into the next camera angle.
export function aimView(s,camera,origin,pitch,dt){
 const sin=Math.sin(s.yaw),cos=Math.cos(s.yaw)
 const eye=camera.position.copy(origin)
 let angle=pitch
 if(s.third){
  // Orbit above the spine. Gently flatten the pitch curve near the upper
  // limit to keep the shoulders visible when the camera reaches the street.
  const up=Math.max(0,pitch-.31)
  angle=pitch-.08*Math.cos(pitch)-.48*up*up
  const high=MathUtils.smoothstep(pitch,.36,1.16)
  const back=Math.max(5,31*Math.cos(angle)+5.6*Math.sin(angle))
  const rise=Math.max(-8.8,5.6*Math.cos(angle)-31*Math.sin(angle))
  const boom=new Vector3(0,rise,0)
  const distance=MathUtils.lerp(back,18,high)
  boom.x=sin*distance;boom.z=cos*distance
  const length=boom.length()
  boom.divideScalar(length)
  const wall=s.city.trace(origin,boom,length+1.2,true)
  const free=MathUtils.clamp((wall.dist-1.2)/length,0,1)
  // Retract immediately for a wall, ease back out when it clears.
  const old=s.boomFraction??free
  s.boomFraction=Math.min(free,old+(1-old)*(1-Math.exp(-10*dt)))
  eye.addScaledVector(boom,length*s.boomFraction)
 }else s.boomFraction=undefined
 camera.rotation.set(angle,s.yaw,0,'YXZ')
 const ray=camera.getWorldDirection(new Vector3())
 if(!s.third)return {dir:ray,hit:cast(s,origin,ray,RANGE)}

 // Pick the point under the center of the screen first. Recast from the
 // weapon to keep close cover solid and preserve the original range limit.
 const toPlayer=origin.clone().sub(eye)
 const start=eye.clone().addScaledVector(ray,Math.max(0,toPlayer.dot(ray)))
 const sight=cast(s,start,ray,RANGE)
 const dir=sight.point.clone().sub(origin)
 const distance=dir.length()
 if(distance<.001)return {dir:ray,hit:cast(s,origin,ray,RANGE)}
 dir.divideScalar(distance)
 const hit=cast(s,origin,dir,Math.min(RANGE,distance+.05))
 // Preserve edge hits on faces that are tangent to the muzzle ray.
 if(!hit.obj&&sight.obj&&distance<RANGE&&hit.dist>=distance-.001){
  return {dir,sight,hit:{obj:sight.obj,dist:distance,point:sight.point}}
 }
 return {dir,hit,sight}
}
