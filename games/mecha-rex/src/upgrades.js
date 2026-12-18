import {announce} from './callouts'
import * as T from 'three'
import {flameRange} from './flame'
import {cue} from './effects'
const V=T.Vector3
const mods=['barrels','salvo','echo']
const items={
 barrels:{name:'기관포 증설',icon:'gun',text:n=>'동시 발사 '+n+' → '+(n+1)+'발 · 양쪽에 보조 포신 장착'},
 salvo:{name:'미사일 증설',icon:'rocket',text:n=>'한 번에 '+(n*2)+' → '+(2+n*2)+'발 · 좌우 교대로 순차 발사'},
 echo:{name:'여진',icon:'pulse',text:n=>'지진파 0.7초 뒤 같은 지점에 '+(30+n*10)+'% 위력의 여진 발생'},
 gun:{name:'쌍열 기관포',icon:'gun',text:()=>'탄환 피해와 연사 속도 증가'},
 missile:{name:'다연장 미사일',icon:'rocket',text:n=>'폭발 반경 '+(17+4*(n-2))+' → '+(17+4*(n-1))+'m · 재장전 단축'},
 stomp:{name:'지진파',icon:'pulse',text:n=>'충격 반경 '+(34+5*(n-2))+' → '+(34+5*(n-1))+'m · 재사용 시간 단축'},
 flame:{name:'화염방사기',icon:'flame',text:n=>'사거리 '+flameRange(n-1)+' → '+flameRange(n)+'m · 연속 피해 증가'},
 laser:{name:'추적 레이저',icon:'laser',text:n=>n===1?'1.5초마다 적을 우선 조준해 레이저 발사':'빔 피해 증가 · 발사 간격 단축'},
 arc:{name:'연쇄 번개',icon:'bolt',text:n=>n===1?'3초마다 주변 표적 3개에 번개가 연속으로 적중':'연쇄 표적 '+(n+1)+' → '+(n+2)+'개 · 피해 증가'},
 nova:{name:'플라스마 파동',icon:'nova',text:n=>n===1?'6초마다 반경 28m 안의 모든 표적을 자동 공격':'파동 반경 '+(18+5*n)+' → '+(23+5*n)+'m · 피해 증가'},
 armor:{name:'장갑 증설',icon:'shield',text:()=> '최대 HP +25 · 현재 HP 35 회복'},
 repair:{name:'긴급 수리',icon:'cross',text:()=> '기체의 HP를 즉시 60 회복'},
 memory:{name:'전투 분석',icon:'pulse',text:()=> '파괴 경험치 획득량 +15%'},
 power:{name:'동력 증폭',icon:'bolt',text:()=> '모든 무기의 기본 피해량 +15%'},
 boost:{name:'추진기',icon:'rocket',text:()=> '기본 이동 속도와 가속 속도 +10%'}
}
export function initProgress(s,combat){
 Object.assign(s,{combat,hp:100,maxHp:100,hurt:0,grace:0,hitFrom:0,wave:1,enemies:[],kills:0,level:1,xp:0,need:100,
  ranks:{barrels:0,salvo:0,echo:0,gun:1,missile:1,stomp:1,flame:1,laser:0,arc:0,nova:0,armor:0,memory:0,power:0,boost:0,repair:0},
  callouts:[],auto:{laser:0,arc:0,nova:0},missileTime:2.5,stompTime:5})
}
export function award(s,o){
 const xp=o.enemy?(o.air?45:40):o.p?36+Math.round((o.max-22)*.68):o.kind==='차량'?10:o.human?2:4
 const earned=Math.round(xp*(1+.15*s.ranks.memory))
 s.xp+=earned
 return earned
}
function choose(list){return list[Math.floor(Math.random()*list.length)]}
export function offers(s){
 const ranks=s.ranks
 const active=['gun','missile','stomp','flame','laser','arc','nova'].filter(k=>ranks[k]>0&&ranks[k]<5)
 const available=mods.filter(k=>ranks[k]<3)
 const locked=['laser','arc','nova'].filter(k=>!ranks[k])
 const extras=['power','memory']
 if(!s.combat||ranks.boost<4)extras.push('boost')
 if(s.combat){
  extras.push('armor')
  if(s.hp<s.maxHp)extras.push('repair')
 }
 const keys=[]
 // Show both projectile upgrades on the first healthy draw.
 if(s.level===2&&available.includes('barrels'))keys.push('barrels')
 else if(active.length)keys.push(choose(active))
 if(locked.length)keys.push(choose(locked))
 if(s.combat&&s.hp<=s.maxHp*.45)keys.push('repair')
 if(keys.length<3&&available.length&&(s.level<=2||s.level%2===0||!active.length)){
  const pool=available.filter(k=>!keys.includes(k))
  if(pool.length)keys.push(s.level===2&&pool.includes('salvo')?'salvo':choose(pool))
 }
 const options=[...active,...available,...extras]
 while(keys.length<3){
  const avail=options.filter(k=>!keys.includes(k))
  if(!avail.length)break
  keys.push(choose(avail))
 }
 return keys.map(key=>{
  const {icon,name,text}=items[key],level=ranks[key]+1
  const label=locked.includes(key)?'자동 무기 해금':key==='repair'?'즉시 회복':(active.includes(key)||mods.includes(key))?'무기 강화':'기체 강화'
  return {key,name,icon,level,label,text:text(level)}
 })
}
export function upgrade(s,key){
 s.ranks[key]++
 if(key==='armor')s.maxHp+=25
 if(key==='armor'||key==='repair')s.hp=Math.min(s.maxHp,s.hp+(key==='armor'?35:60))
 s.missileTime=2.5-.3*(s.ranks.missile-1)
 s.stompTime=5-.55*(s.ranks.stomp-1)
 s.stomp=Math.min(s.stomp,s.stompTime);s.missile=Math.min(s.missile,s.missileTime)
 s.grace=Math.max(s.grace,1.2)
 if(key==='barrels')return '기관포 동시 발사  ×'+(1+s.ranks.barrels)
 if(key==='salvo')return '미사일  '+(2+2*s.ranks.salvo)+'연발'
 return items[key].name+(key==='repair'?' 완료':' Lv.'+s.ranks[key])
}
export function loadout(s){
 return Object.keys(s.ranks).filter(k=>s.ranks[k]&&k!=='repair').map(k=>items[k].name+' '+s.ranks[k]).join('  ·  ')
}
export function targets(s,p,r){
 return [...s.enemies.filter(u=>!u.dead&&u.mesh.position.distanceTo(p)<=r+u.radius),...s.city.nearby(p.x,p.z,r).filter(o=>o.h+r>=p.y)]
}
function targetPoint(o){
 return o.enemy?o.mesh.position.clone():new V(o.x,Math.min(11,o.h*.5)+(!o.p?0:o.h*.13),o.z)
}
export function automatic(s,dt,fx,damage,origin){
 for(const key of Object.keys(s.auto)){
  const rank=s.ranks[key]
  if(!rank)continue
  s.auto[key]=Math.max(0,s.auto[key]-dt)
  if(s.auto[key]>0)continue
  const reach=key==='nova'?23+rank*5:key==='arc'?65:105
  const candidates=targets(s,origin,reach).filter(o=>!o.human)
  const dist=o=>Math.hypot(s.x-o.x,s.z-o.z)
  candidates.sort((a,b)=>Number(!!b.enemy)-Number(!!a.enemy)||dist(a)-dist(b))
  if(!candidates.length){s.auto[key]=.25;continue}
  let start=origin.clone().add(new V(-2*Math.cos(s.yaw),-1,2*Math.sin(s.yaw)))
  if(key==='nova'){
   fx.ring(origin,reach,0xcd70ff)
   announce(s,key,items[key].name,targetPoint(candidates[0]))
   for(const o of candidates)damage(o,key)
   s.auto[key]=6-.55*(rank-1)
  }else{
   let hits=0
   for(const o of candidates.slice(0,22)){
    const end=targetPoint(o),delta=end.clone().sub(start)
    const blocker=s.city.trace(start,delta.clone().normalize(),delta.length(),true)
    if(blocker.obj&&blocker.obj!==o)continue
    if(blocker.obj===o)end.copy(blocker.point)
    if(!hits)announce(s,key,items[key].name,end)
    if(key==='laser'){
     fx.beam(start,end,.27,0x20eeff,.19);fx.beam(start,end,.12,0xffffff,.22)
     damage(o,key)
    }else{
     let prev=start
     for(let i=1;i<=8;i++){
      const p=start.clone().lerp(end,i/8)
      if(i<8)p.add(new V(Math.random()*3-1.5,Math.random()*4-2,Math.random()*3-1.5))
      fx.beam(prev,p,.23,0xa5aaff,.22);prev=p
     }
     damage(o,key)
    }
    fx.puff(end,4,.33,true)
    start=end;hits++
    if(key==='laser'||hits>=rank+2)break
   }
   if(!hits){s.auto[key]=.35;continue}
   s.auto[key]=key==='laser'?1.5-.18*(rank-1):3-.25*(rank-1)
  }
  cue('zap')
 }
}
