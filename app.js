'use strict';
// 公开联系信息与简历
const PORTFOLIO_CONFIG = {
  email: '3440820590@qq.com',
  resumeUrl: 'resume.pdf',
  previewVolume: 0.1
};

// 兼容旧版报告 ID 别名
const REPORT_ID_ALIASES = {
  'report-01': 'apex-ttk',
  'report-02': 'cities-economy',
  'report-03': 'six-paths',
  'report-04': 'gamejam'
};

// 站内文章与 docs/ 下的完整报告、配套表格一一对应。
const NUMERICAL_REPORTS = [
  {
    id: 'zzz-rotation', slotCode: '01', categories: ['combat'], categoryLabel: '战斗数值',
    evidenceBadge: '21 步事件轴 · Excel',
    scope: '雅南柚首轮排轴与停表核对 · 附 Excel',
    game: '《绝区零》 · 星见雅 / 南宫羽 / 浮波柚叶', status: 'published',
    title: '五蓄一大，落霜够用吗？',
    summary: '起手已有 6 点落霜，把雅南柚的首轮拆成 21 个事件。五次满蓄共花 30 点落霜，途中拿到 27 点，为什么还溢出 3 点？',
    tags: ['五蓄一大', '事件轴', '停表'],
    outline: ['先把每次满蓄放回时间轴', '四段回填，哪三点没用上？', '录像时间和关卡计时为什么不同？'],
    kpis: [
      ['落霜总账', '6 + 27 − 30 − 3 = 0'],
      ['五次满蓄总耗', '30 点落霜'],
      ['录像 vs 关卡扣时', '38.07s vs 28s']
    ],
    sections: [
      { heading: '先把每次满蓄放回时间轴', body: '从星见雅已经攒好 6 点落霜的第一蓄开始记账。一影开场的 3 点包含在准备阶段。每次三段满蓄消耗 6 点，能否打出第五蓄，要看每次出手前能否付清。这条轴里雅用了三次强化 E 和一次终结技，第 17 步的终结技属于柚叶。' },
      { heading: '四段回填，哪三点没用上？', body: '第一段，南宫羽免费 E 后触发紊乱，再爆以太条接两次紊乱，2 + 4 正好回满。第二段，柚叶补物理积蓄，雅强化 E、霜灼、紊乱共回 5 点，再开大回 3 点，只能留下 1 点。第三段回 2 + 2 + 3，溢出 1 点。末段按原轴只记 2 + 2 + 2，不额外补记霜灼。\n总账为 6 + 27 − 30 − 3 = 0。逐步检查也通过，每次满蓄前都有 6 点。' },
      { heading: '录像时间和关卡计时为什么不同？', body: '参考录像从约 30.0 秒到 61.4 秒，前台经过约 31.4 秒。另取一段读倒计时，录像从 32.17 秒走到 70.24 秒，关卡从 2:34 走到 2:06，只扣了 28 秒。重叠的停表区间只扣一次，后台斩击与换人并行也不能重复扣时。' },
      { heading: '还要验证第五蓄的最后一击', body: '录像在约 48.2–49.2 秒有雅的连携，修订轴未单列这个动作。两者不能直接配对计算实测 DPS。落霜支付已经闭合，仍需逐帧确认能量、冷却、异常积蓄以及最后一击是否赶在失衡结束前命中。' }
    ],
    events: [
      ['星见雅', '三段满蓄1', 6, 6, 0, 0, 0],
      ['南宫羽', '免费E', 0, 0, 0, 0, 0],
      ['全队', '紊乱', 0, 0, 2, 0, 2],
      ['南宫羽', '爆以太条', 2, 0, 0, 0, 2],
      ['全队', '两个紊乱', 2, 0, 4, 0, 6],
      ['星见雅', '三段满蓄2', 6, 6, 0, 0, 0],
      ['浮波柚叶', 'E', 0, 0, 0, 0, 0],
      ['浮波柚叶', 'A补物理积蓄', 0, 0, 0, 0, 0],
      ['星见雅', '强化E＋霜灼＋紊乱', 0, 0, 5, 0, 5],
      ['星见雅', '终结技', 5, 0, 3, 2, 6],
      ['星见雅', '三段满蓄3', 6, 6, 0, 0, 0],
      ['南宫羽', 'E', 0, 0, 0, 0, 0],
      ['全队', '紊乱', 0, 0, 2, 0, 2],
      ['星见雅', '强化E', 2, 0, 2, 0, 4],
      ['星见雅', '霜灼紊乱', 4, 0, 3, 1, 6],
      ['星见雅', '三段满蓄4', 6, 6, 0, 0, 0],
      ['浮波柚叶', '终结技', 0, 0, 0, 0, 0],
      ['全队', '紊乱', 0, 0, 2, 0, 2],
      ['星见雅', '强化E', 2, 0, 2, 0, 4],
      ['星见雅', '霜灼紊乱', 4, 0, 2, 0, 6],
      ['星见雅', '三段满蓄5', 6, 6, 0, 0, 0]
    ],
    relatedWorks: [{ id: 'sigil', label: '对比自研：符码节点链路' }],
    docUrl: 'docs/zzz-rotation.md',
    sheetUrl: 'docs/zzz-rotation.xlsx'
  },
  {
    id: 'zzz-damage', slotCode: '02', categories: ['combat'], categoryLabel: '战斗数值',
    evidenceBadge: '59 条公式 · CSV',
    scope: '2026-10-26 · 3.3 已上线口径 · 附公式索引 CSV',
    game: '《绝区零》 · 伤害公式推导', status: 'published',
    title: '一刀伤害，经过了哪些乘区？',
    summary: '拆解技能倍率、双暴、防御与失衡乘区，单次满蓄模型算例达 1,355,795.88，同时厘清异常紊乱、命破贯穿与锋御二次锐暴分支。附 59 条公式索引。',
    tags: ['乘区推导', '穿透', '异常紊乱'],
    outline: ['从一次命中推到期望直伤与满蓄算例', '减防、穿透和固定穿透的顺序', '异常、紊乱与特殊伤害分支边界'],
    kpis: [
      ['通用基准直伤', '114,010.28'],
      ['雅满蓄完整算例', '1,355,795.88'],
      ['单因素最高增益', '失衡 +20.00%']
    ],
    sections: [
      { heading: '先从一次命中推到期望直伤', body: '令 B = 攻击力 × 技能倍率 + 额外基础伤害，c 为有效暴击率，d 为暴击伤害。非暴击和暴击加权后得到 B × (1 + cd)。通用算例里必暴且暴伤 160% 时系数为 2.6；而在星见雅满蓄示例中，普攻 12 级倍率 4282.8%（代入 42.828）、暴击 80%、暴伤 170%（系数 2.36），叠加 36% 无视防御、30% 冰抗无视与 180% 失衡倍率，单次满蓄期望为 1,355,795.88。' },
      { heading: '减防、穿透和固定穿透的顺序', body: '通用基础情景中，敌人基础防御 952.8，先减防 20%，再施加 24% 穿透率，最后减去 100 点固定穿透。有效防御 = max(0, 952.8 × 0.8 × 0.76 − 100) = 479.3024。攻击方等级系数取 794，防御乘区为 794 ÷ (794 + 479.3024) ≈ 0.6236。' },
      { heading: '把失衡窗口落实到每次命中', body: '期望直伤 = B × 增伤乘区 × (1 + cd) × 防御乘区 × (1 − 有效抗性) × 失衡倍率 × 承伤系数 × 特殊修正 × 距离修正。150% 失衡倍率再加 30 个百分点得到 1.8（相对增益 +20.00%）。多段攻击跨过失衡终点时，需分段取值后再相加。' },
      { heading: '异常、紊乱与特殊分支另建事件', body: '同一击可同时触发直伤、异常积蓄与失衡积累；异常与紊乱需追溯积蓄贡献与剩余状态，无明确特例时不直接乘直伤暴击区。全文同时覆盖命破贯穿（跳过常规防御区）、锋御二次锐暴及 10 万次蒙特卡洛复核边界。' }
    ],
    tables: [
      {
        summary: '查看 8 项单因素敏感性对照（通用基准 114,010.28）',
        headers: ['单因素改动', '期望伤害', '相对基准'],
        rows: [
          ['基准情景', '114,010.28', '0.00%'],
          ['最终攻击 3000 → 3300', '125,411.31', '+10.00%'],
          ['同区增伤 +20 个百分点', '126,678.09', '+11.11%'],
          ['暴击率 80% → 90%', '122,011.00', '+7.02%'],
          ['暴伤 160% → 180%', '122,011.00', '+7.02%'],
          ['减防 20% → 30%', '120,885.02', '+6.03%'],
          ['穿透率 24% → 34%', '121,269.89', '+6.37%'],
          ['失衡倍率 150% → 180%', '136,812.33', '+20.00%']
        ]
      }
    ],
    relatedWorks: [{ id: 'sigil', label: '对比自研：符码法术伤害体系' }],
    docUrl: 'docs/zzz-damage.md',
    sheetUrl: 'docs/zzz-damage.csv'
  },
  {
    id: 'genshin', slotCode: '03', categories: ['combat'], categoryLabel: '战斗数值',
    evidenceBadge: '10,000 路径模拟 · Excel',
    scope: '2026-10-21 · 50 布局 / 62 期配队榜 · 附 Excel',
    game: '《原神》 · 深境螺旋与玛薇卡', status: 'published',
    title: '深渊血量翻了三倍，输出也要翻三倍吗？',
    summary: '整理 50 种归档布局、300 个半间与 62 期配队榜，跑通 10,000 条联合养成路径（小/大毕业 72.54 vs 238.57 天），并复算玛希茜班 20 秒循环（243,811 DPS）。',
    tags: ['深渊 HP', '1万次模拟', '玛薇卡 DPS'],
    outline: ['50 种布局与 62 期榜首迁移', '10,000 条路径下的小/大毕业期望与尾部', '玛希茜班 20 秒循环与敏感性检验'],
    kpis: [
      ['12 层血量倍率', '3.005× (2,620 万)'],
      ['联合小 / 大毕业', '72.54 vs 238.57 天'],
      ['玛薇卡 30 条 DPS', '243,811 / 秒']
    ],
    sections: [
      { heading: '先找最紧的一间', body: '初期布局六个半间合计 8,717,726 HP，6.1 布局为 26,201,018 HP，约为初期的 3.005 倍。结合 62 期完整四人队使用率榜与 6 组公开 DPS 算例可以看到，分波、转场、免疫和对群覆盖会显著改变可用攻击时间，同一间的上下半共享 180 秒，平均各分 90 秒只是比较起点。' },
      { heading: '一万条养成路径有多分散？', body: '以固定培养 + 4+1 套装圣遗物（25 / 35 平均档有效词条）跑 10,000 条联合模拟路径：基础培养耗时均值 66.64 天（P50=64、P90=92）；联合小毕业均值 72.54 天，联合大毕业均值 238.57 天（P90=377 天）。单独刷取圣遗物期望差达 8.478 倍，而小毕业受周本随机门槛制约显著。' },
      { heading: '玛希茜班的循环分母与敏感性', body: '高投资样例按 200 战意、爆发首斩（100% 融化）、8 次重击（50% 期望融化）与终结重击计算，30 条词条下玛薇卡循环伤害 4,876,227，20 秒分母对应本人 DPS 243,811.4（35 条升至 262,290.9，+7.58%）。循环延至 22 秒则直降 9.09%，不能把角色站场时间当作全队循环分母。' }
    ],
    tables: [
      {
        summary: '查看 10,000 路径小毕业（25 条）vs 大毕业（35 条）耗时（天）',
        headers: ['口径', '小毕业 25 条', '大毕业 35 条'],
        rows: [
          ['圣遗物单独刷取期望', '23.93', '202.92'],
          ['单独刷取 P50 / P90', '22 / 40', '186 / 341'],
          ['培养与圣遗物联合期望', '72.54', '238.57'],
          ['联合 P50 / P90 / P95', '71 / 99 / 106', '221 / 377 / 430']
        ]
      },
      {
        summary: '查看玛薇卡 30 条基准（243,811.4 DPS）单因素敏感性',
        headers: ['改变项', 'DPS / 秒', '相对基准'],
        rows: [
          ['循环 18 秒', '270,901.5', '+11.11%'],
          ['循环 22 秒', '221,646.7', '−9.09%'],
          ['重击融化 25% / 75%', '202,294.8 / 285,327.9', '±17.03%'],
          ['战意 150', '219,595.8', '−9.93%'],
          ['重击 7 次', '226,286.6', '−7.19%']
        ]
      }
    ],
    docUrl: 'docs/genshin.md',
    sheetUrl: 'docs/genshin.xlsx'
  },
  {
    id: 'nte', slotCode: '04', categories: ['economy'], categoryLabel: '经济与养成',
    evidenceBadge: '5 版本三档预算 · Excel',
    scope: '国服 1.0–1.4 公开与社区预估 · 附 Excel',
    game: '《异环》 · 国服 1.0–1.4', status: 'published',
    title: '卡池结束前，能攒够多少抽？',
    summary: '把环石和不同用途的券分开记账。按 1.4 社区预算，零氪总量折合 108.8125 抽，月卡加通行证达 140.6875 抽，能在上半卡池用掉多少？',
    tags: ['资源投放', '领取时间', '版本预算'],
    outline: ['先分清能用在哪个池', '把日常与一次性奖励拆开', '总量不变，提前发放会怎样？'],
    kpis: [
      ['1.4 零氪预算', '108.81 抽'],
      ['1.4 月卡＋通行证', '140.69 抽'],
      ['前移 680 石＋4 券', '+8.25 抽']
    ],
    sections: [
      { heading: '先分清能用在哪个池', body: '按 1.4 的社区预估，12,610 环石加 30 张限定券，若全部领齐且不挪作他用，可立即整抽 108 次，余 130 环石（108.8125 等价抽）。常驻券和武器券不能填补限定角色池的缺口。' },
      { heading: '把日常与一次性奖励拆开', body: '42 天日常共 2,520 环石，连续领月卡另增 3,780 环石（23.625 抽）。其余免费环石中包括 2,280 枚长期噗卡奖励。活动日期和领取进度没有确认前，不把版本总额平摊到每天。' },
      { heading: '总量不变，提前发放会怎样？', body: '假设把 680 环石与 4 张限定券从截止后移到截止前，上半预算便增加 8.25 等价抽。还要看后半参与率和跨版本结余，才能判断提前发放的代价。原表含预估值，不能视为官方实发。' }
    ],
    tables: [
      {
        summary: '查看国服 1.0–1.4 三类玩家版本预算（限定等价抽）',
        headers: ['版本', '零氪', '月卡', '月卡＋普通通行证'],
        rows: [
          ['1.0（35 天）', '214.2813', '233.9688', '242.2188'],
          ['1.1（35 天）', '82.0000', '101.6875', '109.9375'],
          ['1.2（42 天）', '86.4375', '110.0625', '118.3125'],
          ['1.3（42 天）', '83.5313', '107.1563', '115.4063'],
          ['1.4（42 天）', '108.8125', '132.4375', '140.6875']
        ]
      }
    ],
    docUrl: 'docs/nte.md',
    sheetUrl: 'docs/nte.xlsx'
  },
  {
    id: 'apex-map', slotCode: '05', categories: ['system'], categoryLabel: '系统与循环',
    evidenceBadge: '8 组路径沙盘 · CSV',
    scope: 'S29–S30 排位 · World\'s Edge · 附 CSV',
    game: '《Apex 英雄》 · 地图与英雄', status: 'published',
    title: '同一段转点，掩体能替你挡多少伤害？',
    summary: '把世界尽头的路线拆成路程、暴露时间和撤离机会，通过 8 组路线暴露沙盘量化掩体收益，再看侦查、补给与架设英雄如何改变交火。',
    tags: ['地图设计', '枪线暴露', '英雄协同'],
    outline: ['把路程换成暴露时间', '连接变多，谁能先开火？', '把英雄放回交战阶段'],
    kpis: [
      ['掩体降暴露 40%→20%', '承伤 128 → 64'],
      ['路线沙盘对照', '8 组情景'],
      ['英雄协同拆解', '5 类职能']
    ],
    sections: [
      { heading: '把路程换成暴露时间', body: '一段 24 米的路，以每秒 6 米移动需要 4 秒。暴露比例从 40% 降到 20%，敌人能持续开火的时间由 1.6 秒缩到 0.8 秒。假设有效火力为每秒 80 点，潜在承伤由 128 降到 64。这是路线沙盘的假设值，说明掩体收益常大于单纯缩短几米路程。' },
      { heading: '连接变多，谁能先开火？', body: '新增隧道或滑索可能缩短路程，同时把出口暴露给另一队。逐条记录起终点、高差、可用掩体、枪线与能否原路撤离，才能比较两条路线的风险与第三方到达间隔。' },
      { heading: '把英雄放回交战阶段', body: '寻血猎犬的侦查影响接近时机，罗芭改变补给成本，兰伯特能在部分位置临时构筑掩体。测试时固定入口、移动方式和敌方朝向，再对照暴露秒数、撤离成功率和第三方抵达时间。' }
    ],
    tables: [
      {
        summary: '查看 8 组地图路线暴露沙盘对照（apex-map.csv）',
        headers: ['路程', '移速', '暴露', '来袭 DPS', '暴露秒', '潜在承伤'],
        rows: [
          ['24 m', '6.0 m/s', '40%', '80', '1.60 s', '128.0'],
          ['24 m', '6.0 m/s', '20%', '80', '0.80 s', '64.0'],
          ['12 m', '5.0 / 6.5', '40%', '180', '0.96 / 0.74 s', '172.8 / 132.9'],
          ['24 m', '5.0 / 6.5', '40%', '180', '1.92 / 1.48 s', '345.6 / 265.8'],
          ['36 m', '5.0 / 6.5', '40%', '180', '2.88 / 2.22 s', '518.4 / 398.8']
        ]
      }
    ],
    docUrl: 'docs/apex-map.md',
    sheetUrl: 'docs/apex-map.csv'
  },
  {
    id: 'cities-growth', slotCode: '06', categories: ['economy'], categoryLabel: '经济与养成',
    evidenceBadge: '9 表动态模型 · Excel',
    scope: '百万人口多目标稳态自建模型 · 附 Excel',
    game: '《城市：天际线 II》 · 动态模型', status: 'published',
    title: '一座百万人口的城市，怎样维持平衡？',
    summary: '让住房、交通、企业和财政在同一张表里逐期更新。目标人口达标后，再检查城市能否承受下一次供需波动。',
    tags: ['动态模拟', '稳态', '多目标优化'],
    outline: ['多盖 5% 的房，空置率是多少？', '住房与交通怎样传到下一期？', '同一人口目标下比较多组方案'],
    kpis: [
      ['基准末期人口', '999,979 人'],
      ['住房负担 / 财政余额', '27.11% / 19.24%'],
      ['道路 V/C / 公交负载', '0.65 / 0.75']
    ],
    sections: [
      { heading: '多盖 5% 的房，空置率是多少？', body: '家庭规模取 1.9 人，100 万人约需 526,316 户住房。留出 5% 缓冲，目标库存约 552,632 套。空置率的分母是全部住房，所以是 0.05 ÷ 1.05 ≈ 4.76%。' },
      { heading: '住房与交通怎样传到下一期？', body: '空置偏低会推高租金，住房负担增加会影响迁入和企业利润。高峰车公里数除以道路容量得到 V/C。拥堵会影响方式选择，企业扩张又改变岗位和税基，下一期能修多少路还要看财政。' },
      { heading: '同一人口目标下比较多组方案', body: '基准模拟末期约 999,979 人，住房负担率约 27.11%，失业率约 1.04%，道路 V/C 约 0.65，公交负载约 0.75，财政余额率约 19.24%。按模型目标筛选后，再比较土地、交通和财政的取舍。数据来自自建模型，不能当作游戏存档实测。' },
      { heading: '如何复算', body: '先在表 01 与 03 核对人口、家庭规模和动态参数。表 02 按 x = ln(P/5万) ÷ ln(100万/5万) 和 S = 3x² − 2x³ 插值得到各阶段供给目标。表 04 执行动态更新，表 05 对照稳态阈值。表 06 至 09 给出候选方案和多目标权衡。' }
    ],
    tables: [
      {
        summary: '查看 5 项核心反馈关系定义与多目标折中区间',
        headers: ['指标', '核心定义', '反馈方向'],
        rows: [
          ['租金指数', 'R(t+1) = R(t)·exp[η(目标空置−实际空置)−k·ln R(t)]', '供不应求上涨，均值回归抑制持续偏离'],
          ['目标岗位', '劳动力 × (1 − 目标失业率) / (1 − 目标空缺率)', '由劳动力与企业扩张共同决定'],
          ['道路负荷 V/C', '高峰车公里 / (路网长度 × 单位容量)', '影响出行方式选择与企业利润'],
          ['公交负载', '高峰公交出行量 / 公交运力', '用于动态调整运力供给'],
          ['多目标折中区', '住房缓冲 4%–5% · 低密 8%–10% · 道路 1.0–1.1×', '服务预算 0.9–1.0× 基准']
        ]
      }
    ],
    relatedWorks: [{ id: 'economy', label: '对比自研：世界根权限 宏观传导' }],
    docUrl: 'docs/cities-growth.md',
    sheetUrl: 'docs/cities-growth.xlsx'
  },
  {
    id: 'apex-ttk', slotCode: '07', categories: ['combat'], categoryLabel: '战斗数值',
    evidenceBadge: '29 枪 / 348 情景 · Excel',
    scope: 'S29–S30 离散 TTK 与换弹阈值 · 附 Excel',
    game: '《Apex 英雄》 · S29–S30 枪械', status: 'published',
    title: '多一发子弹，能改变多少次交火？',
    summary: 'R-301 从 31 发扩到 32 发，满命中的击倒时间保持不变。但在 50% 命中率下，一匣击倒的概率从 50% 升到约 57%。',
    tags: ['TTK', '命中率', '换弹阈值'],
    outline: ['把射速换成逐发时间', '计算一匣击倒的概率', '对比 S29 与 S30 六把代表武器'],
    kpis: [
      ['R-301 扩 1 发', '一匣概率 +7.00%'],
      ['G7 S30 期望 TTK', '+26.06%'],
      ['30-30 S30 期望 TTK', '−24.32%']
    ],
    sections: [
      { heading: '从第 16 发算起', body: '固定目标为 200 点生命，身体伤害 13，射速每分钟 810 发。15 发只打出 195 点伤害，第 16 发才能击倒。第一发在第 0 秒射出，满命中耗时为 15 × 60 ÷ 810，约 1.111 秒。若其中 100 点是护盾，第 8 发就能破盾，队友此时已经有机会前压。' },
      { heading: '换弹会放大命中率的差距', body: '设每发独立命中，弹匣容量 31，换弹耗时 3.2 秒。命中率 80% 时，平均要射 20 发，一匣击倒概率为 99.9912%，期望用时 1.408 秒。命中率降到 50% 时，平均要射 32 发，一半交火需要换弹，期望用时升到 3.859 秒。' },
      { heading: '把弹匣加一发', body: '在 50% 命中率下，改动只挽回一种情况，即前 31 发恰好命中 15 次，第 32 发命中。增加的概率约为 6.9975 个百分点。如果换弹时长从末发计到下一匣首发，计算时要扣除被替代的一个射击间隔。' },
      { heading: '把结果放回地图与研究边界', body: '表中 348 组情景来自 29 把枪、两个版本和六种命中率，部分参数沿用历史表。扩容和地图距离是对照假设，不能据此推算全服胜率。' }
    ],
    tables: [
      {
        summary: '查看 S29 vs S30 六把代表武器期望 TTK 对比（200 HP，p=0.8）',
        headers: ['代表武器', 'S29 (s)', 'S30 (s)', '变化'],
        rows: [
          ['R-99', '1.064', '1.152', '+8.25%'],
          ['Alternator', '1.275', '1.400', '+9.81%'],
          ['RE-45', '1.306', '1.425', '+9.09%'],
          ['G7', '1.500', '1.891', '+26.06%'],
          ['Hemlok', '1.494', '1.494', '此条件不变'],
          ['30-30', '2.284', '1.728', '−24.32%']
        ]
      }
    ],
    docUrl: 'docs/apex-ttk.md',
    sheetUrl: 'docs/apex-ttk.xlsx'
  },
  {
    id: 'cities-economy', slotCode: '08', categories: ['economy'], categoryLabel: '经济与养成',
    evidenceBadge: '13 笔资金守恒 · Excel',
    scope: 'Economy 2.0 / 1.6.2f1 现金流模型 · 附 Excel',
    game: '《城市：天际线 II》 · Economy 2.0', status: 'published',
    title: '工资没变，家庭结余为什么少了近一半？',
    summary: '先把租金从 3,000 调到 4,000，再把税率从 12% 调到 16%。家庭每期结余从 3,100 降至 1,700，两个变化的影响可以分别计算。',
    tags: ['现金流', '税率', '反馈延迟'],
    outline: ['追踪 13 笔交易的付款方与收款方', '拆开租金和税率的影响', '区分当期收入与长期税基'],
    kpis: [
      ['五主体全边界净变动', '0（严格守恒）'],
      ['涨租＋加税结余', '3,100 → 1,700'],
      ['相对基准降幅', '−45.16%']
    ],
    sections: [
      { heading: '先找钱去了哪里', body: '家庭从企业领取工资，又把一部分钱付给商店、房东和城市。把每一笔交易分别记到付款方和收款方，才能区分本地流转与跨城支出。家庭少花的钱，可能正是企业少收的销售额。' },
      { heading: '用 13 笔交易核对账目', body: '在多主体情景中，企业净流出 8,000，家庭净流入 23,000，城市净流出 10,000，外部投资者净流入 37,000，外部经济净流出 42,000。五项相加为零。只看本地三个账户会多出 5,000，差额来自跨城结算。' },
      { heading: '单独看一个家庭', body: '换到单户情景。每期工资 10,000，服务费 1,200，必要消费 1,500。扣掉 12% 的税和 3,000 租金，剩下 3,100。只涨租金，剩 2,100。再上调四个百分点的税率，剩 1,700。与基准相比下降 45.16%。' },
      { heading: '下一期再看什么与边界', body: '税率上升立即影响账面结余，消费缩减可能过几期才传到企业销售、招聘和税基。表格中的两组输入用于演示记账与敏感性分析，没有取自某一份游戏存档，不能给出所有城市通用的最优税率。' }
    ],
    tables: [
      {
        summary: '查看税率 × 租金 3×3 家庭结余矩阵（工资 10,000）',
        headers: ['税率', '租金 2,000', '租金 3,000', '租金 4,000'],
        rows: [
          ['8%', '4,500', '3,500', '2,500'],
          ['12%（基准）', '4,100', '3,100', '2,100'],
          ['16%', '3,700', '2,700', '1,700']
        ]
      }
    ],
    relatedWorks: [{ id: 'economy', label: '对比自研：世界根权限 经济模型' }],
    docUrl: 'docs/cities-economy.md',
    sheetUrl: 'docs/cities-economy.xlsx'
  },
  {
    id: 'six-paths', slotCode: '09', categories: ['own'], categoryLabel: '自研复盘',
    evidenceBadge: '708 次受控运行 · Excel',
    scope: '2026-10-24 · 自研 Godot 0.12.1 · 附 Excel',
    game: '《六道镇灵录》 · Godot 0.12.1', status: 'published',
    title: '让玩家自己画路，怎样避免只剩长 S？',
    summary: '校验 18 塔 / 144 分支状态与 1,001 生成项，完成 708 次隔离副本受控运行。固定 600 金和 74 石，第 3 波短线最快，第 4 波却只有密 S 守住了。',
    tags: ['自研复盘', '路线设计', '708次实验'],
    outline: ['从击杀需要的攻击次数反推覆盖时间', '708 次受控运行与 4 路线固定预算对照', '提高一波压力，重新检验反 S 边界'],
    kpis: [
      ['隔离受控运行', '708 次'],
      ['配置规模校验', '18 塔 / 144 分支'],
      ['第 4 波密 S 击杀', '106 / 110（余 8 血）']
    ],
    sections: [
      { heading: '为什么直道加伤也会奖励长 S', body: '在这款自研塔防里，玩家亲手画出敌人的行进路线。长 S 有多段直道，还能反复经过同一座塔的射程，部分技能按敌人已走格数结算伤害。直接增加直道收益，长 S 也能多次拿到奖励。' },
      { heading: '先看少打一次需要什么', body: '假设敌人有 100 点生命，攻击间隔 0.8 秒。单击 18 点要打六次，单击 20 点只需五次。首击立即发生时，理想覆盖时间从 4 秒缩短到 3.2 秒。全项目 18 座塔、144 种等级分支状态与 1,001 条生成项均已通过脚本重新求和校验。' },
      { heading: '708 次运行与相同预算排四条路线', body: '在 2026-10-24 的 708 次隔离受控运行中，单塔飞剑改参数仍难单靠直道逆转长 S。进一步在 3 × 3 占地、600 金和 74 石下用贪心搜索选位，短线、U 线和宽 S 建四座三级塔，密 S 只能放一座五级塔；第 3 波均守住，耗时依次为 32.47、33.77、82.33、40.10 秒。' },
      { heading: '把敌人换成第四波与下一轮实验', body: '核心初始生命为 20。第 4 波前三种路线全部失败，密 S 击杀 110 个敌人中的 106 个，核心剩 8 点，30/60 帧步长复核方向一致。我负责战斗、资源、路线与成长规则，AI 辅助编程；下一轮固定地图与搜索预算，逐项拆测占地、转向与走格收益。' }
    ],
    tables: [
      {
        summary: '查看 708 次实验中的 6 种飞剑参数 × 3 路线击杀数（第 3 波 90 怪）',
        headers: ['飞剑方案', '短线', 'U 线', '长 S'],
        rows: [
          ['原参数', '8', '14', '52'],
          ['零转向、强化数值', '15', '27', '44'],
          ['最长直段、射程 6', '23', '35', '60'],
          ['最长直段、射程 8', '1', '19', '0'],
          ['直段爆发', '10', '32', '8'],
          ['短程高速', '22', '30', '90']
        ]
      }
    ],
    relatedWorks: [{ id: 'sigil', label: '同引擎自研：符码' }],
    docUrl: 'docs/six-paths.md',
    sheetUrl: 'docs/six-paths.xlsx'
  },
  {
    id: 'gamejam', slotCode: '10', categories: ['system', 'own'], categoryLabel: '自研复盘 · 系统',
    evidenceBadge: '60,000 次抽卡模拟 · Excel',
    scope: '自研 GameJam 技能表 V0.2（60 张卡）· 附 Excel',
    game: 'GameJam 动作卡牌 · 技能表 V0.2', status: 'published',
    title: '99.2% 能看到相关牌，为什么还是凑不齐？',
    summary: '负责 60 张卡与 6 种融合的 V0.2 数值配表。相关牌容易出现，指定两张核心却要分两次买；固定选牌策略下，前三次奖励买齐 S07 与 S08 的精确概率只有 22.071%。',
    tags: ['自研复盘', '加权抽取', '状态转移'],
    outline: ['辨认组合带来的收益和代价', '分别计算看到、买到和凑齐', '用 60,000 次模拟检验精确状态转移'],
    kpis: [
      ['3 展 vs 5 展 3 次买齐', '9.473% vs 22.071%'],
      ['60,000 次模拟误差', '0.058 个百分点'],
      ['V0.2 配表规模', '4 攻 + 36 辅 + 20 混']
    ],
    sections: [
      { heading: '先让组合改变打法', body: 'V0.2 配置了 4 张攻击牌、36 张辅助牌和 20 张混沌牌。以余留法阵 S13 为例，每 0.5 秒跳 2 点伤害，四跳合计 8 点。搭配 C12 后变为两个独立子阵，全部命中只打 8 × 0.45 × 2 = 7.2 点。多出来的法阵实例能触发共振，玩家用一部分直接伤害换取联动机会。' },
      { heading: '99.2% 说的是哪件事', body: '卡池充足、三个候选位独立分池时，每格有 80% 概率进入相关池。至少出现一张相关牌的概率为 1 − 0.2³ = 99.2%。这只回答了能否看见同类牌，还没有指定卡牌编号。' },
      { heading: '看见两张，也只能买一张', body: '固定已持有 A01 和 A02，普通牌全部启用，精神充足，只购买 S07 和 S08。缺失核心权重翻倍，每次最多刷新两格，保留已见目标。两张同时出现时优先购买权重较低的 S08。每次奖励只允许购买一张。' },
      { heading: '用四个状态记录进度与 6 万次模拟校验', body: '把持有状态分为一张没有、仅有 S07、仅有 S08、已经买齐。最多展示五张时，两次、三次、四次奖励内买齐的概率依次为 9.343%、22.071%、35.148%；若每次只展示三张，三次奖励内降到 9.473%。按相同策略模拟 60,000 次结果为 22.013%，与精确解仅差 0.058 个百分点。' }
    ],
    tables: [
      {
        summary: '查看最大展示 3 张 vs 5 张的核心牌（S07+S08）买齐概率',
        headers: ['最大展示', '单界面双见', '2 次购齐', '3 次购齐', '4 次购齐'],
        rows: [
          ['3 张（无刷新）', '1.291%', '3.646%', '9.473%', '16.472%'],
          ['5 张（含 2 次刷新）', '4.146%', '9.343%', '22.071%', '35.148%']
        ]
      }
    ],
    relatedWorks: [{ id: 'tarot', label: '对比自研：黄金黎明牌阵构筑' }],
    docUrl: 'docs/gamejam.md',
    sheetUrl: 'docs/gamejam.xlsx'
  }
];

