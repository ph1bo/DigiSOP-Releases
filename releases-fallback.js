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
    "version": "2.0.5",
    "tag": "v2.0.5",
    "publishedAt": "2026-12-19",
    "notes": "支持最多 10 个工位并发检测，可查看全线异常和班次计件，低帧率时会提示。单工位保留工序进度、本件证据、周期记录与统计。素材库新增视频裁剪和文件导出。",
    "source": "embedded",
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
        "version": "2.0.5",
        "tag": "v2.0.5",
        "installerVersion": "2.0.5",
        "installerTag": "v2.0.5",
        "bootstrapper": null,
        "files": [
          {
            "filename": "DigiSOP-2.0.5-macOS-arm64.dmg",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-macOS-arm64.dmg",
            "size": 418107548,
            "sha256": "4a7132a9d2d43806614fb539601604301319071ac1fa129bfa6c7dc23c4b9d7d"
          }
        ],
        "totalSize": 418107548,
        "patch": {
          "filename": "DigiSOP-2.0.5-macos-arm64-patch.zip",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-macos-arm64-patch.zip",
          "size": 8778203,
          "sha256": "942df69b7ecb04125da54d281f9a18f80cf7c207e0fba47b37ab98d7174daf57",
          "version": "2.0.5",
          "tag": "v2.0.5"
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
        "version": "2.0.5",
        "tag": "v2.0.5",
        "installerVersion": "2.0.5",
        "installerTag": "v2.0.5",
        "bootstrapper": {
          "filename": "DigiSOP-2.0.5-Windows-x64-CUDA-Installer.exe",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-Windows-x64-CUDA-Installer.exe",
          "size": 2239492,
          "sha256": "686ea7f16f93c4a2bce4a829003c8362658ac325d928c28550dfe385d2a05f72"
        },
        "files": [
          {
            "filename": "DigiSOP-2.0.5-Windows-x64-CUDA-Setup.exe",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-Windows-x64-CUDA-Setup.exe",
            "size": 2624284,
            "sha256": "7eb7cf429cfb3ce15a32f8b3a21964c5554958a5520497eb6883cb9ac3f08de7"
          },
          {
            "filename": "DigiSOP-2.0.5-Windows-x64-CUDA-Setup-1.bin",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-Windows-x64-CUDA-Setup-1.bin",
            "size": 1497375488,
            "sha256": "f9d00c5c7fc180d789ca0094f6c7a50c8c14cbcc7bd90cf3b158119dec030609"
          },
          {
            "filename": "DigiSOP-2.0.5-Windows-x64-CUDA-Setup-2.bin",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-Windows-x64-CUDA-Setup-2.bin",
            "size": 1500000000,
            "sha256": "a35349d805dc25685bed1c1f23b5033074da27ee27c2f9f375c07cd35c93f914"
          },
          {
            "filename": "DigiSOP-2.0.5-Windows-x64-CUDA-Setup-3.bin",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-Windows-x64-CUDA-Setup-3.bin",
            "size": 196286211,
            "sha256": "1ef780a37319228cd060959179ae5d5a6336d9bda0f45daee13eefb98aececd3"
          }
        ],
        "totalSize": 3196285983,
        "patch": {
          "filename": "DigiSOP-2.0.5-windows-x64-cuda-patch.zip",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-windows-x64-cuda-patch.zip",
          "size": 8682930,
          "sha256": "ef60459135e42cb32337377399cf563bf3d5f35cbe98c23bb7bd7e872fa7cc3a",
          "version": "2.0.5",
          "tag": "v2.0.5"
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
        "version": "2.0.5",
        "tag": "v2.0.5",
        "installerVersion": "2.0.5",
        "installerTag": "v2.0.5",
        "bootstrapper": null,
        "files": [
          {
            "filename": "DigiSOP-2.0.5-Windows-x64-CPU-Setup.exe",
            "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-Windows-x64-CPU-Setup.exe",
            "size": 701822422,
            "sha256": "b40b475d6b1b3387a0c6c4f11026ade3cf0eb1cd20bc73811f8aaf07d01205fd"
          }
        ],
        "totalSize": 701822422,
        "patch": {
          "filename": "DigiSOP-2.0.5-windows-x64-cpu-patch.zip",
          "url": "https://github.com/ph1bo/DigiSOP-Releases/releases/download/v2.0.5/DigiSOP-2.0.5-windows-x64-cpu-patch.zip",
          "size": 8682926,
          "sha256": "b631cec9dbe96b4cd2ec5ce700afcd2db422cae10997123bf73279947c68ace8",
          "version": "2.0.5",
          "tag": "v2.0.5"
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
