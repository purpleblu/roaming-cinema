(()=>{
 const $=id=>document.getElementById(id),params=new URLSearchParams(location.search)
 const save=(k,v)=>{try{sessionStorage.setItem('cinema.'+k,v)}catch{}}
 const read=k=>{try{return sessionStorage.getItem('cinema.'+k)}catch{}}
 const q=params.get('quality')||read('quality')
 const replay=params.has('intro'),again=!replay&&(read('entered')==='yes'||params.has('quality')||location.hash==='#roof')
 let running=false,timer,wait
 const ticket=window.cinemaTicket={
  low:q?q==='low':!!(navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4),
  forced:!!q,reduced:matchMedia('(prefers-reduced-motion:reduce)').matches,
  save,requested:again,skip:again,failed:false,
  started(){clearTimeout(timer);clearTimeout(wait);$('hint').textContent='点击屏幕入场';$('notice').textContent=''},
  arrived(){
   clearTimeout(timer);clearTimeout(wait);save('entered','yes')
   $('notice').textContent=''
   if(params.has('quality')||replay)history.replaceState(null,'',location.pathname)
  },
  fail(){
   if(ticket.failed)return
   ticket.failed=true;clearTimeout(timer);clearTimeout(wait)
   location.replace('lite.html?fallback=1'+(params.get('for')?'&for='+params.get('for'):'')+location.hash)
  }
 }
 // Small, tiled film stock; no full-screen pixel processing.
 const tile=document.createElement('canvas')
 tile.width=tile.height=160
 const g=tile.getContext('2d')
 const pixels=g.createImageData(160,160)
 for(let i=0;i<pixels.data.length;i+=4){
  const value=Math.floor(Math.random()*256)
  pixels.data.set([value,value,value,150],i)
 }
 g.putImageData(pixels,0,0)
 for(let j=0;j<13;j++){g.fillStyle=j%2?'#fff':'#000';g.fillRect(Math.random()*160,Math.random()*160,1,2)}
 document.body.style.setProperty('--grain','url('+tile.toDataURL()+')')
 const begin=performance.now()
 if(!ticket.reduced&&!again){
  const interval=setInterval(()=>{
   if(document.body.matches('.ready,.flying')){clearInterval(interval);return}
   const t=(performance.now()-begin)/1000
   $('counter').textContent=[Math.floor(t/60),Math.floor(t%60),Math.floor(t%1*24)].map(v=>String(v).padStart(2,'0')).join(':')
  },42)
 }
 const sky=$('sky')
 for(let i=0;i<175;i++){
  const dot=document.createElement('i'),r=.6+Math.random()**3*2.1
  dot.style.cssText='top:'+Math.random()*100+'%;left:'+Math.random()*100+'%;width:'+r+'px;height:'+r+'px;opacity:'+(Math.random()*.7+.14)+';animation-delay:-'+Math.random()*3+'s'
  sky.append(dot)
 }
 function start(){
  if(running){ticket.skip=true;return}
  running=true
  if(!window.WebGL2RenderingContext||!document.querySelector('dialog').showModal)return ticket.fail()

  $('pass').hidden=true
  $('pass').onclick=()=>{ticket.skip=true;$('pass').hidden=true}
  wait=setTimeout(()=>$('notice').textContent='准备时间稍长，可以直接选择轻量模式',3100)
  timer=setTimeout(ticket.fail,11500)
  window.addEventListener('error',event=>{
   if(event.filename?.includes('scene.js'))ticket.fail()
  })
  for(const url of ['content.js','island.js','scene.js']){
   const tag=document.createElement('script')
   tag.src=url;tag.async=false;tag.onerror=ticket.fail;document.head.append(tag)
  }
 }
 $('enter').onclick=()=>{
  if(ticket.requested)ticket.skip=true
  $('pass').hidden=ticket.skip||ticket.reduced
  ticket.requested=true;$('hint').textContent='正在点亮影院…'
 }
 document.addEventListener('keydown',e=>{
  if(!document.body.classList.contains('projector')&&e.key==='Enter'&&e.target===document.body){e.preventDefault();$('enter').click()}
 })
 start()
})()
