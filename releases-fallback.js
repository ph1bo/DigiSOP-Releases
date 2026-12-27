/**
 * DigiSOP Official Release Manifest & Zero-Rate-Limit Loader
 * Source repository: ph1bo/DigiSOP-Releases
 *
 * Resolution priority:
 * 1. Same-origin `./releases.json` (generated from actual verified GitHub Releases assets
 *    on every website deploy & client release — zero CORS, zero 403 rate limits, zero 404 links).
 * 2. Embedded verified snapshot fallback (for offline / file:// preview).
 */
(function (global) {
  'use strict';

  const RELEASE_REPO = 'ph1bo/DigiSOP-Releases';
  const RELEASES_PAGE = `https://github.com/${RELEASE_REPO}/releases`;
  const SAME_ORIGIN_RELEASES_URL = './releases.json';

  const FALLBACK_MANIFEST = {
    "schema": 2,
    "repo": "ph1bo/DigiSOP-Releases",
    "releasesUrl": "https://github.com/ph1bo/DigiSOP-Releases/releases",
    "version": "2.1.1.1122",
    "tag": "v2.1.1.1122",
    "publishedAt": "2026-12-27",
    "notes": "DigiSOP v2.1.1.1122：修复多工位实时预览在持续高负载下的解码饥饿冻帧与静默过期问题（新增 2s 画面延迟 / 5s 预览中断提示与自动重连）；拆分检测缓存溢出、真实 RTSP 重连、时钟碰撞与观察中断统计口径，避免溢出丢帧冒充重连；修复 NVDEC PTS 归零/大倒退拒帧及 time_base 只读兼容性并补齐诊断日志。",
    "source": "same-origin-releases",
    "syncError": false,
    "platforms": {
      "macos-arm64": {
        "key": "macos-arm64",
        "label": "macOS Apple Silicon",
        "shortLabel": "macOS 版",
        "archNote": "macOS 14+ · M1 / M2 / M3 / M4 原生",
        "summary": "内置海康 MVS 运行框架与 iPhone 连续互通相机支持，拖入「应用程序」即可运行。",
        "kind": "dmg",
        "prereqs": [
          "适用于 Apple Silicon（arm64）芯片 Mac，系统版本 macOS 14 及以上。",
          "海康 USB3 相机免单独装 MVS，授权证书仅限本机离线校验。"
        ],
        "available": true,
        "version": "2.1.1.1122",
        "tag": "v2.1.1.1122",
        "installerVersion": "2.1.1.1115",
        "installerTag": "v2.1.1.1115",
        "bootstrapper": null,
        "files": [
          {
            "filename": "DigiSOP-2.1.1.1115-macOS-arm64.dmg",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1115/DigiSOP-2.1.1.1115-macOS-arm64.dmg",
            "size": 421934287,
            "sha256": "9663aa15bde2b5392a261f7298cdf2fd588363fa1b75fd998def4add1ee7920c"
          }
        ],
        "totalSize": 421934287,
        "patch": {
          "filename": "DigiSOP-2.1.1.1122-macos-arm64-patch.zip",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1122/DigiSOP-2.1.1.1122-macos-arm64-patch.zip",
          "size": 11043604,
          "sha256": "952e496eec9042928931ba63b6ae1a11665bb6efdc08ce9f16785261a82234a4",
          "version": "2.1.1.1122",
          "tag": "v2.1.1.1122"
        }
      },
      "windows-x64-cuda": {
        "key": "windows-x64-cuda",
        "label": "Windows CUDA",
        "shortLabel": "Windows CUDA 版",
        "archNote": "Windows 10 2004+ / 11 64 位 · NVIDIA GPU 加速",
        "summary": "下载约 2 MB 智能安装器双击即可自动校验安装，也支持完整离线包 U 盘导入断网工控机。",
        "kind": "inno_setup",
        "prereqs": [
          "推荐直接下载智能安装器（约 2 MB），支持自动下载、SHA-256 校验、断点续传与 U 盘离线包直装。",
          "离线安装包内置 VC++ 2015–2022、WebView2 与海康 MVS 运行库，按 ≤ 1.5 GiB 分卷（.exe + .bin）置于同目录安装。"
        ],
        "available": true,
        "version": "2.1.1.1122",
        "tag": "v2.1.1.1122",
        "installerVersion": "2.1.1.1113",
        "installerTag": "v2.1.1.1113",
        "bootstrapper": {
          "filename": "DigiSOP-2.1.1.1113-Windows-x64-CUDA-Installer.exe",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1113/DigiSOP-2.1.1.1113-Windows-x64-CUDA-Installer.exe",
          "size": 2245253,
          "sha256": "e1a3b750ac0d93a0feecef5670d978f5ea6e445ba91901de174f0db01dda6c9f"
        },
        "files": [
          {
            "filename": "DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup.exe",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1113/DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup.exe",
            "size": 2668490,
            "sha256": "d4c9d97c32e994e830e16d34e51b63125c23a7d7f4241d8b6384fa652b98c404"
          },
          {
            "filename": "DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-1.bin",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1113/DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-1.bin",
            "size": 1497331456,
            "sha256": "97a8ece961319256cfdcb26a5dd697cdf2105ffb88c3440ce27812b22b12a07d"
          },
          {
            "filename": "DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-2.bin",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1113/DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-2.bin",
            "size": 1500000000,
            "sha256": "845e7f8ad32d3548e33e782e29f5f0d5d3766873b291fe50aa94ff0b7b376885"
          },
          {
            "filename": "DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-3.bin",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1113/DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-3.bin",
            "size": 1500000000,
            "sha256": "e80c57c938f996aebbad50aadd1b77e9de5d0d3722c93ae9b7ac88549babb848"
          },
          {
            "filename": "DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-4.bin",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1113/DigiSOP-2.1.1.1113-Windows-x64-CUDA-Setup-4.bin",
            "size": 814845053,
            "sha256": "a7d95b4c2e475be8c34ac57a3f5df28cb1132e608a72de5d1c078ee02256fb8e"
          }
        ],
        "totalSize": 5314844999,
        "patch": {
          "filename": "DigiSOP-2.1.1.1122-windows-x64-cuda-patch.zip",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1122/DigiSOP-2.1.1.1122-windows-x64-cuda-patch.zip",
          "size": 10983202,
          "sha256": "dfdfb16c219e140e557b99040cb36591382d072fb01ef9c8f7b64d217f9c4036",
          "version": "2.1.1.1122",
          "tag": "v2.1.1.1122"
        }
      },
      "windows-x64-cpu": {
        "key": "windows-x64-cpu",
        "label": "Windows CPU",
        "shortLabel": "Windows CPU 版",
        "archNote": "Windows 10 2004+ / 11 64 位 · 无需独立显卡",
        "summary": "适用于无独立显卡的工控主机或评估笔记本，离线安装程序部署轻量直接。",
        "kind": "inno_setup",
        "prereqs": [
          "无需 NVIDIA 独立显卡，适合基础工位与快速离线试跑验证。",
          "支持安装后通过 Ed25519 离线证书激活，全流程无需连接互联网。"
        ],
        "available": true,
        "version": "2.1.1.1122",
        "tag": "v2.1.1.1122",
        "installerVersion": "2.1.1.1113",
        "installerTag": "v2.1.1.1113",
        "bootstrapper": null,
        "files": [
          {
            "filename": "DigiSOP-2.1.1.1113-Windows-x64-CPU-Setup.exe",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1113/DigiSOP-2.1.1.1113-Windows-x64-CPU-Setup.exe",
            "size": 703421070,
            "sha256": "baa4a2c7e7463276eadec9982d5f1edab80404bdab74966f335114f9961d4c96"
          }
        ],
        "totalSize": 703421070,
        "patch": {
          "filename": "DigiSOP-2.1.1.1122-windows-x64-cpu-patch.zip",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.1.1.1122/DigiSOP-2.1.1.1122-windows-x64-cpu-patch.zip",
          "size": 10983210,
          "sha256": "7a3f4bf98311f794d0a63540a855ba567a82dd9a321da41dbe9b9174bb060c1b",
          "version": "2.1.1.1122",
          "tag": "v2.1.1.1122"
        }
      }
    }
  };

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '';
    if (bytes >= 1024 * 1024 * 1024) {
      return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function cloneFallback() {
    return JSON.parse(JSON.stringify(FALLBACK_MANIFEST));
  }

  async function fetchLatestManifest(timeoutMs) {
    if (typeof location !== 'undefined' && location.protocol !== 'file:') {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), timeoutMs || 4000) : null;
      try {
        const res = await fetch(SAME_ORIGIN_RELEASES_URL, {
          cache: 'no-cache',
          signal: controller ? controller.signal : undefined,
        });
        if (res.ok) {
          const doc = await res.json();
          if (doc && doc.platforms && doc.version) {
            return doc;
          }
        }
      } catch (_) {
        // Fallback smoothly to embedded snapshot
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    return cloneFallback();
  }

  function detectDefaultPlatform() {
    const ua = (navigator.userAgent || '').toLowerCase();
    const plat = (navigator.platform || '').toLowerCase();
    if (ua.includes('windows') || plat.includes('win')) {
      return 'windows-x64-cuda';
    }
    return 'macos-arm64';
  }

  global.DigiSOPReleases = {
    FALLBACK_MANIFEST,
    formatBytes,
    fetchLatestManifest,
    detectDefaultPlatform,
  };
})(window);
