// Each entry lists base damage and the increment for each rank.
// Military armour is independent of destruction damage against the city.
const weapons={
 gun:     {city:[1,1],   army:[1,.65],   cap:.34},
 missile: {city:[19,5],  army:[5,1],     cap:.65},
 splash:  {city:[12,4],  army:[3,.75],   cap:.50},
 stomp:   {city:[20,4],  army:[4,1],     cap:.60},
 flame:   {city:[1.6,.55],army:[1.1,.2], cap:.14},
 laser:   {city:[7,4],   army:[2.5,.5],  cap:.45},
 arc:     {city:[6,2],   army:[2,.5],    cap:.45},
 nova:    {city:[11,4],  army:[3,.5],    cap:.45},
 ram:     {              army:[4,0],     cap:.50}
}
export function damageAmount(target,attack,ranks){
 // Ordinary contact with buildings and street objects uses the simulation's raw damage.
 const power=1+ranks.power*.15
 if(typeof attack==='number')return attack*power
 const stats=weapons[attack]
 const [base,increase]=target.enemy?stats.army:stats.city
 const rank=attack==='ram'?1:ranks[attack==='splash'?'missile':attack]
 const damage=(base+increase*(rank-1))*power
 return target.enemy?Math.min(damage,target.max*stats.cap):damage
}
