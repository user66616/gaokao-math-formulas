// 选择性必修第二册（第14章 ~ 第15章）完整公式、二级结论技巧与高考典型例题
window.BOOK4_CHAPTERS = [
  {
    id: "ch14",
    number: "14",
    bookId: "b4",
    bookName: "选择性必修第二册",
    module: "数列",
    title: "数列",
    subtitle: "等差等比 · 递推构造求通项 · 裂项相消与错位相减 · 数学归纳法",
    examScore: "约 12 ~ 17 分",
    examFreq: "必考 · 100%",
    difficulty: 4,
    questionSlots: "单选/填空 1~2 题 + 解答第 15~17 题（或第 19 题新定义数列压轴）",
    overview: "离散函数的核心舞台。既可作为前排解答题考查「$S_n$ 与 $a_n$ 转化、构造等比、裂项相消、错位相减」，也在新高考改革中频繁化身**第 19 题 17 分新定义压轴题**（与数论、集合分组、概率递推深度联动）。",
    diagramKey: "sequences_sum",
    formulaGroups: [
      {
        groupTitle: "一、通项与前 $n$ 项和的普适关系、等差数列与等比数列",
        items: [
          {
            id: "ch14-f01",
            name: "任意数列 $a_n$ 与前 $n$ 项和 $S_n$ 的分段关系（必验 $n=1$！）",
            tag: "核心必背",
            latex: "a_n = \\begin{cases} S_1, & n = 1 \\\\ S_n - S_{n-1}, & n \\ge 2 \\end{cases}",
            note: "**全卷最高频扣分坑**：用 $S_n - S_{n-1}$ 作差算出的式子**只对 $n \\ge 2$ 有效**！算完后必须将 $n=1$ 代入检验是否等于 $a_1 = S_1$：若相等方可合并，若不相等必须写成分段函数！"
          },
          {
            id: "ch14-f02",
            name: "等差数列通项、前 $n$ 项和与下标和性质",
            tag: "核心必背",
            latex: "a_n = a_1+(n-1)d = a_m+(n-m)d; \\quad S_n = \\frac{n(a_1+a_n)}{2} = na_1+\\frac{n(n-1)}{2}d = An^2+Bn; \\quad m+n=p+q \\Rightarrow a_m+a_n=a_p+a_q",
            note: "核心特征：等差数列的 $S_n = An^2 + Bn$ 是**不含常数项**的二次函数（且二次项系数 $A = \\frac{d}{2}$，故 $\\left\\{\\frac{S_n}{n}\\right\\}$ 是公差为 $\\frac{d}{2}$ 的等差数列）！若 $S_n = An^2+Bn+C\\ (C\\neq 0)$，则从第 2 项起才成等差！"
          },
          {
            id: "ch14-f03",
            name: "等比数列通项、前 $n$ 项和（必分类 $q=1$）与下标和性质",
            tag: "核心必背",
            latex: "a_n = a_1 q^{n-1} = a_m q^{n-m}; \\quad S_n = \\begin{cases} na_1, & q = 1 \\\\ \\dfrac{a_1(1-q^n)}{1-q} = \\dfrac{a_1 - a_n q}{1-q}, & q \\neq 1 \\end{cases}; \\quad m+n=p+q \\Rightarrow a_m a_n = a_p a_q",
            note: "两大铁律：① 等比数列任意项及公比**均不为 $0$**，且**奇数项必同号、偶数项必同号**（若 $a_1=1, a_3=4$，则 $a_2 = +2$ 或 $-2$ 需看 $q$ 符号，但 $a_3 = a_1 q^2 > 0$ 与 $a_1$ 永远同号，绝无负值！）；② 含参等比求和必先讨论 $q=1$！"
          },
          {
            id: "ch14-f04",
            name: "等差与等比数列「等长片段和」性质",
            tag: "高频考点",
            latex: "\\begin{cases} \\text{等差数列：} S_k,\\ S_{2k}-S_k,\\ S_{3k}-S_{2k} \\text{ 仍成等差数列（新公差为 } k^2 d\\text{）} \\\\ \\text{等比数列：当 } q \\neq -1 \\text{（或 } q=-1 \\text{ 且 } k \\text{ 为奇数）时，} S_k,\\ S_{2k}-S_k,\\ S_{3k}-S_{2k} \\text{ 成等比（新公比 } q^k\\text{）} \\end{cases}",
            note: "多选题陷阱：当公比 $q = -1$ 且 $k$ 为偶数时，$S_k = 0$，不能构成等比数列！"
          }
        ]
      },
      {
        groupTitle: "二、递推求通项与四大经典求和公式",
        items: [
          {
            id: "ch14-f05",
            name: "线性递推构造等比模型（待定系数法）",
            tag: "核心必背",
            latex: "a_{n+1} = p a_n + q\\ (p\\neq 0,1) \\iff a_{n+1} + \\lambda = p(a_n + \\lambda), \\quad \\text{其中 } \\lambda = \\frac{q}{p - 1}",
            note: "进阶版：① $a_{n+1} = p a_n + r^n$ 两边同除以 $r^{n+1}$；② 分式递推 $a_{n+1} = \\frac{k a_n}{m a_n + k}$ 两边**同时取倒数**化为 $\\frac{1}{a_{n+1}} = \\frac{1}{a_n} + \\frac{m}{k}$ 等差数列！"
          },
          {
            id: "ch14-f06",
            name: "裂项相消三大高频母式（分式 · 根式 · 指数分式）",
            tag: "核心必背",
            latex: "\\frac{1}{n(n+k)} = \\frac{1}{k}\\left(\\frac{1}{n} - \\frac{1}{n+k}\\right); \\quad \\frac{1}{\\sqrt{n+k}+\\sqrt{n}} = \\frac{1}{k}(\\sqrt{n+k}-\\sqrt{n}); \\quad \\frac{q^n}{(q^n+c)(q^{n+1}+c)} = \\frac{1}{c(q-1)}\\left(\\frac{1}{q^n+c}-\\frac{1}{q^{n+1}+c}\\right)",
            note: "防错铁律：① 裂开后**通分验算分子多出了几倍**，前面必乘倒数系数 $\\frac{1}{k}$；② 隔项相消（如 $k=2$）时，**前留两项，后必对称留两项**！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch14-t01",
        type: "秒杀技巧",
        title: "差比数列「错位相减 5 秒万能验算公式」（零失误护身符）",
        scenario: "求等差 $\\times$ 等比型数列 $c_n = (an + b)\\cdot q^{n-1}\\ (q \\neq 1)$ 的前 $n$ 项和 $T_n$。",
        formula: "c_n = (an + b)q^{n-1} \\implies T_n = (An + B)q^n - B, \\qquad \\text{其中 } A = \\frac{a}{q - 1},\\quad B = \\frac{b - A}{q - 1}",
        detail: "高考解答题卷面必须写标准“乘公比错位相减”五步过程，但错位相减极易在最后合并负号和指数时算错！考场上先在草稿纸用 $A=\\frac{a}{q-1},\\ B=\\frac{b-A}{q-1}$ **5 秒钟算出最终精确答案 $(An+B)q^n - B$**，再用 $n=1$ 验一下 $T_1=c_1$，最后往卷面上对着答案写过程，拿满 15 分稳如泰山！",
        warning: "使用前务必先把指数统一校准为 **$q^{n-1}$**！若通项是 $(2n-1)\\cdot 2^n$，先提一个 $2$ 改写为 $(4n-2)\\cdot 2^{n-1}$，此时 $a=4, b=-2, q=2$！"
      },
      {
        id: "ch14-t02",
        type: "二级结论",
        title: "等差数列前 $n$ 项和比值 $\\frac{S_n}{T_n}$ 与奇偶项和公式",
        scenario: "已知两等差数列前 $n$ 项和之比 $\\frac{S_n}{T_n} = \\frac{7n+2}{n+3}$，求通项之比 $\\frac{a_8}{b_8}$。",
        formula: "\\frac{a_k}{b_k} = \\frac{2a_k}{2b_k} = \\frac{a_1 + a_{2k-1}}{b_1 + b_{2k-1}} = \\frac{S_{2k-1}}{T_{2k-1}} \\qquad (\\text{令 } n = 2k - 1 \\text{ 一秒代入！})",
        detail: "求第 $k$ 项之比 $\\frac{a_k}{b_k}$，只需在前 $n$ 项和之比中令 **$n = 2k - 1$**！例如求 $\\frac{a_8}{b_8}$ 直接令 $n = 2\\times 8 - 1 = 15$ 代入即得！"
      },
      {
        id: "ch14-t03",
        type: "通法套路",
        title: "奇偶摆动数列 $(-1)^n$ 求和：并项配对法与分奇偶讨论",
        scenario: "通项含 $(-1)^n$，如 $c_n = (-1)^n (2n+1)$ 或 $a_{n+1} + a_n = 2n$，求前 $2n$ 项和 $S_{2n}$ 或前 $n$ 项和 $S_n$。",
        formula: "S_{2k} = (c_1 + c_2) + (c_3 + c_4) + \\dots + (c_{2k-1} + c_{2k}); \\qquad S_{2k-1} = S_{2k} - c_{2k}",
        detail: "相邻两项捆绑为一组 $(c_{2m-1}+c_{2m})$ 往往化为常数或简单等差数列！若题目求偶下标 $S_{20}$ 直接分成 10 组相加；若求一般 $S_n$，则必须分「$n$ 为偶数」与「$n$ 为奇数」两类作答。"
      }
    ],
    examples: [
      {
        id: "ch14-e01",
        source: "高考高频易错小题 · Sn分段陷阱与裂项相消联动",
        qType: "单选题",
        difficulty: "中档",
        targetFormulas: ["Sn-Sn-1必验首项", "裂项相消系数1/k"],
        question: "已知数列 $\\{a_n\\}$ 的前 $n$ 项和 $S_n = n^2 + 1$，设 $b_n = \\dfrac{1}{a_n a_{n+1}}$，则数列 $\\{b_n\\}$ 的前 $10$ 项和 $T_{10} =$（ ）",
        options: [
          "A. $\\dfrac{10}{21}$",
          "B. $\\dfrac{13}{42}$",
          "C. $\\dfrac{19}{42}$",
          "D. $\\dfrac{20}{21}$"
        ],
        correctOption: 1,
        hint: "盯住 $S_n = n^2 + 1$ 含有常数项 $+1$！首项 $a_1 = S_1 = 2$ 满足 $2n-1$ 吗？算 $T_{10}$ 时第一项 $b_1$ 必须单独拎出来！",
        answer: "B（即 $\\dfrac{13}{42}$）",
        steps: [
          "求分段通项 $a_n$：当 $n = 1$ 时，$a_1 = S_1 = 1^2 + 1 = 2$；当 $n \\ge 2$ 时，$a_n = S_n - S_{n-1} = (n^2+1) - [(n-1)^2+1] = 2n - 1$。检验 $n=1$ 时 $2(1)-1 = 1 \\neq 2$，故 $a_n = \\begin{cases} 2, & n=1 \\\\ 2n-1, & n\\ge 2 \\end{cases}$！",
          "分离首项 $b_1$：当 $n = 1$ 时，$b_1 = \\dfrac{1}{a_1 a_2} = \\dfrac{1}{2 \\times 3} = \\dfrac{1}{6}$。",
          "裂项 $n \\ge 2$ 各项：当 $n \\ge 2$ 时，$b_n = \\dfrac{1}{(2n-1)(2n+1)} = \\dfrac{1}{2}\\left(\\dfrac{1}{2n-1} - \\dfrac{1}{2n+1}\\right)$。",
          "从第 2 项起相消求和：$T_{10} = b_1 + \\sum_{n=2}^{10} b_n = \\dfrac{1}{6} + \\dfrac{1}{2}\\left[\\left(\\dfrac{1}{3}-\\dfrac{1}{5}\\right) + \\left(\\dfrac{1}{5}-\\dfrac{1}{7}\\right) + \\dots + \\left(\\dfrac{1}{19}-\\dfrac{1}{21}\\right)\\right] = \\dfrac{1}{6} + \\dfrac{1}{2}\\left(\\dfrac{1}{3} - \\dfrac{1}{21}\\right) = \\dfrac{1}{6} + \\dfrac{1}{7} = \\dfrac{13}{42}$，选 B！"
        ],
        fastMethod: "【陷阱剖析】选项 A（$\\frac{10}{21}$）正是命题人专门为忘记检验 $n=1$、误以为 $a_n=2n-1$ 对全体正整数成立的考生准备的头号诱饵！"
      },
      {
        id: "ch14-e02",
        source: "新高考解答题核心母题 · 递推构造等比 + 错位相减求和",
        qType: "解答题",
        difficulty: "中档",
        targetFormulas: ["待定系数构造等比", "错位相减法", "差比求和5秒验算"],
        question: "已知数列 $\\{a_n\\}$ 满足 $a_1 = 3$，$a_{n+1} = 2a_n - 1$；等差数列 $\\{b_n\\}$ 满足 $b_1 = 1$，$b_3 = 5$。\n（1）求数列 $\\{a_n\\}$ 和 $\\{b_n\\}$ 的通项公式；\n（2）设 $c_n = (a_n - 1)b_n$，求数列 $\\{c_n\\}$ 的前 $n$ 项和 $T_n$。",
        hint: "第(1)问用待定系数法配成 $a_{n+1}-1 = 2(a_n-1)$；第(2)问先在草稿纸用差比万能公式算出结果，再规范写错位相减！",
        answer: "（1）$a_n = 2^n + 1$，$b_n = 2n - 1$；（2）$T_n = (2n - 3)\\cdot 2^{n+1} + 6$",
        steps: [
          "（1）构造等比求 $a_n$：由 $a_{n+1} = 2a_n - 1$ 得 $a_{n+1} - 1 = 2(a_n - 1)$。又 $a_1 - 1 = 2 \\neq 0$，故 $\\{a_n - 1\\}$ 是首项为 $2$、公比为 $2$ 的等比数列，得 $a_n - 1 = 2 \\cdot 2^{n-1} = 2^n \\implies a_n = 2^n + 1$。",
          "求 $b_n$：设等差数列 $\\{b_n\\}$ 公差为 $d$，则 $2d = b_3 - b_1 = 4 \\implies d = 2$，故 $b_n = 1 + 2(n-1) = 2n - 1$。",
          "（2）列错位相减式：由题意 $c_n = (2n - 1)\\cdot 2^n$，则：\n① $T_n = 1\\cdot 2^1 + 3\\cdot 2^2 + 5\\cdot 2^3 + \\dots + (2n-1)\\cdot 2^n$\n② $2T_n = \\qquad\\quad 1\\cdot 2^2 + 3\\cdot 2^3 + \\dots + (2n-3)\\cdot 2^n + (2n-1)\\cdot 2^{n+1}$",
          "①$-$② 作差：$-T_n = 2 + 2(2^2 + 2^3 + \\dots + 2^n) - (2n-1)\\cdot 2^{n+1}$（注意括号内共 $n-1$ 项！）。",
          "化简等比部分：$-T_n = 2 + 2 \\cdot \\dfrac{4(1 - 2^{n-1})}{1 - 2} - (2n-1)\\cdot 2^{n+1} = 2 + 2(2^{n+1} - 4) - (2n-1)\\cdot 2^{n+1} = (3 - 2n)\\cdot 2^{n+1} - 6$，两边变号得 $T_n = (2n - 3)\\cdot 2^{n+1} + 6$。"
        ],
        fastMethod: "【草稿纸 5 秒校准】把 $c_n = (2n-1)\\cdot 2^n$ 校准为 $(4n-2)\\cdot 2^{n-1}$，即 $a=4,\\ b=-2,\\ q=2$。套公式 $A = \\frac{4}{2-1} = 4$，$B = \\frac{-2 - 4}{2-1} = -6$，直接写出 $T_n = (4n - 6)\\cdot 2^n + 6 = (2n-3)\\cdot 2^{n+1} + 6$！再代 $n=1$：$T_1 = (-1)\\cdot 4 + 6 = 2 = c_1$，100% 满分闭环！"
      }
    ]
  },

  {
    id: "ch15",
    number: "15",
    bookId: "b4",
    bookName: "选择性必修第二册",
    module: "函数与导数",
    title: "一元函数的导数及其应用",
    subtitle: "切线与公切线 · 含参单调性 · 原函数构造 · 切线放缩 · 端点效应与隐零点",
    examScore: "约 20 ~ 25 分",
    examFreq: "必考压轴 · 100%",
    difficulty: 5,
    questionSlots: "单选/多选/填空 1~2 题 + 解答第 18 或 19 题（17 分压轴大题）",
    overview: "全卷区分度最高、分值最大的皇冠章节。选填常考「过点切线/公切线、导函数构造解不等式、三次函数对称性与极值」；压轴大题深入考查「含参分类讨论单调性、恒成立参数范围（参变分离 vs 端点效应）、指对同构、隐零点代换与极值点偏移」。",
    diagramKey: "derivative_mothers",
    formulaGroups: [
      {
        groupTitle: "一、基本初等函数导数、运算法则与切线方程",
        items: [
          {
            id: "ch15-f01",
            name: "八大基本初等函数求导公式",
            tag: "核心必背",
            latex: "(C)'=0; \\quad (x^\\alpha)'=\\alpha x^{\\alpha-1}; \\quad (e^x)'=e^x,\\ (a^x)'=a^x\\ln a; \\quad (\\ln x)'=\\frac{1}{x},\\ (\\log_a x)'=\\frac{1}{x\\ln a}; \\quad (\\sin x)'=\\cos x,\\ (\\cos x)'=-\\sin x",
            note: "高频熟记特例：$\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}$，$(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$，$(\\tan x)' = \\frac{1}{\\cos^2 x}$。"
          },
          {
            id: "ch15-f02",
            name: "导数四则运算法则与复合函数链式求导法则",
            tag: "核心必背",
            latex: "(uv)' = u'v + uv'; \\qquad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}\\ (v\\neq 0); \\qquad \\big[f(g(x))\\big]' = f'(g(x))\\cdot g'(x)",
            note: "链式求导防漏错例：$(e^{-2x})' = -2e^{-2x}$，$\\big[\\ln(2x+1)\\big]' = \\frac{2}{2x+1}$，千万别漏乘内层导数 $g'(x)$！"
          },
          {
            id: "ch15-f03",
            name: "导数的几何意义与切线方程（严辨“在”与“过”！）",
            tag: "核心必背",
            latex: "\\text{曲线 } y=f(x) \\text{ 在切点 } Q(x_0, f(x_0)) \\text{ 处的切线方程：}\\quad y - f(x_0) = f'(x_0)(x - x_0)",
            note: "**审题一字千金**：① 「**在**点 $P$ 处」$\\implies P$ 必是切点，直接求 $f'(x_P)$；② 「**过**点 $P$」$\\implies P$ 不一定是切点（甚至不在曲线上），**必须先设切点 $Q(x_0, f(x_0))$** 写出切线方程，再把点 $P$ 坐标代入反解 $x_0$（有几个 $x_0$ 就有几条切线）！"
          },
          {
            id: "ch15-f04",
            name: "导数与函数单调性、极值点的充要关系",
            tag: "易混定理",
            latex: "\\begin{cases} f(x) \\text{ 在区间 } I \\text{ 上单调递增} \\iff f'(x) \\ge 0 \\text{ 在 } I \\text{ 上恒成立（且不恒为 } 0\\text{）} \\\\ x_0 \\text{ 为可导函数极值点} \\iff f'(x_0) = 0 \\text{ 且 } f'(x) \\text{ 在 } x_0 \\text{ 左右两侧异号（变号零点！）} \\end{cases}",
            note: "经典反例：$f(x) = x^3$ 满足 $f'(0) = 0$，但两侧 $f'(x)=3x^2 \\ge 0$ 不变号，故 $x=0$ **不是极值点**！已知单调递增反求参数范围时，千万别漏掉等号（$f'(x) \\ge 0$）！"
          }
        ]
      },
      {
        groupTitle: "二、导数压轴高频放缩不等式链与三次函数性质",
        items: [
          {
            id: "ch15-f05",
            name: "三大核心超越函数切线放缩不等式链",
            tag: "核心必背",
            latex: "\\begin{aligned} &\\text{指数放缩：} e^x \\ge x + 1 \\ (x=0\\text{ 取等}), \\quad e^{x-1} \\ge x \\ (x=1\\text{ 取等}), \\quad e^x \\ge ex \\ (x=1\\text{ 取等}) \\\\ &\\text{对数放缩：} 1 - \\frac{1}{x} \\le \\ln x \\le x - 1 \\ (x=1\\text{ 取等}), \\quad \\ln(x+1) \\le x \\ (x=0\\text{ 取等}) \\\\ &\\text{三角放缩：} x - \\frac{x^3}{6} < \\sin x < x < \\tan x \\quad \\left(x \\in \\left(0, \\frac{\\pi}{2}\\right)\\right) \\end{aligned}",
            note: "注意：解答题中使用切线放缩（如证明 $e^x \\ge x+1$）前，只需花 **2 行**写“令 $h(x)=e^x-x-1$，$h'(x)=e^x-1$，易知 $h(x)\\ge h(0)=0$”即可拿满步骤分，严禁无证明直接甩不等式！"
          },
          {
            id: "ch15-f06",
            name: "对数均值不等式（ALG 不等式 · 极值点偏移压轴王牌）",
            tag: "进阶推论",
            latex: "\\forall x_1, x_2 > 0\\ (x_1 \\neq x_2):\\qquad \\sqrt{x_1 x_2} < \\frac{x_1 - x_2}{\\ln x_1 - \\ln x_2} < \\frac{x_1 + x_2}{2}",
            note: "大题证极值点偏移 $x_1 + x_2 > 2$ 或 $x_1 x_2 < 1$ 时：若不能直接用 ALG，可令 $t = \\frac{x_1}{x_2} > 1$，转化为证对称不等式 $\\ln t > \\frac{2(t-1)}{t+1}$（右侧）或 $\\ln t < \\frac{t - 1}{\\sqrt{t}}$（左侧），一求导即出！"
          },
          {
            id: "ch15-f07",
            name: "三次函数的拐点中心对称定理",
            tag: "高频考点",
            latex: "f(x) = ax^3 + bx^2 + cx + d\\ (a\\neq 0) \\text{ 的图象必关于其拐点 } \\left(-\\frac{b}{3a},\\, f\\left(-\\frac{b}{3a}\\right)\\right) \\text{ 中心对称}",
            note: "拐点横坐标恰满足二阶导数 $f''(x) = 6ax + 2b = 0 \\implies x_0 = -\\frac{b}{3a}$！过三次函数图象上一点能作切线的条数由点相对于拐点切线与曲线分区的几何位置决定。"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch15-t01",
        type: "秒杀技巧",
        title: "六大超越「母函数图象」心中默画库（画图秒选填、破零点）",
        scenario: "涉及 $x$ 与 $e^x$ 或 $\\ln x$ 乘除组合的零点个数、公切线或参变分离 $a = g(x)$ 求交点。",
        formula: "\\begin{cases} \\text{指数三兄弟：} g_1(x)=x e^x\\ (\\text{极小点 } -1), & g_2(x)=\\dfrac{x}{e^x}\\ (\\text{极大点 } 1), & g_3(x)=\\dfrac{e^x}{x}\\ (x>0\\text{ 极小点 } 1,\\ g(1)=e) \\\\ \\text{对数三兄弟：} h_1(x)=x\\ln x\\ (\\text{极小点 } \\frac{1}{e}), & h_2(x)=\\dfrac{\\ln x}{x}\\ (\\text{极大点 } e), & h_3(x)=\\dfrac{x}{\\ln x}\\ (x>1\\text{ 极小点 } e,\\ h(e)=e) \\end{cases}",
        detail: "把这 6 张母图刻进 DNA！注意渐近线趋势：当 $x \\to +\\infty$ 时，$e^x \\gg x \\gg \\ln x$，所以 $\\frac{x}{e^x} \\to 0^+$，$\\frac{\\ln x}{x} \\to 0^+$；当 $x \\to 0^+$ 时，$x\\ln x \\to 0^-$！考场上参变分离出 $a = \\frac{\\ln x}{x}$，直接徒手 3 秒画出 $h_2(x)$ 图象（最高峰在 $(e, \\frac{1}{e})$，$x>1$ 时恒正且趋于 $0$），水平线 $y=a$ 一划，交点个数一目了然！"
      },
      {
        id: "ch15-t02",
        type: "二级结论",
        title: "导函数不等式「逆向构造原函数」六大模型表",
        scenario: "单选压轴给出抽象导数不等式（如 $x f'(x) + f(x) > 0$ 或 $f'(x) - 2f(x) < 0$），解抽象不等式。",
        formula: "\\begin{cases} x f'(x) + n f(x) \\longrightarrow \\big[x^n f(x)\\big]' = x^{n-1}(x f'(x) + n f(x)) \\\\ x f'(x) - n f(x) \\longrightarrow \\left[\\dfrac{f(x)}{x^n}\\right]' = \\dfrac{x f'(x) - n f(x)}{x^{n+1}} \\\\ f'(x) \\pm k f(x) \\longrightarrow \\big[e^{\\pm kx} f(x)\\big]' = e^{\\pm kx}(f'(x) \\pm k f(x)) \\end{cases}",
        detail: "核心口诀：**「加号造乘积，减号造分式；无 $x$ 配指数 $e^{kx}$，有 $x$ 配幂函数 $x^n$」**！（若含 $\\sin x, \\cos x$，如 $f'(x)\\sin x + f(x)\\cos x \\to [f(x)\\sin x]'$）。构造出单调辅助函数 $F(x)$ 后，把题干所给点化为 $F(x) > F(a)$ 直接脱去 $F$！"
      },
      {
        id: "ch15-t03",
        type: "通法套路",
        title: "导数压轴大题破局三剑客：指对同构 · 端点效应探路 · 隐零点代换",
        scenario: "解答第 18/19 题含指数与对数混合的恒成立问题或极值证明。",
        formula: "\\begin{cases} \\text{① 指对同构：} x e^x = e^{x + \\ln x} \\longleftrightarrow t\\cdot e^t, \\quad e^x + x \\longleftrightarrow \\ln a + a \\text{（母函数 } \\varphi(t)=e^t+t\\text{）} \\\\ \\text{② 端点效应：} g(x) \\ge 0 \\text{ 在 } [x_0,+\\infty) \\text{ 恒成立且 } g(x_0)=0 \\implies \\text{必要条件 } g'(x_0) \\ge 0\\ (\\text{若 } g'(x_0)=0 \\text{ 则看 } g''(x_0)\\ge 0) \\\\ \\text{③ 隐零点：} f'(x_0) = 0 \\text{ 解不出具体数（如 } e^{x_0} + x_0 - 2 = 0\\text{）} \\implies \\text{卡区间 } x_0\\in(0,1) \\text{ 并用 } e^{x_0}=2-x_0 \\text{ 消指数！} \\end{cases}",
        detail: "**端点效应实战流程**：当区间端点 $g(0)=0$ 时，先由 $g'(0) \\ge 0$ 探出参数的**必要范围**（比如 $a \\le 0$），第一步直接证明当 $a \\le 0$ 时充分性成立；第二步证明当 $a > 0$ 时 $g'(0) < 0$，由导函数连续性知存在右侧小邻域 $(0,\\delta)$ 使 $g'(x)<0 \\implies g(x)<g(0)=0$ 矛盾！逻辑无懈可击！"
      }
    ],
    examples: [
      {
        id: "ch15-e01",
        source: "高考高频必考题 · 过曲线外一点求切线方程",
        qType: "填空题",
        difficulty: "基础",
        targetFormulas: ["设切点求过某点切线"],
        question: "过点 $P(0, -1)$ 作曲线 $y = \\ln x$ 的切线，则该切线的方程为________。",
        hint: "点 $P(0,-1)$ 不在曲线 $y=\\ln x$ 上！必须先设切点为 $Q(x_0, \\ln x_0)$，写出切线方程后再把 $(0,-1)$ 代入求 $x_0$！",
        answer: "$x - y - 1 = 0$（或 $y = x - 1$）",
        steps: [
          "设切点求斜率：设切点为 $Q(x_0, \\ln x_0)\\ (x_0 > 0)$。由 $y' = \\dfrac{1}{x}$ 知切线斜率 $k = \\dfrac{1}{x_0}$。",
          "写切点式方程：切线方程为 $y - \\ln x_0 = \\dfrac{1}{x_0}(x - x_0)$，化简得 $y = \\dfrac{1}{x_0}x + \\ln x_0 - 1$。",
          "代入所过定点反解切点：因切线过点 $P(0, -1)$，代入得 $-1 = 0 + \\ln x_0 - 1 \\implies \\ln x_0 = 0 \\implies x_0 = 1$。",
          "回代得切线方程：将 $x_0 = 1$ 代回得 $y = x - 1$，即 $x - y - 1 = 0$（此即经典切线放缩 $\\ln x \\le x - 1$ 的几何来源！）。"
        ]
      },
      {
        id: "ch15-e02",
        source: "新高考导数压轴母题 · 含参单调性讨论与端点效应恒成立",
        qType: "解答题",
        difficulty: "压轴",
        targetFormulas: ["含参导数分类讨论", "端点效应必要性探路", "切线放缩/单调性证充分性"],
        question: "已知函数 $f(x) = e^x - ax - 1\\ (a \\in \\mathbb{R})$。\n（1）讨论函数 $f(x)$ 的单调性；\n（2）若当 $x \\ge 0$ 时，不等式 $f(x) \\ge \\ln(x + 1)$ 恒成立，求实数 $a$ 的取值范围。",
        hint: "第(2)问令 $g(x) = e^x - ax - 1 - \\ln(x+1)$，发现 $g(0)=0$！算一下 $g'(0)$ 等于多少？先用端点效应锁定 $a \\le 0$！",
        answer: "（1）见解析；（2）$a \\in (-\\infty, 0]$",
        steps: [
          "（1）函数 $f(x)$ 定义域为 $\\mathbb{R}$，求导得 $f'(x) = e^x - a$。\n• 当 $a \\le 0$ 时，因 $e^x > 0$，故 $f'(x) > 0$ 在 $\\mathbb{R}$ 上恒成立，$f(x)$ 在 $(-\\infty, +\\infty)$ 上单调递增；\n• 当 $a > 0$ 时，令 $f'(x) = 0$ 得 $x = \\ln a$。当 $x \\in (-\\infty, \\ln a)$ 时 $f'(x) < 0$，$f(x)$ 单调递减；当 $x \\in (\\ln a, +\\infty)$ 时 $f'(x) > 0$，$f(x)$ 单调递增。",
          "（2）构造函数与端点探路：令 $g(x) = e^x - ax - 1 - \\ln(x + 1)\\ (x \\ge 0)$，则 $g(0) = 1 - 0 - 1 - 0 = 0$。求导得 $g'(x) = e^x - a - \\dfrac{1}{x + 1}$，注意到 $g'(0) = 1 - a - 1 = -a$！",
          "① 当 $a \\le 0$ 时（证明充分性）：对任意 $x \\ge 0$，有 $e^x \\ge 1$ 且 $0 < \\dfrac{1}{x+1} \\le 1$，故 $e^x - \\dfrac{1}{x+1} \\ge 0$。又 $-a \\ge 0$，从而 $g'(x) \\ge 0$ 在 $[0, +\\infty)$ 上恒成立。因此 $g(x)$ 在 $[0, +\\infty)$ 上单调递增，$g(x) \\ge g(0) = 0$ 恒成立，故 $a \\le 0$ 符合题意。",
          "② 当 $a > 0$ 时（局部保号证矛盾）：此时 $g'(0) = -a < 0$。因为 $g'(x) = e^x - \\dfrac{1}{x+1} - a$ 在 $[0, +\\infty)$ 上单调递增且连续，且当 $x \\to +\\infty$ 时 $g'(x) \\to +\\infty$，故存在唯一 $x_0 > 0$ 使 $g'(x_0) = 0$。当 $x \\in (0, x_0)$ 时，$g'(x) < 0$，$g(x)$ 单调递减，从而对 $x \\in (0, x_0)$ 有 $g(x) < g(0) = 0$，与恒成立矛盾，舍去！",
          "综合①②，实数 $a$ 的取值范围是 $(-\\infty, 0]$。"
        ],
        fastMethod: "【几何切线秒懂本质】在 $x=0$ 处，曲线 $y_1 = e^x - 1$ 与曲线 $y_2 = \\ln(x+1)$ 拥有同一条公切线 $y = x$（且 $e^x-1 \\ge x \\ge \\ln(x+1)$）！要使 $e^x - 1 - \\ln(x+1) \\ge ax$ 在 $x \\ge 0$ 恒成立，由于左边在原点处一阶斜率差恰为 $1 - 1 = 0$，右边直线 $y = ax$ 斜率 $a$ 只要大于 $0$ 就必然在原点右侧穿到上方，故一眼锁定 $a \\le 0$！"
      }
    ]
  }
];
