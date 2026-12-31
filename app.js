'use strict';
// 公开联系信息与简历
const PORTFOLIO_CONFIG = {
  email: '3440820590@qq.com',
  resumeUrl: 'resume.pdf',
  previewVolume: 0.1
};

// 站内文章与 docs/ 下的完整报告、配套表格一一对应。
const NUMERICAL_REPORTS = [
  {
    id: 'zzz-rotation', slotCode: '01', category: 'combat', categoryLabel: '战斗数值',
    game: '《绝区零》 · 星见雅 / 南宫羽 / 浮波柚叶', status: 'published',
    title: "五蓄一大，落霜够用吗？",
    summary: "把雅南柚的首轮拆成 21 个事件。五次满蓄共花 30 点落霜，途中拿到 27 点，为什么还能溢出 3 点？",
    tags: ["五蓄一大", "事件轴", "停表"],
    outline: ["先把每次满蓄放回时间轴", "四段回填，哪三点没用上？", "录像时间和关卡计时为什么不同？"],
    sections: [
      {"heading": "先把每次满蓄放回时间轴", "body": "从星见雅已经攒好 6 点落霜的第一蓄开始记账。一影开场的 3 点包含在准备阶段。每次三段满蓄消耗 6 点，能否打出第五蓄，要看每次出手前能否付清。这条轴里雅用了三次强化 E 和一次终结技，第 17 步的终结技属于柚叶。"},
      {"heading": "四段回填，哪三点没用上？", "body": "第一段，南宫羽免费 E 后触发紊乱，再爆以太条接两次紊乱，2 + 4 正好回满。第二段，柚叶补物理积蓄，雅强化 E、霜灼、紊乱共回 5 点，再开大回 3 点，只能留下 1 点。第三段回 2 + 2 + 3，溢出 1 点。末段按原轴只记 2 + 2 + 2，不额外补记霜灼。\n总账为 6 + 27 − 30 − 3 = 0。逐步检查也通过，每次满蓄前都有 6 点。"},
      {"heading": "录像时间和关卡计时为什么不同？", "body": "参考录像从约 30.0 秒到 61.4 秒，前台经过约 31.4 秒。另取一段读倒计时，录像从 32.17 秒走到 70.24 秒，关卡从 2:34 走到 2:06，只扣了 28 秒。重叠的停表区间只扣一次，后台斩击与换人并行也不能重复扣时。"},
      {"heading": "还要验证第五蓄的最后一击", "body": "录像在约 48.2–49.2 秒有雅的连携，修订轴未单列这个动作。两者不能直接配对计算实测 DPS。落霜支付已经闭合，仍需逐帧确认能量、冷却、异常积蓄以及最后一击是否赶在失衡结束前命中。"}
    ],
    events: [
      ["星见雅", "三段满蓄1", 6, 6, 0, 0, 0],
      ["南宫羽", "免费E", 0, 0, 0, 0, 0],
      ["全队", "紊乱", 0, 0, 2, 0, 2],
      ["南宫羽", "爆以太条", 2, 0, 0, 0, 2],
      ["全队", "两个紊乱", 2, 0, 4, 0, 6],
      ["星见雅", "三段满蓄2", 6, 6, 0, 0, 0],
      ["浮波柚叶", "E", 0, 0, 0, 0, 0],
      ["浮波柚叶", "A补物理积蓄", 0, 0, 0, 0, 0],
      ["星见雅", "强化E＋霜灼＋紊乱", 0, 0, 5, 0, 5],
      ["星见雅", "终结技", 5, 0, 3, 2, 6],
      ["星见雅", "三段满蓄3", 6, 6, 0, 0, 0],
      ["南宫羽", "E", 0, 0, 0, 0, 0],
      ["全队", "紊乱", 0, 0, 2, 0, 2],
      ["星见雅", "强化E", 2, 0, 2, 0, 4],
      ["星见雅", "霜灼紊乱", 4, 0, 3, 1, 6],
      ["星见雅", "三段满蓄4", 6, 6, 0, 0, 0],
      ["浮波柚叶", "终结技", 0, 0, 0, 0, 0],
      ["全队", "紊乱", 0, 0, 2, 0, 2],
      ["星见雅", "强化E", 2, 0, 2, 0, 4],
      ["星见雅", "霜灼紊乱", 4, 0, 2, 0, 6],
      ["星见雅", "三段满蓄5", 6, 6, 0, 0, 0]
    ],
    docUrl: "docs/zzz-rotation.md",
    sheetUrl: "docs/zzz-rotation.xlsx"
  },
  {
    id: 'zzz-damage', slotCode: '02', category: 'combat', categoryLabel: '战斗数值',
    game: '《绝区零》 · 伤害公式推导', status: 'published',
    title: "一刀伤害，经过了哪些乘区？",
    summary: "从星见雅的一次满蓄出发，拆开技能倍率、双暴、防御和失衡，再看异常与紊乱为什么要另算。附 59 条公式索引。",
    tags: ["乘区推导", "穿透", "异常紊乱"],
    outline: ["先从一次命中推到期望直伤", "减防、穿透和固定穿透的顺序", "把失衡窗口落实到每次命中"],
    sections: [
      {"heading": "先从一次命中推到期望直伤", "body": "令 B = 攻击力 × 技能倍率 + 额外基础伤害，c 为有效暴击率，d 为暴击伤害。非暴击和暴击两种结果加权，得到 B × [(1 − c) + c × (1 + d)] = B × (1 + cd)。例如 4282.8% 倍率要代入 42.828，必暴且暴伤 160% 时，暴击期望系数为 2.6。"},
      {"heading": "减防、穿透和固定穿透的顺序", "body": "样例中基础防御为 952.8，减防 20%，再施加 24% 穿透率，最后减去 100 点固定穿透。有效防御 = max(0, 952.8 × 0.8 × 0.76 − 100) = 479.3024。攻击方等级系数取 794，防御乘区为 794 ÷ (794 + 479.3024) ≈ 0.6236。"},
      {"heading": "把失衡窗口落实到每次命中", "body": "期望直伤 = B × 增伤乘区 × (1 + cd) × 防御乘区 × (1 − 有效抗性) × 失衡倍率 × 承伤系数 × 特殊修正 × 距离修正。150% 失衡倍率再加 30 个百分点得到 1.8。多段攻击跨过失衡终点时，要分段取值后再相加。"},
      {"heading": "异常与紊乱另建事件", "body": "同一击可能同时扣血、增加异常积蓄和积累失衡值。积蓄触发异常时，追溯各角色的积蓄贡献与对应属性。后续紊乱还要读取前一异常的类型和剩余状态。没有明确特例时，不能把直伤的暴击期望系数直接乘给异常伤害。完整推导和特殊伤害分支见正文。"}
    ],
    docUrl: "docs/zzz-damage.md",
    sheetUrl: "docs/zzz-damage.csv"
  },
  {
    id: 'genshin', slotCode: '03', category: 'combat', categoryLabel: '战斗数值',
    game: '《原神》 · 深境螺旋与玛薇卡', status: 'published',
    title: "深渊血量翻了三倍，输出也要翻三倍吗？",
    summary: "从 50 种归档布局、300 个半间出发，对照养成日历和玛希茜班的 20 秒循环，区分通关压力和队伍输出。",
    tags: ["深渊", "HP", "养成模拟"],
    outline: ["先找最紧的一间", "一万条养成路径有多分散？", "玛希茜班的循环分母"],
    sections: [
      {"heading": "先找最紧的一间", "body": "初期布局六个半间合计 8,717,726 HP，6.1 布局为 26,201,018 HP，约为初期的 3.005 倍。分波、转场、免疫和群攻会改变可用时间。同一间的上下半共享 180 秒，平均各分 90 秒只是比较起点。"},
      {"heading": "一万条养成路径有多分散？", "body": "按原表的资源预算和固定培养条件，基础培养耗时均值约 66.64 天，中位数 64 天，90% 分位数 92 天。玩家到达相同目标的时间差很大，调整掉落或毕业门槛后需要重跑模拟。"},
      {"heading": "玛希茜班的循环分母", "body": "高投资样例按 200 战意、爆发首斩、8 次重击和终结重击计算。首斩按融化，重击按 50% 覆盖率取期望。若融化倍率为 M，则重击反应系数为 1 + 0.5 × (M − 1)。全队循环用 20 秒作分母，不能把角色站场时间当作全队循环。"}
    ],
    docUrl: "docs/genshin.md",
    sheetUrl: "docs/genshin.xlsx"
  },
  {
    id: 'nte', slotCode: '04', category: 'economy', categoryLabel: '经济与养成',
    game: '《异环》 · 国服 1.0–1.4', status: 'published',
    title: "卡池结束前，能攒够多少抽？",
    summary: "把环石和不同用途的券分开记账。按 1.4 社区预算，版本总量折合 108.8125 抽，能在上半卡池用掉多少？",
    tags: ["资源投放", "领取时间", "版本预算"],
    outline: ["先分清能用在哪个池", "把日常与一次性奖励拆开", "总量不变，提前发放会怎样？"],
    sections: [
      {"heading": "先分清能用在哪个池", "body": "按 1.4 的社区预估，12,610 环石加 30 张限定券，若全部领齐且不挪作他用，可抽 108 次，余 130 环石。常驻券和武器券不能填补限定角色池的缺口。"},
      {"heading": "把日常与一次性奖励拆开", "body": "42 天日常共 2,520 环石，连续领月卡另增 3,780 环石。其余免费环石中包括 2,280 枚长期噗卡奖励。活动日期和领取进度没有确认前，不把版本总额平摊到每天。"},
      {"heading": "总量不变，提前发放会怎样？", "body": "假设把 680 环石与 4 张限定券从截止后移到截止前，上半预算便增加 8.25 等价抽。还要看后半参与率和跨版本结余，才能判断提前发放的代价。原表含预估值，不能视为官方实发。"}
    ],
    docUrl: "docs/nte.md",
    sheetUrl: "docs/nte.xlsx"
  },
  {
    id: 'apex-map', slotCode: '05', category: 'system', categoryLabel: '系统与循环',
    game: '《Apex 英雄》 · 地图与英雄', status: 'published',
    title: "同一段转点，掩体能替你挡多少伤害？",
    summary: "把世界尽头的路线拆成路程、暴露时间和撤离机会，再看侦查、补给与架设技能如何改变交火。",
    tags: ["地图设计", "枪线", "英雄协同"],
    outline: ["把路程换成暴露时间", "连接变多，谁能先开火？", "把英雄放回交战阶段"],
    sections: [
      {"heading": "把路程换成暴露时间", "body": "一段 24 米的路，以每秒 6 米移动需要 4 秒。暴露比例从 40% 降到 20%，敌人能持续开火的时间由 1.6 秒缩到 0.8 秒。假设有效火力为每秒 80 点，潜在承伤由 128 降到 64。这是路线沙盘的假设值。"},
      {"heading": "连接变多，谁能先开火？", "body": "新增隧道或滑索可能缩短路程，同时把出口暴露给另一队。逐条记录起终点、高差、可用掩体、枪线与能否原路撤离，才能比较两条路线的风险。"},
      {"heading": "把英雄放回交战阶段", "body": "寻血猎犬的侦查影响接近时机，罗芭改变补给成本，兰伯特能在部分位置临时构筑掩体。测试时固定入口、移动方式和敌方朝向，再对照暴露秒数、撤离成功率和第三方抵达时间。"}
    ],
    docUrl: "docs/apex-map.md",
    sheetUrl: "docs/apex-map.csv"
  },
  {
    id: 'cities-growth', slotCode: '06', category: 'economy', categoryLabel: '经济与养成',
    game: '《城市:天际线 II》 · 动态模型', status: 'published',
    title: "一座百万人口的城市，怎样维持平衡？",
    summary: "让住房、交通、企业和财政在同一张表里逐期更新。目标人口达标后，再检查城市能否承受下一次供需波动。",
    tags: ["动态模拟", "稳态", "多目标优化"],
    outline: ["多盖 5% 的房，空置率是多少？", "住房与交通怎样传到下一期？", "同一人口目标下比较多组方案"],
    sections: [
      {"heading": "多盖 5% 的房，空置率是多少？", "body": "家庭规模取 1.9 人，100 万人约需 526,316 户住房。留出 5% 缓冲，目标库存约 552,632 套。空置率的分母是全部住房，所以是 0.05 ÷ 1.05 ≈ 4.76%。"},
      {"heading": "住房与交通怎样传到下一期？", "body": "空置偏低会推高租金，住房负担增加会影响迁入和企业利润。高峰车公里数除以道路容量得到 V/C。拥堵会影响方式选择，企业扩张又改变岗位和税基，下一期能修多少路还要看财政。"},
      {"heading": "同一人口目标下比较多组方案", "body": "基准模拟末期约 999,979 人，住房负担率约 27.11%，道路 V/C 约 0.65，公交负载约 0.75。按模型目标筛选后，再比较土地、交通和财政的取舍。数据来自自建模型，不能当作游戏存档实测。"},
      {"heading": "如何复算", "body": "先在表 01 与 03 核对人口、家庭规模和动态参数。表 02 按 x = ln(P/5万) ÷ ln(100万/5万) 和 S = 3x² − 2x³ 插值得到各阶段供给目标。表 04 执行动态更新，表 05 对照稳态阈值。表 06 至 09 给出候选方案和多目标权衡。"}
    ],
    docUrl: "docs/cities-growth.md",
    sheetUrl: "docs/cities-growth.xlsx"
  },
  {
    id: 'report-01', slotCode: '07', category: 'combat', categoryLabel: '战斗数值',
    game: '《Apex 英雄》 · S29–S30', status: 'published',
    title: '多一发子弹，能改变多少次交火？',
    summary: 'R-301 从 31 发扩到 32 发，满命中的击倒时间保持不变。但在 50% 命中率下，一匣击倒的概率从 50% 升到约 57%。',
    tags: ['TTK', '命中率', '换弹阈值'],
    outline: ['把射速换成逐发时间', '计算一匣击倒的概率', '用地图暴露时间检验调整方案'],
    sections: [
      {heading:'从第 16 发算起', body:'固定目标为 200 点生命，身体伤害 13，射速每分钟 810 发。15 发只打出 195 点伤害，第 16 发才能击倒。第一发在第 0 秒射出，满命中耗时为 15 × 60 ÷ 810，约 1.111 秒。若其中 100 点是护盾，第 8 发就能破盾，队友此时已经有机会前压。'},
      {heading:'换弹会放大命中率的差距', body:'设每发独立命中，弹匣容量 31，换弹耗时 3.2 秒。命中率 80% 时，平均要射 20 发，一匣击倒概率为 99.9912%，期望用时 1.408 秒。命中率降到 50% 时，平均要射 32 发，一半交火需要换弹，期望用时升到 3.859 秒。'},
      {heading:'把弹匣加一发', body:'在 50% 命中率下，改动只挽回一种情况，即前 31 发恰好命中 15 次，第 32 发命中。增加的概率约为 6.9975 个百分点。如果换弹时长从末发计到下一匣首发，计算时要扣除被替代的一个射击间隔。'},
      {heading:'把结果放回地图', body:'假设一段 24 米的路以每秒 6 米跑完。掩体把暴露比例从 40% 降到 20%，危险窗口就从 1.6 秒缩到 0.8 秒。还要记录补枪、撤退和第三方到达时点，才能判断多一发弹药的实际价值。'},
      {heading:'研究边界', body:'表中 348 组情景来自 29 把枪、两个版本和六种命中率，部分参数沿用历史表。扩容和地图距离是对照假设，不能据此推算全服胜率。'}
    ],
    docUrl: 'docs/apex-ttk.md', sheetUrl: 'docs/apex-ttk.xlsx'
  },
  {
    id: 'report-02', slotCode: '08', category: 'economy', categoryLabel: '经济与养成',
    game: '《城市:天际线 II》 · Economy 2.0', status: 'published',
    title: '工资没变，家庭结余为什么少了近一半？',
    summary: '先把租金从 3,000 调到 4,000，再把税率从 12% 调到 16%。家庭每期结余从 3,100 降至 1,700，两个变化的影响可以分别计算。',
    tags: ['现金流', '税率', '反馈延迟'],
    outline: ['追踪 13 笔交易的付款方与收款方', '拆开租金和税率的影响', '区分当期收入与长期税基'],
    sections: [
      {heading:'先找钱去了哪里', body:'家庭从企业领取工资，又把一部分钱付给商店、房东和城市。把每一笔交易分别记到付款方和收款方，才能区分本地流转与跨城支出。家庭少花的钱，可能正是企业少收的销售额。'},
      {heading:'用 13 笔交易核对账目', body:'在多主体情景中，企业净流出 8,000，家庭净流入 23,000，城市净流出 10,000，外部投资者净流入 37,000，外部经济净流出 42,000。五项相加为零。只看本地三个账户会多出 5,000，差额来自跨城结算。'},
      {heading:'单独看一个家庭', body:'换到单户情景。每期工资 10,000，服务费 1,200，必要消费 1,500。扣掉 12% 的税和 3,000 租金，剩下 3,100。只涨租金，剩 2,100。再上调四个百分点的税率，剩 1,700。与基准相比下降 45.16%。'},
      {heading:'下一期再看什么', body:'税率上升立即影响账面结余。消费缩减可能过几期才传到企业销售、招聘和税基。复测时从同一存档分组，只改一种条件，同时跟踪家庭结余、空置率和企业利润。'},
      {heading:'研究边界', body:'表格中的两组输入用于演示记账与敏感性分析。它们没有取自某一份游戏存档，不能给出所有城市通用的最优税率。'}
    ],
    docUrl: 'docs/cities-economy.md', sheetUrl: 'docs/cities-economy.xlsx'
  },
  {
    id: 'report-03', slotCode: '09', category: 'own', categoryLabel: '自研复盘',
    game: '《六道镇灵录》 · Godot 0.12.1', status: 'published',
    title: '让玩家自己画路，怎样避免只剩长 S？',
    summary: '同样是 600 金币和 74 石材，第三波短线最快，第四波却只有密 S 守住了。改变防御塔占地，会同时影响摆塔数量和火力覆盖。',
    tags: ['路线设计', '塔防', '受控实验'],
    outline: ['从击杀需要的攻击次数反推覆盖时间', '固定预算比较四种路线', '提高一波压力，重新检验结论'],
    sections: [
      {heading:'为什么直道加伤也会奖励长 S', body:'在这款塔防里，玩家亲手画出敌人的行进路线。长 S 有多段直道，还能反复经过同一座塔的射程。部分技能按敌人已经走过的格数结算伤害。直接增加直道收益，长 S 也能多次拿到奖励。'},
      {heading:'先看少打一次需要什么', body:'假设敌人有 100 点生命，攻击间隔 0.8 秒。单击 18 点要打六次，单击 20 点只需五次。首击立即发生时，理想覆盖时间从 4 秒缩短到 3.2 秒。实际还要扣除转火、弹道飞行和失去目标的时间。'},
      {heading:'相同预算下排四条路线', body:'塔占地 3 × 3，预算 600 金和 74 石。用贪心搜索选位，短线、U 线和宽 S 都能建四座三级塔，密 S 只能放一座五级塔。第三波都能守住，耗时依次为 32.47、33.77、82.33、40.10 秒。'},
      {heading:'把敌人换成第四波', body:'核心初始生命为 20。前三种路线全部失败，密 S 击杀 110 个敌人中的 106 个，核心剩 8 点。用两种时间步长复核，方向相同。短线的速度优势还不足以应对更高压力。'},
      {heading:'下一轮实验', body:'这组对照出自 2026 年 10 月 24 日的受控实验。我负责战斗、资源、路线和成长规则，使用 AI 辅助编程。下一轮固定地图、敌群与搜索预算，分别改动占地、转向和走格收益，比较跨波存活率与结束时间。'}
    ],
    docUrl: 'docs/six-paths.md', sheetUrl: 'docs/six-paths.xlsx'
  },
  {
    id: 'report-04', slotCode: '10', category: 'system', categoryLabel: '系统与循环',
    game: 'GameJam 动作卡牌 · 技能表 V0.2', status: 'published',
    title: '99.2% 能看到相关牌，为什么还是凑不齐？',
    summary: '相关牌容易出现，指定的两张核心牌却要分两次买。按固定选牌策略，前三次奖励买齐 S07 与 S08 的概率只有 22.071%。',
    tags: ['构筑', '加权抽取', '状态转移'],
    outline: ['辨认组合带来的收益和代价', '分别计算看到、买到和凑齐', '用模拟检验精确结果'],
    sections: [
      {heading:'先让组合改变打法', body:'V0.2 配置了 4 张攻击牌、36 张辅助牌和 20 张混沌牌。以余留法阵 S13 为例，每 0.5 秒跳 2 点伤害，四跳合计 8 点。搭配 C12 后变为两个独立子阵，全部命中只打 8 × 0.45 × 2 = 7.2 点。多出来的法阵实例能触发共振，玩家用一部分直接伤害换取联动机会。'},
      {heading:'99.2% 说的是哪件事', body:'卡池充足、三个候选位独立分池时，每格有 80% 概率进入相关池。至少出现一张相关牌的概率为 1 − 0.2³ = 99.2%。这只回答了能否看见同类牌，还没有指定卡牌编号。'},
      {heading:'看见两张，也只能买一张', body:'固定已持有 A01 和 A02，普通牌全部启用，精神充足，只购买 S07 和 S08。缺失核心权重翻倍，每次最多刷新两格，保留已见目标。两张同时出现时优先购买权重较低的 S08。每次奖励只允许购买一张。'},
      {heading:'用四个状态记录进度', body:'把持有状态分为一张没有、仅有 S07、仅有 S08、已经买齐。逐格按剩余权重抽取，购买后从候选池移除。最多展示五张时，两次、三次、四次奖励内买齐的概率依次为 9.343%、22.071%、35.148%。若每次只展示三张，三次奖励内的结果降到 9.473%。'},
      {heading:'把计算和玩家体验分开', body:'按相同策略模拟 60,000 次，三次奖励内买齐的比例为 22.013%，与精确结果相差约 0.058 个百分点。还需要试玩确认玩家能否理解组合，以及是否愿意跳过眼前有用的其他牌。'}
    ],
    docUrl: 'docs/gamejam.md', sheetUrl: 'docs/gamejam.xlsx'
  }
];

