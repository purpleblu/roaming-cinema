(() => {
  'use strict'
  const { filters } = window.portfolio
  const audience = document.documentElement.dataset.audience || 'public'
  const versions = {
    ai: { title: 'AI 产品', intro: '我做了一款给钢琴谱自动标音的工具，<br>也把反复调参数的视觉效果做成了模板。', order: ['no7ely','eyesball','magnet-mouse','cinema','creative','video','collarbone-swing'] },
    content: { title: '内容运营', intro: '我和 40 人团队一起，让校官抖涨粉超 2.2 万，<br>单条视频最高播放 72.8 万。', order: ['video','creative','cinema','eyesball','no7ely','magnet-mouse','collarbone-swing'] },
    overseas: { title: '出海运营', intro: '我熟悉海外社媒与 AI 工具，<br>也做过一整套英文出海企业官网。', order: ['collarbone-swing','video','eyesball','no7ely','cinema','magnet-mouse','creative'] },
    general: { title: 'AI 产品与内容运营', intro: '我做了一款给钢琴谱自动标音的工具，<br>也和 40 人团队一起，让校官抖涨粉超 2.2 万。', order: null }
  }
  const version = versions[audience]
  const projects = version && version.order
    ? [...window.portfolio.projects].sort((a, b) => version.order.indexOf(a.id) - version.order.indexOf(b.id))
    : window.portfolio.projects
  if (version) {
    document.querySelectorAll('a[href="https://purpleblu.github.io/roaming-cinema/"]').forEach(a => { a.href = 'https://purpleblu.github.io/roaming-cinema/?for=' + audience })
    document.querySelector('#direction-title').textContent = version.title
    document.querySelector('#direction-intro').innerHTML = version.intro
  }
  const $ = selector => document.querySelector(selector)
  const projectList = $('#projects')
  const filterBar = $('#filters')
  const detail = $('#detail')
  const evidence = $('#evidence')
  const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`
  const external = ([text, href]) => `<a href="${href}" class="line-link" target="_blank" rel="noopener">${text} ${icon('up-right')}</a>`
  const asset = name => 'assets/' + name
  const baseTitle = document.title
  const theme = $('#theme')
  let choice
  try { choice = localStorage.getItem('qifan-theme') } catch {}
  function updateTheme() {
    setTheme(choice)
    theme.setAttribute('aria-label', document.documentElement.dataset.theme === 'light' ? '切换到深色模式' : '切换到浅色模式')
  }
  updateTheme()
  systemTheme.addEventListener('change', updateTheme)
  theme.onclick = () => {
    choice = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    try { localStorage.setItem('qifan-theme', choice) } catch {}
    updateTheme()
  }

  const menu = $('#menu')
  const header = $('.site-head')
  function setMenu(open) {
    header.classList.toggle('open', open)
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单')
  }
  menu.onclick = () => setMenu(!header.classList.contains('open'))
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
      setMenu(false)
      menu.focus()
    }
  })
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false)
  })
  function scrollHeader() { header.classList.toggle('pinned', scrollY > 20) }
  window.addEventListener('scroll', scrollHeader, { passive: true })
  scrollHeader()

  function cover(project) {
    const overlay = project.videos ? '<span class="overlay"><b>2.2<small> 万+</small></b>任期净增粉丝</span>' : ''
    return `<span class="art art-${project.id}"><img src="${asset(project.cover)}" alt="${project.alt}">${overlay}</span>`
  }
  function card(p) {
    const action = p.videos ? `<a href="#video/clips" data-open="video/clips" class="line-link">4 条视频与数据 ${icon('arrow')}</a>` :
      p.links ? external(p.links[0]) : ''
    return `<article class="project" data-category="${p.category}">
      <a class="open-project" data-open="${p.id}" href="#${p.id}" aria-label="查看${p.name}的${p.read}">
        <div class="title"><h3>${p.name}</h3><span>${p.subtitle}</span>${icon('arrow')}</div>
        ${cover(p)}
      </a>
      <div class="metadata"><span>${p.category}</span><span>${p.state}</span></div>
      <p>${p.summary}</p>
      <div class="actions"><a href="#${p.id}" data-open="${p.id}" class="line-link">${p.read} ${icon('arrow')}</a>${action}</div>
    </article>`
  }
  projectList.innerHTML = projects.map(card).join('')
  filterBar.innerHTML = filters.map((text, i) => `<button data-filter="${i}" aria-pressed="${i === 0}">${text}${i ? '' : ' <span>' + projects.length + '</span>'}</button>`).join('')
  function filter(index) {
    let count = 0
    for (const button of filterBar.children) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.filter) === index))
    }
    for (const item of projectList.children) {
      item.hidden = index !== 0 && item.dataset.category !== filters[index]
      if (!item.hidden) count++
    }
    projectList.classList.toggle('all', index === 0)
    $('#count').textContent = filters[index] + '，共 ' + count + ' 个项目'
  }
  filter(0)
  filterBar.addEventListener('click', e => {
    const button = e.target.closest('button')
    if (!button) return
    filter(Number(button.dataset.filter))
    $('#works').scrollIntoView({block:'start'})
  })

  function clips(videos) {
    return `<section id="clips"><h3>四条视频与后台数据</h3>${videos.map(v => `
      <div class="clip">
        <img src="${asset(v.cover)}" alt="">
        <div>
          <p class="date">${v.date}　·　${v.title}</p>
          <h4>${v.summary}</h4>
          <div class="stats"><span>播放 ${v.views}</span><span>点赞 ${v.likes}</span><span>分享 ${v.shares}</span></div>
          <div class="actions"><button class="line-link" data-shot="${v.src}">数据截图 ＋</button>${external(['抖音观看', v.url])}</div>
        </div>
      </div>`).join('')}</section>`
  }
  function caseVisual(p) {
    if (p.videos) return ''
    if (p.id === 'no7ely') return `<figure class="sample">
      <div class="sample-bar"><figcaption>网页版手动标注示例</figcaption>
        <div role="group" aria-label="切换琴谱显示">
          <button data-labels="off" aria-pressed="false">原谱</button>
          <button data-labels="on" aria-pressed="true">标注谱</button>
        </div>
      </div>
      <div class="score">
        <img src="${asset('basic.png')}" alt="双手弹奏的 C 大调音阶">
        <img class="marks" src="${asset('marked.png')}" alt="粉色标注右手音高，蓝色标注左手音高">
      </div>
    </figure>`
    if (p.id === 'cinema') return `<button id="turn" aria-pressed="false">${cover(p)}<span class="turn-label">看背面 ↻</span></button>`
    if (p.detailImage) return `<img class="case-image" src="${asset(p.detailImage)}" alt="${p.caption}">`
    return cover(p)
  }
  function caseContent(p) {
    const buttons = p.videos ? '<button class="line-link" id="jump">看 4 条作品与数据 ↓</button>' :
      p.links ? p.links.map(external).join('') : ''
    return `<div class="case-intro">
      <p class="date">${p.date}　 /　 ${p.state}</p>
      <h2 id="case-title">${p.name} <span>${p.subtitle}</span></h2>
      <p class="role">${p.role}</p>
      <p class="lead">${p.intro}</p>
      ${buttons ? '<div class="actions">' + buttons + '</div>' : ''}
    </div>
    ${caseVisual(p)}
    <dl>${p.facts.map(([label, text]) => `<div><dt>${label}</dt><dd>${text}</dd></div>`).join('')}</dl>
    ${p.videos ? clips(p.videos) : ''}
    <button class="back end" data-dismiss>${icon('arrow')} 返回作品</button>`
  }

  // 独立链接、浏览器前进后退和弹层共用一层路由。保留旧作品集发出去的地址。
  const legacy = {
    selected:'works', overview:'works', templates:'works', skills:'works', lab:'works',
    ai:'eyesball', product:'eyesball', aigc:'creative', campus:'video'
  }
  function showRoute() {
    const hash = location.hash.slice(1)
    const [id, part] = (legacy[hash] || hash).split('/')
    const p = projects.find(project => project.id === id)
    const clip = p?.videos?.find(v => v.src === part)
    if (!clip && evidence.open) evidence.close()
    if (!p) {
      document.title = baseTitle
      if (detail.open) detail.close()
      if (legacy[hash] === 'works') {
        filter(0)
        $('#works').scrollIntoView({behavior:'instant'})
      }
      return
    }
    if (!detail.open || detail.dataset.project !== p.id) {
      detail.dataset.project = p.id
      $('#case').innerHTML = caseContent(p)
      $('.case-kind').textContent = p.category
      document.title = p.name + ' · 李淇凡作品集'
      if (!detail.open) detail.showModal()
      detail.scrollTop = 0
      if (part === 'clips' || clip) $('#clips')?.scrollIntoView({behavior:'instant'})
    }
    if (clip) {
      $('#evidence img').src = asset(clip.src + '-stats.jpg')
      $('#evidence img').alt = clip.summary + ' · 作品数据详情'
      if (!evidence.open) evidence.showModal()
    }
  }
  function open(path) {
    history.pushState({ layer:true }, '', '#' + path)
    showRoute()
  }
  function dismiss() {
    if (history.state?.layer) history.back()
    else {
      const shot = evidence.open
      history.replaceState(null, '', shot ? '#video/clips' : '#works')
      showRoute()
      if (!shot) $('#works').scrollIntoView({behavior:'instant'})
    }
  }
  projectList.addEventListener('click', event => {
    const a = event.target.closest('[data-open]')
    if (!a || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    open(a.dataset.open)
  })
  detail.addEventListener('click', event => {
    const shot = event.target.closest('[data-shot]')
    if (shot) open('video/' + shot.dataset.shot)
    if (event.target.closest('#jump')) $('#clips').scrollIntoView({behavior:'instant'})
    const sample = event.target.closest('[data-labels]')
    if (sample) {
      for (const b of detail.querySelectorAll('[data-labels]')) b.setAttribute('aria-pressed', String(sample === b))
      $('.marks').hidden = sample.dataset.labels !== 'on'
    }
    const turn = event.target.closest('#turn')
    if (turn) {
      const rear = turn.getAttribute('aria-pressed') !== 'true'
      turn.setAttribute('aria-pressed', String(rear))
      $('#turn img').src = asset(rear ? 'rear.webp' : 'front.webp')
      $('#turn img').alt = rear ? '电影院背面的玻璃水族馆' : '电影院正面'
      $('.turn-label').textContent = rear ? '看正面 ↻' : '看背面 ↻'
    }
  })
  for (const dialog of [detail, evidence]) {
    dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss() })
    dialog.addEventListener('click', event => {
      if (event.target.closest('[data-dismiss]')) return dismiss()
      if (event.target !== dialog) return
      const r = dialog.getBoundingClientRect()
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismiss()
    })
  }
  window.addEventListener('hashchange', showRoute)
  showRoute()
})()
