// 练习页原位补学。关联卡不改变当前题号或输入。
const bridges = {
  C01: 'C12 C02',
  C02: 'C12 C01',
  C03: 'C19 C06',
  C04: 'C03 C12',
  C05: 'C03 C10',
  C06: 'C19',
  C07: 'C06',
  C08: 'C06',
  C09: 'C02 C13',
  C10: 'C05',
  C11: 'C12',
  C12: 'C11',
  C13: 'C01 C02',
  C14: 'C03 C04',
  C15: 'C03 C06',
  C16: 'C12 C02',
  C17: 'C03',
  C18: 'C06',
  C19: 'C20',
  C20: 'C19',
  C21: 'C19 C20',
  C22: 'C04 C03',
  C23: 'C03 C06',
  C24: 'C20 C02',
  C25: 'C19',
  C26: 'C14 C03',
  P01: 'P05 P17',
  P02: 'P01 P21',
  P03: 'P01 P17',
  P04: 'P05',
  P05: 'P04 P01',
  P06: 'P05',
  P07: 'P08',
  P08: 'P07 P22',
  P09: 'P07',
  P10: 'P07 P09',
  P11: 'P10',
  P12: 'P07',
  P13: 'P07 P01 P22',
  P14: 'P13 P23 P05',
  P15: 'P07 P13',
  P16: 'P12 P13',
  P17: 'P01',
  P18: 'P01 P05 P23',
  P19: 'P08 P13',
  P20: 'P10 P13',
  P21: 'P02 P05 P13',
  P22: 'P07 P08 P03',
  P23: 'P18 P14',
}
const secondLook = {
  C01: [
    '“发白了，说明是盐。”',
    '“加硝酸银溶液后出现白色沉淀。在给定候选范围内，说明原液含 Cl⁻。”',
    '把固体出现和原液结论分成两句。检查酸化试剂有没有引入 Cl⁻。',
  ],
  C02: [
    '“水和银盐都拆开。”',
    '“水保留 H₂O，硝酸银溶液写 Ag⁺ 和 NO₃⁻，AgCl 沉淀写整体。”',
    '易溶、强电解质、溶液状态三个条件一起看。',
  ],
  C03: [
    '“氯气被氧化，氧化了别人。”',
    '“氯气得到电子，被还原，作氧化剂。”',
    '同一个粒子的自身变化和它的作用名称容易说反。',
  ],
  C04: [
    '“试纸漂白了。”',
    '“湿润的红色纸条褪色。氯气与水反应生成的次氯酸具有漂白性。”',
    '前一句可直接观察，后一句才是解释。',
  ],
  C05: [
    '“发蓝，所以有碘离子。”',
    '“淀粉溶液变蓝，说明此时存在碘单质。检验原有 I⁻ 还需说明氧化前后的对照。”',
    '只有原液检测和转化条件都清楚，才可往回推。',
  ],
  C08: [
    '“少洗一次，结果不准。”',
    '“部分溶质残留在烧杯，转入的溶质物质的量减小，定容体积相同，浓度偏低。”',
    '把操作、发生变化的量和最终方向连起来。',
  ],
  C09: [
    '“加碳酸钠去杂质。”',
    '“使 Ca²⁺ 和过量的 Ba²⁺ 分别生成难溶的碳酸盐，再过滤除去。”',
    '把杂质名称与分离手段补全。',
  ],
  C10: [
    '“下层就是有机物。”',
    '“四氯化碳比水密度大，静置分层后下层为有机层，溶有碘时呈紫色。”',
    '先给密度条件再确定层位。',
  ],
  C13: [
    '“加钡盐发白，肯定有硫酸根。”',
    '“加入足量稀盐酸排除干扰，向所得清液中滴加氯化钡，若出现白色沉淀，则在给定范围内支持存在 SO₄²⁻。”',
    '检查第一次是否已经出现沉淀。',
  ],
  C14: [
    '“溶液没颜色说明能漂白。”',
    '“酸性高锰酸钾溶液由紫色褪至无色，说明题给 SO₂ 具有还原性。”',
    '先点名试剂。酸性高锰酸钾和品红的原理不同。',
  ],
  C16: [
    '“试纸变了，所以有铵。”',
    '“加入强碱加热，产生的气体使湿润红色石蕊试纸变蓝，说明生成氨气，原液含 NH₄⁺。”',
    '关注湿润、初色、终色、原液离子。',
  ],
  C18: [
    '“再称一次更准确。”',
    '“重复加热、冷却、称量至恒重，确认结晶水已经充分失去。”',
    '要说明重复操作检验了哪个条件。',
  ],
  C22: [
    '“是用来净化的。”',
    '“饱和食盐水用于除去混在氯气中的氯化氢，减少氯气损失。”',
    '说明去掉谁，还要留下谁。',
  ],
  C23: [
    '“阴极气体让溶液变红。”',
    '“阴极区生成 OH⁻，溶液呈碱性，无色酚酞变红。”',
    '辨别气体和溶液里的离子。',
  ],
}
function bridgesFor(l) {
  let w = secondLook[l.id]
  return (
    (w
      ? detail(
          '口语怎么改成试卷答案？',
          '<small>不完整的说法</small><p>' +
            w[0] +
            '</p><small>更准确的写法</small><div class="note">' +
            w[1] +
            '</div><p>' +
            w[2] +
            '</p>',
        )
      : '') +
    detail(
      '卡在前一步？就地补学',
      bridges[l.id]
        .split(' ')
        .map((i) => detail(L[i].title, guide(L[i])))
        .join('') +
        (l.s == 'C'
          ? '<p>看 H₂O，H 右下的 2 才表示每个水分子含两个氢原子。2H₂O 前面的 2 乘整个分子。SO₄²⁻ 右上是离子电荷。↑ 表示有气体逸出，↓ 表示有沉淀生成，⇌ 表示反应可逆。</p>'
          : '<p>v₀ 是本段开始时的速度，v 是本段结束时的速度。Δ 表示末值减初值。时间用 s，长度用 m，质量用 kg，力用 N。先选正方向，再给速度、力和加速度写正负号。</p>'),
    )
  )
}
const blank = {
  P01: ['x = v₀t + ____', '½at²，要求这一段加速度恒定。'],
  P02: ['h末秒 = ½gT² − ____', '½g(T−1 s)²。两个高度从同一个释放点算。'],
  P03: ['v²−v₀² = ____', '2ax。停车时 v 为 0，a 与初速符号相反。'],
  P05: ['a = ____ / Δt', 'Δv，先做带符号的末速度减初速度。'],
  P06: ['窄片测速 v ≈ ____', '挡光片宽度 d ÷ 挡光时间 Δt。'],
  P08: ['弹簧 F = ____，滑动摩擦 f = ____', 'kΔl、μN。Δl 是形变量大小，N 是正压力大小。'],
  P10: ['沿坡 G∥ = ____，垂直坡面 G⊥ = ____', 'mg sinθ、mg cosθ，θ 为坡面与水平面的夹角。'],
  P13: ['____ = ma，1 N = ____', 'F合，1 kg·m/s²。'],
  P15: ['向上为正，N − ____ = ma', 'mg。a 向上时 N 大于 mg。'],
  C01: ['Ag⁺ + ____ → AgBr↓，颜色为 ____', 'Br⁻，浅黄色。'],
  C02: ['CO₃²⁻ + ____ → ____↑ + H₂O', '2H⁺，CO₂。酸需足量。'],
  C03: ['Cl₂ + ____ Br⁻ → ____ Cl⁻ + Br₂', '2、2。左、右总电荷均为 −2。'],
  C04: ['Cl₂ + H₂O ⇌ ____ + ____', 'HCl + HClO。'],
  C06: ['n = m / ____ = N / ____', '摩尔质量 M，阿伏加德罗常数 Nₐ。'],
  C08: ['c = n / ____，体积单位 ____', '溶液体积 V，c 用 mol/L 时 V 用 L。'],
  C13: ['____ + SO₄²⁻ → ____↓', 'Ba²⁺，BaSO₄。'],
  C16: ['NH₄⁺ + ____ —加热→ ____↑ + H₂O', 'OH⁻，NH₃。'],
  C23: ['2NaCl + 2H₂O —通电→ ____ + ____↑ + ____↑', '2NaOH + H₂↑ + Cl₂↑。'],
}
function scheme(id) {
  let h = '',
    v = (x, y, a, b) => line(x, y, a, b, 'marker-end="url(#tip)" stroke-width="2"'),
    node = (x, y, t) => label(x, y, t),
    e = (x, y) => circle(x, y, 2.5)
  let pair = (x, y, vert = false) => (vert ? e(x, y - 5) + e(x, y + 5) : e(x - 5, y) + e(x + 5, y))
  let chlorine = (x, y, side) =>
    node(x, y + 6, 'Cl') + pair(x, y - 19) + pair(x, y + 19) + pair(x + side * 23, y, true)
  if (id == 'C21-2')
    h = chlorine(139, 84, -1) + chlorine(201, 84, 1) + pair(170, 84, true) + node(170, 151, 'Cl—Cl')
  if (id == 'C21-3')
    h =
      node(170, 93, 'Mg²⁺') +
      [77, 263]
        .map(
          (x) =>
            chlorine(x, 88, -1) +
            pair(x + 23, 88, true) +
            node(x + 43, 56, '−') +
            '<path d="M' +
            (x - 25) +
            ' 55h-9v66h9m50 0h9V55h-9"/>',
        )
        .join('')
  if (id == 'C20-1')
    h = [85, 255]
      .map(
        (x, i) =>
          node(x, 90, '+16') +
          [2, 8, i ? 8 : 6]
            .map(
              (n, j) =>
                circle(x, 85, 25 + j * 19, 'none') +
                rect(x - 10, 53 - j * 19, 20, 16, 'var(--paper)').replace('<rect', '<rect stroke="none"') +
                node(x, 65 - j * 19, n),
            )
            .join('') +
          node(x, 171, i ? 'S²⁻' : 'S'),
      )
      .join('')
  if (id == 'P07-1' || id == 'P10-3') {
    h =
      line(26, 143.5, 299, 7) +
      circle(163, 75) +
      v(163, 75, 163, 155) +
      node(177, 163, 'G') +
      v(163, 75, 131, 11) +
      node(115, 19, 'N') +
      v(163, 75, 195, 59) +
      node(219, 56, id == 'P07-1' ? 'f' : 'F')
    if (id == 'P10-3') h += v(163, 75, 131, 91) + node(114, 102, 'f')
  }
  if (id == 'P07-3')
    h =
      line(186, 14, 186, 170) +
      circle(160, 65, 26, 'none') +
      v(160, 65, 160, 145) +
      v(160, 65, 79, 65) +
      v(160, 65, 241, 65) +
      node(160, 165, 'G') +
      node(65, 69, 'N') +
      node(257, 69, 'F')
  if (id == 'P09-2')
    h =
      v(85, 151, 175, 151) +
      v(85, 151, 85, 31) +
      line(85, 31, 175, 31, dash) +
      line(175, 151, 175, 31, dash) +
      v(85, 151, 175, 31) +
      node(58, 98, '8 N') +
      node(130, 171, '6 N') +
      node(174, 86, '10 N') +
      line(235, 141, 265, 141) +
      node(251, 165, '2 N')
  if (id == 'P04-3')
    h =
      v(38, 93, 304, 93) +
      v(252, 72, 144, 72) +
      node(144, 116, '0') +
      node(252, 116, '+3') +
      node(73, 116, '−2') +
      node(204, 56, 'Δx = −3 m') +
      node(290, 124, 'x/m')
  if (id == 'P20-1')
    h =
      line(160, 82, 195, 12, dash) +
      circle(160, 82, 7) +
      v(160, 82, 160, 152) +
      v(160, 82, 195, 12) +
      node(212, 22, 'T') +
      node(176, 159, 'G')
  if (id == 'P14-3')
    h =
      v(46, 153, 314, 153) +
      v(46, 153, 46, 15) +
      line(111, 153, 280, 23, 'stroke-width="2.5"') +
      node(111, 174, 'f') +
      node(310, 174, 'F') +
      node(30, 22, 'a')
  if (['P05-3', 'P01-2', 'P18-3', 'P15-3'].includes(id)) {
    let [points, dx, dy, o, u] = {
      'P05-3': [
        [
          [0, 4],
          [2, 0],
          [3, -2],
        ],
        75,
        20,
        107,
        'v / (m/s)',
      ],
      'P01-2': [
        [
          [0, 0],
          [3, 6],
          [5, 6],
        ],
        46,
        18,
        143,
        'v / (m/s)',
      ],
      'P18-3': [
        [
          [0, 0],
          [1, 1],
          [2, 2],
          [3, 2],
          [4, 1],
        ],
        55,
        48,
        140,
        'x / m',
      ],
      'P15-3': [
        [
          [0, 0],
          [2, 2],
          [5, 2],
          [7, 0],
        ],
        34,
        48,
        140,
        'v / (m/s)',
      ],
    }[id]
    h =
      v(42, o, 315, o) +
      v(44, 158, 44, 12) +
      node(302, o + 22, 't/s') +
      node(86, 18, u) +
      node(30, o + 15, 0)
    for (let i = 0; i < points.length; i++) {
      let [t, a] = points[i],
        x = 44 + dx * t,
        y = o - dy * a
      if (i) h += line(44 + points[i - 1][0] * dx, o - dy * points[i - 1][1], x, y, 'stroke-width="2.5"')
      if (t) h += line(x, o, x, y, dash) + node(x, o + 18, t)
      if (a) h += node(26, y + 5, a) + line(44, y, x, y, dash)
      h += circle(x, y, 3)
    }
  }
  return h
    ? '<svg class="plot scheme" viewBox="0 0 340 182" aria-label="参考图"><defs><marker id="tip" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="currentColor" stroke="none"/></marker></defs>' +
        h +
        '</svg><small>参考示意 · 除力的图示外，箭头长度不作为量值依据</small>'
    : ''
}
const structures = {
  P: [
    ['行知中学', '选选选填填多算选选填填实实填综', '单选 5 · 填空 5 · 多选 1 · 实验 2 · 解答 2'],
    ['闵行区', '选选选选选选选选选填填填实实综综', '单选 9 · 填空 3 · 实验 2 · 解答 2'],
  ],
  C: [
    ['宜川中学', '填选多填填填填选实流填实', '填空 6 · 单选 2 · 多选 1 · 实验 2 · 流程 1'],
    ['同济大学第一附属中学', '选选选填填流流实', '单选 3 · 填空 2 · 流程 2 · 实验 1'],
  ],
}
function templateIDs(s, n) {
  const kind = { 选: '选择', 多: '多选', 填: '填空', 算: '计算', 实: '实验', 综: '综合', 流: '流程' }
  let ids = [],
    pool = shuffle(questions(s))
  for (let k of structures[s][n][1]) {
    let q = pool.find((q) => q.kind === kind[k] && !ids.includes(q.id))
    ids.push(q.id)
  }
  return ids
}
function templatePractice(s) {
  return (
    '<section class="box"><h2>按上海题组排列</h2><p class="muted">取公开可见题组，按题号顺序保留题型。每个题组选一道同型原创题，替换超册知识。解答含计算或综合题。可分次完成。</p>' +
    structures[s]
      .map(([name, pattern, types], n) =>
        row(
          name + ' · ' + pattern.length + ' 题',
          types,
          "start(templateIDs('" + s + "'," + n + "),'" + name + "结构练习')",
          icon('drill'),
        ),
      )
      .join('') +
    '</section>'
  )
}

