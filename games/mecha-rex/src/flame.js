import {Vector3,MathUtils} from 'three'
import {cast} from './aim'

export const flameRange=rank=>45+5*(rank-1)
const interval=.12
export function flamethrower(){
 const state={heat:0,cooling:false,active:false,outOfRange:false,open:0,tick}
 const right=new Vector3(),up=new Vector3(),ray=new Vector3(),victims=new Set()
 let delay=0,phase=0
 function tick(s,dt,pressed,origin,dir,hit,damage,fx){
  const wasActive=state.active
  state.active=pressed&&!state.cooling
  state.open=MathUtils.damp(state.open,state.active?1:0,17,dt)
  const reach=flameRange(s.ranks.flame)
  state.outOfRange=state.active&&!!hit.obj&&hit.dist>reach
  delay-=dt
  if(!state.active){
   state.heat=Math.max(0,state.heat-dt/2.4)
   if(state.heat<1e-6){state.heat=0;state.cooling=false}
   delay=Math.max(0,delay)
   return
  }
  if(!wasActive)s.impact.kick('launch',0,.4)
  state.heat=Math.min(1,state.heat+dt/3)
  if(state.heat>1-1e-6){state.heat=1;state.cooling=true}
  if(delay>=-1e-6)return
  delay+=interval
  // Each ray stops on its first surface. Resolve the whole cone before
  // removing anything so one pulse cannot burn through newly broken cover.
  victims.clear()
  if(hit.dist<=reach&&hit.obj)victims.add(hit.obj)
  right.set(Math.cos(s.yaw),0,-Math.sin(s.yaw))
  up.crossVectors(right,dir).normalize()
  for(let i=0;i<12;i++){
   const a=phase+i*Math.PI/6,r=i%3===0 ? .065 : .135
   ray.copy(dir).addScaledVector(right,r*Math.cos(a)).addScaledVector(up,r*Math.sin(a)).normalize()
   const contact=cast(s,origin,ray,reach)
   if(contact.obj)victims.add(contact.obj)
  }
  phase+=.37
  for(const target of victims)damage(target,'flame')
  if(hit.dist<=reach){
   fx.puff(hit.point,4,.21,true)
   fx.puff(hit.point,3,.58,false)
  }
  fx.hiss()
 }
 return state
}