const find = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const items = find('#items'), player = find('#player'), stage = find('#stage');
const entries = all('#items .entry'), search = find('#q');
const catalog = new Map(entries.filter(c=>!c.dataset.status).map(el=>[el.dataset.id,el]));
let filter = 'major', mode = 'grid', selected = '', noteTimer, lastAnchor;
const native = ['sigil','tarot'];
function render() {
  const q = search.value.trim().toLowerCase();
  let count = 0;
  for(const el of entries) {
    el.hidden = el.dataset.kind !== filter ||
      !(el.innerTextForSearch ??= (el.dataset.id+' '+el.textContent).toLowerCase()).includes(q);
    if(!el.hidden) count++;
  }
  items.className = mode + (filter==='mini' ? ' filtered':'');
  find('#empty').hidden = count>0;
  all('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===filter));
  all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===mode));
}
all('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
all('[data-view]').forEach(b=>b.onclick=()=>{mode=b.dataset.view;render()});
search.oninput=render;
find('#empty button').onclick=()=>{search.value='';render()};
// A single catalog drives the archive, gallery and direct game links.
if(matchMedia('(pointer:coarse)').matches)find('nav .xhs').href='https://xhslink.cn/o/6fejQWcufd5';
// Source, subject position (%), and image width in reel widths (desktop / compact).
const filmArt = {
  sigil:   ['depths.webp', 46, 38, 1.04, .98],
  tarot:   ['tarot.webp', 75, 32, 2.08, 1.68],
  economy: ['economy.webp', 51, 43, 1.18, 1.09],
  club:    ['club.webp', 61, 38, 1.02, .99],
  night:   ['night.webp', 50, 49, .91, .82],
  popcorn: ['popcorn.webp', 49, 47, .94, .88],
  tide:    ['tide.webp', 50, 50, .86, .79],
  store:   ['store.webp', 50, 49, .86, .78],
  forge:   ['forge.webp', 50, 47, .9, .79],
  inn:     ['inn-banner.webp', 76, 55, 1.51, 1.43],
  problab: ['problab-banner.svg', 74, 52, 1.46, 1.41],
  erase:   ['erase.webp', 51, 44, .95, .88]
};
const details = {
 sigil:['SIGIL','#19dacf','法术构筑','键盘 / 鼠标',81],
 tarot:['GOLDEN DAWN','#f2c376','塔罗构筑','键盘 / 鼠标',77],
 economy:['ROOT://WORLD','#3ce6cf','经济策略','开发中',49],
 club:['RECESS CLUB','#ffae63','逻辑推理','触屏 / 鼠标',73],
 night:['NIGHT SHIFT','#f9ab46','模拟经营','触屏 / 鼠标',86],
 popcorn:['POPCORN','#ffca38','增量休闲','触屏 / 鼠标',80],
 tide:['TIDAL BALANCE','#81d5e9','物理解谜','触屏 / 鼠标',76],
 store:['OPEN SHOP','#8ae5ae','空间规划','触屏 / 鼠标',80],
 forge:['FORGE','#ff843f','武器锻造','触屏 / 鼠标',80],
 inn:['SNOW INN','#afcfff','模拟经营','触屏 / 鼠标',80],
 problab:['PROBABILITY LAB','#bd9bff','互动数学','触屏 / 鼠标',82],
 erase:['ERASE IT ALL','#ff6265','增量休闲','触屏 / 鼠标',83]
};
// 每款作品的独立开发职责与数值/系统设计亮点
const designHighlights = {
 sigil:[
  '独立开发（Godot · AI 协同）:负责整个法术体系搭建与核心系统构建',
  '数值体系:建立法术伤害、法力消耗等核心数值模型，驱动六片地下区域探索节奏'
 ],
 tarot:[
  '独立开发（Unity · AI 协同）:负责核心玩法设计与全量卡牌的具体作用数值',
  '自动化验证:通过自动化测试模拟牌阵组合与得分分布，确立关卡与通关分数基准'
 ],
 economy:[
  '我用 Unity 搭建了按周推进的经济模拟。当前版本有 176 个国家节点、995 条连接，玩家可通过 14 个部门调整 72 项政策。',
  '政策每周只走完目标差距的一部分。以 6 周滞后为例，每周消化剩余差距的 25%。贸易伙伴会通过连接权重传递增长与通胀变化。'
 ],
 club:[
  '独立开发（H5 · AI 协同）:围绕同学证词构建逻辑排错与谎言推理机制'
 ],
 night:[
  '独立开发（H5 · AI 协同）:设计白天备餐营收与夜间守门消耗的双循环资源分配'
 ],
 popcorn:[
  '独立开发（H5 · AI 协同）:轻操作滑动热锅与正反馈递增曲线结合的增量休闲原型'
 ],
 tide:[
  '独立开发（H5 · AI 协同）:将方块消除与物理杠杆重心平衡耦合的解谜玩法'
 ],
 store:[
  '独立开发（H5 · AI 协同）:围绕顾客动线规划与区域划分的空间布局模拟'
 ],
 forge:[
  '独立开发（H5 · AI 协同）:以落锤时机判定与装备数值成长为核心的锻造原型'
 ],
 inn:[
  '独立开发（H5 · AI 协同）:雪山温泉旅馆题材的轻度设施建设与经营循环'
 ],
 problab:[
  '独立开发（H5 · 数学向）:设计 160 道互动概率实验题，直觉化呈现反直觉概率结论'
 ],
 erase:[
  '独立开发（H5 · AI 协同）:从一张试卷扩展到整个世界的脑洞增量解压原型'
 ]
};
const buildSizes = { sigil: '149 MB', tarot: '103 MB' };

// 游戏档案。B 站视频只保留公开 BV 号，详情里的操作提示由站点提供。
const gameDossiers = {
 sigil:{
  videoSrc:'sigil-preview.mp4',
  bilibiliBvid:'BV17Z24z3ECu',
  videoNote:'35 节点构筑与实战',
  coreLoop:['探索六片地底区域','收集法术节点','串联构筑链路','权衡法力释放','击败 Boss 解锁上限'],
  features:[
   ['法术节点连接构筑','核心机制','玩家可将收集到的基础法术与修饰节点自由串联成技能链路；同一组节点按不同拓扑顺序连接，会衍生出完全不同的弹道形态、触发时机与连锁爆发效果，鼓励围绕协同效应反复实验。'],
   ['伤害与法力数值体系','数值体系','独立构建了法术伤害倍率、法力消耗与续航回复的完整数值框架。高倍率链路往往伴随高蓝耗或前摇代价，迫使玩家在「高频清杂」「单点爆发」与「持续循环」之间做清晰取舍。'],
   ['六片地下区域推进','关卡结构','全作规划了六片视觉与机制各异的地下区域，随着探索深入逐步引入新的地形阻隔、敌人组合与高阶法术节点，让玩家在不同战况下不断重塑自己的构筑思路。'],
   ['Boss 战与构筑检验','战斗节奏','各区域 Boss 承担「阶段性期末考」角色:通过弹幕压迫、阶段转场与输出窗口设计，反向检验玩家当前法术链路的 DPS 效率、蓝量容错与临场走位。'],
   ['Godot Web 独立交付','工程落地','全部玩法系统、节点编辑器交互与数值框架均为独立开发（AI 协同），并针对 Godot Web 端完成打包与键鼠操作适配，支持浏览器直接试玩与实机图集预览。']
  ],
  tips:[
   ["00:12 · 自由工坊", "构筑", "从霜华阵开始，先让八枚冰剑绕身，再接入追踪节点。试着交换两段轨迹的顺序。"],
   ["03:07 · 完整试射", "消耗", "「星潮·万剑归环」由 35 个节点、34 条连线组成，每次消耗 172 魔力。改变靶子数量，观察雷箭如何从 3 支增加到 7 支。"],
   ["03:39 · 首领战", "观察", "六段战斗分别录制，使用同一套法术。留意面对移动目标时，飞剑转向和火阵落点如何影响命中。"]
  ]
 },
 tarot:{
  videoSrc:'tarot-preview.mp4',
  bilibiliBvid:'BV1qf24z6EbF',
  videoNote:'五张牌的连锁结算',
  coreLoop:['翻开未知塔罗','识别牌面作用','组建联动牌阵','权衡烛火余量','冲刺目标通关分'],
  features:[
   ['塔罗翻转与牌阵联动','核心机制','围绕翻转未知塔罗牌与空间/组合排布展开，玩家需要利用已翻牌面的信息推演后续期望，将单张牌的独立收益串联成高倍率牌阵连携。'],
   ['全量卡牌作用与权重','数值设计','独立设计了每张塔罗牌的具体作用效果与得分权重，明确区分「基础分核心」「倍率放大器」「风险对冲/保底牌」等功能定位，避免同质化与废牌。'],
   ['烛火熄灭风险博弈','策略张力','引入持续衰减的烛火倒计时机制:每一轮继续翻牌都有机会搏出更高倍率，但也可能因烛火耗尽前功尽弃，在「贪上限」与「稳过关」间制造强决策感。'],
   ['自动测试标定通关分','数值验证','不靠拍脑袋定门槛——通过编写自动化测试脚本模拟海量牌阵组合与得分分布，依据分位数曲线科学确立各阶段通关分数，兼顾挑战压力与翻盘爽感。'],
   ['牌桌仪式与 WebGL 落地','视听体验','在 Unity 引擎下独立完成牌桌交互、翻牌与仪式感视听反馈，并导出 WebGL 网页试玩版本，搭配牌桌与仪式实机图集直观展示美术氛围。']
  ],
  tips:[
   ["00:36 · 五张牌", "结算", "从星币十开始，留意圣杯回响和高塔触发的先后顺序。预设牌局最终结算为 14,426,930 分。"],
   ["翻转与换位", "比较", "记住当前预估分，试着翻转一张牌。再撤回一张换到别处，看看两种操作怎样影响结果。"],
   ["02:12 · 命运与商店", "取舍", "先看牌库与信物，再决定是刷新货架，还是买下能补足牌阵的大牌。"]
  ]
 },
 economy:{
  videoSrc:'economy-preview.mp4',
  bilibiliBvid:'BV1Zf24z6EpL',
  videoNote:'贸易与能源传导',
  coreLoop:['选择历史/架空剧本','调整一国核心政策','触发跨国贸易传导','观测区域格局演化','动态修正战略路线'],
  features:[
   ['单国政策与全球传导','核心机制','玩家并不只管自己的一亩三分地——调整单一国家的产业、关税或贸易政策后，冲击会沿国际贸易网络向外扩散，引发多国供需与产业格局的连锁反应。'],
   ['贸易伙伴之间的反馈','跨国传导','模型以 2.2% 为增长基准，将贸易伙伴偏离基准的部分按连接权重和 0.09 的系数传入本地。伙伴通胀超过 4% 时，超出部分按权重和 0.04 的系数传导。相同的冲击，沿不同线路抵达时强度也不同。'],
   ['五个剧本的不同起点','剧本选择','可以从第三方视角调节贸易开放度，在双边剧本中推进经济整合，或进入百年沙盒观察长周期演变。切换剧本会重置世界状态。'],
   ['世界地图态势可视化','信息表达','针对宏观策略信息密度高的痛点，强化世界地图上的区域变化直观反馈，把抽象的经济波动转译为一眼可读的地理与局势信号。'],
   ['政策如何逐周传到能源价格','经济模型','每周，政策实际值向目标移动，调整比例为 1.5 ÷ 滞后周数，限制在 3% 到 85% 之间。贸易流量由线路权重、双方开放度、阵营关系与制裁共同决定。航道受阻后，通行指数每周吸收目标差距的 25%，能源和粮食价格再各自调整 14%。在相同初始状态下，第 51 周限流组的能源指数为 112.86，未干预组为 100。恢复通行后，前者在第 64 周回落至 103.26。']
  ],
  tips:[
   ["00:00 · 航道与能源", "对照", "两组游戏模拟从同一状态开始。比较限制与恢复通行后，航道开放度、能源价格和供应链压力分别用多久回到原来的水平。"],
   ["00:55 · 贸易与货币", "滞后", "把进口关税目标调到 29%，再把另一个节点的基准利率调到 0.5%。留意目标值和实际生效值之间的差距。"],
   ["03:15 · 切换剧本", "对照", "切换剧本会重置世界状态。比较政策前后的变化时，要在同一剧本里看相同的指标。"]
  ]
 },
 club:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['阅读案件背景','采集同学证词','比对时间线矛盾','排除清白角色','锁定真正说谎者'],
  features:[
   ['多角色证词交叉比对','核心机制','每起校园事件由多名同学从各自视角提供证词，单看一条合情合理，但将时间、地点与人物关系交叉对齐后，隐藏的逻辑破绽便会浮现。'],
   ['谎言锁定与逻辑约束','解谜深度','以纯逻辑排错为核心，拒绝「强行藏线索」或文字游戏陷阱；玩家需要把真话当作约束条件，通过反证与排除一步步逼近唯一真相。'],
   ['校园日常轻叙事包装','题材氛围','用轻松有代入感的「课间推理社」校园日常包裹硬核逻辑题，角色口吻自然鲜活，降低推理门槛的同时增强阅读趣味。'],
   ['短平快单局节奏','关卡设计','每局信息量经过克制打磨，几分钟即可完整走完「阅读—推演—指认—揭晓」闭环，非常契合通勤与碎片时间的脑力热身。'],
   ['H5 与移动端双端适配','交互体验','独立开发的轻量化 H5 作品，排版清晰、触屏点选顺滑，支持网页即开即玩与 TapTap 测试体验。']
  ],
  tips:[
   ["拆开证词", "读题", "先把“谁说了什么”和“谁做了什么”分开记。证词只是线索，不能直接当作已知事实。"],
   ["尝试假设", "排除", "选一名同学，暂时假设他说了谎。把其他人的话逐条代入，看看哪里出现矛盾。"],
   ["提交之前", "复核", "按题目要求再数一遍真话与假话。遇到新的可行答案，回头找遗漏的限定条件。"]
  ]
 },
 night:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['白天备餐补货','高峰接待赚取营收','黄昏采购防线道具','夜间守住便利店门','迎战更高强度循环'],
  features:[
   ['白天备餐与营收节奏','经营阶段','白天阶段聚焦便利店的备餐、出货与客流响应，玩家需要合理分配操作精力与成本，在有限营业时间内榨出更高的现金流。'],
   ['夜间守门与资源转化','防守阶段','夜幕降临后节奏陡然切换:白天辛苦赚来的每一笔营收都要即时转化为防线加固与应急道具，抵御未知威胁守住店门。'],
   ['昼夜双循环策略张力','核心博弈','经营与防守并非割裂的两段玩法——白天投资扩张能滚大后期经济雪球，但留给当晚的防御预算就会吃紧，每一步都在考验风险分配。'],
   ['逐日递增的压力曲线','难度递进','随着天数推进，白天客流复杂度与夜间来袭强度同步抬升，迫使玩家不断优化备餐效率与夜间防守的资源配比。'],
   ['氛围反差与轻操作适配','体验打磨','用「温暖暮灯便利店」与「深夜守门危机」的强反差营造记忆点，同时保持 H5 触屏/鼠标单点即可流畅操作的低门槛手感。']
  ],
  tips:[
   ["白天备餐", "经营", "先观察最容易积压的订单，把备料和出餐的顺序理清。"],
   ["天黑之前", "预算", "算一算白天剩下多少收入，再决定夜里能把多少钱花在防守上。"],
   ["夜间守门", "复盘", "记下第一处失守的位置。第二天先补这里，再考虑扩大经营。"]
  ]
 },
 popcorn:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['滑动操控热锅','触发玉米连环爆裂','收集星海收益','解锁效率与倍率升级','迈向满屏爆裂奇观'],
  features:[
   ['滑锅爆裂直觉手感','核心操作','围绕「滑动热锅让玉米受热爆裂」打造极简交互，手势移动与锅内受热反馈高度跟手，一上手就能获得爽快的即时反馈。'],
   ['星海级视觉连爆爽感','反馈设计','把日常爆米花放大为「爆成一片星海」的夸张视觉表达，高频粒子爆裂、连击反馈与跳动收益共同构成强解压体验。'],
   ['增量成长正反馈曲线','数值节奏','前期成长节点密集，每次升级都能肉眼可见地提升爆裂速度、单颗产出或连锁范围，让玩家持续获得「效率翻倍」的爽感跃迁。'],
   ['主动操作与放置衔接','玩法延展','既保留了手动滑锅追高连爆的参与感，又逐步解锁自动化与增益能力，在轻度操作与爽快数值增长间取得平衡。'],
   ['单手即玩 H5 休闲体验','便捷体验','无需记忆复杂规则，竖屏单手滑动即可畅玩，适合随时打开享受几分钟纯粹的解压乐趣。']
  ],
  tips:[
   ["滑动热锅", "操作", "先用短距离滑动熟悉热锅的范围，再尝试横跨整片玉米。"],
   ["连锁爆裂", "节奏", "对比零散玉米和密集区域的爆裂过程，观察收益数字变化。"],
   ["选择升级", "比较", "一次只换一项升级，用相近的路线再滑一轮，看看哪项更适合当前阶段。"]
  ]
 },
 tide:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['观察天平倾角','规划方块落点','兼顾配重与凑行','触发消行修正重心','冲击更高生存轮次'],
  features:[
   ['方块消除与杠杆耦合','核心创意','将经典方块消行搬到可实时倾斜的物理天平之上:每一块积木不仅是几何拼图，更是真实施加力矩的砝码。'],
   ['重心预判与配重博弈','策略深度','落点决策变成双重权衡——为了凑齐整行可能需要把重块放在边缘，但偏心过大会直接把天平压翻，迫使玩家同时计算形状与力矩。'],
   ['关键消行极限拉回','高光时刻','当一侧濒临倾覆时，精准消除高危区域积木会瞬间卸去重量、把天平硬生生拉回平衡，带来极强的操作成就感与戏剧张力。'],
   ['简单规则长出高上限','设计理念','核心规则一句话就能理解，但随着方块形态变化和倾角动态累积，高手能打出极其精妙的动态配重与连消节奏。'],
   ['清晰物理反馈与竖屏适配','体验打磨','倾斜角度、重心变化与消除反馈直观可见，触屏与鼠标皆可精准落子，非常适合喜欢「机制融合」的解谜玩家。']
  ],
  tips:[
   ["观察倾斜", "重心", "落下方块之前，先看天平往哪边偏。把下一块放在较轻的一侧试试。"],
   ["消行之前", "预判", "消行也会改变左右配重。提前看一眼方块消失后，两边还剩下什么。"],
   ["留出余地", "规划", "在两侧都留一些能修正平衡的位置，给形状不理想的下一块留条退路。"]
  ]
 },
 store:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['观察店铺空间','划分货架与通道','模拟顾客入店逛街','定位拥堵瓶颈','迭代最优动线方案'],
  features:[
   ['功能分区与动线规划','核心机制','玩家需要在有限的店铺平面内排布货架、入口与通道，既要让商品陈列尽量丰富，又要保证顾客能顺畅逛遍各个区域。'],
   ['空间利用率拓扑博弈','策略深度','货架摆得太密会导致顾客卡死或绕远，留白太多又浪费坪效——本质上是一道兼具生活直觉与图论连通性的空间优化谜题。'],
   ['客流轨迹可视化诊断','反馈闭环','顾客的真实行进路径与停留行为会直接暴露布局中的死角和拥堵点，让玩家不必靠猜，看着客流就能直观优化下一版图纸。'],
   ['低压力自主迭代体验','节奏设计','弱化高压计时催促，鼓励玩家像真正的空间设计师一样反复微调货架朝向与走廊宽度，享受「把乱糟糟理顺」的秩序快感。'],
   ['清爽画面与极简交互','轻量化落地','视觉干净利落、分区一眼可辨，网页端和手机端拖拽摆放顺手，兼具模拟经营趣味与空间解谜成就感。']
  ],
  tips:[
   ["从入口看", "动线", "把自己放在顾客的位置，从入口走到目标货架，再找到结账的方向。"],
   ["摆放货架", "空间", "两排货架之间留一条连续的通道，检查转角有没有被挡住。"],
   ["对比布局", "复盘", "先保留货架总量，只移动最拥挤处的一组，再对比顾客的行走路线。"]
  ]
 },
 forge:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['起炉加热剑胚','紧盯火候节奏槽','把握时机精准落锤','累积品质与属性','铸成专属神兵'],
  features:[
   ['落锤时机精准判定','核心操作','把传统数值锻造改造成强参与感的时机判定玩法:紧盯火候区间在最佳瞬间落锤，操作精度直接转化为锻造品质收益。'],
   ['火候与连击风险收益','节奏张力','不同区间对应不同成色反馈，连续命中完美判定可叠加更高品质倍率，而贪刀失误则会拉低成色，让每一次敲击都充满专注感。'],
   ['差异化属性与神兵收集','成长驱动','每一次锻造表现都会沉淀为具体武器数值与品级评价，驱动玩家不断挑战更高精度的操作，打造出心仪的极品神兵。'],
   ['干脆利落的打击反馈','视听爽感','强调落锤瞬间的火花、节奏提示与成色跃升反馈，把单把神兵的打造压缩在紧凑利落的几分钟内完成。'],
   ['零门槛触屏节奏小品','体验适配','单键/单点即可上手，兼顾音游式精准判定的爽感与铁匠铺养成的主题魅力，网页端即开即玩。']
  ],
  tips:[
   ["第一次落锤", "时机", "先看一次指示器的移动节奏，等它靠近目标区再出手。"],
   ["连续锻打", "节奏", "观察每次落锤的反馈。若连续偏向同一边，下一锤稍微提前或延后。"],
   ["成品比较", "品质", "对比不同锻打节奏的成品，找到自己能稳定掌握的出手时机。"]
  ]
 },
 inn:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['选址规划汤池客房','迎接雪山旅客入住','积累收益升级设施','提升口碑与满意度','建成理想冬日汤宿'],
  features:[
   ['雪山汤宿空间营造','题材氛围','以雪山脚下的冬日温泉旅馆为舞台，从零开始布局露天汤池、客房与休憩设施，一步步把空地打造成热气腾腾的治愈小馆。'],
   ['设施升级与客群经营','经营循环','通过合理安排建设顺序与设施升级，稳步提升旅客满意度与客单收益，形成清晰正向的资金滚动循环。'],
   ['柔和治愈的慢节奏体验','节奏定位','刻意避开令人焦虑的高压倒计时与严苛惩罚，让玩家把注意力放在规划旅馆成长与享受冬日温泉氛围本身。'],
   ['阶段性外观与规模成长','正反馈设计','随着旅馆不断扩建，汤宿的设施丰富度与热闹程度肉眼可见地提升，带来扎实的「亲手养大一座小馆」的满足感。'],
   ['清爽竖屏轻量化操作','交互体验','界面温和耐看、点选建造直观顺手，无论桌面还是手机端都能轻松体验一段安静放松的经营时光。']
  ],
  tips:[
   ["开门迎客", "布局", "先看客房和温泉的相对位置，再规划后续扩建的空间。"],
   ["观察旅客", "需求", "客人抵达后，留意他们最先使用的设施和等待最久的地方。"],
   ["安排扩建", "投资", "一次扩建一种设施，比较扩建前后的接待情况，再决定下一笔预算。"]
  ]
 },
 problab:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['面对反直觉概率题','凭直觉给出猜测','动手运行模拟实验','观察频率收敛真相','解锁下一道怪奇谜题'],
  features:[
   ['160 道反直觉概率题库','内容体量','完整收录 160 道精心设计的概率与随机现象实验题，涵盖条件概率、直觉盲区、期望陷阱等经典与冷门场景，体量扎实耐刷。'],
   ['先猜后验的认知反转','核心体验','拒绝直接甩公式讲道理——先让你凭直觉下注判断，再用可交互实验把真实概率跑出来，用「温和打脸」制造最深刻的顿悟瞬间。'],
   ['可视化频率收敛过程','数学直觉','通过直观的实验数据与过程可视化，让玩家亲眼看见随机事件在多次重复下如何稳定收敛到理论值，把抽象概念变成具象手感。'],
   ['游戏化闯关进度驱动','留存设计','把原本容易枯燥的概率论知识拆成一关关轻量化互动实验，既有解谜闯关的成就感，又具备极高的知识密度。'],
   ['数学背景 × 交互落地','个人特色','充分结合数学研究生专业积累与前端原型实现能力，是「用游戏化交互降低硬核数学门槛」的代表作之一。']
  ],
  tips:[
   ["先猜一次", "直觉", "先写下自己觉得最可能的结果，再看模拟，保留一个能和结果对照的判断。"],
   ["增加次数", "实验", "先做少量试验，再把次数放大。留意频率的波动，不要只盯着最后一次。"],
   ["回看题目", "推理", "如果模拟和直觉差很多，检查抽取是否放回、条件是否变化、每个结果是否等可能。"]
  ]
 },
 erase:{
  videoSrc:'',
  bilibiliBvid:'',
  videoNote:'',
  coreLoop:['擦除第一张试卷','积累擦除收益','升级橡皮范围与效率','突破场景尺阶上限','一路擦掉整个世界'],
  features:[
   ['从试卷到世界的脑洞扩张','题材创意','开局从极具共鸣的「擦掉一张试卷」切入，随着能力成长不断突破物体尺度——从试卷、课桌一路扩张到建筑、城市乃至整个世界。'],
   ['尺阶跃迁与数值膨胀','增量核心','将增量游戏的数值成长与「空间尺度升级」深度绑定，每次跨过新阶段都不只是数字变大，更是视觉与对象量级的彻底刷新。'],
   ['大范围清空的解压快感','操作反馈','升级后的橡皮一划过即可清空大片区域，配合高频反馈与爽快进度推进，提供极强的即时解压体验。'],
   ['轻幽默节奏与记忆点','内容调性','用轻松戏谑的校园与荒诞脑洞包装经典增量循环，让玩家始终对「下一级到底能擦什么」保持强烈好奇心。'],
   ['即点即玩 H5 解压小品','便捷体验','操作直观零负担，网页和移动端划动顺滑，是一款兼具创意辨识度与魔性上头感的休闲原型。']
  ],
  tips:[
   ["从试卷开始", "操作", "先擦掉一小块，再试着连续扫过一整行，比较覆盖范围。"],
   ["选择升级", "效率", "留意一轮能擦掉多大面积，再决定是扩大范围，还是提高擦除效率。"],
   ["进入新场景", "尺度", "场景变大后再看旧的擦除范围。试着找到覆盖新目标更快的移动路线。"]
  ]
 }
};
let pool=entries, active=entries[0], toastTimer;
const el=id=>document.getElementById(id);
const iconOf=name=>'<svg aria-hidden="true" class="ico"><use href="#i-'+name+'"/></svg>';
const hasIcon=id=>['club','night','popcorn','erase','store','forge','inn','tide'].includes(id);
const n2=num=>String(num).padStart(2,'0');
const textOf=(id,s)=>{el(id).textContent=s};
const imageOf=card=>card.querySelector('.poster img').getAttribute('src');
function linked(a,source) {
  a.setAttribute('href',source.getAttribute('href'));
  if(source.target){a.target='_blank';a.rel='noopener'}
  else {a.removeAttribute('target');a.removeAttribute('rel')}
}
const badgeOf=card=>{
  const key=card.dataset.id;
  return key==='sigil'?'sigil-icon.webp?v=studio':hasIcon(key)?key+'.webp?v=studio':imageOf(card);
};
function strip(){
  const r=el('rail');
  r.replaceChildren(...pool.map((card,i)=>{
    const b=document.createElement('button'), pic=document.createElement('img');
    const key=card.dataset.id,title=card.querySelector('h2').textContent;
    b.title=title;b.dataset.key=key;b.setAttribute('aria-label','查看'+title);b.className='frame';
    pic.alt='';pic.src=badgeOf(card);
    if(!hasIcon(key)&&key!=='sigil')pic.style.objectPosition=details[key][4]+'% 50%';
    if(card.dataset.kind==='major'){const label=document.createElement('span');label.textContent=key==='economy'?'ROOT://WORLD':title.split(' · ')[0];b.append(label)}
    b.append(pic);b.onclick=()=>selectWork(card,true);
    b.addEventListener('focus',()=>{if(b.matches(':focus-visible')&&active!==card)selectWork(card,true)});
    return b;
  }));
  r.classList.toggle('short',pool.length<5);
}
function centerRail(index,smooth){
  const rail=el('rail'),b=rail.children[index];if(!b)return;
  const x=b.offsetLeft+(b.offsetWidth-rail.clientWidth)/2;
  if (smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches)rail.scrollTo({left:x,behavior:'smooth'});
  else rail.scrollLeft=x;
}
// 只在档案的第一页挂载媒体，离开时卸载，停止后台播放。
function renderPreview(card){
  const slot=el('videoSlot'), external=el('videoSource');
  const id=card?.dataset.id;
  const data=gameDossiers[id];
  const visible=data && view==='library' && activeDossierTab==='video';
  if(visible && slot.dataset.game===id && slot.firstChild)return;
  const previousVideo=slot.querySelector('video');
  if(previousVideo){
    previousVideo.pause();
    previousVideo.removeAttribute('src');
    previousVideo.load();
  }
  slot.replaceChildren();
  delete slot.dataset.game;
  external.hidden=true;
  external.removeAttribute('href');
  if(!visible)return;
  slot.dataset.game=id;
  const title=titleOf(card);
  const bvid=data.bilibiliBvid.trim();
  const hasBili=/^BV[0-9a-zA-Z]{10}$/.test(bvid);
  if(hasBili){
    external.href='https://www.bilibili.com/video/'+bvid+'/';
    external.setAttribute('aria-label','在 B 站观看'+title+'五分钟实机演示');
    textOf('videoCaption',data.videoNote);
    external.hidden=false;
  }
  if(data.videoSrc){
    const vid=document.createElement('video');
    vid.setAttribute('aria-label',title+' · 五分钟实机演示');
    vid.controls=true;
    vid.playsInline=true;
    vid.preload='metadata';
    vid.poster=imageOf(card);
    // 只在创建播放器时设置。部分移动浏览器只允许硬件调音，避免突然大声播放。
    vid.volume=PORTFOLIO_CONFIG.previewVolume;
    if(vid.volume>PORTFOLIO_CONFIG.previewVolume+0.001)vid.muted=true;
    vid.src=data.videoSrc;
    slot.append(vid);
  }else if(hasBili){
    const frame=document.createElement('iframe');
    frame.className='biliFrame';
    frame.title=title+' · B 站实机演示';
    frame.src='https://player.bilibili.com/player.html?bvid='+bvid+'&page=1&high_quality=1&danmaku=0&autoplay=0';
    frame.allowFullscreen=true;
    frame.allow='fullscreen; picture-in-picture';
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox');
    slot.append(frame);
  }else{
    const button=document.createElement('button');
    button.type='button';
    button.className='coverPreview';
    button.setAttribute('aria-label','放大查看'+title);
    const img=new Image();
    img.alt=title;
    img.src=imageOf(card);
    const mark=document.createElement('span');
    mark.innerHTML=iconOf('wide');
    button.append(img,mark);
    button.onclick=()=>showPicture(card,0);
    slot.append(button);
  }
}

