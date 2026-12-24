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
document.querySelectorAll('.bio').forEach(el=>el.textContent=data.bio)
const groups=Object.entries(data.categories)
const mounts=['product','campus','creative','cinema']
const collection=$('#collection'),evidence=$('#evidence')
const link=(href,label)=>href?`<a href="${href}" class="link" target="_blank" rel="noopener">${label} ↗</a>`:''
function body(item){
  const facts=item.facts?.map(([name,text])=>`<dt>${name}</dt><dd>${text}</dd>`).join('')
  const paragraphs=item.paragraphs?.map(text=>`<p>${text}</p>`).join('')||''
  const label=item.id==='eyesball'?'访问 Eyesball 官网':item.id==='cinema'?'进入漫游电影院':item.src?'在抖音观看':'查看作品'
  return `<p>${item.summary}</p>${paragraphs}${facts?'<dl>'+facts+'</dl>':''}
    ${item.note?'<span class="muted">'+item.note+'</span>':''}
    ${item.src?`<div class="stats"><time>${item.date}</time><span>播放 ${item.views}</span><span>点赞 ${item.likes}</span><span>分享 ${item.shares}</span>
    <button class="link" data-proof="${item.src}">数据截图 ＋</button></div>`:''}
    ${link(item.url,label)} ${link(item.productUrl,'进入产品')}`
}
function visual(item){
  if(item.id==='cinema')return `<div class="cinema"><button id="turn" aria-label="切换电影院正面和背面"><img src="assets/front.webp" alt="海边的微缩电影院"><img src="assets/rear.webp" alt="电影院背面的玻璃水族馆" loading="lazy"><span>看背面 ↻</span></button></div>`
  if(item.id==='campus')return `<div class="visual campus"><span class="micro">山东财经大学 &nbsp; / &nbsp; 2024.10 — 2026.05</span><div>22k<sup>+</sup><small>任期内账号净增粉丝</small></div><span class="micro">Douyin &nbsp; · &nbsp; 内容运营</span></div>`
  if(!item.image&&!item.cover)return ''
  const img=`<img class="${item.cover?'compact':''}" src="${item.image||item.cover}" alt="${item.title}">`
  return item.url?`<a class="art" href="${item.url}" target="_blank" rel="noopener">${img}</a>`:`<div class="art">${img}</div>`
}
groups.forEach(([key,group],i)=>{
  const label=group.title+'<sup>'+(i+1)+'</sup>'
  $('#index-links').insertAdjacentHTML('beforeend',`<a href="#${key}">${label}</a>`)
  const item=group.items.find(w=>w.id===group.featured)||group.items[0]
  if(!item)return
  const mount=$('#'+mounts[i])
  const inlineArt=item.id==='creative' ? visual(item) : ''
  const art=inlineArt?'':visual(item)
  const heading=key==='skills'?'<span class="micro">Interactive Web</span>':`<h2 class="micro">${label}${item.date?'　/　'+item.date:''}</h2>`
  mount.className+=(art?' case':' split')+(i===1?' reverse':'')
  mount.innerHTML=`${art||heading}<div class="copy">
    ${art?heading:''}<h3>${item.title}</h3>${inlineArt}${body(item)}
    <a class="browse" href="#${key}">${key==='video'?'查看内容运营代表作':'查看'+group.title+'作品集'} ↗</a></div>`
})
if($('#turn'))$('#turn').onclick=e=>{
  const rear=e.currentTarget.classList.toggle('rear')
  $('#turn span').textContent=rear?'看正面 ↻':'看背面 ↻'
}
document.addEventListener('click',e=>{
  const proof=e.target.closest('[data-proof]')
  if(!proof)return
  $('#evidence img').src='assets/'+proof.dataset.proof+'-stats.jpg'
  evidence.showModal()
})
function chooseGroup(){
  const key=location.hash.slice(1)
  if(evidence.open)evidence.close()
  const index=groups.findIndex(([slug])=>slug===key)
  if(index<0){if(collection.open)collection.close();return}
  const group=groups[index][1]
  $('#category-title').innerHTML=group.title+'<sup>'+(index+1)+'</sup>'
  $('#rows').innerHTML=group.items.map(item=>`
    <details name="works">
      <summary>${item.cover?`<img src="${item.cover}" alt="">`:''}
        <span><strong>${item.title}</strong><small>${item.summary}</small>
          ${item.views?`<small>播放 ${item.views}　点赞 ${item.likes}</small>`:''}</span>
        <time>${item.year}</time></summary>
      <div class="copy">${item.image?visual(item):''}${body(item)}</div>
    </details>`).join('')
  if(!collection.open)collection.showModal()
  collection.scrollTop=0
}
$('#rows').addEventListener('toggle',e=>{
  if(e.target.open)e.target.scrollIntoView({block:'nearest',behavior:'instant'})
},true)
function dismiss(){
  if(history.state?.collection)history.back()
  else{history.replaceState(null,'',location.pathname+location.search);collection.close()}
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!groups.some(([key])=>a.hash==='#'+key))return
  e.preventDefault()
  history.pushState({collection:true},'',a.hash)
  chooseGroup()
})
collection.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
$('#collection button').onclick=dismiss
$('#evidence button').onclick=()=>evidence.close()
for(const d of [collection,evidence])d.onclick=e=>{
  if(e.target!==d)return
  const rect=d.getBoundingClientRect()
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)
    d===collection?dismiss():d.close()
}
addEventListener('hashchange',chooseGroup)
chooseGroup()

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
