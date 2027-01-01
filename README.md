# 暖阳 · Sol-Tepidus｜个人求职作品集

[在线作品集](https://nuanyang-math.github.io/Sol-Tepidus/) · [数值与系统拆解](https://nuanyang-math.github.io/Sol-Tepidus/#analysis) · [游戏库](https://nuanyang-math.github.io/Sol-Tepidus/#library) · [游戏经历](https://nuanyang-math.github.io/Sol-Tepidus/#profile) · [个人简历（PDF）](resume.pdf)

> 四川大学计算数学在读硕士（2027 届），求职方向为**游戏数值策划（战斗数值 / 系统与经济）**与系统策划。围绕数学建模、可复算表格与独立可玩原型构建作品集。

## 面试官 3 分钟速览

- **联系与简历**：公开邮箱 `3440820590@qq.com` · [查看 PDF 简历](resume.pdf) · [TapTap 开发者](https://www.taptap.cn/developer/531353) · [小红书](https://www.xiaohongshu.com/user/profile/5d123eb50000000016019fd2)
- **优先查看**：[10 篇数值与系统拆解（附 Excel/CSV 复算模型）](https://nuanyang-math.github.io/Sol-Tepidus/#analysis) · [3 款中大型独立原型与五分钟实机](https://nuanyang-math.github.io/Sol-Tepidus/#library)
- **分工边界**：本人主导规则架构、数值结构、公式推导与参数校验；AI 用于加速引擎工程落地与大样本测试脚本。

## 数值与系统拆解（10 篇）

| 项目 | 核心问题 | 配套资料 |
|:--|:--|:--|
| 《绝区零》 · 星见雅 / 南宫羽 / 浮波柚叶 | 五蓄一大，落霜够用吗？ | [全文](docs/zzz-rotation.md) · [Excel](docs/zzz-rotation.xlsx) |
| 《绝区零》 · 伤害公式推导 | 一刀伤害，经过了哪些乘区？ | [全文](docs/zzz-damage.md) · [CSV](docs/zzz-damage.csv) |
| 《原神》 · 深境螺旋与玛薇卡 | 深渊血量翻了三倍，输出也要翻三倍吗？ | [全文](docs/genshin.md) · [Excel](docs/genshin.xlsx) |
| 《异环》 · 国服 1.0–1.4 | 卡池结束前，能攒够多少抽？ | [全文](docs/nte.md) · [Excel](docs/nte.xlsx) |
| 《Apex 英雄》 · 地图与英雄 | 同一段转点，掩体能替你挡多少伤害？ | [全文](docs/apex-map.md) · [CSV](docs/apex-map.csv) |
| 《城市：天际线 II》 · 动态模型 | 一座百万人口的城市，怎样维持平衡？ | [全文](docs/cities-growth.md) · [Excel](docs/cities-growth.xlsx) |
| 《Apex 英雄》 · S29–S30 枪械 | 多一发子弹，能改变多少次交火？ | [全文](docs/apex-ttk.md) · [Excel](docs/apex-ttk.xlsx) |
| 《城市：天际线 II》 · Economy 2.0 | 工资没变，家庭结余为什么少了近一半？ | [全文](docs/cities-economy.md) · [Excel](docs/cities-economy.xlsx) |
| `[自研复盘]` 《六道镇灵录》 · Godot 0.12.1 | 让玩家自己画路，怎样避免只剩长 S？ | [全文](docs/six-paths.md) · [Excel](docs/six-paths.xlsx) |
| `[自研复盘]` GameJam 动作卡牌 · 技能表 V0.2 | 99.2% 能看到相关牌，为什么还是凑不齐？ | [全文](docs/gamejam.md) · [Excel](docs/gamejam.xlsx) |

## [中大型游戏（03 款）](https://nuanyang-math.github.io/Sol-Tepidus/#library)

《符码》和《黄金黎明》支持网页试玩与实机画面预览，《世界根权限》仍在开发中。首次打开《符码》约需下载 149 MB，《黄金黎明》约需 103 MB，建议使用桌面端键盘与鼠标体验（移动端点击试玩会自动弹出体量提示并引导先看实机画面）。

### 五分钟游戏实机

- [符码](https://www.bilibili.com/video/BV17Z24z3ECu/) 展示「星潮·万剑归环」的 35 个节点、34 条连线和工坊试射。03:39 起为六场分别录制的首领战选段。
- [黄金黎明](https://www.bilibili.com/video/BV1qf24z6EbF/) 前一分钟结合游戏素材制作的宣传镜头与实机结算，随后展示预设牌局、商店和双人对决。
- [世界根权限](https://www.bilibili.com/video/BV1Zf24z6EpL/) 以两组同起点模拟对比航道干预，随后展示危机决策、能力树和双边整合。网络与曲线根据游戏数据制作，各剧本分别录制。

### 开发、数值建模与 AI 标准化工作流（6 套 SOP）

- **SOP-01 数值建模与平衡验证**：Excel 参数配表与公式审计 + MATLAB / Python 概率与状态转移仿真（10,000 养成路径 / 60,000 次抽卡 / 牌阵分位数），独立复算误差 `< 1e-7`。
- **SOP-02 系统拆解与可复算研究**：先定义状态字段与事件顺序字典，按「已验证 / 合理推断 / 建模假设 / 待验证」四级口径沉淀 Markdown 与可改输入 Excel / CSV 工作簿。
- **SOP-03 跨引擎原型架构与交付**：独立交付 **Unity / Godot / H5** 跨引擎原型（《符码》《黄金黎明》《世界根权限》及 9 款 H5 小游戏），回到实机验证数值手感。
- **SOP-04 AI 美术设计与 3D 角色资产管线**：`AI 美术设计 → [自主图像生成 || Antigravity] → 多套原创角色原画 → 选择最佳审美方案 → 三视图 / 表情集 / 服装拆解 → AI 三维生成或基础模型 → Blender 精修 → 专用材质 / 骨骼 / 表情 → Unity 实时渲染 → 动作资产库 / 剧情 / 游戏`。
- **SOP-05 Spec-Driven 多 Agent 编程管线**：以 GDD / 状态字段 / 架构红线为单一真相源，编排 **Codex / Gemini / Claude Code** 结合文本场景与引擎 MCP 切片编码并自修复。
- **SOP-06 自定义 Skill 与自动化验证闭环**：将配表校验、无头隔离副本仿真（《六道镇灵录》708 次运行、18 塔 / 144 分支全量校验）与多视口视觉 QA 封装为自定义 Skill，严守独立复算与人工签收底线。

| 游戏 | 独立开发职责与核心设计 | 其他入口 |
|:--|:--|:--|
| [符码](https://nuanyang-math.github.io/Sol-Tepidus/?play=sigil) | Godot · 搭建完整法术节点构筑与伤害/法力数值体系（代表链路 35 节点、34 连线、172 魔力） | [TapTap 预约](https://www.taptap.cn/app/1235483) |
| [黄金黎明](https://nuanyang-math.github.io/Sol-Tepidus/?play=tarot) | Unity · 设计全量卡牌数值与牌阵连锁，并通过自动化分布模拟标定通关分数 | [游戏档案](https://nuanyang-math.github.io/Sol-Tepidus/#library/tarot) |
| [世界根权限](https://nuanyang-math.github.io/Sol-Tepidus/#library/economy) | Unity · 176 个国家节点、995 条连接、14 部门 72 项政策，按周滞后传导贸易与能源价格 | 开发中 |

## [小游戏（09 款）](https://nuanyang-math.github.io/Sol-Tepidus/#mini)

| 游戏 | 玩法 | 其他入口 |
|:--|:--|:--|
| [概率怪奇研究所](https://nuanyang-math.github.io/Sol-Tepidus/?play=problab) | 用 160 道实验题挑战概率直觉。 |  |
| [课间推理社](https://nuanyang-math.github.io/Sol-Tepidus/?play=club) | 从同学的证词里找出说谎的人。 | [TapTap 测试](https://www.taptap.cn/app/1130039) |
| [暮灯便利店](https://nuanyang-math.github.io/Sol-Tepidus/?play=night) | 白天备餐卖货，夜里用收入守住店门。 |  |
| [开店有方](https://nuanyang-math.github.io/Sol-Tepidus/?play=store) | 划分区域，给顾客留出一条好逛的路。 |  |
| [星潮天平](https://nuanyang-math.github.io/Sol-Tepidus/?play=tide) | 摆下方块消行，别让天平翻倒。 |  |
| [天工铸剑](https://nuanyang-math.github.io/Sol-Tepidus/?play=forge) | 掌握落锤时机，打造自己的神兵。 |  |
| [山岚汤宿](https://nuanyang-math.github.io/Sol-Tepidus/?play=inn) | 在雪山脚下建一间温泉旅馆。 |  |
| [寰宇爆米花](https://nuanyang-math.github.io/Sol-Tepidus/?play=popcorn) | 滑动热锅，把玉米爆成一片星海。 |  |
| [删除整个世界](https://nuanyang-math.github.io/Sol-Tepidus/?play=erase) | 从一张试卷开始，擦掉整个世界。 |  |

## [网站作品（02 个）](https://nuanyang-math.github.io/Sol-Tepidus/#sites)

- 独立建设 · [数学图志](https://nuanyang-math.github.io/math-atlas/) · [数学实验室](https://nuanyang-math.github.io/math-atlas/labs.html) · [知识星图](https://nuanyang-math.github.io/math-atlas/universe.html)
- 参与建设 · [心鉴 Sym Gen](https://miracleqihe.github.io/symgene/) · 协作项目，负责「前沿综述」模块。

## 本地预览与维护

在仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1`，打开 [本地主页](http://127.0.0.1:8080/)。可分别用 `#analysis`、`#library`、`#mini` 和 `#sites` 检查报告、游戏和网站入口。

- 联系信息与公开简历由 `app.js` 的 `PORTFOLIO_CONFIG` 指定。
- `NUMERICAL_REPORTS` 管理文章及 `docs/` 下的 Markdown、Excel/CSV 链接，支持 `#analysis/<id>` 深链分享与站内展开全文。仅 `published` 条目会出现在页面上。
- `designHighlights` 与 `gameDossiers` 管理各项目说明。五分钟实机优先使用 `videoSrc` 指向的 720p 网页版，`bilibiliBvid` 保留 B 站原片入口。仅在实机预览页加载播放器。`PORTFOLIO_CONFIG.previewVolume` 控制初始音量，默认为 10%，可手动调节。只支持硬件调音的设备默认静音。
- 图片、字体、游戏数据包和 [素材署名](credits.txt) 与前端代码分开维护。更新前端不需要重新上传游戏包。

发布前运行 `node --check app.js`、`git diff --check` 和 `git diff --stat`，确认变更范围后从功能分支发起 PR。
