/**
 * DigiSOP Official Website — Interactive Controller, Video Lifecycle & Releases (V4)
 */
(function () {
  'use strict';

  const Releases = window.DigiSOPReleases;
  if (!Releases) return;

  const UI_TABS = [
    {
      title: '四阶段流水线 + 空间画布直拖 ROI',
      desc: '无需理解底层算法连线，现场工程师直接在实时画面上拖框标定触发区与检测步骤，开启「测当前帧」即可验证读数与置信度。',
    },
    {
      title: 'RS-485 三色声光安灯分级联锁',
      desc: '直接在规则卡片内配置「偏低黄闪、偏高红闪、合格绿灯常亮」与蜂鸣时长，支持现场一键试鸣与产出自动计件。',
    },
    {
      title: '零代码自动编译为强类型 DAG 执行图',
      desc: '前端所见即所得配置自动编译为后台真 DAG 数据流，原生支持多路分支告警、前置顺序依赖与跨节点稳态传值。',
    },
    {
      title: '草稿试跑验证与逐周期证据闭环',
      desc: '发布前可直接在录制视频上发起草稿试跑，核对总周期、单帧耗时（28 ms）及每件 PASS/FAIL 明细，一键绑定为发布验证证据。',
    },
  ];

  const INDUSTRY_CASES = [
    {
      hud: '严格按序 · 屏蔽罩 + 6 孔位已稳态确认',
      lead: '按严格顺序核验屏蔽罩扣合与每一颗螺钉落位，杜绝漏打与错序。',
      tag: '空满循环 · 基准定位 · 严格按序',
      pain: '主板屏蔽罩贴合后仍有 6 颗锁付孔位，人工高频作业易漏打或打错顺序，流入下道工序极难复检。',
      solution: '空满循环自动起拍，特征定位自动拉正工件偏斜，7 组区域状态节点按严格顺序逐帧稳态确认。',
      outcome: '漏锁或顺序颠倒当站触发红灯蜂鸣拦截，合格自动计件 +1 块并归档整板全孔位证据帧。',
    },
    {
      hud: '728.5 g · 合格区间 700–760 g · 抗手部遮挡',
      lead: '视觉直读工业电子秤数码管，手部遮挡自动暂停，离台锁定最终稳态重量。',
      tag: '目标进站 · 数码管读数 · 手部防干扰',
      pain: '产线原有电子秤缺少通讯接口，工人连续放罐容易误读，手未离开秤盘时读数波动引发误判。',
      solution: '目标进站防重追踪配合 7 段数码管引擎直读秤屏，叠加 21 点手部骨骼检测与多轮复称稳态锁值。',
      outcome: '不改造原电子秤硬件，合格自动计件 +1 罐并亮绿灯，偏轻黄闪、超重红闪提示当站复称。',
    },
    {
      hud: '4/4 端子插接到位 · 虚插与漏插即时拦停',
      lead: '多端子并行识别插接到位状态，区分未插、虚插与锁止到位。',
      tag: '区域状态 · 多区并行 · 防虚插',
      pain: '汽车线束端子颜色相近、插口紧凑，仅靠肉眼复核极易遗漏半插虚接，装车后引发隐性故障。',
      solution: '针对各端子卡扣分别划定检测区域，采用全通不限序规则并设置稳态持续确认时长。',
      outcome: '所有端子确认锁止到位后绿灯放行，未到位即刻声光提示复检，防止虚接线束流出工位。',
    },
    {
      hud: '开箱齐套 4/4 · 说明书与配件数量区间达标',
      lead: '自动核销礼盒内主机、说明书与电源配件数量区间，缺件即刻声光提醒。',
      tag: '目标进站 · 齐套计数 · 缺件拦停',
      pain: '成品封箱节拍快、内部附件种类多，一旦漏放说明书、电源线或赠品将直接引发售后客诉。',
      solution: '开箱进入工位自动触发，组合区域状态与目标检测数量区间核验，允许作业员按任意顺序放入。',
      outcome: '封箱前 100% 核对配件齐套，缺任意一件立即当站报警提醒补放，减少人工二次开箱抽检。',
    },
    {
      hud: '实景短片 · 铜排压合到位与撤手稳态确认',
      lead: '防静电手套压合铜排端子后自动等待撤手，稳态确认落位即亮绿灯放行。',
      tag: '手部遮挡撤离 · 区域状态 · 当站确认',
      pain: '电控总成铜排装配过程中人手频繁遮挡视野，传统静态算法极易在装配未完成时提前误报。',
      solution: '结合遮挡门控与起终态稳定计时，等待操作员手部离开后对铜排贴合与螺柱状态执行稳态终判。',
      outcome: '作业过程零误报打扰，铜排未贴合或漏装即刻红灯拦停，并留存撤手后的清晰完工证据帧。',
    },
    {
      hud: '4 联方形电芯 · 铜排母线与六角螺栓基准防错',
      lead: '针对新能源方形电芯模组执行基准纠偏与全母线螺栓防漏装核验。',
      tag: '基准定位 · 模组防错 · 全步追溯',
      pain: '新能源电池模组单件价值高，母线排装反、极性错位或紧固件遗漏会带来严峻安全隐患。',
      solution: '多参考图基准定位抵消治具微偏，分区域核验每组母线排与螺栓状态并绑定周期追踪归档。',
      outcome: '每套模组完工自动沉淀完整视觉质检档案，异常当站拦停复核，降低高价值返工损失。',
    },
  ];

  const state = {
    manifest: JSON.parse(JSON.stringify(Releases.FALLBACK_MANIFEST)),
    platform: Releases.detectDefaultPlatform(),
    uiTabIndex: 0,
    stationIndex: 0,
    lastFocusedEl: null,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Toast ────────────────────────────────────────────────────────────────
  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }

  // ── Sliding Indicator ────────────────────────────────────────────────────
  function syncIndicator(container, indicator, activeBtn, immediate) {
    if (!container || !indicator || !activeBtn) return;
    if (getComputedStyle(indicator).display === 'none') return;
    const prevTransition = indicator.style.transition;
    if (immediate) indicator.style.transition = 'none';
    indicator.style.width = `${activeBtn.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    if (immediate) {
      indicator.getBoundingClientRect();
      indicator.style.transition = prevTransition || '';
    }
  }

  // ── Mobile Drawer ────────────────────────────────────────────────────────
  function initMobileMenu() {
    const toggle = $('#menu-toggle');
    const drawer = $('#mobile-drawer');
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '打开导航菜单');
      document.body.style.overflow = '';
    };

    toggle.addEventListener('click', () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      toggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
      toggle.setAttribute('aria-label', opening ? '关闭导航菜单' : '打开导航菜单');
      document.body.style.overflow = opening ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
    });
  }

  // ── Ambient Cinema Videos (Respect Reduced Motion + Offscreen Pause) ─────
  function initCinemaVideos() {
    const reduced = prefersReducedMotion();
    $$('[data-video-toggle]').forEach((btn) => {
      const vid = document.getElementById(btn.dataset.videoToggle || '');
      if (!vid) return;
      if (reduced) {
        vid.pause();
        btn.textContent = '播放';
        btn.setAttribute('aria-pressed', 'true');
      }
      btn.addEventListener('click', () => {
        if (vid.paused) {
          vid.play().catch(() => {});
          btn.textContent = '暂停';
          btn.setAttribute('aria-label', '暂停产线短片');
          btn.setAttribute('aria-pressed', 'false');
        } else {
          vid.pause();
          btn.textContent = '播放';
          btn.setAttribute('aria-label', '播放产线短片');
          btn.setAttribute('aria-pressed', 'true');
        }
      });
    });

    if (!reduced && 'IntersectionObserver' in window) {
      const vid = $('#panorama-video');
      if (vid) {
        const io = new IntersectionObserver(
          (entries) => {
            const btn = $('[data-video-toggle="panorama-video"]');
            if (btn && btn.getAttribute('aria-pressed') === 'true') return;
            if (entries[0] && entries[0].isIntersecting) {
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          },
          { threshold: 0.15 }
        );
        io.observe(vid);
      }
    }
  }

  // ── Real DigiSOP Software UI Showcase Switcher ───────────────────────────
  function setUiTab(index, immediate) {
    const clamped = Math.max(0, Math.min(UI_TABS.length - 1, index));
    state.uiTabIndex = clamped;
    const container = $('#ui-tabs');
    const indicator = $('#ui-indicator');
    let activeBtn = null;

    $$('#ui-tabs .line-tab').forEach((btn, i) => {
      const active = i === clamped;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) activeBtn = btn;
    });
    $$('.ui-shot').forEach((img, i) => {
      img.classList.toggle('is-active', i === clamped);
    });

    const info = UI_TABS[clamped];
    if (info) {
      const title = $('#ui-cap-title');
      const desc = $('#ui-cap-desc');
      if (title) title.textContent = info.title;
      if (desc) desc.textContent = info.desc;
    }

    syncIndicator(container, indicator, activeBtn, immediate);
  }

  function initUiShowcase() {
    $$('#ui-tabs .line-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        setUiTab(Number(btn.dataset.uiTab || 0), false);
      });
    });
    setUiTab(0, true);
  }

  // ── 6-Industry Cases Switcher ────────────────────────────────────────────
  function setStation(index, immediate) {
    const clamped = Math.max(0, Math.min(INDUSTRY_CASES.length - 1, index));
    state.stationIndex = clamped;
    const container = $('#station-tabs');
    const indicator = $('#station-indicator');
    let activeBtn = null;

    $$('#station-tabs .line-tab').forEach((btn, i) => {
      const active = i === clamped;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) activeBtn = btn;
    });
    $$('.station-img').forEach((el, i) => {
      const active = i === clamped;
      el.classList.toggle('is-active', active);
      if (el.tagName === 'VIDEO') {
        if (active && !prefersReducedMotion()) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      }
    });

    const info = INDUSTRY_CASES[clamped];
    if (info) {
      const hud = $('#case-hud-text');
      const lead = $('#station-lead');
      const tag = $('#station-tag');
      const pain = $('#case-pain');
      const solution = $('#case-solution');
      const outcome = $('#case-outcome');
      if (hud) hud.textContent = info.hud;
      if (lead) lead.textContent = info.lead;
      if (tag) tag.textContent = info.tag;
      if (pain) pain.textContent = info.pain;
      if (solution) solution.textContent = info.solution;
      if (outcome) outcome.textContent = info.outcome;
    }

    syncIndicator(container, indicator, activeBtn, immediate);
  }

  function initStations() {
    $$('#station-tabs .line-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        setStation(Number(btn.dataset.station || 0), false);
      });
    });
    setStation(0, true);
  }

  // ── Active Nav Link Sync ─────────────────────────────────────────────────
  function initNavHighlight() {
    const links = $$('.nav-links a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const sectionMap = new Map();
    links.forEach((a) => {
      const target = $(a.getAttribute('href'));
      if (target) sectionMap.set(target, a);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove('is-current'));
            const active = sectionMap.get(entry.target);
            if (active) active.classList.add('is-current');
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );
    sectionMap.forEach((_, sec) => io.observe(sec));
  }

  // ── Release / Download Center Renderer ───────────────────────────────────
  function getActivePlatform() {
    return state.manifest.platforms[state.platform] || state.manifest.platforms['macos-arm64'];
  }

  function getPrimaryAsset(p) {
    if (!p || !p.available) return null;
    if (p.bootstrapper && p.bootstrapper.url) return p.bootstrapper;
    if (p.files && p.files.length > 0) return p.files[0];
    return null;
  }

  function renderHeroCtaOnce() {
    const m = state.manifest;
    const defaultKey = Releases.detectDefaultPlatform();
    const p = m.platforms[defaultKey] || m.platforms['macos-arm64'];
    const primaryAsset = getPrimaryAsset(p);
    const heroBtn = $('#hero-primary-cta');
    const heroLink = $('#hero-platforms-link');

    if (heroBtn) {
      if (primaryAsset) {
        heroBtn.textContent = `下载 ${p.shortLabel}`;
        heroBtn.href = primaryAsset.url;
        heroBtn.setAttribute('download', primaryAsset.filename);
        heroBtn.dataset.directDownload = 'true';
        heroBtn.dataset.fileLabel = `${primaryAsset.filename}（${Releases.formatBytes(primaryAsset.size)}）`;
      } else {
        heroBtn.textContent = p.key.startsWith('windows') ? '获取 Windows 版' : `下载 ${p.shortLabel}`;
        heroBtn.href = '#download';
        heroBtn.removeAttribute('download');
        heroBtn.dataset.directDownload = 'false';
      }
    }
    if (heroLink) {
      heroLink.textContent = p.key.startsWith('windows') ? '其他平台与校验 ›' : 'Windows 版与校验 ›';
    }
  }

  function renderReleaseUI(immediateIndicator) {
    const m = state.manifest;
    const p = getActivePlatform();

    const heroKicker = $('#hero-kicker');
    if (heroKicker) heroKicker.textContent = `DigiSOP ${m.version.split('.').slice(0, 2).join('.')}`;

    const heroFoot = $('#hero-footnote');
    if (heroFoot) {
      heroFoot.textContent = `v${m.version} · macOS Apple Silicon / Windows x64 · 断网本地运行`;
    }

    const mobileMeta = $('#mobile-ver-meta');
    if (mobileMeta) mobileMeta.textContent = `v${m.version} · 断网本地运行`;

    const dlVer = $('#download-version');
    if (dlVer) dlVer.textContent = `v${m.version} · ${m.publishedAt} 官方签发`;

    renderHeroCtaOnce();

    const platContainer = $('#platform-tabs');
    const platIndicator = $('#platform-indicator');
    let activePlatBtn = null;
    $$('#platform-tabs .pill-tab').forEach((btn) => {
      const active = btn.dataset.platform === p.key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) activePlatBtn = btn;
    });
    syncIndicator(platContainer, platIndicator, activePlatBtn, immediateIndicator);

    const nameEl = $('#dl-plat-name');
    const metaEl = $('#dl-meta-pill');
    const archEl = $('#dl-arch');
    const sumEl = $('#dl-summary');
    const slicesEl = $('#dl-slices');
    const primaryBtn = $('#dl-primary-btn');
    const verifyBtn = $('#dl-verify-btn');
    const syncNote = $('#dl-sync-note');

    if (nameEl) nameEl.textContent = p.label;
    if (archEl) archEl.textContent = p.archNote;
    if (sumEl) sumEl.textContent = p.summary;

    const primaryAsset = getPrimaryAsset(p);

    if (metaEl) {
      if (p.available && p.bootstrapper) {
        const fullNote = p.totalSize > 0 ? ` · 完整离线包 ${Releases.formatBytes(p.totalSize)}` : '';
        metaEl.textContent = `v${p.version} · 安装器 ${Releases.formatBytes(p.bootstrapper.size)}${fullNote}`;
        metaEl.classList.remove('is-pending');
      } else if (p.available && p.totalSize > 0) {
        metaEl.textContent = `v${p.version} · ${Releases.formatBytes(p.totalSize)}`;
        metaEl.classList.remove('is-pending');
      } else {
        metaEl.textContent = `v${p.version} · 离线安装包`;
        metaEl.classList.add('is-pending');
      }
    }

    if (slicesEl) {
      if (p.available && p.files.length > 1) {
        slicesEl.hidden = false;
        slicesEl.innerHTML = p.files
          .map(
            (f) => `
            <div class="dl-slice-row">
              <span>${f.filename} (${Releases.formatBytes(f.size)})</span>
              <a href="${f.url}" download="${f.filename}">离线分卷</a>
            </div>`
          )
          .join('');
      } else {
        slicesEl.hidden = true;
        slicesEl.innerHTML = '';
      }
    }

    if (primaryBtn) {
      if (primaryAsset) {
        let btnLabel = `下载 ${p.shortLabel}`;
        if (p.bootstrapper) {
          btnLabel = `下载 ${p.shortLabel}安装器 (${Releases.formatBytes(p.bootstrapper.size)})`;
        } else if (p.kind === 'dmg') {
          btnLabel = `下载 ${p.shortLabel} (.dmg)`;
        } else {
          btnLabel = `下载 ${p.shortLabel} (.exe)`;
        }
        primaryBtn.textContent = btnLabel;
        primaryBtn.href = primaryAsset.url;
        primaryBtn.setAttribute('download', primaryAsset.filename);
        primaryBtn.removeAttribute('target');
        primaryBtn.removeAttribute('rel');
        primaryBtn.dataset.available = 'true';
        primaryBtn.dataset.fileLabel = `${primaryAsset.filename}（${Releases.formatBytes(primaryAsset.size)}）`;
      } else {
        primaryBtn.textContent = '前往 GitHub Releases 查看构建';
        primaryBtn.href = m.releasesUrl;
        primaryBtn.removeAttribute('download');
        primaryBtn.setAttribute('target', '_blank');
        primaryBtn.setAttribute('rel', 'noopener noreferrer');
        primaryBtn.dataset.available = 'false';
      }
    }

    if (verifyBtn) {
      verifyBtn.textContent = primaryAsset
        ? '查看 SHA-256 校验与离线说明 ›'
        : '查看离线部署与分卷说明 ›';
    }

    if (syncNote) {
      if (p.available && p.installerVersion && p.version && p.installerVersion !== p.version && p.patch) {
        syncNote.hidden = false;
        syncNote.textContent = `首次安装 v${p.installerVersion} 完整包后，应用内可一键热更至 v${p.version}（${Releases.formatBytes(p.patch.size)}）。`;
      } else if (!p.available) {
        syncNote.hidden = false;
        syncNote.textContent = 'Windows CPU 离线安装包随正式版本同步发布，当前可选 CUDA 版或在 Releases 查验构建。';
      } else {
        syncNote.hidden = true;
        syncNote.textContent = '';
      }
    }
  }

  function buildVerifyCommand(p) {
    const primaryAsset = getPrimaryAsset(p);
    if (!primaryAsset) return '';
    if (p.key.startsWith('windows')) {
      return `Get-FileHash -Algorithm SHA256 "${primaryAsset.filename}"`;
    }
    return `shasum -a 256 "${primaryAsset.filename}"`;
  }

  function buildOfflineChecklistText(p) {
    const m = state.manifest;
    const primaryAsset = getPrimaryAsset(p);
    const lines = [
      `DigiSOP 工业视觉合规检测平台 — 离线部署核对清单`,
      `==================================================`,
      `最新版本：v${p.version}（签发日期 ${m.publishedAt}）`,
      `目标平台：${p.label}（${p.archNote}）`,
      `官方发布仓库：https://github.com/${m.repo}/releases`,
      ``,
    ];
    if (primaryAsset) {
      if (p.bootstrapper) {
        lines.push(`【推荐 · 智能安装器（自动校验下载 / 支持导入 U 盘离线包）】`);
        lines.push(`- 文件名：${p.bootstrapper.filename}`);
        lines.push(`- 大小：${Releases.formatBytes(p.bootstrapper.size)} (${p.bootstrapper.size} bytes)`);
        if (p.bootstrapper.sha256) lines.push(`- SHA-256：${p.bootstrapper.sha256}`);
        lines.push(`- 下载地址：${p.bootstrapper.url}`);
        lines.push(``);
      }
      if (p.files.length) {
        lines.push(`【完整离线安装包清单（断网 U 盘部署请全部下载并置于同目录）】`);
        p.files.forEach((f) => {
          lines.push(`- 文件名：${f.filename}`);
          lines.push(`- 大小：${Releases.formatBytes(f.size)} (${f.size} bytes)`);
          if (f.sha256) lines.push(`- SHA-256：${f.sha256}`);
          lines.push(`- 下载地址：${f.url}`);
        });
      }
      lines.push(``);
      lines.push(`【校验命令】`);
      lines.push(buildVerifyCommand(p));
      if (p.patch) {
        lines.push(``);
        lines.push(`【同运行时增量热更新补丁（v${p.patch.version || p.version}）】`);
        lines.push(`- ${p.patch.filename} (${Releases.formatBytes(p.patch.size)})`);
        if (p.patch.sha256) lines.push(`- SHA-256：${p.patch.sha256}`);
        lines.push(`- 下载地址：${p.patch.url}`);
      }
    } else {
      lines.push(`【构建状态】`);
      lines.push(`当前 v${p.version} 尚未上架 ${p.label} 安装包，请前往 Releases 页面核查最新构建。`);
    }
    lines.push(``);
    lines.push(`【断网产线装机步骤】`);
    p.prereqs.forEach((item, i) => lines.push(`${i + 1}. ${item}`));
    lines.push(`${p.prereqs.length + 1}. 安装后打开客户端获取本机硬件指纹，导入厂商签发的 Ed25519 离线授权证书即可脱离公网运行。`);
    return lines.join('\n');
  }

  // ── Verification Modal ───────────────────────────────────────────────────
  let copyResetTimer = null;
  function renderModalContent() {
    const p = getActivePlatform();
    const m = state.manifest;
    const primaryAsset = getPrimaryAsset(p);
    const kicker = $('#modal-kicker');
    const title = $('#modal-title');
    const body = $('#modal-body');
    const copyBtn = $('#modal-copy-cmd');

    if (kicker) {
      const badgeText = primaryAsset ? 'Ed25519 官方签发' : '离线前置说明';
      kicker.innerHTML = `<span>v${p.version}</span><span>${p.label}</span><span>${badgeText}</span>`;
    }
    if (title) {
      title.textContent = primaryAsset ? `${p.label} 校验与离线说明` : `${p.label} 离线部署说明`;
    }

    let html = '';
    if (primaryAsset) {
      html += `
        <div class="modal-kv">
          <span class="modal-label">${p.bootstrapper ? '智能安装器与体积' : '安装包文件与体积'}</span>
          <div class="modal-code">${primaryAsset.filename}（${Releases.formatBytes(primaryAsset.size)}）</div>
        </div>
        <div class="modal-kv">
          <span class="modal-label">SHA-256 完整指纹</span>
          <div class="modal-code modal-code-hash">${primaryAsset.sha256 || '请在 GitHub Releases 页面核对对应构建摘要'}</div>
        </div>
        <div class="modal-kv">
          <span class="modal-label">本机终端校验命令</span>
          <div class="modal-code">${buildVerifyCommand(p)}</div>
        </div>
      `;
      if (p.patch) {
        html += `
          <div class="modal-patch-row">
            <span>增量补丁（v${p.patch.version || p.version}）：${p.patch.filename}（${Releases.formatBytes(p.patch.size)}）</span>
            <a href="${p.patch.url}" download="${p.patch.filename}">下载补丁</a>
          </div>
        `;
      }
    } else {
      html += `
        <div class="modal-kv">
          <span class="modal-label">发布同步状态</span>
          <div class="modal-code">当前版本已上架 macOS Apple Silicon 与 Windows CUDA 安装包，${p.label} 将随后续构建发布至 ${m.repo}。</div>
        </div>
      `;
    }

    html += `
      <div class="modal-kv">
        <span class="modal-label">离线部署要点</span>
        <ul class="modal-list">
          ${p.prereqs.map((line) => `<li>${line}</li>`).join('')}
        </ul>
      </div>
    `;

    if (body) body.innerHTML = html;

    if (copyBtn) {
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyBtn.classList.remove('btn-pill-confirmed');
      if (primaryAsset) {
        copyBtn.textContent = '复制校验命令';
        copyBtn.dataset.mode = 'copy';
      } else {
        copyBtn.textContent = '打开 GitHub Releases';
        copyBtn.dataset.mode = 'releases';
      }
    }
  }

  function openVerifyModal() {
    const modal = $('#verify-modal');
    if (!modal) return;
    state.lastFocusedEl = document.activeElement;
    renderModalContent();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeVerifyModal() {
    const modal = $('#verify-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  function initDownloadsAndModal() {
    $$('#platform-tabs .pill-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.platform = btn.dataset.platform || 'macos-arm64';
        renderReleaseUI(false);
      });
    });

    const heroBtn = $('#hero-primary-cta');
    if (heroBtn) {
      heroBtn.addEventListener('click', () => {
        if (heroBtn.dataset.directDownload === 'true' && heroBtn.dataset.fileLabel) {
          showToast(`已开始下载 ${heroBtn.dataset.fileLabel}`);
        }
      });
    }

    const heroPlatformsLink = $('#hero-platforms-link');
    if (heroPlatformsLink) {
      heroPlatformsLink.addEventListener('click', () => {
        if (Releases.detectDefaultPlatform() === 'macos-arm64') {
          state.platform = 'windows-x64-cuda';
        } else {
          state.platform = 'macos-arm64';
        }
        renderReleaseUI(false);
      });
    }

    const dlBtn = $('#dl-primary-btn');
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        if (dlBtn.dataset.available === 'true' && dlBtn.dataset.fileLabel) {
          showToast(`已开始下载 ${dlBtn.dataset.fileLabel}`);
        }
      });
    }

    const dlVerify = $('#dl-verify-btn');
    if (dlVerify) dlVerify.addEventListener('click', openVerifyModal);

    const footerVerify = $('#footer-verify-btn');
    if (footerVerify) footerVerify.addEventListener('click', openVerifyModal);

    const closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeVerifyModal);

    const backdrop = $('#verify-modal');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeVerifyModal();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeVerifyModal();
    });

    const copyBtn = $('#modal-copy-cmd');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        if (copyBtn.dataset.mode === 'releases') {
          window.open(state.manifest.releasesUrl, '_blank', 'noopener,noreferrer');
          return;
        }
        const cmd = buildVerifyCommand(getActivePlatform());
        if (!cmd) return;
        const ok = await copyText(cmd);
        if (ok) {
          copyBtn.textContent = '已复制校验命令 ✓';
          copyBtn.classList.add('btn-pill-confirmed');
          if (copyResetTimer) clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(() => {
            copyBtn.classList.remove('btn-pill-confirmed');
            if (copyBtn.dataset.mode === 'copy') copyBtn.textContent = '复制校验命令';
          }, 2200);
        } else {
          showToast('复制失败，请手动选中命令复制');
        }
      });
    }

    const exportBtn = $('#modal-export-txt');
    if (exportBtn) {
      let exportResetTimer = null;
      exportBtn.addEventListener('click', () => {
        const p = getActivePlatform();
        const content = buildOfflineChecklistText(p);
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `DigiSOP-v${p.version}-${p.key}-离线部署清单.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        exportBtn.textContent = '已导出 .txt 清单 ✓';
        if (exportResetTimer) clearTimeout(exportResetTimer);
        exportResetTimer = setTimeout(() => {
          exportBtn.textContent = '导出 U 盘装机清单 (.txt)';
        }, 2200);
      });
    }

    renderReleaseUI(true);
    Releases.fetchLatestManifest(4500).then((fresh) => {
      state.manifest = fresh;
      renderReleaseUI(true);
    });
  }

  // ── Smooth Anchor Navigation ─────────────────────────────────────────────
  function initSmoothAnchors() {
    const reduced = prefersReducedMotion();
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (link.dataset.directDownload === 'true') return;
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = $(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  // ── GSAP + ScrollTrigger Motion Choreography ─────────────────────────────
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-copy > *', {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('#hero-photo', {
        scale: 1.045,
        duration: 0.58,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      const lines = $$('[data-illuminate]');
      lines.forEach((line, idx) => {
        gsap.fromTo(
          line,
          { opacity: idx === 0 ? 0.86 : 0.68 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: line,
              start: 'top 88%',
              end: 'top 62%',
              scrub: 0.3,
            },
          }
        );
      });

      $$('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal]');
        if (!items.length) return;
        gsap.from(items, {
          y: 16,
          duration: 0.56,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: group, start: 'top 84%', once: true },
        });
      });

      gsap.from('.pillar-stack [data-reveal]', {
        y: 16,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.pillar-stack', start: 'top 82%', once: true },
      });

      gsap.from('.download-icon', {
        y: 14,
        scale: 0.95,
        duration: 0.64,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.download', start: 'top 82%', once: true },
      });
    });

    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
      });
      heroTl.to('.hero-copy', { y: -28, scale: 0.96, ease: 'none' }, 0);
      heroTl.to('#hero-photo', { scale: 1.16, y: -16, ease: 'none' }, 0);
    });
  }

  // ── Resize & Fonts Resync ────────────────────────────────────────────────
  function initResizeSync() {
    const resync = () => {
      setUiTab(state.uiTabIndex, true);
      setStation(state.stationIndex, true);
      renderReleaseUI(true);
    };
    window.addEventListener('resize', resync, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(resync);
    }
  }

  // ── Boot ─────────────────────────────────────────────────────────────────
  initMobileMenu();
  initSmoothAnchors();
  initCinemaVideos();
  if (typeof window.initDigiSOPWorkbench === 'function') {
    window.initDigiSOPWorkbench();
  }
  initUiShowcase();
  initStations();
  initNavHighlight();
  initDownloadsAndModal();
  initMotion();
  initResizeSync();
})();
