import * as T from 'three'
function canvas(size=512){
 const img=document.createElement('canvas');img.width=img.height=size;return img.getContext('2d')
}
function wrap(c,colors=true){
 const t=new T.CanvasTexture(c.canvas);t.wrapS=t.wrapT=T.RepeatWrapping
 if(colors)t.colorSpace=T.SRGBColorSpace
 t.anisotropy=4;return t
}
function scales(){
 const c=canvas();c.fillStyle='#443c33';c.fillRect(0,0,512,512)
 const rand=Math.random
 for(let j=0;j<27;j++)for(let i=0;i<24;i++){
  let x=(i+j%2*.5)*512/24,y=j*512/27,r=9+rand()*3
  let g=c.createRadialGradient(x-3,y-4,1,x,y,r)
  g.addColorStop(0,rand()>.3?'#fff9ef':'#c0b5a5')
  g.addColorStop(.76,rand()>.45?'#b6a983':'#8e887f');g.addColorStop(1,'#625b55')
  c.fillStyle=g;c.beginPath()
  for(let h=0;h<7;h++){
   let a=(h+.4)*Math.PI/3.5,k=r*(.85+.32*rand())
   c.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k*.91)
  }
  c.closePath();c.fill()
 }
 return wrap(c)
}
function worn(){
 const c=canvas(),r=Math.random
 c.fillStyle='#d0d5da';c.fillRect(0,0,512,512)
 for(let i=0;i<54000;i++){
  c.fillStyle=r()>.5?'#212c3580':'#ffffff99';c.fillRect(512*r(),512*r(),2*r(),2*r())
 }
 for(let i=0;i<900;i++){
  let x=512*r(),y=512*r(),k=r()**5
  c.strokeStyle=r()>.45?'#1e252d7f':'#ffffffe6';c.lineWidth=.3+r()*.9
  c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*k*135,y+k*26);c.stroke()
 }
 return wrap(c)
}
function reflect(){
 const sides=[]
 for(let i=0;i<6;i++){
  const c=canvas(128)
  let g=c.createLinearGradient(0,0,0,128)
  for(let [v,t] of [[0,'#465469'],[.23,'#f2f7ff'],[.28,'#a7bad3'],[.5,'#161a25'],[.8,'#322e2e'],[1,'#080c10']])g.addColorStop(v,t)
  c.fillStyle=i===2?'#adbbc9':i===3?'#171416':g;c.fillRect(0,0,128,128)
  if(i!==3){c.fillStyle='white';c.fillRect(30,12,10,63);c.fillRect(42,12,2,63);c.fillRect(83,12,26,39)}
  sides.push(c.canvas)
 }
 const t=new T.CubeTexture(sides);t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t
}
export function finish(armor,steel,dark,skin,gum,tooth){
 const alloy=worn(),envMap=reflect(),leather=scales()
 for(const [mat,refl] of [[armor,.24],[steel,.35],[dark,.09]]){
  Object.assign(mat,{map:alloy,bumpMap:alloy,bumpScale:.025,flatShading:false,envMap,combine:T.MixOperation,reflectivity:refl})
 }
 skin.color.setHex(0x846958)
 Object.assign(skin,{map:leather,bumpMap:leather,bumpScale:.145,flatShading:false})
 tooth.flatShading=false;gum.flatShading=false
}
