import * as T from 'three'

const clamp=T.MathUtils.clamp,limit=n=>clamp(n,-1,1)
const frame=document.getElementById('rim'),left=document.getElementById('leftHand'),right=document.getElementById('rightHand')
const setting=document.getElementById('impact')
if(matchMedia('(prefers-reduced-motion: reduce)').matches)setting.value='light'
try{
 const mode=localStorage.getItem('rexImpact')
 if(['full','light','off'].includes(mode))setting.value=mode
}catch{}
setting.onchange=()=>{try{localStorage.setItem('rexImpact',setting.value)}catch{}}

// Peak force, decay time, angular frequency, vertical sign, light strength.
// Force is cosmetic. It never changes the ray used by a weapon or the pilot's heading.
const profiles={
 gun:     [.245,.074,52, 1,.64],
 launch:  [.47,.109,32, 1,.95],
 blast:   [.85,.176,28, 1,.54],
 hurt:    [.96,.19,33,-1,0],
 stomp:   [1.2,.225,25,-1,.84],
 step:    [.22,.112,26,-1,0],
 collapse:[.76,.27,23,-1,.31],
 ram:     [.49,.14,34,-1,.21]
}
export function motion(){
 const impulses=[]
 let l=0,r=0,prevYaw,prevPitch,gripX=0,gripY=0,tilt=0,lift=0
 const m={x:0,y:0,zoom:1,blur:0,dx:0,dy:0,kick,update}
 function kick(kind,side=0,power=1){
  if(power<=0||setting.value==='off')return
  const [amp,tau,freq,sign,light]=profiles[kind]
  const force=amp*power
  // Many objects can fail together. Treat them as one shock, not dozens.
  const old=impulses.find(o=>o.kind===kind&&o.age===0)
  if(old&&old.force>=force)return
  if(old)impulses.splice(impulses.indexOf(old),1)
  if(impulses.length>=24)impulses.shift()
  impulses.push({kind,side:limit(side),force,tau,freq,sign,age:0})
  l=Math.max(l,light*power*(side>0?.22:1))
  r=Math.max(r,light*power*(side<0?.22:1))
 }
 function update(s,camera,dt,move,stickX,stickY,aimX,aimY){
  const amount=setting.value==='full'?1:setting.value==='light'?.34:0
  if(!amount){impulses.length=0;l=r=gripX=gripY=0}
  let vertical=0,horizontal=0,roll=0,surge=0,energy=0,hand=0
  for(let i=impulses.length-1;i>=0;i--){
   const p=impulses[i],t=p.age,pulse=t*p.freq
   const decay=Math.exp(-t/p.tau)*p.force
   if(decay<.006){impulses.splice(i,1);continue}
   const wave=decay*Math.cos(pulse)
   vertical+=p.sign*wave
   horizontal+=p.side*decay*Math.cos(pulse*.79)
   roll+=decay*(p.side*Math.cos(pulse*.68)+.31*Math.sin(pulse*1.42))
   surge+=decay*Math.cos(pulse*.61)
   hand+=decay*(.48*Math.cos(pulse*.68)+Math.sin(pulse*.76))*p.sign
   energy=Math.max(energy,decay)
   p.age+=dt
  }
  const x=limit(horizontal)*amount,y=limit(vertical)*amount,z=limit(surge)*amount
  const follow=1-Math.exp(-29*dt),force=amount*limit(hand)
  gripX+=(x-gripX)*follow;gripY+=(force-gripY)*follow
  const weight=1-Math.exp(-10*dt)
  tilt+=(stickX-tilt)*weight;lift+=(stickY-lift)*weight
  const step=move*Math.sin(s.phase),third=s.third?.75:1
  // Local rotation produces the same impulse looking down either street.
  camera.rotateX(.024*y*third)
  camera.rotateY(.017*x*third)
  camera.rotateZ((limit(roll)*.019*amount+step*.006)*third)
  camera.translateZ(.24*z*third)
  const pan=limit((s.yaw-(prevYaw??s.yaw))/Math.max(.01,dt)*.22)
  const pitch=limit((s.pitch-(prevPitch??s.pitch))/Math.max(.01,dt)*.24)
  prevYaw=s.yaw;prevPitch=s.pitch
  const turn=Math.min(1,Math.hypot(pan,pitch))
  m.blur=amount===1?Math.min(1,Math.max(energy,turn*.74)):0
  m.dx=limit(x*.88+pan*.95);m.dy=limit(y*.93+pitch*.95)
  if(!s.third){
   // The windshield is a single uncut plate. Its overscan exceeds its maximum
   // displacement in both axes. The instruments use precisely the same matrix.
   m.zoom=1.016
   m.x=.0054*limit(.84*x+.45*gripX+amount*(.34*aimX+.2*step))
   m.y=.0065*limit(-.92*y-.6*gripY+amount*(move*.31*Math.cos(2*s.phase)+aimY*.3))
   frame.style.transform='translate3d('+m.x*100+'%,'+m.y*100+'%,0) scale('+m.zoom+')'
   const bob=move*1.28*Math.cos(s.phase*2)+.34*Math.sin(s.time*2)
   const wrist=(el,side,bend,push,flash)=>{
    const own=1+.32*side*gripX
    const angle=clamp(bend+4*gripX+side*gripY*3.5,-12,12)
    const shift=clamp(bob+push+gripY*6*own+z*1.5,-5,8)
    // Pivots are near the cuff. Crop the straight cut edges outside the viewport.
    el.style.transform='translate3d('+(side*10+gripX*2)+'%,'+(16+shift)+'%,0) rotate('+angle+'deg)'
    el.style.setProperty('--flash',Math.min(1,flash).toFixed(2))
   }
   wrist(left,-1,tilt*9+step,2.6*lift,Math.max(l*amount,s.missileFlash>0?.85:0))
   wrist(right,1,aimX*11+tilt*2,aimY*3,Math.max(r*amount,s.gun>.035?.85:0))
   frame.style.setProperty('--left',Math.min(.78,(l+s.flame.open*.46)*amount).toFixed(2))
   frame.style.setProperty('--right',Math.min(.78,(r+s.flame.open*.46)*amount).toFixed(2))
  }
  const fade=Math.exp(-dt*21)
  l*=fade;r*=fade
 }
 return m
}

