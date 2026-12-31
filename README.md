# 暖阳 · Sol-Tepidus | 个人求职作品集

[在线作品集](https://nuanyang-math.github.io/Sol-Tepidus/) · [游戏库](https://nuanyang-math.github.io/Sol-Tepidus/#library) · [游戏经历](https://nuanyang-math.github.io/Sol-Tepidus/#profile) · [数学图志](https://nuanyang-math.github.io/math-atlas/) · [TapTap 开发者](https://www.taptap.cn/developer/531353) · [小红书](https://www.xiaohongshu.com/user/profile/5d123eb50000000016019fd2)

> 四川大学数学专业在读研究生，聚焦数学建模驱动的游戏数值与系统设计，独立开发多款可玩中大型与休闲游戏原型及数学可视化网站。

[数值与系统拆解](https://nuanyang-math.github.io/Sol-Tepidus/#analysis) · [个人简历（PDF）](resume.pdf)

## 数值与系统拆解

| 项目 | 研究问题 | 配套资料 |
|:--|:--|:--|
| 《绝区零》 · 星见雅 / 南宫羽 / 浮波柚叶 | 五蓄一大，落霜够用吗？ | [全文](docs/zzz-rotation.md) · [Excel](docs/zzz-rotation.xlsx) |
| 《绝区零》 · 伤害公式推导 | 一刀伤害，经过了哪些乘区？ | [全文](docs/zzz-damage.md) · [CSV](docs/zzz-damage.csv) |
| 《原神》 · 深境螺旋与玛薇卡 | 深渊血量翻了三倍，输出也要翻三倍吗？ | [全文](docs/genshin.md) · [Excel](docs/genshin.xlsx) |
| 《异环》 · 国服 1.0–1.4 | 卡池结束前，能攒够多少抽？ | [全文](docs/nte.md) · [Excel](docs/nte.xlsx) |
| 《Apex 英雄》 · 地图与英雄 | 同一段转点，掩体能替你挡多少伤害？ | [全文](docs/apex-map.md) · [CSV](docs/apex-map.csv) |
| 《城市:天际线 II》 · 动态模型 | 一座百万人口的城市，怎样维持平衡？ | [全文](docs/cities-growth.md) · [Excel](docs/cities-growth.xlsx) |
| Apex 英雄 | 扩容一发子弹，击倒时间和换弹机会怎样变化？ | [全文](docs/apex-ttk.md) · [Excel](docs/apex-ttk.xlsx) |
| 城市:天际线 II | 税率和租金分别怎样影响家庭结余？ | [全文](docs/cities-economy.md) · [Excel](docs/cities-economy.xlsx) |
| 六道镇灵录 | 固定预算后，短路和密 S 哪条守得更久？ | [全文](docs/six-paths.md) · [Excel](docs/six-paths.xlsx) |
| GameJam 动作卡牌 | 从看到相关牌到购齐核心牌，还差几次奖励？ | [全文](docs/gamejam.md) · [Excel](docs/gamejam.xlsx) |

## [中大型游戏（03 款）](https://nuanyang-math.github.io/Sol-Tepidus/#library)

《符码》和《塔罗》支持网页试玩与实机画面预览，《ROOT://WORLD》仍在开发中。首次打开《符码》约需下载 149 MB，《塔罗》约需 103 MB，建议使用桌面端键盘与鼠标体验（移动端点击试玩会自动弹出体量提示并引导先看实机画面）。

### 五分钟游戏实机

- [符码 · 沉灯地底](https://www.bilibili.com/video/BV17Z24z3ECu/) 展示「星潮·万剑归环」的 35 个节点、34 条连线和工坊试射。03:39 起为六场分别录制的首领战选段。
- [塔罗 · 黄金黎明](https://www.bilibili.com/video/BV1qf24z6EbF/) 前一分钟结合游戏素材制作的宣传镜头与实机结算，随后展示预设牌局、商店和双人对决。
- [ROOT://WORLD](https://www.bilibili.com/video/BV1Zf24z6EpL/) 以两组同起点模拟对比航道干预，随后展示危机决策、能力树和双边整合。网络与曲线根据游戏数据制作，各剧本分别录制。

### 开发与数值建模工具

- **独立开发与 AI 协同**:全部游戏均独立开发，调用 Codex、Gemini 等模型驱动 **Unity / Godot / H5** 实现。
- **数值建模与自助验证**:使用 **Python / Excel** 建模，编写自定义 **Skill** 进行自动化测试与平衡校验。
- **文档沉淀**:使用 **Markdown** 撰写系统与数值策划文档。

| 游戏 | 独立开发职责与核心设计 | 其他入口 |
|:--|:--|:--|
| [符码 · 沉灯地底](https://nuanyang-math.github.io/Sol-Tepidus/?play=sigil) | Godot · 负责完整法术体系搭建、系统构建及伤害/法力消耗等数值体系 | [TapTap 预约](https://www.taptap.cn/app/1235483) |
| [塔罗 · 黄金黎明](https://nuanyang-math.github.io/Sol-Tepidus/?play=tarot) | Unity · 负责卡牌作用数值与核心玩法，并通过自动化测试确立通关分数 | [游戏档案](https://nuanyang-math.github.io/Sol-Tepidus/#library/tarot) |
| [ROOT://WORLD](https://nuanyang-math.github.io/Sol-Tepidus/#library/economy) | Unity · 176 个国家节点、995 条连接，按周更新政策与贸易、航道和能源价格 | 暂定名 · 开发中 |

## [小游戏（09 款）](https://nuanyang-math.github.io/Sol-Tepidus/#mini)

| 游戏 | 玩法 | 其他入口 |
|:--|:--|:--|
| [课间推理社](https://nuanyang-math.github.io/Sol-Tepidus/?play=club) | 从同学的证词里找出说谎的人。 | [TapTap 测试](https://www.taptap.cn/app/1130039) |
| [暮灯便利店](https://nuanyang-math.github.io/Sol-Tepidus/?play=night) | 白天备餐卖货，夜里用收入守住店门。 |  |
| [寰宇爆米花](https://nuanyang-math.github.io/Sol-Tepidus/?play=popcorn) | 滑动热锅，把玉米爆成一片星海。 |  |
| [星潮天平](https://nuanyang-math.github.io/Sol-Tepidus/?play=tide) | 摆下方块消行，别让天平翻倒。 |  |
| [开店有方](https://nuanyang-math.github.io/Sol-Tepidus/?play=store) | 划分区域，给顾客留出一条好逛的路。 |  |
| [天工铸剑](https://nuanyang-math.github.io/Sol-Tepidus/?play=forge) | 掌握落锤时机，打造自己的神兵。 |  |
| [山岚汤宿](https://nuanyang-math.github.io/Sol-Tepidus/?play=inn) | 在雪山脚下建一间温泉旅馆。 |  |
| [概率怪奇研究所](https://nuanyang-math.github.io/Sol-Tepidus/?play=problab) | 用 160 道实验题挑战概率直觉。 |  |
| [删除整个世界](https://nuanyang-math.github.io/Sol-Tepidus/?play=erase) | 从一张试卷开始，擦掉整个世界。 |  |

## [网站作品（02 个）](https://nuanyang-math.github.io/Sol-Tepidus/#sites)

- 独立建设 · [数学图志](https://nuanyang-math.github.io/math-atlas/) · [数学实验室](https://nuanyang-math.github.io/math-atlas/labs.html) · [知识星图](https://nuanyang-math.github.io/math-atlas/universe.html)
- 参与建设 · [心鉴 Sym Gen](https://miracleqihe.github.io/symgene/) · 协作项目，负责「前沿综述」模块。

## 本地预览与维护

在仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1`，打开 [本地主页](http://127.0.0.1:8080/)。可分别用 `#analysis`、`#library`、`#mini` 和 `#sites` 检查报告、游戏和网站入口。

- 联系信息与公开简历由 app.js 的 PORTFOLIO_CONFIG 指定。
- NUMERICAL_REPORTS 管理文章及 docs 下的 Markdown、Excel 链接。仅 published 条目会出现在页面上。
- designHighlights 与 gameDossiers 管理各项目说明。五分钟实机优先使用 videoSrc 指向的 720p 网页版，bilibiliBvid 保留 B 站原片入口。仅在实机预览页加载播放器。PORTFOLIO_CONFIG.previewVolume 控制初始音量，默认为 10%，可手动调节。只支持硬件调音的设备默认静音。
- 图片、字体、游戏数据包和 [素材署名](credits.txt) 与前端代码分开维护。更新前端不需要重新上传游戏包。

发布前运行 `node --check app.js`、`git diff --check` 和 `git diff --stat`，确认变更范围后从功能分支发起 PR。
