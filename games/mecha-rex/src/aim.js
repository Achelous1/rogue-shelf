import {Vector3,MathUtils} from 'three'

const RANGE=490
const CHASE_BIAS=.08
// Match the original usable elevation without a variable mouse response or
// a dead zone when reversing at the upper stop.
export const maxPitch=third=>third ? .8+CHASE_BIAS : 1.16

// Round the transition into the floor limit over a small band.
function softFloor(value,min,width){
 const t=value-min
 if(t<=-width)return min
 if(t>=width)return value
 return min+(t+width)**2/(4*width)
}
export const cast=(s,start,dir,length)=>{
 const hit=s.city.trace(start,dir,length)
 return s.army?s.army.trace(start,dir,hit):hit
}

// The view is determined by player input alone. In particular a change of
// target depth must never feed back into the next camera angle.
export function aimView(s,camera,origin,pitch,dt){
 const sin=Math.sin(s.yaw),cos=Math.cos(s.yaw)
 const eye=camera.position.copy(origin)
 const angle=s.third?pitch-CHASE_BIAS:pitch
 camera.rotation.set(angle,s.yaw,0,'YXZ')
 const ray=camera.getWorldDirection(new Vector3())
 if(s.third){
  // Probe the building footprint at fixed height. An orbiting 3D probe can
  // suddenly catch a rooftop, sign or streetlight as the player looks up.
  const behind=new Vector3(sin,0,cos)
  const probe=new Vector3(origin.x,1,origin.z)
  const wall=s.city.trace(probe,behind,34,true,true)
  const clearance=Math.max(0,wall.dist-1.2)
  const old=s.clearance??clearance
  s.clearance=Math.min(clearance,MathUtils.lerp(old,clearance,1-Math.exp(-10*dt)))

  const c=Math.cos(angle),v=Math.sin(angle)
  const back=softFloor(31*c+5.6*v-8*MathUtils.smoothstep(angle,.36,.87),5,1)
  const rise=softFloor(5.6*c-31*v,2-origin.y,2)
  eye.addScaledVector(behind,back)
  eye.y+=rise
  // Slide along the optical axis, keeping the same world-space sightline
  // even when the camera has to move in or out near a building.
  if(back>s.clearance)eye.addScaledVector(ray,(back-s.clearance)/c)
 }else s.clearance=undefined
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
