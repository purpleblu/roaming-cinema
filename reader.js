const $=s=>document.querySelector(s)
const slug=new URLSearchParams(location.search).get('post')
const post=window.content.articles.find(x=>x.slug===slug)||(!slug&&window.content.articles[0])
const article=$('article')
const el=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e}
const descriptions={poster:'《一切如你所见》海报',qilu:'齐鲁卫视报道画面',sec:'Theranos 对外宣称与实际情况对照表'}
async function read(){
 if(!post){article.textContent='暂时没找到这篇文章。';return}
 document.title=post.title+' · 李淇凡的天台'
 $('#byline').textContent='李淇凡　/　'+post.date
 const file=new URL('articles/'+encodeURIComponent(post.slug)+'.md',location.href)
 const response=await fetch(file)
 if(!response.ok)throw Error(response.status)
 const text=await response.text()
 article.replaceChildren()
 const nav=el('nav')
 let count=0
 for(const paragraph of text.trim().split(/\r?\n\s*\r?\n/)){
   const line=paragraph.trim()
   if(line.startsWith('# ')){
     const title=el('h1',post.title)
     if(post.subtitle)title.append(el('span',post.subtitle))
     article.append(title,nav)
   }else if(line==='---')article.append(el('hr'))
   else if(line.startsWith('## ')){
     const name=line.slice(3).replace(/^\*+|\*+$/g,'')
     const h=el('h2')
     h.id='part-'+(++count)
     const strong=el('strong')
     strong.append(el('em',name));h.append(strong);article.append(h)
     const a=el('a',name);a.href='#'+h.id;nav.append(a)
   }else if(line.startsWith('![')){
     const match=line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
     if(!match){article.append(el('p',line));continue}
     const image=el('img'),button=el('button')
     image.src=new URL(match[2],file).href;image.alt=descriptions[match[1]]||match[1]
     button.className='illustration'+(match[1]==='poster'?' poster':'')
     button.title='放大查看'
     button.append(image)
     button.onclick=()=>{
       $('dialog img').src=image.src;$('dialog img').alt=image.alt
       $('dialog').classList.remove('actual');$('dialog').showModal()
     }
     article.append(button)
   }else article.append(el('p',line))
 }
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
function update(){
 const d=document.documentElement
 $('#progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,d.scrollHeight-innerHeight))+')'
}
$('dialog').onclick=e=>{
 const d=$('dialog')
 if(e.target.tagName!=='IMG')return d.close()
 if(d.classList.contains('actual')){d.classList.remove('actual');return}
 const img=e.target,rect=img.getBoundingClientRect(),u=(e.clientX-rect.left)/rect.width,v=(e.clientY-rect.top)/rect.height
 d.classList.add('actual')
 d.scrollLeft=u*img.offsetWidth-d.clientWidth/2;d.scrollTop=v*img.offsetHeight-d.clientHeight/2
}
addEventListener('scroll',update,{passive:true})
new ResizeObserver(update).observe(article)
read().catch(()=>{article.textContent='文章暂时无法载入，请刷新重试。'})

if(new URLSearchParams(location.search).has('lite')){
 document.querySelectorAll('a[href="./#roof"]').forEach(a=>a.href="lite.html#roof")
}
