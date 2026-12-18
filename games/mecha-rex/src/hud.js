import {drawCallouts} from './callouts'
import {roadMap} from './city'
const amber='#ff983f',white='#edfaff',cyan='#88efff'
const canvas=document.querySelector('#hud'),c=canvas.getContext('2d')
const coarse=matchMedia('(pointer:coarse)'),impact=document.getElementById('impact')
const map=document.createElement('canvas')
map.width=map.height=1024
const ctx=map.getContext('2d');ctx.scale(.8,.8);ctx.translate(640,640)
let cachedRun,destruction
function paintBlock(o){
 ctx.fillStyle=o.dead?'#b34a25':'#344550'
 ctx.beginPath();for(const [a,b] of o.p)ctx.lineTo(a,b)
 ctx.fill()
}
// Keep static map geometry on a separate layer. Only repaint destroyed blocks.
function refreshMap(s){
 if(cachedRun!==s){
  cachedRun=s;ctx.clearRect(-640,-640,1280,1280);roadMap(ctx,true)
  for(const b of s.city.blocks)paintBlock(b)
 }else if(destruction!==s.count){
  for(const b of s.city.blocks)if(b.dead)paintBlock(b)
 }
 destruction=s.count
}
function instruments(s,w,h){
 const wide=w/h>1.33&&w>=760
 const center=h*.921
 const height=wide?Math.max(33,h*.081):Math.min(h*.115,100)
 const span=wide?w*.149:Math.min(w*.39,346)
 const side=wide?w*.091:Math.min(w*.157,155)
 const sideX=wide?w*.193:span/2+side*.5+6
 const x=w/2,y=center-height/2
 c.save();c.shadowBlur=0
 const m=s.impact
 c.translate(w*(.5+m.x),h*(.5+m.y));c.scale(m.zoom,m.zoom);c.translate(-w/2,-h/2)
 const font=Math.min(19,Math.max(10,Math.min(span/10.6,height*.245)))
 function text(str,px,py,size,maxWidth,color){
  c.font=size+'px Raj,KR,sans-serif';c.textAlign='center';c.textBaseline='middle'
  c.fillStyle=color;c.fillText(str,px,py,maxWidth)
 }
 function panel(X,W){
  const left=X-W*.5
  if(!wide){
   c.fillStyle='#1d242c';c.fillRect(left-3,y-4,W+6,height+8)
   c.strokeStyle='#596269';c.lineWidth=1;c.strokeRect(left-1,y-1,W+2,height+2)
  }
  c.fillStyle='#040a10';c.fillRect(left,y,W,height)
  c.fillStyle='#0e1e28';c.fillRect(left,y,W,height*.43)
 }
 panel(x-sideX,side);panel(x+sideX,side);panel(x,span)
 const title=Math.min(20,Math.max(font,Math.min(side*.18,height*.27)))
 const num=Math.min(49,height*.53,side*.4)
 text('KM/H',x-sideX,y+height*.23,title,side-4,cyan)
 text(Math.round(s.speed*3.6).toString().padStart(3,'0'),x-sideX,y+height*.712,num,side-5,white)
 text('파괴 점수',x+sideX,y+height*.23,title,side-4,amber)
 const score=s.score.toLocaleString()
 text(score,x+sideX,y+height*.712,num*.92,side-5,white)
 const column=span/3
 for(let i=0;i<3;i++){
  const X=x+column*(i-1),width=column-4
  const cd=i===1?s.missile:i===2?s.stomp:0,ratio=i===1?cd/s.missileTime:cd/s.stompTime
  const tag=i===0?'기관포'+(s.ranks.barrels?'×'+(1+s.ranks.barrels):''):i===1?'미사일×'+(2+s.ranks.salvo*2):'지진파'
  const fill=cd>0?amber:cyan
  const ready=i===0?'∞':'준비'
  text(tag,X,y+height*.22,font,width,white)
  text(cd>0?Math.max(.1,cd).toFixed(1):ready,X,y+height*.615,Math.min(height*.39,font*(i===0?1.8:cd>0?1.55:1.15)),width,fill)
  c.fillStyle='#253745';c.fillRect(X-width/2,y+height*.86,width,Math.max(2,height*.058))
  c.fillStyle=fill;c.fillRect(X-width/2,y+height*.86,width*(1-ratio),Math.max(2,height*.058))
 }
 c.restore()
}
export function HUD(s,camera){
 const w=innerWidth,h=innerHeight,r=Math.min(1.65,devicePixelRatio,Math.sqrt(2400000/(w*h))),u=Math.min(w/1300,h/730),mobile=w<720
 if(canvas.width!==Math.floor(w*r)||canvas.height!==Math.floor(h*r)){canvas.width=w*r;canvas.height=h*r}
 c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h)
 const label=(text,x,y,size,color=white,font='Raj,KR',align='center')=>{
  c.font=Math.max(size,9)+'px '+font;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y)
 }
 const line=(x,y,a,b,col,width=1)=>{
  c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()
 }
 const rect=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(x,y,a,b)}
 c.shadowColor='#000b';c.shadowBlur=2
 const x=w/2,y=h/2,scale=Math.max(.67,u)
 drawCallouts(s,c,w,h,w<=700||coarse.matches,impact.value)
 // Enemy indicators, red hit feedback and direction of incoming fire.
 for(const foe of s.enemies){
  if(foe.dead||!foe.visible)continue
  const q=foe.mesh.position.clone()
  q.y+=foe.air?4:3.9;q.project(camera)
  if(Math.abs(q.x)>.93||q.z>1||q.z<0||Math.abs(q.y)>.92){
   // Off-screen units about to fire get a directional warning around the reticle.
   if(foe.reload<1.35){
    c.save();c.translate(x,y);c.rotate(s.yaw+Math.atan2(foe.x-s.x,s.z-foe.z))
    c.scale(scale,scale);c.strokeStyle=foe.reload<.5?'#ff5541':'#ffbc56';c.lineWidth=3
    c.beginPath();c.moveTo(-8,-94);c.lineTo(0,-101);c.lineTo(8,-94);c.stroke();c.restore()
   }
   continue
  }
  const a=x*(1+q.x),size=Math.max(10,13*u),width=size*4.8
  const screenY=y*(1-q.y)
  const b=Math.abs(a-x)<width&&Math.abs(screenY-y)<28*scale?y-31*scale:screenY
  const col=foe.reload<.95?'#ffce59':'#ff5251'
  rect(a-width/2-2,b-size*1.65,width+4,size*1.65+5,'#130f1acc')
  label(foe.reload<.95?'발사 임박':foe.kind,a,b-size*.8,size,white)
  rect(a-width/2,b,width,3,'#444853')
  rect(a-width/2,b,width*foe.hp/foe.max,3,col)
  line(a-4,b+6,a,b+10,col,2);line(a,b+10,a+4,b+6,col,2)
 }
 if(s.hurt>0){
  c.save();c.globalAlpha=s.hurt*1.65
  const g=c.createRadialGradient(x,y,Math.min(x,y)*.31,x,y,Math.max(x,y))
  g.addColorStop(0,'#ff230000');g.addColorStop(1,'#ff2400ba')
  rect(0,0,w,h,g)
  c.translate(x,y);c.rotate(s.hitFrom+s.yaw)
  c.beginPath();c.arc(0,0,78*scale,-1.94,-1.2);c.strokeStyle='#ff4438';c.lineWidth=6;c.stroke();c.restore()
 }
 c.save();c.translate(x,y);c.scale(scale,scale)
 for(let i=0;i<4;i++){
  c.rotate(Math.PI/2)
  line(12,0,32,0,white,2)
  c.beginPath();c.arc(0,0,21,.21,1.36);c.strokeStyle=amber;c.lineWidth=2;c.stroke()
  if(s.hit>0||s.finish>0){
   const killed=s.finish>0,t=killed?s.finish/.21:s.hit/.15
   const r=8+(1-t)*(killed?14:6),end=r+(killed?12:8)
   c.globalAlpha=Math.min(1,t*2)
   line(r,r,end,end,killed?'#ff5d19':'#ffb235',killed?4:3)
   line(r,r,r+4,r+4,'#fffbe5',2)
   c.globalAlpha=1
  }
 }
 rect(-2,-2,4,4,amber)
 if(s.target?.p&&!s.target.dead){
  const ratio=s.target.hp/s.target.max,color=ratio<.3?'#ff6654':amber
  c.save()
  if(s.flame.active)c.translate(0,-101)
  rect(-61,36,122,26,'#07111fd9')
  label('건물',-53,47,13,white,'KR','left')
  label(Math.ceil(s.target.hp)+' / '+s.target.max+' HP',53,47,15,color,'Raj,KR','right')
  rect(-61,59,122,3,'#404550');rect(-61,59,122*ratio,3,color)
  c.restore()
 }
 if(s.combo>1&&s.timer>0)label('×'+s.combo+'  COMBO',0,s.flame.active?49:-53,21,amber)
 if(s.eventT>0){c.globalAlpha=Math.min(1,s.eventT*3);label(s.event,0,73,17);c.globalAlpha=1}
 c.restore()
 // Heading tape
 const dir=(360-s.yaw*180/Math.PI%360)%360
 if(!mobile&&h>540){
  c.save();c.translate(x,h*.071);c.scale(scale,scale)
  rect(-164,-18,328,36,'#07131e66')
  for(let i=-9;i<=9;i++){
   let a=Math.floor(dir/5)*5+i*5,X=(a-dir)*3.55
   if(Math.abs(X)>156)continue
   line(X,-14,X,a%15===0?-3:-9,white)
   const hd=(a+360)%360
   if(hd%15===0)label(['N','E','S','W'][hd/90]||hd,X,8,14,hd%90===0?amber:white)
  }
  c.beginPath();c.moveTo(-5,-20);c.lineTo(5,-20);c.lineTo(0,-11);c.fillStyle=amber;c.fill();c.restore()
 }
 const compact=mobile||h<=540,barWidth=Math.min(w*(mobile?.40:.34),400),barX=x-barWidth/2
 const barY=h*(compact?.058:.111),barStep=compact?16:Math.max(19,21*u)
 c.save()
 c.translate(barX,barY)
 const status=(row,title,value,ratio,color)=>{
  const z=row*barStep
  rect(0,z,barWidth,barStep-1,'#07111fe6')
  rect(0,z,barWidth*ratio,barStep-1,color+'39')
  rect(0,z+barStep-3,barWidth*ratio,2,color)
  label(title,6,z+barStep*.5,barStep*.7,color,'Raj,KR','left')
  label(value,barWidth-6,z+barStep*.5,barStep*.68,white,'Raj,KR','right')
 }
 if(s.combat)status(0,'HP  '+s.hp+' / '+s.maxHp,'WAVE '+s.wave,s.hp/s.maxHp,s.hp<=35?'#ff685a':'#65f9cf')
 status(s.combat?1:0,'LV. '+s.level, s.xp+' / '+s.need+' XP',Math.min(1,s.xp/s.need),'#ffb14e')
 if(s.flame.heat>0){
  const f=s.flame
  const title=f.cooling?'과열 · 냉각 중':f.outOfRange?'화염 · 사거리 밖':'화염 Lv.'+s.ranks.flame
  status(s.combat?2:1,title,Math.round(f.heat*100)+'%',f.heat,f.cooling?'#ff6552':'#ff913c')
 }
 c.restore()
 const R=mobile?35:Math.max(42,67*u),X=R+w*.092,Y=h*.075+R
 c.save();c.translate(X,Y);c.beginPath();c.arc(0,0,R,0,Math.PI*2);c.clip()
 c.fillStyle='#06151b';c.fillRect(-R,-R,2*R,2*R)
 c.rotate(s.yaw);c.globalAlpha=.84;c.scale(R/150,R/150)
 refreshMap(s);c.shadowBlur=0
 c.drawImage(map,-s.x-640,-s.z-640,1280,1280)
 for(const foe of s.enemies)if(!foe.dead){
  c.beginPath();c.arc(foe.x-s.x,foe.z-s.z,Math.max(8,440/R),0,Math.PI*2)
  c.fillStyle=foe.air?'#ffe257':'#ff4131';c.fill()
 }
 c.restore()
 c.strokeStyle='#deedf69c';c.lineWidth=1.3;c.beginPath();c.arc(X,Y,R,0,Math.PI*2);c.stroke()
 c.beginPath();c.moveTo(X,Y-10);c.lineTo(X+7,Y+8);c.lineTo(X,Y+4);c.lineTo(X-7,Y+8);c.fillStyle=amber;c.fill()
 label('N',X+Math.sin(s.yaw)*(R-10),Y-Math.cos(s.yaw)*(R-10),12)
 label('강남역',X,Y+R+14,Math.max(11,14*u))
 if(!s.third){
  instruments(s,w,h)
 }else{
  const size=mobile?13:18*scale,Y=h*(mobile?.92:.91)
  rect(x-size*10,Y-size*1.3,size*20,size*2.6,'#061018d9')
  label(Math.round(s.speed*3.6)+' KM/H    •    '+s.score.toLocaleString()+' PTS',x,Y-size*.52,size+1,amber)
  label('기관포×'+(1+s.ranks.barrels)+'   미사일×'+(2+2*s.ranks.salvo)+' '+(s.missile?s.missile.toFixed(1):'준비')+'   지진파 '+(s.stomp?s.stomp.toFixed(1):'준비'),x,Y+size*.6,size*.88)
 }
 if(s.noticeT>0){
  let ty=h*(compact?.26:.226)
  rect(x-117,ty-16,234,32,'#0b111ac9');label(s.notice,x,ty,14,white)
 }
 if(!mobile&&!coarse.matches){
  const size=Math.max(11,14*u)
  label('R  화염     V  시점 전환     P  일시 정지',w*.9,h*.075+49,size,white,'Raj, KR','right')
  if(s.time<9&&!s.third)label('WASD  이동     좌클릭  기관포     우클릭  미사일     R  화염     SPACE  지진파',x,h*.79,size+1)
 }
}