const find = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const el = id => document.getElementById(id);
const items = find('#items'), player = find('#player'), stage = find('#stage');
const entries = all('#items .entry'), search = find('#q');
const catalog = new Map(entries.filter(c => !c.dataset.status).map(card => [card.dataset.id, card]));
let filter = 'major', mode = 'grid', selected = '', noteTimer, lastAnchor;
const native = ['sigil', 'tarot'];

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const isReduced = () => root.classList.contains('motionOff');

function render(animate = false) {
  const q = search.value.trim().toLowerCase();
  let count = 0;
  for (const card of entries) {
    card.hidden = card.dataset.kind !== filter ||
      !(card.innerTextForSearch ??= (card.dataset.id + ' ' + card.textContent).toLowerCase()).includes(q);
    if (!card.hidden) count++;
  }
  items.className = mode + (filter === 'mini' ? ' filtered' : '');
  find('#empty').hidden = count > 0;
  const sc = el('shelfCount');
  if (sc) sc.textContent = '显示 ' + n2(count) + ' 款';
  all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === filter));
  all('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === mode));
  if (animate && !isReduced()) {
    items.getAnimations().forEach(a => a.cancel());
    items.animate(
      [{ opacity: .48, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
      { duration: 160, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }
}
all('[data-filter]').forEach(b => b.onclick = () => {
  if (filter === b.dataset.filter) return;
  filter = b.dataset.filter;
  playSfx('switch');
  render(true);
});
all('[data-view]').forEach(b => b.onclick = () => {
  if (mode === b.dataset.view) return;
  mode = b.dataset.view;
  playSfx('switch');
  render(true);
});
search.oninput = () => render(false);
find('#empty button').onclick = () => { search.value = ''; render(true); };

// A single catalog drives the archive, gallery and direct game links.
if (matchMedia('(pointer:coarse)').matches) find('nav .xhs').href = 'https://xhslink.cn/o/6fejQWcufd5';

// Subject position (%), and image width in reel widths (desktop / compact).
const filmArt = {
  sigil:   [46, 38, 1.04, .98],
  tarot:   [75, 32, 2.08, 1.68],
  economy: [51, 43, 1.18, 1.09],
  club:    [61, 38, 1.02, .99],
  night:   [50, 49, .91, .82],
  popcorn: [49, 47, .94, .88],
  tide:    [50, 50, .86, .79],
  store:   [50, 49, .86, .78],
  forge:   [50, 47, .9, .79],
  inn:     [76, 55, 1.51, 1.43],
  problab: [74, 52, 1.46, 1.41],
  erase:   [51, 44, .95, .88]
};
const details = {
  sigil:   ['SIGIL', '#19dacf', '法术构筑', '键盘 / 鼠标', 81],
  tarot:   ['GOLDEN DAWN', '#f2c376', '塔罗构筑', '键盘 / 鼠标', 77],
  economy: ['ROOT://WORLD', '#3ce6cf', '经济策略', '开发中', 49],
  club:    ['RECESS CLUB', '#ffae63', '逻辑推理', '触屏 / 鼠标', 73],
  night:   ['NIGHT SHIFT', '#f9ab46', '模拟经营', '触屏 / 鼠标', 86],
  popcorn: ['POPCORN', '#ffca38', '增量休闲', '触屏 / 鼠标', 80],
  tide:    ['TIDAL BALANCE', '#81d5e9', '物理解谜', '触屏 / 鼠标', 76],
  store:   ['OPEN SHOP', '#8ae5ae', '空间规划', '触屏 / 鼠标', 80],
  forge:   ['FORGE', '#ff843f', '武器锻造', '触屏 / 鼠标', 80],
  inn:     ['SNOW INN', '#afcfff', '模拟经营', '触屏 / 鼠标', 80],
  problab: ['PROBABILITY LAB', '#bd9bff', '互动数学', '触屏 / 鼠标', 82],
  erase:   ['ERASE IT ALL', '#ff6265', '增量休闲', '触屏 / 鼠标', 83]
};

// 每款作品的独立开发职责与数值/系统设计亮点（统一两段规格风格，均源自真实规格）
const designHighlights = {
  sigil: [
    'Godot 独立开发（AI 辅助工程）：搭建法术节点拓扑构筑与六片地底区域推进系统。',
    '数值与魔力约束：代表链路「星潮·万剑归环」含 35 节点、34 连线、单次消耗 172 魔力，雷箭随目标数由 3 支扩展至 7 支。'
  ],
  tarot: [
    'Unity 独立开发（AI 辅助工程）：设计全量塔罗牌作用效果、牌阵连锁与烛火倒计时博弈。',
    '自动化分位数标定：预设五牌连锁结算达 14,426,930 分，通过自动化分布模拟确立各阶段通关分数基准。'
  ],
  economy: [
    'Unity 按周宏观模拟（AI 辅助工程）：当前版本含 176 个国家节点、995 条连接与 14 部门 72 项政策。',
    '滞后与跨国传导：以 6 周滞后为例每周消化目标差距的 25%；航道限流第 51 周能源指数升至 112.86，恢复后第 64 周回落至 103.26。'
  ],
  problab: [
    'H5 互动数学原型：设计 160 道反直觉概率实验题，覆盖条件概率、期望陷阱与随机收敛。'
  ],
  club: [
    'H5 逻辑推理原型（AI 辅助工程）：围绕多角色证词交叉约束构建反证排错与谎言锁定机制。'
  ],
  night: [
    'H5 双循环经营原型（AI 辅助工程）：耦合白天备餐现金流与夜间防线预算的跨期资源分配。'
  ],
  store: [
    'H5 空间规划原型（AI 辅助工程）：以货架坪效与顾客通道连通性的拓扑权衡为核心解谜循环。'
  ],
  tide: [
    'H5 物理消除原型（AI 辅助工程）：将方块消行收益与实时杠杆力矩平衡耦合为双重约束决策。'
  ],
  forge: [
    'H5 节奏锻造原型（AI 辅助工程）：将落锤时机判定精度直接映射为连击品质倍率与武器属性成长。'
  ],
  inn: [
    'H5 模拟经营原型（AI 辅助工程）：围绕温泉设施建设顺序、客流接待瓶颈与资金滚雪球设计成长节奏。'
  ],
  popcorn: [
    'H5 增量休闲原型（AI 辅助工程）：结合滑锅热力反馈与密集前期倍率节点构建递增曲线。'
  ],
  erase: [
    'H5 尺度增量原型（AI 辅助工程）：将增量数值膨胀与物体空间尺阶跃迁绑定，持续刷新清空目标。'
  ]
};
const buildSizes = { sigil: '149 MB', tarot: '103 MB' };

// 游戏档案。B 站视频只保留公开 BV 号，实机章节跳转直接控制本地 <video>。
const gameDossiers = {
  sigil: {
    videoSrc: 'sigil-preview.mp4',
    bilibiliBvid: 'BV17Z24z3ECu',
    videoNote: '35 节点构筑与实战',
    videoChapters: [
      [12, '00:12 自由工坊'],
      [187, '03:07 35 节点试射'],
      [219, '03:39 六场首领战']
    ],
    relatedReports: [
      ['zzz-damage', '伤害乘区推导'],
      ['six-paths', '六道镇灵录（Godot 受控实验）']
    ],
    coreLoop: ['探索六片地底区域', '收集法术节点', '串联构筑链路', '权衡法力释放', '击败 Boss 解锁上限'],
    features: [
      ['法术节点拓扑构筑', '核心机制', '将收集到的基础法术与修饰节点自由串联成链路；同一组节点交换拓扑顺序会直接改变弹道形态与触发时序。代表构筑「星潮·万剑归环」包含 35 个节点与 34 条连线，随目标数量变化动态派生 3 至 7 支雷箭。'],
      ['伤害与法力数值体系', '数值体系', '独立搭建法术伤害倍率、单次蓝耗与续航回复模型。高倍率长链路对应更高蓝耗（如 35 节点满链单次耗魔 172）与前摇代价，迫使玩家在高频清杂、单点爆发与持续循环间做清晰取舍。'],
      ['六片地下区域推进', '关卡结构', '全作规划六片机制各异的地下区域，随着探索深入逐步引入地形阻隔、敌人组合与高阶修饰节点，驱动玩家根据战况持续迭代法术链路而非一套打通。'],
      ['首领战与构筑检验', '战斗节奏', '六场区域 Boss 战承担阶段性构筑检验：面对高速移动目标与弹幕压迫时，飞剑转向效率、火阵落点与蓝量容错会直接暴露构筑的真实实战 DPS。'],
      ['Godot Web 独立交付', '工程落地', '本人主导全部法术规则、节点编辑器交互与数值框架，AI 协同完成 Godot 工程与 Web 打包适配，支持浏览器直接键鼠试玩与 5 分钟实机对照。']
    ],
    tips: [
      ['00:12 · 自由工坊', '构筑', '从霜华阵开始，先让八枚冰剑绕身，再接入追踪节点。试着交换两段轨迹的顺序。'],
      ['03:07 · 完整试射', '消耗', '「星潮·万剑归环」由 35 个节点、34 条连线组成，每次消耗 172 魔力。改变靶子数量，观察雷箭如何从 3 支增加到 7 支。'],
      ['03:39 · 首领战', '观察', '六段战斗分别录制，使用同一套法术。留意面对移动目标时，飞剑转向和火阵落点如何影响命中。']
    ]
  },
  tarot: {
    videoSrc: 'tarot-preview.mp4',
    bilibiliBvid: 'BV1qf24z6EbF',
    videoNote: '五张牌的连锁结算',
    videoChapters: [
      [36, '00:36 五牌连锁结算'],
      [132, '02:12 命运与商店']
    ],
    relatedReports: [
      ['gamejam', '动作卡牌构筑概率模拟']
    ],
    coreLoop: ['翻开未知塔罗', '识别牌面作用', '组建联动牌阵', '权衡烛火余量', '冲刺目标通关分'],
    features: [
      ['塔罗翻转与牌阵连锁', '核心机制', '围绕翻转未知牌面与牌位顺序排布展开，玩家依据已翻信息推演期望收益，把单卡得分串联成指数级连携——实机预设五牌牌局按星币十、圣杯回响与高塔顺序可结算至 14,426,930 分。'],
      ['全量卡牌作用与权重', '数值设计', '独立设计每张塔罗牌的作用数值与权重定位，明确拆分基础分核心、倍率放大器与风险对冲牌三类职能，并通过位置/翻转触发顺序制造结算差异。'],
      ['烛火熄灭风险博弈', '策略张力', '引入持续衰减的烛火倒计时约束：继续翻牌或刷新货架有机会搏出更高倍率，但也承担烛火耗尽前功尽弃的风险，在“贪上限”与“稳过关”之间制造清晰决策张力。'],
      ['自动测试标定通关分', '数值验证', '拒绝拍脑袋定门槛——编写自动化测试脚本模拟大量牌阵组合与得分分布，依据分位数曲线确立各阶段通关分数基准，同时校验异常高分与卡手边界。'],
      ['Unity WebGL 落地', '工程交付', '在 Unity 下完成牌桌交互、信物商店与双人对决机制（AI 协同工程），导出 WebGL 网页试玩版并附带五分钟实机与牌桌图集。']
    ],
    tips: [
      ['00:36 · 五张牌', '结算', '从星币十开始，留意圣杯回响和高塔触发的先后顺序。预设牌局最终结算为 14,426,930 分。'],
      ['翻转与换位', '比较', '记住当前预估分，试着翻转一张牌。再撤回一张换到别处，看看两种操作怎样影响结果。'],
      ['02:12 · 命运与商店', '取舍', '先看牌库与信物，再决定是刷新货架，还是买下能补足牌阵的大牌。']
    ]
  },
  economy: {
    videoSrc: 'economy-preview.mp4',
    bilibiliBvid: 'BV1Zf24z6EpL',
    videoNote: '贸易与能源传导',
    videoChapters: [
      [0, '00:00 航道与能源'],
      [55, '00:55 贸易与货币滞后'],
      [195, '03:15 切换剧本']
    ],
    relatedReports: [
      ['cities-growth', '百万人口动态模型'],
      ['cities-economy', '主体现金流与反馈']
    ],
    coreLoop: ['选择历史/架空剧本', '调整一国核心政策', '触发跨国贸易传导', '观测区域格局演化', '动态修正战略路线'],
    features: [
      ['单国政策与全球传导', '核心机制', '围绕 176 个国家节点、995 条连接与 14 个部门 72 项政策展开：调整单一国家的关税、利率或航道策略后，冲击会沿国际贸易网络扩散并触发多国连锁反应。'],
      ['贸易伙伴之间的反馈', '跨国传导', '模型以 2.2% 为增长基准，将贸易伙伴偏离基准的部分按连接权重和 0.09 系数传入本地；伙伴通胀超过 4% 时，超出部分按权重和 0.04 系数传导，不同线路抵达强度差异清晰可测。'],
      ['五个剧本的不同起点', '剧本选择', '可以从第三方视角调节贸易开放度，在双边剧本中推进经济整合，或进入百年沙盒观察长周期演变。切换剧本会重置世界状态，便于做同起点政策对照。'],
      ['世界地图态势可视化', '信息表达', '针对宏观策略信息密度高的痛点，把航道开放度、能源价格与供应链压力直接映射为地图区域态势与曲线信号，降低宏观数据读图成本。'],
      ['政策如何逐周传到能源价格', '经济模型', '每周政策实际值向目标移动比例为 1.5 ÷ 滞后周数（限制在 3%–85%）。航道受阻后通行指数每周吸收差距的 25%，能源与粮食价格各自调整 14%；同起点第 51 周限流组能源指数达 112.86（对照组 100），恢复通行后第 64 周回落至 103.26。']
    ],
    tips: [
      ['00:00 · 航道与能源', '对照', '两组游戏模拟从同一状态开始。比较限制与恢复通行后，航道开放度、能源价格和供应链压力分别用多久回到原来的水平。'],
      ['00:55 · 贸易与货币', '滞后', '把进口关税目标调到 29%，再把另一个节点的基准利率调到 0.5%。留意目标值和实际生效值之间的差距。'],
      ['03:15 · 切换剧本', '对照', '切换剧本会重置世界状态。比较政策前后的变化时，要在同一剧本里看相同的指标。']
    ]
  },
  problab: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['面对反直觉概率题', '凭直觉给出猜测', '动手运行模拟实验', '观察频率收敛真相', '解锁下一道怪奇谜题'],
    features: [
      ['160 道反直觉概率题库', '内容体量', '完整收录 160 道概率与随机现象实验题，涵盖条件概率、抽样偏差、停时问题与期望陷阱，逐题验证常见概率直觉误区。'],
      ['先猜后验的认知反转', '核心机制', '先要求玩家凭直觉下注，再通过可重复交互模拟跑出经验频率，利用直觉与理论值的落差制造清晰的机制理解瞬间。'],
      ['可视化频率收敛过程', '数学直觉', '将随机试验次数从少量拉大到高频样本，直观呈现样本波动如何逐步收敛至理论概率，把抽象分布转化为可感知的动态反馈。'],
      ['闯关式知识密度组织', '节奏结构', '按直觉难度梯度拆分 160 个轻量实验节点，单题闭环短促，同时保持严谨的条件边界说明（是否放回、条件是否更新、是否等可能）。'],
      ['数学背景 × 交互落地', '个人特色', '直接结合计算数学专业训练与前端原型能力，体现将复杂概率机制转化为玩家可交互规则的设计思路。']
    ],
    tips: [
      ['先猜一次', '直觉', '先写下自己觉得最可能的结果，再看模拟，保留一个能和结果对照的判断。'],
      ['增加次数', '实验', '先做少量试验，再把次数放大。留意频率的波动，不要只盯着最后一次。'],
      ['回看题目', '推理', '如果模拟和直觉差很多，检查抽取是否放回、条件是否变化、每个结果是否等可能。']
    ]
  },
  club: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['阅读案件背景', '采集同学证词', '比对时间线矛盾', '排除清白角色', '锁定真正说谎者'],
    features: [
      ['多角色证词交叉约束', '核心机制', '每起校园事件由多名同学提供局部证词，将时间、地点与人物关系交叉对齐后，隐藏的逻辑矛盾便成为唯一解的锚点。'],
      ['真假数量与反证排除', '解谜深度', '以纯逻辑约束为规则核心，玩家通过假设某人说谎并回代其余证词，检验是否满足题目给定的真话/假话数量条件。'],
      ['轻量校园叙事包装', '题材氛围', '用自然贴近日常的「课间推理社」语境降低逻辑题的抽象门槛，让规则约束藏在角色对话里。'],
      ['紧凑单局推理闭环', '关卡节奏', '控制单题信息熵与角色数量，几分钟即可完整走完读题、假设、反证与复核闭环。'],
      ['多端适配与测试发布', '工程交付', '独立开发 H5 版本并上架 TapTap 测试，桌面与触屏端均可快速点选标记证词。']
    ],
    tips: [
      ['拆开证词', '读题', '先把“谁说了什么”和“谁做了什么”分开记。证词只是线索，不能直接当作已知事实。'],
      ['尝试假设', '排除', '选一名同学，暂时假设他说了谎。把其他人的话逐条代入，看看哪里出现矛盾。'],
      ['提交之前', '复核', '按题目要求再数一遍真话与假话。遇到新的可行答案，回头找遗漏的限定条件。']
    ]
  },
  night: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['白天备餐补货', '高峰接待赚取营收', '黄昏采购防线道具', '夜间守住便利店门', '迎战更高强度循环'],
    features: [
      ['白天备餐与现金流效率', '经营阶段', '白天聚焦备料、出餐顺序与高峰订单响应，订单积压直接影响当期现金流上限，决定夜晚可用预算底座。'],
      ['夜间守门与防守转化', '防守阶段', '入夜后节奏切换，白天净收入必须即时转化为防线加固与应急消耗品，检验不同防线缺口的投入产出比。'],
      ['昼夜跨期资源博弈', '核心权衡', '白天投资扩产可以滚大后期收益，但会直接压缩当晚防守安全边际——本质上是短期存活与长期成长的跨期预算分配。'],
      ['逐日双轨压力曲线', '数值节奏', '随天数推进同步抬升白天客流复杂度与夜间威胁强度，倒逼玩家依据前一晚的失守位置动态调整资源配比。'],
      ['反差氛围与轻操作落地', '交互设计', '用“暮灯便利店”与“深夜守门”形成记忆反差，保持 H5 触屏/鼠标低门槛操作以便专注预算决策。']
    ],
    tips: [
      ['白天备餐', '经营', '先观察最容易积压的订单，把备料和出餐的顺序理清。'],
      ['天黑之前', '预算', '算一算白天剩下多少收入，再决定夜里能把多少钱花在防守上。'],
      ['夜间守门', '复盘', '记下第一处失守的位置。第二天先补这里，再考虑扩大经营。']
    ]
  },
  store: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['观察店铺空间', '划分货架与通道', '模拟顾客入店逛街', '定位拥堵瓶颈', '迭代最优动线方案'],
    features: [
      ['功能分区与动线约束', '核心机制', '在有限平面网格内排布入口、货架与结账区，同时兼顾商品陈列覆盖率与顾客通行的连通性。'],
      ['坪效与拥堵拓扑权衡', '策略深度', '货架过密会制造转角死角与客流卡顿，通道过宽又牺牲有效陈列面——本质是带连通约束的空间最优化谜题。'],
      ['客流轨迹可视化诊断', '反馈闭环', '顾客真实行走轨迹与停留热区直接暴露瓶颈转角，支持玩家控制变量微调单组货架并对比动线改善。'],
      ['无高压自主迭代节奏', '体验定位', '去掉焦虑倒计时，让玩家专注于反复微调货架朝向、通道宽度与收银出口的秩序优化。'],
      ['双端清晰网格交互', '工程交付', '网格分区直观清晰，桌面鼠标与手机触屏均可顺手摆放并即时回放客流表现。']
    ],
    tips: [
      ['从入口看', '动线', '把自己放在顾客的位置，从入口走到目标货架，再找到结账的方向。'],
      ['摆放货架', '空间', '两排货架之间留一条连续的通道，检查转角有没有被挡住。'],
      ['对比布局', '复盘', '先保留货架总量，只移动最拥挤处的一组，再对比顾客的行走路线。']
    ]
  },
  tide: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['观察天平倾角', '规划方块落点', '兼顾配重与凑行', '触发消行修正重心', '冲击更高生存轮次'],
    features: [
      ['方块消行与杠杆耦合', '核心机制', '把经典拼图消行放到实时倾斜的物理天平上：每块积木既是几何填充单元，也是在特定力臂上施加力矩的砝码。'],
      ['几何与力矩双重权衡', '策略深度', '为凑齐整行常需向边缘落子，但偏心力矩过大会瞬间压翻天平，迫使玩家同时评估行填充收益与左右配重安全余量。'],
      ['消行卸重极限拉回', '高光决策', '消行不仅计分，更会瞬间改变左右质量分布；在濒临倾覆时借关键消行卸去重端压力，创造强戏剧张力。'],
      ['极简规则长出策略纵深', '设计理念', '核心规则一句话即可理解，但随着方块形态随机序列与倾角累积，预留“救场平衡位”成为高分关键。'],
      ['直观物理状态反馈', '交互表现', '倾角趋势、重心偏移与消行反馈清晰可见，触屏与鼠标皆可精准落子。']
    ],
    tips: [
      ['观察倾斜', '重心', '落下方块之前，先看天平往哪边偏。把下一块放在较轻的一侧试试。'],
      ['消行之前', '预判', '消行也会改变左右配重。提前看一眼方块消失后，两边还剩下什么。'],
      ['留出余地', '规划', '在两侧都留一些能修正平衡的位置，给形状不理想的下一块留条退路。']
    ]
  },
  forge: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['起炉加热剑胚', '紧盯火候节奏槽', '把握时机精准落锤', '累积品质与属性', '铸成专属神兵'],
    features: [
      ['落锤时机判定映射数值', '核心机制', '把数值锻造转化为可交互的节奏区间判定：指示器进入目标区间时的落锤精度，直接换算为锻造品质增量。'],
      ['火候连击的风险收益', '数值张力', '连续命中高阶判定可叠加品质倍率，而贪节奏失误会拉低成品属性，让每一下落锤都附带明确收益与误差反馈。'],
      ['成品属性对比与成长', '驱动闭环', '每次锻造沉淀为具体武器数值与品级结果，鼓励玩家调整出手提前量并对比不同锻打节奏的稳定产出。'],
      ['短局紧凑的正反馈节奏', '视听反馈', '将单把武器打造压缩在数分钟内，通过火花、节奏槽与品级跃升提供干脆利落的打击确认。'],
      ['单点即玩轻量化设计', '交互交付', '单键/单点即可上手，兼顾节奏判定手感与装备养成主题，适合网页即开即玩。']
    ],
    tips: [
      ['第一次落锤', '时机', '先看一次指示器的移动节奏，等它靠近目标区再出手。'],
      ['连续锻打', '节奏', '观察每次落锤的反馈。若连续偏向同一边，下一锤稍微提前或延后。'],
      ['成品比较', '品质', '对比不同锻打节奏的成品，找到自己能稳定掌握的出手时机。']
    ]
  },
  inn: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['选址规划汤池客房', '迎接雪山旅客入住', '积累收益升级设施', '提升口碑与满意度', '建成理想冬日汤宿'],
    features: [
      ['雪山汤宿布局规划', '题材氛围', '围绕雪山脚下的冬日温泉旅馆展开，从基础客房与露天汤池起步，预留后续扩建所需的空间结构。'],
      ['客群需求与瓶颈诊断', '经营循环', '观察旅客抵达后的设施使用顺序与排队等待点，有针对性地安排单次扩建以提升接待吞吐与资金周转。'],
      ['低压力慢节奏成长曲线', '节奏定位', '刻意避开严苛失败惩罚与高压倒计时，让经营正反馈聚焦于设施升级对比与旅馆规模增长。'],
      ['可见的阶段性成长反馈', '数值表达', '每次设施投入都能直观反映在接待容量、旅客满意度与外观丰富度上，形成清晰投入回报感。'],
      ['双端轻量化点选交互', '工程交付', '布局与建造面板简洁克制，桌面与手机端均可顺畅体验完整经营循环。']
    ],
    tips: [
      ['开门迎客', '布局', '先看客房和温泉的相对位置，再规划后续扩建的空间。'],
      ['观察旅客', '需求', '客人抵达后，留意他们最先使用的设施和等待最久的地方。'],
      ['安排扩建', '投资', '一次扩建一种设施，比较扩建前后的接待情况，再决定下一笔预算。']
    ]
  },
  popcorn: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['滑动操控热锅', '触发玉米连环爆裂', '收集星海收益', '解锁效率与倍率升级', '迈向满屏爆裂奇观'],
    features: [
      ['滑锅热力即时反馈', '核心操作', '以「滑动热锅加热爆裂」构建极简跟手交互，短距离微调与大范围横扫呈现截然不同的连锁收益密度。'],
      ['高频连爆视觉正反馈', '表现设计', '将日常爆米花放大为“爆成一片星海”的夸张粒子演出，配合收益跳字强化操作即时爽感。'],
      ['增量升级倍率曲线', '数值节奏', '前期升级节点紧凑，玩家可逐项对比爆裂范围、单颗产出与连锁倍率在同路线下的边际收益。'],
      ['主动操作与效率衔接', '玩法延展', '保留手动滑锅寻找密集玉米区的操作价值，同时通过升级逐步抬高单轮产出天花板。'],
      ['竖屏单手 H5 休闲适配', '工程交付', '无需前置教学即可上手，兼顾桌面鼠标拖拽与移动端单手滑动体验。']
    ],
    tips: [
      ['滑动热锅', '操作', '先用短距离滑动熟悉热锅的范围，再尝试横跨整片玉米。'],
      ['连锁爆裂', '节奏', '对比零散玉米和密集区域的爆裂过程，观察收益数字变化。'],
      ['选择升级', '比较', '一次只换一项升级，用相近的路线再滑一轮，看看哪项更适合当前阶段。']
    ]
  },
  erase: {
    videoSrc: '', bilibiliBvid: '', videoNote: '',
    coreLoop: ['擦除第一张试卷', '积累擦除收益', '升级橡皮范围与效率', '突破场景尺阶上限', '一路擦掉整个世界'],
    features: [
      ['从试卷到世界的尺阶扩张', '题材创意', '以高共鸣的「擦掉一张试卷」起手，随数值成长不断突破目标尺阶，把升级驱动力转化为持续的场景惊喜。'],
      ['空间尺度与数值绑定', '增量核心', '将传统增量游戏的收益膨胀与擦除面积、目标量级深度绑定，跨入新场景后倒逼玩家重新规划范围与效率配比。'],
      ['大面积清空的解压反馈', '操作爽感', '升级后的橡皮一次扫过即可抹除大片区域，结合清晰进度推进制造强即时满足感。'],
      ['路线覆盖与效率对比', '策略微调', '对比小块点擦与整行连扫的覆盖效率，在进入更大尺度场景后优化手势移动路径。'],
      ['零门槛 H5 轻快交付', '工程体验', '交互直观跟手，桌面与移动端均可即点即玩，辨识度突出。']
    ],
    tips: [
      ['从试卷开始', '操作', '先擦掉一小块，再试着连续扫过一整行，比较覆盖范围。'],
      ['选择升级', '效率', '留意一轮能擦掉多大面积，再决定是扩大范围，还是提高擦除效率。'],
      ['进入新场景', '尺度', '场景变大后再看旧的擦除范围。试着找到覆盖新目标更快的移动路线。']
    ]
  }
};