function selectWork(card,animate=false){
  if(!card)return;
  const id=card.dataset.id;
  const [word,accent,genre,control,focal]=details[id];
  const title=card.querySelector('h2').textContent;
  const ix=pool.indexOf(card), home=el('home');
  const link=card.querySelector('.poster');
  if(animate&&active!==card&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    el('art').animate([{opacity:.35,translate:'-2% 0'},{opacity:1,translate:'0 0'}],{duration:275,easing:'ease-out'});
    find('.dossier').animate([{opacity:.5,translate:'14px 0'},{opacity:1,translate:'0 0'}],{duration:210,easing:'ease-out'});
  }
  active=card;
  if(view==='library'&&animate){
    const prefix=card.dataset.kind==='mini'?'#mini':'#library';
    const hash=ix===0?prefix:prefix+'/'+id;
    if(location.hash!==hash)history.replaceState(history.state,'',location.pathname+hash);
  }
  home.style.setProperty('--tone',accent);home.dataset.current=id;
  Array.from(el('rail').children).forEach((b,j)=>b.setAttribute('aria-pressed',ix===j));
  centerRail(ix,animate);
  const [src,x,y,zoom,smallZoom]=filmArt[id];
  const still=el('still');
  el('filmArt').src=src;
  still.style.setProperty('--cover','url("'+src+'")');
  still.style.setProperty('--x',x+'%');
  still.style.setProperty('--y',y+'%');
  still.style.setProperty('--zoom',zoom);
  still.style.setProperty('--smallZoom',smallZoom);
  linked(el('art'),link);el('art').setAttribute('aria-label',link.getAttribute('aria-label'));
  textOf('number',n2(ix+1));textOf('total',n2(pool.length));
  all('.filmCode').forEach(e=>e.textContent=word);textOf('filmword',word);textOf('filmname',card.dataset.status?'暂定名 · 开发中':title);
  textOf('word',card.dataset.status?'IN DEVELOPMENT':word);textOf('title',title);el('title').classList.toggle('long',title.length>=7);
  el('kindMark').innerHTML=iconOf('pad');
  textOf('category',card.dataset.status?'暂定名 · 开发中':card.dataset.kind==='major'?'中大型游戏':'小游戏');
  textOf('genre',genre);textOf('control',card.dataset.status?'Unity':control);textOf('accessLabel',card.dataset.status?'引擎':'操作');
  textOf('phrase',card.querySelector('.description').textContent);
  const dData=gameDossiers[id];
  renderPreview(card);
  // 第二页展示核心循环、五项玩法和开发职责。
  const notesNode=el('designNotes');
  if(notesNode){
    const pts=designHighlights[id]||[];
    notesNode.replaceChildren(...pts.map(txt=>{const li=document.createElement('li');li.textContent=txt;return li}));
    notesNode.hidden=!pts.length;
  }
  const loopNode=el('coreLoop');
  if(loopNode&&dData&&dData.coreLoop){
    const frag=[];
    dData.coreLoop.forEach((step,idx)=>{
      if(idx>0){const ar=document.createElement('span');ar.className='loopArrow';ar.textContent='→';frag.push(ar)}
      const sp=document.createElement('span');sp.className='loopStep';sp.textContent=step;frag.push(sp);
    });
    loopNode.replaceChildren(...frag);
  }
  renderSkillInspector(dData,0);
  // 第三页提供操作提示或实机时间点。
  const rList=el('reviewList');
  if(rList&&dData){
    textOf('reviewCount',n2(dData.tips.length)+' 条提示');
    rList.replaceChildren(...dData.tips.map(([author,tag,body])=>{
      const rc=document.createElement('article');
      rc.className='reviewCard';
      rc.innerHTML='<div class="reviewMeta"><strong class="reviewAuthor"></strong><span class="reviewTag"></span></div><p></p>';
      rc.querySelector('.reviewAuthor').textContent=author;
      rc.querySelector('.reviewTag').textContent=tag;
      rc.querySelector('p').textContent=body;
      return rc;
    }));
  }
  const vp=find('.dossierViewport');
  if(vp)vp.scrollTop=0;
  const crest=el('crest');
  const seal=new Image();seal.alt='';seal.src=badgeOf(card);
  if(id==='tarot'||id==='problab')seal.style.objectPosition=focal+'% center';
  const expand=document.createElement('span');expand.innerHTML=iconOf('wide');
  crest.replaceChildren(seal,expand);
  crest.setAttribute('aria-label','放大《'+title+'》封面');
  const actions=el('actions');
  const enter=document.createElement('a');
  enter.className='launch';linked(enter,link);
  enter.innerHTML='<span>'+(card.dataset.status?iconOf('wide')+'查看开发画面':iconOf('play')+(id==='tarot'?'网页试玩':'开始游戏'))+(id==='sigil'?'<small>149 MB</small>':id==='tarot'?'<small>103 MB</small>':'')+'</span>'+iconOf('start');
  actions.replaceChildren(enter,...Array.from(card.querySelectorAll('.extra a')).map(a=>a.cloneNode(true)));
  if(artSets[id]&&!card.dataset.status){
    const screen=document.createElement('button');
    screen.type='button';
    screen.className='more';screen.innerHTML='实机画面'+iconOf('wide');screen.onclick=()=>showPicture(card,1);
    actions.append(screen);
  }else if(actions.children.length===1){
    const copy=document.createElement('button');
    copy.type='button';
    copy.className='more';copy.innerHTML='复制链接'+iconOf('link');copy.onclick=copyWork;
    actions.append(copy);
  }
}
function switchScope(scope){
  pool=entries.filter(card=>card.dataset.kind===scope);
  all('[data-scope]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scope===scope));
  strip();selectWork(pool.includes(active)?active:pool[0],true);
}
function cycle(by){selectWork(pool[(pool.indexOf(active)+by+pool.length)%pool.length],true)}
function showToast(msg,ms=2200){
  const t=el('globalToast');
  if(!t)return;
  t.textContent=msg;t.hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{t.hidden=true},ms);
}
async function copyText(str,okMsg){
  try{await navigator.clipboard.writeText(str);showToast(okMsg);return true}
  catch{
    try{
      const ta=document.createElement('textarea');
      ta.value=str;ta.style.position='fixed';ta.style.opacity='0';
      document.body.append(ta);ta.select();document.execCommand('copy');ta.remove();
      showToast(okMsg);return true;
    }catch{showToast(str,4000);return false}
  }
}
async function copyWork(){
  const url=active.dataset.status?location.href:el('art').href;
  await copyText(url,'作品链接已复制');
}
const games=entries.filter(card=>card.dataset.kind==='major');
const getByKey=id=>entries.find(c=>c.dataset.id===id);
const landing=el('landing'), picture=el('picture');
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// Respect the OS default until the visitor chooses a setting.
const motionButton=el('motionButton');
let preference='';
try{preference=localStorage.getItem('st-motion')||''}catch{}
function syncMotion(){
  const paused=preference?preference==='pause':reduced.matches;
  root.classList.toggle('motionOff',paused);
  root.classList.toggle('motionOn',!paused);
  motionButton.title=paused?'开启背景滚动':'暂停背景滚动';
  motionButton.setAttribute('aria-label',motionButton.title);
}
motionButton.onclick=()=>{
  preference=root.classList.contains('motionOff')?'play':'pause';
  try{localStorage.setItem('st-motion',preference)}catch{}
  syncMotion();
};
reduced.addEventListener?.('change',syncMotion);
syncMotion();
const homeTitle=document.title, theme=find('meta[name="theme-color"]');
const titleOf=card=>card.querySelector('h2').textContent;
const isPlainClick=e=>e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey;
let preview=0, page=0, view='';
const records=all('.historyTable tbody');
function showRecords(index){
  page=(index+records.length)%records.length;
  records.forEach((body,i)=>body.hidden=i!==page);
  textOf('recordPage',(page+1)+' / '+records.length);
}
el('nextPage').onclick=()=>showRecords(page+1);
el('priorPage').onclick=()=>showRecords(page-1);

