// 选择性必修第三册（第16章 ~ 第18章）完整公式、二级结论技巧与高考典型例题
window.BOOK5_CHAPTERS = [
  {
    id: "ch16",
    number: "16",
    bookId: "b5",
    bookName: "选择性必修第三册",
    module: "概率与统计",
    title: "计数原理",
    subtitle: "分类与分步 · 排列组合七大模型 · 二项式定理与赋值法",
    examScore: "约 5 ~ 10 分",
    examFreq: "必考 · 100%",
    difficulty: 3,
    questionSlots: "单选/填空 1~2 题（常驻填空第 12/13 题）",
    overview: "短小精悍、思维密度极高的拿分板块。高考通常稳定命制一道排列组合应用题（分组分配、相邻插空或涂色选课）和一道二项式定理题（求特定项系数或赋值法求系数和），也是后续古典概型与超几何分布的计算底座。",
    formulaGroups: [
      {
        groupTitle: "一、排列数、组合数及帕斯卡性质",
        items: [
          {
            id: "ch16-f01",
            name: "排列数与组合数阶乘公式",
            tag: "核心必背",
            latex: "A_n^m = n(n-1)\\cdots(n-m+1) = \\frac{n!}{(n-m)!}; \\qquad C_n^m = \\frac{A_n^m}{A_m^m} = \\frac{n!}{m!(n-m)!} \\quad (m \\le n,\\ 0! = 1)",
            note: "规定 $0! = 1,\\ C_n^0 = 1$。本质区分：取出元素后**与顺序有关**（调换两人位置算新方案）是**排列 $A$**；**与顺序无关**（组团选代表）是**组合 $C$**。"
          },
          {
            id: "ch16-f02",
            name: "组合数的两大黄金恒等式（对称性 · 递推合并）",
            tag: "核心必背",
            latex: "C_n^m = C_n^{n-m}; \\qquad C_n^m + C_n^{m-1} = C_{n+1}^m \\quad (\\text{口诀：下标相同、上标差 } 1 \\implies \\text{下标加 } 1,\\text{ 上标取大})",
            note: "方程 $C_n^x = C_n^y$ 的两解情况：$x = y$ **或** $x + y = n$！连加求和链：$C_3^3 + C_4^3 + C_5^3 + \\dots + C_{10}^3 = C_4^4 + C_4^3 + \\dots + C_{10}^3 = C_{11}^4$！"
          }
        ]
      },
      {
        groupTitle: "二、二项式定理、通项公式与系数性质",
        items: [
          {
            id: "ch16-f03",
            name: "二项式定理与第 $k+1$ 项通项公式",
            tag: "核心必背",
            latex: "(a + b)^n = \\sum_{k=0}^n C_n^k a^{n-k} b^k; \\qquad \\text{第 } (k+1) \\text{ 项通项：} T_{k+1} = C_n^k a^{n-k} b^k \\quad (k=0,1,\\dots,n)",
            note: "**三大高频扣分点**：① $T_{k+1}$ 是第 **$k+1$** 项而非第 $k$ 项；② 必须区分「**二项式系数**」（永远只是正数 $C_n^k$）与「**项的系数**」（包含 $a,b$ 自带的数字与正负号）！③ $(a-b)^n$ 中 $b$ 必须连带负号写作 $(-b)^k$！"
          },
          {
            id: "ch16-f04",
            name: "二项式系数和与奇偶项二项式系数和公式",
            tag: "核心必背",
            latex: "\\sum_{k=0}^n C_n^k = 2^n; \\qquad C_n^0 + C_n^2 + C_n^4 + \\cdots = C_n^1 + C_n^3 + C_n^5 + \\cdots = 2^{n-1}",
            note: "二项式系数最大值：当 $n$ 为偶数时，仅中间一项 $C_n^{n/2}$ 最大；当 $n$ 为奇数时，中间两项 $C_n^{(n-1)/2} = C_n^{(n+1)/2}$ 并列最大！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch16-t01",
        type: "通法套路",
        title: "排列组合七大必考模型速查总口诀（尤其警惕平均分组消序！）",
        scenario: "人员分配、排队照相、相同名额分配、错位拿包等全部计数题型。",
        formula: "\\begin{cases} \\text{① 相邻捆绑法、② 不相邻插空法、③ 定序除法消序 } \\left(\\dfrac{A_n^n}{A_k^k}\\right) \\\\ \\text{④ 相同元素隔板法：} n \\text{ 个相同球分 } m \\text{ 个不同盒，每盒至少 } 1 \\text{ 个} \\implies C_{n-1}^{m-1} \\\\ \\text{⑤ 不同元素分组分配：先分组再乘 } A_m^m\\text{；凡有 } k \\text{ 个等大组，分组必除以 } A_k^k\\text{ 消序！} \\\\ \\text{⑥ 错位重排数 } D_n\\text{：} D_1=0,\\ D_2=1,\\ D_3=2,\\ \\mathbf{D_4=9},\\ \\mathbf{D_5=44} \\end{cases}",
        detail: "牢记「相同球用隔板 $C_{n-1}^{m-1}$，不同人用先分组再分配」！例如 4 人分两组 `2-2` 不指定去向只有 $\\frac{C_4^2 C_2^2}{A_2^2} = 3$ 种（不除 $A_2^2$ 会重复算两遍）！若隔板法允许盒子为空（每盒 $\\ge 0$ 个），先向每盒借 1 个球化为每盒 $\\ge 1$ 个，即 $C_{n+m-1}^{m-1}$！"
      },
      {
        id: "ch16-t02",
        type: "秒杀技巧",
        title: "多项式展开系数和「赋值法全家桶」",
        scenario: "设 $(ax+b)^n = a_0 + a_1 x + a_2 x^2 + \\dots + a_n x^n$，求各项系数和、奇偶项和或绝对值和。",
        formula: "\\begin{cases} a_0 = f(0), \\quad a_0+a_1+\\dots+a_n = f(1), \\quad a_0-a_1+a_2-\\dots+(-1)^n a_n = f(-1) \\\\ \\text{偶次项和 } a_0+a_2+a_4+\\cdots = \\dfrac{f(1)+f(-1)}{2}, \\quad \\text{奇次项和 } a_1+a_3+a_5+\\cdots = \\dfrac{f(1)-f(-1)}{2} \\\\ \\text{加权导数和 } a_1 + 2a_2 + 3a_3 + \\dots + n a_n = f'(1) \\quad (\\text{两边对 } x \\text{ 求导再令 } x=1\\text{！}) \\end{cases}",
        detail: "遇到求 $|a_0| + |a_1| + \\dots + |a_n|$（如 $(1-2x)^7$），观察正负号交错规律可知 $|a_k| = (-1)^k a_k$，直接令 **$x = -1$** 算 $f(-1) = (1+2)^7 = 3^7$ 即可！"
      }
    ],
    examples: [
      {
        id: "ch16-e01",
        source: "新高考最高频计数母题 · 不同元素分组分配与消序",
        qType: "单选题",
        difficulty: "中档",
        targetFormulas: ["先分组后分配", "平均分组除以阶乘消序"],
        question: "将 $5$ 名志愿者分配到 $3$ 个不同的亚运场馆服务，要求每个场馆至少安排 $1$ 人，则不同的分配方案共有（ ）",
        options: [
          "A. $90$ 种",
          "B. $150$ 种",
          "C. $240$ 种",
          "D. $300$ 种"
        ],
        correctOption: 1,
        hint: "5 人分成 3 组只有「3-1-1」和「2-2-1」两种人数结构！注意两种结构各自都有两个人数相同的组，分组时别忘了除以 $A_2^2$！",
        answer: "B（即 $150$ 种）",
        steps: [
          "第一步（按人数分类分组）：将 $5$ 人分成 $3$ 组有两类：\n• 「3-1-1 型」（含两个 1 人等大组，除以 $A_2^2$）：$\\dfrac{C_5^3 C_2^1 C_1^1}{A_2^2} = \\dfrac{10 \\times 2 \\times 1}{2} = 10$ 种；\n• 「2-2-1 型」（含两个 2 人等大组，除以 $A_2^2$）：$\\dfrac{C_5^2 C_3^2 C_1^1}{A_2^2} = \\dfrac{10 \\times 3 \\times 1}{2} = 15$ 种。\n共有 $10 + 15 = 25$ 种无序分组方式。",
          "第二步（定向分配到不同场馆）：将分好的 $3$ 组全排列派往 $3$ 个不同场馆，共有 $25 \\times A_3^3 = 25 \\times 6 = 150$ 种方案，选 B。"
        ],
        fastMethod: "【容斥原理 5 秒验算满射数】每人有 3 个场馆可选共 $3^5$ 种，减去至少空 1 个场馆 $C_3^1\\cdot 2^5$，加回空 2 个场馆 $C_3^2\\cdot 1^5$：$3^5 - 3\\times 2^5 + 3\\times 1^5 = 243 - 96 + 3 = 150$！若忘记除以 $A_2^2$ 会算出 $300$ 掉入 D 陷阱！"
      },
      {
        id: "ch16-e02",
        source: "高考填空常驻题 · 乘积型二项式展开特定项",
        qType: "填空题",
        difficulty: "基础",
        targetFormulas: ["二项展开通项公式", "多项乘积分配配幂"],
        question: "在 $(1 + 2x^2)\\left(x - \\dfrac{1}{x}\\right)^6$ 的展开式中，常数项为________。",
        hint: "先写出右侧 $(x - x^{-1})^6$ 的通项 $(-1)^k C_6^k x^{6-2k}$，再分别与左侧的 $1$ 和 $2x^2$ 相乘配出 $x^0$！",
        answer: "$10$",
        steps: [
          "写出主体二项式通项：$\\left(x - \\dfrac{1}{x}\\right)^6$ 的通项为 $T_{k+1} = C_6^k x^{6-k}\\left(-x^{-1}\\right)^k = (-1)^k C_6^k x^{6 - 2k}\\ (k=0,1,\\dots,6)$。",
          "分支①（左取 $1$）：需 $6 - 2k = 0 \\implies k = 3$，贡献常数项 $1 \\times (-1)^3 C_6^3 = -20$。",
          "分支②（左取 $2x^2$）：乘积幂次为 $x^{2 + 6 - 2k} = x^{8 - 2k}$，令 $8 - 2k = 0 \\implies k = 4$，贡献常数项 $2 \\times (-1)^4 C_6^4 = 2 \\times 15 = 30$。",
          "两分支合并：总常数项为 $-20 + 30 = 10$。"
        ]
      }
    ]
  },

  {
    id: "ch17",
    number: "17",
    bookId: "b5",
    bookName: "选择性必修第三册",
    module: "概率与统计",
    title: "随机变量及其分布",
    subtitle: "条件概率与全概率/贝叶斯 · 期望方差 · 二项/超几何/正态分布 · 概率递推",
    examScore: "约 12 ~ 17 分",
    examFreq: "必考 · 100%",
    difficulty: 4,
    questionSlots: "单选/填空 1 题 + 解答第 17~19 题（15~17 分重头概率大题）",
    overview: "新高考情境化命题与跨章节融合的头号宠儿！除传统的二项分布、超几何分布求分布列与数学期望决策外，**「全概率公式 + 马尔可夫状态转移概率递推（概率×数列双剑合璧）」**已成为 2024~2026 新高考解答压轴的标志性母题！",
    diagramKey: "normal_curve",
    formulaGroups: [
      {
        groupTitle: "一、条件概率、全概率公式与贝叶斯公式",
        items: [
          {
            id: "ch17-f01",
            name: "条件概率公式与乘法公式（含缩减样本空间法）",
            tag: "核心必背",
            latex: "P(B \\mid A) = \\frac{P(AB)}{P(A)} = \\frac{n(AB)}{n(A)} \\ (P(A)>0); \\qquad P(AB) = P(A)\\,P(B \\mid A)",
            note: "小题秒算技巧：古典概型求 $P(B\\mid A)$ 无需除以总样本数 $n(\\Omega)$，直接把**事件 $A$ 当成新的全集**，数出 $A$ 中满足 $B$ 的样本点数 $\\frac{n(AB)}{n(A)}$ 一步出答案！"
          },
          {
            id: "ch17-f02",
            name: "全概率公式与贝叶斯公式（执果索因）",
            tag: "核心必背",
            latex: "P(B) = \\sum_{i=1}^n P(A_i)P(B \\mid A_i); \\qquad P(A_k \\mid B) = \\frac{P(A_k)P(B \\mid A_k)}{\\sum_{i=1}^n P(A_i)P(B \\mid A_i)}",
            note: "前提：$A_1, A_2, \\dots, A_n$ 构成样本空间 $\\Omega$ 的一个完备划分（两两互斥且并集为 $\\Omega$）。全概率是“由因推果”，贝叶斯是“已知结果发生了，反推它来自第 $k$ 个原因的概率”。"
          }
        ]
      },
      {
        groupTitle: "二、离散型随机变量数字特征与三大经典分布",
        items: [
          {
            id: "ch17-f03",
            name: "数学期望、方差（含平方期望速算式）及线性性质",
            tag: "核心必背",
            latex: "E(X)=\\sum_i x_i p_i; \\quad D(X)=\\sum_i (x_i-E(X))^2 p_i = E(X^2) - [E(X)]^2; \\quad E(aX+b)=aE(X)+b,\\ D(aX+b)=a^2 D(X)",
            note: "**大题救命铁律**：求完分布列所有概率 $p_i$ 后的第一件事，**在草稿纸把所有 $p_i$ 加起来检验是否严格等于 $1$**！若不等 $1$ 立即返工，绝不带着错误算期望！"
          },
          {
            id: "ch17-f04",
            name: "二项分布（有放回/独立重复） vs 超几何分布（无放回摸球）",
            tag: "核心必背",
            latex: "\\begin{aligned} X \\sim B(n, p): &\\quad P(X=k) = C_n^k p^k (1-p)^{n-k}, && E(X) = np, && D(X) = np(1-p) \\\\ X \\sim H(N, M, n): &\\quad P(X=k) = \\frac{C_M^k C_{N-M}^{n-k}}{C_N^n}, && E(X) = n\\cdot\\frac{M}{N} && (\\text{均值形式与二项分布相同！}) \\end{aligned}",
            note: "区分金标准：**有放回抽样**或总体极大（给定单次固定概率 $p$）服从**二项分布**；从有限 $N$ 件产品（含 $M$ 件次品）中**不放回抽取 $n$ 件**服从**超几何分布**！"
          },
          {
            id: "ch17-f05",
            name: "正态分布 $X \\sim N(\\mu, \\sigma^2)$ 对称性质与 $3\\sigma$ 区间概率",
            tag: "核心必背",
            latex: "\\text{对称轴 } x = \\mu \\implies P(X \\le \\mu - a) = P(X \\ge \\mu + a),\\quad P(X \\le \\mu) = 0.5; \\qquad (\\mu\\pm\\sigma,\\ \\mu\\pm 2\\sigma,\\ \\mu\\pm 3\\sigma) \\approx (0.6827,\\ 0.9545,\\ 0.9973)",
            note: "警惕参数写法：记号 $N(\\mu, \\sigma^2)$ 括号内第二个数字是**方差 $\\sigma^2$** 而非标准差 $\\sigma$！例如 $X \\sim N(2, 9)$ 中 $\\mu = 2,\\ \\sigma = 3$（不是 $9$）！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch17-t01",
        type: "通法套路",
        title: "新高考王牌压轴套路：马尔可夫链「全概率建递推 + 数列构造通项」",
        scenario: "传球游戏、机器人状态转移、比赛积分晋级，问“第 $n$ 轮后处于状态 $A$ 的概率 $P_n$”。",
        formula: "P_{n+1} = \\alpha P_n + \\beta(1 - P_n) = (\\alpha - \\beta)P_n + \\beta \\implies P_{n+1} - \\lambda = (\\alpha - \\beta)(P_n - \\lambda)\\quad \\left(\\lambda = \\frac{\\beta}{1 - \\alpha + \\beta}\\right)",
        detail: "标准三步满分模板：① 设第 $n$ 次处于目标状态的概率为 $P_n$，则处于对立状态概率为 $1 - P_n$（天然利用概率和为 1 消元！）；② 按第 $n$ 次的两种状态用**全概率公式**一步写出 $P_{n+1} = \\alpha P_n + \\beta(1 - P_n)$；③ 用第 14 章待定系数不动点法配成等比数列 $\\{P_n - \\lambda\\}$，写出通项并用 $P_1, P_2$ 双重验算！"
      },
      {
        id: "ch17-t02",
        type: "二级结论",
        title: "二项分布「最可能发生次数（概率最大项 $k$）」公式",
        scenario: "已知 $X \\sim B(n, p)$，问当 $k$ 取何值时概率 $P(X = k)$ 取得最大值？",
        formula: "\\begin{cases} P(X=k) \\ge P(X=k-1) \\\\ P(X=k) \\ge P(X=k+1) \\end{cases} \\iff (n + 1)p - 1 \\le k \\le (n + 1)p \\quad (k \\in \\mathbb{N})",
        detail: "算一下 $(n+1)p$：① 若 $(n+1)p$ 不是整数，向下取整 $\\lfloor (n+1)p \\rfloor$ 即为唯一最大项；② 若 $(n+1)p = m$ 恰为整数，则 $k = m$ 与 $k = m - 1$ 两项并列最大！"
      }
    ],
    examples: [
      {
        id: "ch17-e01",
        source: "2024~2026 新高考解答压轴核心模型 · 全概率状态转移递推",
        qType: "解答题",
        difficulty: "压轴",
        targetFormulas: ["全概率公式", "一阶线性递推构造等比数列"],
        question: "某智能调度系统控制无人车在 A、B 两个站点间运行。初始（第 $0$ 次调度前）无人车停在 A 站。每次调度时：若车在 A 站，则有 $\\dfrac{3}{4}$ 的概率驶往 B 站，有 $\\dfrac{1}{4}$ 的概率留在 A 站；若车在 B 站，则有 $\\dfrac{1}{2}$ 的概率驶往 A 站，有 $\\dfrac{1}{2}$ 的概率留在 B 站。记第 $n\\ (n\\in\\mathbb{N}^*)$ 次调度后无人车停在 A 站的概率为 $P_n$。\n（1）求 $P_1,\\ P_2$ 的值；\n（2）求 $P_{n+1}$ 关于 $P_n$ 的递推关系式，并求 $P_n$ 的通项公式。",
        hint: "第 $n$ 次在 A 站概率为 $P_n$，则在 B 站概率必为 $1 - P_n$！用全概率公式把两条到达第 $n+1$ 次 A 站的路径相加即可建出递推式！",
        answer: "（1）$P_1 = \\dfrac{1}{4},\\ P_2 = \\dfrac{7}{16}$；（2）$P_{n+1} = -\\dfrac{1}{4}P_n + \\dfrac{1}{2}$，$P_n = \\dfrac{2}{5} + \\dfrac{3}{5}\\left(-\\dfrac{1}{4}\\right)^n$",
        steps: [
          "（1）求前两项：初始在 A 站，故第 1 次调度后留在 A 站的概率 $P_1 = \\dfrac{1}{4}$（在 B 站概率为 $1 - P_1 = \\dfrac{3}{4}$）。\n由全概率公式，$P_2 = P_1 \\times \\dfrac{1}{4} + (1 - P_1) \\times \\dfrac{1}{2} = \\dfrac{1}{4}\\times\\dfrac{1}{4} + \\dfrac{3}{4}\\times\\dfrac{1}{2} = \\dfrac{1}{16} + \\dfrac{6}{16} = \\dfrac{7}{16}$。",
          "（2）全概率建递推：记事件 $A_n$ 为“第 $n$ 次调度后车在 A 站”，则 $P(A_n)=P_n,\\ P(\\bar{A}_n)=1-P_n$。对 $n \\ge 1$，由全概率公式得：\n$P_{n+1} = P(A_n)P(A_{n+1}\\mid A_n) + P(\\bar{A}_n)P(A_{n+1}\\mid \\bar{A}_n) = \\dfrac{1}{4}P_n + \\dfrac{1}{2}(1 - P_n) = -\\dfrac{1}{4}P_n + \\dfrac{1}{2}$。",
          "待定系数构造等比数列：设 $P_{n+1} - \\lambda = -\\dfrac{1}{4}(P_n - \\lambda)$，解得 $\\dfrac{5}{4}\\lambda = \\dfrac{1}{2} \\implies \\lambda = \\dfrac{2}{5}$，即 $P_{n+1} - \\dfrac{2}{5} = -\\dfrac{1}{4}\\left(P_n - \\dfrac{2}{5}\\right)$。",
          "因首项 $P_1 - \\dfrac{2}{5} = \\dfrac{1}{4} - \\dfrac{2}{5} = -\\dfrac{3}{20} \\neq 0$，故数列 $\\left\\{P_n - \\dfrac{2}{5}\\right\\}$ 是首项为 $-\\dfrac{3}{20}$、公比为 $-\\dfrac{1}{4}$ 的等比数列。",
          "写出通项并验算：$P_n - \\dfrac{2}{5} = -\\dfrac{3}{20}\\left(-\\dfrac{1}{4}\\right)^{n-1} = \\dfrac{3}{5}\\left(-\\dfrac{1}{4}\\right)^n$，故 $P_n = \\dfrac{2}{5} + \\dfrac{3}{5}\\left(-\\dfrac{1}{4}\\right)^n\\ (n\\in\\mathbb{N}^*)$。（代 $n=2$ 验算：$\\frac{2}{5} + \\frac{3}{80} = \\frac{35}{80} = \\frac{7}{16} = P_2$，完全吻合！）"
        ]
      },
      {
        id: "ch17-e02",
        source: "高考高频小题 · 正态分布钟形曲线对称性",
        qType: "单选题",
        difficulty: "基础",
        targetFormulas: ["正态曲线对称轴 x=μ"],
        question: "已知随机变量 $X \\sim N(100,\\, 16)$，若 $P(X > 120) = 0.15$，则 $P(80 \\le X \\le 100) =$（ ）",
        options: [
          "A. $0.30$",
          "B. $0.35$",
          "C. $0.70$",
          "D. $0.85$"
        ],
        correctOption: 1,
        hint: "对称轴 $\\mu = 100$，注意 $80$ 与 $120$ 恰好关于 $100$ 左右对称（$100 - 20 = 80,\\ 100 + 20 = 120$）！",
        answer: "B（即 $0.35$）",
        steps: [
          "由 $X \\sim N(100, 16)$ 知正态密度曲线关于直线 $x = \\mu = 100$ 对称，且左半轴总概率 $P(X \\le 100) = 0.5$。",
          "由对称性得：$P(X < 80) = P(X > 120) = 0.15$。",
          "故 $P(80 \\le X \\le 100) = P(X \\le 100) - P(X < 80) = 0.5 - 0.15 = 0.35$，选 B。"
        ]
      }
    ]
  },

  {
    id: "ch18",
    number: "18",
    bookId: "b5",
    bookName: "选择性必修第三册",
    module: "概率与统计",
    title: "成对数据的统计分析",
    subtitle: "相关系数 r · 经验回归方程 · 非线性换元回归 · 2×2 列联表与独立性检验 χ²",
    examScore: "约 5 ~ 12 分",
    examFreq: "高频 · 90%",
    difficulty: 3,
    questionSlots: "选填 1 题 或 解答题第 16/17 题（与概率轮换考查）",
    overview: "高中应用统计的收官之章。高考卷面通常会附带回归斜率 $\\hat{b}$、相关系数 $r$ 与卡方 $\\chi^2$ 的参考公式及临界值表，因此考查核心不在死记繁琐公式，而在**「样本中心点必在回归直线上、非线性模型换元线性化、大数交叉约分防算错、零假设 $H_0$ 规范话术」**四大实战本领！",
    formulaGroups: [
      {
        groupTitle: "一、样本相关系数、一元线性回归与拟合优度",
        items: [
          {
            id: "ch18-f01",
            name: "样本相关系数 $r$ 与线性相关强弱判别",
            tag: "核心必背",
            latex: "r = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^n (x_i - \\bar{x})^2 \\sum_{i=1}^n (y_i - \\bar{y})^2}} = \\frac{\\sum_{i=1}^n x_i y_i - n\\bar{x}\\bar{y}}{\\sqrt{\\left(\\sum x_i^2 - n\\bar{x}^2\\right)\\left(\\sum y_i^2 - n\\bar{y}^2\\right)}} \\in [-1, 1]",
            note: "$r > 0$ 正相关，$r < 0$ 负相关；**$|r|$ 越接近 $1$ 线性相关越强**，$|r|$ 越接近 $0$ 线性相关越弱（一般 $|r| > 0.75$ 认为有很强线性相关）。"
          },
          {
            id: "ch18-f02",
            name: "最小二乘经验回归直线方程与样本中心点铁律",
            tag: "核心必背",
            latex: "\\hat{y} = \\hat{b}x + \\hat{a}, \\qquad \\hat{b} = \\frac{\\sum_{i=1}^n (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum_{i=1}^n (x_i-\\bar{x})^2} = \\frac{\\sum_{i=1}^n x_i y_i - n\\bar{x}\\bar{y}}{\\sum_{i=1}^n x_i^2 - n\\bar{x}^2}, \\qquad \\hat{a} = \\bar{y} - \\hat{b}\\bar{x}",
            note: "**黄金铁律**：经验回归直线 $\\hat{y} = \\hat{b}x + \\hat{a}$ **必过样本中心点 $(\\bar{x}, \\bar{y})$**（但可能不过任何一个原始数据散点）！剔除或新增成对数据后，需重新核算新的 $\\bar{x}_{\\text{新}}, \\bar{y}_{\\text{新}}$！"
          },
          {
            id: "ch18-f03",
            name: "残差 $\\hat{e}_i$ 与决定系数 $R^2$（模型拟合优度）",
            tag: "高频考点",
            latex: "\\text{残差 } \\hat{e}_i = y_i - \\hat{y}_i \\ (\\text{真实值} - \\text{预测值}); \\qquad R^2 = 1 - \\frac{\\sum_{i=1}^n (y_i - \\hat{y}_i)^2}{\\sum_{i=1}^n (y_i - \\bar{y})^2}",
            note: "多选题辨析：**残差平方和 $\\sum \\hat{e}_i^2$ 越小，决定系数 $R^2$ 越接近 $1$，模型的拟合效果越好**（千万别记反成残差越大拟合越好！）；残差图带状区域越窄且均匀水平分布，拟合越理想。"
          }
        ]
      },
      {
        groupTitle: "二、$2\\times 2$ 列联表与独立性检验（$\\chi^2$ 统计量）",
        items: [
          {
            id: "ch18-f04",
            name: "独立性检验卡方统计量 $\\chi^2$（旧教材亦记作 $K^2$）",
            tag: "核心必背",
            latex: "\\chi^2 = \\frac{n(ad - bc)^2}{(a+b)(c+d)(a+c)(b+d)} \\qquad (n = a + b + c + d \\text{ 为总样本容量})",
            note: "常见临界值 $x_\\alpha$：$\\alpha=0.1\\to 2.706$，$\\alpha=0.05\\to 3.841$，$\\alpha=0.01\\to 6.635$，$\\alpha=0.001\\to 10.828$。当 $\\chi^2 \\ge x_\\alpha$ 时推断零假设 $H_0$（两分类变量独立）不成立！"
          }
        ]
      }
    ],
    tricks: [
      {
        id: "ch18-t01",
        type: "通法套路",
        title: "非线性经验回归「三大换元线性化模板」",
        scenario: "大题散点呈指数曲线、幂函数曲线或双曲倒数曲线，要求建立非线性回归方程。",
        formula: "\\begin{cases} \\text{① 指数型 } y = c e^{dx} \\xrightarrow{\\text{两边取 }\\ln} u = \\ln y = dx + \\ln c \\ (\\hat{b}=d,\\ \\hat{a}=\\ln c \\implies c = e^{\\hat{a}}) \\\\ \\text{② 幂函数型 } y = c x^d \\xrightarrow{\\text{两边取 }\\ln} u = \\ln y,\\ v = \\ln x \\implies u = dv + \\ln c \\\\ \\text{③ 倒数/根式型 } y = a + \\dfrac{b}{x}\\ (\\text{或 } a + b\\sqrt{x}) \\xrightarrow{\\text{直接换元}} \\text{令 } t = \\dfrac{1}{x}\\ (\\text{或 } t=\\sqrt{x}) \\implies \\hat{y} = bt + a \\end{cases}",
        detail: "**易错重灾区**：换元 $t = \\frac{1}{x}$ 后，回归直线过的是**新变量中心点 $(\\bar{t}, \\bar{y})$**，其中 $\\bar{t} = \\frac{1}{n}\\sum \\frac{1}{x_i}$ **绝不等于** $\\frac{1}{\\bar{x}}$！最后写最终答案时必须把换元字母 $t, u$ 还原回原变量 $x, y$！"
      },
      {
        id: "ch18-t02",
        type: "秒杀技巧",
        title: "$\\chi^2$ 大数防爆分「先分解约分后相除」与新教材 $H_0$ 满分话术",
        scenario: "解答题计算 $\\chi^2 = \\frac{n(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}$ 并下统计结论。",
        formula: "\\text{严禁先乘开分母四数！先把 } n,\\ (ad-bc),\\ (ad-bc) \\text{ 与分母四个边缘和逐个消零、约公因数！}",
        detail: "**2019新教材标准四句满分模板**（老教材“有99%把握”在部分新高考阅卷中已升级为零假设表述，双保险写法如下）：\n① 提出零假设 $H_0$：分类变量 $X$ 与 $Y$ 相互独立；\n② 根据列联表数据计算得 $\\chi^2 = \\dots \\approx \\dots > x_\\alpha$；\n③ 依据小概率值 $\\alpha = \\dots$ 的独立性检验，我们推断 $H_0$ 不成立；\n④ 即认为 $X$ 与 $Y$ 有关联，此推断犯错误的概率不大于 $\\alpha$。"
      }
    ],
    examples: [
      {
        id: "ch18-e01",
        source: "新高考统计回归题 · 非线性倒数换元与样本中心点",
        qType: "填空题",
        difficulty: "基础",
        targetFormulas: ["非线性换元 t=1/x", "回归直线必过新样本中心"],
        question: "某工厂研究设备技改投入 $x$（百万元）与单位产品能耗 $y$（千克标准煤）的关系，建立非线性经验回归模型 $y = a + \\dfrac{b}{x}$。令 $t = \\dfrac{1}{x}$，统计得样本均值 $\\bar{t} = 0.4$，$\\bar{y} = 20$，求得 $y$ 关于 $t$ 的线性回归方程为 $\\hat{y} = -30t + \\hat{a}$。据此预测当投入 $x = 5$（百万元）时，单位产品能耗的预测值为________。",
        hint: "线性回归直线 $\\hat{y} = -30t + \\hat{a}$ 必过新样本中心 $(\\bar{t}, \\bar{y}) = (0.4, 20)$！先求出 $\\hat{a}$，再令 $x=5$（即 $t=0.2$）预测！",
        answer: "$26$",
        steps: [
          "代样本中心求截距 $\\hat{a}$：因回归直线 $\\hat{y} = -30t + \\hat{a}$ 必过点 $(\\bar{t}, \\bar{y}) = (0.4, 20)$，代入得 $20 = -30 \\times 0.4 + \\hat{a} \\implies \\hat{a} = 32$。",
          "还原非线性回归方程：将 $t = \\dfrac{1}{x}$ 与 $\\hat{a} = 32$ 代回，得 $\\hat{y} = 32 - \\dfrac{30}{x}$。",
          "代入预测：当 $x = 5$ 时，$\\hat{y} = 32 - \\dfrac{30}{5} = 26$。"
        ]
      },
      {
        id: "ch18-e02",
        source: "新高考解答题标准模板 · 2×2 列联表卡方约分与零假设推断",
        qType: "解答题",
        difficulty: "中档",
        targetFormulas: ["卡方统计量 χ²", "先约分后计算", "零假设 H₀ 规范表述"],
        question: "为探究高中生“每日体育锻炼是否达 $1$ 小时”与“睡眠质量是否优良”的关联性，随机抽取 $200$ 名学生调查，数据如下：锻炼达标的 $100$ 人中有 $80$ 人睡眠优良；锻炼未达标的 $100$ 人中有 $50$ 人睡眠优良。\n（1）补全 $2\\times 2$ 列联表；\n（2）依据小概率值 $\\alpha = 0.001$ 的独立性检验（附：$x_{0.001} = 10.828$），能否认为体育锻炼达标与睡眠质量优良有关联？",
        hint: "写出 $a=80, b=20, c=50, d=50, n=200$。算 $\\chi^2$ 时分子写 $200 \\times 3000 \\times 3000$，分母写 $100 \\times 100 \\times 130 \\times 70$，先把 $6$ 个 $0$ 全约光！",
        answer: "（1）$a=80, b=20, c=50, d=50$；（2）$\\chi^2 \\approx 19.780 > 10.828$，有关联，犯错概率不大于 $0.001$",
        steps: [
          "（1）完善 $2\\times 2$ 列联表数据：\n• 锻炼达标：睡眠优良 $a = 80$，睡眠非优良 $b = 100 - 80 = 20$，行合计 $a+b = 100$；\n• 锻炼未达标：睡眠优良 $c = 50$，睡眠非优良 $d = 100 - 50 = 50$，行合计 $c+d = 100$；\n• 列合计：睡眠优良 $a+c = 130$，睡眠非优良 $b+d = 70$，总计 $n = 200$。",
          "（2）提出零假设 $H_0$：每日体育锻炼是否达标与睡眠质量是否优良相互独立。",
          "巧约分计算 $\\chi^2$：由 $ad - bc = 80\\times 50 - 20\\times 50 = 3000$，得：\n$\\chi^2 = \\dfrac{200 \\times 3000 \\times 3000}{100 \\times 100 \\times 130 \\times 70} = \\dfrac{2 \\times 30 \\times 30}{13 \\times 7} = \\dfrac{1800}{91} \\approx 19.780$。",
          "下规范统计结论：因为 $19.780 > 10.828 = x_{0.001}$，依据小概率值 $\\alpha = 0.001$ 的独立性检验，我们推断 $H_0$ 不成立，即认为每日体育锻炼达标与睡眠质量优良有关联，此推断犯错误的概率不大于 $0.001$。"
        ]
      }
    ]
  }
];