let pool = entries, active = entries[0], toastTimer;
const iconOf = name => '<svg aria-hidden="true" class="ico"><use href="#i-' + name + '"/></svg>';
const hasIcon = id => ['club', 'night', 'popcorn', 'erase', 'store', 'forge', 'inn', 'tide'].includes(id);
const n2 = num => String(num).padStart(2, '0');
const textOf = (id, s) => { const node = el(id); if (node) node.textContent = s; };
const imageOf = card => card.querySelector('.poster img').getAttribute('src');
const titleOf = card => card.querySelector('h2').textContent;
const isPlainClick = e => e.button === 0 && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey;

function linked(a, source) {
  a.setAttribute('href', source.getAttribute('href'));
  if (source.target) { a.target = '_blank'; a.rel = 'noopener'; }
  else { a.removeAttribute('target'); a.removeAttribute('rel'); }
}
const badgeOf = card => {
  const key = card.dataset.id;
  return key === 'sigil' ? 'sigil-icon.webp?v=studio' : hasIcon(key) ? key + '.webp?v=studio' : imageOf(card);
};

function pausePreviewVideo() {
  const vid = find('#videoSlot video');
  if (vid && !vid.paused) {
    try { vid.pause(); } catch {}
  }
}

function strip() {
  const r = el('rail');
  r.replaceChildren(...pool.map(card => {
    const b = document.createElement('button'), pic = document.createElement('img');
    const key = card.dataset.id, title = titleOf(card);
    b.type = 'button';
    b.title = title;
    b.dataset.key = key;
    b.setAttribute('aria-label', '查看' + title);
    b.className = 'frame';
    pic.alt = '';
    pic.src = badgeOf(card);
    if (!hasIcon(key) && key !== 'sigil') pic.style.objectPosition = details[key][4] + '% 50%';
    if (card.dataset.kind === 'major') {
      const label = document.createElement('span');
      label.textContent = title;
      b.append(label);
    }
    b.append(pic);
    b.onclick = () => {
      if (active === card) return;
      const dir = pool.indexOf(card) >= pool.indexOf(active) ? 1 : -1;
      playSfx('switch');
      selectWork(card, true, dir);
    };
    b.addEventListener('focus', () => {
      if (b.matches(':focus-visible') && active !== card) {
        const dir = pool.indexOf(card) >= pool.indexOf(active) ? 1 : -1;
        selectWork(card, true, dir);
      }
    });
    return b;
  }));
  r.classList.toggle('short', pool.length < 5);
}

