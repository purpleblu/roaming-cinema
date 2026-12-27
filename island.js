window.installIsland=function({T,S,C,hits,catParts,switchLight,lamps,glow,flare,section,boxGeo}){
 const $=s=>document.querySelector(s)
 // Draw the supplied mark with the paper haze removed before downsampling.
 for(const img of document.querySelectorAll('.autograph img')){
   img.decode().then(()=>{
     const page=document.createElement('canvas')
     page.className=img.className;page.width=img.naturalWidth;page.height=img.naturalHeight
     const ctx=page.getContext('2d')
     ctx.drawImage(img,0,0)
     const frame=ctx.getImageData(0,0,page.width,page.height)
     // Different parts of the scan have different levels of paper opacity.
     const {width:w,height:h,data:rgba}=frame
     for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){
       let floor=178
       for(let j=y;j<Math.min(h,y+32);j+=2)for(let k=x;k<Math.min(w,x+32);k+=2)
         floor=Math.min(floor,rgba[(j*w+k)*4+3])
       for(let j=y;j<Math.min(h,y+32);j++)for(let k=x;k<Math.min(w,x+32);k++){
         const idx=(j*w+k)*4+3
         rgba[idx]=(rgba[idx]-floor-31)*4
       }
     }
     ctx.putImageData(frame,0,0)
     const mark=document.createElement('canvas')
     mark.className=img.className
     mark.width=300;mark.height=77
     const ink=mark.getContext('2d')
     ink.imageSmoothingQuality='high'
     for(const [x,y] of [[0,0],[-.48,0],[.48,0],[0,.44],[0,-.44]])ink.drawImage(page,x,y,300,77)
     const display=document.createElement('canvas')
     display.className=img.className
     function resample(){
       const box=img.parentElement||display.parentElement
       display.width=Math.round(box.offsetWidth*devicePixelRatio)
       display.height=Math.round(box.offsetHeight*devicePixelRatio)
       const out=display.getContext('2d')
       out.imageSmoothingQuality='high'
       out.drawImage(mark,0,0,display.width,display.height)
     }
     resample()
     img.replaceWith(display)
     addEventListener('resize',resample)
   }).catch(()=>{img.style.opacity='1'})
 }
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const cat=catParts.map(m=>({m,y:m.position.y,scale:m.scale.clone()}))
 const beach=new T.Group()
 beach.position.set(7.09,1.53,5.2)
 beach.rotation.y=-.68
 S.add(beach)
 const loader=new T.TextureLoader()
 const rolls=C.reels.map(item=>{
   const map=loader.load(item.image)
   map.colorSpace=T.SRGBColorSpace
   map.anisotropy=4
   return map
 })
 const image=new T.MeshBasicMaterial({map:rolls[0]})
 const screen=new T.Mesh(new T.PlaneGeometry(2.365,1.537),image)
 screen.position.z=.06;screen.userData.id=9;beach.add(screen);hits.push(screen)
 // A twin-reel projector sits on a small wooden stand.
 const projector=new T.Group()
 // Centered on the screen axis at lens height, so the beam hits squarely.
 projector.position.set(0,0,2.82)
 beach.add(projector)
 const enamel=0x194b48,trim=0xf9bf65,iron=0x302833,paint=0xb4402a
 function part(g,color,x,y,z,axis,angle){
   const mat=color.isMaterial?color:new T.MeshStandardMaterial({color,roughness:.68})
   const m=new T.Mesh(g,mat);m.position.set(x,y,z)
   if(axis)m.rotation[axis]=angle
   m.userData.id=10;m.castShadow=true;m.receiveShadow=true;projector.add(m);hits.push(m);return m
 }
 function box(x,y,z,w,h,d,c){return part(new boxGeo(w,h,d,1,Math.min(.035,w*.33,h*.33,d*.33)),c,x,y,z)}
 function wheel(x,y,z,r,h,c,axis='z'){return part(new T.CylinderGeometry(r,r,h,24),c,x,y,z,axis,Math.PI/2)}
 box(0,-.31,0,.77,.1,.93,0x873e24)
 for(const x of [-.28,.28])for(const z of [-.32,.32])box(x,-.885,z,.087,1.18,.09,enamel)
 box(0,-.04,0,.54,.45,.7,enamel)
 box(0,-.225,0,.58,.08,.723,trim)
 box(0,.135,0,.55,.086,.703,paint)
 const wheels=[]
 for(const z of [-.222,.222]){
   wheel(0,.357,z,.212,.124,iron)
   for(const sign of [-1,1]){
     wheel(.072*sign,.357,z,.196,.023,trim)
     wheel(.089*sign,.357,z,.05,.025,paint)
     for(let i=0;i<5;i++)wheels.push([wheel(.087*sign,.357,z,.04,.018,iron),i*2*Math.PI/5,z])
   }
 }
 for(let j=0;j<4;j++)box(.274,-.04,.018+j*.057,.012,.116,.02,iron)
 wheel(.279,-.04,-.16,.07,.03,paint)
 wheel(0,0,-.434,.139,.22,iron,'x')
 wheel(0,0,-.55,.155,.045,trim,'x')
 wheel(0,0,-.58,.113,.025,glow,'x')
 const lens=new T.Sprite(new T.SpriteMaterial({map:flare,blending:T.AdditiveBlending,depthWrite:false}))
 projector.add(lens);lens.position.set(0,0,-.61);lens.scale.set(.68,.68,1)
 const beamGeo=new T.BufferGeometry(),xyz=[],alpha=[]
 const corners=[[-1.15,-.74],[1.15,-.74],[1.15,.74],[-1.15,.74]]
 for(let j=0;j<4;j++){
   xyz.push(0,0,2.21,...corners[j],.07,...corners[(j+1)%4],.07)
   alpha.push(.29,.02,.02)
 }
 beamGeo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 beamGeo.setAttribute('a',new T.Float32BufferAttribute(alpha,1))
 const beam=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{strength:{value:1}},vertexShader:'attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float v;uniform float strength;void main(){gl_FragColor=vec4(1.,.87,.52,v*strength);}'})
 beach.add(new T.Mesh(beamGeo,beam))
 // Striped canvas lounge chairs, scalloped umbrella and popcorn table.
 const sandY=-1.475
 function stripeTexture(color){
   const cv=document.createElement('canvas');cv.width=128;cv.height=128
   const ctx=cv.getContext('2d')
   for(let i=0;i<8;i++){ctx.fillStyle=i%2?color:'#fff6e3';ctx.fillRect(i*16,0,16,128)}
   const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
   tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex
 }
 function beachPart(parent,g,color,x,y,z,rx=0,rz=0){
   const mat=color.isMaterial?color:new T.MeshStandardMaterial({color,roughness:.75})
   const m=new T.Mesh(g,mat);m.position.set(x,y,z);m.rotation.x=rx;m.rotation.z=rz
   m.castShadow=true;m.receiveShadow=true;parent.add(m);return m
 }
 const wood=0x9a5a33
 function loungeChair(x,stripe){
   const chair=new T.Group();chair.position.set(x,sandY,1.62);chair.rotation.y=x<0?.1:-.1;beach.add(chair)
   const canvas=new T.MeshStandardMaterial({map:stripeTexture(stripe),roughness:.85})
   // Striped canvas seat and reclined back, facing the screen (-z).
   beachPart(chair,new boxGeo(.6,.06,1.02,1,.025),canvas,0,.34,-.02,.07)
   beachPart(chair,new boxGeo(.6,.82,.06,1,.025),canvas,0,.68,.62,.58) // backrest reclines away from screen (+z)
   beachPart(chair,new boxGeo(.44,.13,.3,1,.05),0xfff3d6,0,.46,.3,.35) // head cushion at backrest base
   // Wooden frame: side rails, armrests and legs.
   for(const sx of [-.33,.33]){
     beachPart(chair,new boxGeo(.06,.07,1.1,1,.02),wood,sx,.3,0)
     beachPart(chair,new boxGeo(.07,.05,.62,1,.02),wood,sx,.56,.08)
     beachPart(chair,new boxGeo(.055,.26,.055,1,.02),wood,sx,.43,-.18)
     beachPart(chair,new boxGeo(.06,.34,.06,1,.02),wood,sx,.16,-.44,.12)
     beachPart(chair,new boxGeo(.06,.34,.06,1,.02),wood,sx,.16,.44,-.12)
     beachPart(chair,new boxGeo(.055,.85,.055,1,.02),wood,sx,.66,.65,.58)
   }
 }
 loungeChair(-1.06,'#e76f51') // cream / coral
 loungeChair(1.06,'#2a9d8f')  // cream / teal
 // Small side table between the chairs with a popcorn bucket.
 const table=new T.Group();table.position.set(0,sandY,1.58);beach.add(table)
 beachPart(table,new T.CylinderGeometry(.27,.27,.045,20),wood,0,.46,0)
 beachPart(table,new T.CylinderGeometry(.035,.035,.44,10),wood,0,.22,0)
 beachPart(table,new T.CylinderGeometry(.16,.19,.04,16),wood,0,.02,0)
 const bucket=new T.MeshStandardMaterial({map:stripeTexture('#d64541'),roughness:.8})
 beachPart(table,new T.CylinderGeometry(.13,.095,.2,16,1,true),bucket,-.07,.59,0)
 for(let i=0;i<7;i++){
   const a=i/7*Math.PI*2
   beachPart(table,new T.IcosahedronGeometry(.052,0),0xffe9b8,-.07+Math.cos(a)*.07,.71+(i%2)*.03,Math.sin(a)*.07)
 }
 beachPart(table,new T.CylinderGeometry(.045,.04,.15,12),0x35b6c9,.14,.56,.05) // drink cup
 beachPart(table,new T.CylinderGeometry(.012,.012,.17,6),0xe76f51,.16,.68,.05,0,.25) // straw
 // Scalloped cream/coral umbrella, off to the left so it never crosses the beam.
 const umbrella=new T.Group();umbrella.position.set(-1.78,sandY,2.18);umbrella.rotation.z=.09;beach.add(umbrella)
 beachPart(umbrella,new T.CylinderGeometry(.032,.032,2.0,10),wood,0,1.0,0)
 const canopy=new T.MeshStandardMaterial({map:stripeTexture('#e76f51'),roughness:.85,side:T.DoubleSide})
 beachPart(umbrella,new T.ConeGeometry(.95,.38,24,1,true),canopy,0,2.08,0)
 for(let i=0;i<16;i++){ // scalloped rim
   const a=i/16*Math.PI*2
   const sc=beachPart(umbrella,new T.SphereGeometry(.105,10,8),i%2?0xe76f51:0xfff6e3,Math.cos(a)*.93,1.9,Math.sin(a)*.93)
   sc.scale.set(1,.55,1)
 }
 beachPart(umbrella,new T.SphereGeometry(.065,10,8),0xb4402a,0,2.32,0)
 let index=0,spool=0
 function select(){
   image.map=rolls[index];image.needsUpdate=true
   const a=$('#reel-link')
   a.textContent=String(index+1).padStart(2,'0')+'  /  '+C.reels[index].name+' ↗'
   a.href=C.reels[index].url
 }
 select()
 function advance(){index=(index+1)%rolls.length;select();spool=1}
 // Anonymous guestbook. No remote calls are made while the keys are empty.
 const cfg=C.guestbook,cloud=!!(cfg.url&&cfg.publishableKey)
 const storage='cinema.local-popcorn.v1'
 const api=cfg.url.replace(/\/$/,'')+'/rest/v1/comments'
 let messages=[],serial=0
 async function request(query,body){
   const options={headers:{apikey:cfg.publishableKey,Authorization:`Bearer ${cfg.publishableKey}`},signal:AbortSignal.timeout(4000)}
   if(body){
     options.method='POST'
     Object.assign(options.headers,{'Content-Type':'application/json'})
     options.body=JSON.stringify(body)
   }
   const r=await fetch(api+query,options)
   if(!r.ok)throw new Error('留言服务暂不可用')
   if(!body)return r.json()
 }
 const puff=new T.IcosahedronGeometry(1,0)
 const butter=new T.MeshStandardMaterial({color:0xffe5a3,roughness:.88})
 const stamp=new T.Object3D()
 let stack
 function rebuild(){
   if(stack){S.remove(stack);stack.dispose()}
   if(!messages.length){stack=null;return}
   // Each message has a four-lobed kernel. Shrink the kernels as the pile grows.
   const n=messages.length
   stack=new T.InstancedMesh(puff,butter,4*n)
   const w=Math.max(3,Math.ceil(Math.cbrt(n*1.8))),r=.35/w
   for(let i=0;i<n;i++){
    const row=Math.floor(i/w),x=i%w
    const u=-6.35+(x+.5)*2*r,v=3.88-(row%w)*1.62*r,h=.102+(1+Math.floor(row/w)*1.56)*r
    for(let j=0;j<4;j++){
      stamp.position.set(u+Math.sin(i+j*2)*r*.36,h+(j===3?.54:0)*r,v+Math.cos(i+j*2)*r*.36)
      stamp.rotation.set(j,i*4.18,j+i)
      stamp.scale.setScalar(r*.81);stamp.updateMatrix();stack.setMatrixAt(i*4+j,stamp.matrix)
    }
   }
   stack.receiveShadow=true;S.add(stack)
 }
 const sparks=Array.from({length:12},(_,i)=>{
   const m=new T.Mesh(puff,butter)
   m.visible=false;S.add(m);return m
 })
 let burstTime=-10000
 function pop(){if(!reduced.matches)burstTime=performance.now()}
 function render(){
   rebuild()
   const feed=$('#feed')
   if(!feed)return
   feed.replaceChildren()
   $('#tally').textContent=messages.length+' 颗爆米花'
   if(!messages.length)feed.textContent='还没有留言，来放第一颗吧。'
   for(const item of messages){
     const div=document.createElement('div'),title=document.createElement('b'),p=document.createElement('p')
     title.textContent=item.nickname;p.textContent=item.message
     div.append(title,p);feed.append(div)
   }
 }
 function localMessages(){
   try{
     const list=JSON.parse(localStorage.getItem(storage)||'[]')
     return Array.isArray(list)?list:[]
   }catch{return []}
 }
 async function load(){
   const id=++serial
   let list
   try{
     list=cloud?(await request('?select=*&order=created_at.desc&limit=50'))
       .map(({name,content})=>({nickname:name,message:content})):localMessages()
   }catch{
     list=localMessages()
   }
   if(id!==serial)return
   messages=list
   render()
 }
 load()
 function counter(){
   pop()
   section.innerHTML=`<small>POPCORN STAND</small><h2>猫咪爆米花</h2>
    <p class="hello"></p><form id="corn">
     <input name="nickname" maxlength="20" autocomplete="nickname" aria-label="昵称" required placeholder="怎么称呼你？">
     <textarea name="message" maxlength="200" rows="3" aria-label="留言" placeholder="给这座小岛留句话吧…" required></textarea>
     <div class="submit"><span id="tally"></span><button class="action">留一颗爆米花</button></div>
     <p id="feedback" role="status"></p>
    </form><div id="feed"></div>`
   section.querySelector('.hello').textContent=C.quote
   const form=$('#corn'),feedback=$('#feedback')
   const hint=cloud?'留言会公开展示，请勿填写隐私信息。':'本机体验 · 留言只保存在这个浏览器。'
   feedback.textContent=hint;render()
   load()
   form.onsubmit=async e=>{
     e.preventDefault()
     const row=Object.fromEntries(Array.from(new FormData(form),([k,v])=>[k,v.trim()]))
     if(!row.nickname||!row.message){feedback.textContent='昵称和留言都要填哦。';return}
     const btn=form.querySelector('button')
     if(btn.disabled)return
     if(row.message.length>200){feedback.textContent='留言最多 200 字。';return}
     btn.disabled=true
     let shared=false
     if(cloud){
       try{
         await request('',{name:row.nickname,content:row.message})
         shared=true
       }catch{/* Keep failed submissions private on this device. */}
     }
     try{
       serial++
       if(shared){
         messages=[row,...messages].slice(0,50)
       }else{
         const next=[row,...localMessages()]
         localStorage.setItem(storage,JSON.stringify(next))
         messages=next
       }
       form.elements.message.value='';render();pop()
       feedback.textContent=shared?'已公开留言。':'已保存在本机，未确认公开。'
       if(shared)load()
     }catch{feedback.textContent='未能确认保存，请检查后重试。'}
     finally{btn.disabled=false}
   }
 }
 function tick(now,dt,night){
   const t=reduced.matches?0:now/1000
   const f=Math.sin(t*1.49)*.016
   for(const {m,y,scale} of cat){m.position.y=y+(y-1.04)*f;m.scale.copy(scale);m.scale.y*=1+f*.62}
   const pulse=1+.072*Math.sin(t*1.24)
   switchLight.material.color.copy(glow.color).multiplyScalar(pulse)
   switchLight.scale.setScalar(1+.018*Math.sin(t*1.24))
   lamps[0].intensity=(night?5.1:.8)*pulse
   beam.uniforms.strength.value=(night?1.2:.77)+.055*Math.sin(2.3*t)
   lens.material.opacity=.86+.09*Math.sin(t*2.3)
   if(spool>0)spool=Math.max(0,spool-dt*1.4)
   for(const [m,a,z] of wheels){
     const angle=a+t*.45+(reduced.matches?0:spool*spool*2*Math.PI)
     m.position.y=.357+.12*Math.sin(angle);m.position.z=z+.12*Math.cos(angle)
   }
   const since=(now-burstTime)/1000
   sparks.forEach((m,i)=>{
     const t=since-i*.019
     m.visible=t>0&&t<1.08
     if(!m.visible)return
     m.position.set(-5.44+Math.sin(i*7.37)*(.16+t*1.1),1.42+t*(4.1+i%4*.33)-5.3*t*t,3.54+t*(.55+i%3*.21))
     m.rotation.set(t*7,i+t*6,i);m.scale.setScalar(.09*Math.min(1,(1.08-t)*7))
   })
 }
 return {counter,advance,tick}
}
