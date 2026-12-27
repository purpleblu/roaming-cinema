// 项目的顺序就是页面上的顺序。每个 id 也是项目详情的链接片段，发出链接后请保留。
window.portfolio = {
  filters: ['全部', '产品工具', '内容运营', '网站与互动', '影像创作'],
  projects: [
    {
      id: 'no7ely', name: 'No7ely', subtitle: '钢琴谱标注工具',
      category: '产品工具', state: 'Windows 已发布', date: '2026',
      cover: 'no7ely.jpg', alt: 'No7ely 粉色网点风格的钢琴谱标注工具首页',
      summary: 'Windows 版自动识谱，网页可手动标注和导出。',
      role: '产品设计与开发', read: '产品拆解',
      links: [['试用网页版', 'https://purpleblu.github.io/puji/#editor'], ['Windows 下载页', 'https://github.com/purpleblu/puji/releases/tag/v0.1.1'], ['产品官网', 'https://purpleblu.github.io/puji/']],
      intro: '练一首新曲子前，我常常因为读谱障碍很难视奏，要先在谱子上写一遍数字，打一遍小抄。我想把这一步交给电脑，同时保留自己改谱的自由。',
      facts: [
        ['标什么', '我把音高标成 1 到 7，粉色对应右手，蓝色对应左手。数字表示音名，指法由演奏者自己决定。原谱保留下来，方便对照八度和节奏。'],
        ['两种用法', '在 Windows 上打开图片或 PDF，软件调用 Audiveris 在本地识别乐谱。只想试一试的人可以在网页打开预先处理好的 8 页示例，或者导入自己的图片手动标注。'],
        ['留出纠错的余地', '左右手交叉、和弦密集或中途换谱号时，识别结果需要人工核对。点一下数字就能修改，关闭标注层可以对照原谱，最后按页导出 PNG。'],
        ['下一步', '我想用同一页谱子比较全手动和自动识别后校对的总耗时，同时记录哪些小节最常需要返工。']
      ]
    },
    {
      id: 'video', name: '山东财经大学校官抖', subtitle: '内容运营',
      category: '内容运营', state: '4 条代表作', date: '2024.10 – 2026.05',
      cover: 'campus-snow.jpg', alt: '《你和冬天一起来了》中两人在雪夜的透明伞下相拥',
      summary: '个人产出 30 余条视频，单条最高播放 72.8 万。',
      role: '校官方抖音号负责人', read: '运营复盘',
      intro: '怎样让 40 人的团队轮流拍摄、按时交片，还能留出时间追一个突然出现的热点？',
      facts: [
        ['团队怎么运转', '每周开选题会，把选题池、拍摄排期、三审三校和发布后的数据复盘串起来。我也参与分镜、现场调度和后期，把拍摄剪辑经验传给新成员。'],
        ['我和团队的成果', '任期内，学校官方抖音账号净增粉丝 2.2 万以上。我个人累计产出 30 余条成片，其中韩剧下雪选题《你和冬天一起来了》获得 72.8 万次播放和 1.1 万次分享。'],
        ['哪些内容会被转发', '《小山地名学》有 2.9 万次播放、461 次分享。剪切画风的校园短片有 5.9 万次播放、402 次分享。熟悉的地名会不会让人想起一起走过那条路的同学？两条片发布时间不同，我想再看评论和相同时间窗口的数据，验证这个猜想。']
      ],
      videos: [
        {"date":"2024.11.09","views":"72.8 万","likes":"1.9 万","shares":"1.1 万","url":"https://v.douyin.com/mX2K6qk7d1A/","src":"korean-snow","summary":"你和冬天一起来了","title":"韩剧下雪","cover":"cover-01-korean-snow.jpg"},
        {"date":"2025.10.09","views":"11.3 万","likes":"3046","shares":"856","url":"https://v.douyin.com/042q-THKNqs/","src":"kuala-lumpur-hotspot","summary":"晴天、雨天，小山和你的每一天","title":"热点视频","cover":"cover-02-hotspot-video.jpg"},
        {"date":"2025.07.29","views":"5.9 万","likes":"1006","shares":"402","url":"https://v.douyin.com/-MVnQWP0klI/","src":"cutout-campus","summary":"漫步校园，小心这几种猛兽","title":"剪切画风","cover":"cover-03-cutout-campus.jpg"},
        {"date":"2025.12.14","views":"2.9 万","likes":"1013","shares":"461","url":"https://v.douyin.com/VDsLRCZeuqQ/","src":"xiaoshan-place-names","summary":"在学习完“小山地名学”后，你将会……","title":"小山地名学","cover":"cover-04-xiaoshan-place-names.jpg"}
      ]
    },
    {
      id: 'eyesball', name: 'Eyesball', subtitle: '视觉创作平台',
      category: '产品工具', state: '两个工具可用', date: '2026.11',
      detailImage: 'shape.jpg', caption: '第二幕用粉色几何图形演示混剪效果',
      cover: 'eyesball.jpg', alt: 'Eyesball 的黑白手绘眼睛',
      summary: '用 3D 文字和动态图形做动画，实时预览并导出。',
      role: '产品构思与官网设计', read: '设计思路',
      links: [['进入创作平台', 'https://purpleblu.github.io/eyesball-landing/studio/'], ['体验交互官网', 'https://purpleblu.github.io/eyesball-landing/']],
      intro: '一些好的视觉模型，是可以重复使用的。剪视频时，同一种效果换一段素材就得重调参数。与其每次都在同一个视觉模型的部署上花费太多时间，不如把重复操作做成模板，也让创作者在选择模板时就能看懂效果。',
      facts: [
        ['几何混剪', '用一列驶过城市的列车做示意。画面开始只有黑白两色，扫描后才出现粉色方块和圆圈，观众能一眼分清素材和特效。'],
        ['动态文字', '把立体字放进页面，让人直接拖动、打散、再聚合。这个动作比一段参数介绍更容易让人理解最终的运动效果。'],
        ['公开范围', '从五幕交互官网可以进入创作平台。试着输入英文做一段 3D 文字动画，或从六种动态图形预设开始，调节参数后导出 PNG 或 WebM。列车混剪是官网演示，暂不支持上传自己的视频。']
      ]
    },
    {
      id: 'collarbone-swing', name: 'Collarbone Swing', subtitle: '星际出海',
      category: '网站与互动', state: '虚构商业案例', date: '2026',
      detailImage: 'cases.jpg', caption: '三个虚构案例，分别展示口味、卖点与渠道的本地化',
      cover: 'collarbone-swing.jpg', alt: '星际出海英文企业官网与发光地球',
      summary: '如果消费品牌要卖到土卫六，该把广告投在哪里？',
      role: '品牌构思、英文文案与网站设计', read: '本地化思路',
      links: [['浏览英文官网', 'https://purpleblu.github.io/collarbone-swing/']],
      intro: '我给一家虚构的出海公司做了英文官网。它服务地球上的消费品牌，目的地是六个星际市场。品牌、人口和增长数据均为虚构。',
      facts: [
        ['先定语气', '我拆解了出海服务商官网常见的结构，从业务介绍到市场指南、成功案例和预约咨询，全程保持严肃的企业语气。'],
        ['让环境决定渠道', '土卫六浓雾弥漫，通勤者很难看清屏幕。我把主投渠道换成音频网络，让耳机品牌在通勤时段用声音展示产品。木卫二的护肤品则把宣传重点从防晒换成防辐射。'],
        ['少选一次', '访客在地球旁点开星球，可以看到当地市场卡片。从卡片预约咨询时，表单会沿用刚才选择的目的地。']
      ]
    },
    {
      id: 'magnet-mouse', name: '磁力鼠', subtitle: 'Magnet Mouse',
      category: '网站与互动', state: '在线可玩', date: '2026',
      detailImage: 'magnet.jpg', caption: '可直接试玩的磁力鼠游戏首页',
      cover: 'magnet-mouse.jpg', alt: '落日街道上吸起汽车的滑板鼠',
      summary: '跑酷遇上俄罗斯方块，接住来车，拼满一排释放冲击波。',
      role: '玩法与交互设计', read: '玩法设计',
      links: [['直接玩一局', 'https://purpleblu.github.io/magnet-mouse/'], ['查看游戏官网', 'https://purpleblu.github.io/magnet-mouse/template/']],
      intro: '我做了一款跑酷和俄罗斯方块结合的游戏。玩家需要主动接住来车，还要防止车墙越堆越高。',
      facts: [
        ['第一排', '横向拼满四格就能消除一排，拿到 100 分。'],
        ['让消除变成奖励', '拼满一排消除的车墙并不是惩罚，而是释放冲击波。'],
        ['再给一次机会', '宽车擦边会弹走并加分，接稳油罐车可以炸掉前方的车墙。即使快堆到第六排，也还有机会救回来。']
      ]
    },
    {
      id: 'cinema', name: '漫游电影院', subtitle: '个人网站',
      category: '网站与互动', state: '可自由探索', date: '2026',
      cover: 'front.webp', alt: '夜色里亮着灯的海边微缩电影院',
      summary: '在海滩换一卷胶片，绕到影院背面，和鲨鱼打个招呼。',
      role: '场景设计与交互开发', read: '交互设计',
      links: [['进入电影院', 'https://purpleblu.github.io/roaming-cinema/']],
      intro: '我把个人网站放进一座可以绕着走的海边电影院。有人来找作品和简历，也有人只是想随处逛逛。',
      facts: [
        ['给内容找个去处', '前台放简介，影厅通往作品集，天台放文章。走到海边，放映机里装着四个网站的胶卷。绕到背面，还藏着一座水族馆。'],
        ['手机上的取舍', '竖屏看全岛时，场景里的入口小，很容易点偏。我在底部加了区域按钮供人切换视角，顶部始终保留作品集和联系方式。']
      ]
    },
    {
      id: 'creative', name: '《我需要创意》', subtitle: 'AIGC 短片',
      category: '影像创作', state: '已完成 · 未公开', date: '2026',
      cover: 'wo-xuyao-chuangyi-hunter-cover.jpg', alt: '波普漫画风格的《我需要创意》海报',
      summary: '一支三分多钟的个人短片，用两张嘴型图解决角色变脸。',
      role: '独立创作', read: '制作手记',
      intro: '我把波普漫画海报的平面语言和三维场景放进了同一支片子。成片尚未公开放映，这里记录两个制作选择。',
      facts: [
        ['有限的生成次数', '制作时只用了各家 AI 工具的免费额度。每次生成前，我先把构图、色彩和镜头动作写进提示词，再根据结果逐轮调整。'],
        ['让脸稳定下来', '逐镜生成视频时，主角每次开口都会变脸。于是我为每个姿势准备闭嘴和微微张嘴两张立绘，在剪辑时按台词切换。角色说话时，脸部其他部分就稳住了。']
      ]
    }
  ]
}