function centerRail(index, smooth) {
  const rail = el('rail'), b = rail.children[index];
  if (!b) return;
  const x = b.offsetLeft + (b.offsetWidth - rail.clientWidth) / 2;
  if (smooth && !isReduced()) rail.scrollTo({ left: x, behavior: 'smooth' });
  else rail.scrollLeft = x;
}

// 只在档案的第一页挂载媒体，离开时卸载，停止后台播放。
function renderPreview(card) {
  const slot = el('videoSlot'), external = el('videoSource'), chaptersNode = el('videoChapters');
  const id = card?.dataset.id;
  const data = gameDossiers[id];
  const visible = data && view === 'library' && activeDossierTab === 'video';
  if (visible && slot.dataset.game === id && slot.firstChild) return;
  const previousVideo = slot.querySelector('video');
  if (previousVideo) {
    previousVideo.pause();
    previousVideo.removeAttribute('src');
    previousVideo.load();
  }
  slot.replaceChildren();
  delete slot.dataset.game;
  external.hidden = true;
  external.removeAttribute('href');
  if (chaptersNode) {
    chaptersNode.replaceChildren();
    chaptersNode.hidden = true;
  }
  if (!visible) return;
  slot.dataset.game = id;
  const title = titleOf(card);
  const bvid = (data.bilibiliBvid || '').trim();
  const hasBili = /^BV[0-9a-zA-Z]{10}$/.test(bvid);
  if (hasBili) {
    external.href = 'https://www.bilibili.com/video/' + bvid + '/';
    external.setAttribute('aria-label', '在 B 站观看' + title + '五分钟实机演示');
    textOf('videoCaption', data.videoNote);
    external.hidden = false;
  }
  if (data.videoSrc) {
    const vid = document.createElement('video');
    vid.setAttribute('aria-label', title + ' · 五分钟实机演示');
    vid.controls = true;
    vid.playsInline = true;
    vid.preload = 'metadata';
    vid.poster = imageOf(card);
    // 只在创建播放器时设置。部分移动浏览器只允许硬件调音，避免突然大声播放。
    vid.volume = PORTFOLIO_CONFIG.previewVolume;
    if (vid.volume > PORTFOLIO_CONFIG.previewVolume + 0.001) vid.muted = true;
    vid.src = data.videoSrc;
    slot.append(vid);
    if (chaptersNode && data.videoChapters?.length) {
      chaptersNode.replaceChildren(...data.videoChapters.map(([sec, label]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chapterChip';
        btn.textContent = label;
        btn.onclick = () => {
          playSfx('switch');
          const seekAndPlay = () => {
            try { vid.currentTime = sec; } catch {}
            vid.play().catch(() => {});
          };
          if (vid.readyState >= 1) seekAndPlay();
          else {
            vid.addEventListener('loadedmetadata', seekAndPlay, { once: true });
            vid.load();
          }
        };
        return btn;
      }));
      chaptersNode.hidden = false;
    }
  } else if (hasBili) {
    const frame = document.createElement('iframe');
    frame.className = 'biliFrame';
    frame.title = title + ' · B 站实机演示';
    frame.src = 'https://player.bilibili.com/player.html?bvid=' + bvid + '&page=1&high_quality=1&danmaku=0&autoplay=0';
    frame.allowFullscreen = true;
    frame.allow = 'fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox');
    slot.append(frame);
  } else {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'coverPreview';
    button.setAttribute('aria-label', '放大查看' + title);
    const img = new Image();
    img.alt = title;
    img.src = imageOf(card);
    const mark = document.createElement('span');
    mark.innerHTML = iconOf('wide');
    button.append(img, mark);
    button.onclick = () => showPicture(card, 0, button);
    slot.append(button);
  }
}