// One optional GPU pass on the already rendered world. Only sample this frame,
// so UI text and newly exposed scenery never inherit a previous frame's image.
export function motionBlur(renderer){
 let copy
 const scene=new T.Scene(),cam=new T.Camera()
 const uniforms={picture:{value:null},velocity:{value:new T.Vector2()},strength:{value:0},aspect:{value:1}}
 const mat=new T.ShaderMaterial({
  depthTest:false,depthWrite:false,uniforms,
  vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D picture;
  uniform vec2 velocity;
  uniform float aspect,strength;
  void main(){
   vec2 st=gl_FragCoord.xy/vec2(textureSize(picture,0));
   vec2 p=st-.5;
   float edge=smoothstep(.105,.58,length(p*vec2(min(aspect,1.),min(1./aspect,1.))));
   if(edge==0.){
    gl_FragColor=texelFetch(picture,ivec2(gl_FragCoord.xy),0);
    return;
   }
   vec2 travel=-(p*.045*strength+velocity*vec2(.014/aspect,.014))*edge;
   vec3 rgb=texture2D(picture,st).rgb*.34;
   rgb+=texture2D(picture,st+travel*.25).rgb*.25;
   rgb+=texture2D(picture,st+travel*.50).rgb*.19;
   rgb+=texture2D(picture,st+travel*.75).rgb*.14;
   rgb+=texture2D(picture,st+travel).rgb*.08;
   gl_FragColor=vec4(rgb,1.);
  }`
 })
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 quad.frustumCulled=false;scene.add(quad)
 return function blur(m,low){
  if(m.blur<(low?.42:.22))return false
  const {width,height}=renderer.domElement
  if(!width||!height)return false
  if(copy?.image.width!==width||copy.image.height!==height){
   copy?.dispose()
   copy=new T.FramebufferTexture(width,height)
   copy.magFilter=copy.minFilter=T.LinearFilter
   uniforms.picture.value=copy
  }
  renderer.copyFramebufferToTexture(copy)
  uniforms.velocity.value.set(m.dx,m.dy)
  uniforms.strength.value=m.blur
  uniforms.aspect.value=width/height
  renderer.render(scene,cam)
  return true
 }
}
