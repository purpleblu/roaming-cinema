// 每个分类的 items 是作品列表。featured 填选中的作品 id，决定首页展示哪一件。
// 新增作品只需 id、title、summary、year，可加 paragraphs、image、url 和 facts。
// Eyesball 的产品地址填 productUrl。空字符串不显示按钮。
window.portfolio = {
  bio: "李淇凡，山东财经大学计算机与人工智能学院，数字媒体技术专业 ，家乡昆明。曾担任学校官抖负责人，带40余人团队，任期内账号净增粉丝 22k+。在AI猎头公司 TTC 有一段完整的实习经历，对AI行业的岗位和公司有一定理解。",
  experiments: [
    ["微光","p5.js",""],
    ["Eyesball","视觉创作平台",""],
    ["书影音清单","阅读 · 电影 · 音乐",""],
    ["磁力鼠","网页小游戏","https://purpleblu.github.io/magnet-mouse/"]
  ],
  resources: [
    ["磁力鼠","小游戏模板","https://purpleblu.github.io/magnet-mouse/template/"],
    ["Collarbone Swing","企业官网模板","https://purpleblu.github.io/collarbone-swing/"]
  ], // 每个条目格式同上，例如 ["模板名称","网页模板","https://..."]
  numbers: [
    ["22k+", "校官方抖音涨粉"],
    ["72.8","单条最高播放","万"],
    ["40","创作团队规模","人"]
  ],
  categories: {
  "ai": {
    "title": "AI 产品",
    "featured": "eyesball",
    "items": [
      {
        "id": "eyesball",
        "title": "Eyesball视觉创作平台",
        "year": "2026",
        "date": "2026 年 11 月",
        "summary": "一句话，把在 PR 和 AE 里要调半天的特效，做成网页里上传就能生成的东西。",
        "facts": [
          [
            "问题",
            "我自己剪视频时经常卡在特效上。同样的特效，运用在不同地方，由于参数不同又得重新手搓，时间全耗在繁琐的工作上。"
          ],
          [
            "做法",
            "Eyesball 现在上线了两个功能。第一个，上传视频，它分析画面的明暗和物体特征，自动叠加粉色方块和圆圈，做成几何混剪。第二个，输入英文，生成能旋转和自由飞行的 3D 动态文字。更多功能静候更新。"
          ],
          [
            "成果",
            "产品和官网都已上线，任何人打开网页就能用。官网五幕滚动叙事，黑白手绘打底，粉色只在功能登场时出现。"
          ],
          [
            "复盘",
            "工具的价值是把人从繁琐操作里放出来。炫酷的特效搭配简单的操作，才能解放用户的双手。下一步继续扩特效库，让更多效果变成上传即得。"
          ]
        ],
        "image": "assets/eyesball.jpg",
        "url": "https://purpleblu.github.io/eyesball-landing/",
        "productUrl": ""
      }
    ]
  },
  "video": {
    "title": "内容运营",
    "featured": "campus",
    "items": [
      {
        "id": "campus",
        "title": "校官方抖音",
        "year": "2024–2026",
        "summary": "和 40 人团队一起，把校园日常拍成同学们愿意点赞，愿意转发的短片。",
        "facts": [
          [
            "角色",
            "视创组组长和校官方抖音号总负责人。"
          ],
          [
            "问题",
            "多人轮流拍摄，怎样既保证质量按时更新，又留时间尝试新选题。"
          ],
          [
            "做法",
            "按周排期，每周固定选题会，把选题池和三审三校和数据复盘连起来。同时我也入场参与策划和分镜、现场调度和后期，将经验分享给学弟学妹，带领团队共同进步。"
          ],
          [
            "成果",
            "任期内涨粉 22k+，个人累计产出 30 余条成片，单条最高播放 72.8 万。"
          ],
          [
            "复盘",
            "《你和冬天一起来了》被分享 1.1 万次，这是我做过数据最高的一条视频，点赞量在全官抖排第二。说明只要追对热点，创意和拍摄剪辑质量到位，就能产出好作品。"
          ]
        ]
      },
      {
        "date": "2024.11.09",
        "views": "72.8 万",
        "likes": "1.9 万",
        "shares": "1.1 万",
        "url": "https://v.douyin.com/mX2K6qk7d1A/",
        "src": "korean-snow",
        "summary": "你和冬天一起来了",
        "title": "韩剧下雪",
        "year": "2024",
        "cover": "assets/cover-01-korean-snow.jpg",
        "id": "v1"
      },
      {
        "date": "2025.10.09",
        "views": "11.3 万",
        "likes": "3046",
        "shares": "856",
        "url": "https://v.douyin.com/042q-THKNqs/",
        "src": "kuala-lumpur-hotspot",
        "summary": "晴天、雨天，小山和你的每一天",
        "title": "热点视频",
        "year": "2025",
        "cover": "assets/cover-02-hotspot-video.jpg",
        "id": "v2"
      },
      {
        "date": "2025.07.29",
        "views": "5.9 万",
        "likes": "1006",
        "shares": "402",
        "url": "https://v.douyin.com/-MVnQWP0klI/",
        "src": "cutout-campus",
        "summary": "漫步校园，小心这几种猛兽",
        "title": "剪切画风",
        "year": "2025",
        "cover": "assets/cover-03-cutout-campus.jpg",
        "id": "v3"
      },
      {
        "date": "2025.12.14",
        "views": "2.9 万",
        "likes": "1013",
        "shares": "461",
        "url": "https://v.douyin.com/VDsLRCZeuqQ/",
        "src": "xiaoshan-place-names",
        "summary": "在学习完“小山地名学”后，你将会……",
        "title": "小山地名学",
        "year": "2025",
        "cover": "assets/cover-04-xiaoshan-place-names.jpg",
        "id": "v4"
      }
    ]
  },
  "aigc": {
    "title": "AIGC 创作",
    "featured": "creative",
    "items": [
      {
        "id": "creative",
        "title": "《我需要创意》",
        "summary": "我独立完成的三分多钟短片，波普漫画海报的平面语言和三维场景放进同一支片子。",
        "year": "2026",
        "paragraphs": [
          "制作全程只用各家 AI 工具的免费额度，每次生成机会有限，先把构图和色彩和镜头动作写进提示词，再逐轮调整。",
          "逐镜生成 AI 视频时主角的脸一直漂，我中途换了打法。立绘说话不用 AI 转视频，每个姿势出闭嘴和小张嘴两张图，剪辑时逐帧切换，脸就稳住了。"
        ],
        "note": "个人创作，未公开放映。",
        "image": "assets/wo-xuyao-chuangyi-hunter-cover.jpg"
      }
    ]
  },
  "skills": {
    "title": "模板与 Skill",
    "featured": "cinema",
    "items": [
      {
        "title": "漫游电影院",
        "id": "cinema",
        "year": "2026",
        "summary": "我把个人网站放进了一座可以绕着走的海边电影院。",
        "url": "https://purpleblu.github.io/roaming-cinema/",
        "facts": [
          [
            "角色",
            "个人项目，场景设计与交互开发"
          ],
          [
            "问题",
            "怎么让访客自由探索，又能直接找到作品和联系方式？"
          ],
          [
            "做法",
            "从等距视角搭建低多边形场景，把简介放在前台、作品放进放映厅，再给每个去处配上导航。"
          ],
          [
            "成果",
            "上线桌面和手机两种布局，提供傍晚与夜场两种光照。绕到背面还能看到玻璃水族馆。"
          ],
          [
            "复盘",
            "手机上容易点偏的场景入口，我另外做成了底部按钮。找作品的人可以直达，想逛的人可以慢慢走。"
          ]
        ]
      },
      {
        "title": "磁力鼠 Magnet Mouse",
        "id": "magnet-mouse",
        "year": "2026",
        "summary": "在这个小游戏页模板里，老鼠举着磁铁吸车拼墙，凑满一排就能放出冲击波。",
        "url": "https://purpleblu.github.io/magnet-mouse/template/",
        "image": "assets/magnet-mouse.jpg",
        "facts": [
          [
            "问题",
            "我想做个简单好玩又能很快上线的小游戏，再把页面做成下次能直接用的模板。"
          ],
          [
            "做法",
            "我把仓鼠跑酷和俄罗斯方块的拼墙消除放在一起，让老鼠举着磁铁吸车，拼满一排就触发磁铁爆发。擦边时车会弹飞，快撑不住时还有油罐车能救命，输起来也没那么憋屈。"
          ],
          [
            "成果",
            "游戏和模板页都已上线，手机和电脑都能玩。"
          ],
          [
            "复盘",
            "辛苦拼起来的墙少了一排，原本像是挨了罚。给消除加上冲击波，拆墙就成了奖励。最好玩的地方就在这一下翻转。"
          ]
        ]
      }      ,
      {
        "title": "Collarbone Swing",
        "id": "collarbone-swing",
        "year": "2026",
        "summary": "一家帮地球消费品牌卖去其他星球的出海服务商官网，结构和语气完全按真实企业来。",
        "url": "https://purpleblu.github.io/collarbone-swing/",
        "image": "assets/collarbone-swing.jpg",
        "facts": [
          [
            "问题",
            "企业官网模板最容易做成谁都能套的空壳，换个公司名毫无区别。"
          ],
          [
            "做法",
            "我先拆真实出海公司的网站结构，首屏定位加数据，案例用大数字打头，再补市场指南和方法论。然后把目的地从国家换成星球，火星走地下商场，木卫二走冰下物流，土卫六大气太厚所以音频广告转化高。文案全程一本正经，一句俏皮话都不漏。"
          ],
          [
            "成果",
            "首屏全息粒子地球可以拖动旋转，点开星球有市场卡片。三个案例各带一个本地化洞察，饮料去火星改铁锈味，护肤去木卫二把防晒换成抗辐射。"
          ],
          [
            "复盘",
            "荒诞感不用喊出来。排版越专业，内容越离谱，访客自己发现不对劲的那个停顿就是记忆点。公司名是我艺名锁骨荡秋千的直译，模板是假的，痕迹是真的。"
          ]
        ]
      }

    ]
  }
}
}