function selectWork(card, animate = false, dir = 1) {
  if (!card) return;
  const id = card.dataset.id;
  const [word, accent, genre, control, focal] = details[id];
  const title = titleOf(card);
  const ix = pool.indexOf(card), home = el('home');
  const link = card.querySelector('.go');
  const changed = active !== card;
  if (animate && changed && !isReduced()) {
    const artNode = el('art'), dossierNode = find('.dossier');
    artNode.getAnimations().forEach(a => a.cancel());
    dossierNode.getAnimations().forEach(a => a.cancel());
    artNode.animate(
      [{ opacity: .38, transform: 'translateX(' + (dir * 2.5) + '%)' }, { opacity: 1, transform: 'none' }],
      { duration: 230, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
    dossierNode.animate(
      [{ opacity: .55, transform: 'translateX(' + (dir * 14) + 'px)' }, { opacity: 1, transform: 'none' }],
      { duration: 190, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }
  active = card;
  if (view === 'library' && animate) {
    const prefix = card.dataset.kind === 'mini' ? '#mini' : '#library';
    const hash = ix === 0 ? prefix : prefix + '/' + id;
    if (location.hash !== hash) history.replaceState(history.state, '', location.pathname + hash);
  }
  home.style.setProperty('--tone', accent);
  home.dataset.current = id;
  Array.from(el('rail').children).forEach((b, j) => b.setAttribute('aria-pressed', ix === j));
  centerRail(ix, animate);
  const [x, y, zoom, smallZoom] = filmArt[id];
  const src = id === 'sigil' ? 'depths.webp' : id === 'inn' ? imageOf(card) : badgeOf(card);
  const still = el('still');
  el('filmArt').src = src;
  still.style.setProperty('--cover', 'url("' + src + '")');
  still.style.setProperty('--x', x + '%');
  still.style.setProperty('--y', y + '%');
  still.style.setProperty('--zoom', zoom);
  still.style.setProperty('--smallZoom', smallZoom);
  textOf('number', n2(ix + 1));
  textOf('total', n2(pool.length));
  all('.filmCode').forEach(e => e.textContent = word);
  textOf('filmword', word);
  textOf('filmname', title);
  textOf('word', card.dataset.status ? 'IN DEVELOPMENT' : word);
  textOf('title', title);
  el('title').classList.toggle('long', title.length >= 7);
  el('kindMark').innerHTML = iconOf('pad');
  textOf('category', card.dataset.status ? '开发中' : card.dataset.kind === 'major' ? '中大型游戏' : '小游戏');
  textOf('genre', genre);
  textOf('control', card.dataset.status ? 'Unity' : control);
  textOf('accessLabel', card.dataset.status ? '引擎' : '操作');
  textOf('phrase', card.querySelector('.description').textContent);
  if (changed) textOf('dossierStatus', '已切换至作品：' + title);

  const dData = gameDossiers[id];
  renderPreview(card);

  // Tab 01 紧凑数值/系统亮点摘要
  const hlBox = el('videoHighlight'), hlText = el('videoHighlightText');
  const pts = designHighlights[id] || [];
  if (hlBox && hlText) {
    if (pts.length) {
      hlText.textContent = pts[pts.length - 1];
      hlBox.hidden = false;
    } else {
      hlBox.hidden = true;
    }
  }

  // Tab 02 核心循环、5 节点机制、开发职责与关联拆解
  const notesNode = el('designNotes');
  if (notesNode) {
    notesNode.replaceChildren(...pts.map(txt => {
      const li = document.createElement('li');
      li.textContent = txt;
      return li;
    }));
    notesNode.hidden = !pts.length;
  }
  const relNode = el('relatedReports');
  if (relNode) {
    const rels = dData?.relatedReports || [];
    if (rels.length) {
      const label = document.createElement('span');
      label.textContent = '关联拆解';
      relNode.replaceChildren(label, ...rels.map(([rid, rlabel]) => {
        const a = document.createElement('a');
        a.href = '#analysis/' + rid;
        a.textContent = rlabel + ' →';
        return a;
      }));
      relNode.hidden = false;
    } else {
      relNode.replaceChildren();
      relNode.hidden = true;
    }
  }
  const loopNode = el('coreLoop');
  if (loopNode && dData && dData.coreLoop) {
    const frag = [];
    dData.coreLoop.forEach((step, idx) => {
      if (idx > 0) {
        const ar = document.createElement('span');
        ar.className = 'loopArrow';
        ar.textContent = '→';
        frag.push(ar);
      }
      const sp = document.createElement('span');
      sp.className = 'loopStep';
      sp.textContent = step;
      frag.push(sp);
    });
    loopNode.replaceChildren(...frag);
  }
  renderSkillInspector(dData, 0);

  // Tab 03 试玩提示
  const rList = el('reviewList');
  if (rList && dData) {
    textOf('reviewCount', n2(dData.tips.length) + ' 条提示');
    rList.replaceChildren(...dData.tips.map(([author, tag, body]) => {
      const rc = document.createElement('article');
      rc.className = 'reviewCard';
      rc.innerHTML = '<div class="reviewMeta"><strong class="reviewAuthor"></strong><span class="reviewTag"></span></div><p></p>';
      rc.querySelector('.reviewAuthor').textContent = author;
      rc.querySelector('.reviewTag').textContent = tag;
      rc.querySelector('p').textContent = body;
      return rc;
    }));
  }
  const vp = find('.dossierViewport');
  if (vp) vp.scrollTop = 0;

  const crest = el('crest');
  const seal = new Image();
  seal.alt = '';
  seal.src = badgeOf(card);
  if (id === 'tarot' || id === 'problab') seal.style.objectPosition = focal + '% center';
  const expand = document.createElement('span');
  expand.innerHTML = iconOf('wide');
  crest.replaceChildren(seal, expand);
  crest.setAttribute('aria-label', '放大《' + title + '》封面');

  const actions = el('actions');
  const enter = document.createElement('a');
  enter.className = 'launch';
  linked(enter, link);
  enter.innerHTML = '<span>' + (card.dataset.status ? iconOf('wide') + '查看开发画面' : iconOf('play') + '开始游戏') +
    (id === 'sigil' ? '<small>149 MB</small>' : id === 'tarot' ? '<small>103 MB</small>' : '') + '</span>' + iconOf('start');
  actions.replaceChildren(enter, ...Array.from(card.querySelectorAll('.extra a')).map(a => a.cloneNode(true)));
  if (artSets[id] && !card.dataset.status) {
    const screen = document.createElement('button');
    screen.type = 'button';
    screen.className = 'more';
    screen.innerHTML = '实机画面' + iconOf('wide');
    screen.onclick = () => showPicture(card, 1, screen);
    actions.append(screen);
  } else if (actions.children.length === 1) {
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'more';
    copy.innerHTML = '复制链接' + iconOf('link');
    copy.onclick = copyWork;
    actions.append(copy);
  }
}

function switchScope(scope) {
  pool = entries.filter(card => card.dataset.kind === scope);
  all('[data-scope]').forEach(b => b.setAttribute('aria-pressed', b.dataset.scope === scope));
  strip();
  selectWork(pool.includes(active) ? active : pool[0], true, 1);
}
function cycle(by) {
  playSfx('switch');
  selectWork(pool[(pool.indexOf(active) + by + pool.length) % pool.length], true, by >= 0 ? 1 : -1);
}

// Top-Layer Popover Toast（不被 showModal 遮罩覆盖）
function showToast(msg, ms = 2200) {
  const t = el('globalToast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  if (typeof t.showPopover === 'function') {
    try {
      if (t.matches(':popover-open')) t.hidePopover();
      t.showPopover();
    } catch {}
  }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (typeof t.hidePopover === 'function') {
      try { if (t.matches(':popover-open')) t.hidePopover(); } catch {}
    }
    t.hidden = true;
  }, ms);
}

async function copyText(str, okMsg) {
  try {
    await navigator.clipboard.writeText(str);
    playSfx('confirm');
    showToast(okMsg);
    return true;
  } catch {
    try {
      const host = find('dialog[open]') || document.body;
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      host.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      playSfx('confirm');
      showToast(okMsg);
      return true;
    } catch {
      showToast(str, 4000);
      return false;
    }
  }
}
async function copyWork() {
  const url = active.querySelector('.poster').href;
  await copyText(url, '作品链接已复制');
}

const games = entries.filter(card => card.dataset.kind === 'major');
const getByKey = id => entries.find(c => c.dataset.id === id);
const landing = el('landing'), picture = el('picture');

// 统一动效开关真相源：html.motionOff
const motionButton = el('motionButton');
let preference = '';
try { preference = localStorage.getItem('st-motion') || ''; } catch {}
function syncMotion() {
  const paused = preference ? preference === 'pause' : reduced.matches;
  root.classList.toggle('motionOff', paused);
  root.classList.toggle('motionOn', !paused);
  motionButton.title = paused ? '开启背景滚动与动效' : '暂停背景滚动与动效';
  motionButton.setAttribute('aria-label', motionButton.title);
}
motionButton.onclick = () => {
  preference = root.classList.contains('motionOff') ? 'play' : 'pause';
  try { localStorage.setItem('st-motion', preference); } catch {}
  syncMotion();
};
reduced.addEventListener?.('change', syncMotion);
syncMotion();

const homeTitle = document.title, theme = find('meta[name="theme-color"]');
let preview = 0, page = 0, view = '';
const records = all('.historyTable tbody');
function showRecords(index, dir = 1) {
  page = (index + records.length) % records.length;
  records.forEach((body, i) => body.hidden = i !== page);
  textOf('recordPage', (page + 1) + ' / ' + records.length);
  const activeBody = records[page];
  if (activeBody && !isReduced()) {
    activeBody.getAnimations().forEach(a => a.cancel());
    activeBody.animate(
      [{ opacity: .28, transform: 'translateX(' + (dir * 10) + 'px)' }, { opacity: 1, transform: 'none' }],
      { duration: 160, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }
}
el('nextPage').onclick = () => { playSfx('switch'); showRecords(page + 1, 1); };
el('priorPage').onclick = () => { playSfx('switch'); showRecords(page - 1, -1); };

function setPreview(index, dir = 0) {
  preview = (index + games.length) % games.length;
  const game = games[preview], title = titleOf(game);
  const target = '#library/' + game.dataset.id;
  textOf('showName', title);
  textOf('currentCount', n2(preview + 1));
  textOf('gameCount', n2(games.length));
  el('coverLogo').hidden = game.dataset.id !== 'tarot';
  el('inProgress').hidden = !game.dataset.status;
  el('enterLibrary').href = preview === 0 ? '#library' : target;
  el('showName').href = target;
  el('displayLink').href = target;
  el('displayLink').setAttribute('aria-label', '查看《' + title + '》的游戏档案');
  const img = el('keyArt');
  img.alt = title;
  if (img.getAttribute('src') !== imageOf(game)) img.src = imageOf(game);
  find('.viewer').style.setProperty('--lamp', details[game.dataset.id][1]);
  if (dir !== 0 && !isReduced()) {
    img.getAnimations().forEach(a => a.cancel());
    img.animate(
      [{ opacity: .4, transform: 'translateX(' + (dir * 12) + 'px) scale(1.015)' }, { opacity: 1, transform: 'none' }],
      { duration: 190, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
    const nameEl = el('showName');
    nameEl.getAnimations().forEach(a => a.cancel());
    nameEl.animate(
      [{ opacity: .45, transform: 'skew(-7deg) translateY(' + (dir * 5) + 'px)' }, { opacity: 1, transform: 'skew(-7deg)' }],
      { duration: 150, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }
}

const artSets = {
  sigil: [['sigil-explore.webp', '探索'], ['sigil-boss.webp', '战斗']],
  tarot: [['tarot-table.webp', '牌桌'], ['tarot-ritual.webp', '仪式']],
  economy: [['economy-map.webp', '区域变化'], ['economy-story.webp', '剧本选择']]
};
let slides = [], slide = 0, subject, pictureReturnFocus = null;
function setArt(index, dir = 0) {
  slide = (index + slides.length) % slides.length;
  const [src, caption] = slides[slide], image = el('largeArt'), title = titleOf(subject);
  image.src = src;
  image.alt = title + ' · ' + caption;
  el('largeLogo').hidden = subject.dataset.id !== 'tarot' || slide !== 0;
  el('picTurns').hidden = slides.length < 2;
  textOf('pictureTitle', title + (slides.length > 1 ? ' / ' + caption : ''));
  textOf('picIndex', n2(slide + 1) + ' / ' + n2(slides.length));
  if (dir !== 0 && !isReduced()) {
    image.getAnimations().forEach(a => a.cancel());
    image.animate(
      [{ opacity: .35, transform: 'translateX(' + (dir * 14) + 'px)' }, { opacity: 1, transform: 'none' }],
      { duration: 180, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }
}
function showPicture(card, index = 0, returnFocusEl = null) {
  pausePreviewVideo();
  subject = card;
  pictureReturnFocus = returnFocusEl || document.activeElement;
  slides = [[imageOf(card), card.dataset.status ? '世界地图' : '封面'], ...(artSets[card.dataset.id] || [])];
  setArt(index, 0);
  picture.showModal();
}

// 统一弹窗遮罩防拖选误关绑定
function bindBackdropClose(dialogEl) {
  if (!dialogEl) return;
  let downOnBackdrop = false;
  dialogEl.addEventListener('pointerdown', e => {
    downOnBackdrop = e.target === dialogEl;
  });
  dialogEl.addEventListener('click', e => {
    if (downOnBackdrop && e.target === dialogEl) {
      playSfx('close');
      dialogEl.close();
    }
    downOnBackdrop = false;
  });
}

bindBackdropClose(picture);
picture.addEventListener('close', () => {
  if (pictureReturnFocus && pictureReturnFocus.isConnected && !pictureReturnFocus.closest('[hidden]')) {
    pictureReturnFocus.focus({ preventScroll: true });
  }
  pictureReturnFocus = null;
});
el('prevArt').onclick = () => { playSfx('switch'); setArt(slide - 1, -1); };
el('nextArt').onclick = () => { playSfx('switch'); setArt(slide + 1, 1); };
picture.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    playSfx('switch');
    setArt(slide + dir, dir);
  }
});
swipe(find('.largeFrame'), by => { playSfx('switch'); setArt(slide + by, by); });

el('turnLeft').onclick = () => { playSfx('switch'); setPreview(preview - 1, -1); };
el('turnRight').onclick = () => { playSfx('switch'); setPreview(preview + 1, 1); };
el('viewBig').onclick = () => showPicture(games[preview], 0, el('viewBig'));
el('crest').onclick = () => showPicture(active, 0, el('crest'));
el('dismiss').onclick = () => { playSfx('close'); picture.close(); };
el('share').onclick = copyWork;
el('previous').onclick = () => cycle(-1);
el('next').onclick = () => cycle(1);
all('[data-scope]').forEach(b => b.onclick = () => {
  if (active.dataset.kind !== b.dataset.scope) {
    playSfx('switch');
    navigate(b.dataset.scope === 'major' ? '#library' : '#mini');
  }
});

// Tab 01 快捷跳至 Tab 02
if (el('jumpFeaturesBtn')) {
  el('jumpFeaturesBtn').onclick = () => switchDossierTab('features', true);
}

// 全局键盘导航：尊重 [role="tablist"] 与输入控件，首页仅在对应区域可见时响应左右键
document.addEventListener('keydown', e => {
  if (!player.hidden || e.ctrlKey || e.metaKey || e.altKey || find('dialog[open]') || view === 'analysis') return;
  if (e.target && /INPUT|TEXTAREA|SELECT|VIDEO/.test(e.target.tagName)) return;
  if (e.target && e.target.closest('[role="tablist"]')) return;
  if (!el('shelf').hidden) {
    if (e.key === 'Escape') closeShelf();
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const by = e.key === 'ArrowRight' ? 1 : -1;
    if (!landing.hidden) {
      const mid = innerHeight * 0.5;
      const profileBounds = el('profile').getBoundingClientRect();
      const topBounds = el('top').getBoundingClientRect();
      if (profileBounds.top < mid && profileBounds.bottom > mid) {
        e.preventDefault();
        playSfx('switch');
        showRecords(page + by, by);
      } else if (topBounds.top < mid && topBounds.bottom > mid) {
        e.preventDefault();
        playSfx('switch');
        setPreview(preview + by, by);
      }
      return;
    }
    e.preventDefault();
    cycle(by);
    if (e.target.closest('#rail')) el('rail').children[pool.indexOf(active)]?.focus({ preventScroll: true });
  }
});

el('rail').addEventListener('wheel', e => {
  const r = el('rail');
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && r.scrollWidth > r.clientWidth) {
    e.preventDefault();
    r.scrollLeft += e.deltaY;
  }
}, { passive: false });

function swipe(node, turn) {
  let start = null, suppress = false;
  node.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
    suppress = false;
  }, { passive: true });
  node.addEventListener('touchcancel', () => { start = null; }, { passive: true });
  node.addEventListener('touchend', e => {
    if (!start) return;
    const end = e.changedTouches[0], dx = end.clientX - start.clientX, dy = end.clientY - start.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      suppress = true;
      turn(dx < 0 ? 1 : -1);
    }
    start = null;
  }, { passive: true });
  node.addEventListener('click', e => {
    if (suppress && e.detail) { e.preventDefault(); e.stopPropagation(); }
    suppress = false;
  });
}
swipe(el('art'), cycle);
swipe(el('displayLink'), by => { playSfx('switch'); setPreview(preview + by, by); });
swipe(find('.historyTable'), by => { playSfx('switch'); showRecords(page + by, by); });

// rAF 节流 resize
let resizeRaf = 0;
window.addEventListener('resize', () => {
  if (resizeRaf) return;
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0;
    if (view === 'library') {
      centerRail(pool.indexOf(active), false);
      syncSkillOverflow();
    }
  });
});

// 后台标签页暂停动画与视频
document.addEventListener('visibilitychange', () => {
  root.classList.toggle('tabHidden', document.hidden);
  if (document.hidden) pausePreviewVideo();
});

// 首页屏位检测：暂停离屏 #top 胶片 + 同步 .quickNav 与右侧屏位指示器
const landingRail = el('landingRail');
const landingSectionIds = ['top', 'skills', 'profile', 'sites'];
function setActiveLandingNav(sectionId) {
  const navKey = sectionId === 'top' ? 'home' : sectionId;
  all('.quickNav a').forEach(a => {
    if (a.dataset.nav === navKey) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (landingRail) {
    all('#landingRail a').forEach(a => {
      if (a.dataset.section === sectionId) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    landingRail.classList.toggle('visible', view === 'home' && sectionId !== 'top');
  }
}
if ('IntersectionObserver' in window) {
  const offscreenObs = new IntersectionObserver(entriesObs => {
    for (const e of entriesObs) {
      e.target.classList.toggle('offscreen', !e.isIntersecting);
    }
  }, { threshold: 0.02 });
  landingSectionIds.forEach(sid => {
    const node = el(sid);
    if (node) offscreenObs.observe(node);
  });

  const secObs = new IntersectionObserver(entriesObs => {
    if (view !== 'home') return;
    let best = null;
    for (const entry of entriesObs) {
      if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) best = entry;
    }
    if (best) setActiveLandingNav(best.target.id);
  }, { threshold: [0.35, 0.55, 0.75] });
  landingSectionIds.forEach(sid => {
    const node = el(sid);
    if (node) secObs.observe(node);
  });
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function navigate(target, extra = {}) {
  const dest = new URL(target, location.href).href;
  if (dest === location.href) {
    route(false);
    return;
  }
  history.replaceState({ ...history.state, top: scrollY }, '', location.href);
  history.pushState(extra, '', target);
  route();
}
el('openShelf').onclick = () => navigate('#works/' + active.dataset.kind, { fromLibrary: true });
function closeShelf() {
  if (history.state?.fromLibrary) history.back();
  else navigate(filter === 'mini' ? '#mini' : '#library');
}
el('back').onclick = closeShelf;

function closeAllDialogs() {
  all('dialog[open]').forEach(d => d.close());
}

function findReportById(rawId) {
  if (!rawId) return null;
  const canonical = REPORT_ID_ALIASES[rawId] || rawId;
  return NUMERICAL_REPORTS.find(r => r.status === 'published' && r.id === canonical) || null;
}

function route(returning = false) {
  closeAllDialogs();
  pausePreviewVideo();
  const url = new URL(location.href), id = url.searchParams.get('play'), card = catalog.get(id);
  const previous = view;
  const remembered = returning ? history.state?.top : undefined;
  if (id !== null && !card) {
    url.searchParams.delete('play');
    url.hash = '#library';
    history.replaceState(null, '', url);
  }
  const hashParts = url.hash.split('/');
  const section = hashParts[0], wanted = hashParts[1];
  view = card ? 'game' : section === '#works' ? 'works' : section === '#analysis' ? 'analysis' : (section === '#library' || section === '#mini') ? 'library' : 'home';
  const isHome = view === 'home', isShelf = view === 'works', isAnalysis = view === 'analysis', isPlay = view === 'game';
  root.classList.toggle('playing', isPlay);
  root.classList.toggle('lobbyMode', isHome);
  root.classList.toggle('browsing', isShelf || isAnalysis);
  el('home').classList.toggle('onLanding', isHome);
  el('home').classList.toggle('browsing', isShelf || isAnalysis);
  el('home').hidden = isPlay;
  player.hidden = !isPlay;
  landing.hidden = !isHome;
  if (landingRail) {
    landingRail.hidden = !isHome;
    if (!isHome) landingRail.classList.remove('visible');
  }
  el('focus').hidden = view !== 'library';
  if (view !== 'library') renderPreview(null);
  el('shelf').hidden = !isShelf;
  if (el('analysis')) el('analysis').hidden = !isAnalysis;
  find('footer').hidden = !(isShelf || isAnalysis);
  textOf('brandName', isHome ? '暖阳 · Sol-Tepidus' : '返回主页');
  find('.brand').setAttribute('aria-label', isHome ? '暖阳 Sol-Tepidus 个人主页' : '返回个人主页');
  const navKey = view === 'analysis' ? 'analysis' : view === 'library' ? (section === '#mini' ? 'mini' : 'major') : view === 'works' ? (wanted === 'mini' ? 'mini' : 'major') : section === '#skills' ? 'skills' : section === '#sites' ? 'sites' : section === '#profile' ? 'profile' : 'home';
  all('.quickNav a').forEach(a => {
    if (a.dataset.nav === navKey) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  theme.content = isPlay ? '#1c1c1f' : '#0c0c0d';
  if (isPlay) {
    audioCtx?.suspend().catch(() => {});
    if (selected === id) return;
    selected = id;
    const title = titleOf(card);
    document.title = title + ' · Sol-Tepidus';
    el('message').hidden = true;
    el('return').href = location.pathname + (card.dataset.kind === 'major' ? '#library/' : '#mini/') + id;
    textOf('now', title);
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; fullscreen; gamepad';
    frame.src = 'run.html?game=' + id + '&v=studio';
    stage.className = native.includes(id) ? '' : 'portrait';
    stage.replaceChildren(frame);
    frame.focus();
    return;
  }
  if (selected) { stage.replaceChildren(); selected = ''; }
  if (isHome) {
    document.title = homeTitle;
    if (previous !== 'home') setPreview(preview, 0);
    const targetId = section === '#profile' ? 'profile' : section === '#sites' ? 'sites' : section === '#skills' ? 'skills' : 'top';
    const sectionNode = el(targetId);
    setActiveLandingNav(targetId);
    if (previous && remembered === undefined) {
      if (sectionNode !== el('top')) sectionNode.focus({ preventScroll: true });
      else find('.brand').focus({ preventScroll: true });
    }
    window.scrollTo({
      top: remembered ?? (sectionNode.getBoundingClientRect().top + scrollY),
      behavior: !isReduced() && previous === 'home' && !returning ? 'smooth' : 'instant'
    });
    return;
  }
  if (isAnalysis) {
    document.title = '数值与系统拆解 · 暖阳 Sol-Tepidus';
    renderAnalysis(false);
    const deepReport = findReportById(wanted);
    if (deepReport) {
      openReportModal(deepReport, false);
    } else {
      el('analysis')?.focus({ preventScroll: true });
    }
  } else if (isShelf) {
    document.title = '作品一览 · Sol-Tepidus';
    if (previous !== 'game' || !lastAnchor) {
      filter = wanted === 'mini' ? 'mini' : 'major';
      mode = 'grid';
      search.value = '';
      render(false);
    }
    el('back').focus({ preventScroll: true });
  } else {
    document.title = '游戏库 · Sol-Tepidus';
    const scope = section === '#mini' ? 'mini' : 'major';
    const preferenceCard = getByKey(wanted);
    if (previous !== 'library') activeDossierTab = 'video';
    const needRebuildRail = !el('rail').childElementCount || scope !== active.dataset.kind;
    if (needRebuildRail) {
      active = (preferenceCard?.dataset.kind === scope ? preferenceCard : null) || entries.find(c => c.dataset.kind === scope);
      switchScope(scope);
    } else if (preferenceCard && preferenceCard.dataset.kind === scope && preferenceCard !== active) {
      selectWork(preferenceCard, false, 1);
    } else if (!['game', 'works'].includes(previous) && !preferenceCard) {
      const firstInScope = entries.find(c => c.dataset.kind === scope);
      if (firstInScope && firstInScope !== active) selectWork(firstInScope, false, 1);
    }
    switchDossierTab(activeDossierTab, false);
    centerRail(pool.indexOf(active), false);
    if (previous === 'works') el('openShelf').focus({ preventScroll: true });
    else if (previous === 'home' || previous === 'library') el('rail').children[pool.indexOf(active)]?.focus({ preventScroll: true });
  }
  if (previous === 'game' && lastAnchor && lastAnchor.isConnected) lastAnchor.focus({ preventScroll: true });
  window.scrollTo(0, remembered ?? 0);
}

// 统一委托站内链接（含弹窗内的站内深链）
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="?play="],a[href^="#"]');
  if (!link || !isPlainClick(event) || event.defaultPrevented) return;
  if (link.closest('#player')) return;
  event.preventDefault();
  // 世界根权限（economy）仅拦截动作按钮弹开发画面，封面与标题正常进 #library/economy 档案页
  if (link.hash === '#library/economy' && view !== 'home' && link.matches('#actions .launch, .entry .go')) {
    showPicture(getByKey('economy'), 0, link);
    return;
  }
  if (link.getAttribute('href').startsWith('?play=')) {
    if (!link.matches('#actions .launch, #items .go')) return;
    const playId = new URL(link.href, location.href).searchParams.get('play');
    if (buildSizes[playId] && matchMedia('(pointer:coarse)').matches) {
      openPlayGuard(playId, link);
      return;
    }
    lastAnchor = link;
    playSfx('confirm');
    navigate(link.href, { fromCatalog: true });
  } else if (link.hash === '#top' && view === 'home' && !location.hash) {
    window.scrollTo({ top: 0, behavior: isReduced() ? 'instant' : 'smooth' });
  } else {
    navigate(link.hash === '#top' ? location.pathname : location.pathname + link.hash);
  }
});

function closeGame() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (history.state?.fromCatalog) history.back();
  else {
    history.replaceState(null, '', el('return').href);
    route();
  }
}
el('return').onclick = e => { if (isPlainClick(e)) { e.preventDefault(); closeGame(); } };

window.addEventListener('message', e => {
  if (e.origin !== location.origin || e.source !== stage.firstElementChild?.contentWindow || e.data?.key !== selected) return;
  if (e.data.type === 'SolQuit') closeGame();
  if (e.data.type === 'SolReady') stage.firstElementChild?.focus();
});
window.addEventListener('popstate', () => route(true));

function note(msg, ms = 2400) {
  const box = find('#message');
  box.textContent = msg;
  box.hidden = false;
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => box.hidden = true, ms);
}
find('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); note('游戏链接已复制'); }
  catch { note(location.href, 7000); }
};
if (!document.fullscreenEnabled) find('#full').hidden = true;
find('#full').onclick = async () => {
  try { await stage.requestFullscreen(); stage.firstElementChild?.focus(); }
  catch { note('当前浏览器不支持全屏'); }
};
document.addEventListener('fullscreenchange', () => { stage.firstElementChild?.focus(); });

// Web Audio API Retro-Tactile UI Sound Engine（30ms 优先级去重防双轨杂音）
let sfxEnabled = false, audioCtx = null, lastSfxTime = 0, lastSfxRank = 0;
const SFX_RANK = { tick: 1, close: 2, switch: 3, confirm: 4 };
try { sfxEnabled = localStorage.getItem('st-sound') === 'on'; } catch {}
const soundBtn = el('soundButton');
function syncSoundBtn() {
  if (!soundBtn) return;
  soundBtn.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
  soundBtn.title = sfxEnabled ? '关闭 UI 机械音效' : '开启 UI 机械音效';
  soundBtn.setAttribute('aria-label', soundBtn.title);
}
function playSfx(kind = 'tick') {
  if (!sfxEnabled || view === 'game') return;
  const tNow = performance.now();
  const rank = SFX_RANK[kind] || 1;
  if (tNow - lastSfxTime < 30 && rank <= lastSfxRank) return;
  lastSfxTime = tNow;
  lastSfxRank = rank;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (kind === 'tick') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.022);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.025);
      osc.start(now);
      osc.stop(now + 0.028);
    } else if (kind === 'close') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(185, now + 0.036);
      gain.gain.setValueAtTime(0.048, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.044);
    } else if (kind === 'switch') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(165, now + 0.055);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.065);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(780, now + 0.045);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.11);
      osc.start(now);
      osc.stop(now + 0.115);
    }
  } catch {}
}
if (soundBtn) {
  soundBtn.onclick = () => {
    sfxEnabled = !sfxEnabled;
    try { localStorage.setItem('st-sound', sfxEnabled ? 'on' : 'off'); } catch {}
    syncSoundBtn();
    if (sfxEnabled) playSfx('confirm');
    else audioCtx?.suspend().catch(() => {});
  };
  syncSoundBtn();
}
document.addEventListener('click', e => {
  if (e.target.closest('#player, #soundButton')) return;
  if (e.target.closest('button, a.gate, a.launch, .quickNav a, .resumeBtn')) playSfx('tick');
}, { passive: true });