function setPreview(index){
  preview=(index+games.length)%games.length;
  const game=games[preview],title=titleOf(game);
  const target='#library/'+game.dataset.id;
  textOf('showName',title);
  textOf('currentCount',n2(preview+1));
  textOf('gameCount',n2(games.length));
  el('coverLogo').hidden=game.dataset.id!=='tarot';
  el('inProgress').hidden=!game.dataset.status;
  el('enterLibrary').href=preview===0?'#library':target;
  el('showName').href=target;
  el('displayLink').href=target;
  el('displayLink').setAttribute('aria-label','查看《'+title+'》的游戏档案');
  const img=el('keyArt');
  img.alt=title;
  if(img.getAttribute('src')!==imageOf(game))img.src=imageOf(game);
  find('.viewer').style.setProperty('--lamp',details[game.dataset.id][1]);
}
const artSets={
  sigil:[['sigil-explore.webp','探索'],['sigil-boss.webp','战斗']],
  tarot:[['tarot-table.webp','牌桌'],['tarot-ritual.webp','仪式']],
  economy:[['economy-map.webp','区域变化'],['economy-story.webp','剧本选择']]
};
let slides=[],slide=0,subject;
function setArt(index){
  slide=(index+slides.length)%slides.length;
  const [src,caption]=slides[slide],image=el('largeArt'),title=titleOf(subject);
  image.src=src;
  image.alt=title+' · '+caption;
  el('largeLogo').hidden=subject.dataset.id!=='tarot'||slide!==0;
  el('picTurns').hidden=slides.length<2;
  textOf('pictureTitle',title+(slides.length>1?' / '+caption:''));
  textOf('picIndex',n2(slide+1)+' / '+n2(slides.length));
}
function showPicture(card,index=0){
  subject=card;
  slides=[[imageOf(card),card.dataset.status?'世界地图':'封面'],...(artSets[card.dataset.id]||[])];
  setArt(index);
  picture.showModal();
}
el('prevArt').onclick=()=>setArt(slide-1);
el('nextArt').onclick=()=>setArt(slide+1);
picture.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();setArt(slide+(e.key==='ArrowRight'?1:-1));
  }
});
swipe(find('.largeFrame'),by=>setArt(slide+by));

