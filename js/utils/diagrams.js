// 章节配套高精度数学几何与函数可视化 SVG 图鉴（遵循 Apple HIG 语义色彩系统，自适应亮/暗外观）
(function () {
  function polyPoints(fn, xMin, xMax, steps, mapX, mapY) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const y = fn(x);
      if (Number.isFinite(y)) {
        pts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
      }
    }
    return pts.join(" ");
  }

  const sinWavePts = polyPoints(
    (x) => Math.sin(x),
    0.4,
    10.8,
    120,
    (x) => 36 + x * 28,
    (y) => 85 - y * 46
  );

  const expPts = polyPoints(
    (x) => Math.exp(x),
    -2.1,
    1.25,
    70,
    (x) => 150 + x * 42,
    (y) => 125 - y * 30
  );
  const lnPts = polyPoints(
    (x) => Math.log(x),
    0.13,
    3.5,
    70,
    (x) => 150 + x * 42,
    (y) => 125 - y * 30
  );

  const normalPts = polyPoints(
    (z) => Math.exp(-0.5 * z * z),
    -3.3,
    3.3,
    100,
    (z) => 180 + z * 44,
    (y) => 132 - y * 92
  );

  function buildSixMothersSVG() {
    const panels = [
      { label: "① y = x·eˣ", sub: "极小 (-1, -1/e)", fn: (x) => x * Math.exp(x), xRange: [-3.2, 0.85], yRange: [-0.6, 2.0], mark: [-1, -1 / Math.E] },
      { label: "② y = x / eˣ", sub: "极大 (1, 1/e)", fn: (x) => x * Math.exp(-x), xRange: [-0.65, 3.8], yRange: [-1.1, 0.65], mark: [1, 1 / Math.E] },
      { label: "③ y = eˣ / x (x>0)", sub: "极小 (1, e)", fn: (x) => Math.exp(x) / x, xRange: [0.22, 2.35], yRange: [0, 5.2], mark: [1, Math.E] },
      { label: "④ y = x·ln x", sub: "极小 (1/e, -1/e)", fn: (x) => x * Math.log(x), xRange: [0.02, 2.4], yRange: [-0.55, 2.1], mark: [1 / Math.E, -1 / Math.E] },
      { label: "⑤ y = ln x / x", sub: "极大 (e, 1/e)", fn: (x) => Math.log(x) / x, xRange: [0.45, 7.5], yRange: [-0.7, 0.55], mark: [Math.E, 1 / Math.E] },
      { label: "⑥ y = x / ln x (x>1)", sub: "极小 (e, e)", fn: (x) => x / Math.log(x), xRange: [1.28, 6.5], yRange: [0, 5.5], mark: [Math.E, Math.E] }
    ];

    let cells = "";
    panels.forEach((p, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const ox = 10 + col * 150;
      const oy = 8 + row * 102;
      const w = 140;
      const h = 92;
      const padL = 12, padR = 12, padT = 24, padB = 12;
      const mapX = (x) => ox + padL + ((x - p.xRange[0]) / (p.xRange[1] - p.xRange[0])) * (w - padL - padR);
      const mapY = (y) => oy + h - padB - ((y - p.yRange[0]) / (p.yRange[1] - p.yRange[0])) * (h - padT - padB);
      const y0 = Math.min(Math.max(0, p.yRange[0]), p.yRange[1]);
      const x0 = Math.min(Math.max(0, p.xRange[0]), p.xRange[1]);
      const pts = polyPoints(p.fn, p.xRange[0], p.xRange[1], 55, mapX, mapY);
      const mx = mapX(p.mark[0]).toFixed(1);
      const my = mapY(p.mark[1]).toFixed(1);

      cells += `
        <g>
          <rect x="${ox}" y="${oy}" width="${w}" height="${h}" rx="10" fill="var(--bg-cell)" stroke="var(--separator)" stroke-width="0.8"/>
          <text x="${ox + 8}" y="${oy + 15}" font-size="10.2" font-weight="600" fill="var(--label)">${p.label}</text>
          <text x="${ox + w - 7}" y="${oy + 15}" font-size="8.8" font-weight="600" text-anchor="end" fill="var(--accent-text)">${p.sub}</text>
          <line x1="${ox + 8}" y1="${mapY(y0).toFixed(1)}" x2="${ox + w - 8}" y2="${mapY(y0).toFixed(1)}" stroke="var(--separator)" stroke-width="0.9" stroke-dasharray="2,2"/>
          <line x1="${mapX(x0).toFixed(1)}" y1="${oy + 22}" x2="${mapX(x0).toFixed(1)}" y2="${oy + h - 7}" stroke="var(--separator)" stroke-width="0.9" stroke-dasharray="2,2"/>
          <polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="${mx}" cy="${my}" r="3.3" fill="var(--red)"/>
        </g>`;
    });

    return {
      title: "导数压轴必背 · 六大超越母函数极值与渐近趋势图鉴",
      caption: "红点标注核心极值点（-1, 1, 1/e, e），参变分离画水平线 y = a 数交点秒杀选填压轴",
      svg: `<svg viewBox="0 0 460 212" class="math-svg" role="img" aria-label="六大超越母函数图鉴">${cells}</svg>`
    };
  }

  window.CHAPTER_DIAGRAMS = {
    sets_venn: {
      title: "德·摩根定律与容斥原理韦恩图解",
      caption: "并的补 = 补的交：∁ᵤ(A∪B) = (∁ᵤA)∩(∁ᵤB)；小范围子集 A ⊂ B ⇒ A 是 B 的充分不必要条件",
      svg: `<svg viewBox="0 0 360 155" class="math-svg" role="img" aria-label="集合韦恩图">
        <rect x="12" y="10" width="160" height="135" rx="12" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.2"/>
        <text x="22" y="27" font-size="10.5" font-weight="600" fill="var(--accent-text)">U（外围 = ∁ᵤ(A∪B)）</text>
        <circle cx="72" cy="84" r="36" fill="var(--bg-cell)" stroke="var(--label-2)" stroke-width="1.4"/>
        <circle cx="112" cy="84" r="36" fill="var(--bg-cell)" fill-opacity="0.9" stroke="var(--label-2)" stroke-width="1.4"/>
        <path d="M 92 53 A 36 36 0 0 0 92 115 A 36 36 0 0 0 92 53 Z" fill="var(--green-tint)" stroke="var(--green-text)" stroke-width="1.2"/>
        <text x="54" y="88" font-size="12" font-weight="700" fill="var(--label)">A</text>
        <text x="123" y="88" font-size="12" font-weight="700" fill="var(--label)">B</text>
        <text x="92" y="87" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--green-text)">A∩B</text>

        <rect x="188" y="10" width="160" height="135" rx="12" fill="var(--bg-cell)" stroke="var(--separator)" stroke-width="1"/>
        <text x="268" y="28" font-size="11" font-weight="600" text-anchor="middle" fill="var(--label)">小范围 ⇒ 大范围</text>
        <ellipse cx="268" cy="88" rx="58" ry="40" fill="var(--indigo-tint)" stroke="var(--indigo-text)" stroke-width="1.4"/>
        <ellipse cx="260" cy="91" rx="28" ry="20" fill="var(--bg-cell)" stroke="var(--accent)" stroke-width="1.7"/>
        <text x="260" y="95" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--accent-text)">p (小集)</text>
        <text x="302" y="68" font-size="10.5" font-weight="700" fill="var(--indigo-text)">q (大集)</text>
        <text x="268" y="138" font-size="9.2" text-anchor="middle" fill="var(--label-2)">p ⊂ q ⇔ p 是 q 的充分不必要条件</text>
      </svg>`
    },

    means_quadratic: {
      title: "四阶均值不等式链的半圆几何无字证明",
      caption: "直径 a + b，半径 R = (a+b)/2 (算术) ≥ 半弦高 √ab (几何) ≥ 射影 2ab/(a+b) (调和)",
      svg: `<svg viewBox="0 0 360 160" class="math-svg" role="img" aria-label="均值不等式半圆几何图">
        <line x1="30" y1="130" x2="330" y2="130" stroke="var(--label-2)" stroke-width="1.6"/>
        <path d="M 50 130 A 130 130 0 0 1 310 130" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="180" cy="130" r="3" fill="var(--label)"/>
        <circle cx="110" cy="130" r="3" fill="var(--green-text)"/>
        <line x1="110" y1="130" x2="110" y2="20.5" stroke="var(--green-text)" stroke-width="2.2"/>
        <line x1="180" y1="130" x2="110" y2="20.5" stroke="var(--accent)" stroke-width="2"/>
        <line x1="180" y1="130" x2="180" y2="0" stroke="var(--separator)" stroke-dasharray="3,3" stroke-width="1.1"/>
        <line x1="110" y1="130" x2="180" y2="0" stroke="var(--indigo-text)" stroke-width="1.8" stroke-dasharray="4,2"/>
        <circle cx="110" cy="20.5" r="3.2" fill="var(--green-text)"/>
        <text x="80" y="146" font-size="11" font-weight="600" text-anchor="middle" fill="var(--label-2)">a</text>
        <text x="210" y="146" font-size="11" font-weight="600" text-anchor="middle" fill="var(--label-2)">b</text>
        <text x="180" y="146" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--label)">O</text>
        <text x="103" y="78" font-size="10.5" font-weight="700" text-anchor="end" fill="var(--green-text)">√ab (几何)</text>
        <text x="150" y="84" font-size="10.5" font-weight="700" fill="var(--accent-text)">R=(a+b)/2</text>
        <text x="202" y="54" font-size="10" font-weight="700" fill="var(--indigo-text)">QM=√((a²+b²)/2)</text>
      </svg>`
    },

    function_symmetry: {
      title: "「一轴 + 一中心」必生周期 T = 4|a - b| 几何示意",
      caption: "相邻对称中心 (b,0) 到对称轴 x = a 恰为 1/4 个波长 ⇒ 完整最小周期 T = 4|a - b|",
      svg: `<svg viewBox="0 0 360 150" class="math-svg" role="img" aria-label="函数双对称与周期关系">
        <line x1="20" y1="85" x2="345" y2="85" stroke="var(--separator)" stroke-width="1.3"/>
        <polyline points="${sinWavePts}" fill="none" stroke="var(--accent)" stroke-width="2.3"/>
        <line x1="80" y1="22" x2="80" y2="138" stroke="var(--red-text)" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="256" y1="22" x2="256" y2="138" stroke="var(--green-text)" stroke-width="1.5" stroke-dasharray="4,3"/>
        <circle cx="124" cy="85" r="4" fill="var(--indigo-text)"/>
        <circle cx="80" cy="39" r="3.5" fill="var(--red-text)"/>
        <text x="80" y="17" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">对称轴 x=a</text>
        <text x="126" y="103" font-size="10" font-weight="700" fill="var(--indigo-text)">对称中心 (b,0)</text>
        <text x="256" y="17" font-size="10" font-weight="700" text-anchor="middle" fill="var(--green-text)">下一同向轴 a+T</text>
        <line x1="80" y1="124" x2="124" y2="124" stroke="var(--indigo-text)" stroke-width="1.6"/>
        <text x="102" y="137" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--indigo-text)">|a-b| = T/4</text>
        <line x1="80" y1="114" x2="256" y2="114" stroke="var(--green-text)" stroke-width="1.5"/>
        <text x="168" y="110" font-size="10" font-weight="700" text-anchor="middle" fill="var(--green-text)">完整周期 T = 4|a - b|</text>
      </svg>`
    },

    exp_log_curves: {
      title: "指对反函数关于 y = x 对称及两条黄金切线放缩",
      caption: "eˣ ≥ x + 1（切于 (0,1)）与 ln x ≤ x - 1（切于 (1,0)）呈严格镜像对称",
      svg: `<svg viewBox="0 0 360 165" class="math-svg" role="img" aria-label="指对数函数与切线放缩">
        <line x1="35" y1="125" x2="325" y2="125" stroke="var(--separator)" stroke-width="1.2"/>
        <line x1="150" y1="12" x2="150" y2="156" stroke="var(--separator)" stroke-width="1.2"/>
        <line x1="108" y1="155" x2="284" y2="29" stroke="var(--label-2)" stroke-width="1.1" stroke-dasharray="4,3"/>
        <line x1="87" y1="140" x2="245" y2="27" stroke="var(--orange-text)" stroke-width="1.3" stroke-dasharray="3,2"/>
        <line x1="150" y1="155" x2="297" y2="50" stroke="var(--orange-text)" stroke-width="1.3" stroke-dasharray="3,2"/>
        <polyline points="${expPts}" fill="none" stroke="var(--accent)" stroke-width="2.3"/>
        <polyline points="${lnPts}" fill="none" stroke="var(--green-text)" stroke-width="2.3"/>
        <circle cx="150" cy="95" r="3.5" fill="var(--accent)"/>
        <circle cx="192" cy="125" r="3.5" fill="var(--green-text)"/>
        <text x="192" y="30" font-size="11" font-weight="700" fill="var(--accent-text)">y = eˣ ≥ x+1</text>
        <text x="272" y="102" font-size="11" font-weight="700" fill="var(--green-text)">y = ln x ≤ x-1</text>
        <text x="287" y="25" font-size="10" fill="var(--label-2)">y = x</text>
        <text x="132" y="94" font-size="9.5" font-weight="600" fill="var(--accent-text)">(0,1)</text>
        <text x="194" y="138" font-size="9.5" font-weight="600" fill="var(--green-text)">(1,0)</text>
      </svg>`
    },

    trig_wave: {
      title: "整体换元 X = ωx + φ 卡零点/极值点个数图解",
      caption: "固定左端点 X₀ = φ，令右端点 X₁ = ωb + φ 落在第 k 个与第 k+1 个关键点之间",
      svg: `<svg viewBox="0 0 360 150" class="math-svg" role="img" aria-label="三角函数ω卡范围图">
        <line x1="25" y1="85" x2="345" y2="85" stroke="var(--separator)" stroke-width="1.3"/>
        <polyline points="${sinWavePts}" fill="none" stroke="var(--accent)" stroke-width="2.3"/>
        <rect x="50.7" y="28" width="265" height="106" fill="var(--green-tint)" stroke="var(--green-text)" stroke-width="1.2" stroke-dasharray="4,2"/>
        <circle cx="124" cy="85" r="3.8" fill="var(--red-text)"/>
        <circle cx="212" cy="85" r="3.8" fill="var(--red-text)"/>
        <circle cx="300" cy="85" r="3.8" fill="var(--red-text)"/>
        <text x="51" y="22" font-size="9.5" font-weight="700" fill="var(--green-text)">左端 φ=π/6</text>
        <text x="124" y="102" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">π</text>
        <text x="212" y="102" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">2π</text>
        <text x="300" y="102" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">3π</text>
        <text x="306" y="22" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--green-text)">3π ≤ ωπ+φ &lt; 4π</text>
      </svg>`
    },

    vector_triangle: {
      title: "极化恒等式几何模型：PB · PC = |PM|² - |MB|²",
      caption: "取定线段 BC 中点 M，双动向量数量积瞬间化归为动点 P 到定点 M 的单一距离 |PM|",
      svg: `<svg viewBox="0 0 360 155" class="math-svg" role="img" aria-label="极化恒等式几何图解">
        <circle cx="220" cy="46" r="24" fill="var(--indigo-tint)" stroke="var(--indigo-text)" stroke-width="1.4" stroke-dasharray="3,2"/>
        <line x1="75" y1="125" x2="285" y2="125" stroke="var(--label)" stroke-width="2.1"/>
        <line x1="202" y1="32" x2="75" y2="125" stroke="var(--accent)" stroke-width="2"/>
        <line x1="202" y1="32" x2="285" y2="125" stroke="var(--accent)" stroke-width="2"/>
        <line x1="202" y1="32" x2="180" y2="125" stroke="var(--red-text)" stroke-width="2.2"/>
        <circle cx="75" cy="125" r="3.5" fill="var(--label)"/>
        <circle cx="285" cy="125" r="3.5" fill="var(--label)"/>
        <circle cx="180" cy="125" r="4" fill="var(--red-text)"/>
        <circle cx="202" cy="32" r="4" fill="var(--indigo-text)"/>
        <text x="63" y="132" font-size="12" font-weight="700" fill="var(--label)">B</text>
        <text x="293" y="132" font-size="12" font-weight="700" fill="var(--label)">C</text>
        <text x="180" y="143" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--red-text)">中点 M（定点）</text>
        <text x="195" y="21" font-size="10.5" font-weight="700" fill="var(--indigo-text)">动点 P（轨迹上运动）</text>
        <text x="196" y="84" font-size="11" font-weight="700" fill="var(--red-text)">|PM|</text>
        <text x="128" y="119" font-size="10" fill="var(--label-2)">|MB| = ½|BC|</text>
      </svg>`
    },

    solid_sphere: {
      title: "直棱柱外接球「汉堡模型」R² = r² + (h/2)²",
      caption: "球心 O 位于上下底面外接圆圆心 O₁, O₂ 连线中点，由正弦定理 2r = a/sin A 先求底面半径 r",
      svg: `<svg viewBox="0 0 360 165" class="math-svg" role="img" aria-label="直三棱柱外接球模型">
        <circle cx="180" cy="82" r="68" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.7"/>
        <ellipse cx="180" cy="40" rx="53" ry="13" fill="none" stroke="var(--label-2)" stroke-dasharray="3,2"/>
        <ellipse cx="180" cy="124" rx="53" ry="13" fill="none" stroke="var(--green-text)" stroke-width="1.4" stroke-dasharray="3,2"/>
        <polygon points="135,128 228,124 195,135" fill="var(--green-tint)" stroke="var(--green-text)" stroke-width="1.4"/>
        <polygon points="135,44 228,40 195,51" fill="none" stroke="var(--label-2)" stroke-width="1.2"/>
        <line x1="135" y1="44" x2="135" y2="128" stroke="var(--label-2)" stroke-width="1.2"/>
        <line x1="228" y1="40" x2="228" y2="124" stroke="var(--label-2)" stroke-width="1.2"/>
        <line x1="195" y1="51" x2="195" y2="135" stroke="var(--label-2)" stroke-width="1.2"/>
        <line x1="180" y1="40" x2="180" y2="124" stroke="var(--red-text)" stroke-width="1.8" stroke-dasharray="3,2"/>
        <line x1="180" y1="124" x2="228" y2="124" stroke="var(--green-text)" stroke-width="2.2"/>
        <line x1="180" y1="82" x2="228" y2="124" stroke="var(--accent)" stroke-width="2.3"/>
        <circle cx="180" cy="82" r="3.5" fill="var(--red-text)"/>
        <circle cx="180" cy="124" r="3" fill="var(--green-text)"/>
        <text x="169" y="85" font-size="11" font-weight="700" text-anchor="end" fill="var(--red-text)">球心 O</text>
        <text x="174" y="107" font-size="10" font-weight="700" text-anchor="end" fill="var(--red-text)">h/2</text>
        <text x="204" y="139" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--green-text)">底面外接圆 r</text>
        <text x="212" y="99" font-size="11" font-weight="700" fill="var(--accent-text)">R</text>
      </svg>`
    },

    space_vectors: {
      title: "空间线面角 θ 与法向量夹角 φ 的互余关系：sin θ = |cos φ|",
      caption: "方向向量 u 与平面法向量 n 夹角为 φ（或其补角），线面角 θ = π/2 - φ，故必用 sin θ 而非 cos θ",
      svg: `<svg viewBox="0 0 360 155" class="math-svg" role="img" aria-label="空间向量线面角图解">
        <polygon points="45,125 255,125 315,82 105,82" fill="var(--bg-cell)" stroke="var(--separator)" stroke-width="1.4"/>
        <line x1="155" y1="105" x2="155" y2="26" stroke="var(--red-text)" stroke-width="2.2"/>
        <polygon points="155,22 151,31 159,31" fill="var(--red-text)"/>
        <line x1="155" y1="105" x2="235" y2="35" stroke="var(--accent)" stroke-width="2.3"/>
        <line x1="155" y1="105" x2="235" y2="105" stroke="var(--green-text)" stroke-width="1.6" stroke-dasharray="4,2"/>
        <line x1="235" y1="35" x2="235" y2="105" stroke="var(--label-2)" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="147" y="34" font-size="11" font-weight="700" text-anchor="end" fill="var(--red-text)">法向量 n</text>
        <text x="242" y="40" font-size="11" font-weight="700" fill="var(--accent-text)">直线向量 u</text>
        <text x="195" y="99" font-size="10.5" font-weight="700" fill="var(--green-text)">线面角 θ</text>
        <text x="171" y="68" font-size="10.5" font-weight="700" fill="var(--red-text)">φ</text>
        <text x="292" y="118" font-size="11" font-weight="600" fill="var(--label-2)">α</text>
      </svg>`
    },

    line_circle: {
      title: "圆外动点 P(x₀,y₀) 双切线与切点弦（极线）x₀x + y₀y = r²",
      caption: "P 在定直线上运动 ⇒ 切点弦 AB 恒过圆内定点 M；当 AB ⊥ OM 时弦长 |AB| 取得最小值",
      svg: `<svg viewBox="0 0 360 155" class="math-svg" role="img" aria-label="圆的切线与切点弦图解">
        <circle cx="130" cy="82" r="52" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.9"/>
        <line x1="285" y1="15" x2="245" y2="148" stroke="var(--label-2)" stroke-width="1.3" stroke-dasharray="4,3"/>
        <line x1="265" y1="82" x2="150" y2="34" stroke="var(--indigo-text)" stroke-width="1.8"/>
        <line x1="265" y1="82" x2="150" y2="130" stroke="var(--indigo-text)" stroke-width="1.8"/>
        <line x1="150" y1="34" x2="150" y2="130" stroke="var(--green-text)" stroke-width="2.4"/>
        <line x1="130" y1="82" x2="265" y2="82" stroke="var(--separator)" stroke-width="1.3" stroke-dasharray="3,2"/>
        <line x1="130" y1="82" x2="150" y2="34" stroke="var(--accent)" stroke-width="1.6"/>
        <circle cx="130" cy="82" r="3.2" fill="var(--accent)"/>
        <circle cx="265" cy="82" r="3.8" fill="var(--indigo-text)"/>
        <circle cx="150" cy="34" r="3.5" fill="var(--green-text)"/>
        <circle cx="150" cy="130" r="3.5" fill="var(--green-text)"/>
        <text x="120" y="86" font-size="11" font-weight="700" text-anchor="end" fill="var(--accent-text)">O</text>
        <text x="136" y="55" font-size="10.5" font-weight="700" fill="var(--accent-text)">r</text>
        <text x="157" y="29" font-size="11" font-weight="700" fill="var(--green-text)">A</text>
        <text x="157" y="142" font-size="11" font-weight="700" fill="var(--green-text)">B（切点弦）</text>
        <text x="273" y="86" font-size="11" font-weight="700" fill="var(--indigo-text)">P(x₀,y₀)</text>
      </svg>`
    },

    conic_sections: {
      title: "椭圆焦点三角形 vs 双曲线焦点到渐近线直角三角形（a-b-c 黄金三角）",
      caption: "左：椭圆 |PF₁|+|PF₂|=2a, S=b²tan(θ/2)；右：双曲线焦点 F(c,0) 到渐近线距离恒为 b，垂足距原点恒为 a",
      svg: `<svg viewBox="0 0 360 155" class="math-svg" role="img" aria-label="圆锥曲线核心几何特征">
        <ellipse cx="92" cy="82" rx="70" ry="44" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="1.9"/>
        <line x1="14" y1="82" x2="170" y2="82" stroke="var(--separator)" stroke-width="1"/>
        <line x1="38" y1="82" x2="112" y2="40" stroke="var(--green-text)" stroke-width="1.8"/>
        <line x1="146" y1="82" x2="112" y2="40" stroke="var(--green-text)" stroke-width="1.8"/>
        <circle cx="38" cy="82" r="3" fill="var(--red-text)"/>
        <circle cx="146" cy="82" r="3" fill="var(--red-text)"/>
        <circle cx="112" cy="40" r="3.2" fill="var(--green-text)"/>
        <text x="38" y="96" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">F₁</text>
        <text x="146" y="96" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">F₂</text>
        <text x="112" y="33" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--green-text)">P(θ)</text>
        <text x="92" y="143" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--label-2)">椭圆: a² = b² + c²</text>

        <line x1="190" y1="82" x2="348" y2="82" stroke="var(--separator)" stroke-width="1.1"/>
        <line x1="255" y1="18" x2="255" y2="140" stroke="var(--separator)" stroke-width="1.1"/>
        <line x1="198" y1="125" x2="338" y2="20" stroke="var(--label-2)" stroke-width="1.2" stroke-dasharray="4,2"/>
        <line x1="198" y1="39" x2="338" y2="144" stroke="var(--label-2)" stroke-width="1.2" stroke-dasharray="4,2"/>
        <path d="M 326 28 Q 272 82 326 136" fill="none" stroke="var(--indigo-text)" stroke-width="2.1"/>
        <path d="M 202 36 Q 238 82 202 128" fill="none" stroke="var(--indigo-text)" stroke-width="2.1"/>
        <line x1="255" y1="82" x2="296.6" y2="50.8" stroke="var(--accent)" stroke-width="2.2"/>
        <line x1="320" y1="82" x2="296.6" y2="50.8" stroke="var(--red-text)" stroke-width="2.2"/>
        <circle cx="320" cy="82" r="3.2" fill="var(--red-text)"/>
        <circle cx="296.6" cy="50.8" r="3" fill="var(--accent)"/>
        <text x="323" y="96" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">F(c,0)</text>
        <text x="272" y="63" font-size="10.5" font-weight="700" fill="var(--accent-text)">a</text>
        <text x="315" y="65" font-size="10.5" font-weight="700" fill="var(--red-text)">b</text>
        <text x="272" y="143" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--label-2)">双曲线: F 到渐近线距离 = b</text>
      </svg>`
    },

    sequences_sum: {
      title: "裂项相消「首尾对称留项」与错位相减「阶梯错位对齐」",
      caption: "隔 k 项裂项：前留 k 项，后必对称留 k 项；错位相减：中间 (n-1) 项构成纯等比数列",
      svg: `<svg viewBox="0 0 360 135" class="math-svg" role="img" aria-label="数列裂项相消与错位相减示意图">
        <rect x="12" y="12" width="336" height="52" rx="10" fill="var(--bg-cell)" stroke="var(--separator)" stroke-width="0.9"/>
        <text x="22" y="30" font-size="10.2" font-weight="700" fill="var(--green-text)">裂项相消骨牌链（以 1/[n(n+2)] 隔项相消为例）：</text>
        <text x="22" y="51" font-size="10.8" font-weight="700" fill="var(--accent-text)">½ · [ (1</text>
        <text x="66" y="51" font-size="10.8" text-decoration="line-through" fill="var(--label-2)">- 1/3</text>
        <text x="96" y="51" font-size="10.8" font-weight="700" fill="var(--accent-text)">) + (1/2</text>
        <text x="143" y="51" font-size="10.8" text-decoration="line-through" fill="var(--label-2)">- 1/4) + (1/3 - 1/5) + …</text>
        <text x="266" y="51" font-size="10.8" font-weight="700" fill="var(--red-text)">- 1/n - 1/(n+1) ]</text>

        <rect x="12" y="72" width="336" height="52" rx="10" fill="var(--bg-cell)" stroke="var(--separator)" stroke-width="0.9"/>
        <text x="22" y="91" font-size="10.2" font-weight="700" fill="var(--indigo-text)">差比求和 5 秒核验：cₙ = (an+b)·qⁿ⁻¹ ⇒ Tₙ = (An+B)qⁿ - B</text>
        <text x="22" y="111" font-size="10" fill="var(--label-2)">A = a / (q - 1)，B = (b - A) / (q - 1) — 先算答案再写错位过程，零计算失分</text>
      </svg>`
    },

    derivative_mothers: buildSixMothersSVG(),

    normal_curve: {
      title: "正态分布 X ~ N(μ, σ²) 钟形对称曲线与 3σ 概率法则",
      caption: "曲线关于 x = μ 严格对称，左右半轴各占 0.5；μ±σ 占 68.27%，μ±2σ 占 95.45%，μ±3σ 占 99.73%",
      svg: `<svg viewBox="0 0 360 160" class="math-svg" role="img" aria-label="正态分布钟形曲线">
        <line x1="22" y1="132" x2="338" y2="132" stroke="var(--label-2)" stroke-width="1.4"/>
        <rect x="136" y="55" width="88" height="77" fill="var(--accent-tint)"/>
        <line x1="180" y1="26" x2="180" y2="136" stroke="var(--red-text)" stroke-width="1.7" stroke-dasharray="4,2"/>
        <line x1="136" y1="76" x2="136" y2="136" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="224" y1="76" x2="224" y2="136" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="92" y1="118" x2="92" y2="136" stroke="var(--green-text)" stroke-width="1.2" stroke-dasharray="3,2"/>
        <line x1="268" y1="118" x2="268" y2="136" stroke="var(--green-text)" stroke-width="1.2" stroke-dasharray="3,2"/>
        <polyline points="${normalPts}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="180" y="20" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--red-text)">对称轴 x = μ</text>
        <text x="180" y="96" font-size="11" font-weight="700" text-anchor="middle" fill="var(--accent-text)">68.27%</text>
        <text x="180" y="147" font-size="10" font-weight="700" text-anchor="middle" fill="var(--red-text)">μ</text>
        <text x="136" y="147" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--accent-text)">μ-σ</text>
        <text x="224" y="147" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--accent-text)">μ+σ</text>
        <text x="92" y="147" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--green-text)">μ-2σ</text>
        <text x="268" y="147" font-size="9.5" font-weight="600" text-anchor="middle" fill="var(--green-text)">μ+2σ (95.45%)</text>
      </svg>`
    }
  };
})();