// ZZZ-style 5-Node Interactive Skill Inspector（严守卡片定高不跳动 + 溢出渐隐提示）
let activeSkillIdx = 0, currentDossierData = null;
const skillDescEl = el('skillDescription');
function syncSkillOverflow() {
  if (!skillDescEl) return;
  const overflowing = skillDescEl.scrollHeight - skillDescEl.clientHeight > 4;
  const atBottom = skillDescEl.scrollTop + skillDescEl.clientHeight >= skillDescEl.scrollHeight - 4;
  skillDescEl.classList.toggle('is-overflowing', overflowing);
  skillDescEl.classList.toggle('at-bottom', !overflowing || atBottom);
  const hint = el('skillScrollHint');
  if (hint) hint.textContent = overflowing && !atBottom ? '内容较长，可向下滑动阅读完整机制' : '点击上方节点切换机制拆解';
}
if (skillDescEl) skillDescEl.addEventListener('scroll', syncSkillOverflow, { passive: true });

function renderSkillDetail(dData, idx, dir = 0) {
  const card = el('skillDetail');
  if (!card || !dData || !dData.features?.length) return;
  const total = dData.features.length;
  activeSkillIdx = (idx + total) % total;
  const [ftitle, ftag, fdesc] = dData.features[activeSkillIdx];
  all('#skillNodes .skillNode').forEach((n, i) => {
    const on = i === activeSkillIdx;
    n.setAttribute('aria-selected', on ? 'true' : 'false');
    n.tabIndex = on ? 0 : -1;
  });
  textOf('skillTitle', ftitle);
  textOf('skillDescription', fdesc);
  if (skillDescEl) skillDescEl.scrollTop = 0;
  card.querySelector('.skillDetailNum').textContent = 'NODE ' + n2(activeSkillIdx + 1) + ' / ' + n2(total);
  card.querySelector('.skillDetailTag').textContent = ftag;
  if (dir !== 0 && !isReduced()) {
    [card.querySelector('.skillDetailTop'), el('skillTitle'), skillDescEl].forEach(node => {
      if (!node) return;
      node.getAnimations().forEach(a => a.cancel());
      node.animate(
        [{ opacity: .28, transform: 'translateX(' + (dir * 8) + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: 150, easing: 'cubic-bezier(.16,1,.3,1)' }
      );
    });
  }
  requestAnimationFrame(syncSkillOverflow);
}

all('#skillDetail .skillPagerBtns button').forEach(b => {
  b.onclick = () => {
    const step = Number(b.dataset.step);
    playSfx('switch');
    renderSkillDetail(currentDossierData, activeSkillIdx + step, step);
  };
});

function renderSkillInspector(dData, idx = 0) {
  currentDossierData = dData;
  const rail = el('skillNodes');
  if (!rail || !dData || !dData.features?.length) return;
  rail.replaceChildren(...dData.features.map(([ftitle, ftag], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'skillDetail');
    b.className = 'skillNode';
    b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    b.tabIndex = i === idx ? 0 : -1;
    b.title = ftitle;
    b.innerHTML = '<b>' + n2(i + 1) + '</b><span></span>';
    b.querySelector('span').textContent = ftag.split(' · ')[0];
    b.onclick = () => {
      if (i === activeSkillIdx) return;
      playSfx('switch');
      renderSkillDetail(dData, i, i > activeSkillIdx ? 1 : -1);
    };
    return b;
  }));
  renderSkillDetail(dData, idx, 0);
}

// WAI-ARIA Tabs 键盘导航绑定（ArrowLeft / ArrowRight / Home / End）
function bindTablistKeyboard(containerSelector, itemSelector, onActivate) {
  const container = find(containerSelector);
  if (!container) return;
  container.addEventListener('keydown', e => {
    const tabs = Array.from(container.querySelectorAll(itemSelector));
    const cur = tabs.indexOf(e.target);
    if (cur < 0 || !tabs.length) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = (cur + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (cur - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    e.stopPropagation();
    tabs[next].focus();
    onActivate(tabs[next], next, cur);
  });
}

// 仅切换右侧档案正文，严格不晃动左侧展示图
const DOSSIER_TAB_ORDER = ['video', 'features', 'reviews'];
let activeDossierTab = 'video';
function switchDossierTab(tabName, withSfx = false) {
  const prevIdx = DOSSIER_TAB_ORDER.indexOf(activeDossierTab);
  const nextIdx = DOSSIER_TAB_ORDER.indexOf(tabName);
  const wipeDir = nextIdx >= prevIdx ? 1 : -1;
  activeDossierTab = tabName;
  all('.dossierTabs button').forEach(btn => {
    const on = btn.dataset.dtab === tabName;
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
    btn.tabIndex = on ? 0 : -1;
  });
  DOSSIER_TAB_ORDER.forEach(k => {
    const pane = el('dtab-' + k);
    if (!pane) return;
    pane.style.setProperty('--wipe-dir', String(wipeDir));
    pane.hidden = k !== tabName;
  });
  const vp = find('.dossierViewport');
  if (vp) vp.scrollTop = 0;
  renderPreview(active);
  if (tabName === 'features') requestAnimationFrame(syncSkillOverflow);
  if (withSfx) playSfx('switch');
}
all('.dossierTabs button').forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.dtab === activeDossierTab) return;
    switchDossierTab(btn.dataset.dtab, true);
  };
});

bindTablistKeyboard('.dossierTabs', 'button[role="tab"]', btn => switchDossierTab(btn.dataset.dtab, true));
bindTablistKeyboard('#skillNodes', '.skillNode', (_, next, cur) => {
  playSfx('switch');
  renderSkillDetail(currentDossierData, next, next >= cur ? 1 : -1);
});

// Keyboard 1/2/3 shortcuts to switch ZZZ dossier tabs in library view
document.addEventListener('keydown', e => {
  if (view !== 'library' || !player.hidden || find('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target && /INPUT|TEXTAREA|SELECT|VIDEO/.test(e.target.tagName)) return;
  if (e.key === '1') switchDossierTab('video', true);
  else if (e.key === '2') switchDossierTab('features', true);
  else if (e.key === '3') switchDossierTab('reviews', true);
});

// Standalone Numerical & System Teardown Page (#analysis) Renderer & Modal
const publishedReports = NUMERICAL_REPORTS.filter(item => item.status === 'published');
textOf('reportTotal', n2(publishedReports.length) + ' 篇');
let analysisFilter = 'all';
let activeReport = null;
const mdCache = new Map();

function buildInlineRuns(text, baseDir) {
  const frag = document.createDocumentFragment();
  const tokenRe = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g;
  let last = 0, m;
  while ((m = tokenRe.exec(text)) !== null) {
    if (m.index > last) frag.append(text.slice(last, m.index));
    if (m[2] && m[3]) {
      const hrefRaw = m[3].trim();
      const safe = /^https?:\/\//i.test(hrefRaw) || /^[a-zA-Z0-9_./#-]+$/.test(hrefRaw);
      if (safe) {
        const a = document.createElement('a');
        a.textContent = m[2];
        if (/^https?:\/\//i.test(hrefRaw)) {
          a.href = hrefRaw;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        } else {
          const resolved = baseDir + hrefRaw;
          a.href = resolved;
          if (/\.(xlsx|csv|md)$/i.test(resolved)) a.download = resolved.split('/').pop();
          else { a.target = '_blank'; a.rel = 'noopener'; }
        }
        frag.append(a);
      } else {
        frag.append(m[2]);
      }
    } else if (m[4]) {
      const strong = document.createElement('strong');
      strong.textContent = m[4];
      frag.append(strong);
    } else if (m[5]) {
      const code = document.createElement('code');
      code.textContent = m[5];
      frag.append(code);
    }
    last = tokenRe.lastIndex;
  }
  if (last < text.length) frag.append(text.slice(last));
  return frag;
}

function renderMarkdownSafe(mdText, docUrl) {
  const container = document.createElement('div');
  container.className = 'mdFullContent';
  const baseDir = docUrl.includes('/') ? docUrl.slice(0, docUrl.lastIndexOf('/') + 1) : '';
  const lines = mdText.replace(/\r\n/g, '\n').split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    // Display math $$ ... $$ or fenced code ``` ... ```
    if (line.startsWith('$$') || line.startsWith('```')) {
      const fence = line.startsWith('$$') ? '$$' : '```';
      const buf = [];
      const rest = line.slice(fence.length).trim();
      if (rest && rest.endsWith(fence) && rest.length > fence.length) {
        buf.push(rest.slice(0, -fence.length).trim());
        i++;
      } else {
        if (rest && fence === '$$') buf.push(rest);
        i++;
        while (i < lines.length && !lines[i].trim().startsWith(fence)) {
          buf.push(lines[i]);
          i++;
        }
        i++;
      }
      const pre = document.createElement('pre');
      pre.className = fence === '$$' ? 'mdMath' : 'mdCode';
      pre.textContent = buf.join('\n').trim();
      container.append(pre);
      continue;
    }
    // Headings
    const hm = line.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      const level = Math.min(hm[1].length + 2, 6);
      const h = document.createElement('h' + level);
      h.textContent = hm[2].trim();
      container.append(h);
      i++;
      continue;
    }
    // Markdown table
    if (line.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())) {
      const parseRow = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
      const headers = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const wrap = document.createElement('div');
      wrap.className = 'mdTableWrap';
      const tbl = document.createElement('table');
      const thead = tbl.createTHead();
      const htr = thead.insertRow();
      headers.forEach(cell => {
        const th = document.createElement('th');
        th.append(buildInlineRuns(cell, baseDir));
        htr.append(th);
      });
      const tbody = tbl.createTBody();
      rows.forEach(r => {
        const tr = tbody.insertRow();
        headers.forEach((_, idx) => {
          const td = tr.insertCell();
          td.append(buildInlineRuns(r[idx] || '', baseDir));
        });
      });
      wrap.append(tbl);
      container.append(wrap);
      continue;
    }
    // Blockquote
    if (line.startsWith('>')) {
      const bq = document.createElement('blockquote');
      const parts = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        parts.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      bq.append(buildInlineRuns(parts.join('\n'), baseDir));
      container.append(bq);
      continue;
    }
    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const ul = document.createElement('ul');
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        const li = document.createElement('li');
        li.append(buildInlineRuns(lines[i].trim().replace(/^[-*]\s+/, ''), baseDir));
        ul.append(li);
        i++;
      }
      container.append(ul);
      continue;
    }
    // Paragraph
    const pLines = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur || cur.startsWith('#') || cur.startsWith('|') || cur.startsWith('>') || cur.startsWith('$$') || cur.startsWith('```') || /^[-*]\s+/.test(cur)) break;
      pLines.push(cur);
      i++;
    }
    const p = document.createElement('p');
    p.append(buildInlineRuns(pLines.join(' '), baseDir));
    container.append(p);
  }
  return container;
}

function rotationLedger(events) {
  const detailsNode = document.createElement('details');
  detailsNode.className = 'rotationLedger';
  const summary = document.createElement('summary');
  summary.textContent = '查看 ' + events.length + ' 步排轴 · 落霜变化';
  const wrap = document.createElement('div');
  wrap.className = 'ledgerScroll';
  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>步</th><th>角色 / 动作</th><th>落霜</th><th>收支</th><th>溢出</th></tr></thead>';
  const rows = table.createTBody();
  events.forEach(([who, action, before, cost, gain, waste, after], i) => {
    const tr = rows.insertRow();
    if (cost) tr.className = 'charge';
    const values = [n2(i + 1), who + ' · ' + action, before + ' → ' + after, cost ? '−' + cost : gain ? '+' + gain : '—', waste || '—'];
    values.forEach(value => tr.insertCell().textContent = value);
  });
  wrap.append(table);
  detailsNode.append(summary, wrap);
  return detailsNode;
}