el('turnLeft').onclick=()=>setPreview(preview-1);
el('turnRight').onclick=()=>setPreview(preview+1);
el('viewBig').onclick=()=>showPicture(games[preview]);
el('crest').onclick=()=>showPicture(active);
el('dismiss').onclick=()=>picture.close();
picture.onclick=e=>{if(e.target===picture)picture.close()};
el('share').onclick=copyWork;
el('previous').onclick=()=>cycle(-1);el('next').onclick=()=>cycle(1);
all('[data-scope]').forEach(b=>b.onclick=()=>{
  if(active.dataset.kind!==b.dataset.scope)navigate(b.dataset.scope==='major'?'#library':'#mini');
});
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='VIDEO'||!player.hidden||e.ctrlKey||e.metaKey||e.altKey||e.target===search||find('dialog[open]')||view==='analysis')return;
  if(!el('shelf').hidden){if(e.key==='Escape')closeShelf();return}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    const by=e.key==='ArrowRight'?1:-1;
    e.preventDefault();
    if(!landing.hidden){
      const profileBounds=el('profile').getBoundingClientRect();
      if(profileBounds.top<innerHeight*.5&&profileBounds.bottom>innerHeight*.5)showRecords(page+by);
      else setPreview(preview+by);
      return;
    }
    cycle(by);
    if(e.target.closest('#rail'))el('rail').children[pool.indexOf(active)].focus({preventScroll:true});
  }
});
el('rail').addEventListener('wheel',e=>{
  const r=el('rail');
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&r.scrollWidth>r.clientWidth){
    e.preventDefault();r.scrollLeft+=e.deltaY;
  }
},{passive:false});
function swipe(node,turn){
  let start=null,suppress=false;
  node.addEventListener('touchstart',e=>{
    start=e.touches.length===1?e.touches[0]:null;
    suppress=false;
  },{passive:true});
  node.addEventListener('touchcancel',()=>{start=null},{passive:true});
  node.addEventListener('touchend',e=>{
    if(!start)return;
    const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
    if(Math.abs(dx)>40&&Math.abs(dx)>1.5*Math.abs(dy)){suppress=true;turn(dx<0?1:-1)}
    start=null;
  },{passive:true});
  node.addEventListener('click',e=>{
    if(suppress&&e.detail){e.preventDefault();e.stopPropagation()}
    suppress=false;
  });
}
swipe(el('art'),cycle);
swipe(el('displayLink'),by=>setPreview(preview+by));
swipe(find('.historyTable'),by=>showRecords(page+by));
window.addEventListener('resize',()=>{if(view==='library')centerRail(pool.indexOf(active),false)});
if('scrollRestoration' in history)history.scrollRestoration='manual';

