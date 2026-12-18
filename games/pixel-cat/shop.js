// The two free items remain available after buying an alternative.
const goods = {
 wand:['낚싯대',0,'toy'], ball:['별빛 공',10,'toy','0 0'],
 mouse:['생쥐 인형',24,'toy','50% 0'], fish:['팔딱 물고기',44,'toy','100% 0'],
 bowl:['살구 그릇',0,'dish'], mint:['민트 그릇',14,'dish','0 100%'],
 berry:['딸기 그릇',30,'dish','50% 100%'], crown:['왕관 그릇',60,'dish','100% 100%']
}
const shop=document.querySelector('#shop')
function initShop(){
 data.bond??=0
 data.coins??=0
 data.owned??=[]
 data.toy??='wand'
 data.dish??='bowl'
 data.rewardTimes??={}
 renderGear()
 updateBalance()
}
function updateBalance(){
 $('#bond').textContent=data.bond
 $('#coins').textContent=data.coins
 $('#balance').textContent=data.coins+' 코인'
}
function reward(action){
 const [amount,delay]={meal:[4,0],clean:[5,0],play:[3,8000],pet:[1,25000]}[action]
 const now=Date.now()
 if(now-(data.rewardTimes[action]||0)<delay)return
 data.rewardTimes[action]=now
 const bonus=Math.min(5,Math.floor(data.bond/20))
 const earned=amount*2+bonus
 data.bond+=amount
 data.coins+=earned
 updateBalance()
 save()
 const popup=$('#gain')
 popup.textContent='♥ 호감도 +'+amount+'　+'+earned+' 코인'
 popup.getAnimations().forEach(a=>a.cancel())
 popup.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,offset:.12},{opacity:1,offset:.85},{opacity:0,transform:'translateY(-8px)'}],{duration:2250})
}
function paint(node,id){
 const pos=goods[id]?.[3]
 node.toggleAttribute("data-sheet",!!pos)
 node.style.backgroundImage=pos?'url(pixel-goods.png)':''
 node.style.backgroundPosition=pos||''
}
function renderGear(){
 paint($('#wand .item'),data.toy)
 $('#wand').lastChild.textContent=goods[data.toy][0]
 paint($('#feed .item'),data.dish)
 paint($('#bowl .item'),data.dish)
}
function renderShop(){
 const shelf=$('#shelf')
 shelf.replaceChildren()
 for(const [id,[name,price,slot]] of Object.entries(goods)){
  const owned=!price||data.owned.includes(id)
  const active=data[slot]===id
  const button=document.createElement('button')
  button.dataset.id=id
  button.disabled=active||(!owned&&price>data.coins)
  button.className=active?'equipped':''
  const caption=active?'사용 중':owned?'사용하기':price+' 코인'
  button.innerHTML='<i class="item"></i>'+name+'<span>'+caption+'</span>'
  const icon=button.firstChild
  paint(icon,id)
  if(!price)icon.style.backgroundImage=id==='wand'?'url(wand.png)':'url(feed.png)'
  button.onclick=()=>{
   if(!owned){
    if(data.coins<price||data.owned.includes(id))return
    data.coins-=price
    data.owned.push(id)
   }
   data[slot]=id
   save();updateBalance();renderGear();renderShop();tone(730)
   $('#shopMessage').textContent=name+' 사용 중'+(owned?'':' · '+price+' 코인 사용')
  }
  shelf.append(button)
 }
}
document.querySelector('#openShop').onclick=async()=>{
 if(busy){say('고양이가 돌아오면 상점을 열어 주세요');return}
 if(mode)await finish()
 $('#shopMessage').textContent='구매하면 바로 사용해요. 다시 바꿀 때는 무료예요.'
 renderShop()
 shop.showModal()
}
document.querySelector('#shopClose').onclick=()=>shop.close()
