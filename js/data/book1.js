// 必修第一册（第01章 ~ 第05章）完整公式、二级结论技巧与高考典型例题
window.BOOK1_CHAPTERS = [
  {
    id: "ch01",
    number: "01",
    bookId: "b1",
    bookName: "必修第一册",
    module: "基石与工具",
    title: "集合与常用逻辑用语",
    subtitle: "子集容斥 · 德摩根律 · 充要条件 · 量词命题否定",
    examScore: "约 5 分",
    examFreq: "必考 · 100%",
    difficulty: 2,
    questionSlots: "单选第 1~2 题",
    overview: "高考数学开卷首题常驻嘉宾。表面属于送分基础题，但命题常结合一元二次不等式、分式/指对不等式定义域，并在含参子集（空集陷阱）与充要条件方向（小范围推大范围）设置精细概念盲区。",
    diagramKey: "sets_venn",
    formulaGroups: [
      {
        groupTitle: "一、集合关系与子集计数公式",
        items: [
          {
            id: "ch01-f01",
            name: "有限集的子集与真子集个数公式",
            tag: "核心必背",
            latex: "\\text{若 } \\operatorname{card}(A)=n,\\text{ 则：子集 } 2^n \\text{ 个，真子集 } 2^n-1 \\text{ 个，非空真子集 } 2^n-2 \\text{ 个}",
            note: "非空子集个数同样为 $2^n - 1$；注意空集 $\\varnothing$ 是任何集合的子集，是任何非空集合的真子集。"
          },
          {
            id: "ch01-f02",
            name: "子集与交并运算的等价转化",
            tag: "高频考点",
            latex: "A \\subseteq B \\iff A \\cap B = A \\iff A \\cup B = B \\iff (\\complement_U B) \\subseteq (\\complement_U A)",
            note: "高考含参集合题的常见起手式：看到 $A \\cup B = B$ 先第一时间翻译成 $A \\subseteq B$，切记紧接着优先讨论 $A = \\varnothing$。"
          },
          {
            id: "ch01-f03",
            name: "德·摩根定律（补集运算律）",
            tag: "核心必背",
            latex: "\\complement_U (A \\cup B) = (\\complement_U A) \\cap (\\complement_U B), \\qquad \\complement_U (A \\cap B) = (\\complement_U A) \\cup (\\complement_U B)",
            note: "口诀：「交的补等于补的并，并的补等于补的交」。在阴影韦恩图读图与复杂事件对立概率中同样高频使用。"
          },
          {
            id: "ch01-f04",
            name: "容斥原理（有限集合元素个数）",
            tag: "进阶推论",
            latex: "\\operatorname{card}(A \\cup B) = \\operatorname{card}(A) + \\operatorname{card}(B) - \\operatorname{card}(A \\cap B)",
            note: "三集合推广：$|A\\cup B\\cup C| = |A|+|B|+|C| - |A\\cap B| - |B\\cap C| - |C\\cap A| + |A\\cap B\\cap C|$（常考文体选课应用题）。"
          }
        ]
      },
      {
        groupTitle: "二、充分必要条件与量词命题",
        items: [
          {
            id: "ch01-f05",
            name: "充分条件与必要条件的集合判定定理",
            tag: "核心必背",
            latex: "\\text{设命题 } p: x \\in A,\\ q: x \\in B \\implies \\begin{cases} A \\subsetneqq B \\iff p \\text{ 是 } q \\text{ 的充分不必要条件} \\\\ B \\subsetneqq A \\iff p \\text{ 是 } q \\text{ 的必要不充分条件} \\\\ A = B \\iff p \\text{ 是 } q \\text{ 的充要条件} \\end{cases}",
            note: "记忆金句：「小范围 $\\Longrightarrow$ 大范围，大范围推不出小范围」。注意区分“$p$ 是 $q$ 的条件”与“$p$ 的条件是 $q$”的语序差异！"
          },
          {
            id: "ch01-f06",
            name: "全称量词命题与存在量词命题的否定",
            tag: "核心必背",
            latex: "\\begin{aligned} \\neg\\big(\\forall x \\in M,\\ p(x)\\big) &\\iff \\exists x \\in M,\\ \\neg p(x) \\\\ \\neg\\big(\\exists x \\in M,\\ p(x)\\big) &\\iff \\forall x \\in M,\\ \\neg p(x) \\end{aligned}",
            note: "两步铁律：① 改写量词（$\\forall \\leftrightarrow \\exists$）；② 否定结论（$p(x) \\to \\neg p(x)$），**绝不能修改限定范围 $x \\in M$**！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch01-t01",
        type: "高频避坑",
        title: "「空集优先」铁律：含参子集 $B \\subseteq A$ 必先讨论 $B = \\varnothing$",
        scenario: "出现 $B \\subseteq A$、$A \\cap B = B$、$A \\cup B = A$，且集合 $B$ 含有未知参数（如区间 $[m+1, 2m-1]$ 或二次方程解集）。",
        formula: "B = \\{x \\mid a \\le x \\le b\\} = \\varnothing \\iff a > b",
        detail: "90% 的失分源于直接列不等式组漏掉空集！务必养成固定条件反射：第一步写「① 当 $B=\\varnothing$ 时，左端点 $>$ 右端点（或 $\\Delta < 0$）」；第二步写「② 当 $B \\neq \\varnothing$ 时，必先带上 $a \\le b$ 作为前提，再画数轴卡两侧端点」。",
        warning: "数轴卡完端点范围后，必须把等号边界值**单独代回原集合**检验是否满足包含关系（尤其注意开区间能否包住闭区间）！"
      },
      {
        id: "ch01-t02",
        type: "秒杀技巧",
        title: "认清「代表元素」三副面孔：数集 $x$、值域 $y$ 与点集 $(x,y)$",
        scenario: "集合描述法竖线左侧形式不同，如 $\\{x \\mid y=f(x)\\}$、$\\{y \\mid y=f(x)\\}$ 与 $\\{(x,y) \\mid y=f(x)\\}$ 求交集。",
        formula: "\\{x \\mid y=x^2\\}=\\mathbb{R}, \\quad \\{y \\mid y=x^2\\}=[0,+\\infty), \\quad \\{y \\mid y=x^2\\} \\cap \\{(x,y)\\mid y=x\\} = \\varnothing",
        detail: "审题第1秒先盯住竖线 `|` 左边的代表元素：① 写 $x$ 是求函数**定义域**；② 写 $y$ 是求函数**值域**（与自变量字母无关）；③ 写有序数对 $(x,y)$ 是平面直角坐标系上的**点集**。数集与点集属性不同，交集恒为空集 $\\varnothing$！"
      },
      {
        id: "ch01-t03",
        type: "通法套路",
        title: "语序陷阱拆解法：「A 的充分不必要条件是 B」谁推谁？",
        scenario: "题干改变常规语序，不问“$p$ 是 $q$ 的什么条件”，而问“$p$ 的必要不充分条件是（ ）”。",
        formula: "\\text{「}p\\text{ 的充分不必要条件是 }q\\text{」} \\iff \\text{「}q\\text{ 是 }p\\text{ 的充分不必要条件」} \\iff q \\Rightarrow p \\text{ 且 } p \\nRightarrow q",
        detail: "把“是”字后面的命题提到最前面当主语即可瞬间还原！例如求“$p$ 的充分不必要条件”，即找一个比 $p$ **更小的真子集** $q$；求“$p$ 的必要不充分条件”，即找一个比 $p$ **更大的真父集** $q$。"
      }
    ],
    examples: [
      {
        id: "ch01-e01",
        source: "2023 新高考Ⅰ卷 · 第 1 题（真题原题）",
        qType: "单选题",
        difficulty: "基础",
        targetFormulas: ["集合交集运算", "一元二次不等式"],
        question: "已知集合 $M = \\{-2, -1, 0, 1, 2\\}$，$N = \\{x \\mid x^2 - x - 6 \\ge 0\\}$，则 $M \\cap N =$（ ）",
        options: [
          "A. $\\{-2, -1, 0, 1\\}$",
          "B. $\\{0, 1, 2\\}$",
          "C. $\\{-2\\}$",
          "D. $\\{2\\}$"
        ],
        correctOption: 2,
        hint: "既可十字相乘解出集合 $N$ 的区间，也可直接将离散集 $M$ 中的 5 个整数逐一代入 $x^2-x-6 \\ge 0$ 检验！",
        answer: "C（即 $\\{-2\\}$）",
        steps: [
          "将二次多项式十字相乘因式分解：$x^2 - x - 6 = (x - 3)(x + 2) \\ge 0$。",
          "根据「大于取两边」原则，解得 $N = \\{x \\mid x \\le -2 \\text{ 或 } x \\ge 3\\}$。",
          "结合离散集合 $M = \\{-2, -1, 0, 1, 2\\}$，落在 $(-\\infty, -2] \\cup [3, +\\infty)$ 内的元素仅有 $-2$，故 $M \\cap N = \\{-2\\}$，选 C。"
        ],
        fastMethod: "【离散元素反代秒杀】当一个集合只有有限个具体数字时，根本不用解复杂不等式！直接把 $M$ 中端点 $-2$ 与 $2$ 代入 $x^2-x-6$：$x=-2$ 时 $4+2-6=0 \\ge 0$（保留，排除 B、D）；$x=-1$ 时 $1+1-6=-4 < 0$（剔除，排除 A），5 秒直接秒选 C！"
      },
      {
        id: "ch01-e02",
        source: "新高考高频易错母题 · 含参充要条件与空集陷阱",
        qType: "填空题",
        difficulty: "中档",
        targetFormulas: ["小范围推大范围", "空集优先讨论"],
        question: "已知命题 $p: x^2 - 4x + 3 \\le 0$，命题 $q: m+1 \\le x \\le 2m-1$。若 $q$ 是 $p$ 的充分不必要条件，则实数 $m$ 的取值范围是________。",
        hint: "$q$ 是 $p$ 的充分不必要条件 $\\iff B \\subsetneqq A$。千万别忘了 $B$ 可能是空集 $\\varnothing$！",
        answer: "$(-\\infty, 2]$",
        steps: [
          "先化简定集合：解 $x^2 - 4x + 3 = (x-1)(x-3) \\le 0$，得命题 $p$ 对应集合 $A = [1, 3]$；设 $q$ 对应集合 $B = [m+1, 2m-1]$。",
          "转化逻辑关系：$q$ 是 $p$ 的充分不必要条件 $\\iff q \\Rightarrow p$ 且 $p \\nRightarrow q \\iff B \\subsetneqq A$（小范围推大范围）。",
          "分类讨论①（空集优先）：当 $B = \\varnothing$ 时，$m + 1 > 2m - 1 \\implies m < 2$。此时 $\\varnothing \\subsetneqq [1, 3]$ 恒成立！",
          "分类讨论②（非空集合）：当 $B \\neq \\varnothing$ 时，需满足 $\\begin{cases} m+1 \\le 2m-1 \\\\ m+1 \\ge 1 \\\\ 2m-1 \\le 3 \\end{cases}$（后两式等号不同时成立），解得 $\\begin{cases} m \\ge 2 \\\\ m \\ge 0 \\\\ m \\le 2 \\end{cases} \\implies m = 2$。",
          "边界单独检验：当 $m = 2$ 时，$B = [3, 3] = \\{3\\} \\subsetneqq [1, 3]$，满足真子集条件！综合①②得 $m \\in (-\\infty, 2]$。"
        ],
        fastMethod: "【防坑复盘】若漏掉讨论 $B=\\varnothing$，会错解出 $m=2$ 或 $[0,2]$ 直接丢光 5 分！记住：凡含参区间 $[L, R]$ 作子集，必分 $L>R$ 与 $L\\le R$ 两类。"
      }
    ]
  },

  {
    id: "ch02",
    number: "02",
    bookId: "b1",
    bookName: "必修第一册",
    module: "基石与工具",
    title: "一元二次函数、方程和不等式",
    subtitle: "不等式性质 · 均值不等式链 · 常数代换 · 二次恒成立",
    examScore: "约 5 ~ 10 分",
    examFreq: "必考 · 100%",
    difficulty: 3,
    questionSlots: "选填最值题 + 渗透于函数/解三角形/圆锥曲线求最值",
    overview: "高中数学贯穿始终的核心代数工具箱。除单独考查基本不等式求最值外，在解三角形求周长面积最值、圆锥曲线求弦长面积范围、导数讨论二次导函数零点中无处不在。",
    diagramKey: "means_quadratic",
    formulaGroups: [
      {
        groupTitle: "一、基本不等式与均值不等式链",
        items: [
          {
            id: "ch02-f01",
            name: "重要不等式与基本不等式",
            tag: "核心必背",
            latex: "a^2 + b^2 \\ge 2ab \\ (a,b\\in\\mathbb{R}); \\qquad \\sqrt{ab} \\le \\frac{a+b}{2} \\ (a>0, b>0)",
            note: "两个不等式当且仅当 $a = b$ 时等号成立。常用积定和最小、和定积最大变形：$ab \\le \\left(\\frac{a+b}{2}\\right)^2$，$a+b \\ge 2\\sqrt{ab}$。"
          },
          {
            id: "ch02-f02",
            name: "四阶均值不等式链（调和 ≤ 几何 ≤ 算术 ≤ 平方）",
            tag: "核心必背",
            latex: "\\frac{2}{\\dfrac{1}{a} + \\dfrac{1}{b}} \\le \\sqrt{ab} \\le \\frac{a+b}{2} \\le \\sqrt{\\frac{a^2+b^2}{2}} \\qquad (a>0, b>0,\\ a=b\\text{ 取等})",
            note: "巧记「调几算方」：已知 $a^2+b^2$ 求 $a+b$ 最大值直接套右端 $a+b \\le \\sqrt{2(a^2+b^2)}$；已知 $a+b$ 求 $\\frac{1}{a}+\\frac{1}{b}$ 最小值直接套左端 $\\frac{1}{a}+\\frac{1}{b} \\ge \\frac{4}{a+b}$！"
          },
          {
            id: "ch02-f03",
            name: "不等式同向运算与倒数性质",
            tag: "易混定理",
            latex: "\\begin{cases} a>b,\\ c>d \\implies a+c > b+d \\text{（同向可加不可减）} \\\\ a>b>0,\\ c>d>0 \\implies ac > bd \\text{（同向同正可乘）} \\\\ ab>0 \\text{ 且 } a>b \\implies \\dfrac{1}{a} < \\dfrac{1}{b} \\text{（同号取倒不等号反向）} \\end{cases}",
            note: "严禁把两个同向不等式直接相减或相除！求 $2a-3b$ 范围时，必须整体设 $2a-3b = \\lambda(a+b) + \\mu(a-b)$ 用待定系数线性表出，否则范围会被人为放大！"
          }
        ]
      },
      {
        groupTitle: "二、一元二次方程、二次函数与分式不等式",
        items: [
          {
            id: "ch02-f04",
            name: "韦达定理（根与系数的关系）及弦长差公式",
            tag: "核心必背",
            latex: "ax^2+bx+c=0\\ (a\\neq 0, \\Delta\\ge 0):\\quad x_1+x_2 = -\\frac{b}{a},\\quad x_1x_2 = \\frac{c}{a},\\quad |x_1-x_2| = \\frac{\\sqrt{b^2-4ac}}{|a|}",
            note: "圆锥曲线联立求弦长时，直接背诵 $|x_1-x_2| = \\frac{\\sqrt{\\Delta}}{|a|}$ 比算 $\\sqrt{(x_1+x_2)^2 - 4x_1x_2}$ 快一倍且不易算错符号！"
          },
          {
            id: "ch02-f05",
            name: "二次不等式在 $\\mathbb{R}$ 上恒成立的充要条件",
            tag: "高频考点",
            latex: "\\begin{aligned} ax^2+bx+c > 0 \\text{ 在 } \\mathbb{R} \\text{ 上恒成立} &\\iff (a=b=0, c>0) \\text{ 或 } (a>0 \\text{ 且 } \\Delta = b^2-4ac < 0) \\\\ ax^2+bx+c \\le 0 \\text{ 在 } \\mathbb{R} \\text{ 上恒成立} &\\iff (a=b=0, c\\le 0) \\text{ 或 } (a<0 \\text{ 且 } \\Delta = b^2-4ac \\le 0) \\end{aligned}",
            note: "当题目未指明“一元二次不等式”且首项含参时，必须优先验证首项系数 $a=0$ 的退化直线情形！"
          },
          {
            id: "ch02-f06",
            name: "分式不等式等价整式化法则",
            tag: "高频考点",
            latex: "\\frac{f(x)}{g(x)} > 0 \\iff f(x)g(x) > 0; \\qquad \\frac{f(x)}{g(x)} \\ge 0 \\iff \\begin{cases} f(x)g(x) \\ge 0 \\\\ g(x) \\neq 0 \\end{cases}",
            note: "若右侧不是 $0$（如 $\\frac{f(x)}{g(x)} \\ge 1$），严禁盲目去分母！必须先移项通分化为 $\\frac{f(x)-g(x)}{g(x)} \\ge 0$ 再转化为整式乘积。"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch02-t01",
        type: "秒杀技巧",
        title: "权方和不等式与「1 的妙用」：秒杀分式和最值",
        scenario: "已知整式线性定值（如 $ma + nb = C$，$a,b>0$），求分式和 $\\frac{p}{a} + \\frac{q}{b}$ 或含常数移位的分式最值。",
        formula: "\\frac{x^2}{A} + \\frac{y^2}{B} \\ge \\frac{(x+y)^2}{A+B} \\qquad \\left(A,B>0,\\ \\text{当且仅当 } \\frac{x}{A}=\\frac{y}{B} \\text{ 时取等}\\right)",
        detail: "选填题直接套**权方和不等式**：先把分母配成和为定值的两项 $A, B$，分子写成平方形式 $x^2, y^2$，一步写出 $\\frac{(x+y)^2}{A+B}$！大题卷面则写标准「乘 1 代换法」：将目标式乘以 $\\frac{A+B}{C}$ 展开交叉相消后再用基本不等式。",
        warning: "牢记「一正、二定、三相等」！尤其当连续使用两次基本不等式时，必须检查两次等号成立条件是否能**同时满足**，若冲突则需改用消元法或导数法！"
      },
      {
        id: "ch02-t02",
        type: "二级结论",
        title: "万能 $k$ 法与「和积共现」整体换元法",
        scenario: "条件同时出现 $a+b$ 与 $ab$（如 $ab = a + b + 3$，$a,b>0$），求 $a+b$ 或 $ab$ 的最值。",
        formula: "ab \\le \\left(\\frac{a+b}{2}\\right)^2 \\implies \\text{令 } t = a+b > 0 \\text{（或 } u = \\sqrt{ab} > 0\\text{），化为一元二次不等式}",
        detail: "看到条件既有和又有积，立刻用 $ab \\le \\frac{(a+b)^2}{4}$ 消去一端！例如 $a+b+3 = ab \\le \\frac{(a+b)^2}{4}$，令 $t=a+b>0$，即 $t^2 - 4t - 12 \\ge 0 \\implies (t-6)(t+2)\\ge 0 \\implies t \\ge 6$，瞬间解出 $a+b \\ge 6$。"
      },
      {
        id: "ch02-t03",
        type: "通法套路",
        title: "一元二次方程「区间根分布」四要素定乾坤",
        scenario: "二次方程 $f(x)=ax^2+bx+c=0$ 的两根落在指定区间（如两根均大于 $1$，或一正一负）。",
        formula: "\\text{四要素：① 开口 } a \\quad \\text{② 判别式 } \\Delta \\quad \\text{③ 对称轴 } -\\frac{b}{2a} \\quad \\text{④ 区间端点函数值 } f(k)",
        detail: "画抛物线草图列充要条件：① 若两根分居 $k$ 两侧（一左一右），只需一条式子 **$a \\cdot f(k) < 0$**（此时必有 $\\Delta > 0$，无需再列 $\\Delta$ 和对称轴！）；② 若两根同在 $(k, +\\infty)$ 内（假设 $a>0$），则必须三管齐下：$\\Delta \\ge 0$、$-\\frac{b}{2a} > k$、$f(k) > 0$ 缺一不可。"
      }
    ],
    examples: [
      {
        id: "ch02-e01",
        source: "新高考高频母题 · 隐含配凑型基本不等式",
        qType: "单选题",
        difficulty: "中档",
        targetFormulas: ["常数“1”的代换", "权方和不等式"],
        question: "已知正实数 $a, b$ 满足 $a + 2b = 3$，则 $\\dfrac{1}{a+1} + \\dfrac{2}{b}$ 的最小值为（ ）",
        options: [
          "A. $2$",
          "B. $\\dfrac{9}{4}$",
          "C. $\\dfrac{5}{2}$",
          "D. $3$"
        ],
        correctOption: 1,
        hint: "观察分母是 $a+1$ 与 $b$，先把已知条件 $a+2b=3$ 两边同时加 $1$，配出 $(a+1) + 2b = 4$ 为定值！",
        answer: "B（即 $\\dfrac{9}{4}$）",
        steps: [
          "配凑分母定和：由 $a + 2b = 3$ 得 $(a + 1) + 2b = 4$，且 $a+1 > 1 > 0,\\ 2b > 0$。",
          "施展「乘 1 代换法」：$\\dfrac{1}{a+1} + \\dfrac{2}{b} = \\dfrac{1}{4}\\big[(a+1) + 2b\\big]\\left(\\dfrac{1}{a+1} + \\dfrac{4}{2b}\\right)$。",
          "展开并应用基本不等式：$= \\dfrac{1}{4}\\left(1 + 4 + \\dfrac{2b}{a+1} + \\dfrac{4(a+1)}{2b}\\right) \\ge \\dfrac{1}{4}\\left(5 + 2\\sqrt{\\dfrac{2b}{a+1}\\cdot\\dfrac{4(a+1)}{2b}}\\right) = \\dfrac{1}{4}(5 + 4) = \\dfrac{9}{4}$。",
          "检验取等条件：当且仅当 $\\dfrac{2b}{a+1} = \\dfrac{4(a+1)}{2b}$ 且 $a+2b=3$，即 $b=a+1 \\implies a=\\dfrac{1}{3},\\ b=\\dfrac{4}{3}$ 时等号成立。故选 B。"
        ],
        fastMethod: "【权方和不等式 5 秒口算】由 $(a+1)+2b=4$，将目标式写为 $\\dfrac{1^2}{a+1} + \\dfrac{2^2}{2b} \\ge \\dfrac{(1+2)^2}{(a+1)+2b} = \\dfrac{9}{4}$，瞬间秒选 B！"
      },
      {
        id: "ch02-e02",
        source: "高考真题改编 · 含参不等式恒成立分类讨论",
        qType: "填空题",
        difficulty: "基础",
        targetFormulas: ["二次恒成立充要条件", "首项系数退化讨论"],
        question: "若不等式 $kx^2 - 2kx + k + 2 > 0$ 对任意实数 $x \\in \\mathbb{R}$ 恒成立，则实数 $k$ 的取值范围是________。",
        hint: "题目说的是“不等式”而不是“一元二次不等式”！当 $k=0$ 时还成立吗？",
        answer: "$[0, +\\infty)$",
        steps: [
          "① 讨论首项系数为零：当 $k = 0$ 时，原不等式化为 $2 > 0$，对任意 $x \\in \\mathbb{R}$ 显然恒成立，故 $k=0$ 符合题意。",
          "② 讨论二次函数情形：当 $k \\neq 0$ 时，抛物线 $y = kx^2 - 2kx + k + 2$ 恒在 $x$ 轴上方，充要条件为开口向上且与 $x$ 轴无交点：",
          "列不等式组 $\\begin{cases} k > 0 \\\\ \\Delta = (-2k)^2 - 4k(k+2) < 0 \\end{cases} \\implies \\begin{cases} k > 0 \\\\ -8k < 0 \\end{cases} \\implies k > 0$。",
          "合并①②两种情形，实数 $k$ 的取值范围为 $[0, +\\infty)$。"
        ],
        fastMethod: "【避坑警示】高考填空题中，写成开区间 $(0, +\\infty)$ 得 0 分！凡最高次项含参，第一步永远先令最高次系数 $=0$ 测试。"
      }
    ]
  },

  {
    id: "ch03",
    number: "03",
    bookId: "b1",
    bookName: "必修第一册",
    module: "函数与导数",
    title: "函数的概念与性质",
    subtitle: "单调性 · 奇偶性 · 双对称与周期性 · 抽象函数",
    examScore: "约 10 ~ 15 分",
    examFreq: "必考 · 100%",
    difficulty: 4,
    questionSlots: "单选压轴第 7/8 题 · 多选第 10/11 题 · 填空压轴",
    overview: "全卷的“灵魂中枢”。新高考极为偏爱抽象函数的奇偶性、轴对称、中心对称与周期性的交叉推理（常作为单选第8题或多选压轴题），同时单调性与奇偶性的结合也是解抽象函数不等式的标准范式。",
    diagramKey: "function_symmetry",
    formulaGroups: [
      {
        groupTitle: "一、单调性与奇偶性核心公式",
        items: [
          {
            id: "ch03-f01",
            name: "函数单调性的等价差商判别式",
            tag: "核心必背",
            latex: "\\forall x_1, x_2 \\in I\\ (x_1 \\neq x_2):\\quad \\frac{f(x_1)-f(x_2)}{x_1-x_2} > 0 \\iff f(x)\\text{ 单调递增}; \\quad < 0 \\iff f(x)\\text{ 单调递减}",
            note: "变形技巧：若题干给 $x_1 f(x_1) + x_2 f(x_2) > x_1 f(x_2) + x_2 f(x_1)$，移项因式分解即 $(x_1-x_2)[f(x_1)-f(x_2)] > 0 \\iff f(x)$ 严格递增！"
          },
          {
            id: "ch03-f02",
            name: "奇偶性定义与原点取值性质",
            tag: "核心必背",
            latex: "\\text{定义域关于原点对称} + \\begin{cases} f(-x) = -f(x) \\iff \\text{奇函数（若 } 0\\in D,\\text{ 必有 } f(0)=0\\text{）} \\\\ f(-x) = f(x) \\iff \\text{偶函数（满足 } f(x) = f(|x|)\\text{）} \\end{cases}",
            note: "偶函数脱负号大法：解偶函数不等式 $f(2x-1) < f(3)$ 时，直接加绝对值写成 $f(|2x-1|) < f(3)$，彻底免去分类讨论正负！"
          },
          {
            id: "ch03-f03",
            name: "复合函数单调性法则与对勾函数极值",
            tag: "高频考点",
            latex: "y=f(g(x)):\\text{「同增异减」}; \\qquad f(x)=x+\\frac{a}{x}\\ (a>0)\\text{ 在 } (0,\\sqrt{a}] \\downarrow,\\ [\\sqrt{a},+\\infty)\\uparrow,\\ f_{\\min}(x\\!>\\!0)=2\\sqrt{a}",
            note: "研究复合函数单调区间时，**必须先求定义域**（如对数真数 $g(x)>0$），答案只能是定义域的子集！"
          }
        ]
      },
      {
        groupTitle: "二、函数对称性与周期性黄金转换表（新高考高频压轴）",
        items: [
          {
            id: "ch03-f04",
            name: "轴对称与中心对称的代数判别式",
            tag: "核心必背",
            latex: "\\begin{aligned} f(a+x) = f(b-x) \\quad (\\text{或 } f(x) = f(a+b-x)) &\\iff \\text{图象关于直线 } x = \\frac{a+b}{2} \\text{ 轴对称} \\\\ f(a+x) + f(b-x) = 2c \\quad (\\text{或 } f(x)+f(a+b-x)=2c) &\\iff \\text{图象关于点 } \\left(\\frac{a+b}{2},\\, c\\right) \\text{ 中心对称} \\end{aligned}",
            note: "记忆秘诀：**括号内自变量相加为常数**是「对称」！等是轴对称，和为常数是中心对称（自变量和除以 $2$ 为横坐标，函数值和除以 $2$ 为纵坐标）。"
          },
          {
            id: "ch03-f05",
            name: "周期函数的三大基本递推变形",
            tag: "核心必背",
            latex: "\\begin{cases} f(x+a) = f(x-b) \\implies T = |a+b| \\\\ f(x+a) = -f(x) \\implies T = 2|a| \\\\ f(x+a) = \\pm\\dfrac{1}{f(x)} \\implies T = 2|a|; \\qquad f(x+a) = \\dfrac{1-f(x)}{1+f(x)} \\implies T = 2|a| \\end{cases}",
            note: "记忆秘诀：**括号内自变量相减为常数**是「周期」！把前式代回后式迭代一次即可消去负号或倒数得出最小周期。"
          },
          {
            id: "ch03-f06",
            name: "双对称必生周期定理（双轴 · 双中心 · 一轴一中心）",
            tag: "核心必背",
            latex: "\\begin{cases} \\text{双对称轴 } x=a,\\ x=b\\ (a\\neq b) &\\implies T = 2|a-b| \\\\ \\text{双对称中心 } (a,c),\\ (b,c)\\ (a\\neq b) &\\implies T = 2|a-b| \\\\ \\text{一对称轴 } x=a + \\text{一对称中心 } (b,c)\\ (a\\neq b) &\\implies T = 4|a-b| \\end{cases}",
            note: "可直接用 $\\sin x$ 现场验证记忆：$\\sin x$ 相邻对称轴 $\\frac{\\pi}{2}$ 与 $\\frac{3\\pi}{2}$ 间距 $\\pi = \\frac{T}{2}$；相邻对称中心 $(0,0)$ 与对称轴 $x=\\frac{\\pi}{2}$ 间距 $\\frac{\\pi}{2} = \\frac{T}{4} \\implies T = 4|a-b|$！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch03-t01",
        type: "二级结论",
        title: "六大高频「隐形奇函数」+ 常数 $C$ 秒杀模型",
        scenario: "已知复杂函数 $f(a) = M$，求 $f(-a)$；或求奇偶平移函数在对称区间 $[-m, m]$ 上的最大值与最小值之和。",
        formula: "f(x) = g(x) + C \\ (g(x)\\text{ 为奇函数}) \\implies f(a) + f(-a) = 2C,\\quad f_{\\max} + f_{\\min} = 2C",
        detail: "一眼认出高考常考的 **6 个伪装奇函数 $g(x)$**：① $\\ln(\\sqrt{x^2+1} \\pm x)$；② $\\ln\\frac{1+x}{1-x}$；③ $\\frac{e^x - 1}{e^x + 1}$（或 $\\frac{a^x-1}{a^x+1} = \\frac{1}{2}$ 平移型：$\\frac{1}{a^x+1} - \\frac{1}{2}$ 为奇函数！）；④ $x^3, x\\cos x, \\sin x$ 的任意线性组合。一旦识别出 $f(x) = \\text{奇函数} + C$，立刻有 $f(x)+f(-x)=2C$，无需解出参数 $a$！"
      },
      {
        id: "ch03-t02",
        type: "二级结论",
        title: "函数求导后的奇偶性与对称性遗传法则",
        scenario: "新高考多选题常给抽象函数 $f(x)$ 的对称性，要求判断其导函数 $f'(x)$ 的对称性与周期性。",
        formula: "\\begin{cases} f(x)\\text{ 为奇函数（中心对称）} \\implies f'(x)\\text{ 为偶函数（轴对称）} \\\\ f(x)\\text{ 为偶函数（轴对称）} \\implies f'(x)\\text{ 为奇函数（关于 } (a,0)\\text{ 中心对称）} \\end{cases}",
        detail: "严谨推导只需对关系式两边关于 $x$ 求复合函数导数！例如对轴对称 $f(2a-x) = f(x)$ 两边对 $x$ 求导：左边为 $-f'(2a-x)$（千万别忘链式法则的负号！），故 $-f'(2a-x)=f'(x) \\implies f'(2a-x)+f'(x)=0$，即导函数 $f'(x)$ 关于点 $(a, 0)$ 中心对称！",
        warning: "注意逆命题不完全一致：$f'(x)$ 为奇函数可推出 $f(x)$ 为偶函数，但 $f'(x)$ 为偶函数只能推出 $f(x) - f(0)$ 为奇函数（因积分相差常数 $C$）！"
      },
      {
        id: "ch03-t03",
        type: "秒杀技巧",
        title: "抽象函数三角特例赋形法（多选压轴破局神器）",
        scenario: "题干仅给出抽象函数满足奇偶性/对称性（如 $f(x)$ 为奇函数且关于 $x=1$ 对称），判断若干命题真假。",
        formula: "\\text{奇函数} + \\text{对称轴 } x=a \\implies \\text{直接令 } f(x) = A\\sin\\left(\\frac{\\pi}{2a}x\\right)",
        detail: "既然结论对一切满足条件的函数恒成立，直接构造一个具体的正余弦函数代入检验！例如奇函数且关于 $x=2$ 对称，直接取 $f(x) = \\sin\\left(\\frac{\\pi}{4}x\\right)$；偶函数且关于 $(1,0)$ 对称，直接取 $f(x) = \\cos\\left(\\frac{\\pi}{2}x\\right)$，画一个波形图 20 秒通杀多选四个选项。"
      }
    ],
    examples: [
      {
        id: "ch03-e01",
        source: "新高考高频压轴小题 · 双对称推导周期求和",
        qType: "单选题",
        difficulty: "拔高",
        targetFormulas: ["一轴一中心周期 T=4|a-b|", "奇函数性质"],
        question: "已知定义在 $\\mathbb{R}$ 上的奇函数 $f(x)$ 满足 $f(2-x) = f(2+x)$，且当 $x \\in [0, 2]$ 时，$f(x) = 2x - x^2$，则 $f(7.5) + \\sum_{k=1}^{2025} f(k) =$（ ）",
        options: [
          "A. $-\\dfrac{3}{4}$",
          "B. $\\dfrac{1}{4}$",
          "C. $\\dfrac{5}{4}$",
          "D. $\\dfrac{7}{4}$"
        ],
        correctOption: 1,
        hint: "奇函数给出对称中心 $(0,0)$，$f(2-x)=f(2+x)$ 给出对称轴 $x=2$。一轴一中心，周期是多少？先算一个完整周期内各项的和！",
        answer: "B（即 $\\dfrac{1}{4}$）",
        steps: [
          "定周期：$f(x)$ 是 $\\mathbb{R}$ 上奇函数 $\\implies$ 关于原点 $(0,0)$ 中心对称且 $f(0)=0$；又 $f(2-x)=f(2+x) \\implies$ 关于直线 $x=2$ 轴对称。由「一轴一中心」定理得周期 $T = 4|2 - 0| = 8$。",
          "算单周期前 8 项值：由 $[0,2]$ 解析式得 $f(1)=1,\\ f(2)=0$；由 $x=2$ 轴对称得 $f(3)=f(1)=1,\\ f(4)=f(0)=0$；由奇函数及周期 $8$ 得 $f(5)=f(-3)=-f(3)=-1,\\ f(6)=-f(2)=0,\\ f(7)=f(-1)=-1,\\ f(8)=f(0)=0$。",
          "周期求和：一个周期的和 $f(1)+f(2)+\\dots+f(8) = 1+0+1+0-1+0-1+0 = 0$。因 $2025 = 8 \\times 253 + 1$，故 $\\sum_{k=1}^{2025} f(k) = 253 \\times 0 + f(1) = 1$。",
          "求 $f(7.5)$：$f(7.5) = f(7.5 - 8) = f(-0.5) = -f(0.5) = -(2\\times 0.5 - 0.5^2) = -\\dfrac{3}{4}$。总和为 $1 - \\dfrac{3}{4} = \\dfrac{1}{4}$，选 B。"
        ],
        fastMethod: "【检验技巧】考场上算单周期和时，由于周期函数关于 $(0,0)$ 中心对称，必有 $f(k) + f(8-k) = f(k) + f(-k) = 0$（对 $k=1,2,3$ 配对抵消，且 $f(4)=f(8)=0$），根本不用逐项算就能断定一个周期 8 项和必为 $0$！"
      },
      {
        id: "ch03-e02",
        source: "高考经典母题 · 隐形奇函数平移求值",
        qType: "填空题",
        difficulty: "中档",
        targetFormulas: ["奇函数+常数模型"],
        question: "设函数 $f(x) = \\ln\\left(\\sqrt{x^2+1} + x\\right) + \\dfrac{2x^3}{x^2+1} + 3$，若 $f(a) = 8$，则 $f(-a) =$________。",
        hint: "千万不要去解超越方程求 $a$！把常数 $3$ 剥离出来，检验剩余部分 $g(x) = f(x) - 3$ 的奇偶性。",
        answer: "$-2$",
        steps: [
          "剥离常数构造辅助函数：令 $g(x) = f(x) - 3 = \\ln\\left(\\sqrt{x^2+1}+x\\right) + \\dfrac{2x^3}{x^2+1}$，其定义域为 $\\mathbb{R}$。",
          "证明 $g(x)$ 为奇函数：$g(-x) = \\ln\\left(\\sqrt{x^2+1}-x\\right) - \\dfrac{2x^3}{x^2+1} = \\ln\\dfrac{(\\sqrt{x^2+1}-x)(\\sqrt{x^2+1}+x)}{\\sqrt{x^2+1}+x} - \\dfrac{2x^3}{x^2+1} = \\ln(\\sqrt{x^2+1}+x)^{-1} - \\dfrac{2x^3}{x^2+1} = -g(x)$。",
          "利用对称和不变：$f(a) + f(-a) = [g(a) + 3] + [g(-a) + 3] = 0 + 6 = 6$。",
          "代入 $f(a) = 8$，解得 $f(-a) = 6 - 8 = -2$。"
        ],
        fastMethod: "【秒杀记忆】背熟 $\\ln(\\sqrt{x^2+1}+x)$ 是奇函数后，一眼看出 $f(x) = \\text{奇}+\\text{奇}+3$，直接口算 $2\\times 3 - 8 = -2$，耗时不超过 5 秒！"
      }
    ]
  },

  {
    id: "ch04",
    number: "04",
    bookId: "b1",
    bookName: "必修第一册",
    module: "函数与导数",
    title: "指数函数与对数函数",
    subtitle: "指对幂运算 · 换底公式 · 指对比大小 · 复合函数零点",
    examScore: "约 5 ~ 10 分",
    examFreq: "必考 · 100%",
    difficulty: 4,
    questionSlots: "单选第 6~8 题（比大小/零点） · 渗透于导数大题",
    overview: "指对运算是高中代数变形的硬功夫。新高考两大标志性题型：一是「指对幂三数比大小」（常驻单选压轴位，融合切线放缩与构造函数）；二是「分段/复合函数零点个数与根的和积范围」。",
    diagramKey: "exp_log_curves",
    formulaGroups: [
      {
        groupTitle: "一、指数幂与对数核心运算公式",
        items: [
          {
            id: "ch04-f01",
            name: "分数指数幂与根式互化法则",
            tag: "核心必背",
            latex: "a^{\\frac{m}{n}} = \\sqrt[n]{a^m}, \\qquad a^{-\\frac{m}{n}} = \\frac{1}{\\sqrt[n]{a^m}} \\quad (a>0,\\ m,n\\in\\mathbb{N}^*,\\ n>1)",
            note: "偶次根式开方必加绝对值：当 $n$ 为奇数时 $\\sqrt[n]{a^n} = a$；当 $n$ 为偶数时 $\\sqrt[n]{a^n} = |a|$！"
          },
          {
            id: "ch04-f02",
            name: "对数定义、对数恒等式与基本运算法则",
            tag: "核心必背",
            latex: "a^b = N \\iff b = \\log_a N; \\quad a^{\\log_a N} = N; \\quad \\log_a(MN) = \\log_a M + \\log_a N,\\ \\log_a\\frac{M}{N} = \\log_a M - \\log_a N,\\ \\log_a M^k = k\\log_a M",
            note: "前提条件：$a>0, a\\neq 1$ 且 $M>0, N>0$！注意易错变形：$\\log_a(x^2) = 2\\log_a |x|$（定义域为 $x\\neq 0$，绝不能漏掉绝对值缩小定义域）。"
          },
          {
            id: "ch04-f03",
            name: "对数换底公式与三大连锁推论",
            tag: "核心必背",
            latex: "\\log_a b = \\frac{\\ln b}{\\ln a} = \\frac{\\log_c b}{\\log_c a}; \\qquad \\log_{a^m} b^n = \\frac{n}{m}\\log_a b; \\qquad \\log_a b \\cdot \\log_b a = 1; \\qquad \\log_a b \\cdot \\log_b c = \\log_a c",
            note: "遇到不同底数的对数相乘或比大小，统一用自然对数 $\\ln$ 换底（$\\log_a b = \\frac{\\ln b}{\\ln a}$），以便直接衔接导数求导工具！"
          }
        ]
      },
      {
        groupTitle: "二、反函数对称性与函数零点定理",
        items: [
          {
            id: "ch04-f04",
            name: "同底指数函数与对数函数的反函数对称关系",
            tag: "高频考点",
            latex: "y = a^x \\text{ 与 } y = \\log_a x \\ (a>0,a\\neq 1) \\text{ 图象关于直线 } y = x \\text{ 对称}",
            note: "黄金二级模型：若方程 $a^x + x = m$ 的根为 $x_1$，$\\log_a x + x = m$ 的根为 $x_2$，则两交点 $(x_1, m-x_1)$ 与 $(x_2, m-x_2)$ 关于 $y=x$ 对称，必有 **$x_1 + x_2 = m$**！"
          },
          {
            id: "ch04-f05",
            name: "函数零点存在定理",
            tag: "核心必背",
            latex: "f(x) \\text{ 在 } [a,b] \\text{ 上连续，且 } f(a)\\cdot f(b) < 0 \\implies \\exists c \\in (a,b),\\text{ 使得 } f(c) = 0",
            note: "零点存在定理只能保证「至少有一个零点」；若再附加「$f(x)$ 在 $(a,b)$ 上单调」，则可断定在 $(a,b)$ 内有**唯一零点**！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch04-t01",
        type: "秒杀技巧",
        title: "指对幂比大小「三板斧」：搭桥法 · 同构构造 · 泰勒估值",
        scenario: "单选第 7/8 题给出三个数值极接近的指对幂常数（如 $0.1e^{0.1},\\ \\frac{1}{9},\\ -\\ln 0.9$ 或 $e^\\pi$ 与 $\\pi^e$）比大小。",
        formula: "\\begin{cases} e^x \\approx 1 + x + \\dfrac{x^2}{2} + \\dfrac{x^3}{6} \\\\ \\ln(1+x) \\approx x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3}, \\quad -\\ln(1-x) \\approx x + \\dfrac{x^2}{2} + \\dfrac{x^3}{3} \\end{cases} \\quad (|x| \\text{ 较小时极准})",
        detail: "按难度分级出手：① **第一板斧（中间值搭桥）**：先看正负、与 $1$ 或 $\\frac{1}{2}$ 比大小，能分出高低直接结束；② **第二板斧（构造函数）**：如比 $a^b$ 与 $b^a$，同取对数比 $\\frac{\\ln a}{a}$ 与 $\\frac{\\ln b}{b}$，利用 $g(x)=\\frac{\\ln x}{x}$ 在 $(0,e)$ 增、$(e,+\\infty)$ 减（**$e$ 是天下第一大**，故 $e^\\pi > \\pi^e$！）；③ **第三板斧（泰勒三项微距镜）**：当两数差值在 $0.005$ 以内（如 $x=0.1$ 附近），展开到 $x^2$ 或 $x^3$ 项直接比小数大小，百发百中！"
      },
      {
        id: "ch04-t02",
        type: "二级结论",
        title: "对数绝对值折线图双根之积恒为 1",
        scenario: "直线 $y = m$ 与函数 $f(x) = |\\ln x|$（或 $|\\log_a x|$）交于两个不同横坐标 $0 < x_1 < x_2$，求 $x_1 x_2$ 或 $x_1 + 2x_2$ 范围。",
        formula: "|\\log_a x_1| = |\\log_a x_2| \\ (0 < x_1 < 1 < x_2) \\implies -\\log_a x_1 = \\log_a x_2 \\implies x_1 x_2 = 1",
        detail: "同理，若与 $f(x) = |2^x - 1|$ 交于 $x_1 < 0 < x_2$，则 $1 - 2^{x_1} = 2^{x_2} - 1 \\implies 2^{x_1} + 2^{x_2} = 2$。拿到 $x_1 x_2 = 1$ 后代入消元转化为关于 $x_2 \\in (1, b)$ 的单变量对勾函数求范围即可！"
      },
      {
        id: "ch04-t03",
        type: "通法套路",
        title: "嵌套复合函数 $f(f(x))=k$ 零点个数「换元双图法」",
        scenario: "求复合方程 $a[f(x)]^2 + bf(x) + c = 0$ 或 $y = f(f(x)) - m$ 的实根个数。",
        formula: "\\text{第一步：令 } t = f(x) \\text{ 解外层得 } t_1, t_2; \\qquad \\text{第二步：画 } y=f(x) \\text{ 与水平线 } y=t_1,\\ y=t_2 \\text{ 数交点总和}",
        detail: "严禁直接套入解析式硬算！把内层看作高度 $t$，先在外层求出有几个合法的 $t_i$（必须在 $f(x)$ 的值域内），再回到 $y=f(x)$ 的图象上画几条水平直线 $y=t_i$，各条水平线交点个数相加即为最终总零点数。"
      }
    ],
    examples: [
      {
        id: "ch04-e01",
        source: "2022 新高考Ⅰ卷 · 第 7 题（史上经典比大小真题）",
        qType: "单选题",
        difficulty: "压轴",
        targetFormulas: ["切线放缩", "构造函数求导", "泰勒展开秒杀"],
        question: "设 $a = 0.1e^{0.1}$，$b = \\dfrac{1}{9}$，$c = -\\ln 0.9$，则（ ）",
        options: [
          "A. $a < b < c$",
          "B. $c < b < a$",
          "C. $c < a < b$",
          "D. $a < c < b$"
        ],
        correctOption: 2,
        hint: "注意到 $0.1 = \\frac{1}{10}$，$\\frac{1}{9} = \\frac{0.1}{1-0.1}$，$-\\ln 0.9 = -\\ln(1-0.1)$！三者全是参数 $x = 0.1$ 时的函数值！",
        answer: "C（即 $c < a < b$）",
        steps: [
          "统一参数化归：令 $x = 0.1$，则 $a = x e^x$，$b = \\dfrac{x}{1-x}$，$c = -\\ln(1-x)$。",
          "严谨比 $a$ 与 $b$：先用切线放缩 $\\ln t < t - 1\\ (t\\neq 1)$，取 $t=0.9$ 得 $\\ln 0.9 < -0.1 \\implies -\\ln 0.9 > 0.1 \\implies \\ln\\dfrac{10}{9} > 0.1 \\implies \\dfrac{10}{9} > e^{0.1}$。两边同乘 $0.1$ 即得 $\\dfrac{1}{9} > 0.1e^{0.1}$，故 **$b > a$**。",
          "严谨比 $a$ 与 $c$：构造 $f(x) = x e^x + \\ln(1-x)\\ (x \\in [0, 0.1])$，求导 $f'(x) = (1+x)e^x - \\dfrac{1}{1-x} = \\dfrac{(1-x^2)e^x - 1}{1-x}$。令 $h(x)=(1-x^2)e^x$，在 $(0, 0.1]$ 上 $h'(x)=(1-2x-x^2)e^x > 0$，故 $h(x) > h(0)=1 \\implies f'(x) > 0 \\implies f(0.1) > f(0)=0$，即 $0.1e^{0.1} > -\\ln 0.9$，故 **$a > c$**。",
          "综上 $c < a < b$，故选 C。"
        ],
        fastMethod: "【考场泰勒展开 20 秒降维秒杀】在 $x=0.1$ 处展开到前两/三项：\n• $b = \\frac{x}{1-x} = x + x^2 + x^3 + \\dots = 0.1 + 0.01 + 0.001 = 0.111\\dots$\n• $a = x e^x = x(1 + x + \\frac{x^2}{2} + \\dots) = 0.1 + 0.01 + 0.0005 = 0.1105\\dots$\n• $c = -\\ln(1-x) = x + \\frac{x^2}{2} + \\frac{x^3}{3} + \\dots = 0.1 + 0.005 + 0.0003 = 0.1053\\dots$\n一眼看出 $0.1053 < 0.1105 < 0.111$，即 $c < a < b$，零失误秒选 C！"
      },
      {
        id: "ch04-e02",
        source: "高考高频基础题 · 指对互化与换底求值",
        qType: "填空题",
        difficulty: "基础",
        targetFormulas: ["指对互化", "换底公式倒数性质"],
        question: "已知实数 $a, b$ 满足 $2^a = 5^b = \\sqrt{10}$，则 $\\dfrac{1}{a} + \\dfrac{1}{b} =$________。",
        hint: "先把 $a, b$ 用对数表示出来，再利用 $\\frac{1}{\\log_m n} = \\log_n m$ 把底数统一为 $\\sqrt{10}$！",
        answer: "$2$",
        steps: [
          "由指数化对数得：$a = \\log_2 \\sqrt{10}$，$b = \\log_5 \\sqrt{10}$。",
          "利用换底公式倒数推论 $\\dfrac{1}{\\log_a b} = \\log_b a$，得 $\\dfrac{1}{a} = \\log_{\\sqrt{10}} 2$，$\\dfrac{1}{b} = \\log_{\\sqrt{10}} 5$。",
          "同底对数相加化乘积：$\\dfrac{1}{a} + \\dfrac{1}{b} = \\log_{\\sqrt{10}} 2 + \\log_{\\sqrt{10}} 5 = \\log_{\\sqrt{10}} 10 = \\log_{10^{1/2}} 10^1 = 2$。"
        ],
        fastMethod: "【指数幂一步法】由 $2^a = 10^{1/2} \\implies 2 = 10^{\\frac{1}{2a}}$，同理 $5 = 10^{\\frac{1}{2b}}$。两式相乘：$10 = 2 \\times 5 = 10^{\\frac{1}{2a} + \\frac{1}{2b}} \\implies \\frac{1}{2a}+\\frac{1}{2b}=1 \\implies \\frac{1}{a}+\\frac{1}{b}=2$！"
      }
    ]
  },

  {
    id: "ch05",
    number: "05",
    bookId: "b1",
    bookName: "必修第一册",
    module: "三角与向量",
    title: "三角函数（含三角恒等变换）",
    subtitle: "诱导公式 · 和差倍角 · 辅助角 · 图象平移伸缩与 ω 范围",
    examScore: "约 12 ~ 17 分",
    examFreq: "必考 · 100%",
    difficulty: 3,
    questionSlots: "单选 1 题 + 多选/填空 1 题（或与解三角形轮换解答第 15 题）",
    overview: "高考性价比最高的“黄金得分仓”。公式密度居全书之冠，核心在于熟练掌握和差角、二倍角与降幂辅助角的「化一（$A\\sin(\\omega x+\\varphi)$）」流水线，以及利用整体换元精准卡住参数 $\\omega$ 的取值边界。",
    diagramKey: "trig_wave",
    formulaGroups: [
      {
        groupTitle: "一、弧度制、同角关系与诱导公式",
        items: [
          {
            id: "ch05-f01",
            name: "扇形弧长与面积公式（弧度制）",
            tag: "高频考点",
            latex: "l = |\\alpha| r, \\qquad S = \\frac{1}{2} l r = \\frac{1}{2} |\\alpha| r^2 \\qquad (\\alpha \\text{ 必须用弧度制！})",
            note: "小结论：当扇形周长 $C = 2r + l$ 为定值时，由基本不等式 $2r + l \\ge 2\\sqrt{2rl}$，当且仅当 $2r = l$（即圆心角 $\\alpha = 2$ 弧度）时扇形面积最大！"
          },
          {
            id: "ch05-f02",
            name: "同角三角函数基本关系与 sin±cos 平方桥",
            tag: "核心必背",
            latex: "\\sin^2\\alpha + \\cos^2\\alpha = 1, \\quad \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}; \\quad (\\sin\\alpha \\pm \\cos\\alpha)^2 = 1 \\pm \\sin 2\\alpha",
            note: "知一求二利器：已知 $\\sin\\alpha + \\cos\\alpha = t\\ (|t|\\le\\sqrt{2})$，平方即得 $\\sin 2\\alpha = t^2 - 1$，再结合 $(\\sin\\alpha - \\cos\\alpha)^2 = 2 - t^2$ 及象限符号开方！"
          },
          {
            id: "ch05-f03",
            name: "诱导公式总口诀",
            tag: "核心必背",
            latex: "k\\cdot\\frac{\\pi}{2} \\pm \\alpha\\ (k\\in\\mathbb{Z}): \\quad \\text{「奇变偶不变，符号看象限」}",
            note: "操作两步：① $k$ 为奇数时 $\\sin \\leftrightarrow \\cos,\\ \\tan \\leftrightarrow \\cot$，$k$ 为偶数时函数名不变；② **把 $\\alpha$ 一律视作第一象限锐角**，看原角 $k\\frac{\\pi}{2}\\pm\\alpha$ 落入第几象限，决定结果前面添正号还是负号！"
          }
        ]
      },
      {
        groupTitle: "二、三角恒等变换全套公式（重中之重）",
        items: [
          {
            id: "ch05-f04",
            name: "两角和与差的正弦、余弦、正切公式",
            tag: "核心必背",
            latex: "\\begin{aligned} \\sin(\\alpha \\pm \\beta) &= \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta \\\\ \\cos(\\alpha \\pm \\beta) &= \\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta \\\\ \\tan(\\alpha \\pm \\beta) &= \\frac{\\tan\\alpha \\pm \\tan\\beta}{1 \\mp \\tan\\alpha\\tan\\beta} \\implies \\tan\\alpha \\pm \\tan\\beta = \\tan(\\alpha\\pm\\beta)(1 \\mp \\tan\\alpha\\tan\\beta) \\end{aligned}",
            note: "口诀：「正余余正符号同，余余正正符号反」。特别注意正切公式的**逆用变形**，看到 $\\tan 20^\\circ + \\tan 25^\\circ + \\tan 20^\\circ\\tan 25^\\circ$ 立秒等于 $\\tan 45^\\circ = 1$！"
          },
          {
            id: "ch05-f05",
            name: "二倍角公式与降幂扩角公式（化一必经之路）",
            tag: "核心必背",
            latex: "\\begin{aligned} \\sin 2\\alpha &= 2\\sin\\alpha\\cos\\alpha, \\qquad \\tan 2\\alpha = \\frac{2\\tan\\alpha}{1 - \\tan^2\\alpha} \\\\ \\cos 2\\alpha &= \\cos^2\\alpha - \\sin^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha \\implies \\sin^2\\alpha = \\frac{1-\\cos 2\\alpha}{2},\\ \\cos^2\\alpha = \\frac{1+\\cos 2\\alpha}{2} \\end{aligned}",
            note: "三角大题化简标准三步曲：① 遇平方先用**降幂公式**消平方扩二倍角；② 遇乘积 $\\sin x\\cos x$ 化 $\\frac{1}{2}\\sin 2x$；③ 最后用**辅助角公式**合二为一！"
          },
          {
            id: "ch05-f06",
            name: "辅助角公式（合一变形）",
            tag: "核心必背",
            latex: "a\\sin\\omega x + b\\cos\\omega x = \\sqrt{a^2+b^2}\\,\\sin(\\omega x + \\varphi) \\qquad \\left(\\cos\\varphi = \\frac{a}{\\sqrt{a^2+b^2}},\\ \\sin\\varphi = \\frac{b}{\\sqrt{a^2+b^2}}\\right)",
            note: "必背三大特例：① $\\sin x \\pm \\cos x = \\sqrt{2}\\sin\\left(x \\pm \\frac{\\pi}{4}\\right)$；② $\\sqrt{3}\\sin x \\pm \\cos x = 2\\sin\\left(x \\pm \\frac{\\pi}{6}\\right)$；③ $\\sin x \\pm \\sqrt{3}\\cos x = 2\\sin\\left(x \\pm \\frac{\\pi}{3}\\right)$。"
          }
        ]
      },
      {
        groupTitle: "三、$y = A\\sin(\\omega x + \\varphi)$ 图象变换与性质",
        items: [
          {
            id: "ch05-f07",
            name: "周期、对称轴、对称中心与单调区间（$\\omega > 0, A > 0$）",
            tag: "核心必背",
            latex: "T = \\frac{2\\pi}{\\omega}; \\quad \\text{对称轴: } \\omega x+\\varphi = k\\pi+\\frac{\\pi}{2}; \\quad \\text{对称中心: } (x_0, 0)\\text{ 满足 } \\omega x_0+\\varphi = k\\pi\\ (k\\in\\mathbb{Z})",
            note: "单调增区间：令 $-\\frac{\\pi}{2} + 2k\\pi \\le \\omega x + \\varphi \\le \\frac{\\pi}{2} + 2k\\pi$ 解出 $x$。若 $\\omega < 0$，**先用诱导公式提负号把 $\\omega$ 变为正数**再套公式，永不出错！"
          },
          {
            id: "ch05-f08",
            name: "三角函数图象平移与伸缩变换法则",
            tag: "易混定理",
            latex: "y = \\sin(\\omega x + \\varphi) \\xrightarrow{\\text{向右平移 } h \\text{ 个单位}} y = \\sin\\big[\\omega(x - h) + \\varphi\\big] = \\sin(\\omega x - \\omega h + \\varphi)",
            note: "铁律：**一切平移与横坐标伸缩永远只单独作用于字母 $x$ 本身！** 横坐标伸长到原来的 $k$ 倍，即把 $x$ 换为 $\\frac{1}{k}x$（$\\varphi$ 岿然不动）！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch05-t01",
        type: "秒杀技巧",
        title: "「配角不拆角」铁律：已知复杂角求另一复杂角",
        scenario: "已知 $\\cos(\\alpha - \\frac{\\pi}{6})$ 或 $\\sin(\\alpha + \\beta)$，求 $\\sin(\\alpha + \\frac{\\pi}{3})$、$\\cos(2\\alpha + \\frac{\\pi}{6})$ 等。",
        formula: "\\alpha + \\frac{\\pi}{3} = \\left(\\alpha - \\frac{\\pi}{6}\\right) + \\frac{\\pi}{2}, \\qquad 2\\alpha = (\\alpha + \\beta) + (\\alpha - \\beta)",
        detail: "**绝对禁止把 $\\cos(\\alpha - \\frac{\\pi}{6})$ 暴力展开去解 $\\sin\\alpha, \\cos\\alpha$ 方程组！** 永远把已知角设为一个整体单角 $\\theta$，观察待求角与 $\\theta$（或 $2\\theta$）相加、相减是否等于 $\\frac{\\pi}{2}, \\pi, \\frac{\\pi}{3}$ 等特殊角，一步诱导公式直接出结果！",
        warning: "开方求 $\\sin\\theta$ 或 $\\cos\\theta$ 前，必须先根据 $\\alpha$ 的范围精确算出**整体角 $\\theta$ 所在的压缩区间**定正负，切勿漏看范围产生增根！"
      },
      {
        id: "ch05-t02",
        type: "秒杀技巧",
        title: "弦切齐次式「配 1 同除 $\\cos^2\\alpha$」大法",
        scenario: "已知 $\\tan\\alpha = m$，求关于 $\\sin\\alpha, \\cos\\alpha$ 的一次齐次分式或二次齐次多项式（如 $a\\sin^2\\alpha + b\\sin\\alpha\\cos\\alpha + c$）。",
        formula: "a\\sin^2\\alpha + b\\sin\\alpha\\cos\\alpha = \\frac{a\\sin^2\\alpha + b\\sin\\alpha\\cos\\alpha}{\\sin^2\\alpha + \\cos^2\\alpha} = \\frac{a\\tan^2\\alpha + b\\tan\\alpha}{\\tan^2\\alpha + 1}",
        detail: "只要每一项关于 $\\sin\\alpha, \\cos\\alpha$ 的次数相同：① 若本来是分式，分子分母同除以 $\\cos\\alpha$ 或 $\\cos^2\\alpha$；② 若是整式，**在分母无中生有补一个 $1 = \\sin^2\\alpha + \\cos^2\\alpha$**，再上下同除以 $\\cos^2\\alpha$，瞬间全部变成 $\\tan\\alpha$ 的有理式！"
      },
      {
        id: "ch05-t03",
        type: "通法套路",
        title: "参数 $\\omega$ 取值范围「整体换元画波卡右端」通法",
        scenario: "已知 $f(x)=A\\sin(\\omega x+\\varphi)$（$\\omega>0$）在区间 $[a,b]$ 上恰有 $k$ 个零点/极值点，或单调不减，求 $\\omega$ 范围。",
        formula: "X = \\omega x + \\varphi \\in [\\omega a + \\varphi,\\ \\omega b + \\varphi] \\implies \\text{画标准 } y=\\sin X \\text{ 曲线卡右端点 } \\omega b + \\varphi",
        detail: "把 $\\omega x+\\varphi$ 整体换为 $X$，左端点（当 $a=0$ 时为常数 $\\varphi$）直接固定在标准正弦波 $y=\\sin X$ 上！接着向右数出第 $k$ 个零点（或极值点）$P_k$ 和第 $k+1$ 个点 $P_{k+1}$，令右端点落入 $[P_k, P_{k+1})$（开闭区间严格核对题干是 $[0,\\pi]$ 还是 $(0,\\pi)$），一列不等式永不翻车！"
      }
    ],
    examples: [
      {
        id: "ch05-e01",
        source: "高考高频经典题 · 整体配角与二倍角综合",
        qType: "单选题",
        difficulty: "中档",
        targetFormulas: ["整体配角思想", "诱导公式", "二倍角公式"],
        question: "已知 $\\alpha \\in \\left(\\dfrac{\\pi}{6},\\, \\dfrac{2\\pi}{3}\\right)$，且 $\\cos\\left(\\alpha - \\dfrac{\\pi}{6}\\right) = \\dfrac{3}{5}$，则 $\\cos\\left(2\\alpha + \\dfrac{\\pi}{6}\\right) =$（ ）",
        options: [
          "A. $-\\dfrac{24}{25}$",
          "B. $-\\dfrac{7}{25}$",
          "C. $\\dfrac{7}{25}$",
          "D. $\\dfrac{24}{25}$"
        ],
        correctOption: 0,
        hint: "令 $\\theta = \\alpha - \\frac{\\pi}{6}$，看看目标角 $2\\alpha + \\frac{\\pi}{6}$ 和 $2\\theta$ 相差多少？",
        answer: "A（即 $-\\dfrac{24}{25}$）",
        steps: [
          "换元定范围：令 $\\theta = \\alpha - \\dfrac{\\pi}{6}$。由 $\\alpha \\in \\left(\\dfrac{\\pi}{6}, \\dfrac{2\\pi}{3}\\right)$ 知 $\\theta \\in \\left(0, \\dfrac{\\pi}{2}\\right)$。",
          "求同角正弦：因为 $\\theta \\in \\left(0, \\dfrac{\\pi}{2}\\right)$ 且 $\\cos\\theta = \\dfrac{3}{5}$，所以 $\\sin\\theta = \\sqrt{1 - \\cos^2\\theta} = \\dfrac{4}{5}$。",
          "精准配角：$2\\alpha + \\dfrac{\\pi}{6} = 2\\left(\\alpha - \\dfrac{\\pi}{6}\\right) + \\dfrac{\\pi}{2} = 2\\theta + \\dfrac{\\pi}{2}$。",
          "诱导与二倍角收官：$\\cos\\left(2\\alpha + \\dfrac{\\pi}{6}\\right) = \\cos\\left(2\\theta + \\dfrac{\\pi}{2}\\right) = -\\sin 2\\theta = -2\\sin\\theta\\cos\\theta = -2 \\times \\dfrac{4}{5} \\times \\dfrac{3}{5} = -\\dfrac{24}{25}$，选 A。"
        ],
        fastMethod: "【避坑复盘】不少同学误把 $2\\alpha + \\frac{\\pi}{6}$ 用 $\\cos 2\\theta = 2\\cos^2\\theta - 1 = -\\frac{7}{25}$ 错选 B！记住先观察 $2\\theta = 2\\alpha - \\frac{\\pi}{3}$，与 $2\\alpha + \\frac{\\pi}{6}$ 恰好相差 $\\frac{\\pi}{2}$（奇变：$\\cos \\to -\\sin$）。"
      },
      {
        id: "ch05-e02",
        source: "新高考Ⅰ卷题型 · 三角函数零点个数卡 ω 范围",
        qType: "填空题",
        difficulty: "拔高",
        targetFormulas: ["整体换元 X=ωx+φ", "区间开闭边界检验"],
        question: "已知函数 $f(x) = 2\\sin\\left(\\omega x + \\dfrac{\\pi}{6}\\right)\\ (\\omega > 0)$ 在闭区间 $[0, \\pi]$ 上恰有 $3$ 个零点，则实数 $\\omega$ 的取值范围是________。",
        hint: "当 $x \\in [0, \\pi]$ 时，整体角 $X = \\omega x + \\frac{\\pi}{6} \\in [\\frac{\\pi}{6}, \\omega\\pi + \\frac{\\pi}{6}]$。从 $X=\\frac{\\pi}{6}$ 往右数，$\\sin X = 0$ 的前 4 个零点分别是谁？",
        answer: "$\\left[\\dfrac{17}{6},\\, \\dfrac{23}{6}\\right)$",
        steps: [
          "整体换元求相位区间：因为 $x \\in [0, \\pi]$ 且 $\\omega > 0$，所以 $X = \\omega x + \\dfrac{\\pi}{6} \\in \\left[\\dfrac{\\pi}{6},\\, \\omega\\pi + \\dfrac{\\pi}{6}\\right]$。",
          "定位标准正弦曲线零点：在 $X \\ge \\dfrac{\\pi}{6}$ 范围内，使 $\\sin X = 0$ 的零点依次为 $X_1 = \\pi,\\ X_2 = 2\\pi,\\ X_3 = 3\\pi,\\ X_4 = 4\\pi,\\dots$",
          "卡住右端点范围：要使区间 $\\left[\\dfrac{\\pi}{6}, \\omega\\pi + \\dfrac{\\pi}{6}\\right]$ 内恰含 $3$ 个零点，右端点必须盖住 $3\\pi$ 且不能触及 $4\\pi$：",
          "列双边不等式：$3\\pi \\le \\omega\\pi + \\dfrac{\\pi}{6} < 4\\pi$（注意：左等号取到时右端点恰为 $3\\pi$，含第 3 个零点；右等号若取到会多出第 4 个零点 $4\\pi$，故左闭右开！）。",
          "两边同减 $\\dfrac{\\pi}{6}$ 再除以 $\\pi$，解得 $\\dfrac{17}{6} \\le \\omega < \\dfrac{23}{6}$。"
        ],
        fastMethod: "【端点开闭防错口诀】题目给闭区间 $[0, \\pi]$，则 $X$ 的右端点是实心点，因此「想要的那个点取 $\\le$，不想要的下一个点取 $<$」；若题目给开区间 $(0, \\pi)$，则右端点是空心点，不等号改为 $3\\pi < \\omega\\pi + \\frac{\\pi}{6} \\le 4\\pi$！"
      }
    ]
  }
];