const school = {
  'P13-5': [
    '西南位育',
    58685634,
    '从合力图读运动',
    'F / N',
    'M34 44H198V134H280',
    [
      ['4', 44],
      ['0', 104],
      ['−2', 134],
    ],
    3,
    104,
  ],
  'P02-5': ['华东师大一附中', 58650403, '用记录检验自由落体', '帧号|0|1|2|3;位置/m|0|0.05|0.20|0.45'],
  'P11-3': ['三林', 62742998, '夹角改变与绳的拉力', 'rope'],
  'P05-6': [
    '育才',
    62698558,
    '高度图与示重',
    'h / m',
    'M34 24Q157 128 280 128',
    [
      ['10', 24],
      ['2', 128],
      ['0', 154],
    ],
    4,
    154,
  ],
  'P15-5': [
    '川沙',
    60385664,
    '测力数据与运动阶段',
    'F / N',
    'M34 74H116V34H198V114H280',
    [
      ['600', 34],
      ['500', 74],
      ['400', 114],
    ],
    3,
    154,
  ],
  'C08-5': ['大团', 58642412, '配液与误差', '溶质|称量|目标体积;葡萄糖|9.00 g|250 mL'],
  'C04-5': ['龚路', 58636965, '褪色的不同解释', '组别|加入物|记录;甲|氯水|红 → 无色;乙|稀盐酸|红 → 无色'],
  'C12-4': [
    '浦东',
    58634289,
    '导电现象与电解质',
    '样品|灯泡;NaCl 固体|不亮;NaCl 水溶液|亮;蔗糖水溶液|不亮',
  ],
  'C06-6': ['上南', 58632778, '读配料表换算', '成分|每 100 mL;NaCl|117 mg;蔗糖|2.00 g'],
  'C02-5': [
    '三林',
    58631260,
    '离子共存的隐含条件',
    '组别|待判断离子;甲|Cu²⁺、K⁺、Cl⁻;乙|Na⁺、K⁺、CO₃²⁻;丙|Na⁺、K⁺、Cl⁻',
  ],
}
function reading(id) {
  if (id === 'P23-1') return tapeDiagram()
  if (id === 'P23-3')
    return '<table class="material"><caption>尺上位置读数</caption><tr><th>计数点</th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><th>位置 / cm</th><td>2</td><td>6</td><td>12</td><td>20</td></tr></table>'
  if (!school[id]) return ''
  const [, , title, y, line, ticks, n, zero] = school[id]
  if (!line && y != 'rope')
    return (
      '<table class="material">' +
      y
        .split(';')
        .map(
          (r, i) =>
            '<tr>' +
            r
              .split('|')
              .map((v) => (i ? '<td>' + v + '</td>' : '<th>' + v + '</th>'))
              .join('') +
            '</tr>',
        )
        .join('') +
      '</table>'
    )
  const txt = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor">${s}</text>`
  const path = (d, w = 1, dash = '') =>
    `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-dasharray="${dash || 'none'}"/>`
  let a = ''
  if (y == 'rope') {
    a =
      path('M20 42H300M21.44 42L160 122L298.56 42M160 122V146', 2) +
      path('M160 42V122', 1, '4 3') +
      path('M123.63 101A42 42 0 0 1 160 80') +
      txt(126, 75, '60°') +
      txt(160, 164, '灯 · 后一状态')
  } else {
    a = path('M34 21V' + zero + 'H311') + txt(42, 14, y) + txt(305, zero + 18, 't/s')
    for (const [v, h] of ticks) a += txt(15, h + 5, v) + path('M34 ' + h + 'H280', 0.6, '3 4')
    for (let i = 1; i <= n; i++)
      a +=
        txt(34 + (246 * i) / n, zero + 18, i) +
        path('M' + (34 + (246 * i) / n) + ' 24V' + Math.max(134, zero), 0.6, '3 4')
    a += path(line, 3)
  }
  return (
    '<svg role="img" aria-label="' +
    title +
    '" viewBox="0 0 324 180" style="display:block;width:100%;max-width:430px;margin:16px auto;font-size:14px">' +
    a +
    '</svg>' +
    (id == 'P15-5' ? '<small>纵轴表示支持力，单位为牛。仅显示 400～600 N 附近。</small>' : '')
  )
}
function schoolRow(s) {
  return row(
    subject[s] + ' · 校卷变式 5 题',
    s == 'P' ? '先读图表，再判断方向与受力' : '先读材料，再写证据和结论',
    "start(Object.keys(school).filter(i=>i[0]=='" + s + "'),'校卷变式')",
    icon('drill'),
  )
}

