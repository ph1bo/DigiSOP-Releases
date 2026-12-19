/**
 * DigiSOP 60fps Interactive Live Optical Inspection Workbench Engine (V2 Polished)
 *
 * Self-contained HTML5 Canvas 2D real-time industrial vision simulator styled
 * directly after DigiSOP Machined Precision V2.1 (Monitor.tsx).
 */
(function (global) {
  'use strict';

  const C = {
    bg: '#07090c',
    grid: 'rgba(255,255,255,0.032)',
    blue: '#4ea1ff',
    cyan: '#38bdf8',
    ok: '#34d399',
    warn: '#f5b841',
    err: '#f26d6d',
    text: '#f2f5f9',
    muted: '#9ea8b8',
  };

  const SCENARIOS = {
    pcb: {
      id: 'pcb',
      title: 'PCB 屏蔽罩与 6 孔按序锁付',
      recipeBadge: 'v3 · 严格按序',
      camera: '海康 MV-CH250-90UC · 28 ms',
      unit: '块',
      duration: 8.4,
      initialT: 3.65, // Start mid-inspection (PCB centered, ORB aligned, H1 passed, H2 active)
      faultBtnLabel: '注入错序 / 漏锁',
      faultActiveLabel: '故障中: 跳过 H3 打 H4',
      altBtnLabel: null,
      steps: [
        { id: 'loc', code: '00', name: 'ORB 基准定位拉正', meta: '≥40 特征点 · 纠偏' },
        { id: 'shd', code: '01', name: '屏蔽罩盖合到位', meta: '区域状态 · 0.6s' },
        { id: 'h1', code: '02', name: '孔位 H1 锁付', meta: '空孔 → 落位' },
        { id: 'h2', code: '03', name: '孔位 H2 锁付', meta: '空孔 → 落位' },
        { id: 'h3', code: '04', name: '孔位 H3 锁付', meta: '空孔 → 落位' },
        { id: 'h4', code: '05', name: '孔位 H4 锁付', meta: '空孔 → 落位' },
        { id: 'h5', code: '06', name: '孔位 H5 / H6 终锁', meta: '顺序核验 · 联锁' },
      ],
    },
    weigh: {
      id: 'weigh',
      title: '罐头视觉称重与手部抗遮挡',
      recipeBadge: 'v2 · 离台锁值',
      camera: '大华 IPC · RTSP · 22 ms',
      unit: '罐',
      duration: 8.6,
      initialT: 3.35, // Start with canister on scale + hand skeleton occlusion actively demonstrating guard
      faultBtnLabel: '注入偏轻 681g',
      faultActiveLabel: '故障中: 偏轻 <700g',
      altBtnLabel: '手部遮挡演练',
      altActiveLabel: '演练中: 手部遮挡',
      steps: [
        { id: 'entry', code: '00', name: '罐头进站防重追踪', meta: '目标进站 · track_id' },
        { id: 'guard', code: '01', name: '21 点手部骨骼防干扰', meta: '遮挡自动暂停锁值' },
        { id: 'meter', code: '02', name: '7 段数码管视觉读数', meta: '合格区间 700–760 g' },
        { id: 'settle', code: '03', name: '离台终判与分级联锁', meta: '偏低黄闪 · 超重红闪' },
      ],
    },
    packing: {
      id: 'packing',
      title: '成品礼盒装箱齐套计数',
      recipeBadge: 'v2 · 全通不限序',
      camera: '海康 GigE 顶视 · 24 ms',
      unit: '箱',
      duration: 8.0,
      initialT: 4.4,
      faultBtnLabel: '注入漏放说明书',
      faultActiveLabel: '故障中: 缺说明书',
      altBtnLabel: null,
      steps: [
        { id: 'box', code: '00', name: '开箱进站触发', meta: 'open_box · 0.96' },
        { id: 'host', code: '01', name: '主机落槽确认', meta: '目标检测 · 1/1' },
        { id: 'manual', code: '02', name: '说明书与保修卡', meta: '目标检测 · 1/1' },
        { id: 'cable', code: '03', name: '电源适配器与线材', meta: '数量区间 · 2–2 件' },
        { id: 'gate', code: '04', name: '齐套计数封箱放行', meta: '4/4 绿灯 · 缺件红闪' },
      ],
    },
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function easeOutCubic(t) {
    const k = 1 - clamp(t, 0, 1);
    return 1 - k * k * k;
  }

  function formatTimeFromOffset(secAgo) {
    const d = new Date(Date.now() - secAgo * 1000);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawPillTag(ctx, x, y, text, color, bg) {
    ctx.save();
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    const tw = ctx.measureText(text).width;
    const pw = tw + 16;
    const ph = 22;
    roundRectPath(ctx, x, y, pw, ph, 5);
    ctx.fillStyle = bg || 'rgba(7,9,13,0.92)';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 8, y + ph / 2 + 0.5);
    ctx.restore();
  }

  function drawOpticalCone(ctx, w, h) {
    const grad = ctx.createRadialGradient(w * 0.45, -18, 18, w * 0.45, h * 0.48, w * 0.56);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.05)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  function drawGridBg(ctx, w, h) {
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    const step = 32;
    ctx.beginPath();
    for (let x = 0; x <= w; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
    }
    for (let y = 0; y <= h; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();
  }

  // Crisp RS-485 Three-Tier Andon Signal Tower — NEVER drops to dark off-state during active alarms!
  function drawAndonTower(ctx, x, y, stateColor, blinkPhase) {
    ctx.save();
    // Anodized base & mast
    ctx.fillStyle = '#252c38';
    roundRectPath(ctx, x - 16, y + 88, 32, 9, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#1b2029';
    ctx.fillRect(x - 6, y + 50, 12, 39);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.strokeRect(x - 6, y + 50, 12, 39);

    const tiers = [
      { key: 'red', y: y, hex: '#ff4d4f', softHex: '#dc2626', glow: 'rgba(255,77,79,' },
      { key: 'yellow', y: y + 17, hex: '#fbbf24', softHex: '#d97706', glow: 'rgba(251,191,36,' },
      { key: 'green', y: y + 34, hex: '#34d399', softHex: '#10b981', glow: 'rgba(52,211,153,' },
    ];

    // Smooth luminance pulse 0.62 -> 1.00 for flashing red/yellow alarms, steady 1.0 for green
    const pulse = stateColor === 'green' ? 1.0 : 0.62 + 0.38 * blinkPhase;

    tiers.forEach((tier) => {
      const active = stateColor === tier.key;
      if (active) {
        const g = ctx.createRadialGradient(x, tier.y + 7, 3, x, tier.y + 7, 38);
        g.addColorStop(0, `${tier.glow}${(0.68 * pulse).toFixed(2)})`);
        g.addColorStop(0.55, `${tier.glow}${(0.22 * pulse).toFixed(2)})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - 40, tier.y - 30, 80, 76);

        // Acoustic buzzer arcs for active red / yellow alarms
        if (tier.key === 'red' || tier.key === 'yellow') {
          ctx.strokeStyle = `${tier.glow}${(0.58 * pulse).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          [-1, 1].forEach((dir) => {
            ctx.beginPath();
            ctx.arc(x + dir * 14, tier.y + 7, 8 + 4 * blinkPhase, dir > 0 ? -0.65 : Math.PI - 0.65, dir > 0 ? 0.65 : Math.PI + 0.65);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + dir * 14, tier.y + 7, 15 + 4 * blinkPhase, dir > 0 ? -0.55 : Math.PI - 0.55, dir > 0 ? 0.55 : Math.PI + 0.55);
            ctx.stroke();
          });
        }
      }

      roundRectPath(ctx, x - 11, tier.y, 22, 14, 2.5);
      ctx.fillStyle = active ? (pulse > 0.78 ? tier.hex : tier.softHex) : '#252b36';
      ctx.fill();
      ctx.strokeStyle = active ? 'rgba(255,255,255,0.48)' : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Top anodized cap
    roundRectPath(ctx, x - 12, y - 6, 24, 6, 2.5);
    ctx.fillStyle = '#323a48';
    ctx.fill();

    // Label below
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = stateColor === 'red' ? '#fca5a5' : stateColor === 'yellow' ? '#fde68a' : stateColor === 'green' ? '#6ee7b7' : '#9ea8b8';
    ctx.textAlign = 'center';
    const subTxt = stateColor === 'red' ? '红闪蜂鸣' : stateColor === 'yellow' ? '黄闪复称' : stateColor === 'green' ? '绿灯放行' : 'RS-485';
    ctx.fillText(subTxt, x, y + 111);
    ctx.restore();
  }

  class LiveWorkbench {
    constructor(root) {
      this.root = root;
      this.canvas = root.querySelector('#wb-canvas');
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.scenarioKey = 'pcb';
      this.faultMode = false;
      this.altMode = true;
      this.paused = false;
      this.cycleNum = 142;
      this.passedCount = 139;
      this.failedCount = 3;
      this.t = 3.65;
      this.lastTs = 0;
      this.cycleSettled = false;
      this.inView = true;
      this.rafId = null;
      this.evidence = [];
      this.lastUiSync = -1000;
      this.reducedMotion =
        global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.els = {
        recipeTitle: root.querySelector('#wb-recipe-title'),
        recipeBadge: root.querySelector('#wb-recipe-badge'),
        cameraMeta: root.querySelector('#wb-camera-meta'),
        stepList: root.querySelector('#wb-step-list'),
        kpiCycles: root.querySelector('#wb-kpi-cycles'),
        kpiPassRate: root.querySelector('#wb-kpi-rate'),
        kpiOutput: root.querySelector('#wb-kpi-output'),
        verdictPill: root.querySelector('#wb-verdict-pill'),
        verdictDetail: root.querySelector('#wb-verdict-detail'),
        andonLabel: root.querySelector('#wb-andon-label'),
        andonDot: root.querySelector('#wb-andon-dot'),
        filmstrip: root.querySelector('#wb-filmstrip'),
        faultBtn: root.querySelector('#wb-fault-btn'),
        altBtn: root.querySelector('#wb-alt-btn'),
        pauseBtn: root.querySelector('#wb-pause-btn'),
      };

      this.bindEvents();
      this.switchScenario('pcb');
      this.setupVisibility();
      this.start();
    }

    bindEvents() {
      this.root.querySelectorAll('[data-wb-scenario]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.switchScenario(btn.dataset.wbScenario || 'pcb');
        });
      });

      if (this.els.faultBtn) {
        this.els.faultBtn.addEventListener('click', () => {
          this.faultMode = !this.faultMode;
          this.t = this.faultMode ? 0.35 : SCENARIOS[this.scenarioKey].initialT;
          this.cycleSettled = false;
          this.paused = false;
          this.syncControls();
        });
      }

      if (this.els.altBtn) {
        this.els.altBtn.addEventListener('click', () => {
          this.altMode = !this.altMode;
          this.t = 1.6;
          this.cycleSettled = false;
          this.paused = false;
          this.syncControls();
        });
      }

      if (this.els.pauseBtn) {
        this.els.pauseBtn.addEventListener('click', () => {
          this.paused = !this.paused;
          this.syncControls();
        });
      }

      global.addEventListener('resize', () => this.resizeCanvas(), { passive: true });
    }

    setupVisibility() {
      if (!('IntersectionObserver' in global)) return;
      const io = new IntersectionObserver(
        (entries) => {
          this.inView = !!(entries[0] && entries[0].isIntersecting);
        },
        { threshold: 0.08 }
      );
      io.observe(this.root);
    }

    resizeCanvas() {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
        this.canvas.width = targetW;
        this.canvas.height = targetH;
      }
      this.viewW = rect.width;
      this.viewH = rect.height;
      this.dpr = dpr;
    }

    switchScenario(key) {
      if (!SCENARIOS[key]) return;
      this.scenarioKey = key;
      this.faultMode = false;
      this.altMode = key === 'weigh';
      this.t = SCENARIOS[key].initialT;
      this.cycleSettled = false;
      this.paused = false;

      const sc = SCENARIOS[key];
      this.root.querySelectorAll('[data-wb-scenario]').forEach((btn) => {
        const active = btn.dataset.wbScenario === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (this.els.recipeTitle) this.els.recipeTitle.textContent = sc.title;
      if (this.els.recipeBadge) this.els.recipeBadge.textContent = sc.recipeBadge;
      if (this.els.cameraMeta) this.els.cameraMeta.textContent = sc.camera;

      if (this.els.stepList) {
        this.els.stepList.innerHTML = sc.steps
          .map(
            (st, idx) => `
          <li class="wb-step" data-step-idx="${idx}">
            <span class="wb-step-code">${st.code}</span>
            <div class="wb-step-info">
              <strong class="wb-step-name">${st.name}</strong>
              <span class="wb-step-meta">${st.meta}</span>
            </div>
            <span class="wb-step-state">待检</span>
          </li>`
          )
          .join('');
      }

      this.seedInitialEvidence(key);
      this.syncControls();
      this.resizeCanvas();
      this.lastUiSync = -1000;
    }

    seedInitialEvidence(key) {
      // Dynamic timestamps strictly relative to local wall clock so newly archived cycles stay 100% chronological!
      const presets = {
        pcb: [
          { num: '#0138', verdict: 'PASS', note: 'ORB 纠偏 -5.2° · 6/6 严格按序', ago: 52 },
          { num: '#0139', verdict: 'PASS', note: '屏蔽罩 + 6 孔按序完成', ago: 39 },
          { num: '#0140', verdict: 'FAIL', note: '错序拦截：跳过 H3 抢打 H4', ago: 26 },
          { num: '#0141', verdict: 'PASS', note: 'ORB 纠偏 -4.8° · 6/6 严格按序', ago: 13 },
        ],
        weigh: [
          { num: '#0215', verdict: 'PASS', note: '734.0 g · 离台锁值 +1 罐', ago: 52 },
          { num: '#0216', verdict: 'PASS', note: '731.2 g · 离台锁值 +1 罐', ago: 39 },
          { num: '#0217', verdict: 'PASS', note: '728.5 g · 抗手部遮挡锁值', ago: 26 },
          { num: '#0218', verdict: 'FAIL', note: '681.5 g · 偏低黄闪复称', ago: 13 },
        ],
        packing: [
          { num: '#0307', verdict: 'PASS', note: '4/4 齐套 · 封箱绿灯放行', ago: 52 },
          { num: '#0308', verdict: 'PASS', note: '4/4 齐套 · 封箱绿灯放行', ago: 39 },
          { num: '#0309', verdict: 'FAIL', note: '缺件拦截：漏放说明书 (3/4)', ago: 26 },
          { num: '#0310', verdict: 'PASS', note: '4/4 齐套 · 封箱绿灯放行', ago: 13 },
        ],
      };
      this.evidence = (presets[key] || []).map((item) => ({
        num: item.num,
        verdict: item.verdict,
        note: item.note,
        time: formatTimeFromOffset(item.ago),
      }));
      this.cycleNum = key === 'pcb' ? 142 : key === 'weigh' ? 219 : 311;
      this.passedCount = key === 'pcb' ? 139 : key === 'weigh' ? 214 : 306;
      this.failedCount = key === 'pcb' ? 3 : key === 'weigh' ? 5 : 5;
      this.renderFilmstrip();
      this.renderKpis();
    }

    syncControls() {
      const sc = SCENARIOS[this.scenarioKey];
      if (this.els.faultBtn) {
        this.els.faultBtn.classList.toggle('is-active', this.faultMode);
        this.els.faultBtn.textContent = this.faultMode ? sc.faultActiveLabel : sc.faultBtnLabel;
      }
      if (this.els.altBtn) {
        if (sc.altBtnLabel) {
          this.els.altBtn.hidden = false;
          this.els.altBtn.classList.toggle('is-active', this.altMode);
          this.els.altBtn.textContent = this.altMode ? sc.altActiveLabel : sc.altBtnLabel;
        } else {
          this.els.altBtn.hidden = true;
        }
      }
      if (this.els.pauseBtn) {
        this.els.pauseBtn.textContent = this.paused ? '继续运行' : '暂停画面';
      }
    }

    renderKpis() {
      const sc = SCENARIOS[this.scenarioKey];
      const total = this.passedCount + this.failedCount;
      const rate = total ? ((this.passedCount / total) * 100).toFixed(1) : '100.0';
      if (this.els.kpiCycles) this.els.kpiCycles.textContent = String(total);
      if (this.els.kpiPassRate) this.els.kpiPassRate.textContent = `${rate}%`;
      if (this.els.kpiOutput) this.els.kpiOutput.textContent = `${this.passedCount} ${sc.unit}`;
    }

    renderFilmstrip() {
      if (!this.els.filmstrip) return;
      this.els.filmstrip.innerHTML = this.evidence
        .slice(-4)
        .reverse()
        .map(
          (ev) => `
          <div class="wb-ev-card ${ev.verdict === 'FAIL' ? 'is-fail' : 'is-pass'}">
            <div class="wb-ev-top">
              <span class="wb-ev-num">${ev.num}</span>
              <span class="wb-ev-badge">${ev.verdict}</span>
            </div>
            <p class="wb-ev-note">${ev.note}</p>
            <span class="wb-ev-time">${ev.time}</span>
          </div>`
        )
        .join('');
    }

    recordCycle(verdict, note) {
      if (this.cycleSettled) return;
      this.cycleSettled = true;
      if (verdict === 'PASS') this.passedCount += 1;
      else this.failedCount += 1;
      this.evidence.push({
        num: `#${String(this.cycleNum).padStart(4, '0')}`,
        verdict,
        note,
        time: formatTimeFromOffset(0),
      });
      if (this.evidence.length > 8) this.evidence.shift();
      this.cycleNum += 1;
      this.renderKpis();
      this.renderFilmstrip();
    }

    updateRightPanel(stepStates, verdict, detail, andonColor, andonText) {
      if (this.els.stepList) {
        const items = this.els.stepList.querySelectorAll('.wb-step');
        items.forEach((li, i) => {
          const st = stepStates[i] || 'wait';
          li.className = `wb-step is-${st}`;
          const badge = li.querySelector('.wb-step-state');
          if (badge) {
            if (st === 'pass') badge.textContent = '通过 ✓';
            else if (st === 'fail') badge.textContent = '异常 !';
            else if (st === 'guard') badge.textContent = '防干扰暂停';
            else if (st === 'active') badge.textContent = '核验中';
            else badge.textContent = '待检';
          }
        });
      }
      if (this.els.verdictPill) {
        this.els.verdictPill.textContent = verdict;
        this.els.verdictPill.className = `wb-verdict-pill is-${verdict.toLowerCase()}`;
      }
      if (this.els.verdictDetail) this.els.verdictDetail.textContent = detail;
      if (this.els.andonLabel) this.els.andonLabel.textContent = andonText;
      if (this.els.andonDot) {
        this.els.andonDot.className = `wb-andon-dot is-${andonColor}`;
      }
    }

    // ── SCENARIO 1: PCB ORB Alignment + 6-Hole Strict-Order Fastening ──────
    renderPcb(ctx, w, h, t) {
      drawGridBg(ctx, w, h);
      drawOpticalCone(ctx, w, h);

      const trackY = h * 0.54;
      ctx.fillStyle = '#0d1016';
      ctx.fillRect(0, trackY - 108, w, 216);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, trackY - 108);
      ctx.lineTo(w, trackY - 108);
      ctx.moveTo(0, trackY + 108);
      ctx.lineTo(w, trackY + 108);
      ctx.stroke();

      const beltOffset = (t < 1.05 ? t * 140 : t > 7.4 ? (t - 7.4) * 180 : 148) % 44;
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      for (let x = -44 + beltOffset; x < w + 44; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, trackY - 102);
        ctx.lineTo(x + 12, trackY - 102);
        ctx.moveTo(x, trackY + 102);
        ctx.lineTo(x + 12, trackY + 102);
        ctx.stroke();
      }

      const cxBase = w * 0.44;
      const cyBase = trackY;
      let boardX = cxBase;
      if (t < 1.05) boardX = lerp(-180, cxBase, easeOutCubic(t / 1.05));
      else if (t > 7.35 && !this.faultMode) boardX = lerp(cxBase, w + 190, easeOutCubic((t - 7.35) / 1.05));

      const rawDeg = -7.4;
      const orbProgress = clamp((t - 1.05) / 0.9, 0, 1);
      const displayDeg = lerp(rawDeg, 0, easeOutCubic(orbProgress));
      const bw = Math.min(308, w * 0.46);
      const bh = bw * 0.62;

      const holes = [
        { id: 'H1', rx: -0.37, ry: -0.34, t0: 2.75, t1: 3.4 },
        { id: 'H2', rx: 0.0, ry: -0.34, t0: 3.4, t1: 4.05 },
        { id: 'H3', rx: 0.37, ry: -0.34, t0: 4.05, t1: 4.7 },
        { id: 'H4', rx: -0.37, ry: 0.34, t0: 4.7, t1: 5.35 },
        { id: 'H5', rx: 0.0, ry: 0.34, t0: 5.35, t1: 6.0 },
        { id: 'H6', rx: 0.37, ry: 0.34, t0: 6.0, t1: 6.65 },
      ];

      const shieldDone = t >= 2.6;
      const shieldActive = t >= 2.0 && t < 2.6;
      let faultTriggered = false;
      let activeToolPos = null;
      const holeStatus = holes.map((hl, idx) => {
        if (this.faultMode) {
          if (idx === 0) return t >= hl.t1 ? 'pass' : t >= hl.t0 ? 'active' : 'wait';
          if (idx === 1) return t >= hl.t1 ? 'pass' : t >= hl.t0 ? 'active' : 'wait';
          if (idx === 2) {
            if (t >= 4.4) {
              faultTriggered = true;
              return 'fail';
            }
            return 'wait';
          }
          if (idx === 3) {
            if (t >= 4.4) {
              faultTriggered = true;
              return 'fail';
            }
            if (t >= 4.05) return 'active';
            return 'wait';
          }
          return 'wait';
        }
        if (t >= hl.t1) return 'pass';
        if (t >= hl.t0) return 'active';
        return 'wait';
      });

      ctx.save();
      ctx.translate(boardX, cyBase);
      ctx.rotate((displayDeg * Math.PI) / 180);

      // CNC fixture outer chassis (extra bottom margin so LED sits cleanly inside bevel)
      roundRectPath(ctx, -bw / 2 - 14, -bh / 2 - 14, bw + 28, bh + 34, 12);
      ctx.fillStyle = '#12151c';
      ctx.fill();
      ctx.strokeStyle = faultTriggered ? 'rgba(242,109,109,0.65)' : 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // PCB substrate
      roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 6);
      ctx.fillStyle = '#0c1219';
      ctx.fill();
      ctx.strokeStyle = 'rgba(78,161,255,0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle copper traces
      ctx.strokeStyle = 'rgba(56,189,248,0.12)';
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-bw * 0.42, i * 16);
        ctx.lineTo(bw * 0.42, i * 16);
        ctx.stroke();
      }

      // Shield cover
      const shW = bw * 0.52;
      const shH = bh * 0.44;
      if (t >= 1.95) {
        const p = easeOutCubic((t - 1.95) / 0.55);
        ctx.save();
        ctx.globalAlpha = clamp(p * 1.2, 0.25, 1);
        const yOff = lerp(-24, 0, p);
        roundRectPath(ctx, -shW / 2, -shH / 2 + yOff, shW, shH, 6);
        const shGrad = ctx.createLinearGradient(-shW / 2, -shH / 2, shW / 2, shH / 2);
        shGrad.addColorStop(0, '#5a6474');
        shGrad.addColorStop(0.5, '#8a95a6');
        shGrad.addColorStop(1, '#3d4552');
        ctx.fillStyle = shGrad;
        ctx.fill();
        ctx.strokeStyle = shieldDone ? C.ok : C.cyan;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      } else {
        roundRectPath(ctx, -shW / 2, -shH / 2, shW, shH, 6);
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = 'rgba(56,189,248,0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // ORB keypoints animation
      if (t >= 1.0 && t <= 2.3) {
        const kpAlpha = t < 1.9 ? 0.9 : clamp(1 - (t - 1.9) / 0.4, 0, 1);
        ctx.save();
        ctx.globalAlpha = kpAlpha;
        const pts = [
          [-0.44, -0.4], [-0.22, -0.42], [0.24, -0.41], [0.43, -0.38],
          [-0.43, 0.02], [0.44, -0.04], [-0.42, 0.41], [-0.18, 0.42],
          [0.21, 0.4], [0.43, 0.39], [-0.12, -0.15], [0.15, 0.16],
        ];
        pts.forEach(([px, py]) => {
          const x = px * bw;
          const y = py * bh;
          ctx.beginPath();
          ctx.arc(x, y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = orbProgress > 0.7 ? C.ok : C.cyan;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(56,189,248,0.45)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });
        ctx.restore();
      }

      // 6 Screw Holes
      holes.forEach((hl, idx) => {
        const hx = hl.rx * bw;
        const hy = hl.ry * bh;
        const st = holeStatus[idx];

        ctx.beginPath();
        ctx.arc(hx, hy, 10, 0, Math.PI * 2);
        ctx.fillStyle = st === 'pass' || (this.faultMode && idx === 3 && t >= 4.4) ? '#8894a6' : '#1b2029';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        if (st === 'pass' || (this.faultMode && idx === 3 && t >= 4.4)) {
          ctx.strokeStyle = '#1b2029';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(hx - 4, hy);
          ctx.lineTo(hx + 4, hy);
          ctx.moveTo(hx, hy - 4);
          ctx.lineTo(hx, hy + 4);
          ctx.stroke();
        }

        const ringColor = st === 'pass' ? C.ok : st === 'fail' ? C.err : st === 'active' ? C.cyan : 'rgba(255,255,255,0.24)';
        ctx.beginPath();
        ctx.arc(hx, hy, 16, 0, Math.PI * 2);
        ctx.strokeStyle = ringColor;
        ctx.lineWidth = st === 'active' || st === 'fail' ? 2 : 1.3;
        if (st === 'fail') ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (st === 'active') {
          const startT = this.faultMode && idx === 3 ? 4.05 : hl.t0;
          const dur = this.faultMode && idx === 3 ? 0.35 : hl.t1 - hl.t0;
          const prog = clamp((t - startT) / dur, 0, 1);
          ctx.beginPath();
          ctx.arc(hx, hy, 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
          ctx.strokeStyle = C.cyan;
          ctx.lineWidth = 2.4;
          ctx.stroke();
          activeToolPos = { x: boardX + hx, y: cyBase + hy };
        }

        ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = st === 'pass' ? C.ok : st === 'fail' ? '#fca5a5' : '#b2bccb';
        ctx.textAlign = 'center';
        const suffix = st === 'pass' ? ' ✓' : st === 'fail' ? (idx === 2 ? ' 漏锁' : ' 错序!') : '';
        ctx.fillText(`${hl.id}${suffix}`, hx, hy + (hl.ry < 0 ? -24 : 28));
      });

      // Fixture front LED cleanly recessed inside the bottom bezel (clear of outer border stroke!)
      const ledColor = faultTriggered ? '#ff4d4f' : t >= 6.7 ? C.ok : C.cyan;
      ctx.beginPath();
      ctx.arc(0, bh / 2 + 10, 4, 0, Math.PI * 2);
      ctx.fillStyle = ledColor;
      ctx.fill();

      ctx.restore();

      if (activeToolPos && !faultTriggered) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56,189,248,0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(activeToolPos.x + 28, activeToolPos.y - 54);
        ctx.lineTo(activeToolPos.x + 4, activeToolPos.y - 6);
        ctx.stroke();
        roundRectPath(ctx, activeToolPos.x + 22, activeToolPos.y - 78, 18, 30, 5);
        ctx.fillStyle = '#1f2530';
        ctx.fill();
        ctx.strokeStyle = C.cyan;
        ctx.stroke();
        ctx.restore();
      }

      const angleTxt = orbProgress >= 1 ? 'ORB 68 特征点 · Δθ 0.0° 已拉正' : `ORB 配准中 · Δθ ${displayDeg.toFixed(1)}°`;
      drawPillTag(ctx, 16, 16, t < 1.05 ? 'TRIGGER · 空满循环工件进站' : angleTxt, orbProgress >= 1 ? C.ok : C.cyan);
      if (faultTriggered) {
        drawPillTag(ctx, 16, 44, 'FAIL · 检出 H3 漏锁且 H4 抢先落位（错序违规）', '#fca5a5', 'rgba(42,12,14,0.94)');
      } else if (t >= 6.7) {
        drawPillTag(ctx, 16, 44, 'PASS · 7/7 工序严格按序确认 · 绿灯放行 +1', C.ok, 'rgba(10,28,22,0.94)');
      }

      const blink = Math.sin(t * 10) * 0.5 + 0.5;
      const andonState = faultTriggered ? 'red' : t >= 6.7 ? 'green' : 'off';
      drawAndonTower(ctx, w - 46, h * 0.34, andonState, blink);

      if (faultTriggered && t >= 5.1) {
        this.recordCycle('FAIL', '错序拦截：跳过 H3 抢打 H4');
      } else if (!this.faultMode && t >= 6.8) {
        this.recordCycle('PASS', 'ORB 纠偏 -7.4° · 6/6 严格按序');
      }

      const stepStates = [
        orbProgress >= 1 ? 'pass' : t >= 1.0 ? 'active' : 'wait',
        shieldDone ? 'pass' : shieldActive ? 'active' : 'wait',
        holeStatus[0],
        holeStatus[1],
        holeStatus[2],
        holeStatus[3],
        holeStatus[5] === 'pass' ? 'pass' : holeStatus[4] === 'active' || holeStatus[5] === 'active' ? 'active' : 'wait',
      ];
      const verdict = faultTriggered ? 'FAIL' : t >= 6.7 ? 'PASS' : 'RUNNING';
      const detail = faultTriggered
        ? 'H3 未锁时 H4 先落位，已当站拦截'
        : t >= 6.7
        ? '7 项步骤全部稳态确认，放行计件 +1'
        : t < 1.05
        ? '空满循环监测工件滑入治具'
        : t < 2.0
        ? '特征点配准拉正偏斜坐标系'
        : '严格按序逐孔核验稳态时长';
      const andonText = faultTriggered
        ? 'RS-485 红灯闪烁 + 蜂鸣 5s'
        : t >= 6.7
        ? 'RS-485 绿灯常亮 2s · +1 块'
        : 'RS-485 待机监控中';
      this.maybeSyncPanel(stepStates, verdict, detail, andonState === 'off' ? 'idle' : andonState, andonText);
    }

    // ── SCENARIO 2: Food Canister Checkweighing + High-Contrast 21-Pt Hand ─
    renderWeigh(ctx, w, h, t) {
      drawGridBg(ctx, w, h);
      drawOpticalCone(ctx, w, h);

      const cx = w * 0.42;
      const scaleY = h * 0.42;

      // Scale chassis
      roundRectPath(ctx, cx - 122, scaleY - 26, 244, 110, 12);
      ctx.fillStyle = '#12151c';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Brushed steel weighing pan
      roundRectPath(ctx, cx - 104, scaleY - 36, 208, 50, 8);
      const panGrad = ctx.createLinearGradient(cx - 104, scaleY - 36, cx + 104, scaleY + 14);
      panGrad.addColorStop(0, '#363d48');
      panGrad.addColorStop(0.5, '#596373');
      panGrad.addColorStop(1, '#292f38');
      ctx.fillStyle = panGrad;
      ctx.fill();

      let canX = cx;
      if (t < 1.0) canX = lerp(cx - 250, cx, easeOutCubic(t / 1.0));
      else if (t > 7.2) canX = lerp(cx, cx + 270, easeOutCubic((t - 7.2) / 1.1));

      const handActive = this.altMode && t >= 2.5 && t <= 4.7;
      const targetWeight = this.faultMode ? 681.5 : 728.5;

      const weightAt = (sec) => {
        if (sec < 0.7 || sec > 7.45) return 0.0;
        if (sec < 1.4) {
          const p = (sec - 0.7) / 0.7;
          return targetWeight * (1 + Math.sin(p * Math.PI * 2.4) * 0.08 * (1 - p));
        }
        if (this.altMode && sec >= 2.5 && sec <= 4.7) {
          return targetWeight + Math.sin((sec - 2.5) * 6.8) * 34 + 14;
        }
        if (sec < 5.2 && this.altMode) {
          const p = clamp((sec - 4.7) / 0.5, 0, 1);
          return targetWeight + Math.sin(p * Math.PI * 2) * 12 * (1 - p);
        }
        return targetWeight + Math.sin(sec * 9) * 0.4;
      };

      const curWeight = weightAt(t);
      const settled = t >= (this.altMode ? 5.55 : 2.3) && t <= 7.5;
      const isLowFault = settled && this.faultMode;
      const isPass = settled && !this.faultMode;

      // Silver metal canister
      ctx.save();
      ctx.translate(canX, scaleY - 42);
      roundRectPath(ctx, -42, -62, 84, 68, 6);
      const canGrad = ctx.createLinearGradient(-42, 0, 42, 0);
      canGrad.addColorStop(0, '#525b68');
      canGrad.addColorStop(0.38, '#b8c1ce');
      canGrad.addColorStop(0.75, '#727c8b');
      canGrad.addColorStop(1, '#363d48');
      ctx.fillStyle = canGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();

      if (t >= 0.75 && t <= 7.4) {
        ctx.strokeStyle = handActive ? C.warn : C.ok;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-50, -70, 100, 82);
        drawPillTag(ctx, -50, -96, handActive ? 'GUARD · 手部防干扰' : 'can 0.97', handActive ? C.warn : C.ok);
      }
      ctx.restore();

      // 7-Segment LED Panel
      roundRectPath(ctx, cx - 76, scaleY + 24, 152, 42, 6);
      ctx.fillStyle = '#06080b';
      ctx.fill();
      ctx.strokeStyle = handActive || isLowFault ? C.warn : isPass ? C.ok : C.cyan;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.font = '700 23px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = handActive || isLowFault ? C.warn : curWeight > 50 ? C.ok : '#586375';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${curWeight.toFixed(1)} g`, cx, scaleY + 46);
      ctx.textAlign = 'left';

      // High-Contrast 21-Point Hand Skeleton with Dark ESD Glove Silhouette Underlay!
      if (handActive) {
        const hp = clamp((t - 2.5) / 0.4, 0, 1) * clamp((4.7 - t) / 0.4, 0, 1);
        const hx = cx + lerp(190, 88, easeOutCubic(hp));
        const hy = scaleY - 68;
        const joints = [
          [0, 0], // wrist
          [-16, -16], [-34, -26], [-50, -30], [-64, -26], // thumb
          [-26, -8], [-50, -8], [-70, -4], [-86, 2], // index
          [-24, 8], [-52, 12], [-74, 16], [-92, 20], // middle
          [-18, 22], [-42, 28], [-62, 32], [-76, 36], // ring
          [-6, 32], [-24, 38], [-40, 42], [-52, 46], // pinky
        ];
        const chains = [
          [0, 1, 2, 3, 4],
          [0, 5, 6, 7, 8],
          [0, 9, 10, 11, 12],
          [0, 13, 14, 15, 16],
          [0, 17, 18, 19, 20],
          [5, 9, 13, 17],
        ];
        ctx.save();
        ctx.translate(hx, hy);

        // Soft dark glove/wrist underlay so amber skeleton pops crisply over silver metal
        ctx.fillStyle = 'rgba(10, 13, 18, 0.78)';
        ctx.beginPath();
        ctx.moveTo(46, -18);
        ctx.lineTo(-10, -24);
        ctx.quadraticCurveTo(-84, -36, -98, 16);
        ctx.quadraticCurveTo(-76, 54, -4, 44);
        ctx.lineTo(46, 32);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(245,184,65,0.32)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Dark outer casing behind bones for WCAG contrast over any highlight
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        chains.forEach((chain) => {
          ctx.beginPath();
          chain.forEach((ji, k) => {
            const [jx, jy] = joints[ji];
            if (k === 0) ctx.moveTo(jx, jy);
            else ctx.lineTo(jx, jy);
          });
          ctx.strokeStyle = 'rgba(6, 8, 12, 0.9)';
          ctx.lineWidth = 4.6;
          ctx.stroke();
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.stroke();
        });
        joints.forEach(([jx, jy], idx) => {
          ctx.beginPath();
          ctx.arc(jx, jy, idx === 0 ? 4.5 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#090b0f';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(jx, jy, idx === 0 ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = '#fef08a';
          ctx.fill();
        });
        ctx.restore();
      }

      // Full-Width Rolling Weight-Time Waveform Strip (Reserved 24px Header + Y-Axis Band Labels)
      const wfX = 18;
      const wfY = h - 118;
      const wfW = w - 108;
      const wfH = 100;
      const headerH = 24;
      const plotTop = wfY + headerH;
      const plotH = wfH - headerH - 10;

      roundRectPath(ctx, wfX, wfY, wfW, wfH, 8);
      ctx.fillStyle = 'rgba(10,13,18,0.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Header rule & crisp title (zero collision with curve!)
      ctx.fillStyle = '#9ea8b8';
      ctx.font = '500 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText('实时重量稳态波形 · 合格区间 700–760 g', wfX + 10, wfY + 15);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.beginPath();
      ctx.moveTo(wfX, plotTop);
      ctx.lineTo(wfX + wfW, plotTop);
      ctx.stroke();

      // Map 640g..800g strictly inside [plotTop + 4 .. wfY + wfH - 6]
      const yForW = (val) => plotTop + plotH - clamp((val - 640) / 160, 0, 1) * (plotH - 6) + 2;
      const yHi = yForW(760);
      const yLo = yForW(700);
      const plotRight = wfX + wfW - 44;

      // Green tolerance band + explicit Y-axis reference labels
      ctx.fillStyle = 'rgba(52,211,153,0.12)';
      ctx.fillRect(wfX + 4, yHi, plotRight - wfX - 6, yLo - yHi);
      ctx.strokeStyle = 'rgba(52,211,153,0.5)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(wfX + 4, yHi);
      ctx.lineTo(plotRight, yHi);
      ctx.moveTo(wfX + 4, yLo);
      ctx.lineTo(plotRight, yLo);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = '#6ee7b7';
      ctx.fillText('760g', plotRight + 5, yHi + 3);
      ctx.fillText('700g', plotRight + 5, yLo + 3);

      // Rolling 100%-width history buffer ending at current t (last 8.6s continuously visible!)
      ctx.save();
      ctx.beginPath();
      ctx.rect(wfX + 4, plotTop + 1, plotRight - wfX - 4, plotH + 4);
      ctx.clip();

      const totalWindow = SCENARIOS.weigh.duration;
      const samples = 110;
      let started = false;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const frac = i / samples;
        // Rolling window: left = t - totalWindow (wrapped cleanly to show prior cycle), right = t
        let sTime = t - totalWindow * (1 - frac);
        if (sTime < 0) sTime += totalWindow;
        const wv = weightAt(sTime);
        const px = wfX + 6 + frac * (plotRight - wfX - 10);
        if (wv < 50) {
          started = false;
          continue;
        }
        const py = yForW(wv);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.strokeStyle = handActive || isLowFault ? C.warn : C.cyan;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Live current dot on right edge of rolling trace
      if (curWeight >= 50) {
        ctx.beginPath();
        ctx.arc(plotRight - 4, yForW(curWeight), 3.6, 0, Math.PI * 2);
        ctx.fillStyle = handActive || isLowFault ? C.warn : C.ok;
        ctx.fill();
      }
      ctx.restore();

      // Top-left live HUD status (zero OS emoji!)
      if (handActive) {
        drawPillTag(ctx, 16, 16, 'GUARD · 检出 21 点手部骨骼入区 · 暂停锁值（防误判）', '#fde68a', 'rgba(42,30,10,0.94)');
      } else if (isLowFault) {
        drawPillTag(ctx, 16, 16, 'FAIL · 稳态锁值 681.5 g < 700 g（偏低复称）', '#fde68a', 'rgba(42,30,10,0.94)');
      } else if (isPass) {
        drawPillTag(ctx, 16, 16, 'PASS · 稳态锁值 728.5 g ∈ [700, 760] · 放行 +1', C.ok, 'rgba(10,28,22,0.94)');
      } else {
        drawPillTag(ctx, 16, 16, 'TRACK · 目标进站防重追踪 · 读取 7 段数码管', C.cyan);
      }

      const blink = Math.sin(t * 10) * 0.5 + 0.5;
      const andonState = isLowFault ? 'yellow' : isPass ? 'green' : 'off';
      drawAndonTower(ctx, w - 46, h * 0.34, andonState, blink);

      if (t >= 6.8) {
        if (this.faultMode) this.recordCycle('FAIL', '681.5 g · 偏低黄闪复称');
        else this.recordCycle('PASS', this.altMode ? '728.5 g · 抗手部遮挡锁值' : '728.5 g · 离台锁值 +1 罐');
      }

      const stepStates = [
        t >= 1.0 ? 'pass' : 'active',
        handActive ? 'guard' : t >= 4.7 || !this.altMode ? 'pass' : 'wait',
        isLowFault ? 'fail' : isPass ? 'pass' : t >= 1.0 ? 'active' : 'wait',
        isLowFault ? 'fail' : isPass ? 'pass' : 'wait',
      ];
      const verdict = isLowFault ? 'FAIL' : isPass ? 'PASS' : handActive ? 'GUARD' : 'RUNNING';
      const detail = handActive
        ? '21 点手部骨骼进入秤区，防干扰门控已挂起'
        : isLowFault
        ? '最终锁值 681.5 g 偏低，触发黄灯复称'
        : isPass
        ? '复称稳态锁值 728.5 g 合格，自动 +1 罐'
        : '实时采集 7 段 LED 数值与稳态抖动';
      const andonText = isLowFault
        ? 'RS-485 黄灯闪烁 + 蜂鸣 3s'
        : isPass
        ? 'RS-485 绿灯常亮 1s · +1 罐'
        : handActive
        ? '防干扰挂起 · 暂不误发告警'
        : 'RS-485 待机监控中';
      this.maybeSyncPanel(stepStates, verdict, detail, andonState === 'off' ? 'idle' : andonState, andonText);
    }

    // ── SCENARIO 3: Gift Box Kit Completeness (Collision-Free Labels!) ────
    renderPacking(ctx, w, h, t) {
      drawGridBg(ctx, w, h);
      drawOpticalCone(ctx, w, h);

      const cx = w * 0.44;
      const cy = h * 0.53;
      let boxX = cx;
      if (t < 1.0) boxX = lerp(-200, cx, easeOutCubic(t / 1.0));
      else if (t > 6.9 && !this.faultMode) boxX = lerp(cx, w + 210, easeOutCubic((t - 6.9) / 1.0));

      const bw = Math.min(328, w * 0.48);
      const bh = bw * 0.66;

      ctx.save();
      ctx.translate(boxX, cy);

      roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 10);
      ctx.fillStyle = '#11141b';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(78,161,255,0.45)';
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(-bw / 2 - 10, -bh / 2 - 10, bw + 20, bh + 20);
      ctx.setLineDash([]);

      const items = [
        { name: '主机', conf: '0.98', x: -bw * 0.43, y: -bh * 0.39, w: bw * 0.4, h: bh * 0.78, tAt: 1.4, skipFault: false },
        { name: '说明书', conf: '0.96', x: bw * 0.03, y: -bh * 0.39, w: bw * 0.4, h: bh * 0.35, tAt: 2.6, skipFault: true },
        { name: '电源线', conf: '0.95', x: bw * 0.03, y: bh * 0.03, w: bw * 0.19, h: bh * 0.36, tAt: 3.7, skipFault: false },
        { name: '适配器', conf: '0.97', x: bw * 0.24, y: bh * 0.03, w: bw * 0.19, h: bh * 0.36, tAt: 4.7, skipFault: false },
      ];

      let presentCount = 0;
      const missingFault = this.faultMode && t >= 5.3;

      items.forEach((it) => {
        const placed = t >= it.tAt && !(this.faultMode && it.skipFault);
        if (placed) presentCount += 1;

        roundRectPath(ctx, it.x, it.y, it.w, it.h, 6);
        ctx.fillStyle = '#090b0f';
        ctx.fill();

        if (placed) {
          const p = easeOutCubic((t - it.tAt) / 0.45);
          ctx.save();
          ctx.globalAlpha = clamp(p, 0.2, 1);
          roundRectPath(ctx, it.x + 4, it.y + 4, it.w - 8, it.h - 8, 5);
          ctx.fillStyle = '#212733';
          ctx.fill();
          ctx.strokeStyle = C.ok;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Clip strictly inside slot and render clean stacked label + score (zero overflow!)
          ctx.beginPath();
          ctx.rect(it.x + 5, it.y + 5, it.w - 10, it.h - 10);
          ctx.clip();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const midX = it.x + it.w / 2;
          const midY = it.y + it.h / 2;
          ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          ctx.fillStyle = '#f2f5f9';
          ctx.fillText(it.name, midX, midY - 7);
          ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = C.ok;
          ctx.fillText(it.conf, midX, midY + 9);
          ctx.restore();
        } else if (missingFault && it.skipFault) {
          ctx.save();
          ctx.strokeStyle = C.err;
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          ctx.fillStyle = '#fca5a5';
          ctx.fillText('缺失：说明书', it.x + it.w / 2, it.y + it.h / 2);
          ctx.restore();
        } else {
          ctx.strokeStyle = 'rgba(255,255,255,0.1)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      ctx.restore();

      const kitPass = !this.faultMode && t >= 5.4;
      drawPillTag(
        ctx,
        16,
        16,
        missingFault
          ? 'FAIL · 齐套计数 3/4 · 缺少说明书（禁止封箱）'
          : kitPass
          ? 'PASS · 4/4 齐套达标 · 全通不限序放行 +1'
          : `DETECT · 齐套追踪计数 ${presentCount} / 4`,
        missingFault ? '#fca5a5' : kitPass ? C.ok : C.cyan,
        missingFault ? 'rgba(42,12,14,0.94)' : undefined
      );

      const blink = Math.sin(t * 10) * 0.5 + 0.5;
      const andonState = missingFault ? 'red' : kitPass ? 'green' : 'off';
      drawAndonTower(ctx, w - 46, h * 0.34, andonState, blink);

      if (missingFault && t >= 5.9) {
        this.recordCycle('FAIL', '缺件拦截：漏放说明书 (3/4)');
      } else if (kitPass && t >= 5.8) {
        this.recordCycle('PASS', '4/4 齐套达标 · 封箱绿灯放行');
      }

      const stepStates = [
        t >= 1.0 ? 'pass' : 'active',
        t >= 1.8 ? 'pass' : t >= 1.4 ? 'active' : 'wait',
        missingFault ? 'fail' : !this.faultMode && t >= 3.0 ? 'pass' : !this.faultMode && t >= 2.6 ? 'active' : 'wait',
        t >= 5.1 ? 'pass' : t >= 3.7 ? 'active' : 'wait',
        missingFault ? 'fail' : kitPass ? 'pass' : 'wait',
      ];
      const verdict = missingFault ? 'FAIL' : kitPass ? 'PASS' : 'RUNNING';
      const detail = missingFault
        ? '说明书未检出（3/4），已当站拦截封箱'
        : kitPass
        ? '4 类配件数量区间全部达标，放行 +1 箱'
        : `当前已确认 ${presentCount}/4 项配件到位`;
      const andonText = missingFault
        ? 'RS-485 红灯闪烁 + 蜂鸣 4s'
        : kitPass
        ? 'RS-485 绿灯常亮 1s · +1 箱'
        : 'RS-485 待机监控中';
      this.maybeSyncPanel(stepStates, verdict, detail, andonState === 'off' ? 'idle' : andonState, andonText);
    }

    maybeSyncPanel(stepStates, verdict, detail, andonColor, andonText) {
      const now = performance.now();
      if (now - this.lastUiSync < 95) return;
      this.lastUiSync = now;
      this.updateRightPanel(stepStates, verdict, detail, andonColor, andonText);
    }

    tick(ts) {
      if (!this.lastTs) this.lastTs = ts;
      const dt = Math.min((ts - this.lastTs) / 1000, 0.06);
      this.lastTs = ts;

      if (this.inView && this.ctx) {
        this.resizeCanvas();
        const sc = SCENARIOS[this.scenarioKey];
        if (!this.paused && !this.reducedMotion) {
          this.t += dt;
          if (this.t >= sc.duration) {
            this.t = 0;
            this.cycleSettled = false;
          }
        }
        this.ctx.save();
        this.ctx.scale(this.dpr || 1, this.dpr || 1);
        if (this.scenarioKey === 'pcb') this.renderPcb(this.ctx, this.viewW, this.viewH, this.t);
        else if (this.scenarioKey === 'weigh') this.renderWeigh(this.ctx, this.viewW, this.viewH, this.t);
        else this.renderPacking(this.ctx, this.viewW, this.viewH, this.t);
        this.ctx.restore();
      }
      this.rafId = global.requestAnimationFrame((n) => this.tick(n));
    }

    start() {
      this.resizeCanvas();
      this.rafId = global.requestAnimationFrame((n) => this.tick(n));
    }
  }

  global.initDigiSOPWorkbench = function () {
    const root = document.querySelector('#live-workbench-app');
    if (!root) return null;
    return new LiveWorkbench(root);
  };
})(window);
