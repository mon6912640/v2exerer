// ==UserScript==
// @name         v2exerer
// @namespace    https://github.com/local/v2exerer
// @homepageURL  https://github.com/mon6912640/v2exerer
// @homepage     https://github.com/mon6912640/v2exerer
// @version      0.7.11
// @description  V2EX 跟帖阅读增强：紧凑排版、楼中楼、折叠与筛选、引用预览、新回复位置、按需加载全部回复、提醒精确跳转
// @author       mon6912640
// @icon         data:image/png;base64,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
// @license      MIT
// @match        https://www.v2ex.com/t/*
// @match        https://v2ex.com/t/*
// @match        https://www.v2ex.com/notifications*
// @match        https://v2ex.com/notifications*
// @run-at       document-idle
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// ==/UserScript==

(function () {
  'use strict';

  const SCRIPT_ID = 'v2exerer';
  const SETTINGS_KEY = 'v2exerer:settings:v1';
  const STATE_PREFIX = 'v2exerer:state:v1:';
  const topicMatch = location.pathname.match(/^\/t\/(\d+)/);
  if (!topicMatch) {
    if (location.pathname.startsWith('/notifications')) {
      enhanceNotificationsPage().catch(err => console.error('[v2exerer] 通知跳转核对初始化失败:', err));
    }
    return;
  }

  const topicId = topicMatch[1];
  const defaults = {
    density: 'compact',
    foldLong: true,
    hoverPreview: true,
    savePosition: true,
    inlineContext: true,
    viewMode: 'flat',
  };
  let settings = { ...defaults };
  let replyBox = null;
  let toolbar = null;
  let userPanel = null;
  let settingsPanel = null;
  let newMarker = null;
  let preview = null;
  let previewTimer = null;
  let hidePreviewTimer = null;
  let activePreviewAnchor = null;
  let onlyOP = false;
  let selectedUsers = new Set();
  let conversationMode = false;
  let conversationTree = null;
  let renderingTree = false;
  let relatedGroups = [];
  let relatedGroupByReply = new WeakMap();
  let relatedPanel = null;
  let relatedPanelBody = null;
  let relatedPanelTitle = null;
  let relatedPanelPairSelect = null;
  let relatedPanelState = null;
  let strictTreeMode = false;
  let strictTreeContainer = null;
  let collapsedStrictNodes = new WeakSet();
  let strictTreeStats = { total: 0, linked: 0, roots: 0, maxDepth: 0 };
  let loadingAll = false;
  let loadAbort = null;
  let themeRefreshTimer = null;
  let themeCheckTimer = null;
  let lastThemeSignature = '';
  let initialReadId = 0;
  let resumeFloor = 0;
  let initialState = {};
  const metaCache = new WeakMap();
  const expandedReplies = new WeakSet();
  const collapsedThreads = new WeakSet();
  const positionHistory = [];
  const loadedPages = new Set();

  const css = `
    :root {
      --v2x-border: rgba(128, 140, 150, .28);
      --v2x-soft: rgba(128, 140, 150, .11);
      --v2x-accent: #6ba4d9;
      --v2x-bg: #222e38;
      --v2x-fg: #d8dee4;
      --v2x-context-bg: #edf4fb;
      --v2x-context-hover: #e2eefb;
      --v2x-context-soft-bg: #f0f2f4;
      --v2x-context-kind: #216ba6;
    }
    :root[data-v2x-theme='dark'] .v2x-toolbar,
    :root[data-v2x-theme='dark'] .v2x-popover,
    :root[data-v2x-theme='dark'] .v2x-context,
    :root[data-v2x-theme='dark'] #v2x-preview { color-scheme: dark; }
    :root[data-v2x-theme='light'] .v2x-toolbar,
    :root[data-v2x-theme='light'] .v2x-popover,
    :root[data-v2x-theme='light'] .v2x-context,
    :root[data-v2x-theme='light'] #v2x-preview { color-scheme: light; }
    :root[data-v2x-theme='dark'] {
      --v2x-context-bg: rgba(55, 94, 128, .34);
      --v2x-context-hover: rgba(65, 110, 150, .44);
      --v2x-context-soft-bg: rgba(105, 118, 130, .2);
      --v2x-context-kind: #a6d7ff;
    }
    .v2x-toolbar, .v2x-popover {
      box-sizing: border-box;
      font: 13px/1.45 system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
      color: var(--v2x-fg);
    }
    .v2x-toolbar {
      position: sticky;
      top: 6px;
      z-index: 80;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0 8px;
      padding: 7px 9px;
      border: 1px solid var(--v2x-border);
      border-radius: 6px;
      background: var(--v2x-bg);
      box-shadow: 0 3px 14px rgba(0, 0, 0, .16);
    }
    .v2x-brand { font-weight: 700; margin-right: 4px; white-space: nowrap; color: var(--v2x-accent); }
    .v2x-spacer { flex: 1; min-width: 4px; }
    .v2x-sep { width: 1px; height: 20px; background: var(--v2x-border); margin: 0 2px; }
    .v2x-btn, .v2x-density-btn {
      appearance: none;
      border: 1px solid var(--v2x-border);
      border-radius: 4px;
      background: transparent;
      color: var(--v2x-fg);
      padding: 4px 8px;
      cursor: pointer;
      font: inherit;
      line-height: 1.25;
      white-space: nowrap;
    }
    .v2x-btn:hover, .v2x-density-btn:hover { background: var(--v2x-soft); }
    .v2x-btn:disabled { opacity: .55; cursor: default; }
    .v2x-btn.v2x-active, .v2x-density-btn.v2x-active {
      background: rgba(107, 164, 217, .20);
      border-color: rgba(107, 164, 217, .55);
      color: var(--v2x-fg);
    }
    .v2x-count { font-size: 12px; opacity: .76; white-space: nowrap; }
    .v2x-popover {
      border: 1px solid var(--v2x-border);
      border-radius: 6px;
      background: var(--v2x-bg);
      margin: 0 0 8px;
      padding: 9px 11px;
      box-shadow: 0 4px 18px rgba(0, 0, 0, .18);
    }
    .v2x-user-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 5px 12px;
      max-height: 210px;
      overflow: auto;
      margin-top: 7px;
    }
    .v2x-check { display: flex; align-items: center; gap: 6px; cursor: pointer; overflow-wrap: anywhere; }
    .v2x-panel-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; }
    .v2x-note { opacity: .68; font-size: 12px; }
    .v2x-density-comfortable .v2x-reply > table td { padding-top: 15px !important; padding-bottom: 15px !important; }
    .v2x-density-compact .v2x-reply > table td { padding-top: 9px !important; padding-bottom: 9px !important; }
    .v2x-reply { position: relative; transition: background-color .5s ease, box-shadow .5s ease; }
    /* 单张卡片自带实底保证文字清晰；外层容器与卡片间隙保持透明，透出页面背景 */
    .v2x-clone { background-color: var(--v2x-bg) !important; }
    .v2x-reply .avatar { width: 38px !important; height: 38px !important; border-radius: 4px; }
    .v2x-density-compact .v2x-reply .reply_content { margin-top: 5px; line-height: 1.62; }
    .v2x-reply .reply_content { overflow-wrap: anywhere; }
    .v2x-op-badge {
      display: inline-block;
      margin-left: 5px;
      padding: 0 4px;
      border-radius: 3px;
      font-size: 11px;
      line-height: 17px;
      vertical-align: 1px;
      color: #b8d9f6;
      background: rgba(80, 145, 205, .24);
    }
    .v2x-fold-btn {
      appearance: none;
      border: 0;
      padding: 2px 5px;
      margin-right: 6px;
      border-radius: 3px;
      background: var(--v2x-soft);
      color: inherit;
      opacity: .78;
      cursor: pointer;
      font-size: 12px;
    }
    .v2x-fold-btn:hover { opacity: 1; }
    .v2x-folded-content { max-height: 255px; overflow: hidden; position: relative; }
    .v2x-folded-content::after {
      content: "";
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 42px;
      pointer-events: none;
      background: linear-gradient(transparent, var(--v2x-bg));
    }
    .v2x-reply img:not([width='18']):not([height='18']) {
      max-height: 420px;
      max-width: 100%;
      object-fit: contain;
      cursor: zoom-in;
    }
    .v2x-reply img.v2x-img-full { max-height: none !important; }
    .v2x-code-wrap { position: relative; }
    .v2x-code-copy {
      position: absolute;
      top: 5px; right: 6px;
      z-index: 2;
      border: 1px solid var(--v2x-border);
      border-radius: 3px;
      background: var(--v2x-bg);
      color: var(--v2x-fg);
      padding: 2px 6px;
      font-size: 11px;
      opacity: .72;
      cursor: pointer;
    }
    .v2x-code-wrap:hover .v2x-code-copy { opacity: 1; }
    .v2x-ref, a.v2x-mention {
      border-bottom: 1px dotted rgba(107, 164, 217, .7);
    }
    .v2x-context-chip {
      display: inline-block;
      margin: 5px 5px 0 0;
      padding: 1px 6px;
      border-radius: 3px;
      background: var(--v2x-soft);
      font-size: 12px;
      text-decoration: none !important;
    }
    .v2x-new-marker {
      padding: 7px 14px;
      border-left: 3px solid #65b981;
      background: rgba(101, 185, 129, .12);
      color: inherit;
      font-size: 12px;
    }
    .v2x-page-marker {
      padding: 6px 14px;
      border-top: 1px dashed var(--v2x-border);
      border-bottom: 1px dashed var(--v2x-border);
      text-align: center;
      font-size: 12px;
      opacity: .72;
    }
    .v2x-flash { animation: v2x-flash 2.2s ease-out; }
    @keyframes v2x-flash {
      0%, 35% { box-shadow: 0 0 0 2px rgba(79, 195, 247, .95), 0 0 20px rgba(79, 195, 247, .6); }
      65% { box-shadow: 0 0 0 2px rgba(79, 195, 247, .7), 0 0 14px rgba(79, 195, 247, .35); }
      100% { box-shadow: 0 0 0 2px rgba(79, 195, 247, 0), 0 0 14px rgba(79, 195, 247, 0); }
    }
    #v2x-preview {
      position: fixed;
      z-index: 2147483000;
      width: min(410px, calc(100vw - 24px));
      max-height: min(390px, calc(100vh - 24px));
      overflow: auto;
      padding: 11px 12px;
      border: 1px solid var(--v2x-border);
      border-radius: 7px;
      background: var(--v2x-bg);
      color: var(--v2x-fg);
      box-shadow: 0 10px 34px rgba(0, 0, 0, .38);
      font: 13px/1.55 system-ui, -apple-system, "Segoe UI", "PingFang SC", sans-serif;
    }
    #v2x-preview[hidden] { display: none; }
    .v2x-preview-head { display: flex; align-items: baseline; gap: 7px; flex-wrap: wrap; margin-bottom: 6px; }
    .v2x-preview-head strong { color: var(--v2x-accent); }
    .v2x-preview-meta { font-size: 12px; opacity: .7; }
    .v2x-preview-body { white-space: pre-wrap; overflow-wrap: anywhere; }
    .v2x-preview-actions { display: flex; gap: 7px; margin-top: 9px; flex-wrap: wrap; }
    #v2x-status { font-size: 12px; opacity: .8; }
    .v2x-context {
      box-sizing: border-box;
      margin: 5px 0 7px;
      padding: 7px 10px 7px 11px;
      border: 1px solid rgba(107, 164, 217, .24);
      border-left: 3px solid #79b9ee;
      border-radius: 4px;
      background: var(--v2x-context-bg);
      color: var(--v2x-fg) !important;
      cursor: pointer;
      font-size: 12.5px;
      line-height: 1.55;
    }
    .v2x-context:hover { background: var(--v2x-context-hover); }
    .v2x-context[data-exact='false'] { border-left-style: dashed; border-left-color: rgba(150, 180, 210, .8); background: var(--v2x-context-soft-bg); }
    .v2x-context-head { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; color: var(--v2x-fg) !important; }
    .v2x-context-kind { color: var(--v2x-context-kind) !important; font-weight: 600; }
    .v2x-context[data-exact='false'] .v2x-context-kind { color: var(--v2x-fg) !important; opacity: 1; font-weight: 600; }
    .v2x-context-floor { padding: 0 5px; border-radius: 3px; background: rgba(150, 180, 210, .2); color: var(--v2x-fg) !important; font-size: 11px; opacity: 1; }
    .v2x-context-action { margin-left: auto; opacity: 1; font-size: 12px; color: var(--v2x-fg) !important; }
    .v2x-context-excerpt {
      margin-top: 3px;
      color: var(--v2x-fg) !important;
      opacity: 1;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .v2x-conversation-tree { margin: 8px 0 16px; background: transparent; }
    .v2x-tree-summary {
      margin: 0 0 8px;
      padding: 7px 11px;
      border: 1px solid var(--v2x-border);
      border-radius: 5px;
      font-size: 12px;
      background: var(--v2x-bg);
    }
    .v2x-thread {
      margin: 0 0 10px;
      border: 0;
      border-radius: 0;
      background: transparent;
    }
    .v2x-children {
      margin-left: 38px;
      padding: 2px 0 2px 10px;
      border-left: 2px solid rgba(107, 164, 217, .45);
      background: transparent;
    }
    .v2x-thread-toggle {
      appearance: none;
      width: calc(100% - 20px);
      margin: 5px 10px 3px;
      padding: 4px 7px;
      border: 0;
      border-radius: 4px;
      background: var(--v2x-soft);
      color: var(--v2x-fg);
      text-align: left;
      cursor: pointer;
      font-family: inherit;
      font-size: 12px;
      line-height: 1.4;
    }
    .v2x-thread-toggle:hover { background: rgba(107, 164, 217, .15); }
    .v2x-thread-children .v2x-clone { margin-bottom: 4px; border: 1px solid var(--v2x-border); border-radius: 4px; }
    .v2x-thread-children { margin-top: 3px; }
    .v2x-thread-children.v2x-collapsed { display: none; }
    .v2x-replybox-hidden { display: none !important; }
    .v2x-context { margin: 4px 0 6px; padding: 4px 8px 4px 9px; }
    .v2x-context-excerpt { margin-top: 1px; -webkit-line-clamp: 1; }
    .v2x-related-btn {
      appearance: none;
      float: right;
      margin: 0 6px 2px 2px;
      padding: 2px 7px;
      border: 1px solid rgba(107, 164, 217, .38);
      border-radius: 4px;
      background: rgba(107, 164, 217, .10);
      color: var(--v2x-fg) !important;
      cursor: pointer;
      font-family: inherit;
      font-size: 12px;
      line-height: 1.35;
      white-space: nowrap;
    }
    .v2x-related-btn:hover { background: rgba(107, 164, 217, .24); }
    .v2x-group-highlight { box-shadow: inset 3px 0 0 #79b9ee !important; }
    #v2exerer-related-panel {
      position: fixed;
      top: 0; right: 0; bottom: 0;
      z-index: 2147482000;
      box-sizing: border-box;
      width: min(480px, 94vw);
      display: flex;
      flex-direction: column;
      border-left: 1px solid rgba(128, 150, 175, .35);
      background: var(--v2x-bg);
      color: var(--v2x-fg) !important;
      box-shadow: -8px 0 32px rgba(0, 0, 0, .30);
      font: 13px/1.5 system-ui, -apple-system, "Segoe UI", "PingFang SC", sans-serif;
    }
    .v2x-rp-head { flex: 0 0 auto; padding: 12px 14px 10px; border-bottom: 1px solid var(--v2x-border); background: var(--v2x-bg); }
    .v2x-rp-title-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .v2x-rp-title { font-size: 16px; font-weight: 700; color: var(--v2x-fg); }
    .v2x-rp-close { font-size: 19px; line-height: 1; padding: 4px 8px; }
    .v2x-rp-subtitle { margin-top: 4px; font-size: 12px; color: var(--v2x-fg); opacity: .72; }
    .v2x-rp-controls { display: flex; align-items: center; gap: 7px; margin-top: 10px; flex-wrap: wrap; }
    .v2x-rp-label { font-size: 12px; color: var(--v2x-fg); opacity: .85; }
    .v2x-rp-select {
      max-width: 100%;
      padding: 4px 7px;
      border: 1px solid var(--v2x-border);
      border-radius: 4px;
      background: var(--v2x-bg);
      color: var(--v2x-fg) !important;
      font-family: inherit;
      font-size: 12px;
      line-height: 1.4;
    }
    .v2x-rp-body { position: relative; flex: 1 1 auto; overflow-y: auto; padding: 10px 10px 22px; background: var(--v2x-bg); }
    .v2x-rp-info { margin: 0 3px 9px; font-size: 12px; color: var(--v2x-fg); opacity: .78; }
    .v2x-panel-item { margin: 0 0 9px !important; }
    .v2x-panel-card { box-sizing: border-box; width: 100%; padding: 10px 12px 8px; border: 1px solid var(--v2x-border); border-radius: 6px; background: var(--v2x-bg); color: var(--v2x-fg) !important; }
    .v2x-panel-card-head { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
    .v2x-panel-avatar { width: 28px; height: 28px; border-radius: 4px; flex: 0 0 auto; }
    .v2x-panel-author { color: var(--v2x-fg); font-weight: 700; white-space: nowrap; }
    .v2x-panel-time { color: var(--v2x-fg); font-size: 12px; opacity: .72; }
    .v2x-panel-content { color: var(--v2x-fg) !important; line-height: 1.6; overflow-wrap: anywhere; }
    .v2x-panel-item.v2x-panel-focus { box-shadow: 0 0 0 2px rgba(121, 185, 238, .58); }
    .v2x-panel-ref {
      margin: 4px 0 5px;
      font-size: 12px;
      color: var(--v2x-context-kind) !important;
      cursor: pointer;
    }
    .v2x-panel-ref:hover { text-decoration: underline; }
    .v2x-panel-nav { display: flex; align-items: center; gap: 8px; padding: 5px 12px 8px; font-size: 12px; }
    .v2x-panel-floor-top { display: inline-block; margin-left: 6px; padding: 0 5px; border-radius: 3px; background: var(--v2x-soft); color: var(--v2x-fg); font-size: 11px; white-space: nowrap; }
    .v2x-panel-empty { padding: 30px 12px; text-align: center; opacity: .75; color: var(--v2x-fg); }
    #v2exerer-strict-tree { margin: 8px 0 18px; background: transparent; }
    .v2x-st-summary {
      display: flex; align-items: center; flex-wrap: wrap; gap: 8px;
      margin: 0 0 9px; padding: 8px 10px;
      border: 1px solid var(--v2x-border); border-radius: 5px;
      background: var(--v2x-bg); color: var(--v2x-fg) !important;
      font-size: 12px;
    }
    .v2x-tree-entry {
      box-sizing: border-box;
      margin: 0;
      padding-left: 0;
      border-left: 0;
      position: relative;
    }
    .v2x-guide-line {
      position: absolute; top: 0; bottom: 0; width: 2px;
      border-radius: 1px; opacity: .78; pointer-events: none;
    }
    .v2x-tree-entry-bar {
      display: flex; align-items: center; flex-wrap: wrap; gap: 6px;
      margin: 0 0 4px 4px; padding-top: 2px; font-size: 11px; line-height: 1.5;
      color: var(--v2x-fg); opacity: .92;
      background: transparent;
      text-shadow: 0 1px 2px rgba(0, 0, 0, .35);
    }
    .v2x-tree-rel-tag {
      padding: 1px 6px; border-radius: 3px;
      background: var(--v2x-bg);
      color: var(--v2x-fg) !important;
      text-shadow: none;
    }
    .v2x-tree-rel-tag.v2x-floor-tag { border-left: 2px solid #79b9ee; }
    .v2x-tree-rel-tag.v2x-mention-tag { border-left: 2px dashed rgba(190, 205, 220, .8); }
    .v2x-tree-rel-tag.v2x-rel-jump { cursor: pointer; }
    .v2x-tree-rel-tag.v2x-rel-jump:hover { background: rgba(121, 185, 238, .28); }
    .v2x-tree-path { opacity: .8; }
    .v2x-tree-collapse-btn { padding: 1px 6px; font-size: 11px; }
    .v2x-tree-card-wrap { margin-bottom: 4px; }
    .v2x-tree-card-wrap .cell {
      border: 1px solid var(--v2x-border);
      border-left: 3px solid var(--v2x-node-color, #79b9ee) !important;
      border-radius: 5px; overflow: hidden;
    }
    #v2exerer-strict-tree .v2x-reply > table td { padding-top: 6px !important; padding-bottom: 6px !important; }
    #v2exerer-strict-tree .v2x-reply .avatar { width: 30px !important; height: 30px !important; }
    #v2exerer-strict-tree .v2x-reply .reply_content { margin-top: 3px; line-height: 1.55; }
    .v2x-reply .thank_area { display: none !important; }
    .v2x-card-actions {
      position: absolute; top: 9px; right: 64px; z-index: 2;
      display: flex; align-items: center; gap: 5px;
    }
    .v2x-card-actions button {
      appearance: none; border: 1px solid var(--v2x-border); padding: 1px 7px; border-radius: 3px;
      background: var(--v2x-soft); color: var(--v2x-fg); cursor: pointer; font-size: 11px; line-height: 17px;
      display: inline-flex; align-items: center; justify-content: center; height: 21px; box-sizing: border-box;
    }
    .v2x-card-actions button:hover { background: rgba(121, 185, 238, .24); }
    .v2x-card-actions button:disabled { cursor: default; opacity: .4; background: transparent; }
    .v2x-card-actions .v2x-thank-btn { padding: 1px 6px; }
    .v2x-card-actions .v2x-thank-btn svg { display: block; width: 14px; height: 14px; fill: none; stroke: currentColor; }
    .v2x-card-actions .v2x-thank-btn:not(.v2x-thanked):not(:disabled) { background: transparent; color: #8d98a5; }
    .v2x-card-actions .v2x-thank-btn:not(.v2x-thanked):not(:disabled):hover { background: rgba(255, 77, 79, .12); color: #ff4d4f; }
    .v2x-card-actions .v2x-thank-btn:not(.v2x-thanked):not(:disabled) svg { color: #8d98a5; fill: none; stroke: #8d98a5; stroke-width: 2.2px; }
    .v2x-card-actions .v2x-thank-btn:not(.v2x-thanked):not(:disabled):hover svg { stroke: #ff4d4f; }
    .v2x-card-actions .v2x-thank-btn.v2x-thanked {
      background: rgba(255, 45, 45, .20); border-color: #ff3b30; opacity: 1 !important; cursor: default;
      box-shadow: 0 0 8px rgba(255, 45, 45, .38);
    }
    .v2x-card-actions .v2x-thank-btn.v2x-thanked svg { color: #ff2d2d; fill: #ff2d2d; stroke: #ff2d2d; }
    .v2x-card-actions .v2x-thank-btn:disabled:not(.v2x-thanked) { opacity: 1; background: transparent; border-color: var(--v2x-border); }
    .v2x-card-actions .v2x-thank-btn:disabled:not(.v2x-thanked) svg { color: #6e7a87; fill: none; stroke: #6e7a87; }
    .v2x-quick-reply {
      position: relative; margin: 0 0 8px; padding: 8px;
      border: 1px solid var(--v2x-border); border-left: 3px solid var(--v2x-node-color, var(--v2x-accent)) !important;
      border-radius: 5px; background: var(--v2x-soft); color: var(--v2x-fg);
    }
    .v2x-qr-textarea {
      box-sizing: border-box; width: 100%; min-height: 66px; resize: vertical; padding: 7px 9px;
      border: 1px solid var(--v2x-border); border-radius: 4px;
      background: var(--v2x-bg); color: var(--v2x-fg); font-size: 13px; line-height: 1.55; font-family: inherit;
    }
    .v2x-qr-textarea:focus { outline: none; border-color: var(--v2x-accent); }
    .v2x-qr-footer { display: flex; align-items: center; gap: 8px; margin-top: 6px; flex-wrap: wrap; }
    .v2x-qr-hint { font-size: 11px; opacity: .65; margin-left: auto; }
    .v2x-qr-status { font-size: 12px; color: var(--v2x-fg); }
    .v2x-qr-status.v2x-qr-err { color: #ef8a8a; }
    .v2x-qr-status.v2x-qr-ok { color: #81c784; }
    .v2x-qr-mention-box {
      position: absolute; z-index: 50; margin-top: 2px; min-width: 190px; max-height: 200px; overflow: auto;
      background: var(--v2x-bg); color: var(--v2x-fg); border: 1px solid var(--v2x-border); border-radius: 4px;
      box-shadow: 0 4px 14px rgba(0,0,0,.25);
    }
    .v2x-qr-m-item { padding: 5px 10px; font-size: 12px; cursor: pointer; display: flex; justify-content: space-between; gap: 10px; }
    .v2x-qr-m-item.v2x-qr-m-active, .v2x-qr-m-item:hover { background: var(--v2x-soft); }
  `;

  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'dataset') Object.assign(node.dataset, value);
      else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
      else if (value !== undefined && value !== null) node.setAttribute(key, value);
    }
    for (const child of children) node.append(child);
    return node;
  }

  function button(text, onClick, className = 'v2x-btn') {
    return el('button', { type: 'button', class: className, text, onclick: onClick });
  }

  function gmGet(key, fallback) {
    try { return Promise.resolve(GM_getValue(key, fallback)); }
    catch (_) { return Promise.resolve(fallback); }
  }

  function gmSet(key, value) {
    try { return Promise.resolve(GM_setValue(key, value)); }
    catch (_) { return Promise.resolve(); }
  }

  function getRepliesRoot() {
    // #topic-replies 是官方 AJAX 回复后执行 replaceChildren 的稳定外壳，永不从它外层误取已脱离文档的旧节点
    return document.getElementById('topic-replies') || (replyBox && replyBox.isConnected ? replyBox : document);
  }

  function getReplies(root = getRepliesRoot()) {
    return Array.from(root.querySelectorAll('.cell')).filter(cell => cell.querySelector(':scope > table .reply_content, :scope .reply_content'));
  }

  function syncNativeListVisibility() {
    const box = document.getElementById('topic-replies') || (replyBox && replyBox.isConnected ? replyBox : null);
    if (box) box.classList.toggle('v2x-replybox-hidden', !!(strictTreeMode || conversationMode));
  }

  function getContent(reply) {
    return reply.querySelector('.reply_content');
  }

  function getMeta(reply) {
    if (metaCache.has(reply)) return metaCache.get(reply);
    const content = getContent(reply);
    const authorLink = reply.querySelector('strong a[href*="/member/"], a.dark[href^="/member/"]');
    const author = authorLink ? authorLink.textContent.trim() : (authorLink?.href.split('/member/')[1] || '未知用户');
    const noText = reply.querySelector('.no')?.textContent.trim() || '';
    const floor = parseInt(noText.match(/\d+/)?.[0] || '0', 10) || 0;
    const idMatch = String(reply.id || '').match(/(?:^r)(\d+)$/i) || String(reply.id || '').match(/(\d{5,})/);
    const id = idMatch ? Number(idMatch[1]) : 0;
    const ago = reply.querySelector('.ago')?.textContent.trim() || '';
    const meta = {
      author,
      floor,
      id,
      ago,
      content,
      key: id ? `id:${id}` : `floor:${floor}`,
      text: content ? content.innerText.trim() : '',
    };
    metaCache.set(reply, meta);
    return meta;
  }

  function getOPName() {
    const candidates = [
      document.querySelector('.topic_info a[href^="/member/"]'),
      document.querySelector('#Wrapper .box .header small.gray a[href^="/member/"]'),
      document.querySelector('#Wrapper .box .header a[href^="/member/"]'),
    ].filter(Boolean);
    if (candidates[0]) return candidates[0].textContent.trim();
    const first = getReplies()[0];
    return first ? getMeta(first).author : '';
  }

  function findReplyBox() {
    const first = getReplies()[0];
    return first ? (first.closest('.box') || first.parentElement) : null;
  }

  function numericCompare(a, b) {
    return (getMeta(a).floor || 0) - (getMeta(b).floor || 0);
  }

  function findReplyByFloor(floor) {
    const wanted = Number(floor);
    return getReplies().find(r => getMeta(r).floor === wanted) || null;
  }

  function findReplyById(id) {
    const wanted = String(id);
    return getReplies().find(r => getMeta(r).id === Number(wanted) || r.getAttribute('data-reply-id') === wanted || r.id === `r_${wanted}`) || null;
  }

  async function enhanceNotificationsPage() {
    const norm = s => (s || '').replace(/\s+/g, '').trim();
    const pageCache = new Map();
    const rowStates = new WeakMap();

    GM_addStyle(`
      .v2x-n-badge { display: inline-block; margin-left: 6px; padding: 0 5px; border-radius: 3px;
        font-size: 11px; line-height: 17px; background: rgba(121,185,238,.16); color: inherit;
        vertical-align: 1px; white-space: nowrap; cursor: help; }
      .v2x-n-badge.v2x-n-pending { opacity: .55; }
      .v2x-n-badge.v2x-n-ok { background: rgba(129,199,132,.20); opacity: .95; }
      .v2x-n-badge.v2x-n-fail { background: rgba(255,183,77,.20); }
      a.topic-link.v2x-n-verified { text-decoration: none; border-bottom: 1px dotted rgba(129,199,132,.8); }
    `);

    const rows = Array.from(document.querySelectorAll('.cell')).filter(c => c.querySelector('a.topic-link'));
    if (!rows.length) return;
    const statusBar = document.createElement('div');
    statusBar.style.cssText = 'margin: 2px 0 8px; font-size: 12px; opacity: .82;';
    statusBar.textContent = `v2exerer：正在核对 ${rows.length} 条提醒的真实回复目标…`;
    rows[0].parentElement.insertBefore(statusBar, rows[0]);

    async function fetchTopicPage(tid, p) {
      const key = `${tid}:${p}`;
      if (!pageCache.has(key)) {
        pageCache.set(key, (async () => {
          const res = await fetch(`/t/${tid}?p=${p}`, { credentials: 'same-origin' });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const html = await res.text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const cells = Array.from(doc.querySelectorAll('.cell'))
            .filter(c => c.querySelector('.reply_content'))
            .map(c => {
              const idRaw = c.getAttribute('data-reply-id') || (c.id || '').replace(/^r_/, '');
              const no = parseInt(c.querySelector('.no')?.textContent || '0', 10) || 0;
              const au = c.querySelector('strong a')?.textContent.trim() || '';
              return { id: idRaw, no, au, txt: norm(c.querySelector('.reply_content')?.textContent) };
            });
          let maxPage = 1;
          doc.querySelectorAll('a[href*="?p="]').forEach(link => {
            const m = (link.getAttribute('href') || '').match(/[?&]p=(\d+)/);
            if (m) maxPage = Math.max(maxPage, Number(m[1]));
          });
          return { cells, maxPage };
        })().catch(err => { pageCache.delete(key); throw err; }));
      }
      return pageCache.get(key);
    }

    async function resolveRow(row) {
      const a = row.querySelector('a.topic-link');
      const href = a.getAttribute('href') || '';
      const m = href.match(/\/t\/(\d+)/);
      const payload = norm(row.querySelector('.payload')?.textContent || '');
      if (!m || !payload) return null;
      const tid = m[1];
      const actorLink = row.querySelector('a[href^="/member/"] strong') || row.querySelector('a[href^="/member/"]');
      const actor = actorLink ? actorLink.textContent.trim() : '';
      const isThank = /感谢了/.test(row.textContent.slice(0, 260));
      const first = await fetchTopicPage(tid, 1);
      const maxPage = first.maxPage;
      const hm = href.match(/#reply(\d+)/);
      const guessed = hm ? Math.min(maxPage, Math.max(1, Math.ceil(Number(hm[1]) / 100))) : 1;
      const pages = [];
      for (const p of [1, guessed, ...Array.from({ length: maxPage - 1 }, (_, i) => i + 2)]) {
        if (!pages.includes(p)) pages.push(p);
      }
      const toTry = pages.slice(0, 8);
      for (let i = 0; i < toTry.length; i++) {
        const p = toTry[i];
        const pg = p === 1 ? first : await fetchTopicPage(tid, p);
        const probe = payload.slice(0, 50);
        let hits = pg.cells.filter(c => probe && c.txt.includes(probe));
        if (!hits.length && payload.length > 25) {
          const shortProbe = payload.slice(0, 25);
          hits = pg.cells.filter(c => c.txt.includes(shortProbe));
        }
        if (hits.length > 1 && !isThank && actor) {
          const byAu = hits.filter(c => c.au === actor);
          if (byAu.length) hits = byAu;
        }
        if (hits.length) {
          return { ...hits[0], page: p, ambiguous: hits.length > 1 };
        }
        if (i < toTry.length - 1) await new Promise(r => setTimeout(r, 260));
      }
      return null;
    }

    let doneCount = 0;
    let okCount = 0;
    let cursor = 0;
    async function worker() {
      while (cursor < rows.length) {
        const row = rows[cursor++];
        const link = row.querySelector('a.topic-link');
        const state = { done: false, originalHref: link.getAttribute('href') || '', promise: null };
        rowStates.set(row, state);
        const badge = document.createElement('span');
        badge.className = 'v2x-n-badge v2x-n-pending';
        badge.textContent = '核对中…';
        link.insertAdjacentElement('afterend', badge);

        state.promise = resolveRow(row).then(res => {
          state.done = true;
          doneCount++;
          badge.classList.remove('v2x-n-pending');
          if (res) {
            const url = `https://www.v2ex.com/t/${(link.getAttribute('href') || '').match(/\/t\/(\d+)/)[1]}?p=${res.page}#r_${res.id}`;
            // Keep tid captured before href is rewritten
            const u = new URL(url);
            link.setAttribute('href', u.pathname + u.search + u.hash);
            state.resolvedUrl = u.href;
            link.classList.add('v2x-n-verified');
            link.title = `已核对正文匹配目标：第 ${res.no} 楼 · ${res.au}（精确回复 ID）`;
            badge.classList.add('v2x-n-ok');
            badge.textContent = `→ 第 ${res.no} 楼 · ${res.au}`;
            badge.title = link.title;
            okCount++;
          } else {
            badge.classList.add('v2x-n-fail');
            badge.textContent = '未核对到';
            link.title = '未在主题中匹配到正文，保留原链接';
          }
          statusBar.textContent = doneCount === rows.length
            ? `v2exerer：已核对完成 ${okCount}/${rows.length} 条提醒（绿色标签为匹配到的目标楼层与作者，点击直达）`
            : `v2exerer：正在核对提醒真实回复… ${doneCount}/${rows.length}`;
          return res ? state.resolvedUrl : state.originalHref;
        }).catch(err => {
          state.done = true;
          doneCount++;
          badge.classList.remove('v2x-n-pending');
          badge.classList.add('v2x-n-fail');
          badge.textContent = '核对失败';
          console.warn('[v2exerer] 通知核对失败:', err);
          return state.originalHref;
        });
      }
    }

    document.addEventListener('click', event => {
      const link = event.target.closest('a.topic-link');
      if (!link) return;
      const row = link.closest('.cell');
      const state = row && rowStates.get(row);
      if (!state || state.done) return;
      event.preventDefault();
      event.stopPropagation();
      const openBlank = event.ctrlKey || event.metaKey || event.shiftKey;
      state.promise.then(url => {
        if (openBlank) window.open(url, '_blank');
        else location.href = url;
      });
    }, true);

    await Promise.all([worker(), worker(), worker()]);
  }

  function findRelatedByUser(username, fromReply) {
    const all = getReplies();
    const fromIndex = fromReply ? all.indexOf(fromReply) : all.length - 1;
    const preceding = all.slice(0, Math.max(0, fromIndex)).reverse().find(r => getMeta(r).author === username);
    if (preceding) return preceding;
    return all.slice().reverse().find(r => getMeta(r).author === username) || null;
  }

  function parseCssColor(value) {
    const match = String(value || '').match(/rgba?\(([^)]+)\)/);
    if (!match) return null;
    const parts = match[1].split(/[,\s/]+/).map(Number).filter(n => !Number.isNaN(n));
    if (parts.length < 3) return null;
    return { rgb: parts.slice(0, 3), alpha: parts.length > 3 ? parts[3] : 1 };
  }

  function relativeLuminance(rgb) {
    const channels = rgb.map(v => {
      const x = v / 255;
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(a, b) {
    const la = relativeLuminance(a), lb = relativeLuminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  function mixRgb(a, b, ratio) {
    return a.map((v, i) => Math.round(v * (1 - ratio) + b[i] * ratio));
  }

  function rgbString(rgb) {
    return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  }

  function opaqueBackgroundFrom(element) {
    let current = element;
    // #Wrapper 会叠加官方夜间 pixels.png 花底图，不能作为卡片底色来源
    while (current && current.nodeType === 1 && current.id !== 'Wrapper') {
      const parsed = parseCssColor(getComputedStyle(current).backgroundColor);
      if (parsed && parsed.alpha > 0.85) return parsed.rgb;
      current = current.parentElement;
    }
    return [32, 43, 53];
  }

  function currentThemeSample() {
    const sample = getReplies()[0];
    const content = sample && getContent(sample);
    const bg = opaqueBackgroundFrom(content || sample || document.body);
    const rawFg = content ? parseCssColor(getComputedStyle(content).color)?.rgb : null;
    return { bg, rawFg, htmlClass: document.documentElement.className, bodyClass: document.body.className };
  }

  function applyThemeVars() {
    const root = document.documentElement;
    const { bg, rawFg } = currentThemeSample();
    const lum = relativeLuminance(bg);
    const dark = lum < 0.22;
    const safeFg = [245, 247, 250], safeDarkFg = [30, 36, 44];
    let fg = rawFg || (dark ? safeFg : safeDarkFg);
    if (contrastRatio(fg, bg) < 4.5) fg = dark ? safeFg : safeDarkFg;

    const contextBg = mixRgb(bg, dark ? [105, 155, 200] : [55, 125, 195], dark ? 0.18 : 0.10);
    const contextHover = mixRgb(bg, dark ? [115, 170, 220] : [45, 115, 190], dark ? 0.25 : 0.15);
    const contextSoft = mixRgb(bg, [135, 148, 162], dark ? 0.14 : 0.08);
    root.style.setProperty('--v2x-bg', rgbString(bg));
    root.style.setProperty('--v2x-fg', rgbString(fg));
    root.style.setProperty('--v2x-context-bg', rgbString(contextBg));
    root.style.setProperty('--v2x-context-hover', rgbString(contextHover));
    root.style.setProperty('--v2x-context-soft-bg', rgbString(contextSoft));
    root.style.setProperty('--v2x-context-kind', dark ? '#a6d7ff' : '#1f64a0');
    root.dataset.v2xTheme = dark ? 'dark' : 'light';
  }

  function themeSignature() {
    const s = currentThemeSample();
    return JSON.stringify([s.bg, s.rawFg, s.htmlClass, s.bodyClass, document.getElementById('Wrapper')?.className || '', getComputedStyle(document.documentElement).colorScheme]);
  }

  function refreshThemeDependentUI() {
    applyThemeVars();
    getReplies().forEach(refreshFoldState);
    if (conversationMode) renderConversation();
    if (strictTreeMode) renderStrictTree();
    if (relatedPanelState) renderRelatedPanelContent(false);
  }

  function scheduleThemeRefresh() {
    clearTimeout(themeRefreshTimer);
    themeRefreshTimer = setTimeout(() => {
      refreshThemeDependentUI();
      // 主题切换若带过渡动画，动画结束后再校正一次计算颜色。
      setTimeout(() => refreshThemeDependentUI(), 650);
    }, 120);
  }

  function checkThemeChange(force = false) {
    const signature = themeSignature();
    if (force || signature !== lastThemeSignature) {
      lastThemeSignature = signature;
      scheduleThemeRefresh();
    }
  }

  function setupThemeTracking() {
    applyThemeVars();
    lastThemeSignature = themeSignature();
    const scheduleCheck = () => {
      clearTimeout(themeCheckTimer);
      themeCheckTimer = setTimeout(() => checkThemeChange(), 80);
    };
    const observer = new MutationObserver(scheduleCheck);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme', 'theme'] });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
    const wrapperEl = document.getElementById('Wrapper');
    if (wrapperEl) observer.observe(wrapperEl, { attributes: true, attributeFilter: ['class', 'style'] });
    observer.observe(document.head, {
      attributes: true, childList: true, subtree: true,
      attributeFilter: ['href', 'rel', 'disabled', 'media'],
    });
    try {
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => scheduleThemeRefresh());
    } catch (_) {}
    // 兜底处理通过外部脚本修改样式表变量、但未产生 DOM 属性的主题切换。
    setInterval(() => checkThemeChange(), 1500);
    document.addEventListener('click', event => {
      if (event.target.closest('[class*="theme" i], [class*="dark" i], [class*="light" i], [data-theme], #settings, a[href*="settings"]')) {
        setTimeout(() => checkThemeChange(true), 300);
        setTimeout(() => checkThemeChange(true), 1000);
      }
    }, true);
  }

  function enhanceReply(reply) {
    reply.classList.add('v2x-reply');
    const meta = getMeta(reply);
    if (meta.floor) reply.dataset.v2xFloor = String(meta.floor);
    if (meta.author && meta.author === getOPName() && !reply.querySelector(':scope .v2x-op-badge')) {
      const authorLink = reply.querySelector('strong a[href*="/member/"]');
      if (authorLink) authorLink.insertAdjacentElement('afterend', el('span', { class: 'v2x-op-badge', text: '楼主' }));
    }

    const foldBtn = reply.querySelector(':scope .v2x-fold-btn');
    if (!foldBtn && meta.content) {
      const holder = reply.querySelector(':scope .fr') || meta.content;
      const btn = el('button', {
        type: 'button', class: 'v2x-fold-btn', text: '折叠', 'data-v2x-fold': '1',
      });
      btn.style.display = 'none';
      btn.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        toggleFold(reply);
      });
      holder.prepend(btn);
    }
    if (!reply.querySelector(':scope > .v2x-card-actions')) {
      reply.append(buildCardActionGroup(reply));
    }
    syncCardActionGroup(reply);

    if (meta.content && !meta.content.dataset.v2xContentEnhanced) {
      meta.content.dataset.v2xContentEnhanced = '1';
      linkifyReferences(meta.content);
      linkifyMentions(meta.content);
      enhanceCode(meta.content);
      meta.content.addEventListener('click', event => {
        const img = event.target.closest('img');
        if (img && meta.content.contains(img) && (img.naturalWidth > 180 || img.naturalHeight > 180)) {
          if (!img.closest('a') || event.shiftKey) event.preventDefault();
          if (!img.closest('a') || img.naturalWidth > 900 || img.naturalHeight > 500) {
            event.preventDefault();
            img.classList.toggle('v2x-img-full');
          }
        }
      });
    }
    insertInlineContext(reply);
    refreshFoldState(reply);
  }

  function refreshFoldState(reply) {
    const meta = getMeta(reply);
    const btn = reply.querySelector(':scope .v2x-fold-btn');
    if (!btn || !meta.content) return;
    const expanded = expandedReplies.has(reply);
    const shouldFold = settings.foldLong && !expanded && (meta.content.scrollHeight > 275 || meta.text.length > 720);
    const longButExpanded = settings.foldLong && expanded && (meta.content.scrollHeight > 255 || meta.text.length > 720);
    meta.content.classList.toggle('v2x-folded-content', shouldFold);
    btn.style.display = (shouldFold || longButExpanded) ? '' : 'none';
    btn.textContent = expanded ? '收起' : '展开';
  }

  function toggleFold(reply) {
    if (expandedReplies.has(reply)) expandedReplies.delete(reply);
    else expandedReplies.add(reply);
    refreshFoldState(reply);
  }

  function enhanceCode(content) {
    content.querySelectorAll('pre').forEach(pre => {
      if (pre.parentElement?.classList.contains('v2x-code-wrap')) return;
      const wrap = el('div', { class: 'v2x-code-wrap' });
      pre.replaceWith(wrap);
      const btn = button('复制', async event => {
        event.preventDefault();
        const text = pre.innerText;
        try { await navigator.clipboard.writeText(text); }
        catch (_) {
          const area = el('textarea', { style: 'position:fixed;left:-9999px' });
          area.value = text;
          document.body.append(area);
          area.select();
          document.execCommand('copy');
          area.remove();
        }
        btn.textContent = '已复制';
        setTimeout(() => { btn.textContent = '复制'; }, 1200);
      }, 'v2x-code-copy');
      wrap.append(pre, btn);
    });
  }

  function linkifyMentions(content) {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.parentElement?.closest('a, code, pre, .v2x-ref, button')) return NodeFilter.FILTER_REJECT;
        return /(?:^|[^A-Za-z0-9_@])@[A-Za-z0-9][A-Za-z0-9_-]{0,31}/.test(node.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const text = node.nodeValue || '';
      const re = /(^|[^A-Za-z0-9_@])@([A-Za-z0-9][A-Za-z0-9_-]{0,31})/g;
      const frag = document.createDocumentFragment();
      let last = 0, match;
      while ((match = re.exec(text))) {
        frag.append(document.createTextNode(text.slice(last, match.index) + match[1]));
        const username = match[2];
        frag.append(el('a', {
          href: `/member/${encodeURIComponent(username)}`,
          class: 'v2x-mention',
          text: `@${username}`,
          dataset: { username },
        }));
        last = match.index + match[0].length;
      }
      frag.append(document.createTextNode(text.slice(last)));
      node.replaceWith(frag);
    }

    content.querySelectorAll('a[href*="/member/"]').forEach(a => {
      const name = a.textContent.trim().replace(/^@/, '');
      if (/^[A-Za-z0-9][A-Za-z0-9_-]{0,31}$/.test(name)) {
        a.classList.add('v2x-mention');
        a.dataset.username = name;
      }
    });
  }

  function linkifyReferences(content) {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.parentElement?.closest('a, code, pre, .v2x-ref, button')) return NodeFilter.FILTER_REJECT;
        return /回复\s*(?:#|第)?\s*\d{1,5}\s*(?:楼|层)?/.test(node.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const text = node.nodeValue || '';
      const re = /回复\s*(?:#|第)?\s*(\d{1,5})\s*(?:楼|层)?/g;
      const frag = document.createDocumentFragment();
      let last = 0, match;
      while ((match = re.exec(text))) {
        frag.append(document.createTextNode(text.slice(last, match.index)));
        frag.append(el('a', { href: `#reply${match[1]}`, class: 'v2x-ref', text: match[0], dataset: { floor: match[1] } }));
        last = match.index + match[0].length;
      }
      frag.append(document.createTextNode(text.slice(last)));
      node.replaceWith(frag);
    }
    content.querySelectorAll('a[href*="#reply"]').forEach(a => {
      const floor = (a.getAttribute('href') || '').match(/#reply(\d+)/)?.[1];
      if (floor) { a.classList.add('v2x-ref'); a.dataset.floor = floor; }
    });
  }

  function getRelation(reply) {
    const meta = getMeta(reply);
    if (!meta.content) return null;
    const text = meta.text;
    const explicit = text.match(/(?:回复|引用)\s*(?:#|第)?\s*(\d{1,5})\s*(?:楼|层)?/)
      || text.match(/(?:^|\s)#(\d{1,5})(?=\s|$|[，。,.：:])/)
      || text.match(/(?:^|[\s，。,.：:])第?(\d{1,4})楼/);
    if (explicit) {
      const floor = Number(explicit[1]);
      const target = findReplyByFloor(floor);
      if (target && target !== reply) return { target, kind: 'floor', exact: true, floor };
    }

    const usernames = [];
    meta.content.querySelectorAll('a.v2x-mention[data-username]').forEach(a => {
      const name = a.dataset.username;
      if (name && name !== meta.author && !usernames.includes(name)) usernames.push(name);
    });
    const all = getReplies();
    const index = all.indexOf(reply);
    if (index <= 0) return null;
    for (const username of usernames.slice(0, 3)) {
      for (let i = index - 1; i >= 0; i--) {
        const candidate = all[i];
        if (getMeta(candidate).author === username) {
          return { target: candidate, kind: 'mention', exact: false, username, distance: index - i };
        }
      }
    }
    return null;
  }

  function insertInlineContext(reply) {
    const meta = getMeta(reply);
    if (!meta.content) return;
    const old = reply.querySelector('.v2x-context');
    if (old) old.remove();
    if (!settings.inlineContext) return;
    const rel = getRelation(reply);
    if (!rel || !rel.target) return;
    const tm = getMeta(rel.target);
    const kindText = rel.exact
      ? `回复 ${rel.floor || tm.floor} 楼 · ${tm.author}`
      : `参考上下文：@${rel.username} 的这条相关回复`;
    const excerpt = tm.text.replace(/\s+/g, ' ').slice(0, 190) || '（这条回复主要是图片或嵌入内容）';
    const card = el('div', {
      class: 'v2x-context', role: 'button', tabindex: '0',
      dataset: { targetFloor: String(tm.floor), exact: String(!!rel.exact) },
      title: rel.exact ? '点击定位到被引用的楼层' : '这是根据 @ 推测的相关上下文，点击可查看并核对',
    }, [
      el('div', { class: 'v2x-context-head' }, [
        el('span', { class: 'v2x-context-kind', text: kindText }),
        el('span', { class: 'v2x-context-floor', text: `原 ${tm.floor} 楼` }),
        el('span', { class: 'v2x-context-action', text: '定位 →' }),
      ]),
      el('div', { class: 'v2x-context-excerpt', text: excerpt }),
    ]);
    card.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      jumpToReply(rel.target);
    });
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        jumpToReply(rel.target);
      }
    });
    meta.content.insertAdjacentElement('beforebegin', card);
  }

  function computeRelatedGroups() {
    const all = getReplies();
    const adjacency = new Map(all.map(r => [r, []]));
    const link = (a, b) => {
      if (!a || !b || a === b || !adjacency.has(a) || !adjacency.has(b)) return;
      if (!adjacency.get(a).includes(b)) adjacency.get(a).push(b);
      if (!adjacency.get(b).includes(a)) adjacency.get(b).push(a);
    };
    const allSet = new Set(all);
    for (const reply of all) {
      const rel = getRelation(reply);
      if (!rel?.target || !allSet.has(rel.target)) continue;
      if (rel.exact || (rel.distance || 999) <= 30) link(reply, rel.target);
    }

    const visited = new Set();
    const groups = [];
    for (const start of all) {
      if (visited.has(start)) continue;
      const members = [];
      const queue = [start];
      visited.add(start);
      while (queue.length) {
        const current = queue.shift();
        members.push(current);
        for (const next of adjacency.get(current) || []) {
          if (!visited.has(next)) { visited.add(next); queue.push(next); }
        }
      }
      if (members.length > 1) {
        const order = new Map(all.map((r, i) => [r, i]));
        members.sort((a, b) => order.get(a) - order.get(b));
        groups.push({ members, anchor: members[0] });
      }
    }
    return groups;
  }

  function refreshRelatedBadges() {
    relatedGroups = computeRelatedGroups();
    relatedGroupByReply = new WeakMap();
    for (const group of relatedGroups) {
      group.id = relatedGroups.indexOf(group);
      for (const member of group.members) relatedGroupByReply.set(member, group);
    }

    for (const reply of getReplies()) {
      const group = relatedGroupByReply.get(reply);
      const meta = getMeta(reply);
      let btn = reply.querySelector('.v2x-related-btn');
      if (!group) {
        btn?.remove();
        continue;
      }
      if (!btn) btn = el('button', { type: 'button', class: 'v2x-related-btn' });
      const holder = reply.querySelector(':scope .fr');
      if (holder) holder.prepend(btn);
      else if (btn.previousElementSibling !== meta.content) meta.content.insertAdjacentElement('afterend', btn);
      const authors = new Set(group.members.map(r => getMeta(r).author));
      btn.textContent = `相关对话 ${group.members.length} 条`;
      btn.title = `查看这组相关回复（${authors.size} 位用户），在原时间顺序下显示`;
      btn.onclick = event => {
        event.preventDefault();
        event.stopPropagation();
        openRelatedPanel(group, reply);
      };
    }

    if (relatedPanelState && relatedPanel) {
      const currentGroup = relatedGroupByReply.get(relatedPanelState.anchorReply);
      if (currentGroup) relatedPanelState.group = currentGroup;
      renderRelatedPanelControls();
      renderRelatedPanelContent(false);
    }
  }

  function clearRelatedMainHighlights() {
    document.querySelectorAll('.v2x-group-highlight').forEach(node => node.classList.remove('v2x-group-highlight'));
  }

  function highlightGroupOnPage(members) {
    clearRelatedMainHighlights();
    members.forEach(reply => reply.classList.add('v2x-group-highlight'));
  }

  function ensureRelatedPanel() {
    if (relatedPanel) return relatedPanel;
    relatedPanelTitle = el('div', { class: 'v2x-rp-title' });
    const closeBtn = button('×', () => closeRelatedPanel(), 'v2x-btn v2x-rp-close');
    closeBtn.title = '关闭（Esc）';
    closeBtn.setAttribute('aria-label', '关闭相关对话面板');
    const subtitle = el('div', { class: 'v2x-rp-subtitle', text: '按原时间顺序显示 · 保留原楼层号 · 右侧内容不影响主页面' });
    relatedPanelPairSelect = el('select', { class: 'v2x-rp-select', 'aria-label': '按两人筛选相关对话' });
    relatedPanelPairSelect.addEventListener('change', () => {
      if (!relatedPanelState) return;
      relatedPanelState.pairKey = relatedPanelPairSelect.value;
      renderRelatedPanelContent(true);
    });
    const showAllBtn = button('显示全部成员', () => {
      if (!relatedPanelState) return;
      relatedPanelState.pairKey = '';
      relatedPanelPairSelect.value = '';
      renderRelatedPanelContent(true);
    });
    relatedPanel = el('aside', { id: 'v2exerer-related-panel', role: 'dialog', 'aria-label': '相关对话', style: 'display:none' }, [
      el('div', { class: 'v2x-rp-head' }, [
        el('div', { class: 'v2x-rp-title-row' }, [relatedPanelTitle, closeBtn]),
        subtitle,
        el('div', { class: 'v2x-rp-controls' }, [
          el('span', { class: 'v2x-rp-label', text: '只看两人：' }),
          relatedPanelPairSelect,
          showAllBtn,
        ]),
      ]),
    ]);
    relatedPanelBody = el('div', { class: 'v2x-rp-body' });
    relatedPanel.append(relatedPanelBody);
    document.body.append(relatedPanel);
    return relatedPanel;
  }

  function pairKeyFor(a, b) { return `${a}|${b}`; }

  function renderRelatedPanelControls() {
    if (!relatedPanelState || !relatedPanelPairSelect) return;
    const group = relatedPanelState.group;
    const counts = new Map();
    group.members.forEach(reply => {
      const author = getMeta(reply).author;
      counts.set(author, (counts.get(author) || 0) + 1);
    });
    const participants = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 10);
    const select = relatedPanelPairSelect;
    select.replaceChildren(el('option', { value: '', text: `全部成员（${group.members.length} 条）` }));
    for (let i = 0; i < participants.length; i++) {
      for (let j = i + 1; j < participants.length; j++) {
        const a = participants[i], b = participants[j];
        const pairMembers = group.members.filter(reply => {
          const author = getMeta(reply).author;
          return author === a || author === b;
        });
        const key = pairKeyFor(a, b);
        select.append(el('option', { value: key, text: `${a} ↔ ${b}（${pairMembers.length} 条）` }));
      }
    }
    select.value = relatedPanelState.pairKey;
  }

  function focusRelatedPanelItem(floor) {
    if (!relatedPanelBody) return;
    const card = Array.from(relatedPanelBody.querySelectorAll('.v2x-panel-item')).find(item => Number(item.dataset.panelFloor) === Number(floor));
    if (!card) return;
    relatedPanelBody.querySelectorAll('.v2x-panel-focus').forEach(item => item.classList.remove('v2x-panel-focus'));
    card.classList.add('v2x-panel-focus');
    const top = card.getBoundingClientRect().top - relatedPanelBody.getBoundingClientRect().top + relatedPanelBody.scrollTop;
    relatedPanelBody.scrollTo({ top: Math.max(0, top - 12), behavior: 'smooth' });
  }

  function renderRelatedPanelContent(focusAnchor = false) {
    if (!relatedPanelState || !relatedPanelBody) return;
    const { group, pairKey, anchorReply } = relatedPanelState;
    const pair = pairKey ? pairKey.split('|') : null;
    const members = pair ? group.members.filter(reply => {
      const author = getMeta(reply).author;
      return pair.includes(author);
    }) : group.members;
    const authors = new Set(group.members.map(r => getMeta(r).author));
    relatedPanelTitle.textContent = `相关对话 · ${group.members.length} 条`;

    const body = relatedPanelBody;
    const oldScroll = body.scrollTop;
    body.replaceChildren();
    const summary = el('div', {
      class: 'v2x-rp-info',
      text: pair ? `已筛选两人：${pair[0]}、${pair[1]} · 当前 ${members.length} 条（全组共 ${authors.size} 人）` : `共 ${authors.size} 人参与 · 点击“回原位置”可在左侧主页面核对`,
    });
    body.append(summary);
    if (!members.length) {
      body.append(el('div', { class: 'v2x-panel-empty', text: '这组两人之间没有可显示的回复。' }));
      return;
    }

    const memberSet = new Set(group.members);
    for (const original of members) {
      const originalMeta = getMeta(original);
      const avatarSrc = original.querySelector('img.avatar')?.src || '';
      const avatar = avatarSrc ? el('img', { src: avatarSrc, class: 'v2x-panel-avatar', alt: '' }) : el('span', { class: 'v2x-panel-avatar' });
      const cardHead = el('div', { class: 'v2x-panel-card-head' }, [
        avatar,
        el('span', { class: 'v2x-panel-author', text: originalMeta.author }),
        el('span', { class: 'v2x-panel-floor-top', text: `原 ${originalMeta.floor} 楼` }),
        el('span', { class: 'v2x-panel-time', text: originalMeta.ago }),
      ]);
      const clone = el('article', { class: 'v2x-clone v2x-panel-item v2x-panel-card' }, [cardHead]);
      clone.dataset.panelFloor = String(originalMeta.floor);

      const rel = getRelation(original);
      if (rel?.target && memberSet.has(rel.target) && rel.target !== original) {
        const tm = getMeta(rel.target);
        const text = rel.exact ? `↳ 回复 ${rel.floor || tm.floor} 楼 · ${tm.author}` : `↳ 参考 @${rel.username}（原 ${tm.floor} 楼）`;
        const ref = el('div', { class: 'v2x-panel-ref', text, role: 'button', tabindex: '0' });
        ref.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          focusRelatedPanelItem(tm.floor);
        });
        clone.append(ref);
      }

      const content = originalMeta.content ? originalMeta.content.cloneNode(true) : el('div', { text: originalMeta.text });
      content.querySelectorAll('.v2x-related-btn').forEach(node => node.remove());
      content.classList.remove('v2x-folded-content');
      content.classList.add('v2x-panel-content');
      clone.append(content);
      const nav = el('div', { class: 'v2x-panel-nav' }, [
        button('回到主页面此回复', event => {
          event.preventDefault();
          jumpToReply(original);
        }),
      ]);
      clone.append(nav);
      body.append(clone);
    }

    if (focusAnchor && anchorReply) {
      const anchorFloor = getMeta(anchorReply).floor;
      requestAnimationFrame(() => focusRelatedPanelItem(anchorFloor));
    } else {
      body.scrollTop = oldScroll;
    }
  }

  function openRelatedPanel(group, anchorReply) {
    if (!group) return;
    ensureRelatedPanel();
    relatedPanelState = { group, anchorReply, pairKey: '' };
    relatedPanel.style.display = 'flex';
    highlightGroupOnPage(group.members);
    renderRelatedPanelControls();
    renderRelatedPanelContent(true);
  }

  function closeRelatedPanel() {
    relatedPanelState = null;
    if (relatedPanel) relatedPanel.style.display = 'none';
    clearRelatedMainHighlights();
  }

  function enhanceAll() {
    getReplies().forEach(enhanceReply);
    requestAnimationFrame(() => getReplies().forEach(refreshFoldState));
    applyFilters();
    if (conversationMode && replyBox) renderConversation();
    if (strictTreeMode && strictTreeContainer) renderStrictTree();
  }

  function strictSpecifiedFloor(reply) {
    const text = getMeta(reply).text;
    const patterns = [
      /(?:回复|引用)\s*(?:#|第)?\s*(\d{1,5})\s*(?:楼|层)?/,
      /#(\d{1,5})(?!\d)/,
      /第\s*(\d{1,4})\s*楼/,
      /(?:^|[\s，。,.：:（(])(\d{1,4})\s*楼/,
    ];
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) return Number(match[1]);
    }
    return 0;
  }

  function strictParentFor(reply, all, indexOf) {
    const meta = getMeta(reply);
    const selfIndex = indexOf.get(reply);
    const specified = strictSpecifiedFloor(reply);
    if (specified) {
      const target = findReplyByFloor(specified);
      const targetIndex = target ? indexOf.get(target) : -1;
      if (target && target !== reply && targetIndex >= 0 && targetIndex < selfIndex) {
        return { target, kind: 'floor', floor: specified };
      }
    }

    const usernames = [];
    if (meta.content) {
      meta.content.querySelectorAll('a.v2x-mention[data-username]').forEach(a => {
        const name = a.dataset.username;
        if (name && name !== meta.author && !usernames.includes(name)) usernames.push(name);
      });
    }
    if (!usernames.length) {
      const re = /(?:^|[^A-Za-z0-9_@])@([A-Za-z0-9][A-Za-z0-9_-]{0,31})/g;
      let m;
      while ((m = re.exec(meta.text))) {
        if (m[1] !== meta.author && !usernames.includes(m[1])) usernames.push(m[1]);
      }
    }
    for (const username of usernames) {
      for (let i = selfIndex - 1; i >= 0; i--) {
        if (getMeta(all[i]).author === username) {
          return { target: all[i], kind: 'mention', username, floor: getMeta(all[i]).floor };
        }
      }
    }
    return null;
  }

  function setStrictTreeMode(enabled, save = true) {
    strictTreeMode = !!enabled;
    settings.strictTree = strictTreeMode;
    if (save) gmSet(SETTINGS_KEY, settings);
    if (strictTreeMode && relatedPanelState) closeRelatedPanel();
    if (strictTreeMode && conversationMode) setConversationMode(false, save);
    const toggle = toolbar?.querySelector('[data-v2x-strict-tree-toggle]');
    if (toggle) {
      toggle.textContent = strictTreeMode ? '楼中楼：开' : '楼中楼：关';
      toggle.classList.toggle('v2x-active', strictTreeMode);
    }
    syncNativeListVisibility();
    if (strictTreeMode) {
      if (!strictTreeContainer || !strictTreeContainer.isConnected) {
        strictTreeContainer?.remove();
        strictTreeContainer = el('div', { id: 'v2exerer-strict-tree' });
        if (settingsPanel) settingsPanel.insertAdjacentElement('afterend', strictTreeContainer);
        else (document.getElementById('topic-replies') || replyBox).insertAdjacentElement('beforebegin', strictTreeContainer);
      }
      strictTreeContainer.style.display = '';
      renderStrictTree();
    } else if (strictTreeContainer) {
      strictTreeContainer.style.display = 'none';
    }
    applyFilters();
  }

  const TREE_LEVEL_COLORS = ['#4fc3f7', '#81c784', '#ffb74d', '#ba68c8', '#f06292', '#4db6ac', '#ffd54f'];

  function renderStrictTree() {
    if (!strictTreeContainer || !strictTreeMode) return;
    const all = getReplies();
    const indexOf = new Map(all.map((r, i) => [r, i]));
    const parents = new Map();
    const relations = new Map();
    const children = new Map(all.map(r => [r, []]));
    for (const reply of all) {
      const rel = strictParentFor(reply, all, indexOf);
      if (!rel?.target || rel.target === reply) continue;
      parents.set(reply, rel.target);
      relations.set(reply, rel);
      children.get(rel.target).push(reply);
    }

    const keyOf = new Map(all.map((r, i) => [r, `f${getMeta(r).floor || (i + 1)}`]));
    strictTreeContainer.replaceChildren();
    const roots = all.filter(r => !parents.has(r));
    strictTreeStats = { total: all.length, linked: parents.size, roots: roots.length, maxDepth: 0 };

    const summary = el('div', { class: 'v2x-st-summary' }, [
      el('strong', { text: '楼中楼（只按明确规则）' }),
      el('span', { text: `${parents.size} 条挂入父回复 · ${all.length - parents.size} 条顶层 · 彩色竖线对应各层缩进，层级不限、缩进最多 6 层` }),
    ]);
    const expandAllBtn = button('全部展开', () => {
      collapsedStrictNodes = new WeakSet();
      renderStrictTree();
      applyFilters();
    });
    const collapseDeepBtn = button('只留顶层', () => {
      for (const r of all) if (children.get(r).length) collapsedStrictNodes.add(r);
      renderStrictTree();
      applyFilters();
    });
    summary.append(expandAllBtn, collapseDeepBtn);
    strictTreeContainer.append(summary);

    const emit = (reply, depth, ancestorKeys, ancestorFloors) => {
      strictTreeStats.maxDepth = Math.max(strictTreeStats.maxDepth, depth);
      const meta = getMeta(reply);
      const kids = children.get(reply) || [];
      const collapsed = collapsedStrictNodes.has(reply);
      const entry = el('div', { class: `v2x-tree-entry${depth > 0 ? ' v2x-tree-child' : ''}` });
      entry.dataset.v2xKey = keyOf.get(reply);
      entry.dataset.v2xFloor = String(meta.floor);
      entry.dataset.v2xAuthor = meta.author;
      entry.dataset.v2xDepth = String(depth);
      entry.dataset.v2xAncestors = JSON.stringify(ancestorKeys);
      const visualDepth = Math.min(depth, 6);
      entry.style.marginLeft = '0';
      entry.style.paddingLeft = `${visualDepth * 24}px`;
      for (let level = 0; level < visualDepth; level++) {
        const line = el('span', { class: 'v2x-guide-line' });
        line.style.left = `${level * 24 + 7}px`;
        line.style.backgroundColor = TREE_LEVEL_COLORS[level % TREE_LEVEL_COLORS.length];
        entry.append(line);
      }

      const bar = el('div', { class: 'v2x-tree-entry-bar' });
      const rel = relations.get(reply);
      if (rel) {
        const goParentFloor = () => { jumpToFloorOrLoad(rel.floor); };
        bar.append(el('span', {
          class: `v2x-tree-rel-tag v2x-rel-jump ${rel.kind === 'floor' ? 'v2x-floor-tag' : 'v2x-mention-tag'}`,
          text: rel.kind === 'floor' ? `指定回复原 ${rel.floor} 楼` : `@${rel.username} · 接其原 ${rel.floor} 楼回复`,
          role: 'button',
          tabindex: '0',
          title: `点击跳到原 ${rel.floor} 楼（可用工具栏“返回位置”跳回）`,
          onclick: goParentFloor,
          onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goParentFloor(); } },
        }));
        if (depth > 6) {
          const pathFloors = [...ancestorFloors, rel.floor].slice(-4);
          bar.append(el('span', { class: 'v2x-tree-path', text: `路径：${pathFloors.join(' › ')}` }));
        }
      } else if (kids.length) {
        bar.append(el('span', { class: 'v2x-tree-rel-tag', text: `对话起点 · 原 ${meta.floor} 楼` }));
      } else {
        bar.append(el('span', { class: 'v2x-tree-path', text: '原位置（无指定楼层或有效 @ 父楼层）' }));
      }

      if (kids.length) {
        bar.append(button(collapsed ? `展开 ${kids.length} 条` : `收起 ${kids.length} 条`, () => {
          if (collapsedStrictNodes.has(reply)) collapsedStrictNodes.delete(reply);
          else collapsedStrictNodes.add(reply);
          renderStrictTree();
          applyFilters();
        }, 'v2x-btn v2x-tree-collapse-btn'));
      }
      entry.append(bar);
      const clone = makeClone(reply);
      clone.querySelectorAll('.v2x-related-btn, .v2x-context').forEach(node => node.remove());
      const cardWrap = el('div', { class: 'v2x-tree-card-wrap' }, [clone]);
      cardWrap.style.setProperty('--v2x-node-color', TREE_LEVEL_COLORS[depth % TREE_LEVEL_COLORS.length]);
      entry.append(cardWrap);
      strictTreeContainer.append(entry);

      if (!collapsed) {
        for (const child of kids) {
          emit(child, depth + 1, [...ancestorKeys, keyOf.get(reply)], [...ancestorFloors, meta.floor]);
        }
      }
    };

    for (const root of roots) emit(root, 0, [], []);
    applyFilters();
  }

  function getCurrentUsername() {
    const links = Array.from(document.querySelectorAll('#Top a[href^="/member/"], a[href^="/member/"]'));
    const nav = links.find(a => !a.querySelector('img') && /^[A-Za-z0-9_-]{2,32}$/.test(a.textContent.trim()) && (a.getBoundingClientRect().top + window.scrollY) < 75);
    return nav ? nav.textContent.trim() : '';
  }

  function buildCardActionGroup(reply) {
    const group = el('div', { class: 'v2x-card-actions' });
    group.append(
      el('button', { type: 'button', class: 'v2x-qr-card-btn', text: '回复', title: '原地快捷回复（快捷键 R）' }),
      el('button', { type: 'button', class: 'v2x-hide-btn', text: '隐藏', title: '隐藏（原生功能）' }),
    );
    const heartBtn = el('button', { type: 'button', class: 'v2x-thank-btn' });
    heartBtn.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M12 20.3 4.9 13.2C1.5 9.8 3.5 4.4 7.7 4.1c2.2-.1 3.4 1 4.3 2.3.9-1.3 2.1-2.4 4.3-2.3 4.2.3 6.2 5.7 2.8 9.1L12 20.3z"/></svg>';
    group.append(heartBtn);
    syncCardActionGroup(reply, group);
    return group;
  }

  function getNativeThankArea(orig) {
    if (!orig) return null;
    return orig.querySelector('.thank_area') || orig.querySelector('[id^="thank_area_"]');
  }

  // 官方 thankReply 会把 thank_area 的 innerHTML 整体换成“感谢已发送”，
  // 抹掉里面的“隐藏”链接；刷新后服务端对已感谢回复也只输出“感谢已发送”。
  // 因此这里缓存原生 onclick，并在缺失时按原生格式重建 ignoreReply 调用。
  const hideOnclickCache = new WeakMap();

  function findNativeHideLink(area) {
    if (!area) return null;
    return area.querySelector('a[onclick*="ignoreReply"]')
      || Array.from(area.querySelectorAll('a')).find(a => !a.getAttribute('onclick')?.includes('thankReply') && a.textContent.includes('隐藏'))
      || null;
  }

  function getHideOnclick(orig, area = null) {
    const curArea = area || getNativeThankArea(orig);
    const nativeLink = findNativeHideLink(curArea);
    if (nativeLink) {
      const code = nativeLink.getAttribute('onclick') || '';
      if (code.includes('ignoreReply')) {
        hideOnclickCache.set(orig, code);
        return code;
      }
    }
    if (orig && hideOnclickCache.has(orig)) return hideOnclickCache.get(orig);
    if (!orig) return '';
    const m = String(orig.id || '').match(/r_(\d+)/) || String(orig.id || '').match(/(\d{5,})/);
    const replyId = m ? Number(m[1]) : (getMeta(orig).id || 0);
    const token = document.querySelector('input[name="once"]')?.value || '';
    if (!replyId || !token) return '';
    const author = String(getMeta(orig).author || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    return `if (confirm('确认要不再显示来自 @${author} 的这条回复？')) { ignoreReply(${replyId}, '${token}'); }`;
  }

  function runNativeHide(orig) {
    const area = getNativeThankArea(orig);
    const nativeBtn = findNativeHideLink(area);
    if (nativeBtn) {
      const oldHref = nativeBtn.getAttribute('href');
      nativeBtn.removeAttribute('href');
      try { nativeBtn.click(); } finally { if (oldHref !== null) nativeBtn.setAttribute('href', oldHref); }
      return true;
    }
    const code = getHideOnclick(orig, area);
    if (!code) return false;
    const tmp = document.createElement('a');
    tmp.setAttribute('onclick', code);
    tmp.style.display = 'none';
    // 挂到原回复内部（不可见），确保内联事件处理器在页面作用域正常执行
    (area || orig).appendChild(tmp);
    try { tmp.click(); } finally { tmp.remove(); }
    return true;
  }

  function syncCardActionGroup(reply, groupEl = null) {
    const group = groupEl || reply.querySelector(':scope > .v2x-card-actions');
    if (!group) return;
    const floor = getMeta(reply).floor || Number(reply.dataset.v2xFloor);
    const orig = findReplyByFloor(floor) || reply;
    const area = getNativeThankArea(orig);
    const nativeHide = findNativeHideLink(area);
    const hideCode = getHideOnclick(orig, area);
    const nativeThank = area ? area.querySelector('a[onclick*="thankReply"]') : null;
    const hideBtn = group.querySelector('.v2x-hide-btn');
    const heartBtn = group.querySelector('.v2x-thank-btn');
    if (hideBtn) {
      hideBtn.disabled = !hideCode;
      hideBtn.textContent = nativeHide && nativeHide.textContent.trim() ? nativeHide.textContent.trim() : '隐藏';
      hideBtn.title = '隐藏（调用原生功能）';
    }
    if (heartBtn) {
      const author = getMeta(orig).author || getMeta(reply).author;
      const isOwn = !!author && author === getCurrentUsername();
      const thanked = (!!area && (area.classList.contains('thanked') || area.textContent.includes('感谢已发送')))
        || Array.from(document.querySelectorAll(`.v2x-reply[data-v2x-floor="${floor}"]`)).some(c => {
          const a = getNativeThankArea(c);
          return !!a && (a.classList.contains('thanked') || a.textContent.includes('感谢已发送'));
        });
      if (isOwn) {
        heartBtn.disabled = true;
        heartBtn.classList.remove('v2x-thanked');
        heartBtn.title = '自己的回复无需感谢';
      } else if (thanked || !nativeThank) {
        heartBtn.disabled = true;
        heartBtn.classList.add('v2x-thanked');
        heartBtn.title = thanked ? '感谢已发送' : '已感谢过';
      } else {
        heartBtn.disabled = false;
        heartBtn.classList.remove('v2x-thanked');
        heartBtn.title = '感谢回复者（原生 10 铜币确认）';
      }
    }
  }

  const thankObservers = new Map();
  function watchNativeThankArea(floor, area) {
    if (!area || thankObservers.has(floor)) return;
    let scheduled = false;
    const obs = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        syncAllCardGroups(floor);
      });
    });
    obs.observe(area, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
    thankObservers.set(floor, obs);
  }

  function proxyNativeThankOrHide(btn, kind) {
    const card = btn.closest('.v2x-reply');
    if (!card) return;
    const floor = getMeta(card).floor || Number(card.dataset.v2xFloor);
    const orig = findReplyByFloor(floor) || card;
    const area = getNativeThankArea(orig);
    if (!area) return;
    watchNativeThankArea(floor, area);
    if (kind === 'hide') {
      const ok = runNativeHide(orig);
      if (!ok) { syncAllCardGroups(floor); return; }
      for (const ms of [200, 800, 2000]) {
        setTimeout(() => {
          const hiddenNow = !orig.isConnected || orig.style.display === 'none' || orig.offsetParent === null;
          if (hiddenNow && strictTreeMode) { renderStrictTree(); applyFilters(); }
          else syncAllCardGroups(floor);
        }, ms);
      }
      return;
    }
    const nativeBtn = area.querySelector('a[onclick*="thankReply"]');
    if (!nativeBtn) { syncAllCardGroups(floor); return; }
    const oldHref = nativeBtn.getAttribute('href');
    nativeBtn.removeAttribute('href');
    try { nativeBtn.click(); } finally { if (oldHref !== null) nativeBtn.setAttribute('href', oldHref); }
    syncAllCardGroups(floor);
    for (const ms of [300, 800, 1500, 3000, 5000, 8000]) {
      setTimeout(() => {
        const curArea = getNativeThankArea(orig);
        if (curArea) watchNativeThankArea(floor, curArea);
        syncAllCardGroups(floor);
      }, ms);
    }
  }

  function syncAllCardGroups(floor) {
    document.querySelectorAll(`.v2x-reply[data-v2x-floor="${floor}"]`).forEach(c => syncCardActionGroup(c));
  }

  const qrDrafts = new Map();
  let activeQrBox = null;
  let hoveredQrFloor = 0;

  function getQrCandidateAuthors() {
    const counts = new Map();
    for (const r of getReplies()) {
      const name = getMeta(r).author;
      if (name && name !== '未知用户') counts.set(name, (counts.get(name) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name]) => name);
  }

  function closeActiveQuickReply(saveDraft = true) {
    if (!activeQrBox) return;
    const box = activeQrBox;
    activeQrBox = null;
    const ta = box.querySelector('.v2x-qr-textarea');
    const reply = box._v2xAnchorReply;
    if (saveDraft && ta && reply) qrDrafts.set(reply, ta.value);
    box.remove();
  }

  async function submitQuickReply(anchorReply, textarea, statusEl, submitBtn, cancelBtn) {
    const text = textarea.value.trim();
    if (!text) {
      statusEl.textContent = '内容不能为空';
      statusEl.className = 'v2x-qr-status v2x-qr-err';
      return;
    }
    const form = document.querySelector('form[action*="/t/"]') || [...document.querySelectorAll('form')].find(f => f.querySelector('textarea[name="content"]'));
    if (!form) {
      statusEl.textContent = '找不到原生回复表单';
      statusEl.className = 'v2x-qr-status v2x-qr-err';
      return;
    }
    submitBtn.disabled = true;
    cancelBtn.disabled = true;
    statusEl.className = 'v2x-qr-status';
    statusEl.textContent = '正在发送…';
    try {
      let onceVal = form.elements.once?.value || '';
      try {
        const r0 = await fetch(`/t/${topicId}?p=1`, { credentials: 'same-origin', cache: 'no-store' });
        if (r0.ok) {
          const d0 = new DOMParser().parseFromString(await r0.text(), 'text/html');
          const freshOnce = d0.querySelector('input[name="once"]')?.value;
          if (freshOnce) onceVal = freshOnce;
        }
      } catch (_) {}
      const params = new URLSearchParams();
      params.set('content', text);
      params.set('once', onceVal);
      params.set('parent_id', String(getMeta(anchorReply).id || ''));
      params.set('return_to_page', form.elements.return_to_page?.value || '1');
      const action = form.getAttribute('action') || `/t/${topicId}`;
      const response = await fetch(action, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        body: params,
      });
      if (response.redirected) throw new Error('登录状态已失效，请刷新页面后重试');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      let data;
      try { data = await response.json(); } catch (_) { throw new Error('服务器未返回 JSON（可能触发限流或验证）'); }
      if (!data || !data.success) {
        throw new Error(data?.message || data?.error || '发送失败（可能回复过于频繁或内容被拦截）');
      }
      if (form.elements.once && onceVal) form.elements.once.value = onceVal;
      qrDrafts.delete(anchorReply);
      statusEl.textContent = '发送成功，正在定位新回复…';
      statusEl.className = 'v2x-qr-status v2x-qr-ok';
      closeActiveQuickReply(false);

      const newId = Number(data.reply_id) || 0;
      try {
        const postUrl = data.url || location.pathname;
        const res2 = await fetch(postUrl, { credentials: 'same-origin' });
        if (res2.ok) {
          const fetched = parseFetchedReplies(await res2.text());
          const pNum = Number(new URL(postUrl, location.origin).searchParams.get('p')) || 1;
          loadedPages.add(pNum);
          if (fetched.length) {
            appendFetchedReplies(fetched, `第 ${pNum} 页（同步最新回复）`);
            enhanceAll();
            rebuildUserPanel();
            updateLoadButton();
          }
        }
      } catch (err) {
        console.warn('[v2exerer] 同步新回复失败，尝试按页加载:', err);
      }
      const u = new URL(location.href);
      if (newId) u.hash = `#r_${newId}`;
      history.replaceState(null, '', u.href);
      const target = (newId ? findReplyById(newId) : null) || (newId ? await ensureReplyByIdLoaded(newId) : null);
      if (target) {
        jumpToReply(target, false, 'smooth');
        const f = getMeta(target).floor;
        setTimeout(() => {
          const visual = (strictTreeMode && strictTreeContainer && strictTreeContainer.querySelector(`.v2x-tree-entry[data-v2x-floor="${f}"]`)) || target;
          if (visual) {
            scrollToEntryBelowToolbar(visual, 'auto');
            flashTargetCard(visual);
          }
        }, 900);
      } else {
        window.location.reload();
      }
    } catch (err) {
      submitBtn.disabled = false;
      cancelBtn.disabled = false;
      statusEl.textContent = String(err?.message || err);
      statusEl.className = 'v2x-qr-status v2x-qr-err';
    }
  }

  function openQuickReplyByFloor(floor) {
    const reply = findReplyByFloor(Number(floor));
    if (!reply) return;
    const meta = getMeta(reply);
    if (!strictTreeMode && reply.style.display === 'none') {
      onlyOP = false;
      selectedUsers.clear();
      applyFilters();
    }

    let host = null;
    let insertAfter = null;
    if (strictTreeMode && strictTreeContainer) {
      const entry = strictTreeContainer.querySelector(`.v2x-tree-entry[data-v2x-floor="${floor}"]`);
      if (entry) {
        const existing = entry.querySelector(':scope > .v2x-quick-reply');
        if (existing) {
          if (activeQrBox === existing) { closeActiveQuickReply(true); return; }
          closeActiveQuickReply(true);
        }
        host = entry;
        insertAfter = entry.querySelector(':scope > .v2x-tree-card-wrap');
      }
    }
    if (!host) {
      const existing = reply.querySelector(':scope > .v2x-quick-reply');
      if (existing) {
        if (activeQrBox === existing) { closeActiveQuickReply(true); return; }
        closeActiveQuickReply(true);
      }
      host = reply;
      insertAfter = reply;
    }
    closeActiveQuickReply(true);

    const textarea = el('textarea', {
      class: 'v2x-qr-textarea', rows: '3',
      placeholder: `回复 @${meta.author}（Ctrl+Enter 发送，Esc 收起）`,
      'aria-label': '快捷回复输入框',
    });
    textarea.value = qrDrafts.has(reply) ? qrDrafts.get(reply) : `@${meta.author} #${meta.floor} `;

    const mentionBox = el('div', { class: 'v2x-qr-mention-box' });
    mentionBox.hidden = true;
    let mentionState = { items: [], start: 0, end: 0, active: 0 };

    const statusEl = el('span', { class: 'v2x-qr-status', text: '' });
    const submitBtn = button('发送', () => submitQuickReply(reply, textarea, statusEl, submitBtn, cancelBtn), 'v2x-btn v2x-qr-submit');
    const cancelBtn = button('取消', () => closeActiveQuickReply(true), 'v2x-btn');
    const fallbackBtn = button('底部编辑', () => {
      const draft = textarea.value;
      const nativeTa = form_textarea();
      closeActiveQuickReply(true);
      if (nativeTa) {
        nativeTa.value = draft;
        nativeTa.focus();
        nativeTa.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 'v2x-btn');
    fallbackBtn.title = '把内容填入页面底部的原生回复框';
    function form_textarea() {
      const form = document.querySelector('form[action*="/t/"]');
      return form?.elements?.content || document.querySelector('textarea[name="content"]');
    }

    function hideMentions() {
      mentionBox.hidden = true;
      mentionState.items = [];
    }

    function applyMention(index) {
      const name = mentionState.items[index];
      if (!name) return;
      const pos = textarea.selectionStart;
      const before = textarea.value.slice(0, mentionState.start);
      const after = textarea.value.slice(pos);
      const insert = `@${name} `;
      textarea.value = before + insert + after;
      const newPos = (before + insert).length;
      textarea.focus();
      textarea.setSelectionRange(newPos, newPos);
      qrDrafts.set(reply, textarea.value);
      hideMentions();
    }

    function updateMentions() {
      const pos = textarea.selectionStart;
      const before = textarea.value.slice(0, pos);
      const m = before.match(/(?:^|[\s\n])@([A-Za-z0-9_-]{0,31})$/);
      if (!m) { hideMentions(); return; }
      const query = m[1].toLowerCase();
      const start = pos - m[1].length - 1;
      const all = getQrCandidateAuthors();
      const items = all.filter(name => name.toLowerCase().startsWith(query)).slice(0, 8);
      if (!items.length) { hideMentions(); return; }
      mentionState = { items, start, end: pos, active: 0 };
      mentionBox.replaceChildren();
      items.forEach((name, i) => {
        const item = el('div', { class: `v2x-qr-m-item${i === 0 ? ' v2x-qr-m-active' : ''}`, text: name });
        item.addEventListener('mousedown', e => { e.preventDefault(); applyMention(i); });
        mentionBox.append(item);
      });
      mentionBox.hidden = false;
      positionMentionBox();
    }

    function positionMentionBox() {
      mentionBox.style.left = '8px';
      mentionBox.style.top = `${textarea.offsetTop + textarea.offsetHeight + 2}px`;
    }

    function highlightMentionItem() {
      Array.from(mentionBox.children).forEach((node, i) => {
        node.classList.toggle('v2x-qr-m-active', i === mentionState.active);
      });
    }

    textarea.addEventListener('input', () => {
      qrDrafts.set(reply, textarea.value);
      statusEl.textContent = '';
      updateMentions();
    });
    textarea.addEventListener('click', updateMentions);
    textarea.addEventListener('keydown', event => {
      if (!mentionBox.hidden && mentionState.items.length) {
        if (event.key === 'ArrowDown') { event.preventDefault(); mentionState.active = (mentionState.active + 1) % mentionState.items.length; highlightMentionItem(); return; }
        if (event.key === 'ArrowUp') { event.preventDefault(); mentionState.active = (mentionState.active - 1 + mentionState.items.length) % mentionState.items.length; highlightMentionItem(); return; }
        if (event.key === 'Enter' && !event.ctrlKey && !event.metaKey || event.key === 'Tab') { event.preventDefault(); applyMention(mentionState.active); return; }
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); hideMentions(); return; }
      }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        submitQuickReply(reply, textarea, statusEl, submitBtn, cancelBtn);
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeActiveQuickReply(true);
      }
    });

    const footer = el('div', { class: 'v2x-qr-footer' }, [
      submitBtn, cancelBtn, fallbackBtn, statusEl,
      el('span', { class: 'v2x-qr-hint', text: 'Ctrl+Enter 发送 · Esc 收起' }),
    ]);
    const box = el('div', { class: 'v2x-quick-reply', dataset: { v2xQrFloor: String(meta.floor) } }, [textarea, mentionBox, footer]);
    box._v2xAnchorReply = reply;
    box.style.setProperty('--v2x-node-color', TREE_LEVEL_COLORS[(Number(strictTreeContainer && host.classList.contains('v2x-tree-entry') ? host.dataset.v2xDepth || 0 : 0)) % TREE_LEVEL_COLORS.length]);
    if (insertAfter && insertAfter.parentElement === host) host.insertBefore(box, insertAfter.nextSibling);
    else host.append(box);
    activeQrBox = box;
    positionMentionBox();
    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    textarea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function makeClone(reply) {
    const clone = reply.cloneNode(true);
    const meta = getMeta(reply);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    clone.classList.remove('v2x-flash');
    clone.classList.add('v2x-clone');
    clone.style.display = '';
    clone.dataset.v2xClone = '1';
    clone.dataset.v2xAuthor = meta.author;
    clone.dataset.v2xFloor = String(meta.floor);
    return clone;
  }

  function renderConversation() {
    if (!conversationTree || !conversationMode || renderingTree) return;
    renderingTree = true;
    try {
      const all = getReplies();
      const indexOf = new Map(all.map((r, i) => [r, i]));
      const parents = new Map();
      for (const reply of all) {
        const rel = getRelation(reply);
        if (!rel?.target) continue;
        const pIndex = indexOf.get(rel.target);
        const rIndex = indexOf.get(reply);
        if (pIndex === undefined || pIndex >= rIndex) continue;
        // @ 关系只把较近回复归入同一对话，避免把旧楼层强行拉成一长串。
        if (rel.kind === 'mention' && (rel.distance || 999) > 60) continue;
        parents.set(reply, rel.target);
      }

      const roots = [];
      const children = new Map();
      for (const reply of all) {
        const parent = parents.get(reply);
        if (!parent) {
          roots.push(reply);
          continue;
        }
        let root = parent;
        const seen = new Set([reply]);
        while (parents.get(root) && !seen.has(root)) {
          seen.add(root);
          root = parents.get(root);
        }
        if (!children.has(root)) children.set(root, []);
        children.get(root).push(reply);
      }

      conversationTree.replaceChildren();
      let childCount = 0;
      for (const childList of children.values()) childCount += childList.length;
      const summary = el('div', { class: 'v2x-tree-summary', text: `对话视图：${roots.length} 个主条目 · ${childCount} 条归入对话 · 保留原楼层号。虚线上下文表示按 @ 推测的关系，可点击核对。` });
      conversationTree.append(summary);

      for (const root of roots) {
        const group = el('div', { class: 'v2x-thread' });
        group.append(makeClone(root));
        const list = children.get(root) || [];
        if (list.length) {
          const childWrap = el('div', { class: 'v2x-children' });
          const body = el('div', { class: 'v2x-thread-children' });
          if (collapsedThreads.has(root)) body.classList.add('v2x-collapsed');
          const toggle = button('', () => {
            if (collapsedThreads.has(root)) collapsedThreads.delete(root);
            else collapsedThreads.add(root);
            body.classList.toggle('v2x-collapsed', collapsedThreads.has(root));
            toggle.textContent = `${collapsedThreads.has(root) ? '▸ 展开' : '▾ 收起'} ${list.length} 条归入回复（原楼层顺序）`;
          }, 'v2x-thread-toggle');
          toggle.textContent = `${collapsedThreads.has(root) ? '▸ 展开' : '▾ 收起'} ${list.length} 条归入回复（原楼层顺序）`;
          for (const child of list) body.append(makeClone(child));
          childWrap.append(toggle, body);
          group.append(childWrap);
        }
        conversationTree.append(group);
      }
      applyFilters();
    } finally {
      renderingTree = false;
    }
  }

  function setConversationMode(enabled, save = true) {
    conversationMode = !!enabled;
    settings.viewMode = conversationMode ? 'conversation' : 'flat';
    if (save) gmSet(SETTINGS_KEY, settings);
    const toggle = toolbar?.querySelector('[data-v2x-conversation]');
    if (toggle) toggle.classList.toggle('v2x-active', conversationMode);
    syncNativeListVisibility();
    if (conversationMode) {
      if (!conversationTree || !conversationTree.isConnected) {
        conversationTree?.remove();
        conversationTree = el('div', { class: 'v2x-conversation-tree', id: 'v2exerer-conversation' });
        if (settingsPanel) settingsPanel.insertAdjacentElement('afterend', conversationTree);
        else (document.getElementById('topic-replies') || replyBox).insertAdjacentElement('beforebegin', conversationTree);
      }
      conversationTree.style.display = '';
      renderConversation();
    } else {
      if (conversationTree) conversationTree.style.display = 'none';
      applyFilters();
    }
  }

  function applyFilters() {
    const all = getReplies();
    let shown = 0;
    const op = getOPName();
    for (const reply of all) {
      const meta = getMeta(reply);
      const visible = (!onlyOP || meta.author === op) && (!selectedUsers.size || selectedUsers.has(meta.author));
      reply.style.display = visible ? '' : 'none';
      if (visible) shown++;
    }
    if (conversationTree) {
      conversationTree.querySelectorAll('.v2x-clone').forEach(clone => {
        const author = clone.dataset.v2xAuthor || '';
        const visible = (!onlyOP || author === op) && (!selectedUsers.size || selectedUsers.has(author));
        clone.style.display = visible ? '' : 'none';
      });
    }
    if (strictTreeContainer) {
      const entries = Array.from(strictTreeContainer.querySelectorAll('.v2x-tree-entry'));
      const keep = new Set();
      for (const entry of entries) {
        const author = entry.dataset.v2xAuthor || '';
        const visible = (!onlyOP || author === op) && (!selectedUsers.size || selectedUsers.has(author));
        if (visible) keep.add(entry.dataset.v2xKey);
      }
      if (onlyOP || selectedUsers.size) {
        for (const entry of entries) {
          if (!keep.has(entry.dataset.v2xKey)) continue;
          try { JSON.parse(entry.dataset.v2xAncestors || '[]').forEach(key => keep.add(key)); } catch (_) {}
        }
      }
      for (const entry of entries) entry.style.display = keep.has(entry.dataset.v2xKey) ? '' : 'none';
    }
    const count = toolbar?.querySelector('[data-v2x-count]');
    if (count) count.textContent = shown === all.length ? `${all.length} 条` : `显示 ${shown}/${all.length}`;
    toolbar?.querySelector('[data-v2x-only-op]')?.classList.toggle('v2x-active', onlyOP);
  }

  function rebuildUserPanel() {
    if (!userPanel) return;
    const list = userPanel.querySelector('.v2x-user-list');
    if (!list) return;
    const authors = [...new Set(getReplies().map(r => getMeta(r).author))].sort((a, b) => a.localeCompare(b, 'zh-CN'));
    list.replaceChildren();
    for (const author of authors) {
      const input = el('input', { type: 'checkbox', value: author });
      input.checked = selectedUsers.has(author);
      input.addEventListener('change', () => {
        if (input.checked) selectedUsers.add(author);
        else selectedUsers.delete(author);
        applyFilters();
      });
      list.append(el('label', { class: 'v2x-check' }, [input, el('span', { text: author })]));
    }
  }

  function buildToolbar() {
    if (toolbar || !replyBox) return;
    const bar = el('div', { class: 'v2x-toolbar', id: 'v2exerer-toolbar' });
    const convBtn = button('对话视图', () => setConversationMode(!conversationMode));
    convBtn.dataset.v2xConversation = '1';
    convBtn.title = '按回复关系分组；也可切回原始楼层顺序';
    const opBtn = button('只看楼主', () => { onlyOP = !onlyOP; applyFilters(); });
    opBtn.dataset.v2xOnlyOp = '1';

    const densityBtns = ['compact', 'comfortable'].map(density => {
      const b = button(density === 'compact' ? '紧凑' : '舒适', () => setDensity(density), 'v2x-density-btn');
      b.dataset.density = density;
      return b;
    });

    const usersBtn = button('按用户筛选', () => {
      settingsPanel.style.display = 'none';
      userPanel.style.display = userPanel.style.display === 'none' ? '' : 'none';
      if (userPanel.style.display !== 'none') rebuildUserPanel();
    });
    const settingsBtn = button('设置', () => {
      userPanel.style.display = 'none';
      settingsPanel.style.display = settingsPanel.style.display === 'none' ? '' : 'none';
    });
    const resumeBtn = button(resumeFloor > 1 ? `继续上次 ${resumeFloor} 楼` : '回到顶部', () => {
      if (resumeFloor > 1 && findReplyByFloor(resumeFloor)) jumpToReply(findReplyByFloor(resumeFloor));
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    const backBtn = button('返回位置', () => {
      const prev = positionHistory.pop();
      if (prev) {
        const target = prev.floor ? findReplyByFloor(prev.floor) : null;
        if (target) jumpToReply(target, false);
        else window.scrollTo({ top: prev.scrollY, behavior: 'smooth' });
      }
      backBtn.disabled = positionHistory.length === 0;
    });
    backBtn.disabled = true;
    backBtn.dataset.v2xBack = '1';

    const loadBtn = button('加载全部回复', () => {
      if (loadingAll) loadAbort?.abort();
      else loadAll();
    }, 'v2x-btn');
    loadBtn.dataset.v2xLoad = '1';
    const status = el('span', { id: 'v2x-status', text: '' });
    const count = el('span', { class: 'v2x-count', 'data-v2x-count': '1' });

    bar.append(
      el('span', { class: 'v2x-brand', text: 'v2exerer' }),
      (() => {
        const b = button('楼中楼：开', () => setStrictTreeMode(!strictTreeMode));
        b.dataset.v2xStrictTreeToggle = '1';
        b.classList.add('v2x-active');
        return b;
      })(),
      ...densityBtns,
      el('span', { class: 'v2x-sep' }),
      opBtn,
      usersBtn,
      settingsBtn,
      el('span', { class: 'v2x-sep' }),
      resumeBtn,
      backBtn,
      el('span', { class: 'v2x-spacer' }),
      count,
      status,
      loadBtn,
    );

    userPanel = el('div', { class: 'v2x-popover', style: 'display:none' }, [
      el('div', { class: 'v2x-panel-actions' }, [
        el('strong', { text: '按回复用户筛选（多选）' }),
        button('全选', () => {
          selectedUsers = new Set(getReplies().map(r => getMeta(r).author));
          rebuildUserPanel();
          applyFilters();
        }),
        button('清空选择', () => { selectedUsers.clear(); rebuildUserPanel(); applyFilters(); }),
        el('span', { class: 'v2x-note', text: '清空选择即显示全部用户；筛选不会改变原始楼层号。' }),
      ]),
      el('div', { class: 'v2x-user-list' }),
    ]);

    settingsPanel = el('div', { class: 'v2x-popover', style: 'display:none' });
    const options = [
      ['inlineContext', '显示一行回复上下文摘要'],
      ['foldLong', '折叠长回复（约 15 行以上）'],
      ['hoverPreview', '@ 用户与楼层的悬浮预览'],
      ['savePosition', '自动保存阅读位置与新回复标记'],
    ];
    const wrap = el('div', { class: 'v2x-panel-actions' });
    for (const [key, label] of options) {
      const input = el('input', { type: 'checkbox' });
      input.checked = !!settings[key];
      input.addEventListener('change', () => {
        settings[key] = input.checked;
        gmSet(SETTINGS_KEY, settings);
        if (key === 'foldLong') {
          getReplies().forEach(reply => expandedReplies.delete(reply));
          getReplies().forEach(refreshFoldState);
        }
        if (key === 'hoverPreview' && !input.checked) hidePreview();
        if (key === 'inlineContext') {
          getReplies().forEach(insertInlineContext);
          if (conversationMode) renderConversation();
        }
      });
      wrap.append(el('label', { class: 'v2x-check' }, [input, el('span', { text: label })]));
    }
    settingsPanel.append(wrap, el('div', { class: 'v2x-note', text: '“加载全部”按页顺序请求，约每页间隔 0.5 秒，可随时取消。图片点击可展开原尺寸（部分外链需 Shift 点击）。' }));

    const anchor = document.getElementById('topic-replies') || replyBox;
    anchor.insertAdjacentElement('beforebegin', bar);
    bar.insertAdjacentElement('afterend', userPanel);
    userPanel.insertAdjacentElement('afterend', settingsPanel);
    toolbar = bar;
    setDensity(settings.density, false);
    updateLoadButton();
    rebuildUserPanel();
  }

  function setDensity(density, save = true) {
    settings.density = density === 'comfortable' ? 'comfortable' : 'compact';
    document.documentElement.classList.toggle('v2x-density-compact', settings.density === 'compact');
    document.documentElement.classList.toggle('v2x-density-comfortable', settings.density === 'comfortable');
    toolbar?.querySelectorAll('.v2x-density-btn').forEach(b => b.classList.toggle('v2x-active', b.dataset.density === settings.density));
    if (save) gmSet(SETTINGS_KEY, settings);
  }

  function getJumpTopOffset() {
    const bar = toolbar || document.getElementById('v2exerer-toolbar');
    const h = bar ? bar.getBoundingClientRect().height : 0;
    return Math.ceil(Math.max(h, 60) + 20);
  }

  function scrollToEntryBelowToolbar(visual, behavior = 'smooth') {
    if (!visual) return;
    const targetY = visual.getBoundingClientRect().top + window.scrollY - getJumpTopOffset();
    window.scrollTo({ top: Math.max(0, targetY), behavior });
  }

  function jumpToReply(reply, push = true, behavior = 'smooth') {
    if (!reply) return;
    const floor = getMeta(reply).floor;
    if (strictTreeMode && strictTreeContainer) {
      onlyOP = false;
      selectedUsers.clear();
      collapsedStrictNodes = new WeakSet();
      renderStrictTree();
      applyFilters();
      rebuildUserPanel();
      const visual = strictTreeContainer.querySelector(`.v2x-tree-entry[data-v2x-floor="${floor}"]`) || reply;
      if (push) {
        const pool = Array.from(strictTreeContainer.querySelectorAll('.v2x-tree-entry')).filter(e => e.style.display !== 'none');
        const current = pool.find(e => e.getBoundingClientRect().bottom > 120) || visual;
        positionHistory.push({ floor: Number(current.dataset.v2xFloor) || floor, scrollY: window.scrollY });
        if (positionHistory.length > 30) positionHistory.shift();
        const back = toolbar?.querySelector('[data-v2x-back]');
        if (back) back.disabled = false;
      }
      scrollToEntryBelowToolbar(visual, behavior);
      flashTargetCard(visual);
      return;
    }
    if (reply.style.display === 'none') {
      onlyOP = false;
      selectedUsers.clear();
      applyFilters();
      rebuildUserPanel();
    }
    let visual = reply;
    if (conversationMode && conversationTree) {
      const clone = Array.from(conversationTree.querySelectorAll('.v2x-clone')).find(c => Number(c.dataset.v2xFloor) === floor);
      if (clone) visual = clone;
    }
    if (push) {
      const pool = conversationMode && conversationTree
        ? Array.from(conversationTree.querySelectorAll('.v2x-clone')).filter(r => r.style.display !== 'none')
        : getReplies().filter(r => r.style.display !== 'none');
      const current = pool.find(r => r.getBoundingClientRect().bottom > 120) || visual;
      const currentFloor = conversationMode && visual.classList.contains('v2x-clone') ? Number(current.dataset.v2xFloor) : getMeta(current).floor;
      positionHistory.push({ floor: currentFloor, scrollY: window.scrollY });
      if (positionHistory.length > 30) positionHistory.shift();
      const back = toolbar?.querySelector('[data-v2x-back]');
      if (back) back.disabled = false;
    }
    scrollToEntryBelowToolbar(visual, behavior);
    flashTargetCard(visual);
  }

  function flashTargetCard(visual) {
    if (!visual) return;
    const card = visual.classList?.contains('cell')
      ? visual
      : (visual.querySelector?.(':scope > .v2x-tree-card-wrap .cell') || visual.querySelector?.('.v2x-reply.cell') || visual.querySelector?.('.cell') || visual);
    document.querySelectorAll('.v2x-flash').forEach(node => { if (node !== card) node.classList.remove('v2x-flash'); });
    card.classList.remove('v2x-flash');
    void card.offsetWidth;
    card.classList.add('v2x-flash');
  }

  async function ensureFloorLoaded(floor) {
    let target = findReplyByFloor(floor);
    if (target) return target;
    const info = pageInfo();
    if (info.maxPage <= 1 || loadedPages.size >= info.maxPage) return null;
    const guessed = Math.min(info.maxPage, Math.max(1, Math.ceil(floor / 100)));
    const candidates = [];
    for (let p = 1; p <= info.maxPage; p++) if (!loadedPages.has(p)) candidates.push(p);
    candidates.sort((a, b) => (Math.abs(a - guessed) - Math.abs(b - guessed)) || a - b);
    const toTry = candidates.slice(0, 8);
    const status = toolbar?.querySelector('#v2x-status');
    for (let i = 0; i < toTry.length; i++) {
      const p = toTry[i];
      if (status) status.textContent = `正在定位 ${floor} 楼（加载第 ${p} 页…）`;
      try {
        const u = new URL(location.href);
        u.searchParams.set('p', String(p));
        u.hash = '';
        const res = await fetch(u.href, { credentials: 'same-origin' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const fetched = parseFetchedReplies(await res.text());
        loadedPages.add(p);
        if (fetched.length) {
          appendFetchedReplies(fetched, `第 ${p} 页（定位加载）`);
          enhanceAll();
          rebuildUserPanel();
          updateLoadButton();
        }
        target = findReplyByFloor(floor);
        if (target) break;
      } catch (err) {
        console.warn('[v2exerer] 定位加载页失败:', p, err);
      }
      if (i < toTry.length - 1) await new Promise(resolve => setTimeout(resolve, 450));
    }
    if (status && status.textContent.includes('正在定位')) status.textContent = '';
    return target || findReplyByFloor(floor);
  }

  function appendFetchedReplies(fetched, markerText) {
    const parent = (replyBox && replyBox.isConnected ? replyBox : findReplyBox()) || getReplies().slice(-1)[0]?.parentElement;
    if (!parent || !fetched.length) return 0;
    const existingIds = new Set(getReplies().map(r => getMeta(r).id).filter(Boolean));
    const lastNode = getReplies().slice(-1)[0];
    const pageMarker = el('div', { class: 'v2x-page-marker', text: markerText });
    parent.insertBefore(pageMarker, lastNode ? lastNode.nextSibling : null);
    let cursor = pageMarker;
    let added = 0;
    for (const old of fetched) {
      const idM = String(old.id || '').match(/(\d{5,})/);
      if (idM && existingIds.has(Number(idM[1]))) continue;
      const node = document.importNode(old, true);
      parent.insertBefore(node, cursor.nextSibling);
      cursor = node;
      added++;
    }
    if (!added) pageMarker.remove();
    return added;
  }

  async function jumpToFloorOrLoad(floor, push = true, behavior = 'smooth') {
    let target = findReplyByFloor(floor) || await ensureFloorLoaded(floor);
    if (target) {
      jumpToReply(target, push, behavior);
      return target;
    }
    const status = toolbar?.querySelector('#v2x-status');
    if (status) {
      status.textContent = `未找到 ${floor} 楼`;
      setTimeout(() => { status.textContent = ''; }, 3000);
    }
    return null;
  }

  async function ensureReplyByIdLoaded(id) {
    let target = findReplyById(id);
    if (target) return target;
    const info = pageInfo();
    if (info.maxPage <= 1 || loadedPages.size >= info.maxPage) return null;
    const currentP = info.current || 1;
    const candidates = [];
    for (let p = 1; p <= info.maxPage; p++) if (!loadedPages.has(p)) candidates.push(p);
    candidates.sort((a, b) => (Math.abs(a - currentP) - Math.abs(b - currentP)) || a - b);
    const toTry = candidates.slice(0, 8);
    const status = toolbar?.querySelector('#v2x-status');
    for (let i = 0; i < toTry.length; i++) {
      const p = toTry[i];
      if (status) status.textContent = `正在定位回复 #${id}（加载第 ${p} 页…）`;
      try {
        const u = new URL(location.href);
        u.searchParams.set('p', String(p));
        u.hash = '';
        const res = await fetch(u.href, { credentials: 'same-origin' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const fetched = parseFetchedReplies(await res.text());
        loadedPages.add(p);
        if (fetched.length) {
          appendFetchedReplies(fetched, `第 ${p} 页（定位加载）`);
          enhanceAll();
          rebuildUserPanel();
          updateLoadButton();
        }
        target = findReplyById(id);
        if (target) break;
      } catch (err) {
        console.warn('[v2exerer] 定位回复页失败:', p, err);
      }
      if (i < toTry.length - 1) await new Promise(resolve => setTimeout(resolve, 450));
    }
    if (status && status.textContent.includes('正在定位')) status.textContent = '';
    return target || findReplyById(id);
  }

  let hashJumpToken = 0;
  function handleLocationHash() {
    const mId = location.hash.match(/^#r_(\d+)$/);
    const mFloor = location.hash.match(/^#reply(\d+)$/);
    if (!mId && !mFloor) return;
    const replyId = mId ? Number(mId[1]) : 0;
    const floor = mFloor ? Number(mFloor[1]) : 0;
    const token = ++hashJumpToken;
    setTimeout(async () => {
      if (token !== hashJumpToken) return;
      const target = replyId
        ? (findReplyById(replyId) || await ensureReplyByIdLoaded(replyId))
        : (findReplyByFloor(floor) || await ensureFloorLoaded(floor));
      if (!target || token !== hashJumpToken) return;
      jumpToReply(target, false, 'auto');
      const targetFloor = getMeta(target).floor;
      setTimeout(() => {
        if (token !== hashJumpToken) return;
        const visual = (strictTreeMode && strictTreeContainer && strictTreeContainer.querySelector(`.v2x-tree-entry[data-v2x-floor="${targetFloor}"]`)) || target;
        if (visual && Math.abs(visual.getBoundingClientRect().top - getJumpTopOffset()) > 24) {
          scrollToEntryBelowToolbar(visual, 'auto');
          flashTargetCard(visual);
        }
      }, 1000);
    }, 250);
  }

  function pageInfo() {
    const nums = new Set([1]);
    document.querySelectorAll('.pagination a[href], a.page_normal[href], a.page_current[href], a[href*="?p="]').forEach(a => {
      try {
        const u = new URL(a.getAttribute('href'), location.origin);
        const p = Number(u.searchParams.get('p'));
        if (Number.isInteger(p) && p > 0 && p < 100000) nums.add(p);
      } catch (_) {}
    });
    const current = Number(new URL(location.href).searchParams.get('p')) || 1;
    nums.add(current);
    loadedPages.add(current);
    return { current, maxPage: Math.max(...nums) };
  }

  function updateLoadButton() {
    const btn = toolbar?.querySelector('[data-v2x-load]');
    if (!btn || loadingAll) return;
    const info = pageInfo();
    if (info.maxPage <= 1 || loadedPages.size >= info.maxPage) {
      btn.textContent = '已加载全部';
      btn.disabled = true;
    } else {
      btn.textContent = `加载全部（已载 ${loadedPages.size}/${info.maxPage} 页）`;
      btn.disabled = false;
    }
  }

  function parseFetchedReplies(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return Array.from(doc.querySelectorAll('.cell')).filter(c => c.querySelector('.reply_content'));
  }

  async function loadAll(locateAfterFloor = 0) {
    if (loadingAll) return;
    const info = pageInfo();
    if (locateAfterFloor && findReplyByFloor(locateAfterFloor)) {
      jumpToReply(findReplyByFloor(locateAfterFloor));
      return;
    }
    if (loadedPages.size >= info.maxPage || info.maxPage <= 1) {
      updateLoadButton();
      if (locateAfterFloor) jumpToFloorOrLoad(locateAfterFloor);
      return;
    }
    if (info.current !== 1) {
      try {
        sessionStorage.setItem('v2exerer:autoLoad', '1');
        if (locateAfterFloor) sessionStorage.setItem('v2exerer:locateFloor', String(locateAfterFloor));
      } catch (_) {}
      const u = new URL(location.href);
      u.searchParams.set('p', '1');
      u.hash = '';
      location.href = u.href;
      return;
    }

    loadingAll = true;
    loadAbort = new AbortController();
    const btn = toolbar.querySelector('[data-v2x-load]');
    btn.textContent = '取消加载';
    btn.disabled = false;
    const status = toolbar.querySelector('#v2x-status');
    let lastNode = getReplies().slice(-1)[0] || null;

    try {
      const pages = [];
      for (let p = 2; p <= info.maxPage; p++) if (!loadedPages.has(p)) pages.push(p);
      for (let i = 0; i < pages.length; i++) {
        const p = pages[i];
        status.textContent = `正在加载 ${p}/${info.maxPage} 页…`;
        const u = new URL(location.href);
        u.searchParams.set('p', String(p));
        u.hash = '';
        const response = await fetch(u.href, { credentials: 'same-origin', signal: loadAbort.signal });
        if (!response.ok) throw new Error(`第 ${p} 页请求失败（HTTP ${response.status}）`);
        const html = await response.text();
        const fetched = parseFetchedReplies(html);
        const parent = lastNode ? lastNode.parentElement : replyBox;
        if (!fetched.length) throw new Error(`第 ${p} 页未识别到回复，已停止`);
        const pageMarker = el('div', { class: 'v2x-page-marker', text: `第 ${p} 页（已合并）` });
        parent.insertBefore(pageMarker, lastNode ? lastNode.nextSibling : null);
        let cursor = pageMarker;
        for (const old of fetched) {
          const node = document.importNode(old, true);
          parent.insertBefore(node, cursor.nextSibling);
          cursor = node;
          lastNode = node;
        }
        loadedPages.add(p);
        metaCachePrune();
        enhanceAll();
        rebuildUserPanel();
        updateLoadButton();
        if (i < pages.length - 1) await new Promise(resolve => setTimeout(resolve, 520));
      }
      status.textContent = '全部回复已合并';
      syncKnownReplyNodes();
      if (locateAfterFloor) {
        const target = findReplyByFloor(locateAfterFloor);
        if (target) jumpToReply(target);
      }
    } catch (err) {
      status.textContent = err?.name === 'AbortError' ? '已取消加载，已加载部分保留' : String(err?.message || err);
      console.warn('[v2exerer] 加载全部回复中断:', err);
    } finally {
      loadingAll = false;
      loadAbort = null;
      btn.textContent = '加载全部回复';
      updateLoadButton();
      setTimeout(() => { if (!loadingAll) status.textContent = ''; }, 6000);
    }
  }

  function metaCachePrune() {
    // WeakMap 不需要清理；新节点会按需计算元数据。
  }

  function insertNewMarker() {
    if (!settings.savePosition || !initialReadId) return;
    const candidates = getReplies().filter(r => getMeta(r).id > initialReadId);
    if (!candidates.length) return;
    newMarker = el('div', { class: 'v2x-new-marker', text: `以下为本页新增回复（本页共 ${candidates.length} 条） · 上次已读位置之后` });
    candidates[0].insertAdjacentElement('beforebegin', newMarker);
  }

  function setupPositionTracking() {
    if (!settings.savePosition) return;
    let timer = null;
    const save = () => {
      if (!settings.savePosition) return;
      const treeActive = (strictTreeMode && strictTreeContainer) || (conversationMode && conversationTree);
      const pool = strictTreeMode && strictTreeContainer
        ? Array.from(strictTreeContainer.querySelectorAll('.v2x-tree-entry')).filter(r => r.style.display !== 'none')
        : conversationMode && conversationTree
          ? Array.from(conversationTree.querySelectorAll('.v2x-clone')).filter(r => r.style.display !== 'none')
          : getReplies().filter(r => r.style.display !== 'none');
      let anchor = pool[0];
      let maxRead = initialReadId || initialState.maxReadId || 0;
      for (const r of pool) {
        const rect = r.getBoundingClientRect();
        if (rect.top <= 150) anchor = r;
        if (!treeActive && rect.bottom < window.innerHeight - 30) maxRead = Math.max(maxRead, getMeta(r).id || 0);
      }
      const floor = anchor ? (treeActive ? Number(anchor.dataset.v2xFloor) : getMeta(anchor).floor) : 1;
      if (treeActive) {
        for (const original of getReplies()) {
          if (getMeta(original).floor <= floor) maxRead = Math.max(maxRead, getMeta(original).id || 0);
        }
      }
      const next = {
        maxReadId: Math.max(maxRead, initialState.maxReadId || 0),
        lastFloor: floor || initialState.lastFloor || 1,
        updatedAt: Date.now(),
      };
      initialState = { ...initialState, ...next };
      gmSet(STATE_PREFIX + topicId, initialState);
    };
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(save, 900);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pagehide', save);
    setTimeout(schedule, 1200);
  }

  function ensurePreview() {
    if (preview) return preview;
    preview = el('div', { id: 'v2x-preview', hidden: 'hidden' });
    preview.addEventListener('mouseenter', () => clearTimeout(hidePreviewTimer));
    preview.addEventListener('mouseleave', scheduleHidePreview);
    document.body.append(preview);
    return preview;
  }

  function scheduleHidePreview() {
    clearTimeout(hidePreviewTimer);
    hidePreviewTimer = setTimeout(hidePreview, 220);
  }

  function hidePreview() {
    clearTimeout(previewTimer);
    clearTimeout(hidePreviewTimer);
    if (preview) preview.hidden = true;
    activePreviewAnchor = null;
  }

  function previewData(anchor) {
    const fromReply = anchor.closest('.cell');
    const username = anchor.dataset.username;
    if (username) {
      const target = findRelatedByUser(username, fromReply);
      return {
        target,
        label: target ? '相关回复（同作者最近一条，非精确引用关系）' : '本页暂未找到该用户的回复',
        profile: `/member/${encodeURIComponent(username)}`,
      };
    }
    const floor = Number(anchor.dataset.floor || (anchor.getAttribute('href') || '').match(/#reply(\d+)/)?.[1] || 0);
    if (floor) return { target: findReplyByFloor(floor), floor, label: targetLabel(floor) };
    return null;
  }

  function targetLabel(floor) {
    return `第 ${floor} 楼`;
  }

  function showPreview(anchor) {
    if (!settings.hoverPreview || !anchor.isConnected) return;
    const data = previewData(anchor);
    if (!data) return;
    activePreviewAnchor = anchor;
    const box = ensurePreview();
    box.replaceChildren();
    const head = el('div', { class: 'v2x-preview-head' });
    const actions = el('div', { class: 'v2x-preview-actions' });
    if (data.target) {
      const m = getMeta(data.target);
      head.append(
        el('strong', { text: m.author }),
        el('span', { class: 'v2x-preview-meta', text: `${m.floor ? m.floor + ' 楼' : ''} ${m.ago}` }),
      );
      box.append(head, el('div', { class: 'v2x-preview-meta', text: data.label }));
      const excerpt = m.text.length > 650 ? m.text.slice(0, 650) + '…' : m.text;
      box.append(el('div', { class: 'v2x-preview-body', text: excerpt }));
      actions.append(button('定位并高亮', () => { jumpToReply(data.target); hidePreview(); }));
      actions.append(button(data.target ? '展开这条' : '展开', event => {
        event.preventDefault();
        expandedReplies.add(data.target);
        refreshFoldState(data.target);
      }));
    } else {
      head.append(el('strong', { text: data.profile ? '用户回复预览' : targetLabel(data.floor || 0) }));
      box.append(head, el('div', { class: 'v2x-preview-body', text: data.label }));
      if (data.floor) actions.append(button('加载全部后定位', async () => {
        hidePreview();
        await loadAll(data.floor);
      }));
    }
    if (data.profile) {
      const profile = el('a', { href: data.profile, text: '打开用户主页 ↗', style: 'margin-left:4px' });
      profile.className = 'v2x-btn';
      actions.append(profile);
    }
    box.append(actions);
    box.hidden = false;

    const rect = anchor.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    let left = Math.min(Math.max(12, rect.left), window.innerWidth - boxRect.width - 12);
    let top = rect.bottom + 8;
    if (top + boxRect.height > window.innerHeight - 10) top = Math.max(10, rect.top - boxRect.height - 8);
    box.style.left = `${left}px`;
    box.style.top = `${top}px`;
  }

  function setupEvents() {
    document.addEventListener('pointerover', event => {
      const anchor = event.target.closest('a.v2x-mention, a.v2x-ref');
      if (!anchor || !anchor.closest('.reply_content')) return;
      clearTimeout(hidePreviewTimer);
      clearTimeout(previewTimer);
      previewTimer = setTimeout(() => showPreview(anchor), 170);
    });
    document.addEventListener('pointerout', event => {
      const anchor = event.target.closest('a.v2x-mention, a.v2x-ref');
      if (!anchor) return;
      if (event.relatedTarget && (preview?.contains(event.relatedTarget) || anchor.contains(event.relatedTarget))) return;
      clearTimeout(previewTimer);
      scheduleHidePreview();
    });
    document.addEventListener('click', event => {
      const hideBtn = event.target.closest('.v2x-hide-btn');
      if (hideBtn) {
        event.preventDefault();
        event.stopPropagation();
        if (!hideBtn.disabled) proxyNativeThankOrHide(hideBtn, 'hide');
        return;
      }
      const thankBtn = event.target.closest('.v2x-thank-btn');
      if (thankBtn) {
        event.preventDefault();
        event.stopPropagation();
        if (!thankBtn.disabled) proxyNativeThankOrHide(thankBtn, 'thank');
        return;
      }
      const qrBtn = event.target.closest('.v2x-qr-card-btn');
      if (qrBtn) {
        event.preventDefault();
        event.stopPropagation();
        const scope = qrBtn.closest('[data-v2x-floor]');
        const floor = scope ? Number(scope.dataset.v2xFloor) : 0;
        if (floor) openQuickReplyByFloor(floor);
        return;
      }
      const contextCard = event.target.closest('.v2x-context');
      if (contextCard) {
        event.preventDefault();
        const floor = Number(contextCard.dataset.targetFloor);
        const target = findReplyByFloor(floor);
        if (target) jumpToReply(target);
        return;
      }
      const foldBtn = event.target.closest('.v2x-clone .v2x-fold-btn');
      if (foldBtn) {
        event.preventDefault();
        event.stopPropagation();
        const clone = foldBtn.closest('.v2x-clone');
        const content = clone?.querySelector('.reply_content');
        if (content) {
          const folded = content.classList.toggle('v2x-folded-content');
          foldBtn.textContent = folded ? '展开' : '收起';
        }
        return;
      }
      const copyBtn = event.target.closest('.v2x-clone .v2x-code-copy');
      if (copyBtn) {
        event.preventDefault();
        event.stopPropagation();
        const pre = copyBtn.parentElement?.querySelector('pre');
        if (pre) {
          navigator.clipboard?.writeText(pre.innerText).then(() => {
            copyBtn.textContent = '已复制';
            setTimeout(() => { copyBtn.textContent = '复制'; }, 1200);
          }).catch(() => {});
        }
        return;
      }
      const ref = event.target.closest('a.v2x-ref');
      if (ref && ref.closest('.reply_content')) {
        event.preventDefault();
        hidePreview();
        jumpToFloorOrLoad(Number(ref.dataset.floor));
      }
    });
    document.addEventListener('pointerover', event => {
      const card = event.target.closest('.v2x-tree-entry[data-v2x-floor], .v2x-reply[data-v2x-floor]');
      if (card) hoveredQrFloor = Number(card.dataset.v2xFloor) || 0;
    }, { passive: true });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        hidePreview();
        if (relatedPanelState) closeRelatedPanel();
      }
      if (event.key === 'r' || event.key === 'R') {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const t = event.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
        let floor = hoveredQrFloor;
        if (!floor) {
          const pool = strictTreeMode && strictTreeContainer
            ? Array.from(strictTreeContainer.querySelectorAll(':scope > .v2x-tree-entry'))
            : getReplies();
          const minTop = getJumpTopOffset() + 10;
          const cur = pool.find(e => e.style.display !== 'none' && e.getBoundingClientRect().bottom > minTop);
          floor = cur ? Number(cur.dataset.v2xFloor || getMeta(cur).floor) : 0;
        }
        if (floor) {
          event.preventDefault();
          openQuickReplyByFloor(floor);
        }
      }
    });
    window.addEventListener('scroll', () => {
      hoveredQrFloor = 0;
      if (preview && !preview.hidden) scheduleHidePreview();
    }, { passive: true });

    // 只监听 #topic-replies 与 #Main 的直接子节点变化（不监听子树与属性），
    // 既能捕获官方回复后 replaceChildren 整表替换，又不会被自身 enhanceAll/render 的子元素修改触发死循环。
    const observer = new MutationObserver(() => {
      scheduleExternalListReconcile();
    });
    const topicReplies = document.getElementById('topic-replies');
    if (topicReplies) observer.observe(topicReplies, { childList: true });
    const mainEl = document.getElementById('Main');
    if (mainEl) observer.observe(mainEl, { childList: true });
  }

  let externalReconcileTimer = null;
  let externalReconcileBusy = false;
  let knownReplyNodes = null;
  let knownTrEl = null;
  function syncKnownReplyNodes() {
    knownReplyNodes = new Set(getReplies());
    knownTrEl = document.getElementById('topic-replies');
  }

  function hasRealReplyListChange() {
    const tr = document.getElementById('topic-replies');
    if (!tr || tr !== knownTrEl || !knownReplyNodes) return true;
    if (!toolbar || !toolbar.isConnected) return true;
    if (strictTreeMode && (!strictTreeContainer || !strictTreeContainer.isConnected)) return true;
    if (conversationMode && (!conversationTree || !conversationTree.isConnected)) return true;
    const cur = getReplies();
    if (cur.length !== knownReplyNodes.size) return true;
    for (const node of cur) if (!knownReplyNodes.has(node)) return true;
    return false;
  }

  function scheduleExternalListReconcile() {
    if (loadingAll) return;
    clearTimeout(externalReconcileTimer);
    externalReconcileTimer = setTimeout(() => {
      // 购物党广告脚本等外部节点变动也会触发 childList；只有回复节点集合真的变化或工具栏丢失才重绘
      if (!hasRealReplyListChange()) return;
      reconcileExternalList().catch(err => console.error('[v2exerer] 列表重绘恢复失败:', err));
    }, 120);
  }

  async function reconcileExternalList() {
    if (externalReconcileBusy || loadingAll) return;
    const tr = document.getElementById('topic-replies');
    if (!tr) return;
    syncKnownReplyNodes();
    externalReconcileBusy = true;
    try {
      replyBox = findReplyBox() || replyBox;
      // 工具栏等若因其他脚本替换外层节点而丢失，兜底补建
      if (toolbar && !toolbar.isConnected) {
        toolbar.remove();
        userPanel?.remove();
        settingsPanel?.remove();
        toolbar = null;
        userPanel = null;
        settingsPanel = null;
        strictTreeContainer = null;
        conversationTree = null;
        buildToolbar();
        if (strictTreeMode) setStrictTreeMode(true, false);
        if (conversationMode) setConversationMode(true, false);
      }
      if (strictTreeMode && (!strictTreeContainer || !strictTreeContainer.isConnected)) setStrictTreeMode(true, false);
      if (conversationMode && (!conversationTree || !conversationTree.isConnected)) setConversationMode(true, false);
      syncKnownReplyNodes();
      const pNow = Number(new URL(location.href).searchParams.get('p')) || 1;
      loadedPages.add(pNow);
      enhanceAll();
      rebuildUserPanel();
      syncNativeListVisibility();
      if (!strictTreeMode) applyFilters();
      updateLoadButton();
      if (/^#r_\d+$|^#reply\d+$/.test(location.hash)) {
        const h = location.hash;
        handleLocationHash();
        // 官方 showPostedReply 会在图片 decode（最长约 1.5s）后再次尝试 scrollIntoView，稍后补正一次落点
        setTimeout(() => { if (location.hash === h) handleLocationHash(); }, 1750);
      }
    } finally {
      externalReconcileBusy = false;
    }
  }

  async function init() {
    GM_addStyle(css);
    const initialReplies = getReplies();
    if (!initialReplies.length) return;
    replyBox = findReplyBox();
    settings = { ...defaults, ...(await gmGet(SETTINGS_KEY, {})) };
    setupThemeTracking();
    initialState = await gmGet(STATE_PREFIX + topicId, {});
    initialReadId = Number(initialState.maxReadId) || 0;
    resumeFloor = Number(initialState.lastFloor) || 0;
    pageInfo();
    enhanceAll();
    buildToolbar();
    setConversationMode(false, true);
    setStrictTreeMode(settings.strictTree !== false, false);
    insertNewMarker();
    setupPositionTracking();
    setupEvents();
    handleLocationHash();
    window.addEventListener('hashchange', handleLocationHash);

    try {
      if (sessionStorage.getItem('v2exerer:autoLoad') === '1') {
        sessionStorage.removeItem('v2exerer:autoLoad');
        const floor = Number(sessionStorage.getItem('v2exerer:locateFloor')) || 0;
        sessionStorage.removeItem('v2exerer:locateFloor');
        setTimeout(() => loadAll(floor), 600);
      }
    } catch (_) {}

    syncKnownReplyNodes();
    console.info('[v2exerer] 已启用，共识别', getReplies().length, '条回复');
  }

  init().catch(err => console.error('[v2exerer] 初始化失败:', err));
})();
