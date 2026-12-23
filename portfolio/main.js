const $ = s=>document.querySelector(s)
const data=window.portfolio
let manual
try{manual=localStorage.getItem('qifan-theme')}catch{}
function syncTheme(){
  const dark=document.documentElement.dataset.theme==='dark'
  $('#theme').setAttribute('aria-label',dark?'切换到浅色模式':'切换到深色模式')
}
systemTheme.addEventListener('change',()=>{if(!manual){setTheme();syncTheme()}})
$('#theme').onclick=()=>{
  manual=document.documentElement.dataset.theme==='dark'?'light':'dark'
  setTheme(manual);syncTheme()
  try{localStorage.setItem('qifan-theme',manual)}catch{}
}
syncTheme()
function menu(open){
  $('#menu').setAttribute('aria-expanded',open)
  $('#menu').textContent=open?'关闭':'菜单'
  $('header').classList.toggle('open',open)
}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu,#theme'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('header').classList.contains('open')){menu(false);$('#menu').focus()}})
$('header').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('header').contains(e.relatedTarget))menu(false)})
function header(){ $('header').classList.toggle('pinned',scrollY>30) }
header();addEventListener('scroll',header,{passive:true})
$('#numbers').innerHTML=data.numbers.map(([number,label,unit=''])=>
  `<div><dt>${label}</dt><dd>${number}<small>${unit}</small></dd></div>`).join('')
for(const key of ['experiments','resources']){
  for(const [title,type,href] of data[key]){
    const row=document.createElement(href?'a':'div')
    row.append(title)
    const sub=document.createElement('small')
    sub.textContent=type+(href?' ↗':'')
    row.append(sub)
    if(href){row.href=href;row.target='_blank';row.rel='noopener'}
    $('#'+key).append(row)
  }
}
function addImage(id,src,alt){
  if(!src)return
  const img=new Image()
  img.alt=alt
  img.onload=()=>{const box=$(id);box.hidden=false;box.className='art';box.replaceChildren(img)}
  img.src=src
}
addImage('#english-media',data.englishImage,'英语学习工具界面')
addImage('#film-media',data.filmImage,'《我需要创意》短片定帧')
$('#turn').onclick=e=>{
  const rear=e.currentTarget.classList.toggle('rear')
  $('#turn span').textContent=rear?'看正面 ↻':'看背面 ↻'
}
const dialog=$('dialog')
$('dialog button').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
data.videos.forEach((item,i)=>{
  const film=document.createElement('article')
  const src='assets/'+item.src+'-stats.jpg'
  film.className='film'
  film.innerHTML=`<a href="${item.url}" target="_blank" rel="noopener" aria-label="在抖音打开《${item.title}》">
    <div class="poster"><div class="thumb"><img src="${src}" decoding="async" alt="" style="top:-${item.y/195*100}%"></div>
    <div class="postertext"><span class="micro">0${i+1} &nbsp; / &nbsp; ${item.type}</span><h3>${item.title}</h3><span class="play">抖音播放 ↗</span></div></div></a>
    <div class="stats"><time>${item.date}</time><span>播放 ${item.views}</span><span>点赞 ${item.likes}</span><button aria-label="查看《${item.title}》数据截图">数据截图 ＋</button></div>`
  film.querySelector('button').onclick=()=>{
    $('dialog img').src=src
    $('dialog img').alt=item.title+'，播放 '+item.views+'，点赞 '+item.likes+'，分享 '+item.shares
    dialog.showModal()
  }
  $('#films').append(film)
})
const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.add('shown')
    reveal.unobserve(entry.target)
  }
},{rootMargin:'0px 0px 6% 0px'})
document.querySelectorAll('.split, .case, .film, .headline, #numbers').forEach(el=>{
  el.classList.add('fade')
  reveal.observe(el)
})
