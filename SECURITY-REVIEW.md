# 个人网站安全复核与留言审核操作

本地修改基于 purpleblu/roaming-cinema 的 bae3466 和已确认的胶片预览版。尚未推送、发布或执行生产写入。项目应与个人站和磁力鼠使用的 Data API 主机匹配，不要选错账号下的其他库。

## 第一阶段 · 只读结论

- 必须修复，高。线上匿名查询能读取 comments 的 id、name、content、created_at。查询 status 返回 PostgreSQL 42703。旧前端未过滤状态，成功后直接把输入写入列表，失败还会混入本机数据。站主确认当前可匿名提交并立即展示。旧 popcorn.sql 建的是另一张表，无法描述生产策略。
- 必须核实，高。匿名能读取 scores 的 id、name、distance、score、lines、version、created_at。线上游戏发送 v3，读取全部字段，昵称输入限制 12。访客可自行构造分数。两表的真实类型、约束、写入授权、RLS、更新、删除、截断权限和其他访问路径都不能靠 GET 断言。本次没有生产写入。Supabase 连接未授权目标项目，下面列出必查项。
- 建议修复，中。旧页面把公开配置、文章和作品数据拼入 HTML，目前均为维护者控制。只在受信任的内容文件中编辑。切换到 CMS 前改为逐节点构建，并对白名单外 URL 拒绝加载。外部脚本没有 CDN 依赖，无需给本地 Three.js 添加跨站 SRI。没有增加 _headers 或未经验证的 CSP。可将来在预览环境测试更严格的脚本、图片、连接和字体策略。
- 可接受但要知情。作品集和简历、邮箱、电话已主动公开，可能被采集。公开 API 地址和 Publishable key 不等于管理权限。Git main 的可达历史共 21 个提交、100 个独立 blob，按常见令牌、私钥、连接密码、JWT、凭据赋值和可疑文件名扫描，未见匹配的真实高权限凭据。未覆盖已删除且不可达的对象、仓库外备份、附件或图片中的隐写。
- 浏览器入口复核。两版本各 10 处 innerHTML，未见 insertAdjacentHTML。3D 页的联系方式、文章和简介取本地配置，留言表单模板是静态文本，姓名和正文始终用 textContent。作品集从固定项目和筛选数据生成，URL 片段仅供查找。阅读器用本地文章清单解析 slug，正文用文本节点。外链来自项目清单和静态页面，主要是 GitHub、个人站和抖音，另有 tel、mailto。新窗口有 noopener。访客输入不参与链接或脚本地址。不要把访客文本粘进配置模板。

## 确认前检查

1. 在目标 Supabase 项目 SQL Editor 中单独运行 00-audit.sql。它只读。另存原始 DDL、策略、表级和列级授权、序列授权、触发器与数据备份，确认可恢复。不要把结果中的隐私或凭据发到公开仓库。
2. 检查两表有主键 id 且自动生成，created_at 有默认值，comments 时间字段为 timestamptz，名称、内容、版本为文本，分数三项为数值，其他必填列有默认值。第一次执行前应无 status。确认不存在需要保留的管理员、登录用户或业务策略、同名对象和额外敏感列。检查 anon 继承权限、其他写入触发器、视图、RPC、Realtime、Data API 的暴露 schema 与 GraphQL。确认 cinema_internal 未暴露。检查项目是否还有其他应用使用这两张表。
3. 旧留言会全部视作已通过，请先在控制台复核垃圾与隐私信息。确认 v3 与 pig 的两个在用客户端。若检查结果不符，先调整脚本。未经站主明确确认，不运行 01 或 03。

## 第二阶段 · 获得确认后

在低流量时段使用 SQL Editor 的 postgres 角色整段运行 01-migrate.sql。脚本在事务中锁定两表，重建面向 public、anon 和 authenticated 的策略与授权。它不为登录用户提供访问，遇到其他角色策略会停止。旧数据保留，输入约束 NOT VALID 只约束新增或更新的行，不对历史异常值强制清洗。重复运行不会把待审或已拒绝改为通过。重跑会恢复暂停的提交权限。

随后运行 02-verify.sql。核对 RLS 已启用、可见数等于 approved 数，匿名修改、删除、截断、指定 status 均为 false。再通过匿名只读 API 验证两个列表，之后发布新前端并刷新旧缓存。旧客户端未刷新前可能仍乐观显示自己的投稿。新前端遇到缺少 status 或查询失败时关闭投稿，不从本机补入公开列表。

## 审核

在 Table Editor 的 public.comments 筛选 status 等于 pending，按 created_at 升序看内容。确认后只把选中记录的 status 改为 approved 或 rejected。撤下已公开内容也可以改为 rejected。不要删除记录。刷新或重开猫摊仅显示最近 50 条通过记录。匿名仅可提交 name、content，不能自设状态、时间、主键。排行榜匿名只能写入五项游戏字段和读取公开榜单。

## 限流与残余风险

长度按数据库字符数计算，昵称 1–20，留言 1–200。昵称与正文合计最多一个常见 URL 前缀，24 小时忽略大小写和空白去重，全站滚动 60 秒 10 条，待审 100 条。触发器用事务锁串行接纳，忙时会拒绝并发请求。这是小站保护，拆分链接、改字、低频提交和故意占满待审队列仍然可能，读取和无效请求也会消耗资源。数据库使用默认 READ COMMITTED。游戏昵称 1–12，距离 0–99999，分数 0–999999，消行 0–100 万，全部整数，版本限定 v3、pig。这是保守的异常值上限，不能证明游戏过程真实，也不限制刷榜次数。

如有持续滥用，可改为浏览器提交 Turnstile 令牌到 Edge Function，在函数内完成服务端验证、按来源与时间窗口限流，再调用受限写入接口。同时撤销 anon 直接 INSERT，否则可以绕过函数。前端仅使用站点公开标识和 Publishable key。未部署此方案。Turnstile Free 可免费使用，Supabase Free 每月 50 万次函数调用，Pro 含 200 万次，超额每百万次 2 美元，另核算套餐和流量。参考 [Cloudflare 套餐](https://developers.cloudflare.com/turnstile/plans/)、[服务端验证](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)、[函数计费](https://supabase.com/docs/guides/functions/pricing)、[Supabase Data API](https://supabase.com/docs/guides/api/securing-your-api)。

## 回滚

迁移中报错时执行 ROLLBACK。提交后若要止损，经确认运行 03-pause.sql，保留已通过列表和游戏，停掉匿名留言写入。前端可回退到上一个发布版本，数据库仍保留审核策略。完整恢复须按迁移前保存的原始策略、授权、默认值和约束有选择地恢复，两表分开处理。禁止为回退直接删 status、恢复全表公开或覆盖后来新增的留言。未取得原始策略前不提供猜测性的反向授权。


## 生产核验记录

2026-12-29 使用 purpleblu2 连接 games 项目完成迁移。原有 1 条留言及 11 条成绩全部保留，私有 schema 中存有迁移前快照。RLS 均启用，匿名 INSERT 可用，UPDATE、DELETE、TRUNCATE 及提交 status 均禁止。排行榜沿用原有距离和分数上限，允许 v3 与 pig。
