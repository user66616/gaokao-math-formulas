// 必修第二册（第06章 ~ 第10章）完整公式、二级结论技巧与高考典型例题
window.BOOK2_CHAPTERS = [
  {
    id: "ch06",
    number: "06",
    bookId: "b2",
    bookName: "必修第二册",
    module: "三角与向量",
    title: "平面向量及其应用（含解三角形）",
    subtitle: "数量积与投影 · 极化恒等式 · 正余弦定理 · 锐角三角形范围",
    examScore: "约 17 ~ 22 分",
    examFreq: "必考 · 100%",
    difficulty: 3,
    questionSlots: "单选第 3~4 题（向量） + 解答第 15/16 题（解三角形 13~15分）",
    overview: "连接代数与几何的黄金桥梁。选填必考一道向量（坐标运算、夹角投影或极化恒等式求最值）；解答题首题高频考查解三角形（正余弦边角互化、中线/角平分线结构、锐角三角形隐含双边范围）。",
    diagramKey: "vector_triangle",
    formulaGroups: [
      {
        groupTitle: "一、平面向量坐标运算、数量积与投影",
        items: [
          {
            id: "ch06-f01",
            name: "向量平行（共线）与垂直的坐标充要条件",
            tag: "核心必背",
            latex: "\\vec{a}=(x_1,y_1),\\ \\vec{b}=(x_2,y_2):\\quad \\vec{a} \\parallel \\vec{b} \\iff x_1 y_2 - x_2 y_1 = 0; \\qquad \\vec{a} \\perp \\vec{b} \\iff x_1 x_2 + y_1 y_2 = 0",
            note: "易混防错口诀：「平行交叉相乘差为零，垂直对应相乘和为零」。注意零向量与任意向量平行！"
          },
          {
            id: "ch06-f02",
            name: "数量积、模长平方与夹角余弦公式",
            tag: "核心必背",
            latex: "\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = x_1x_2+y_1y_2; \\quad |\\vec{a}\\pm\\vec{b}| = \\sqrt{|\\vec{a}|^2 \\pm 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2}; \\quad \\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}",
            note: "遇到求含加减法的模长 $|2\\vec{a}-\\vec{b}|$，**见模先平方**！注意“$\\vec{a}, \\vec{b}$ 夹角为钝角”的充要条件是 $\\vec{a}\\cdot\\vec{b} < 0$ **且 $\\vec{a}, \\vec{b}$ 不反向共线**！"
          },
          {
            id: "ch06-f03",
            name: "投影向量公式（新教材新增高频考点）",
            tag: "核心必背",
            latex: "\\vec{a} \\text{ 在 } \\vec{b} \\text{ 上的投影向量} = \\left(|\\vec{a}|\\cos\\theta\\right)\\frac{\\vec{b}}{|\\vec{b}|} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\,\\vec{b}",
            note: "区分「投影数量（标量）」$|\\vec{a}|\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ 与「投影向量（矢量）」$\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$（分母是模的**平方**，最后乘向量 $\\vec{b}$）！"
          }
        ]
      },
      {
        groupTitle: "二、解三角形核心公式（正弦定理 · 余弦定理 · 面积）",
        items: [
          {
            id: "ch06-f04",
            name: "正弦定理及边角互化比例式",
            tag: "核心必背",
            latex: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R \\implies a:b:c = \\sin A:\\sin B:\\sin C \\quad (R\\text{ 为外接圆半径})",
            note: "边角互化前提：**等式两边关于边 $a,b,c$（或 $\\sin A,\\sin B,\\sin C$）必须是齐次式**，方可整体互换！在 $\\triangle ABC$ 中恒有 $\\sin(A+B)=\\sin C,\\ \\cos(A+B)=-\\cos C$。"
          },
          {
            id: "ch06-f05",
            name: "余弦定理及求角变形",
            tag: "核心必背",
            latex: "a^2 = b^2 + c^2 - 2bc\\cos A \\iff \\cos A = \\frac{b^2 + c^2 - a^2}{2bc}",
            note: "常与完全平方和基本不等式联立求面积/周长最值：$a^2 = (b+c)^2 - 2bc(1+\\cos A)$，利用 $bc \\le \\left(\\frac{b+c}{2}\\right)^2$ 一步建立 $b+c$ 的不等式！"
          },
          {
            id: "ch06-f06",
            name: "三角形面积公式组（含内切圆与海伦公式）",
            tag: "核心必背",
            latex: "S_{\\triangle ABC} = \\frac{1}{2}ab\\sin C = \\frac{abc}{4R} = \\frac{1}{2}(a+b+c)r = \\sqrt{p(p-a)(p-b)(p-c)} \\quad \\left(p=\\frac{a+b+c}{2}\\right)",
            note: "已知三边与面积求内切圆半径 $r$，用等面积法 $r = \\frac{2S}{a+b+c}$ 秒出！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch06-t01",
        type: "二级结论",
        title: "极化恒等式：动点向量数量积最值第一杀器",
        scenario: "存在一条定长线段 $BC$ 和动点 $P$（在圆、椭圆、三角形边界上运动），求 $\\overrightarrow{PB} \\cdot \\overrightarrow{PC}$ 的取值范围。",
        formula: "\\overrightarrow{PB} \\cdot \\overrightarrow{PC} = |\\overrightarrow{PM}|^2 - \\frac{1}{4}|\\overrightarrow{BC}|^2 = |\\overrightarrow{PM}|^2 - |\\overrightarrow{MB}|^2 \\qquad (M\\text{ 为 } BC \\text{ 中点})",
        detail: "取定线段 $BC$ 的中点 $M$，原本同时变化的两个向量 $\\overrightarrow{PB}, \\overrightarrow{PC}$ 瞬间转化为**单一动线段长 $|PM|$**（因 $|MB|$ 是常数）！只需求动点 $P$ 到定点 $M$ 距离的最大值与最小值，平方减去 $|MB|^2$ 即得答案！"
      },
      {
        id: "ch06-t02",
        type: "二级结论",
        title: "三点共线「系数和为 1」与奔驰定理（四心判别）",
        scenario: "向量线性分解求系数 $\\lambda + \\mu$ 或 $\\frac{1}{x}+\\frac{1}{y}$ 最值；或已知 $x\\overrightarrow{PA}+y\\overrightarrow{PB}+z\\overrightarrow{PC}=\\vec{0}$ 求面积比。",
        formula: "\\begin{cases} P, A, B \\text{ 三点共线} \\iff \\overrightarrow{OP} = x\\overrightarrow{OA} + y\\overrightarrow{OB} \\text{ 且 } x + y = 1 \\\\ \\alpha\\overrightarrow{PA} + \\beta\\overrightarrow{PB} + \\gamma\\overrightarrow{PC} = \\vec{0} \\implies S_{\\triangle PBC} : S_{\\triangle PAC} : S_{\\triangle PAB} = \\alpha : \\beta : \\gamma \\end{cases}",
        detail: "① 系数和为 1 应用：若 $D$ 在 $BC$ 上，但题给 $\\overrightarrow{AD} = x\\overrightarrow{AB} + 2y\\overrightarrow{AC}$，必先把系数连同向量一起配成共线端点才能令系数和 $=1$！② 四心速查：$\\alpha:\\beta:\\gamma = 1:1:1$ 为**重心**；$a:b:c$ 为**内心**；$\\tan A:\\tan B:\\tan C$ 为**垂心**。"
      },
      {
        id: "ch06-t03",
        type: "高频避坑",
        title: "解三角形三大金牌套路：中线平方 · 角平分线拆面积 · 锐角卡三角",
        scenario: "解答第 15 题出现中线 $AD$、角平分线 $AE$，或求「锐角 $\\triangle ABC$」边长/面积取值范围。",
        formula: "\\begin{cases} \\text{中线 } AD: & 2\\overrightarrow{AD} = \\overrightarrow{AB}+\\overrightarrow{AC} \\implies 4|AD|^2 = c^2 + b^2 + 2bc\\cos A \\\\ \\text{角平分线 } AE: & S_{\\triangle ABC} = S_{\\triangle ABE} + S_{\\triangle ACE} \\implies \\frac{1}{2}bc\\sin A = \\frac{1}{2}(b+c)\\cdot AE\\cdot\\sin\\frac{A}{2} \\end{cases}",
        detail: "中线用向量平方公式，角平分线用大面积等于两小面积之和！",
        warning: "【锐角三角形头号大坑】若已知 $A=\\frac{\\pi}{3}$ 且 $\\triangle ABC$ 为**锐角三角形**，绝不能只写 $0 < B < \\frac{\\pi}{2}$！必须同时保证 $0 < C = \\frac{2\\pi}{3}-B < \\frac{\\pi}{2}$，解出 **$B \\in (\\frac{\\pi}{6}, \\frac{\\pi}{2})$**！用基本不等式无法卡下界，必须由正弦定理转三角函数求范围！"
      }
    ],
    examples: [
      {
        id: "ch06-e01",
        source: "新高考高频压轴小题 · 极化恒等式与圆动点",
        qType: "单选题",
        difficulty: "拔高",
        targetFormulas: ["极化恒等式", "点到圆上距离最值"],
        question: "在边长为 $2$ 的等边 $\\triangle ABC$ 中，$P$ 为 $\\triangle ABC$ 内切圆上一动点，则 $\\overrightarrow{PB} \\cdot \\overrightarrow{PC}$ 的最大值为（ ）",
        options: [
          "A. $\\dfrac{1}{3}$",
          "B. $\\dfrac{2}{3}$",
          "C. $1$",
          "D. $\\dfrac{4}{3}$"
        ],
        correctOption: 0,
        hint: "取 $BC$ 中点 $M$，用极化恒等式化为 $|PM|^2 - |MB|^2$。等边三角形的内切圆恰好与 $BC$ 相切于哪一点？",
        answer: "A（即 $\\dfrac{1}{3}$）",
        steps: [
          "套极化恒等式：取 $BC$ 的中点 $M$，因 $BC=2$，故 $|MB|=1$。则 $\\overrightarrow{PB}\\cdot\\overrightarrow{PC} = |\\overrightarrow{PM}|^2 - |\\overrightarrow{MB}|^2 = |PM|^2 - 1$。",
          "求内切圆半径：边长为 $2$ 的等边 $\\triangle ABC$ 高 $AM = \\sqrt{3}$，内心（亦为重心）$O$ 到 $BC$ 的距离即内切圆半径 $r = \\dfrac{1}{3}AM = \\dfrac{\\sqrt{3}}{3}$。",
          "求 $|PM|$ 最大值：因为内切圆与 $BC$ 恰相切于中点 $M$，所以点 $M$ 就在该内切圆上！圆上动点 $P$ 到定点 $M$ 的最大距离即为内切圆直径 $|PM|_{\\max} = 2r = \\dfrac{2\\sqrt{3}}{3}$。",
          "代入得最大值：$\\left(\\overrightarrow{PB}\\cdot\\overrightarrow{PC}\\right)_{\\max} = \\left(\\dfrac{2\\sqrt{3}}{3}\\right)^2 - 1 = \\dfrac{4}{3} - 1 = \\dfrac{1}{3}$（注：最小值为 $P$ 与 $M$ 重合时的 $0 - 1 = -1$）。故选 A。"
        ],
        fastMethod: "【对比坐标法】若建系设圆的参数方程展开算最值需要 3 分钟，而极化恒等式定位中点 $M$ 恰为切点，直径平方减 $1$ 仅需 20 秒！"
      },
      {
        id: "ch06-e02",
        source: "新高考Ⅰ/Ⅱ卷 第15题标准母题 · 解锐角三角形范围",
        qType: "解答题",
        difficulty: "中档",
        targetFormulas: ["正弦定理边角互化", "辅助角公式", "锐角三角形三角约束"],
        question: "在**锐角** $\\triangle ABC$ 中，角 $A, B, C$ 的对边分别为 $a, b, c$，已知 $a\\cos B + b\\cos A = 2c\\cos A$，且 $a = \\sqrt{3}$。\n（1）求角 $A$ 的大小；\n（2）求 $\\triangle ABC$ 周长的取值范围。",
        hint: "第(1)问左右关于边一次齐次，正弦定理边化角后左边即 $\\sin(A+B)=\\sin C$；第(2)问切记锐角三角形必须同时卡住 $B < \\frac{\\pi}{2}$ 与 $C < \\frac{\\pi}{2}$！",
        answer: "（1）$A = \\dfrac{\\pi}{3}$；（2）$(3 + \\sqrt{3},\\, 3\\sqrt{3}]$",
        steps: [
          "（1）由正弦定理将边化为角：$\\sin A\\cos B + \\sin B\\cos A = 2\\sin C\\cos A$，即 $\\sin(A+B) = 2\\sin C\\cos A$。",
          "在 $\\triangle ABC$ 中，$\\sin(A+B) = \\sin(\\pi - C) = \\sin C > 0$，两边同除以 $\\sin C$ 得 $2\\cos A = 1 \\implies \\cos A = \\dfrac{1}{2}$。因 $A \\in \\left(0, \\dfrac{\\pi}{2}\\right)$，故 $A = \\dfrac{\\pi}{3}$。",
          "（2）由正弦定理 $2R = \\dfrac{a}{\\sin A} = \\dfrac{\\sqrt{3}}{\\sqrt{3}/2} = 2$，得 $b = 2\\sin B$，$c = 2\\sin C = 2\\sin\\left(\\dfrac{2\\pi}{3} - B\\right)$。",
          "化简 $b+c = 2\\sin B + 2\\left(\\dfrac{\\sqrt{3}}{2}\\cos B + \\dfrac{1}{2}\\sin B\\right) = 3\\sin B + \\sqrt{3}\\cos B = 2\\sqrt{3}\\sin\\left(B + \\dfrac{\\pi}{6}\\right)$。",
          "严卡锐角范围：因 $\\triangle ABC$ 为锐角三角形，需 $\\begin{cases} 0 < B < \\dfrac{\\pi}{2} \\\\ 0 < \\dfrac{2\\pi}{3} - B < \\dfrac{\\pi}{2} \\end{cases} \\implies B \\in \\left(\\dfrac{\\pi}{6},\\, \\dfrac{\\pi}{2}\\right)$，故 $B + \\dfrac{\\pi}{6} \\in \\left(\\dfrac{\\pi}{3},\\, \\dfrac{2\\pi}{3}\\right)$。",
          "由此得 $\\sin\\left(B + \\dfrac{\\pi}{6}\\right) \\in \\left(\\dfrac{\\sqrt{3}}{2},\\, 1\\right]$，故 $b+c \\in (3, 2\\sqrt{3}]$，周长 $a+b+c \\in (3+\\sqrt{3},\\, 3\\sqrt{3}]$。"
        ],
        fastMethod: "【极限图形快速验算】当 $B \\to \\frac{\\pi}{2}$ 时退化为直角三角形（斜边 $b=2$，短直角边 $c=1$），周长趋于 $3+\\sqrt{3}$（开区间）；当 $B=\\frac{\\pi}{3}$ 时为等边三角形，周长为 $3\\sqrt{3}$（闭区间），一秒验出答案完美无误！"
      }
    ]
  },

  {
    id: "ch07",
    number: "07",
    bookId: "b2",
    bookName: "必修第二册",
    module: "基石与工具",
    title: "复数",
    subtitle: "分母实数化 · 共轭复数 · 模长拆算 · 复平面圆轨迹",
    examScore: "约 5 分",
    examFreq: "必考 · 100%",
    difficulty: 1,
    questionSlots: "单选第 2 题",
    overview: "全卷最稳定的必拿 5 分题！高频考查复数除法分母实数化、虚部概念陷阱（虚部是实数 $b$ 而非 $bi$）、共轭复数对应点象限，偶尔结合模长几何意义考圆上的距离最值。",
    formulaGroups: [
      {
        groupTitle: "一、复数概念、四则运算与共轭性质",
        items: [
          {
            id: "ch07-f01",
            name: "复数标准形式、纯虚数条件与共轭复数",
            tag: "核心必背",
            latex: "z = a + bi\\ (a,b\\in\\mathbb{R},\\ i^2=-1):\\quad \\text{纯虚数} \\iff a=0 \\text{ 且 } b\\neq 0; \\qquad \\bar{z} = a - bi",
            note: "致命概念陷阱：① $z=a+bi$ 的**虚部是实数 $b$**，绝对不带字母 $i$！② 两个不全为实数的复数**不能比较大小**（若题给 $z_1 > z_2$，隐含 $z_1, z_2$ 均为实数，虚部必同时为 $0$）！"
          },
          {
            id: "ch07-f02",
            name: "复数除法（分母实数化）与共轭运算律",
            tag: "核心必背",
            latex: "\\frac{c+di}{a+bi} = \\frac{(c+di)(a-bi)}{a^2+b^2}; \\qquad z\\cdot\\bar{z} = |z|^2 = a^2+b^2; \\qquad \\overline{z_1 \\pm z_2} = \\bar{z}_1 \\pm \\bar{z}_2,\\quad \\overline{\\left(\\frac{z_1}{z_2}\\right)} = \\frac{\\bar{z}_1}{\\bar{z}_2}",
            note: "注意：$z^2 \\neq |z|^2$！复数的平方 $z^2 = (a^2-b^2)+2abi$ 一般仍是虚数，只有 $z\\cdot\\bar{z} = |z|^2 = a^2+b^2$ 才是实数。"
          },
          {
            id: "ch07-f03",
            name: "模长的积商可拆定理与复平面两点距离",
            tag: "核心必背",
            latex: "|z_1 \\cdot z_2| = |z_1|\\cdot|z_2|, \\qquad \\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|} \\ (z_2\\neq 0); \\qquad |z_1 - z_2| = |Z_1 Z_2|",
            note: "复平面上 $z = a+bi$ 对应点 $Z(a,b)$；方程 $|z - z_0| = r\\ (r>0)$ 表示以 $Z_0$ 为圆心、$r$ 为半径的圆！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch07-t01",
        type: "秒杀技巧",
        title: "高频特殊复数速算口诀与「求模不化简」铁律",
        scenario: "求复杂乘积或高次幂分式复数的模 $|z|$，或化简含 $1\\pm i$、$i^n$ 的表达式。",
        formula: "i^{4k+1}=i,\\ i^{4k+2}=-1,\\ i^{4k+3}=-i,\\ i^{4k}=1; \\qquad (1\\pm i)^2 = \\pm 2i; \\qquad \\frac{1+i}{1-i} = i,\\quad \\frac{1-i}{1+i} = -i",
        detail: "① 连续 4 个相邻幂次之和恒为零：$i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$；② **只要题目最终问的是 $|z|$，严禁先做分母实数化和乘法展开！** 直接对分子分母每一个因式分别套勾股数求模再相乘除，速度提升 5 倍且零算错！"
      },
      {
        id: "ch07-t02",
        type: "二级结论",
        title: "实系数一元二次方程的虚根成对定理",
        scenario: "已知虚数 $z_1 = a+bi\\ (b\\neq 0)$ 是实系数方程 $x^2 + px + q = 0\\ (p,q\\in\\mathbb{R})$ 的一个根，求 $p, q$。",
        formula: "z_1 = a+bi \\text{ 为根} \\implies z_2 = \\bar{z}_1 = a-bi \\text{ 必为另一根} \\implies \\begin{cases} -p = z_1+z_2 = 2a \\\\ q = z_1 z_2 = |z_1|^2 = a^2+b^2 \\end{cases}",
        detail: "近年新高考热门复数新考法！无需把 $a+bi$ 代入方程硬展开，直接利用共轭复数必为另一根及韦达定理：$p = -2a,\\ q = a^2+b^2$，两秒口算完毕！"
      }
    ],
    examples: [
      {
        id: "ch07-e01",
        source: "高考高频秒杀题 · 拆模定理速算",
        qType: "单选题",
        difficulty: "基础",
        targetFormulas: ["模长积商拆分定理"],
        question: "已知复数 $z = \\dfrac{(3 - 4i)(1 + i)^3}{2 - i}$，则 $|z| =$（ ）",
        options: [
          "A. $2\\sqrt{5}$",
          "B. $4\\sqrt{2}$",
          "C. $2\\sqrt{10}$",
          "D. $4\\sqrt{5}$"
        ],
        correctOption: 2,
        hint: "千万别展开 $(1+i)^3$ 和通分！直接利用 $|\\frac{z_1 z_2^3}{z_3}| = \\frac{|z_1||z_2|^3}{|z_3|}$！",
        answer: "C（即 $2\\sqrt{10}$）",
        steps: [
          "应用模长积商性质：$|z| = \\dfrac{|3 - 4i| \\cdot |1 + i|^3}{|2 - i|}$。",
          "分别求各因子模长：$|3 - 4i| = \\sqrt{3^2 + (-4)^2} = 5$；$|1 + i| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$；$|2 - i| = \\sqrt{2^2 + (-1)^2} = \\sqrt{5}$。",
          "代入约分：$|z| = \\dfrac{5 \\times (\\sqrt{2})^3}{\\sqrt{5}} = \\sqrt{5} \\times 2\\sqrt{2} = 2\\sqrt{10}$，故选 C。"
        ],
        fastMethod: "【省时对比】老实展开化简需要 90 秒且极易弄错正负号，拆模法仅需 10 秒一步到位！"
      },
      {
        id: "ch07-e02",
        source: "新高考几何意义题 · 复平面圆轨迹最值",
        qType: "填空题",
        difficulty: "中档",
        targetFormulas: ["复平面两点距离与圆方程"],
        question: "已知复数 $z$ 满足 $|z - 1 - 2i| = 2$，则 $|z + 2 + 2i|$ 的最大值为________，最小值为________。",
        hint: "$|z - (1+2i)| = 2$ 表示以 $(1,2)$ 为圆心、$2$ 为半径的圆；$|z - (-2-2i)|$ 表示圆上点到 $(-2,-2)$ 的距离！",
        answer: "最大值 $7$，最小值 $3$",
        steps: [
          "翻译几何轨迹：设 $z = x + yi$，由 $|z - (1 + 2i)| = 2$ 知点 $Z(x,y)$ 在以 $C(1, 2)$ 为圆心、半径 $r = 2$ 的圆上。",
          "翻译目标距离：$|z + 2 + 2i| = |z - (-2 - 2i)|$ 表示圆上动点 $Z$ 到定点 $A(-2, -2)$ 的距离 $|ZA|$。",
          "算圆心距：$|CA| = \\sqrt{[1 - (-2)]^2 + [2 - (-2)]^2} = \\sqrt{3^2 + 4^2} = 5 > r$（点 $A$ 在圆外）。",
          "由圆外一点到圆上距离最值公式：最大值为 $|CA| + r = 5 + 2 = 7$，最小值为 $|CA| - r = 5 - 2 = 3$。"
        ]
      }
    ]
  },

  {
    id: "ch08",
    number: "08",
    bookId: "b2",
    bookName: "必修第二册",
    module: "立体几何",
    title: "立体几何初步",
    subtitle: "柱锥台球表面积体积 · 平行垂直定理链 · 外接球与内切球模型",
    examScore: "约 10 ~ 12 分",
    examFreq: "必考 · 100%",
    difficulty: 4,
    questionSlots: "单选/填空 1~2 题（体积与外接球） + 解答立体几何第(1)问证明",
    overview: "立体几何的几何直观基石。解答题第(1)问必考线面/面面平行或垂直的严谨几何证明；选填压轴高频考查**多面体外接球与内切球**、圆锥侧面展开最短路径及动态截面问题。",
    diagramKey: "solid_sphere",
    formulaGroups: [
      {
        groupTitle: "一、柱、锥、台、球表面积与体积公式",
        items: [
          {
            id: "ch08-f01",
            name: "柱体、锥体、台体体积统一公式",
            tag: "核心必背",
            latex: "V_{\\text{柱}} = Sh, \\qquad V_{\\text{锥}} = \\frac{1}{3}Sh, \\qquad V_{\\text{台}} = \\frac{1}{3}\\left(S_1 + \\sqrt{S_1 S_2} + S_2\\right)h",
            note: "注意台体公式中间项是 $\\sqrt{S_1 S_2}$！当 $S_1=0$ 时退化为锥体，当 $S_1=S_2=S$ 时退化为柱体，一套公式统管三类几何体。"
          },
          {
            id: "ch08-f02",
            name: "圆柱、圆锥、圆台侧面积与圆锥展开扇形圆心角",
            tag: "高频考点",
            latex: "S_{\\text{圆柱侧}} = 2\\pi rl, \\quad S_{\\text{圆锥侧}} = \\pi rl, \\quad S_{\\text{圆台侧}} = \\pi(r_1+r_2)l; \\quad \\text{圆锥展开圆心角 } \\theta = \\frac{r}{l}\\cdot 2\\pi",
            note: "表面上蚂蚁爬行最短路径问题：沿母线剪开展平为扇形，必须先用 $\\theta = \\frac{2\\pi r}{l}$（弧度）算出扇形张角，再用余弦定理求弦长！"
          },
          {
            id: "ch08-f03",
            name: "球的表面积、体积与截面圆勾股公式",
            tag: "核心必背",
            latex: "S_{\\text{球}} = 4\\pi R^2, \\qquad V_{\\text{球}} = \\frac{4}{3}\\pi R^3; \\qquad R^2 = r^2 + d^2 \\ (r\\text{ 为截面小圆半径},\\ d\\text{ 为球心到截面距离})",
            note: "斜二测画法直观图面积关系：$S_{\\text{直观图}} = \\frac{\\sqrt{2}}{4} S_{\\text{原图}}$，逆推 $S_{\\text{原图}} = 2\\sqrt{2}\\,S_{\\text{直观图}}$。"
          }
        ]
      },
      {
        groupTitle: "二、空间平行与垂直的核心判定与性质定理链",
        items: [
          {
            id: "ch08-f04",
            name: "线面平行与面面平行的判定·性质闭环",
            tag: "核心必背",
            latex: "\\begin{aligned} \\text{线面平行判定: } & a\\not\\subset\\alpha,\\ b\\subset\\alpha,\\ a\\parallel b \\implies a\\parallel\\alpha \\quad (\\text{面外、面内、平行，三条件缺一扣分！}) \\\\ \\text{线面平行性质: } & a\\parallel\\alpha,\\ a\\subset\\beta,\\ \\alpha\\cap\\beta=b \\implies a\\parallel b \\end{aligned}",
            note: "证明线面平行两大构造套路：① 找中点连**三角形中位线**；② 造**平行四边形**对边平行（或通过面面平行推线面平行）。"
          },
          {
            id: "ch08-f05",
            name: "线面垂直与面面垂直的判定·性质闭环",
            tag: "核心必背",
            latex: "\\begin{aligned} \\text{线面垂直判定: } & l\\perp a,\\ l\\perp b,\\ a,b\\subset\\alpha,\\ a\\cap b=P \\implies l\\perp\\alpha \\quad (\\text{必写 } a\\cap b=P\\text{ 相交！}) \\\\ \\text{面面垂直性质: } & \\alpha\\perp\\beta,\\ \\alpha\\cap\\beta=l,\\ a\\subset\\alpha,\\ a\\perp l \\implies a\\perp\\beta \\quad (\\text{垂直于交线才垂直于另一面！}) \\end{aligned}",
            note: "大题建系前的关键一步：题干给“侧面 $\\perp$ 底面”，必须先在侧面内作**交线的垂线**，由面面垂直性质证得该线 $\\perp$ 底面，才能作为 $z$ 轴建系！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch08-t01",
        type: "二级结论",
        title: "外接球三大王牌模型：墙角/对棱补长方体 · 直棱柱汉堡模型 · 正四面体",
        scenario: "选填压轴求三棱锥、四棱锥或棱柱的外接球半径 $R$ 与表面积 $4\\pi R^2$。",
        formula: "\\begin{cases} \\text{① 墙角模型（三条棱两两垂直 } a,b,c\\text{）：} & 4R^2 = a^2 + b^2 + c^2 \\\\ \\text{② 对棱相等四面体（三组对棱长 } p,q,r\\text{）：} & 4R^2 = \\dfrac{p^2 + q^2 + r^2}{2} \\\\ \\text{③ 直棱柱/侧棱垂直底面锥体（高 } h,\\text{ 底面外接圆 } r\\text{）：} & R^2 = r^2 + \\left(\\dfrac{h}{2}\\right)^2,\\ \\text{其中 } 2r = \\dfrac{a}{\\sin A} \\end{cases}",
        detail: "外接球 85% 的高考题逃不出这三招！此外牢记棱长为 $a$ 的**正四面体黄金数据**：高 $h = \\frac{\\sqrt{6}}{3}a$，体积 $V = \\frac{\\sqrt{2}}{12}a^3$，外接球半径 $R = \\frac{\\sqrt{6}}{4}a$，内切球半径 $r = \\frac{\\sqrt{6}}{12}a$（恰好 $R = 3r$）！"
      },
      {
        id: "ch08-t02",
        type: "二级结论",
        title: "等体积法两用：求点到平面距离 $d$ & 求任意多面体内切球半径 $r$",
        scenario: "不建系求点到截面距离，或求任意三棱锥/多面体的内切球半径 $r$。",
        formula: "V_{A-BCD} = V_{D-ABC} \\implies d = \\frac{3V}{S_{\\triangle ABC}}; \\qquad \\text{任意多面体内切球半径 } r = \\frac{3V_{\\text{总}}}{S_{\\text{表面积总和}}}",
        detail: "内切球球心与多面体各顶点连线，将多面体分割成以各面为底、内切球半径 $r$ 为高的小棱锥，总体积 $V = \\frac{1}{3}(S_1+S_2+\\dots+S_k)r = \\frac{1}{3}S_{\\text{全}}r$，类比三角形内切圆 $r = \\frac{2S}{C}$，极其好记！"
      }
    ],
    examples: [
      {
        id: "ch08-e01",
        source: "新高考高频题 · 直三棱柱（汉堡模型）外接球",
        qType: "单选题",
        difficulty: "中档",
        targetFormulas: ["直棱柱外接球公式", "正弦定理求底面外接圆半径"],
        question: "在直三棱柱 $ABC - A_1B_1C_1$ 中，$\\angle BAC = 60^\\circ$，$BC = 3$，侧棱 $AA_1 = 4$，则该直三棱柱外接球的表面积为（ ）",
        options: [
          "A. $16\\pi$",
          "B. $20\\pi$",
          "C. $28\\pi$",
          "D. $36\\pi$"
        ],
        correctOption: 2,
        hint: "先在底面 $\\triangle ABC$ 中用正弦定理 $2r = \\frac{BC}{\\sin\\angle BAC}$ 求出底面外接圆半径 $r$，再套 $R^2 = r^2 + (\\frac{h}{2})^2$！",
        answer: "C（即 $28\\pi$）",
        steps: [
          "求底面外接圆半径 $r$：在 $\\triangle ABC$ 中，由正弦定理 $2r = \\dfrac{BC}{\\sin\\angle BAC} = \\dfrac{3}{\\sin 60^\\circ} = \\dfrac{3}{\\sqrt{3}/2} = 2\\sqrt{3}$，故 $r = \\sqrt{3}$。",
          "套直棱柱球心勾股公式：直三棱柱外接球球心到上、下底面外心距离均为 $\\dfrac{AA_1}{2} = 2$，故 $R^2 = r^2 + \\left(\\dfrac{h}{2}\\right)^2 = (\\sqrt{3})^2 + 2^2 = 7$。",
          "计算外接球表面积：$S = 4\\pi R^2 = 4\\pi \\times 7 = 28\\pi$，选 C。"
        ]
      },
      {
        id: "ch08-e02",
        source: "高考压轴母题 · 对棱相等四面体补形长方体",
        qType: "填空题",
        difficulty: "拔高",
        targetFormulas: ["长方体割角补形法", "对棱相等外接球公式"],
        question: "在四面体 $ABCD$ 中，已知三组对棱分别相等：$AB = CD = \\sqrt{5}$，$AC = BD = \\sqrt{10}$，$AD = BC = \\sqrt{13}$，则该四面体的体积为________，外接球的表面积为________。",
        hint: "把四面体的 6 条棱看作长方体 6 个面的面对角线！设长方体长宽高为 $x, y, z$ 列平方方程组！",
        answer: "体积为 $2$，外接球表面积为 $14\\pi$",
        steps: [
          "补形构造长方体：将四面体 $ABCD$ 嵌入长宽高分别为 $x, y, z$ 的长方体中，使四面体各棱恰为长方体各面的面对角线。",
          "列方程组解长宽高：$\\begin{cases} x^2 + y^2 = 5 \\\\ y^2 + z^2 = 10 \\\\ x^2 + z^2 = 13 \\end{cases}$。三式相加除以 $2$ 得 $x^2 + y^2 + z^2 = 14$。",
          "回代解得 $z^2 = 14 - 5 = 9 \\implies z=3$；$x^2 = 14 - 10 = 4 \\implies x=2$；$y^2 = 14 - 13 = 1 \\implies y=1$。",
          "割角求四面体体积：长方体切去四个全等的直角三棱锥（每个体积为 $\\dfrac{1}{3}\\times\\dfrac{1}{2}xyz = \\dfrac{1}{6}xyz$），故 $V_{ABCD} = xyz - 4\\times\\dfrac{1}{6}xyz = \\dfrac{1}{3}xyz = \\dfrac{1}{3}\\times 2\\times 1\\times 3 = 2$。",
          "求外接球表面积：四面体外接球即该长方体外接球，$4R^2 = x^2 + y^2 + z^2 = 14$，故 $S_{\\text{球}} = 4\\pi R^2 = 14\\pi$。"
        ],
        fastMethod: "【公式直出】对棱相等四面体外接球表面积 $S = 4\\pi R^2 = \\pi \\cdot \\dfrac{p^2+q^2+r^2}{2} = \\pi \\cdot \\dfrac{5+10+13}{2} = 14\\pi$，3 秒口算！"
      }
    ]
  },

  {
    id: "ch09",
    number: "09",
    bookId: "b2",
    bookName: "必修第二册",
    module: "概率与统计",
    title: "统计",
    subtitle: "百分位数 · 频率分布直方图 · 样本方差 · 分层抽样混合方差",
    examScore: "约 5 分",
    examFreq: "高频 · 90%",
    difficulty: 2,
    questionSlots: "单选第 3~5 题 或 多选第 9 题",
    overview: "2019版新教材增补了两大新高考高频宠儿：**第 $p$ 百分位数**（注意整数与非整数两套取法）以及**分层随机抽样的总方差公式**（绝不是两层方差直接加权平均！），在多选题第 9 题中出镜率极高。",
    formulaGroups: [
      {
        groupTitle: "一、样本数字特征与线性变换公式",
        items: [
          {
            id: "ch09-f01",
            name: "样本平均数与样本方差（含二阶矩速算式）",
            tag: "核心必背",
            latex: "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i; \\qquad s^2 = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^n x_i^2 - \\bar{x}^2",
            note: "标准差 $s = \\sqrt{s^2}$。当平均数 $\\bar{x}$ 不是整数或题目给出平方和 $\\sum x_i^2$ 时，右侧化简式 $\\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$ 计算快得多！"
          },
          {
            id: "ch09-f02",
            name: "数据线性变换的平均数与方差公式",
            tag: "核心必背",
            latex: "y_i = a x_i + b \\implies \\bar{y} = a\\bar{x} + b, \\qquad s_y^2 = a^2 s_x^2, \\qquad s_y = |a|\\,s_x",
            note: "物理直观：整体平移 $+b$ 不改变数据的波动离散程度，故方差与 $b$ 无关；伸缩 $a$ 倍使方差放大 $a^2$ 倍！"
          },
          {
            id: "ch09-f03",
            name: "第 $p$ 百分位数标准计算法则（新教材必背）",
            tag: "核心必背",
            latex: "\\text{将 } n \\text{ 个数据从小到大排序，计算 } i = n \\times p\\% : \\quad \\begin{cases} i \\notin \\mathbb{Z} \\implies \\text{向上取整为第 } \\lceil i \\rceil \\text{ 项数据} \\\\ i \\in \\mathbb{Z} \\implies \\text{取第 } i \\text{ 项与第 } (i+1) \\text{ 项的平均数} \\end{cases}",
            note: "第一步**必须先从小到大排序**（题干常故意打乱顺序设陷阱）！注意四分位数：第25、50、75百分位数分别称为第一、第二（中位数）、第三四分位数。"
          }
        ]
      },
      {
        groupTitle: "二、频率分布直方图与分层抽样混合方差",
        items: [
          {
            id: "ch09-f04",
            name: "频率分布直方图四大估计规则",
            tag: "高频考点",
            latex: "\\begin{cases} \\text{各小矩形面积和 } = \\sum (\\text{组距} \\times \\text{纵高}) = 1 \\\\ \\text{众数} = \\text{最高矩形底边中点横坐标} \\\\ \\text{平均数} = \\sum (\\text{每组底边中点横坐标} \\times \\text{该组矩形面积}) \\\\ \\text{中位数（第50百分位数）} = \\text{将直方图总面积左右平分为 } 0.5 : 0.5 \\text{ 的分界横坐标} \\end{cases}",
            note: "求直方图的第 $p$ 百分位数（如第80百分位数）：从左往右累加矩形面积，找到面积刚跨过 $0.8$ 的那一组 $[a,b)$，按线性比例 $a + \\frac{0.8 - S_{\\text{前}}}{\\text{该组纵高}}$ 算出！"
          },
          {
            id: "ch09-f05",
            name: "分层随机抽样的总平均数与总方差公式（新高考热点）",
            tag: "核心必背",
            latex: "\\bar{z} = w_1\\bar{x} + w_2\\bar{y}, \\qquad s^2 = w_1\\big[s_x^2 + (\\bar{x}-\\bar{z})^2\\big] + w_2\\big[s_y^2 + (\\bar{y}-\\bar{z})^2\\big] \\quad \\left(w_1=\\frac{m}{m+n},\\ w_2=\\frac{n}{m+n}\\right)",
            note: "多选题必考辨析：当 $\\bar{x} \\neq \\bar{y}$ 时，混合总方差严格大于组内加权方差 $w_1 s_x^2 + w_2 s_y^2$（多出了组间偏差平方项）！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch09-t01",
        type: "二级结论",
        title: "两层混合总方差「极速口算二级公式」（免算 $\\bar{z}$！）",
        scenario: "已知甲、乙两组样本容量权重 $w_1, w_2$（$w_1+w_2=1$）、各自均值 $\\bar{x}, \\bar{y}$ 与方差 $s_x^2, s_y^2$，求合在一起的总方差。",
        formula: "s_{\\text{总}}^2 = w_1 s_x^2 + w_2 s_y^2 + w_1 w_2 (\\bar{x} - \\bar{y})^2",
        detail: "将 $\\bar{z} = w_1\\bar{x}+w_2\\bar{y}$ 代入教材原式化简即可恒等导出该神仙公式！考场上甚至不需要先算总均值 $\\bar{z}$（哪怕 $\\bar{z}$ 是带循环小数的分数也不怕），直接「组内方差加权 + 权重之积乘均值差平方」，10 秒精准无误！"
      },
      {
        id: "ch09-t02",
        type: "二级结论",
        title: "偏态分布直方图中「众数、中位数、平均数」的大小排序",
        scenario: "多选题不给具体数值，仅给出左偏或右偏（拖长尾）的频率分布直方图，比较平均数与中位数大小。",
        formula: "\\text{右偏（右侧拖长尾，高分极值拉高均值）：众数} < \\text{中位数} < \\text{平均数}",
        detail: "记法：**「尾巴拽着平均数跑」**！极端大值（右长尾，如居民收入分布）会把平均数向右拉高，使平均数 $>$ 中位数；反之左拖长尾（极端低分拉低均值）则平均数 $<$ 中位数。"
      }
    ],
    examples: [
      {
        id: "ch09-e01",
        source: "新高考真题题型 · 百分位数双情形对比",
        qType: "单选题",
        difficulty: "基础",
        targetFormulas: ["百分位数整数与小数判定"],
        question: "已知 $8$ 位同学某次数学小测成绩分别为：$18, 12, 25, 16, 20, 15, 28, 22$，则这组数据的第 $75$ 百分位数与第 $60$ 百分位数分别是（ ）",
        options: [
          "A. $22,\\ 20$",
          "B. $23.5,\\ 20$",
          "C. $23.5,\\ 19$",
          "D. $25,\\ 20$"
        ],
        correctOption: 1,
        hint: "第一步先从小到大重新排好序！再分别算 $8 \\times 0.75$（整数！）与 $8 \\times 0.60$（小数！）。",
        answer: "B（即 $23.5,\\ 20$）",
        steps: [
          "先从小到大排序：$12,\\ 15,\\ 16,\\ 18,\\ 20,\\ 22,\\ 25,\\ 28$（共 $n = 8$ 个数据）。",
          "求第 75 百分位数：计算 $i_1 = 8 \\times 75\\% = 6$（为整数），故取第 6 项与第 7 项的平均数：$\\dfrac{22 + 25}{2} = 23.5$。",
          "求第 60 百分位数：计算 $i_2 = 8 \\times 60\\% = 4.8$（非整数），向上取整取第 5 项数据，即 $20$。故选 B。"
        ]
      },
      {
        id: "ch09-e02",
        source: "新高考热点母题 · 分层抽样混合总体方差",
        qType: "填空题",
        difficulty: "中档",
        targetFormulas: ["分层随机抽样总均值与总方差"],
        question: "某校高三甲班有 $40$ 人，数学测试平均分为 $80$，方差为 $10$；乙班有 $60$ 人，平均分为 $70$，方差为 $15$。现将甲、乙两班成绩合并统计，则这 $100$ 名学生的总平均分为________，总方差为________。",
        hint: "权重分别为 $w_1=0.4,\\ w_2=0.6$。总方差千万别只算 $0.4\\times 10 + 0.6\\times 15 = 13$，还要加上组间均值偏差！",
        answer: "总平均分 $74$，总方差 $37$",
        steps: [
          "计算权重与总平均分：$w_1 = \\dfrac{40}{100} = 0.4$，$w_2 = \\dfrac{60}{100} = 0.6$；总均分 $\\bar{z} = 0.4 \\times 80 + 0.6 \\times 70 = 32 + 42 = 74$。",
          "按教材公式算总方差：$s^2 = 0.4\\times\\big[10 + (80 - 74)^2\\big] + 0.6\\times\\big[15 + (70 - 74)^2\\big] = 0.4 \\times 46 + 0.6 \\times 31 = 18.4 + 18.6 = 37$。"
        ],
        fastMethod: "【二级公式 5 秒秒杀】$s^2 = w_1 s_1^2 + w_2 s_2^2 + w_1 w_2(\\bar{x}-\\bar{y})^2 = 0.4\\times 10 + 0.6\\times 15 + 0.4\\times 0.6\\times (80-70)^2 = 4 + 9 + 24 = 37$！"
      }
    ]
  },

  {
    id: "ch10",
    number: "10",
    bookId: "b2",
    bookName: "必修第二册",
    module: "概率与统计",
    title: "概率",
    subtitle: "古典概型 · 互斥与对立事件 · 相互独立事件辨析",
    examScore: "约 5 分",
    examFreq: "高频 · 90%",
    difficulty: 2,
    questionSlots: "多选第 9/10 题 或 填空题",
    overview: "现代概率论的公理化起点。新高考多选题极喜欢设计双骰子、摸球或电路试验，专门考查考生能否用定义计算 $P(AB)=P(A)P(B)$ 来判定「相互独立」，以及打破“互斥与独立混淆”的直觉误区。",
    formulaGroups: [
      {
        groupTitle: "一、随机事件运算、古典概型与独立性",
        items: [
          {
            id: "ch10-f01",
            name: "概率的一般加法公式与对立事件公式",
            tag: "核心必背",
            latex: "P(A \\cup B) = P(A) + P(B) - P(AB); \\qquad \\text{若 } A,B \\text{ 互斥}(AB=\\varnothing): P(A\\cup B)=P(A)+P(B); \\qquad P(\\bar{A}) = 1 - P(A)",
            note: "对立必互斥（$A\\cap\\bar{A}=\\varnothing$ 且 $A\\cup\\bar{A}=\\Omega$），但互斥不一定对立！"
          },
          {
            id: "ch10-f02",
            name: "古典概型概率公式",
            tag: "核心必背",
            latex: "P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{\\text{事件 } A \\text{ 包含的样本点个数}}{\\text{样本空间 } \\Omega \\text{ 的样本点总数}} \\qquad (\\text{前提：有限性 + 等可能性})",
            note: "列举样本空间时注意**有序与无序必须上下统一**！例如掷两枚骰子必须按有序数对 $(i,j)$ 共 $36$ 个等可能样本点计数，绝不能按无序算 $21$ 个！"
          },
          {
            id: "ch10-f03",
            name: "事件相互独立的充要条件与补集遗传性质",
            tag: "核心必背",
            latex: "A, B \\text{ 相互独立} \\iff P(AB) = P(A)P(B) \\implies (A \\text{ 与 } \\bar{B}),\\ (\\bar{A} \\text{ 与 } B),\\ (\\bar{A} \\text{ 与 } \\bar{B}) \\text{ 均相互独立}",
            note: "判断两个陌生事件在古典概型中是否独立，**不要靠主观直觉猜**！老老实实数出 $P(A), P(B), P(AB)$ 检验等式 $P(AB)=P(A)P(B)$ 是否成立，这是唯一金标准！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch10-t01",
        type: "高频避坑",
        title: "多选题铁律：两正概率事件「互斥」与「独立」水火不容！",
        scenario: "多选题同时询问事件 $A, B$（$P(A)>0, P(B)>0$）是否互斥、是否相互独立。",
        formula: "P(A)>0,\\ P(B)>0 \\implies \\begin{cases} A,B\\text{ 互斥} \\implies P(AB)=0 \\neq P(A)P(B) \\implies \\text{必不独立！} \\\\ A,B\\text{ 独立} \\implies P(AB)=P(A)P(B)>0 \\implies \\text{必不互斥！} \\end{cases}",
        detail: "互斥是“在同一次试验中不能同时发生”（一山不容二虎）；独立是“你发不发生不影响我发生的概率”（井水不犯河水）。只要 $P(A)>0, P(B)>0$，互斥与独立绝不可能同时成立！",
        warning: "还要警惕「两两独立 $\\nRightarrow$ 三者相互独立」：即使 $P(AB)=P(A)P(B),\\ P(BC)=P(B)P(C),\\ P(AC)=P(A)P(C)$ 全成立，也不一定有 $P(ABC)=P(A)P(B)P(C)$！"
      },
      {
        id: "ch10-t02",
        type: "通法套路",
        title: "「至少有一个发生」一律正难则反算全败补集",
        scenario: "独立重复闯关、多人独立破译密码、并联元件正常工作概率。",
        formula: "P(A_1 \\cup A_2 \\cup \\dots \\cup A_n) = 1 - P(\\bar{A}_1\\bar{A}_2\\cdots\\bar{A}_n) = 1 - \\prod_{i=1}^n \\big[1 - P(A_i)\\big]",
        detail: "正面分“恰1人成功、恰2人成功、…、$n$人全成功”共有 $2^n-1$ 类，极易算漏；反面“所有人全失败”只有唯一 1 种情况，连乘用 $1$ 减即可秒出。"
      }
    ],
    examples: [
      {
        id: "ch10-e01",
        source: "新高考多选题经典原型 · 两两独立与三事件积概率辨析",
        qType: "多选题",
        difficulty: "拔高",
        targetFormulas: ["古典概型", "相互独立充要条件 P(AB)=P(A)P(B)"],
        question: "先后抛掷一枚质地均匀的骰子两次，记事件 $A =$“第一次点数为奇数”，$B =$“第二次点数为偶数”，$C =$“两次点数之和为奇数”，则下列结论正确的有（ ）",
        options: [
          "A. 事件 $A$ 与事件 $C$ 互斥",
          "B. 事件 $A$ 与事件 $C$ 相互独立",
          "C. 事件 $B$ 与事件 $C$ 相互独立",
          "D. $P(ABC) = P(A)P(B)P(C)$"
        ],
        correctOption: [1, 2],
        hint: "样本空间共 36 个点，分别算出 $P(A), P(B), P(C)$ 以及交事件 $P(AC), P(BC), P(ABC)$，用数字说话！",
        answer: "BC",
        steps: [
          "求单事件概率：样本空间 $|\\Omega|=36$。易知 $P(A) = \\dfrac{1}{2}$，$P(B) = \\dfrac{1}{2}$；两次点数一奇一偶时和为奇数（奇偶或偶奇共 $3\\times 3 + 3\\times 3 = 18$ 种），故 $P(C) = \\dfrac{18}{36} = \\dfrac{1}{2}$。",
          "检验 A、B 选项：事件 $AC$ 表示“第一次奇且和为奇”，等价于“第一次奇且第二次偶”，包含 $3\\times 3 = 9$ 个样本点，故 $P(AC) = \\dfrac{9}{36} = \\dfrac{1}{4} \\neq 0$（A 错）；且 $P(AC) = \\dfrac{1}{4} = P(A)P(C)$，故 $A$ 与 $C$ 相互独立（B 对）！",
          "检验 C 选项：事件 $BC$ 表示“第二次偶且和为奇”，同样等价于“第一次奇且第二次偶”，$P(BC) = \\dfrac{1}{4} = P(B)P(C)$，故 $B$ 与 $C$ 相互独立（C 对）！",
          "检验 D 选项：当第一次奇且第二次偶时，和必然为奇数，故 $ABC = AB$，$P(ABC) = \\dfrac{1}{4}$；而 $P(A)P(B)P(C) = \\dfrac{1}{2}\\times\\dfrac{1}{2}\\times\\dfrac{1}{2} = \\dfrac{1}{8} \\neq \\dfrac{1}{4}$（D 错）！故选 BC。"
        ],
        fastMethod: "【经典反例收藏】这道题正是概率论著名的“伯恩斯坦反例”：事件 $A, B, C$ 两两相互独立，但三者并不相互独立（D 选项是高考最高频诱饵）！"
      }
    ]
  }
];