function dataTableDetails(tblSpec) {
  const detailsNode = document.createElement('details');
  detailsNode.className = 'rotationLedger';
  const summary = document.createElement('summary');
  summary.textContent = tblSpec.summary;
  const wrap = document.createElement('div');
  wrap.className = 'ledgerScroll';
  const table = document.createElement('table');
  const thead = table.createTHead();
  const htr = thead.insertRow();
  tblSpec.headers.forEach(h => {
    const th = document.createElement('th');
    th.textContent = h;
    htr.append(th);
  });
  const tbody = table.createTBody();
  tblSpec.rows.forEach(row => {
    const tr = tbody.insertRow();
    row.forEach(cell => tr.insertCell().textContent = cell);
  });
  wrap.append(table);
  detailsNode.append(summary, wrap);
  return detailsNode;
}

const reportDialog = el('reportDialog');
function openReportModal(item, syncUrl = true) {
  if (!reportDialog || !item) return;
  pausePreviewVideo();
  activeReport = item;
  if (syncUrl && view === 'analysis') {
    const targetHash = '#analysis/' + item.id;
    if (location.hash !== targetHash) history.replaceState(history.state, '', location.pathname + targetHash);
  }
  textOf('reportModalCat', item.categoryLabel);
  textOf('reportModalGame', item.game);
  textOf('reportModalTitle', item.title);
  textOf('reportModalSummary', item.summary);
  const metaNode = el('reportModalMeta');
  if (metaNode) {
    textOf('reportModalScope', item.scope || '');
    metaNode.hidden = false;
  }
  const kpiNode = el('reportModalKpis');
  if (kpiNode) {
    if (item.kpis?.length) {
      kpiNode.replaceChildren(...item.kpis.map(([k, v]) => {
        const box = document.createElement('div');
        box.className = 'reportKpi';
        const dt = document.createElement('span');
        dt.textContent = k;
        const dd = document.createElement('strong');
        dd.textContent = v;
        box.append(dt, dd);
        return box;
      }));
      kpiNode.hidden = false;
    } else {
      kpiNode.replaceChildren();
      kpiNode.hidden = true;
    }
  }
  const body = el('reportModalBody');
  const blocks = item.sections.map(sec => {
    const box = document.createElement('section');
    box.className = 'reportSec';
    const h4 = document.createElement('h4');
    h4.textContent = sec.heading;
    const p = document.createElement('p');
    p.textContent = sec.body;
    box.append(h4, p);
    return box;
  });
  body.replaceChildren(...blocks);
  if (item.events && body.firstElementChild) body.firstElementChild.after(rotationLedger(item.events));
  if (item.tables?.length) {
    item.tables.forEach(tbl => body.append(dataTableDetails(tbl)));
  }

  // 站内展开全文容器
  const fullContainer = document.createElement('div');
  fullContainer.className = 'mdFullView';
  fullContainer.hidden = true;
  body.append(fullContainer);

  const links = el('reportModalLinks');
  const linkEls = [];
  if (item.docUrl) {
    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'modalBtn primary';
    expandBtn.textContent = '站内展开全文';
    expandBtn.onclick = async () => {
      playSfx('switch');
      if (!fullContainer.hidden) {
        fullContainer.hidden = true;
        expandBtn.textContent = '站内展开全文';
        return;
      }
      expandBtn.disabled = true;
      expandBtn.textContent = '正在加载全文…';
      try {
        let md = mdCache.get(item.docUrl);
        if (!md) {
          const res = await fetch(item.docUrl);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          md = await res.text();
          mdCache.set(item.docUrl, md);
        }
        fullContainer.replaceChildren(renderMarkdownSafe(md, item.docUrl));
        fullContainer.hidden = false;
        expandBtn.textContent = '收起站内全文';
        fullContainer.scrollIntoView({ behavior: isReduced() ? 'instant' : 'smooth', block: 'start' });
      } catch {
        showToast('全文加载失败，请直接下载 Markdown 文件');
        expandBtn.textContent = '站内展开全文';
      } finally {
        expandBtn.disabled = false;
      }
    };
    linkEls.push(expandBtn);

    const a = document.createElement('a');
    a.href = item.docUrl;
    a.download = item.docUrl.split('/').pop();
    a.textContent = '下载全文 · Markdown';
    linkEls.push(a);
  }
  if (item.sheetUrl) {
    const a = document.createElement('a');
    a.href = item.sheetUrl;
    a.download = item.sheetUrl.split('/').pop();
    a.textContent = item.sheetUrl.endsWith('.csv')
      ? (item.id === 'zzz-damage' ? '下载公式索引 · CSV' : '下载配套表格 · CSV')
      : '下载配套表格 · Excel';
    linkEls.push(a);
  }
  if (item.relatedWorks?.length) {
    item.relatedWorks.forEach(w => {
      const a = document.createElement('a');
      a.className = 'relatedWorkLink';
      a.href = '#library/' + w.id;
      a.textContent = w.label + ' →';
      linkEls.push(a);
    });
  }
  links.replaceChildren(...linkEls);
  links.hidden = !linkEls.length;
  if (!reportDialog.open) reportDialog.showModal();
  reportDialog.scrollTop = 0;
  body.scrollTop = 0;
}

if (el('closeReport')) el('closeReport').onclick = () => { playSfx('close'); reportDialog.close(); };
bindBackdropClose(reportDialog);
if (reportDialog) {
  reportDialog.addEventListener('close', () => {
    if (view === 'analysis' && location.hash.startsWith('#analysis/')) {
      history.replaceState(history.state, '', location.pathname + '#analysis');
    }
  });
}
if (el('copyReportLinkBtn')) {
  el('copyReportLinkBtn').onclick = () => {
    if (!activeReport) return;
    const shareUrl = location.origin + location.pathname + '#analysis/' + activeReport.id;
    copyText(shareUrl, '报告链接已复制');
  };
}

function renderAnalysis(animate = false) {
  const grid = el('analysisGrid');
  if (!grid) return;
  const list = publishedReports.filter(r => analysisFilter === 'all' || r.categories.includes(analysisFilter));
  textOf('analysisCount', '共 ' + n2(list.length) + ' 篇报告');
  grid.replaceChildren(...list.map((item, idx) => {
    const card = document.createElement('article');
    card.className = 'reportSlotCard' + (item.categories.includes('own') ? ' ownReport' : '');
    card.innerHTML = '<div class="slotTopRow"><span class="slotCode"></span><span class="slotBadge"></span></div><h3></h3><div class="slotGame"></div><p class="slotSummary"></p><ul class="slotOutline"></ul><div class="slotBottom"><div class="slotTags"></div><button type="button" class="slotActionBtn"></button></div>';
    card.querySelector('.slotCode').textContent = item.slotCode + ' · ' + item.categoryLabel;
    card.querySelector('.slotBadge').textContent = item.evidenceBadge;
    card.querySelector('h3').textContent = item.title;
    card.querySelector('.slotGame').textContent = item.game;
    card.querySelector('.slotSummary').textContent = item.summary;
    const ul = card.querySelector('.slotOutline');
    ul.replaceChildren(...(item.outline || []).map(line => {
      const li = document.createElement('li');
      li.textContent = line;
      return li;
    }));
    const tg = card.querySelector('.slotTags');
    tg.replaceChildren(...(item.tags || []).map(t => {
      const s = document.createElement('span');
      s.textContent = t;
      return s;
    }));
    const btn = card.querySelector('.slotActionBtn');
    btn.textContent = '阅读拆解';
    btn.onclick = () => { playSfx('confirm'); openReportModal(item, true); };
    if (animate && !isReduced()) {
      card.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 180, delay: Math.min(idx * 25, 100), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
      );
    }
    return card;
  }));
  all('#analysisFilters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.af === analysisFilter ? 'true' : 'false'));
}
all('#analysisFilters button').forEach(b => {
  b.onclick = () => {
    if (analysisFilter === b.dataset.af) return;
    analysisFilter = b.dataset.af;
    playSfx('switch');
    renderAnalysis(true);
  };
});

// Contact & Resume Dialog
const contactDialog = el('contactDialog');
const emailText = el('contactEmailText');
const resumeLink = el('resumeLink');
const headerResume = el('headerResume');
if (emailText) emailText.textContent = PORTFOLIO_CONFIG.email;
if (resumeLink) resumeLink.href = PORTFOLIO_CONFIG.resumeUrl;
if (headerResume) headerResume.href = PORTFOLIO_CONFIG.resumeUrl;
function openContactModal() {
  pausePreviewVideo();
  if (contactDialog && !contactDialog.open) contactDialog.showModal();
}
['openContact', 'floorContact', 'endContact'].forEach(btnId => {
  const b = el(btnId);
  if (b) b.onclick = openContactModal;
});
if (el('closeContact')) el('closeContact').onclick = () => { playSfx('close'); contactDialog.close(); };
bindBackdropClose(contactDialog);
let emailResetTimer;
if (el('copyEmailBtn')) {
  el('copyEmailBtn').onclick = async () => {
    const btn = el('copyEmailBtn');
    const ok = await copyText(PORTFOLIO_CONFIG.email, '邮箱已复制：' + PORTFOLIO_CONFIG.email);
    if (ok && btn) {
      btn.textContent = '已复制 ✓';
      btn.classList.add('copied');
      clearTimeout(emailResetTimer);
      emailResetTimer = setTimeout(() => {
        btn.textContent = '复制邮箱';
        btn.classList.remove('copied');
      }, 1800);
    }
  };
}

