// One short-lived caption per discharge, timed by the simulation so pause
// and level selection also freeze the animation.
const lifetime=.62
function expire(s,replacing){
 for(let i=s.callouts.length-1;i>=0;i--){
  if(s.callouts[i].key===replacing||s.time-s.callouts[i].time>=lifetime)s.callouts.splice(i,1)
 }
}

export function announce(s,key,name,end){
 expire(s,key)
 const active=s.callouts
 // Resolve left/right once in the pilot's frame. Turning after the shot
 // shouldn't drag the caption through the sight.
 const lateral=(end.x-s.x)*Math.cos(s.yaw)-(end.z-s.z)*Math.sin(s.yaw)
 let side=lateral>0?1:-1
 const count=sign=>active.filter(p=>p.side===sign).length
 if(key==='nova'&&count(side)>count(-side))side=-side
 // Only the radial pulse can use either side. Leave the two directional
 // slots free if a laser and a bolt fire along the same bearing.
 if(count(side)===2){
  const pulse=active.find(p=>p.key==='nova')
  pulse.side=-side
  pulse.slot=0
 }
 const slot=active.some(p=>p.side===side&&p.slot===0)?1:0
 active.push({key,name,side,slot,time:s.time})
}

// Hand-drawn silhouettes, in a 360 x 180 design space. Bake the print
// details and Korean lettering once per weapon, not every animation frame.
const styles={
 laser:{
  shape:'M26 98 64 78 44 54 96 60 86 24 134 47 158 18 180 46 223 13 223 41 289 17 267 48 337 51 303 77 349 97 283 106 308 136 239 123 230 157 200 131 153 166 143 139 81 161 98 130 22 144 58 114Z',
  outer:'#f03546',inner:'#ff7141',type:'#fffdf6'
 },
 arc:{
  shape:'M12 119 65 76 32 69 97 59 84 28 132 47 182 12 172 44 257 9 229 47 308 21 280 56 345 48 300 86 338 95 264 115 285 141 228 126 187 168 188 134 98 166 133 128 54 154 73 119Z',
  outer:'#ffb500',inner:'#ffed55',type:'#54ebff'
 },
 nova:{
  shape:'M39 119 Q2 81 58 74 Q39 37 99 55 Q103 20 147 44 Q171 8 202 35 Q246 2 256 40 Q309 17 298 57 Q351 50 322 91 Q353 127 293 118 Q293 150 244 126 Q229 167 192 139 Q145 177 130 140 Q82 176 73 137 Q31 156 39 119Z',
  outer:'#923cea',inner:'#e09fff',type:'#fff379'
 }
}
const cache=new Map()
function artwork(key,name){
 if(cache.has(key))return cache.get(key)
 const {shape,outer,inner,type}=styles[key]
 const sheet=document.createElement('canvas')
 sheet.width=720;sheet.height=360
 const g=sheet.getContext('2d'),ink='#101020',paper='#fffdf2'
 g.scale(2,2)
 g.lineJoin='round'
 function paint(path,fill,line=0,stroke=ink){
  if(line){g.lineWidth=line;g.strokeStyle=stroke;g.stroke(path)}
  g.fillStyle=fill;g.fill(path)
 }
 // Halftone halo and tapered speed lines.
 for(let j=-9;j<=9;j++)for(let i=-18;i<=18;i++){
  const x=i*9+(j%2)*4.5,y=j*9,r=3.4*(1-Math.hypot(x/170,y/87)**3)
  if(r<.45)continue
  g.beginPath();g.arc(180+x,90+y,r,0,Math.PI*2);g.fillStyle='#060617b3';g.fill()
 }
 const streaks=new Path2D('M8 77 99 74 96 83Z M5 94 108 83 95 94Z M11 134 84 107 91 114Z M249 79 354 35 281 73Z M269 89 357 70 278 95Z')
 paint(streaks,paper,3)
 const burst=new Path2D(shape)
 g.save();g.translate(1,4);paint(burst,ink,11,paper);g.restore()
 paint(burst,outer,8)
 g.save();g.translate(180,90);g.scale(.80,.73);g.translate(-180,-90);paint(burst,inner);g.restore()
 function star(x,y,r){
  g.save();g.translate(x,y);g.scale(r,r);g.rotate(.22)
  paint(new Path2D('M0 -1 .22 -.2 1 0 .22 .2 0 1 -.22 .2 -1 0 -.22 -.2Z'),paper,.26)
  g.restore()
 }
 star(62,43,14);star(301,131,16);star(321,118,7)
 g.translate(180,91);g.rotate(-.115);g.transform(1,0,-.12,1,0,0)
 g.textAlign='center';g.textBaseline='middle'
 g.font='54px KR, sans-serif'
 const text=name+'!'
 g.scale(302/g.measureText(text).width,1)
 g.strokeStyle=ink
 g.lineWidth=11;g.strokeText(text,2,5)
 g.lineWidth=8;g.strokeText(text,0,0)
 g.fillStyle=type;g.fillText(text,0,0)
 g.lineWidth=.85;g.strokeStyle=type;g.strokeText(text,0,0)
 cache.set(key,sheet)
 if(!document.fonts.check('54px KR',name)){
  document.fonts.ready.then(()=>cache.delete(key))
 }
 return sheet
}

export function drawCallouts(s,c,w,h,touch,motion){
 expire(s)
 if(!s.callouts.length)return
 const portrait=w<=h
 const width=portrait ? Math.min(w*.335,h*.19,180) : Math.min(w*.176,h*.295,touch?200:250)
 const factor=motion==='off'?0:motion==='light' ? .35 : 1
 c.save()
 c.shadowBlur=0
 for(const p of s.callouts){
  const t=s.time-p.time
  const pop=t<.08?-.28+.35*(1-(1-t/.08)**3):.07*Math.max(0,1-(t-.08)/.09)
  const size=width*(1+pop*factor)
  let inset=width*.56+w*(portrait ? .025 : .055)
  let y=h*(portrait ? .342 : .40)+p.slot*width*.54
  if(touch&&!portrait){
   // The movement pad fills the lower left; the fire buttons start higher
   // on the right. Keep both lanes clear even with two shots on one side.
   if(p.side<0){
    inset=Math.max(inset,w*.06+h*.16+width*.60)
    y=Math.max(h*.409,h*.075+92+width*.27)+p.slot*width*.54
   }else{
    const buttonsTop=h*.79-Math.max(60,h*.14)-Math.max(50,h*.12)
    y=Math.min(h*.256,buttonsTop-.81*width)+p.slot*width*.54
    if(h<350&&!p.slot)inset=Math.max(inset,.10*w+74+.54*width)
   }
  }
  const x=(p.side<0?inset:w-inset)+p.side*factor*width*(.065*Math.max(0,1-t/.09)+.02*t)
  c.globalAlpha=Math.min(1,(lifetime-t)/.16)
  c.drawImage(artwork(p.key,p.name),x-size/2,y-size/4,size,size/2)
 }
 c.restore()
}