function navigate(target,extra={}){
  history.replaceState({...history.state,top:scrollY},'',location.href);
  history.pushState(extra,'',target);
  route();
}
el('openShelf').onclick=()=>navigate('#works/'+active.dataset.kind,{fromLibrary:true});
function closeShelf(){
  if(history.state?.fromLibrary)history.back();
  else navigate(filter==='mini'?'#mini':'#library');
}
el('back').onclick=closeShelf;
function route(returning=false){
  if(picture.open)picture.close();
  if(reportDialog.open)reportDialog.close();
  const url=new URL(location.href),id=url.searchParams.get('play'),card=catalog.get(id);
  const previous=view;
  const remembered=returning?history.state?.top:undefined;
  if(id!==null&&!card){
    url.searchParams.delete('play');url.hash='#library';
    history.replaceState(null,'',url);
  }
  const section=url.hash.split('/')[0],wanted=url.hash.split('/')[1];
  view=card?'game':section==='#works'?'works':section==='#analysis'?'analysis':(section==='#library'||section==='#mini')?'library':'home';
  const isHome=view==='home',isShelf=view==='works',isAnalysis=view==='analysis',isPlay=view==='game';
  root.classList.toggle('playing',isPlay);
  root.classList.toggle('lobbyMode',isHome);
  root.classList.toggle('browsing',isShelf||isAnalysis);
  el('home').classList.toggle('onLanding',isHome);
  el('home').classList.toggle('browsing',isShelf||isAnalysis);
  el('home').hidden=isPlay;
  player.hidden=!isPlay;
  landing.hidden=!isHome;
  el('focus').hidden=view!=='library';
  if(view!=='library')renderPreview(null);
  el('shelf').hidden=!isShelf;
  if(el('analysis'))el('analysis').hidden=!isAnalysis;
  find('footer').hidden=!(isShelf||isAnalysis);
  textOf('brandName',isHome?'暖阳 · Sol-Tepidus':'返回主页');
  find('.brand').setAttribute('aria-label',isHome?'暖阳 Sol-Tepidus 个人主页':'返回个人主页');
  const navKey=view==='analysis'?'analysis':view==='library'?(section==='#mini'?'mini':'major'):view==='works'?(wanted==='mini'?'mini':'major'):section==='#skills'?'skills':section==='#sites'?'sites':section==='#profile'?'profile':'home';
  all('.quickNav a').forEach(a=>{
    if(a.dataset.nav===navKey)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  theme.content=isPlay?'#1c1c1f':'#0c0c0d';
  if(isPlay){
    if(selected===id)return;
    selected=id;
    const title=titleOf(card);
    document.title=title+' · Sol-Tepidus';
    el('message').hidden=true;
    el('return').href=location.pathname+(card.dataset.kind==='major'?'#library/':'#mini/')+id;
    textOf('now',title);
    const frame=document.createElement('iframe');
    frame.title=title;
    frame.allow='autoplay; fullscreen; gamepad';
    frame.src='run.html?game='+id+'&v=studio';
    stage.className=native.includes(id)?'':'portrait';
    stage.replaceChildren(frame);
    frame.focus();
    return;
  }
  if(selected){stage.replaceChildren();selected=''}
  if(isHome){
    document.title=homeTitle;
    if(previous!=='home')setPreview(preview);
    const sectionNode=el(section==='#profile'?'profile':section==='#sites'?'sites':section==='#skills'?'skills':'top');
    if(previous&&remembered===undefined){
      if(sectionNode!==el('top'))sectionNode.focus({preventScroll:true});
      else find('.brand').focus({preventScroll:true});
    }
    window.scrollTo({top:remembered??(sectionNode.getBoundingClientRect().top+scrollY),behavior:!reduced.matches&&previous==='home'&&!returning?'smooth':'instant'});
    return;
  }
  if(isAnalysis){
    document.title='数值与系统拆解 · 暖阳 Sol-Tepidus';
    renderAnalysis();
    el('analysis')?.focus({preventScroll:true});
  }else if(isShelf){
    document.title='作品一览 · Sol-Tepidus';
    if(previous!=='game'||!lastAnchor){filter=wanted==='mini'?'mini':'major';mode='grid';search.value='';render()}
    el('back').focus({preventScroll:true});
  }else{
    document.title='游戏库 · Sol-Tepidus';
    const scope=section==='#mini'?'mini':'major';
    const preference=getByKey(wanted);
    if(previous!=='library')activeDossierTab='video';
    if(!el('rail').childElementCount||!['game','works'].includes(previous)||scope!==active.dataset.kind||preference?.dataset.kind===scope){
      active=(preference?.dataset.kind===scope?preference:null)||entries.find(c=>c.dataset.kind===scope);
      switchScope(scope);
    }
    switchDossierTab(activeDossierTab);
    centerRail(pool.indexOf(active),false);
    if(previous==='works')el('openShelf').focus({preventScroll:true});
    else if(previous==='home'||previous==='library')el('rail').children[pool.indexOf(active)]?.focus({preventScroll:true});
  }
  if(previous==='game'&&lastAnchor&&lastAnchor.isConnected)lastAnchor.focus({preventScroll:true});
  window.scrollTo(0,remembered??0);
}
el('home').addEventListener('click',event=>{
  const link=event.target.closest('a[href^="?play="],a[href^="#"]');
  if(!link||!isPlainClick(event)||event.defaultPrevented)return;
  event.preventDefault();
  if(link.hash==='#library/economy'&&view!=='home'&&link.closest('#art,#actions,.entry')){
    showPicture(getByKey('economy'));return;
  }
  if(link.getAttribute('href').startsWith('?play=')){
    const playId=new URL(link.href,location.href).searchParams.get('play');
    if(buildSizes[playId]&&matchMedia('(pointer:coarse)').matches){
      openPlayGuard(playId,link);
      return;
    }
    lastAnchor=link;
    navigate(link.href,{fromCatalog:true});
  }else if(link.hash==='#top'&&view==='home'&&!location.hash){
    window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
  }else navigate(link.hash==='#top'?location.pathname:location.pathname+link.hash);
});
function closeGame(){
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  if(history.state?.fromCatalog)history.back();
  else {history.replaceState(null,'',el('return').href);route()}
}
el('return').onclick=e=>{if(isPlainClick(e)){e.preventDefault();closeGame()}};

window.addEventListener('message',e=>{
  if(e.origin!==location.origin || e.source!==stage.firstElementChild?.contentWindow || e.data?.key!==selected) return;
  if(e.data.type==='SolQuit')closeGame();
  if(e.data.type==='SolReady')stage.firstElementChild?.focus();
});
window.addEventListener('popstate',()=>route(true));
function note(msg,ms=2400) {
  const el=find('#message');
  el.textContent=msg;
  el.hidden=false;
  clearTimeout(noteTimer);
  noteTimer=setTimeout(()=>el.hidden=true,ms);
}
find('#copy').onclick=async()=>{
  try {await navigator.clipboard.writeText(location.href);note('游戏链接已复制')}
  catch {note(location.href,7000)}
};
if(!document.fullscreenEnabled)find('#full').hidden=true;
find('#full').onclick=async()=>{
  try{await stage.requestFullscreen();stage.firstElementChild?.focus()}
  catch{note('当前浏览器不支持全屏')}
};
document.addEventListener('fullscreenchange',()=>{stage.firstElementChild?.focus()});

// Web Audio API Retro-Tactile UI Sound Engine (zero external audio files, muted by default)
let sfxEnabled=false, audioCtx=null;
try{sfxEnabled=localStorage.getItem('st-sound')==='on'}catch{}
const soundBtn=el('soundButton');
function syncSoundBtn(){
  if(!soundBtn)return;
  soundBtn.setAttribute('aria-pressed',sfxEnabled?'true':'false');
  soundBtn.title=sfxEnabled?'关闭 UI 机械音效':'开启 UI 机械音效';
  soundBtn.setAttribute('aria-label',soundBtn.title);
}
function playSfx(kind='tick'){
  if(!sfxEnabled)return;
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    if(!audioCtx)audioCtx=new AC();
    if(audioCtx.state==='suspended')audioCtx.resume();
    const now=audioCtx.currentTime;
    const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
    osc.connect(gain);gain.connect(audioCtx.destination);
    if(kind==='tick'){
      osc.type='triangle';osc.frequency.setValueAtTime(920,now);osc.frequency.exponentialRampToValueAtTime(340,now+0.022);
      gain.gain.setValueAtTime(0.055,now);gain.gain.exponentialRampToValueAtTime(0.0008,now+0.025);
      osc.start(now);osc.stop(now+0.028);
    }else if(kind==='switch'){
      osc.type='square';osc.frequency.setValueAtTime(420,now);osc.frequency.exponentialRampToValueAtTime(165,now+0.055);
      gain.gain.setValueAtTime(0.045,now);gain.gain.exponentialRampToValueAtTime(0.0008,now+0.06);
      osc.start(now);osc.stop(now+0.065);
    }else{
      osc.type='triangle';osc.frequency.setValueAtTime(520,now);osc.frequency.setValueAtTime(780,now+0.045);
      gain.gain.setValueAtTime(0.06,now);gain.gain.exponentialRampToValueAtTime(0.0008,now+0.11);
      osc.start(now);osc.stop(now+0.115);
    }
  }catch{}
}
if(soundBtn){
  soundBtn.onclick=()=>{
    sfxEnabled=!sfxEnabled;
    try{localStorage.setItem('st-sound',sfxEnabled?'on':'off')}catch{}
    syncSoundBtn();
    if(sfxEnabled)playSfx('confirm');
  };
  syncSoundBtn();
}
document.addEventListener('click',e=>{
  if(e.target.closest('button,a.gate,a.launch,.quickNav a'))playSfx('tick');
},{passive:true});

// ZZZ-style 5-Node Interactive Skill Inspector
let activeSkillIdx=0, currentDossierData=null;
function renderSkillDetail(dData,idx){
  const card=el('skillDetail');
  if(!card||!dData||!dData.features?.length)return;
  const total=dData.features.length;
  activeSkillIdx=(idx+total)%total;
  const [ftitle,ftag,fdesc]=dData.features[activeSkillIdx];
  all('#skillNodes .skillNode').forEach((n,i)=>n.setAttribute('aria-selected',i===activeSkillIdx?'true':'false'));
  // Re-trigger ZZZ wipe animation cleanly
  card.style.animation='none';
  void card.offsetWidth;
  card.style.animation='';
  card.innerHTML='<div class="skillDetailTop"><span class="skillDetailNum"></span><span class="skillDetailTag"></span></div><h3></h3><p></p><div class="skillPager"><span>点击上方节点切换机制拆解</span><div class="skillPagerBtns"><button type="button" data-step="-1">上一项</button><button type="button" data-step="1">下一项</button></div></div>';
  card.querySelector('.skillDetailNum').textContent='NODE '+n2(activeSkillIdx+1)+' / '+n2(total);
  card.querySelector('.skillDetailTag').textContent=ftag;
  card.querySelector('h3').textContent=ftitle;
  card.querySelector('p').textContent=fdesc;
  card.querySelectorAll('.skillPagerBtns button').forEach(b=>{
    b.onclick=()=>{playSfx('switch');renderSkillDetail(dData,activeSkillIdx+Number(b.dataset.step))};
  });
}
function renderSkillInspector(dData,idx=0){
  currentDossierData=dData;
  const rail=el('skillNodes');
  if(!rail||!dData||!dData.features?.length)return;
  rail.replaceChildren(...dData.features.map(([ftitle,ftag],i)=>{
    const b=document.createElement('button');
    b.type='button';b.role='tab';b.className='skillNode';
    b.setAttribute('aria-selected',i===idx?'true':'false');
    b.title=ftitle;
    b.innerHTML='<b>'+n2(i+1)+'</b><span></span>';
    b.querySelector('span').textContent=ftag.split(' · ')[0];
    b.onclick=()=>{playSfx('switch');renderSkillDetail(dData,i)};
    return b;
  }));
  renderSkillDetail(dData,idx);
}

// ZZZ-style 3-Tab Dossier Switching with stage-linked camera choreography
let activeDossierTab='video';
function switchDossierTab(tabName,withSfx=false){
  activeDossierTab=tabName;
  all('.dossierTabs button').forEach(btn=>{
    btn.setAttribute('aria-selected',btn.dataset.dtab===tabName?'true':'false');
  });
  ['video','features','reviews'].forEach(k=>{
    const pane=el('dtab-'+k);
    if(pane)pane.hidden=k!==tabName;
  });
  const vp=find('.dossierViewport');
  if(vp)vp.scrollTop=0;
  renderPreview(active);
  if(withSfx)playSfx('switch');
}
all('.dossierTabs button').forEach(btn=>{
  btn.onclick=()=>switchDossierTab(btn.dataset.dtab,true);
});

// Keyboard 1/2/3 shortcuts to switch ZZZ dossier tabs in library view
document.addEventListener('keydown',e=>{
  if(view!=='library'||!player.hidden||find('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target&&/INPUT|TEXTAREA|VIDEO/.test(e.target.tagName))return;
  if(e.key==='1')switchDossierTab('video',true);
  else if(e.key==='2')switchDossierTab('features',true);
  else if(e.key==='3')switchDossierTab('reviews',true);
});

// Standalone Numerical & System Teardown Page (#analysis) Renderer & Modal
textOf('reportTotal',n2(NUMERICAL_REPORTS.filter(item=>item.status==='published').length)+' 篇');
let analysisFilter='all';

// One resource ledger per rotation. Expand only when the reader needs the individual hits.
function rotationLedger(events){
  const details=document.createElement('details');
  details.className='rotationLedger';
  const summary=document.createElement('summary');
  summary.textContent='查看 '+events.length+' 步排轴 · 落霜变化';
  const table=document.createElement('table');
  table.innerHTML='<thead><tr><th>步</th><th>角色 / 动作</th><th>落霜</th><th>收支</th><th>溢出</th></tr></thead>';
  const rows=table.createTBody();
  events.forEach(([who,action,before,cost,gain,waste,after],i)=>{
    const tr=rows.insertRow();
    if(cost)tr.className='charge';
    const values=[n2(i+1),who+' · '+action,before+' → '+after,cost?'−'+cost:gain?'+'+gain:'—',waste||'—'];
    values.forEach(value=>tr.insertCell().textContent=value);
  });
  details.append(summary,table);
  return details;
}
const reportDialog=el('reportDialog');
function openReportModal(item){
  if(!reportDialog||!item)return;
  textOf('reportModalCat',item.categoryLabel);
  textOf('reportModalGame',item.game);
  textOf('reportModalTitle',item.title);
  textOf('reportModalSummary',item.summary);
  const body=el('reportModalBody');
  body.replaceChildren(...item.sections.map(sec=>{
      const box=document.createElement('section');
      box.className='reportSec';
      box.innerHTML='<h4></h4><p></p>';
      box.querySelector('h4').textContent=sec.heading;
      box.querySelector('p').textContent=sec.body;
      return box;
    }));
  if(item.events)body.firstElementChild.after(rotationLedger(item.events));
  const links=el('reportModalLinks');
  const linkEls=[];
  if(item.docUrl){
    const a=document.createElement('a');
    a.href=item.docUrl;
    a.download=item.docUrl.split('/').pop();
    a.textContent='下载全文 · Markdown';linkEls.push(a);
  }
  if(item.sheetUrl){
    const a=document.createElement('a');
    a.href=item.sheetUrl;
    a.download=item.sheetUrl.split('/').pop();
    a.textContent=item.sheetUrl.endsWith('.csv')?
      (item.id==='zzz-damage'?'下载公式索引 · CSV':'下载配套表格 · CSV'):'下载配套表格 · Excel';
    linkEls.push(a);
  }
  links.replaceChildren(...linkEls);
  links.hidden=!linkEls.length;
  reportDialog.showModal();
  reportDialog.scrollTop=0;
  body.scrollTop=0;
}
if(el('closeReport'))el('closeReport').onclick=()=>reportDialog.close();
if(reportDialog)reportDialog.onclick=e=>{if(e.target===reportDialog)reportDialog.close()};

function renderAnalysis(){
  const grid=el('analysisGrid');
  if(!grid)return;
  const list=NUMERICAL_REPORTS.filter(r=>r.status==='published'&&(analysisFilter==='all'||r.category===analysisFilter));
  textOf('analysisCount','共 '+n2(list.length)+' 篇报告');
  grid.replaceChildren(...list.map(item=>{
    const card=document.createElement('article');
    card.className='reportSlotCard';
    card.innerHTML='<div class="slotTopRow"><span class="slotCode"></span><span class="slotBadge"></span></div><h3></h3><div class="slotGame"></div><p class="slotSummary"></p><ul class="slotOutline"></ul><div class="slotBottom"><div class="slotTags"></div><button type="button" class="slotActionBtn"></button></div>';
    card.querySelector('.slotCode').textContent=item.slotCode+' · '+item.categoryLabel;
    card.querySelector('.slotBadge').textContent='已发布';
    card.querySelector('h3').textContent=item.title;
    card.querySelector('.slotGame').textContent=item.game;
    card.querySelector('.slotSummary').textContent=item.summary;
    const ul=card.querySelector('.slotOutline');
    ul.replaceChildren(...(item.outline||[]).map(line=>{const li=document.createElement('li');li.textContent=line;return li}));
    const tg=card.querySelector('.slotTags');
    tg.replaceChildren(...(item.tags||[]).map(t=>{const s=document.createElement('span');s.textContent=t;return s}));
    const btn=card.querySelector('.slotActionBtn');
    btn.textContent='阅读拆解';
    btn.onclick=()=>{playSfx('confirm');openReportModal(item)};
    return card;
  }));
  all('#analysisFilters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.af===analysisFilter?'true':'false'));
}
all('#analysisFilters button').forEach(b=>{
  b.onclick=()=>{analysisFilter=b.dataset.af;playSfx('switch');renderAnalysis()};
});

// Contact & Resume Dialog
const contactDialog=el('contactDialog');
const emailText=el('contactEmailText');
const resumeLink=el('resumeLink');
if(emailText)emailText.textContent=PORTFOLIO_CONFIG.email;
if(resumeLink)resumeLink.href=PORTFOLIO_CONFIG.resumeUrl;
function openContactModal(){
  if(contactDialog&&!contactDialog.open)contactDialog.showModal();
}
['openContact','floorContact','endContact'].forEach(btnId=>{
  const b=el(btnId);
  if(b)b.onclick=openContactModal;
});
if(el('closeContact'))el('closeContact').onclick=()=>contactDialog.close();
if(contactDialog)contactDialog.onclick=e=>{if(e.target===contactDialog)contactDialog.close()};
if(el('copyEmailBtn'))el('copyEmailBtn').onclick=()=>copyText(PORTFOLIO_CONFIG.email,'邮箱已复制:'+PORTFOLIO_CONFIG.email);

// Large Web Build Guard (for mobile / touch visitors clicking 100MB+ keyboard-mouse games)
const playGuard=el('playGuard');
let pendingPlayLink=null, pendingPlayId='';
function openPlayGuard(playId,link){
  const card=getByKey(playId);
  if(!card||!playGuard)return navigate(link.href,{fromCatalog:true});
  pendingPlayLink=link;pendingPlayId=playId;
  textOf('guardTitle','《'+titleOf(card)+'》为桌面端大型试玩包');
  textOf('guardDesc','首次加载约需下载 '+buildSizes[playId]+' 资源，且玩法依赖键盘与鼠标操作。建议在电脑端体验，或先在手机上浏览实机画面。');
  playGuard.showModal();
}
if(el('closeGuard'))el('closeGuard').onclick=()=>playGuard.close();
if(playGuard)playGuard.onclick=e=>{if(e.target===playGuard)playGuard.close()};
if(el('guardPreviewBtn'))el('guardPreviewBtn').onclick=()=>{
  playGuard.close();
  const card=getByKey(pendingPlayId);
  if(card)showPicture(card,1);
};
if(el('guardProceedBtn'))el('guardProceedBtn').onclick=()=>{
  playGuard.close();
  if(pendingPlayLink){lastAnchor=pendingPlayLink;navigate(pendingPlayLink.href,{fromCatalog:true})}
};

route();