// 6 套标准化工程与 AI 生产工作流蓝图（#workflowDialog）
const WORKFLOW_BLUEPRINTS = [
  {
    id: 'numerical', code: 'SOP-01', tabLabel: '01 数值建模', en: 'NUMERICAL MODELING PIPELINE', tier: 'core',
    title: '数值建模与平衡验证标准管线',
    summary: '以计算数学方法为底座，把战斗伤害、养成周期、经济守恒与抽卡期望从抽象直觉转化为可复算、可做敏感性与分位数校验的工程模型。',
    flow: [
      { step: 'S01', title: '设计问题与变量口径冻结', role: 'human', note: '锁定有效生命、时间分母、收益预算与控制变量，明确模型边界' },
      { fork: [
        { step: 'S02A', title: 'Excel 参数配表与公式审计', role: 'tool', note: '建立多主体资金账、单因素敏感性矩阵与公式错误检查表' },
        { step: 'S02B', title: 'Python / MATLAB 数学建模', role: 'tool', note: '编写离散击杀、马尔可夫状态转移与联合日历排程脚本' }
      ]},
      { step: 'S03', title: '大样本蒙特卡洛与分位数扫描', role: 'auto', note: '运行 10,000 养成路径 / 60,000 次抽卡 / 牌阵得分分布，输出 P50 / P90 / P95' },
      { step: 'S04', title: '独立公式复算与极端边界反例核查', role: 'gate', note: '强制交叉复算误差 < 1e-7，排查换弹阈值、暴击封顶与资源溢出漏洞' },
      { step: 'S05', title: '基准参数冻结与实机体感回归', role: 'human', note: '回写游戏配表并在实机中核验高光反馈、压力曲线与容错边界' }
    ],
    specs: [
      ['INPUT // 输入契约', '官方机制规则、基础技能倍率、资源掉落/投放表、版本边界与玩家投资情景定义。'],
      ['TOOLCHAIN // 标准工具链', 'Excel 参数配表与公式审计 · MATLAB 数值分析 · Python（蒙特卡洛 / 动态规划 / 状态转移）。'],
      ['QUALITY GATE // 质量门控', '多主体资金账全边界守恒（净变动 = 0）；独立代码复算与表格最大误差 < 1e-7；同时输出均值与 P90 尾部风险。'],
      ['DELIVERABLES // 标准交付物', '结构化参数字典、可改输入复算的 Excel/CSV 工作簿、敏感性对比矩阵与平衡调整建议清单。']
    ],
    stages: [
      ['口径定义', '区分墙钟时间、战斗停表与名义循环分母；分离确定性养成与概率长尾', '禁止跨配置/跨分母混排 DPS'],
      ['分布仿真', '用动态规划/状态转移替代拍脑袋估算，记录非劣前沿与停时分布', '160 组穷举误差 0；无路径截断'],
      ['敏感性校验', '固定其余变量执行单因素扰动，识别边际收益递减与突变阈值', '附带副作用与跨波次复测方案']
    ],
    links: [
      { href: '#analysis/zzz-damage', label: '代表产出：绝区零 59 条公式推导' },
      { href: '#analysis/genshin', label: '代表产出：原神 10,000 路径养成模拟' },
      { href: '#analysis/gamejam', label: '代表产出：60,000 次抽卡状态转移' }
    ]
  },
  {
    id: 'teardown', code: 'SOP-02', tabLabel: '02 系统拆解', en: 'SYSTEM TEARDOWN PIPELINE', tier: 'core',
    title: '系统拆解与可复算研究标准管线',
    summary: '遵循“先状态字段、再事件顺序、后数值乘区与证据分级”的策划研究规范，确保每篇系统拆解都经得起同行与面试官逐行复算。',
    flow: [
      { step: 'S01', title: '公开公告、实机录像与社区归档采样', role: 'tool', note: '锁定版本快照与数据来源，逐帧核对动作时长与关卡停表' },
      { step: 'S02', title: '状态字段与事件结算顺序字典', role: 'human', note: '先定义实体字段、来源 ID、去重与快照时机，消除联动叠加歧义' },
      { step: 'S03', title: '乘区归类与因果回路 / 存量流量建模', role: 'tool', note: '区分加算/乘算区、瞬时结算与跨期延迟反馈，构建逐事件流水账' },
      { step: 'S04', title: '四级证据分层与边界反例声明', role: 'gate', note: '逐条标注【已验证 / 合理推断 / 建模假设 / 待验证】，拒绝以局部冒充全服' },
      { step: 'S05', title: '双端交付（Markdown + 复算表格）与实验设计', role: 'human', note: '输出可改输入的工作簿，落脚到可执行的对照验证方案与风险清单' }
    ],
    specs: [
      ['INPUT // 输入契约', '版本更新公告、技能文案、实机录像帧数据、社区统计归档及明确缺失项清单。'],
      ['TOOLCHAIN // 标准工具链', 'Markdown 结构化文档 · Excel / CSV 可复算工作簿 · Python 核对脚本。'],
      ['QUALITY GATE // 质量门控', '缺项不填零、预估不冒充实发；所有算例写清配置前提与不可外推边界。'],
      ['DELIVERABLES // 标准交付物', '10 篇站内可展开全文拆解报告 + 配套 Excel / CSV 表格 + 排轴事件流水账。']
    ],
    stages: [
      ['数据采样', '记录来源链接、版本时间线与抽样偏差（如满星投稿选择偏差）', '显式声明未识别与待实测项'],
      ['结构建模', '先建事件队列顺序（伤害→致死快照→状态→派生），再填入数值公式', '杜绝死亡后补状态、同阵重复触发等逻辑错'],
      ['结论沉淀', '将玩家主观“难受”转译为可测指标（暴露秒、断循环率、核心余血）', '给出可落地的控制变量复测设计']
    ],
    links: [
      { href: '#analysis/zzz-rotation', label: '代表产出：雅南柚 21 步排轴账' },
      { href: '#analysis/cities-economy', label: '代表产出：天际线 13 笔资金守恒' },
      { href: '#analysis/apex-map', label: '代表产出：Apex 路线暴露沙盘' }
    ]
  },
  {
    id: 'engine', code: 'SOP-03', tabLabel: '03 引擎原型', en: 'PROTOTYPE DELIVERY PIPELINE', tier: 'core',
    title: '跨引擎原型架构与实机交付管线',
    summary: '把纸面规则与数值配表快速落地为可操作、可观测的跨引擎实机原型，验证核心循环手感并完成浏览器端轻量交付。',
    flow: [
      { step: 'S01', title: '核心循环提炼与最小可行规则（MVR）', role: 'human', note: '收敛 5 步核心玩法循环，锚定最核心的数值取舍与策略张力' },
      { step: 'S02', title: '引擎选型与数据—逻辑解耦架构', role: 'human', note: 'Godot（.tscn / .tres）、Unity（ScriptableObject）或 H5 纯前端状态机' },
      { fork: [
        { step: 'S03A', title: '核心战斗 / 经济 / 构筑系统编码', role: 'tool', note: '实现节点拓扑链路、牌阵连锁结算、跨国周滞后传导等核心规则' },
        { step: 'S03B', title: '交互 HUD 与实时反馈打磨', role: 'tool', note: '将抽象数值波动转译为可视化态势、倾角、连爆与结算反馈' }
      ]},
      { step: 'S04', title: '实机试玩校准与极限状态压力测试', role: 'gate', note: '校验高倍率连携、长周期推演与极端操作下的数值稳定性与手感' },
      { step: 'S05', title: 'WebGL / H5 打包优化与实机对照交付', role: 'human', note: '控制加载体量、适配桌面键鼠/移动端触屏并录制 5 分钟实机演示' }
    ],
    specs: [
      ['INPUT // 输入契约', '核心玩法循环定义、数值配置表、关键机制约束与目标运行平台规范。'],
      ['TOOLCHAIN // 标准工具链', 'Godot 4（GDScript / Web Export）· Unity（C# / WebGL）· 原生 HTML5 / Canvas / JS。'],
      ['QUALITY GATE // 质量门控', '配置表与代码逻辑解耦、关键系统可复现对照测试、浏览器端稳定启动与零阻断报错。'],
      ['DELIVERABLES // 标准交付物', '3 款中大型独立原型（含 5 分钟实机与档案）+ 9 款在线即开即玩 H5 原型。']
    ],
    stages: [
      ['架构解耦', '将法术节点、塔防分支、国家政策等参数抽离为 JSON / Resource 数据表', '改数无需重写核心系统代码'],
      ['系统验证', '内置预设牌局、自由工坊与同起点剧本对照，便于直接检验数值表现', '可稳定复现典型高光与对照曲线'],
      ['跨端交付', '桌面端支持键鼠深度试玩，移动端对 100MB+ 大包体提供体量提示与实机预览', '兼顾展示效率与加载体验']
    ],
    links: [
      { href: '#library/sigil', label: 'Godot 实机：符码（35 节点链路）' },
      { href: '#library/tarot', label: 'Unity 实机：黄金黎明（牌阵连锁）' },
      { href: '#library/economy', label: 'Unity 模拟：世界根权限（176 国）' }
    ]
  },
  {
    id: 'ai-art', code: 'SOP-04', tabLabel: '04 AI 美术与3D', en: 'AI ART & 3D ASSET PIPELINE', tier: 'ai',
    title: 'AI 美术设计与 3D 角色资产生产管线',
    summary: '打通“概念生图 → 人工审美定稿 → 规范三视图拆解 → AI 三维/白模起型 → Blender 精修绑定 → Unity 实时渲染入库”的完整 2D-to-3D 生产链路。',
    flow: [
      { step: 'S01', title: 'AI 美术设计 · 视觉企划与风格锚定', role: 'human', note: '明确角色人设、世界观美术风格、色彩比例与轮廓关键词' },
      { fork: [
        { step: 'S02A', title: '我的图像生成工作流', role: 'ai', note: '可控生图参数与风格参考迭代，快速探索造型方向' },
        { step: 'S02B', title: 'Antigravity 协同生成', role: 'ai', note: '并行拓展概念变体、细节构思与多视角一致性参考' }
      ]},
      { step: 'S03', title: '多套原创角色原画探索', role: 'ai', note: '批量产出多套差异化原创角色立绘方案，覆盖不同剪影与气质' },
      { step: 'S04', title: '选择最佳审美方案（定稿门控）', role: 'gate', note: '人工从辨识度、视觉层级与 3D 可落地性中锁定最终原画方案' },
      { step: 'S05', title: '三视图 / 表情集 / 服装拆解', role: 'ai', note: '生成标准正侧背三视图、核心情绪表情集与多层服饰结构拆解图' },
      { step: 'S06', title: 'AI 三维生成或基础模型（白模）', role: 'ai', note: '基于三视图进行 AI 3D 生成起型，或结合标准比例基础模型搭建雏形' },
      { step: 'S07', title: 'Blender 精修（重拓扑 / UV / 雕刻）', role: 'tool', note: '清理 AI 生成杂面与破面，重构变形布线流、规范展 UV 与细节精修' },
      { step: 'S08', title: '专用材质 / 骨骼 / 表情', role: 'tool', note: '制作 PBR 或风格化专用材质贴图、标准人形骨骼权重绑定与 BlendShape 表情' },
      { step: 'S09', title: 'Unity 实时渲染', role: 'tool', note: '导入 Unity 校准着色器、打光、轮廓描边与实时管线渲染表现' },
      { step: 'S10', title: '动作资产库 / 剧情 / 游戏', role: 'human', note: '接入通用动画资产库，直接复用于剧情演出、过场展示与游戏实机' }
    ],
    specs: [
      ['INPUT // 输入契约', '角色设定企划、世界观 Art Bible 锚点、渲染风格规范（PBR / 风格化 NPR）与目标面数预算。'],
      ['TOOLCHAIN // 标准工具链', '自主图像生成工作流 · Antigravity · AI 3D 生成 / 基础白模 · Blender（重拓扑/UV/材质/绑定）· Unity 实时渲染。'],
      ['QUALITY GATE // 质量门控', '原画定稿门控（审美与结构合理）→ 三视图比例一致 → Blender 拓扑无非流形/穿模、权重变形自然 → Unity 实时帧率与渲染风格达标。'],
      ['DELIVERABLES // 标准交付物', '原创角色原画与三视图设定集、规范拓扑与绑定的 3D 角色资产、Unity 实时渲染预制体（可复用至动作资产库 / 剧情 / 游戏）。']
    ],
    stages: [
      ['概念与拆分', '并行生图产出多套原创方案，人工定稿后强制补齐三视图、表情集与服装拆解', '避免直接“单图转 3D”导致的背面失真与结构糊成一团'],
      ['3D 精修与绑定', '用 AI 3D / 基础模型提速起型，在 Blender 内完成重拓扑、UV、专用材质、骨骼与表情形态键', '确保关节弯曲不塌陷、表情自然且贴图精度合规'],
      ['引擎实时落地', '导入 Unity 校准实时渲染材质与灯光，统一骨骼标准接入动作资产库', '一套资产无缝复用于动作库、剧情演出与游戏实机']
    ],
    links: [
      { href: '#library/tarot', label: 'Unity 实机展示：黄金黎明' },
      { href: '#library/economy', label: 'Unity 项目档案：世界根权限' }
    ]
  },
  {
    id: 'ai-code', code: 'SOP-05', tabLabel: '05 AI 编程与MCP', en: 'SPEC-DRIVEN AGENT CODING', tier: 'ai',
    title: 'Spec-Driven 多 Agent 编程与引擎桥接管线',
    summary: '拒绝黑盒“玄学写代码”：先由人工确立单一真相源契约，再编排多专职 Agent 结合文本场景与引擎 MCP 完成切片编码与自修复。',
    flow: [
      { step: 'S01', title: '单一真相源契约（GDD / 状态字段 / 架构红线）', role: 'human', note: '先锁定数据契约、系统边界与禁止修改项，作为全部 Agent 的硬约束' },
      { step: 'S02', title: '任务切片与专职 Agent 角色分工', role: 'human', note: '按架构设计、引擎编码、视觉 UX、动效精修拆出无冲突并行职责' },
      { fork: [
        { step: 'S03A', title: 'Codex / Gemini / Claude Code 切片实现', role: 'ai', note: '按单一小切片生成模块化 C# / GDScript / 前端代码，杜绝巨型失控文件' },
        { step: 'S03B', title: 'Unity / Godot 文本场景与 MCP 桥接', role: 'tool', note: '利用 .tscn / ScriptableObject 文本化与 MCP 直连编辑器读日志、查节点' }
      ]},
      { step: 'S04', title: '编译校验、语法静态检查与报错自修复', role: 'auto', note: '自动回读编译器/控制台报错与静态检查结果，闭环定位并迭代补丁' },
      { step: 'S05', title: 'Git 分支隔离审阅与人工验收合入', role: 'gate', note: '坚持功能分支开发、`git diff` 逐项复核与本地实机验收后再合并主干' }
    ],
    specs: [
      ['INPUT // 输入契约', '结构化系统规格文档（PRD/GDD）、状态字段表、代码架构红线与目标引擎版本约定。'],
      ['TOOLCHAIN // 标准工具链', 'Codex · Gemini · Claude Code · Antigravity Swarm · Unity / Godot MCP · Git 分支工作流。'],
      ['QUALITY GATE // 质量门控', '多 Agent 编辑域零碰撞；静态语法与编译零报错；禁止 AI 擅自篡改核心设计契约来迁就错误代码。'],
      ['DELIVERABLES // 标准交付物', '模块化可维护工程源码、清晰提交历史的 Git 功能分支、多视角评审与变更验收清单。']
    ],
    stages: [
      ['契约先行', '将策划意图翻译为输入/输出数据结构、状态机转换与明确红线清单', '防止长对话后期出现架构腐化与逻辑漂移'],
      ['并行编排', '读审、调研与编码按文件与职责严格隔离，避免单窗口上下文过载', '显著压缩从方案评估到原型落地周期'],
      ['版本受控', '全部改动在独立功能分支完成静态检查与实测，确认无回归后再合并', '保护核心资源包、引擎与已有稳定功能']
    ],
    links: [
      { href: '#library/sigil', label: 'Godot 工程实践：符码' },
      { href: '#mini', label: 'H5 快速原型合集（09 款）' }
    ]
  },
  {
    id: 'ai-qa', code: 'SOP-06', tabLabel: '06 Skill 与自动QA', en: 'CUSTOM SKILL & AUTO-QA PIPELINE', tier: 'ai',
    title: '自定义 Skill 编排与自动化验证闭环',
    summary: '把重复的配表核对、隔离副本跑测与多端视觉验收沉淀为可复用自定义 Skill，将“生成代码”与“自动玩/自动验”连成可信闭环。',
    flow: [
      { step: 'S01', title: '高频验证任务与验收规则抽象', role: 'human', note: '沉淀数值异常判定、配置全量求和与 UI 视口边界等可自动化检查项' },
      { step: 'S02', title: '封装标准化自定义 Skill 与脚本模板', role: 'tool', note: '固化触发规则、参数输入、隔离执行环境与结构化输出规范，跨项目复用' },
      { fork: [
        { step: 'S03A', title: '无头隔离副本大样本平衡仿真', role: 'auto', note: '自动跑通 708 次塔防受控运行、4 策略 × 3 种子对照与牌阵通关分模拟' },
        { step: 'S03B', title: '多视口自动化浏览器视觉 QA', role: 'auto', note: '覆盖桌面/平板/手机多分辨率自动测交互、核查溢出裁切与控制台报错' }
      ]},
      { step: 'S04', title: '异常指标、日志与回归差异捕获', role: 'auto', note: '输出精确像素测量、击杀/通关分布与跨步长一致性报告，定位根因' },
      { step: 'S05', title: '独立公式复算与人机边界签收', role: 'gate', note: '核心数值结果经独立脚本复算验真（误差 < 1e-7），最终由本人实机签收' }
    ],
    specs: [
      ['INPUT // 输入契约', '待测工程快照/配置表、固定随机种子与控制变量清单、多端验收红线与预期指标区间。'],
      ['TOOLCHAIN // 标准工具链', '自定义 Skill 工作流 · Python 仿真与复算脚本 · 无头引擎测试运行器 · 浏览器自动化视觉 QA。'],
      ['QUALITY GATE // 质量门控', '30/60 帧双步长复核方向一致；配置全量求和校验 0 漏项；全视口零报错零横向溢出。'],
      ['DELIVERABLES // 标准交付物', '可复用自定义 Skill 模板、隔离运行日志与 CSV 复现包、多视口量化 QA 验收报告。']
    ],
    stages: [
      ['Skill 封装', '把反复执行的配表检查、引擎约定与测试步骤写成标准 Skill 而非临时口述', '实现多项目稳定复用与零遗漏执行'],
      ['自动闭环', '通过无头跑局与多视口浏览器自动执行边界压测，替代低效手工盲点', '提早暴露如逐怪取整压力、移动端窄屏裁切等隐患'],
      ['人机底线', '明确“AI 执行与扫描、人做判断与复算”的权责边界，不轻信黑盒结论', '保证交付给玩家的数值与体验 100% 真实可靠']
    ],
    links: [
      { href: '#analysis/six-paths', label: '无头仿真实证：六道镇灵录 708 次运行' },
      { href: '#library/tarot', label: '自动化标定：黄金黎明通关分基准' }
    ]
  }
];

const WF_ROLE_LABELS = {
  human: ['人工主导', 'role-human'],
  ai: ['AI 加速', 'role-ai'],
  tool: ['工程 / DCC', 'role-tool'],
  auto: ['自动化闭环', 'role-auto'],
  gate: ['质量门控', 'role-gate']
};

const workflowDialog = el('workflowDialog');
let activeWorkflowId = 'ai-art';

function buildFlowNode(item) {
  const box = document.createElement('div');
  const [roleText, roleCls] = WF_ROLE_LABELS[item.role] || ['标准步骤', 'role-tool'];
  box.className = 'wfNode ' + roleCls;
  const head = document.createElement('div');
  head.className = 'wfNodeTop';
  const code = document.createElement('span');
  code.className = 'wfStepCode';
  code.textContent = item.step;
  const badge = document.createElement('em');
  badge.className = 'wfRoleBadge';
  badge.textContent = roleText;
  head.append(code, badge);
  const title = document.createElement('strong');
  title.textContent = item.title;
  const note = document.createElement('p');
  note.textContent = item.note;
  box.append(head, title, note);
  return box;
}

function renderWorkflowModal(wfId, withSfx = false) {
  const wf = WORKFLOW_BLUEPRINTS.find(w => w.id === wfId) || WORKFLOW_BLUEPRINTS[0];
  if (!wf || !workflowDialog) return;
  activeWorkflowId = wf.id;
  workflowDialog.dataset.tier = wf.tier;
  textOf('wfModalCode', wf.code);
  textOf('wfModalEn', wf.en);
  textOf('wfModalTitle', wf.title);
  textOf('wfModalSummary', wf.summary);

  const tabsWrap = el('wfTabs');
  if (tabsWrap && !tabsWrap.childElementCount) {
    tabsWrap.replaceChildren(...WORKFLOW_BLUEPRINTS.map(item => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.wf = item.id;
      b.className = item.tier === 'ai' ? 'wfTab isAi' : 'wfTab';
      b.textContent = item.tabLabel;
      b.onclick = () => {
        if (activeWorkflowId === item.id) return;
        renderWorkflowModal(item.id, true);
      };
      return b;
    }));
  }
  all('#wfTabs button').forEach(b => {
    const on = b.dataset.wf === wf.id;
    b.setAttribute('aria-selected', on ? 'true' : 'false');
    b.tabIndex = on ? 0 : -1;
  });

  // Render visual flowchart (supports sequential steps + parallel fork/merge brackets)
  const chart = el('wfFlowChart');
  const totalSteps = wf.flow.reduce((acc, entry) => acc + (entry.fork ? entry.fork.length : 1), 0);
  textOf('wfNodeCount', n2(totalSteps) + ' 个标准节点');
  const frag = document.createDocumentFragment();
  wf.flow.forEach((entry, idx) => {
    if (idx > 0) {
      const conn = document.createElement('div');
      conn.className = 'wfArrow';
      conn.setAttribute('aria-hidden', 'true');
      conn.textContent = '↓';
      frag.append(conn);
    }
    if (entry.fork) {
      const forkWrap = document.createElement('div');
      forkWrap.className = 'wfFork';
      const topBracket = document.createElement('div');
      topBracket.className = 'wfBracket top';
      topBracket.setAttribute('aria-hidden', 'true');
      const cols = document.createElement('div');
      cols.className = 'wfForkCols';
      entry.fork.forEach(branch => cols.append(buildFlowNode(branch)));
      const botBracket = document.createElement('div');
      botBracket.className = 'wfBracket bottom';
      botBracket.setAttribute('aria-hidden', 'true');
      forkWrap.append(topBracket, cols, botBracket);
      frag.append(forkWrap);
    } else {
      frag.append(buildFlowNode(entry));
    }
  });
  chart.replaceChildren(frag);

  // Render 4-part standardized spec matrix
  const specGrid = el('wfSpecGrid');
  specGrid.replaceChildren(...wf.specs.map(([label, body]) => {
    const card = document.createElement('div');
    card.className = 'wfSpecCard';
    const dt = document.createElement('span');
    dt.textContent = label;
    const dd = document.createElement('p');
    dd.textContent = body;
    card.append(dt, dd);
    return card;
  }));

  // Render stage-by-stage engineering standards table
  const tbody = el('wfStageRows');
  tbody.replaceChildren(...wf.stages.map(row => {
    const tr = document.createElement('tr');
    row.forEach(cell => {
      const td = document.createElement('td');
      td.textContent = cell;
      tr.append(td);
    });
    return tr;
  }));

  // Render portfolio proof links
  const linksWrap = el('wfModalLinks');
  linksWrap.replaceChildren(...(wf.links || []).map(l => {
    const a = document.createElement('a');
    a.href = l.href;
    a.textContent = l.label + ' →';
    return a;
  }));

  const bodyScroll = el('wfBody');
  if (bodyScroll) bodyScroll.scrollTop = 0;
  if (chart) chart.scrollTop = 0;
  const specScroll = find('.wfSpecScroll');
  if (specScroll) specScroll.scrollTop = 0;
  if (withSfx) playSfx('switch');
}

function openWorkflowModal(wfId) {
  if (!workflowDialog) return;
  pausePreviewVideo();
  renderWorkflowModal(wfId, false);
  playSfx('confirm');
  if (!workflowDialog.open) workflowDialog.showModal();
  workflowDialog.scrollTop = 0;
}

all('[data-wf-open]').forEach(btn => {
  btn.onclick = e => {
    e.stopPropagation();
    openWorkflowModal(btn.dataset.wfOpen);
  };
});
all('#skills .skillCard[data-wf]').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('button, a')) return;
    openWorkflowModal(card.dataset.wf);
  });
});
if (el('closeWorkflow')) el('closeWorkflow').onclick = () => { playSfx('close'); workflowDialog.close(); };
bindBackdropClose(workflowDialog);
bindTablistKeyboard('#wfTabs', 'button[role="tab"]', btn => renderWorkflowModal(btn.dataset.wf, true));

// Large Web Build Guard (for mobile / touch visitors clicking 100MB+ keyboard-mouse games)
const playGuard = el('playGuard');
let pendingPlayLink = null, pendingPlayId = '';
function openPlayGuard(playId, link) {
  pausePreviewVideo();
  const card = getByKey(playId);
  if (!card || !playGuard) return navigate(link.href, { fromCatalog: true });
  pendingPlayLink = link;
  pendingPlayId = playId;
  textOf('guardTitle', '《' + titleOf(card) + '》为桌面端大型试玩包');
  textOf('guardDesc', '首次加载约需下载 ' + buildSizes[playId] + ' 资源，且玩法依赖键盘与鼠标操作。建议在电脑端体验，或先在手机上浏览实机画面。');
  playGuard.showModal();
}
if (el('closeGuard')) el('closeGuard').onclick = () => { playSfx('close'); playGuard.close(); };
bindBackdropClose(playGuard);
if (el('guardPreviewBtn')) el('guardPreviewBtn').onclick = () => {
  playGuard.close();
  const card = getByKey(pendingPlayId);
  if (card) showPicture(card, 1, pendingPlayLink);
};
if (el('guardProceedBtn')) el('guardProceedBtn').onclick = () => {
  playGuard.close();
  if (pendingPlayLink) {
    lastAnchor = pendingPlayLink;
    playSfx('confirm');
    navigate(pendingPlayLink.href, { fromCatalog: true });
  }
};

route();
