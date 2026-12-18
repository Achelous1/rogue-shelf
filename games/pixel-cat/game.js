const $=s=>document.querySelector(s),cat=$('#cat'),toy=$('#toy'),bubble=$('#bubble')
const patterns=['고등어','치즈','턱시도','삼색이','실버','흰냥이'], key='cozycat.v1'
let data,canSave=true
try{data=JSON.parse(localStorage.getItem(key))}catch{canSave=false}
data??={pattern:1,sound:true}
let audio,notice,frame=0,busy=false,mode='',lastPet=0,pets=0,rest=0,moveTimer,catchTimer,hit=false
const wait=t=>new Promise(done=>setTimeout(done,t))
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}catch{canSave=false}
 $('#saveInfo').textContent=canSave?'이 브라우저에 자동 저장돼요. 사이트 데이터를 지우면 기록도 사라져요.':'저장 공간을 사용할 수 없어 이번에만 플레이할 수 있어요.'
}
function say(text,t=2300){
 clearTimeout(notice);$('output').hidden=false;$('output').textContent=text
 notice=setTimeout(()=>$('output').hidden=true,t)
}
function tone(n=550){
 if(!data.sound||!window.AudioContext)return
 audio??=new AudioContext()
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=n;o.frequency.setValueAtTime(n*1.25,t+.085)
 g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.28)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+.3)
}
function sound(){
 $('#audioBtn').innerHTML='<img alt="" src="'+(data.sound?'sound':'mute')+'.png">'
 $('#audioBtn').setAttribute('aria-pressed',data.sound)
}
$('#audioBtn').onclick=()=>{data.sound=!data.sound;sound();tone();save()}
sound()
for(let i=0;i<35;i++)$('#dust').insertAdjacentHTML('beforeend','<i style="top:'+Math.random()*70+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*6+'s"></i>')
const coats=[5,0,1,2,3,4] // preserve saved pattern IDs
patterns.forEach((p,i)=>{
 const b=document.createElement('button');b.type='button'
 b.innerHTML='<span class="pic"><img alt="" src="face'+coats[i]+'.png"><img alt="" src="eyes.png"></span>'+p
 b.onclick=()=>select(i);$('#choices').append(b)
})
let closed=false,facingLeft=false
function draw(){
 const coat=coats[data.pattern]
 $('#face').src='face'+coat+'.png'
 $('#bodyImg').src='body'+coat+'.png'
 $('#eyes').src=closed||['pet','eat'].includes(cat.className)?'happy.png':'eyes.png'
 $('#sprite').style.setProperty('--dir',facingLeft&&['walk','jump','low'].includes(cat.className)?-1:1)
 tailFrame()
}
function tailFrame(){
 $('#tail').src='tail'+coats[data.pattern]+[0,1,2,1][frame%4]+'.png'
}
function wag(){
 frame++;tailFrame()
 setTimeout(wag,Date.now()<rest?95:mode||busy?155:420)
}
wag()
function select(i,quiet=false){
 data.pattern=(i+6)%6
 draw()
 Array.from($('#choices').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===data.pattern))
 if(!quiet){tone(430+i*35);cat.animate([{scale:'.92 1.06'},{scale:1}],{duration:260})}
}
$('#prev').onclick=()=>select(data.pattern-1)
$('#next').onclick=()=>select(data.pattern+1)
select(data.pattern,true)
let eyeTimer,heartTimer
function blink(ms=320){
 clearTimeout(eyeTimer);closed=true;draw()
 eyeTimer=setTimeout(()=>{closed=false;draw()},ms)
}
setInterval(()=>{if(!busy&&!mode&&document.visibilityState==='visible')blink(660)},4700)
function heart(){
 bubble.hidden=false;clearTimeout(heartTimer)
 heartTimer=setTimeout(()=>bubble.hidden=!!data.name,1550)
}
function stats(){
 if(!data.name)return
 const now=Date.now(),mins=Math.max(0,(now-data.updated)/60000)
 data.food=Math.max(0,data.food-mins*.7);data.fun=Math.max(0,data.fun-mins*.45);data.updated=now
 $('#nameTag').textContent=data.name
 $('#day').textContent='함께한 지 '+(1+Math.floor((now-data.birth)/86400000))+'일'
 document.querySelectorAll('meter').forEach((m,i)=>m.value=[data.food,data.fun,data.dirty?35:100][i])
 for(const s of ['#tray','#clean'])$(s).classList.toggle('dirty',data.dirty)
 save()
}
function start(){
 initShop()
 $('#adopt').hidden=true;$('#home').hidden=false;bubble.hidden=true
 document.title=data.name+'의 고양이방';stats()
 if(!canSave)say('저장 공간을 사용할 수 없어요')
}
$('#picker').onsubmit=e=>{
 e.preventDefault();tone()
 Object.assign(data,{name:$('#nickname').value.trim()||'모찌',birth:Date.now(),updated:Date.now(),food:57,fun:65,dirty:false,due:Date.now()+95000})
 start();heart();say('우리 집에 온 걸 환영해!')
}
$('#options').onclick=()=>{
 $('#rename').hidden=$('#reset').hidden=!data.name;$('#newName').value=data.name||''
 $('#reset').textContent='새로 입양하기';save();$('dialog').showModal()
}
$('#change').onclick=()=>{data.name=$('#newName').value.trim()||data.name;stats();document.title=data.name+'의 고양이방'}
$('#reset').onclick=()=>{
 if($('#reset').textContent==='새로 입양하기'){$('#reset').textContent='기존 기록을 지우고 새로 입양하기';return}
 data={pattern:1,sound:data.sound};save();location.reload()
}
function move(x=50,y=64,duration=700){
 facingLeft=x<(parseFloat(cat.style.left)||50)
 cat.style.transition='left '+duration+'ms cubic-bezier(.32,0,.56,1),top '+duration+'ms cubic-bezier(.32,0,.56,1)'
 cat.style.left=x+'%';cat.style.top=y+'%';draw()
}
function side(sign){
 return 50+sign*Math.min(innerWidth<=innerHeight*.75?22:31,31*innerHeight/innerWidth)
}
function pose(name=''){cat.className=name;draw()}
async function back(){
 pose('walk');move();await wait(730);pose();busy=false
}
async function meal(){
 if(data.food>88){say('배가 불러서 조금 남겼어요');return}
 busy=true;pose('walk');move(side(-1),69);await wait(760)
 pose('eat');await wait(1900)
 data.food=Math.min(100,data.food+32);data.fun=Math.min(100,data.fun+3)
 data.due=Math.min(data.due||Infinity,Date.now()+26000)
 reward('meal');stats();tone();heart();say('오독오독, 맛있게 먹었어요');await back()
}
async function toilet(){
 busy=true;pose('walk');move(side(1),69);await wait(740)
 say('모래를 파고 있어요');pose('dig');await wait(1300)
 pose('low');await wait(1800);pose('dig');say('모래를 덮고 있어요');await wait(1300)
 await back();data.dirty=true;data.due=0;stats();say('화장실을 치워 주세요')
}
function pet(){
 const now=Date.now()
 if(now<rest){say('몸을 낮췄어요. 잠시 쉬게 해 주세요');return}
 pets=now-lastPet<4000?pets+1:1;lastPet=now
 if(pets>3){pets=0;rest=now+6000;pose('low');setTimeout(()=>{if(!busy&&!mode)pose()},2200);say('이제 잠깐 혼자 있고 싶어요');return}
 tone(380);blink(1200);heart();pose('pet')
 setTimeout(()=>{if(cat.className==='pet')pose()},1050)
 if(data.name){reward('pet');data.fun=Math.min(100,data.fun+5);stats()}
}
function showMode(){
 for(const id of ['wand','laser'])$('#'+id).setAttribute('aria-pressed',mode===id)
 toy.hidden=!mode;toy.className=mode;paint(toy,mode==='wand'?data.toy:null)
 toy.dataset.kind=mode==='wand'?data.toy:''
}
function target(x,y){
 if(!mode||busy)return
 const inset=Math.min(29,17*innerHeight/innerWidth);x=Math.max(inset,Math.min(100-inset,x));y=Math.max(56,Math.min(73,y))
 toy.style.left=x+'%';toy.style.top=y+'%'
 clearTimeout(moveTimer);clearTimeout(catchTimer)
 facingLeft=x<(parseFloat(cat.style.left)||50);pose('low');hit=false
 moveTimer=setTimeout(()=>{
  pose('walk');move(x,y+3,520)
  catchTimer=setTimeout(()=>{
   pose('jump');tone(680);hit=true;reward('play');data.fun=Math.min(100,data.fun+8);stats()
   if(mode==='wand')toy.hidden=true
   catchTimer=setTimeout(()=>{pose();if(mode==='wand')heart()},550)
  },530)
 },230)
}
async function finish(){
 clearTimeout(moveTimer);clearTimeout(catchTimer);busy=true
 if(mode==='laser'||!hit){
  say('마지막으로 '+(mode==='laser'?'낚싯대':goods[data.toy][0])+' 잡기!')
  toy.className='wand';toy.hidden=false;toy.dataset.kind='';pose('walk')
  move(parseFloat(toy.style.left),parseFloat(toy.style.top)+3,450);await wait(460)
  pose('jump');await wait(400);tone();heart();data.fun=Math.min(100,data.fun+5);stats()
 }
 mode='';showMode();await back()
}
async function act(id){
 if(busy)return
 if(mode){const old=mode;await finish();if(id===old)return}
 if(id==='pet')return pet()
 tone()
 if(id==='feed')return meal()
 if(id==='clean'){
  if(!data.dirty)return say('아직 모래가 깨끗해요')
  reward('clean');data.dirty=false;data.due=Date.now()+300000;stats();say('모래가 다시 보송보송해요!');heart();return
 }
 mode=id;showMode();say('바닥을 드래그해요. 같은 버튼을 누르면 끝나요',3500);target(69,64)
}
for(const [id,label] of Object.entries({feed:'밥 주기',wand:'낚싯대',laser:'레이저',pet:'쓰다듬기',clean:'청소하기'})){
 const b=document.createElement('button');b.id=id;b.innerHTML='<i class="item"></i>'+label
 b.onclick=()=>act(id);$('#actions').append(b)
}
$('#bowl').onclick=()=>act('feed');$('#tray').onclick=()=>act('clean')
cat.onclick=()=>{if(!busy&&!mode)pet()}
cat.onkeydown=e=>{if(['Enter',' '].includes(e.key))cat.click()}
function aim(e){
 if(!mode||busy)return
 toy.hidden=false;target(100*e.clientX/innerWidth,100*e.clientY/innerHeight)
}
$('#room').onpointerdown=aim
$('#room').onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')aim(e)}
if(data.name)start()
setInterval(()=>{
 if(!data.name)return
 stats()
 if(!busy&&!mode&&!document.hidden&&!data.dirty&&data.due<=Date.now()&&!document.querySelector('dialog[open]'))toilet()
},2000)
