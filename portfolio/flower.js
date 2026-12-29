// The flower is drawn entirely from seeds. Each point keeps its own growth time and spring.
(() => {
  const canvas = document.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const small = matchMedia('(max-width: 760px)')
  let seed, points, sprites, scale, ox, oy, active, start, last=0, raf, pointer, pattern=-1
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const {sin, cos, PI, abs, pow, sqrt} = Math
  const noise = () => rnd()+rnd()+rnd()-1.5
  const clamp = v => Math.max(0, Math.min(1, v))
  const smooth = v => (v=clamp(v), v*v*(3-2*v))
  const cx=253, cy=248
  const stem = t => [cx+32*sin(t*5.4)-24*t, cy+t*391]
  function buildFlower(){
    seed=782; points=[]
    const count = n=>small.matches?Math.round(n*.5):n
    function dot(x,y,size,tone,delay,kind=0){
      points.push({x,y,size:size*(small.matches?1.32:1),tone,delay,kind,
        angle:rnd()*6.28,phase:rnd()*6.28,reach:28+110*rnd(),dx:0,dy:0,vx:0,vy:0})
    }
    // Curved stem, with a highlight along the right edge.
    for(let i=0;i<count(570);i++){
      const t=rnd(), [x,y]=stem(t), v=noise()
      dot(x+v*(4+t*2),y,1.1+rnd()*1.8,v>.28?2:rnd()>.5?1:0,(1-t)*.94)
    }
    function leaf(t0, width, length, rise, arch, amount) {
      const [x,y]=stem(t0)
      for(let i=0;i<count(amount);i++){
        const t=rnd(), v=i%6===0?noise()*.06:2*rnd()-1
        const w=pow(sin(PI*t),1.35)*width*(1+.1*sin(53*t))
        const u=t+abs(v)*w*.28/abs(length)
        dot(x+u*length+noise()*2,y-rise*u-arch*sin(u*PI)+w*v+noise()*2,
          1+rnd()*1.65,abs(v)<.1?3:v>0?rnd()>.36?0:1:rnd()>.35?2:1,(1-t0)*.94+t*.58+.06)
      }
    }
    leaf(.72,24,-154,119,30,545)
    leaf(.54,19,136,109,25,398)
    leaf(.83,12,87,70,14,190)
    // A single tilted corolla. Scalloped, folded petals are sampled along radial veins.
    for(let j=0;j<8;j++){
      const a=j*2*PI/8+.23+noise()*.06, len=175+noise()*34
      const tilt=sin(a), curl=32+rnd()*34
      for(let i=0;i<count(349);i++){
        let t=pow(rnd(),.74), v=rnd()*2-1
        if(i%6===0) v=Math.round(v*7)/7+noise()*.054
        if(i%10===0)t=.96+noise()*.032
        const r=22+t*(len+8*cos(11*v)+3*cos(28*v)-25*pow(abs(v),4))
        const w=v*(4+55*pow(sin(t*2.46),.86))
        const px=r*cos(a)-w*sin(a)
        const py=(r*sin(a)+w*cos(a))*.78-curl*t*t-11*abs(v)*t+sin(v*10)*6*t
        const scatter=rnd()<.055?26:2
        const x=cx+px*.97+py*.24+noise()*scatter
        const y=cy+py*.97-px*.24+noise()*scatter
        const z=t+.14*sin(15*v)+noise()*.24-.06*tilt
        const tone=z<.24?4:z<.42?5:z<.69?6:z<.95?7:8
        dot(x,y,(1.14+rnd()*2.24)*(scatter>3?.67:1),tone,.9+t*.94+rnd()*.32,1)
      }
    }
    for(let i=0;i<count(455);i++){
      const a=i*2.39996,r=sqrt(rnd())*39, h=20*sqrt(1-(r/39)**2)
      dot(cx+r*cos(a),cy+r*sin(a)*.65-h*.66-r*cos(a)*.2+noise()*5,
        1.35+rnd()*1.65,r<20?9:rnd()<.68?10:5,.91+rnd()*.46,1)
    }
    for(let i=0;i<count(66);i++){
      let a=rnd()*PI*2
      dot(cx+cos(a)*(146+rnd()*56),cy+sin(a)*98-52, .8+rnd()*1.6,6+i%3,2.22+rnd()*.55,2)
    }
  }
  function buildPattern(data){
    seed=991; points=[]
    const flat=data.points, stride=small.matches?2:1
    let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9
    for(let i=0;i<flat.length;i+=3){minX=Math.min(minX,flat[i]);maxX=Math.max(maxX,flat[i]);minY=Math.min(minY,flat[i+1]);maxY=Math.max(maxY,flat[i+1])}
    const W=maxX-minX,H=maxY-minY
    for(let i=0;i<flat.length;i+=3*stride){
      const x=flat[i],y=flat[i+1],nx=(x-minX)/W,ny=(y-minY)/H
      let delay=rnd()*.25,ox=x,oy=y
      if(data.name==='citrus-drink'){delay=(1-ny)*1.45+nx*.12;oy=maxY}
      else if(data.name==='mushrooms'){
        if(ny>.34){delay=(1-ny)*1.25;oy=maxY}
        else{const c=nx>.55?[.72,.3]:[.34,.42];delay=.72+Math.hypot(nx-c[0],ny-c[1])*1.7;ox=minX+c[0]*W;oy=minY+c[1]*H}
      }
      else if(data.name==='lemons'){
        const col=data.colors[flat[i+2]],r=parseInt(col.slice(1,3),16),g=parseInt(col.slice(3,5),16),b=parseInt(col.slice(5,7),16)
        if(r>175&&g>145&&b<135){delay=.72+ny*.55;ox=x;oy=y-26}
        else{delay=ny*1.05;ox=minX+.62*W;oy=minY}
      }
      else if(data.name==='pink-rose'){
        if(ny>.34){delay=(1-ny)*1.3;oy=maxY}
        else{delay=.95+Math.hypot(nx-.5,ny-.2)*1.5;ox=minX+.5*W;oy=minY+.34*H}
      }
      else if(data.name==='red-spider-lily'){
        if(ny>.46){delay=(1-ny)*1.25;oy=maxY}
        else{delay=.82+Math.hypot(nx-.5,ny-.34)*1.9;ox=minX+.5*W;oy=minY+.46*H}
      }
      points.push({x,y,ox,oy,size:(.82+rnd()*1.45)*(small.matches?1.25:1),tone:flat[i+2],
        delay:delay+rnd()*.16,kind:1,angle:rnd()*6.28,phase:rnd()*6.28,reach:35+105*rnd(),dx:0,dy:0,vx:0,vy:0})
    }
  }
  function choose(){
    const list=window.PARTICLE_PATTERNS||[]
    pattern=Math.floor(Math.random()*(list.length+1))-1
    if(pattern<0){buildFlower();palette()}
    else{buildPattern(list[pattern]);palette(list[pattern].colors)}
  }
  function palette(custom){
    const dark=document.documentElement.dataset.theme==='dark'
    const colors=custom||(dark?['#428046','#80b646','#afd853','#e0ef77','#ff9026','#ffb21b','#ffda28','#ffed61','#fff495','#ffa22d','#ffd457']:
      ['#235329','#47802a','#78a92b','#aac432','#db6401','#f49000','#ffb300','#ffc700','#ffda12','#823802','#d47a00'])
    sprites=colors.map(color=>{
      const s=document.createElement('canvas');s.width=s.height=40
      const c=s.getContext('2d')
      const g=c.createRadialGradient(20,20,0,20,20,20)
      g.addColorStop(0,color);g.addColorStop( .23,color+'f7');g.addColorStop(.31,color+'c0')
      g.addColorStop(.36,color+(dark?'3b':'19'));g.addColorStop(1,color+'00')
      c.fillStyle=g;c.fillRect(0,0,40,40)
      c.fillStyle=color+'9c'
      for(let j=0;j<5;j++){
        const theta=j*2.4+color.charCodeAt(3)
        const r=10+j*1.7
        c.beginPath();c.arc(20+cos(theta)*r,20+sin(theta)*r,j%2?1:1.9,0,PI*2);c.fill()
      }
      return s
    })
    request()
  }
  function resize(){
    const d=Math.min(2,devicePixelRatio||1)
    canvas.width=Math.round(canvas.clientWidth*d); canvas.height=Math.round(canvas.clientHeight*d)
    scale=Math.min(canvas.width/510,canvas.height/690)
    ox=(canvas.width-510*scale)/2;oy=(canvas.height-690*scale)/2
    ctx.setTransform(scale,0,0,scale,ox,oy);request()
  }
  function interact(e){
    const rect=canvas.getBoundingClientRect()
    pointer={x:((e.clientX-rect.left)*canvas.width/rect.width-ox)/scale,
      y:((e.clientY-rect.top)*canvas.height/rect.height-oy)/scale,until:performance.now()+420}
  }
  function request(){ if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(frame) }
  function frame(now){
    raf=0
    if(!active||document.hidden)return
    const still=reduce.matches
    if(!still&&now-last<30){request();return}
    const t=still?6:Math.max(0,(now-start)/1000)
    last=now
    ctx.clearRect(-ox/scale,-oy/scale,canvas.width/scale,canvas.height/scale)
    const wind=still?0:sin(t*1.26)*2.5
    const breathe=still?0:sin(t*1.58)*.009
    const touch=!still&&pointer&&pointer.until>now
    for(const p of points){
      if(t<p.delay)continue
      let f=smooth((t-p.delay)/(p.kind ? .84 : .34)), a=p.angle
      let x=p.x+wind*(639-p.y)/420, y=p.y
      if(p.kind){
        x+=(x-cx)*breathe; y+=(y-cy)*breathe
        if(f<1){
          if(p.ox!==undefined){x=p.ox+(x-p.ox)*f+cos(a)*(1-f)*9;y=p.oy+(y-p.oy)*f+sin(a)*(1-f)*9}
          else{x+=(1-f)*(cos(a)*p.reach+(cx-x)*.55);y+=(1-f)*(sin(a)*p.reach+55)}
        }
        if(p.kind===2){
          const k=((t-2.2)*.165+p.phase/6.29)%1
          x+=32*k+14*sin(k*5+a);y-=k*135
          f*=sin(PI*k)
        }
      }else y+=(1-f)*19
      if(!still){
        x+=sin(t*1.5+a)*1.15;y+=cos(t*1.28+p.phase)*1.35
        if(touch){
          const dx=x-pointer.x,dy=y-pointer.y,d2=dx*dx+dy*dy
          if(d2<4200){
            const k=5*(1-d2/4200)/(sqrt(d2)+1)
            p.vx+=dx*k;p.vy+=dy*k
          }
        }
        p.dx+=p.vx=(p.vx-p.dx*.067)*.72;p.dy+=p.vy=(p.vy-p.dy*.067)*.72
        x+=p.dx;y+=p.dy
      }
      const r=p.size*2.45
      ctx.globalAlpha=f*(.78+.18*cos(a+(still?0:t*1.6)))
      ctx.drawImage(sprites[p.tone],x-r,y-r,2*r,2*r)
    }
    if(!still)request()
  }
  function replay(){start=performance.now();request()}
  new IntersectionObserver(([e])=>{
    active=e.isIntersecting
    if(active)replay()
  }).observe(canvas)
  new ResizeObserver(resize).observe(canvas)
  new MutationObserver(()=>{if(pattern<0)palette()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
  small.addEventListener('change',()=>{if(pattern<0)buildFlower();else buildPattern(window.PARTICLE_PATTERNS[pattern]);resize()})
  reduce.addEventListener('change',replay)
  document.addEventListener('visibilitychange',request)
  canvas.addEventListener('pointermove',interact)
  canvas.addEventListener('pointerdown',interact)
  choose();resize()
})()