function diagram(height, alt, shapes) {
  return '<svg class="plot scheme concept" role="img" aria-label="' + alt +
    '" viewBox="0 0 320 ' + height + '">' + shapes + '</svg>'
}

function tapeDiagram(explain = false) {
  const points = [26, 72, 121, 174, 232, 294]
  let h = rect(10, 33, 300, 38, 'var(--paper)') + label(26, 24, 'A') + label(294, 24, 'B')
  points.forEach((x, i) => {
    h += i === 0 || i === 5 ? circle(x, 52, 5) : circle(x, 52, 3, 'none')
    if (explain && i) {
      const prev = points[i - 1]
      h += line(prev, 76, prev, 93) + line(prev, 87, x, 87) + label((x + prev) / 2, 108, i)
    }
  })
  if (explain) h += line(294, 76, 294, 93) + label(160, 136, '5 个间隔 × 0.02 s = 0.10 s')
  return diagram(explain ? 150 : 84, '计数点 A、B 之间有四个空心点', h)
}

function lessonDiagram(id) {
  if (id === 'P23') return tapeDiagram(true)
  if (id === 'P21') {
    // 二次阻力下，从静止开始 v/vₜ = tanh(gt/vₜ)。这里只画趋势。
    let curve = ''
    for (let i = 0; i <= 120; i++)
      curve += (i ? 'L' : 'M') + (38 + 2 * i) + ' ' + (145 - 106 * Math.tanh(i / 39)).toFixed(2)
    return diagram(180, '向下为正，速度由零增大，逐渐趋近终极速度，斜率逐渐减小',
      line(38, 12, 38, 145) + line(38, 145, 304, 145) + line(38, 39, 288, 39, dash) +
      label(19, 18, 'v') + label(21, 155, '0') + label(297, 164, 't') +
      label(223, 29, '终极速度') + '<path d="' + curve + '" stroke-width="2.6"/>' +
      label(193, 92, '速度仍增大') + label(193, 116, '斜率逐渐减小'))
  }
  if (id !== 'P22') return ''
  const vector = (x, dx, dy) =>
    '<g transform="translate(' + x + ' 103) rotate(' + Math.atan2(dy, dx) * 180 / Math.PI + ')">' +
    line(0, 0, Math.hypot(dx, dy), 0, 'stroke-width="2"') +
    '<path transform="translate(' + Math.hypot(dx, dy) + ' 0)" d="M0 0L-7 -3V3Z" fill="currentColor"/></g>'
  let h = line(160, 15, 160, 170, dash)
  for (let x of [78, 245]) {
    const before = x === 78
    h += label(x, 23, before ? '撤力前' : '撤力后') +
      vector(x, 0, before ? -42 : -60) + label(x - 15, before ? 65 : 51, before ? 'N₁' : 'N₂') +
      vector(x, 0, 60) + label(x + 15, 164, 'G') +
      vector(x, before ? -32 : -46, 0) + label(x - 37, 91, before ? 'f₁' : 'f₂') + circle(x, 103, 3)
    if (before) h += vector(x, 52, -39) + label(138, 58, 'F')
  }
  return diagram(206, '箱子仍向右滑。撤去斜向右上的拉力后，向上的支持力和向左的摩擦力均增大',
    h + label(160, 194, '均向右滑动 · 力的示意图'))
}
