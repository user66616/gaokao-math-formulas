// 选择性必修第一册（第11章 ~ 第13章）完整公式、二级结论技巧与高考典型例题
window.BOOK3_CHAPTERS = [
  {
    id: "ch11",
    number: "11",
    bookId: "b3",
    bookName: "选择性必修第一册",
    module: "立体几何",
    title: "空间向量与立体几何",
    subtitle: "平面法向量 · 线线角/线面角/二面角 · 空间点面距",
    examScore: "约 15 分",
    examFreq: "必考 · 100%",
    difficulty: 3,
    questionSlots: "解答题第 16 或 17 题（15 分核心拿分大题）",
    overview: "用代数坐标降维打击立体几何的利器！高考立体几何大题第(2)问几乎 100% 考查空间向量求**线面角正弦值**、**二面角余弦（或正弦）值**及**动点存在性与点面距离**。只要建系准、法向量算对，15 分稳稳落袋。",
    diagramKey: "space_vectors",
    formulaGroups: [
      {
        groupTitle: "一、空间向量坐标运算与法向量方程",
        items: [
          {
            id: "ch11-f01",
            name: "空间向量数量积、模长与夹角公式",
            tag: "核心必背",
            latex: "\\vec{a}=(x_1,y_1,z_1),\\ \\vec{b}=(x_2,y_2,z_2):\\quad \\vec{a}\\cdot\\vec{b} = x_1x_2+y_1y_2+z_1z_2, \\quad \\cos\\langle\\vec{a},\\vec{b}\\rangle = \\frac{x_1x_2+y_1y_2+z_1z_2}{\\sqrt{x_1^2+y_1^2+z_1^2}\\sqrt{x_2^2+y_2^2+z_2^2}}",
            note: "垂直与共线：$\\vec{a}\\perp\\vec{b} \\iff x_1x_2+y_1y_2+z_1z_2=0$；$\\vec{a}\\parallel\\vec{b}\\ (\\vec{b}\\neq\\vec{0}) \\iff \\vec{a}=\\lambda\\vec{b}$。"
          },
          {
            id: "ch11-f02",
            name: "平面法向量的求解方程组",
            tag: "核心必背",
            latex: "\\text{在平面 } \\alpha \\text{ 内取两不共线向量 } \\vec{u}, \\vec{v},\\text{ 设法向量 } \\vec{n}=(x,y,z):\\quad \\begin{cases} \\vec{n}\\cdot\\vec{u} = 0 \\\\ \\vec{n}\\cdot\\vec{v} = 0 \\end{cases}",
            note: "**铁律校验**：赋特值算出 $\\vec{n}$ 后的下一秒，**必须口算把 $\\vec{n}$ 代回与 $\\vec{u}, \\vec{v}$ 做点乘验零**！法向量一旦错一个符号，后面 8 分全军覆没。"
          }
        ]
      },
      {
        groupTitle: "二、空间三大角与两大距离公式（分清 sin 与 cos！）",
        items: [
          {
            id: "ch11-f03",
            name: "异面直线所成角 $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right]$（余弦加绝对值）",
            tag: "核心必背",
            latex: "\\cos\\theta = |\\cos\\langle\\vec{u},\\vec{v}\\rangle| = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|}",
            note: "注意异面直线所成角范围是 $(0, \\frac{\\pi}{2}]$（无钝角！），故余弦值**恒非负**，分子必加绝对值！"
          },
          {
            id: "ch11-f04",
            name: "直线与平面所成角 $\\theta \\in \\left[0, \\frac{\\pi}{2}\\right]$（正弦 = 向量余弦绝对值）",
            tag: "核心必背",
            latex: "\\sin\\theta = |\\cos\\langle\\vec{u},\\vec{n}\\rangle| = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|} \\qquad (\\vec{u}\\text{ 为直线方向向量},\\ \\vec{n}\\text{ 为平面法向量})",
            note: "**考场头号易错点**：算出来的是线面角的 **$\\sin\\theta$** 而不是 $\\cos\\theta$！若题目问“线面角的余弦值”，必须再用 $\\cos\\theta = \\sqrt{1-\\sin^2\\theta}$ 转一步！"
          },
          {
            id: "ch11-f05",
            name: "平面与平面的夹角 vs 二面角公式",
            tag: "核心必背",
            latex: "|\\cos\\theta| = |\\cos\\langle\\vec{n}_1,\\vec{n}_2\\rangle| = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}; \\qquad \\sin\\theta = \\sqrt{1 - \\cos^2\\langle\\vec{n}_1,\\vec{n}_2\\rangle}",
            note: "新教材区分：① 问「平面 $\\alpha$ 与平面 $\\beta$ 的**夹角**」范围是 $[0, \\frac{\\pi}{2}]$，余弦必取正值；② 问「**二面角** $A-l-B$ 的余弦值」范围是 $[0, \\pi]$，需观察图形判断是锐二面角（取正）还是钝二面角（取负）！"
          },
          {
            id: "ch11-f06",
            name: "点到平面的距离与点到直线的距离公式",
            tag: "核心必背",
            latex: "d_{\\text{点到面}} = \\frac{|\\overrightarrow{AP}\\cdot\\vec{n}|}{|\\vec{n}|} \\ (A\\in\\alpha); \\qquad d_{\\text{点到线}} = \\sqrt{|\\overrightarrow{AP}|^2 - \\left(\\frac{|\\overrightarrow{AP}\\cdot\\vec{u}|}{|\\vec{u}|}\\right)^2}",
            note: "平行线面距离、两平行平面距离均可任取一点转化为「点到平面的距离」$d = \\frac{|\\overrightarrow{AP}\\cdot\\vec{n}|}{|\\vec{n}|}$。"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch11-t01",
        type: "秒杀技巧",
        title: "法向量 3 秒口算双绝招：外积叉乘口诀 & 截距式平面直出法",
        scenario: "解答立体几何大题草稿纸快速求平面法向量 $\\vec{n}$。",
        formula: "\\begin{cases} \\text{① 叉乘法：} \\vec{u}=(x_1,y_1,z_1),\\ \\vec{v}=(x_2,y_2,z_2) \\implies \\vec{n} = (y_1z_2-z_1y_2,\\ z_1x_2-x_1z_2,\\ x_1y_2-y_1x_2) \\\\ \\text{② 截距法：平面过三轴 } (a,0,0),\\,(0,b,0),\\,(0,0,c) \\implies \\text{平面方程 } \\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1 \\implies \\vec{n}=\\left(\\dfrac{1}{a},\\dfrac{1}{b},\\dfrac{1}{c}\\right) \\end{cases}",
        detail: "叉乘记忆法：把 $(x_1,y_1,z_1,x_1,y_1,z_1)$ 与 $(x_2,y_2,z_2,x_2,y_2,z_2)$ 上下对齐写两遍，**掐头去尾**，中间依次算三个 $2\\times 2$ 交叉相减，再约去公因数即可！若是过三坐标轴的斜面，用**截距倒数法** 1 秒钟写出法向量！"
      },
      {
        id: "ch11-t02",
        type: "通法套路",
        title: "棱上动点探索题「$\\lambda$ 单参数标点法」",
        scenario: "问“在线段 $PC$ 上是否存在点 $M$，使得直线/平面满足某角度条件？若存在求出 $\\frac{PM}{PC}$”。",
        formula: "\\text{设 } \\overrightarrow{PM} = \\lambda\\overrightarrow{PC}\\ (\\lambda \\in [0, 1]) \\implies M = P + \\lambda(C - P) = (1-\\lambda)P + \\lambda C",
        detail: "千万别设 $M(x,y,z)$ 三个未知数！直接用定比分点单参数 $\\lambda \\in [0,1]$ 写出点 $M$ 的坐标，代入线面角或二面角公式得到关于 $\\lambda$ 的一元二次方程，解出 $\\lambda \\in [0,1]$ 的根即为所求比例！"
      }
    ],
    examples: [
      {
        id: "ch11-e01",
        source: "新高考Ⅰ/Ⅱ卷 第16/17题标准范本 · 空间向量全流程",
        qType: "解答题",
        difficulty: "中档",
        targetFormulas: ["线面垂直判定", "截距式/方程法求法向量", "线面角与点面距"],
        question: "在四棱锥 $P - ABCD$ 中，$PA \\perp$ 底面 $ABCD$，$AD \\parallel BC$，$AB \\perp AD$，且 $PA = AB = BC = 2$，$AD = 4$。\n（1）求证：$CD \\perp$ 平面 $PAC$；\n（2）求直线 $PC$ 与平面 $PBD$ 所成角的正弦值，以及点 $A$ 到平面 $PBD$ 的距离。",
        hint: "以 $A$ 为原点，$AB, AD, AP$ 为 $x, y, z$ 轴建系！注意平面 $PBD$ 恰好过三坐标轴上的点 $B(2,0,0), D(0,4,0), P(0,0,2)$！",
        answer: "（1）见证明；（2）线面角正弦值为 $\\dfrac{\\sqrt{3}}{9}$，点 $A$ 到平面 $PBD$ 距离为 $\\dfrac{4}{3}$",
        steps: [
          "（1）几何证明：在直角梯形 $ABCD$ 中，易算得 $AC = \\sqrt{AB^2+BC^2} = 2\\sqrt{2}$，过 $C$ 作 $CE\\perp AD$ 于 $E$，则 $CE=2, ED=2 \\implies CD = 2\\sqrt{2}$。因 $AC^2 + CD^2 = 8 + 8 = 16 = AD^2$，故 $CD \\perp AC$。又 $PA \\perp$ 底面 $ABCD$，$CD \\subset$ 底面 $ABCD$，故 $PA \\perp CD$。因 $PA \\cap AC = A$，$PA,AC \\subset$ 平面 $PAC$，所以 $CD \\perp$ 平面 $PAC$。",
          "（2）规范建系：因 $PA\\perp$ 底面且 $AB\\perp AD$，以 $A$ 为坐标原点，$\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AP}$ 方向分别为 $x, y, z$ 轴正方向建立空间直角坐标系。各点坐标：$A(0,0,0),\\ B(2,0,0),\\ C(2,2,0),\\ D(0,4,0),\\ P(0,0,2)$。",
          "求平面 $PBD$ 法向量：$\\overrightarrow{PB} = (2, 0, -2)$，$\\overrightarrow{PD} = (0, 4, -2)$。设法向量 $\\vec{n}=(x,y,z)$，由 $\\begin{cases} 2x - 2z = 0 \\\\ 4y - 2z = 0 \\end{cases}$，令 $y=1$，得 $z=2, x=2$，即 $\\vec{n} = (2, 1, 2)$（点乘验零：$4-4=0,\\ 4-4=0$ 无误，$|\\vec{n}|=3$）。",
          "求线面角正弦值：$\\overrightarrow{PC} = (2, 2, -2)$，$|\\overrightarrow{PC}| = 2\\sqrt{3}$。设直线 $PC$ 与平面 $PBD$ 所成角为 $\\theta$，则 $\\sin\\theta = |\\cos\\langle\\overrightarrow{PC},\\vec{n}\\rangle| = \\dfrac{|2\\times 2 + 2\\times 1 + (-2)\\times 2|}{2\\sqrt{3}\\times 3} = \\dfrac{2}{6\\sqrt{3}} = \\dfrac{\\sqrt{3}}{9}$。",
          "求点到平面距离：$\\overrightarrow{AP} = (0, 0, 2)$，点 $A$ 到平面 $PBD$ 的距离 $d = \\dfrac{|\\overrightarrow{AP}\\cdot\\vec{n}|}{|\\vec{n}|} = \\dfrac{|0+0+4|}{3} = \\dfrac{4}{3}$。"
        ],
        fastMethod: "【截距法 1 秒验算法向量】平面 $PBD$ 过三轴截距 $B(2,0,0), D(0,4,0), P(0,0,2)$，平面方程为 $\\frac{x}{2}+\\frac{y}{4}+\\frac{z}{2}=1$，同乘 $4$ 得 $2x+y+2z=4$，直接读出法向量 $\\vec{n}=(2,1,2)$ 及原点到面距离 $d = \\frac{4}{\\sqrt{2^2+1^2+2^2}} = \\frac{4}{3}$！"
      }
    ]
  },

  {
    id: "ch12",
    number: "12",
    bookId: "b3",
    bookName: "选择性必修第一册",
    module: "解析几何",
    title: "直线和圆的方程",
    subtitle: "点线距离 · 对称问题 · 圆的切线与切点弦 · 圆上最值",
    examScore: "约 5 ~ 10 分",
    examFreq: "必考 · 100%",
    difficulty: 3,
    questionSlots: "单选/多选/填空 1~2 题",
    overview: "解析几何的“几何优先区”——研究圆的问题**切忌盲目联立韦达定理**！95% 的直线与圆考题依靠「圆心到直线距离 $d$、半径 $r$、半弦长 $\\frac{|AB|}{2}$ 构成的勾股直角三角形」以及切点弦极线性质即可优雅秒解。",
    diagramKey: "line_circle",
    formulaGroups: [
      {
        groupTitle: "一、直线方程、位置关系与距离公式",
        items: [
          {
            id: "ch12-f01",
            name: "斜率与直线方程的五种形式及适用盲区",
            tag: "核心必背",
            latex: "k = \\tan\\alpha = \\frac{y_2-y_1}{x_2-x_1}; \\quad y-y_0=k(x-x_0); \\quad \\frac{x}{a}+\\frac{y}{b}=1\\ (ab\\neq 0); \\quad Ax+By+C=0\\ (A^2+B^2\\neq 0)",
            note: "两大漏解重灾区：① 设点斜式或斜截式 $y=kx+b$ 时，必单独检验**斜率不存在**（$x=x_0$）的铅垂线；② 题目说“在两坐标轴上截距相等（或成倍数）”，**千万别漏掉过原点 $(0,0)$（截距均为 $0$）**的直线 $y=kx$！"
          },
          {
            id: "ch12-f02",
            name: "一般式下两直线平行与垂直的充要条件",
            tag: "核心必背",
            latex: "l_1: A_1x+B_1y+C_1=0,\\ l_2: A_2x+B_2y+C_2=0:\\quad \\begin{cases} l_1 \\parallel l_2 \\iff A_1B_2 - A_2B_1 = 0 \\text{ 且 } A_1C_2 - A_2C_1 \\neq 0 \\\\ l_1 \\perp l_2 \\iff A_1A_2 + B_1B_2 = 0 \\end{cases}",
            note: "含参直线判断平行垂直永远用**一般式交叉乘积**，彻底规避分母斜率为零的分类讨论！注意平行算完参数必须代回排除两直线**重合**！"
          },
          {
            id: "ch12-f03",
            name: "点到直线距离与两平行直线间距离公式",
            tag: "核心必背",
            latex: "d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}; \\qquad d_{\\text{平行线}} = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}} \\quad (\\text{前提：两直线 } x, y \\text{ 系数必须先化为完全相同！})",
            note: "易错点：求 $2x-y+3=0$ 与 $4x-2y-1=0$ 的距离时，必须先把第一条同乘 $2$ 化为 $4x-2y+6=0$，再算 $\\frac{|6-(-1)|}{\\sqrt{16+4}} = \\frac{7}{2\\sqrt{5}}$！"
          }
        ]
      },
      {
        groupTitle: "二、圆的方程、弦长与两圆位置关系",
        items: [
          {
            id: "ch12-f04",
            name: "圆的标准方程与一般方程",
            tag: "核心必背",
            latex: "(x-a)^2 + (y-b)^2 = r^2; \\qquad x^2 + y^2 + Dx + Ey + F = 0 \\iff \\text{圆心 } \\left(-\\frac{D}{2}, -\\frac{E}{2}\\right),\\ r = \\frac{1}{2}\\sqrt{D^2+E^2-4F}",
            note: "二元二次方程表示真圆的隐含前提：**$D^2 + E^2 - 4F > 0$**（含参圆题必列此不等式！）。"
          },
          {
            id: "ch12-f05",
            name: "直线被圆截得的弦长公式与圆外切线长公式",
            tag: "核心必背",
            latex: "|AB| = 2\\sqrt{r^2 - d^2} \\quad (d\\text{ 为圆心到直线距离}); \\qquad \\text{圆外一点 } P \\text{ 的切线长 } |PT| = \\sqrt{|PC|^2 - r^2}",
            note: "过圆内一定点 $M$ 的所有弦中：过圆心的直径**最长**（$2r$），**与 $CM$ 垂直的弦最短**（$2\\sqrt{r^2 - |CM|^2}$）！"
          },
          {
            id: "ch12-f06",
            name: "两圆位置关系的五档判别与公共弦直线方程",
            tag: "高频考点",
            latex: "|r_1-r_2| < |C_1C_2| < r_1+r_2 \\iff \\text{两圆相交}; \\qquad \\text{两圆一般式直接相减} \\implies \\text{公共弦所在直线方程}",
            note: "公切线条数速查：外离 **4** 条、外切 **3** 条、相交 **2** 条、内切 **1** 条、内含 **0** 条（高考常考由“恰有3条公切线”翻译为外切 $|C_1C_2|=r_1+r_2$）！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch12-t01",
        type: "二级结论",
        title: "「替换一半」万能法则：圆上切线方程与圆外切点弦（极线）方程",
        scenario: "过圆 $(x-a)^2+(y-b)^2=r^2$ 上一点 $P(x_0,y_0)$ 求切线，或过圆外一点 $P(x_0,y_0)$ 作两条切线求两切点连线 $AB$ 的方程。",
        formula: "(x_0 - a)(x - a) + (y_0 - b)(y - b) = r^2 \\qquad (\\text{特例 } x^2+y^2=r^2 \\implies x_0 x + y_0 y = r^2)",
        detail: "极为神奇的射影几何统一结论！把 $(x-a)^2$ 拆成 $(x_0-a)(x-a)$：若 $P(x_0,y_0)$ 在**圆上**，该方程就是**切线方程**；若 $P(x_0,y_0)$ 在**圆外**，同一个方程就是**两切点连成的切点弦 $AB$ 所在直线方程**！大题两步即可推导：以 $CP$ 为直径作圆与原圆方程相减即得。"
      },
      {
        id: "ch12-t02",
        type: "秒杀技巧",
        title: "斜率为 $\\pm 1$ 直线对称点「反解直代秒出法」与阿波罗尼斯圆",
        scenario: "求点 $(x_0, y_0)$ 关于直线 $x \\pm y + C = 0$ 的对称点；或动点到两定点距离之比 $\\frac{|PA|}{|PB|} = \\lambda\\ (\\lambda>0, \\lambda\\neq 1)$。",
        formula: "\\begin{cases} \\text{关于 } x - y + C = 0 \\text{ 对称：由 } x=y-C,\\ y=x+C \\implies \\text{对称点 } (y_0 - C,\\ x_0 + C) \\\\ \\text{阿氏圆：} |PA| = \\lambda|PB|\\ (\\lambda\\neq 1) \\implies \\text{以直线 } AB \\text{ 上内、外分点 } M, N \\text{ 为直径端点的圆} \\end{cases}",
        detail: "当对称轴斜率为 $\\pm 1$（如 $x+y-3=0$）时，根本不用列中点+垂直二元一次方程组！直接从直线方程解出 $x = 3-y,\\ y = 3-x$，把原坐标 $(1, 4)$ 代进去，瞬间得出对称点为 $(3-4, 3-1) = (-1, 2)$，3 秒收工！"
      }
    ],
    examples: [
      {
        id: "ch12-e01",
        source: "新高考高频压轴小题 · 圆外动点切点弦过定点与最短弦长",
        qType: "多选题",
        difficulty: "拔高",
        targetFormulas: ["切点弦方程 x₀x+y₀y=r²", "分离参数求定点", "圆内最短弦长"],
        question: "已知动点 $P$ 在直线 $l: x + y - 4 = 0$ 上运动，过点 $P$ 作圆 $O: x^2 + y^2 = 4$ 的两条切线，切点分别为 $A, B$，则下列说法正确的有（ ）",
        options: [
          "A. 四边形 $OAPB$ 面积的最小值为 $2$",
          "B. 切线长 $|PA|$ 的最小值为 $2$",
          "C. 直线 $AB$ 恒过定点 $(1, 1)$",
          "D. 弦长 $|AB|$ 的最小值为 $2\\sqrt{2}$"
        ],
        correctOption: [1, 2, 3],
        hint: "圆心 $O$ 到直线 $l$ 的最小距离 $|OP|_{\\min} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$。写出切点弦 $x_0 x + y_0 y = 4$ 并代入 $y_0 = 4 - x_0$ 分离参数 $x_0$！",
        answer: "BCD",
        steps: [
          "判 A、B（切线长与四边形面积最值）：圆 $O$ 半径 $r=2$，圆心到直线 $l$ 的最短距离 $|OP|_{\\min} = \\dfrac{|0+0-4|}{\\sqrt{1^2+1^2}} = 2\\sqrt{2}$。切线长 $|PA| = \\sqrt{|OP|^2 - r^2} \\ge \\sqrt{8 - 4} = 2$（B 正确）；四边形面积 $S_{OAPB} = 2 S_{\\triangle OAP} = 2 \\times \\dfrac{1}{2} r |PA| = r|PA| = 2|PA| \\ge 4$（非 $2$，故 A 错误）。",
          "判 C（切点弦恒过定点）：设 $P(x_0, y_0)$，则 $x_0 + y_0 = 4$。由替换一半法则知切点弦 $AB$ 方程为 $x_0 x + y_0 y = 4$，代入 $y_0 = 4 - x_0$ 整理得 $x_0(x - y) + (4y - 4) = 0$。令 $\\begin{cases} x-y=0 \\\\ 4y-4=0 \\end{cases}$，解得定点 $M(1, 1)$（C 正确）。",
          "判 D（最短切点弦长）：因直线 $AB$ 恒过圆内定点 $M(1,1)$，且 $|OM| = \\sqrt{1^2+1^2} = \\sqrt{2} < r$，当 $AB \\perp OM$ 时弦长最短，$|AB|_{\\min} = 2\\sqrt{r^2 - |OM|^2} = 2\\sqrt{4 - 2} = 2\\sqrt{2}$（D 正确）。故选 BCD。"
        ],
        fastMethod: "【等面积法双向验证 D】在 $\\text{Rt}\\triangle OAP$ 中，由等面积法 $|OP|\\cdot\\frac{|AB|}{2} = r|PA| \\implies |AB| = \\frac{2r\\sqrt{|OP|^2-r^2}}{|OP|} = 4\\sqrt{1 - \\frac{4}{|OP|^2}}$，当 $|OP|$ 取最小值 $2\\sqrt{2}$ 时，$|AB|_{\\min} = 4\\sqrt{1-\\frac{1}{2}} = 2\\sqrt{2}$，与定点弦法结论完全一致！"
      }
    ]
  },

  {
    id: "ch13",
    number: "13",
    bookId: "b3",
    bookName: "选择性必修第一册",
    module: "解析几何",
    title: "圆锥曲线的方程",
    subtitle: "椭圆·双曲线·抛物线 · 离心率 · 焦点弦与点差法 · 联立韦达与齐次化",
    examScore: "约 17 ~ 22 分",
    examFreq: "必考压轴 · 100%",
    difficulty: 5,
    questionSlots: "单选 1 题 + 多选/填空 1 题 + 解答第 18 或 19 题（17 分重头大题）",
    overview: "高考数学计算量与几何洞察力的双重巅峰！小题聚焦「第一定义+余弦定理求离心率、双曲线渐近线、抛物线焦点弦」；17 分大题聚焦「直线与椭圆/双曲线/抛物线联立、弦长面积最值、斜率积和与定点定值问题」。",
    diagramKey: "conic_sections",
    formulaGroups: [
      {
        groupTitle: "一、椭圆、双曲线、抛物线标准性质总表",
        items: [
          {
            id: "ch13-f01",
            name: "椭圆标准方程、第一定义、参数关系与焦点三角形面积",
            tag: "核心必背",
            latex: "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\ (a>b>0):\\quad |PF_1|+|PF_2|=2a,\\quad a^2 = b^2 + c^2,\\quad e=\\frac{c}{a}\\in(0,1),\\quad S_{\\triangle PF_1F_2} = b^2\\tan\\frac{\\theta}{2}",
            note: "通径长（过焦点垂直于长轴的弦长）$= \\frac{2b^2}{a}$；椭圆上动点到左/右焦点的距离范围为 $[a-c,\\ a+c]$（近日点与远日点）！"
          },
          {
            id: "ch13-f02",
            name: "双曲线标准方程、渐近线、焦点到渐近线距离与焦点三角形",
            tag: "核心必背",
            latex: "\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1:\\quad ||PF_1|-|PF_2||=2a,\\quad c^2 = a^2 + b^2,\\quad e=\\frac{c}{a}=\\sqrt{1+\\frac{b^2}{a^2}}>1,\\quad S_{\\triangle PF_1F_2} = \\frac{b^2}{\\tan\\frac{\\theta}{2}}",
            note: "黄金几何结论：焦点在 $x$ 轴渐近线为 $y = \\pm\\frac{b}{a}x$（焦点在 $y$ 轴 $\\frac{y^2}{a^2}-\\frac{x^2}{b^2}=1$ 渐近线为 $y=\\pm\\frac{a}{b}x$！）；**双曲线焦点到渐近线的距离恒等于 $b$**，垂足到原点距离恒等于 $a$！"
          },
          {
            id: "ch13-f03",
            name: "抛物线标准方程、焦点准线与焦半径转化（定义第一！）",
            tag: "核心必背",
            latex: "y^2 = 2px\\ (p>0):\\quad \\text{焦点 } F\\left(\\frac{p}{2}, 0\\right),\\ \\text{准线 } x = -\\frac{p}{2},\\ e=1,\\ \\text{焦半径 } |PF| = x_0 + \\frac{p}{2}",
            note: "易错提醒：给 $y = ax^2$（如 $y = 4x^2$）时，**必须先化为标准形式 $x^2 = \\frac{1}{4}y$**，此时 $2p = \\frac{1}{4} \\implies \\frac{p}{2} = \\frac{1}{16}$，焦点为 $(0, \\frac{1}{16})$，千万别直接拿 $4$ 当 $2p$！"
          },
          {
            id: "ch13-f04",
            name: "直线与圆锥曲线相交的双向弦长公式与焦点三角形面积",
            tag: "核心必背",
            latex: "|AB| = \\sqrt{1+k^2}\\,|x_1 - x_2| = \\sqrt{1+k^2}\\cdot\\frac{\\sqrt{\\Delta}}{|A|} = \\sqrt{1+m^2}\\,|y_1 - y_2| \\quad (\\text{反设直线 } x = my + t)",
            note: "水平拆三角形面积公式：直线 $x = my + t$ 过 $x$ 轴定点 $T(t,0)$ 时，$S_{\\triangle OAB} = \\frac{1}{2}|OT|\\cdot|y_1 - y_2|$，无需算点到直线距离和弦长，运算量立砍一半！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch13-t01",
        type: "二级结论",
        title: "第三定义与点差法：中点弦斜率之积定值公式",
        scenario: "涉及圆锥曲线的弦 $AB$ 的中点 $M(x_0, y_0)$，或关于原点对称的两点 $A, B$ 与曲线上动点 $P$ 的斜率之积。",
        formula: "\\begin{cases} \\text{椭圆 } \\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1: & k_{AB}\\cdot k_{OM} = k_{PA}\\cdot k_{PB} = -\\dfrac{b^2}{a^2} = e^2 - 1 \\\\ \\text{双曲线 } \\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1: & k_{AB}\\cdot k_{OM} = k_{PA}\\cdot k_{PB} = \\dfrac{b^2}{a^2} = e^2 - 1 \\\\ \\text{抛物线 } y^2 = 2px: & k_{AB} = \\dfrac{p}{y_0} \\end{cases}",
        detail: "椭圆与双曲线的斜率之积公式统一等于 **$\\pm\\frac{b^2}{a^2}$（焦点在 $x$ 轴时统一为 $e^2 - 1$）**！大题书写只需设 $A(x_1,y_1), B(x_2,y_2)$ 代入曲线方程作差因式分解（即“点差法”），3 行代码搞定，但注意双曲线点差法算出直线后**必须代回检验 $\\Delta > 0$**（防止中点落在无交点区域）！"
      },
      {
        id: "ch13-t02",
        type: "二级结论",
        title: "抛物线焦点弦五大黄金秒杀公式 & 定比分点角度公式",
        scenario: "过抛物线 $y^2 = 2px\\ (p>0)$ 焦点 $F$、倾斜角为 $\\theta$ 的直线交曲线于 $A, B$，或给出 $|AF| = \\lambda|BF|$。",
        formula: "|AB| = x_1+x_2+p = \\frac{2p}{\\sin^2\\theta}; \\quad \\frac{1}{|AF|}+\\frac{1}{|BF|} = \\frac{2}{p}; \\quad x_1x_2 = \\frac{p^2}{4},\\ y_1y_2 = -p^2; \\quad e|\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|",
        detail: "最后一个公式 **$|e\\cos\\theta| = \\frac{\\lambda - 1}{\\lambda + 1}$**（$\\lambda = \\frac{|AF|}{|BF|} \\ge 1$）对**椭圆、双曲线、抛物线（$e=1$）三曲线通用**！只要题干给过焦点直线被焦点分成 $3:1$（$\\lambda=3$），立刻得出 $e|\\cos\\theta| = \\frac{3-1}{3+1} = \\frac{1}{2}$，10 秒秒杀离心率或直线斜率！"
      },
      {
        id: "ch13-t03",
        type: "通法套路",
        title: "解析几何大题三大减负核武器：反设直线 · 非对称韦达 · 平移齐次化",
        scenario: "解答第 18/19 题（17 分圆锥曲线压轴）：斜率之和或斜率之积为常数证直线过定点。",
        formula: "\\text{椭圆顶点 } A(a,0),\\ k_{AM}\\cdot k_{AN} = -1 \\implies \\text{直线 } MN \\text{ 恒过定点 } \\left(\\frac{a(a^2-b^2)}{a^2+b^2},\\, 0\\right)",
        detail: "① **反设直线 $x = my + t$**：过水平轴附近或斜率可能不存在时反设，天然包含铅垂线（$m=0$），只需检验水平线（斜率为 $0$）；② **平移齐次化**：遇到过曲线上定点 $P(x_0,y_0)$ 的两弦满足 $k_1+k_2=C$ 或 $k_1 k_2 = C$，将坐标系平移至新原点 $P$，用直线 $mx'+ny'=1$ 齐次化曲线一次项，直接得到关于斜率 $k=\\frac{y'}{x'}$ 的一元二次方程，计算量骤降 70%！"
      }
    ],
    examples: [
      {
        id: "ch13-e01",
        source: "高考高频秒杀题 · 抛物线焦点弦定比分点",
        qType: "单选题",
        difficulty: "中档",
        targetFormulas: ["焦点弦定比分点公式", "焦点弦长 2p/sin²θ"],
        question: "过抛物线 $C: y^2 = 4x$ 的焦点 $F$ 作直线 $l$ 交 $C$ 于 $A, B$ 两点（点 $A$ 在第一象限），若 $|AF| = 3|BF|$，则弦长 $|AB| =$（ ）",
        options: [
          "A. $4$",
          "B. $\\dfrac{14}{3}$",
          "C. $\\dfrac{16}{3}$",
          "D. $6$"
        ],
        correctOption: 2,
        hint: "$y^2=4x \\implies p=2$。利用焦半径倒数和 $\\frac{1}{|AF|}+\\frac{1}{|BF|}=\\frac{2}{p}$ 或角度公式 $\\cos\\theta = \\frac{\\lambda-1}{\\lambda+1}$ 一步出结果！",
        answer: "C（即 $\\dfrac{16}{3}$）",
        steps: [
          "确定参数：由 $y^2 = 4x$ 知 $2p = 4 \\implies p = 2$，焦点 $F(1, 0)$。",
          "解法一（焦半径调和性质秒杀）：由 $\\dfrac{1}{|AF|} + \\dfrac{1}{|BF|} = \\dfrac{2}{p} = 1$，将 $|AF| = 3|BF|$ 代入得 $\\dfrac{1}{3|BF|} + \\dfrac{1}{|BF|} = 1 \\implies \\dfrac{4}{3|BF|} = 1 \\implies |BF| = \\dfrac{4}{3}$。",
          "从而 $|AF| = 3 \\times \\dfrac{4}{3} = 4$，故弦长 $|AB| = |AF| + |BF| = 4 + \\dfrac{4}{3} = \\dfrac{16}{3}$，选 C！"
        ],
        fastMethod: "【角度公式同解】由 $\\lambda=3,\\ e=1$ 得 $\\cos\\theta = \\dfrac{3-1}{3+1} = \\dfrac{1}{2} \\implies \\theta = 60^\\circ$（顺带求出斜率 $k=\\tan 60^\\circ=\\sqrt{3}$），故 $|AB| = \\dfrac{2p}{\\sin^2 60^\\circ} = \\dfrac{4}{3/4} = \\dfrac{16}{3}$！"
      },
      {
        id: "ch13-e02",
        source: "新高考解析几何压轴母题 · 椭圆斜率垂直与直线恒过定点",
        qType: "解答题",
        difficulty: "压轴",
        targetFormulas: ["反设直线 x=ty+s", "韦达定理因式约分", "平移齐次化"],
        question: "已知椭圆 $C: \\dfrac{x^2}{4} + y^2 = 1$ 的右顶点为 $A(2, 0)$，不过点 $A$ 的动直线 $l$ 与椭圆 $C$ 交于 $M, N$ 两点。若 $AM \\perp AN$，证明：直线 $l$ 恒过某一定点，并求出该定点坐标。",
        hint: "若直线 $l$ 水平（$y=c$），由对称性易验证 $k_{AM}k_{AN}=\\frac{1}{4}\\neq -1$，故可反设直线 $l: x = ty + s\\ (s \\neq 2)$ 联立，在 $\\overrightarrow{AM}\\cdot\\overrightarrow{AN}=0$ 中必能提出公因式 $(s-2)$！",
        answer: "直线 $l$ 恒过定点 $\\left(\\dfrac{6}{5},\\, 0\\right)$",
        steps: [
          "排除水平线并反设直线：若直线 $l$ 斜率为 $0$（即 $y=c$），由椭圆方程 $4-x_1^2 = 4c^2$ 得 $k_{AM}k_{AN} = \\dfrac{c^2}{x_1^2-4} = -\\dfrac{1}{4}$？注意 $M(-x_1,c), N(x_1,c)$，则 $( -x_1-2 )( x_1-2 ) = 4 - x_1^2 = 4c^2 > 0$，故 $\\overrightarrow{AM}\\cdot\\overrightarrow{AN} = 5c^2 > 0$，不满足垂直。故可设直线 $l: x = ty + s\\ (s \\neq 2)$，设 $M(x_1,y_1), N(x_2,y_2)$。",
          "联立方程写韦达定理：将 $x = ty + s$ 代入 $x^2 + 4y^2 = 4$，整理得 $(t^2 + 4)y^2 + 2tsy + (s^2 - 4) = 0$。其中 $\\Delta = 16(t^2 - s^2 + 4) > 0$，$y_1 + y_2 = -\\dfrac{2ts}{t^2+4}$，$y_1 y_2 = \\dfrac{s^2-4}{t^2+4}$。",
          "翻译垂直条件：由 $AM \\perp AN$ 得 $\\overrightarrow{AM}\\cdot\\overrightarrow{AN} = (x_1-2)(x_2-2) + y_1 y_2 = 0$。将 $x_i - 2 = ty_i + (s - 2)$ 代入展开：$(t^2+1)y_1y_2 + t(s-2)(y_1+y_2) + (s-2)^2 = 0$。",
          "整体代换并提取公因式 $(s-2)$：两边同乘 $(t^2+4)$ 得 $(t^2+1)(s^2-4) - 2t^2s(s-2) + (s-2)^2(t^2+4) = 0$。因直线不过 $A(2,0)$，故 $s \\neq 2$，两边同除以 $(s-2)$ 得 $(t^2+1)(s+2) - 2t^2s + (s-2)(t^2+4) = 0$。",
          "化简得定点：展开括号合并同类项，所有含 $t^2$ 的项 $(s - 2s + s + 2 - 2)t^2 = 0$ 全部抵消，剩余 $5s - 6 = 0 \\implies s = \\dfrac{6}{5}$（满足 $\\Delta > 0$）。故直线 $l: x = ty + \\dfrac{6}{5}$ 恒过定点 $\\left(\\dfrac{6}{5},\\, 0\\right)$。"
        ],
        fastMethod: "【平移齐次化 30 秒极速证法】令 $x' = x-2,\\ y' = y$，椭圆化为 $\\frac{1}{4}x'^2 + y'^2 + x' = 0$。设直线 $l: mx' + ny' = 1$ 齐次化一次项得 $\\left(\\frac{1}{4}+m\\right)x'^2 + nx'y' + y'^2 = 0$，同除以 $x'^2$ 得 $k^2 + nk + \\left(m+\\frac{1}{4}\\right) = 0$。由 $k_{AM}k_{AN} = m + \\frac{1}{4} = -1 \\implies m = -\\frac{5}{4}$，令 $y'=0$ 得 $x' = -\\frac{4}{5}$，还原 $x = 2 - \\frac{4}{5} = \\frac{6}{5}$！亦完美吻合二级公式 $\\frac{a(a^2-b^2)}{a^2+b^2} = \\frac{2(4-1)}{4+1} = \\frac{6}{5}$！"
      }
    ]
  }
];
