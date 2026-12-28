(function () {
  if (typeof window === 'undefined') return;
  if (window.__AGY_KARAOKE__ && typeof window.__AGY_KARAOKE__.teardown === 'function') {
    try { window.__AGY_KARAOKE__.teardown(); } catch (e) {}
  }

  const STORAGE_LAYOUT = 'agy_karaoke_layout_v3';
  const STORAGE_SUBVIEW = 'agy_karaoke_subview_v3';
  const STORAGE_STYLE = 'agy_karaoke_style_v3';
  const STORAGE_VINYL = 'agy_karaoke_vinyl_v3';
  const STORAGE_OFFSET = 'agy_karaoke_offset_v3';
  const STORAGE_BG_MODE = 'agy_karaoke_bg_mode_v3';
  const STORAGE_HIDE_OV = 'agy_karaoke_hide_overview_v3';
  const STORAGE_AUTO_WORK = 'agy_karaoke_auto_work_v3';
  const STORAGE_BASS_MODE = 'agy_karaoke_bass_v3';
  const STORAGE_AMB_OPACITY = 'agy_karaoke_ambient_opacity_v3';
  const STORAGE_COVER_BLUR = 'agy_karaoke_cover_blur_v3';
  const STORAGE_BACKSOUND = 'agy_karaoke_backsound_v3';
  const STORAGE_TRACK_OFFSETS = 'agy_karaoke_track_offsets_v3';
  const STORAGE_QUEUE = 'agy_karaoke_queue_v3';
  const STORAGE_POOL_MODE = 'agy_karaoke_pool_mode_v3';
  const STORAGE_NOTCH_X = 'agy_karaoke_notch_x_v3';

  const DEFAULT_PALETTE = [
    [186, 74, 240],
    [42, 168, 232],
    [224, 62, 134],
    [255, 146, 98],
    [16, 14, 26]
  ];

  const ICONS = {
    play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l11.06-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z"/></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/></svg>',
    prev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4" y="5" width="2.4" height="14" rx="1.2"/><path d="M19 5.8v12.4a1 1 0 0 1-1.56.83l-9.2-6.2a1 1 0 0 1 0-1.66l9.2-6.2A1 1 0 0 1 19 5.8z"/></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="17.6" y="5" width="2.4" height="14" rx="1.2"/><path d="M5 5.8v12.4a1 1 0 0 0 1.56.83l9.2-6.2a1 1 0 0 0 0-1.66l-9.2-6.2A1 1 0 0 0 5 5.8z"/></svg>',
    shuffle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></svg>',
    repeat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
    search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>',
    volLow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    volHigh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    music: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    sliders: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="11" cy="18" r="2" fill="currentColor"/></svg>',
    arrowLeft: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    split: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><line x1="13" y1="4" x2="13" y2="20"/></svg>',
    expand: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>',
    minus: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    plus: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    wave: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="10" x2="4" y2="14"/><line x1="9" y1="6" x2="9" y2="18"/><line x1="14" y1="4" x2="14" y2="20"/><line x1="19" y1="9" x2="19" y2="15"/></svg>',
    activity: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 20 9 4 6 12 2 12"/></svg>',
    chevronUp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>',
    sun: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"/><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"/><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"/></svg>',
    list: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
  };

  const state = {
    active: false,
    layout: 'ambient',
    subview: 'sing',
    lyricStyle: 'apple',
    bgMode: 'glow',
    vinyl: false,
    hideOverview: false,
    autoWorkKaraoke: false,
    displayOpen: false,
    islandExpanded: false,
    notchAnchorX: null,
    notchManualRatio: null,
    notchDragging: false,
    notchTapTimer: 0,
    layoutSyncTimer: 0,
    notchTab: 'nook',
    bassMode: 'beat',
    bassEnergy: 0,
    bassAvg: 0.16,
    bassSurge: 0,
    bassError: '',
    bassCtx: null,
    bassAnalyser: null,
    bassStream: null,
    bassFreqBuf: null,
    bassLiveActive: false,
    meshPhase: 0,
    lastPhaseMs: 0,
    meshSleeping: false,
    ambientOpacity: 0.78,
    coverBlur: 14,
    backsoundMode: 'off',
    bsCtx: null,
    bsGain: null,
    bsSrc: null,
    bsActiveMode: '',
    blurredArtCanvasA: null,
    blurredArtCanvasB: null,
    blurredArtPrevA: null,
    blurredArtPrevB: null,
    blurredArtFadeStart: 0,
    blurredArtSrc: '',
    albumBlurCanvas: null,
    albumBlurPrev: null,
    albumBlurFadeStart: 0,
    albumBlurKey: '',
    scrubPeekActive: false,
    scrubPeekSec: 0,
    scrubPeekTimer: 0,
    scrubSeekTimer: 0,
    wheelLockUntil: 0,
    lastOpenWheelSign: 0,
    offsetSec: 0,
    trackOffsets: {},
    artworkImg: null,
    artworkImgSrc: '',
    running: false,
    playing: false,
    track: '',
    artist: '',
    album: '',
    artwork: '',
    artworkProxy: '',
    position: 0,
    duration: 0,
    volume: 100,
    shuffle: false,
    repeat: false,
    fetchedAt: 0,
    trackKey: '',
    syncedLyrics: [],
    plainLyrics: '',
    lyricsLoading: false,
    lyricsCache: {},
    paletteCur: DEFAULT_PALETTE.map((c) => c.slice()),
    paletteFrom: DEFAULT_PALETTE.map((c) => c.slice()),
    paletteTo: DEFAULT_PALETTE.map((c) => c.slice()),
    paletteStart: 0,
    lastArtworkForPalette: '',
    manualScrollUntil: 0,
    scrollTargetTop: null,
    draggingScrub: false,
    lastLyricsKey: '',
    lastRenderedShell: '',
    lastActiveIdx: -2,
    pollTimer: null,
    rafId: 0,
    lastMeshFrame: 0,
    keyAc: null,
    overviewEl: null,
    searchOpen: false,
    searchQuery: '',
    searchLoading: false,
    searchResults: [],
    searchPlayingIdx: -1,
    queue: [],
    poolMode: false,
    poolBag: [],
    poolHistory: [],
    lastAdvanceAt: 0,
    upNextItems: [],
    upNextKey: '',
    upNextLoading: false,
    upNextCache: {},
    upNextPlayingKey: '',
    queueDrawerOpen: false,
    panelTab: 'lyrics',
    autoAdvanceKey: '',
    agentState: 'idle',
    agentWasRunning: false,
    agentStartedAt: 0,
    agentDoneAt: 0,
    agentActivity: 'Working',
    lastAgentSig: '',
    autoSwitchedForRun: false
  };

  function getCore() {
    return window.__AGY_CORE__ || {};
  }

  function esc(str) {
    const core = getCore();
    if (typeof core.escapeHtml === 'function') return core.escapeHtml(str);
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function mediaBase() {
    return (typeof window !== 'undefined' && window.__AGY_MEDIA_BASE_URL__)
      ? String(window.__AGY_MEDIA_BASE_URL__).replace(/\/+$/, '')
      : '';
  }

  function assetUrl(rel) {
    const base = mediaBase();
    return base ? `${base}/${String(rel || '').replace(/^\/+/, '')}` : '';
  }

  function coverSrc() {
    return state.artworkProxy || assetUrl('assets/apple-hig-music-placeholder.svg');
  }

  function loadPrefs() {
    try {
      const l = localStorage.getItem(STORAGE_LAYOUT);
      if (l === 'ambient' || l === 'split' || l === 'stage') state.layout = l;
      const sv = localStorage.getItem(STORAGE_SUBVIEW);
      if (sv === 'sing' || sv === 'pure' || sv === 'focus' || sv === 'artwork') state.subview = sv;
      const ls = localStorage.getItem(STORAGE_STYLE);
      if (ls === 'apple' || ls === 'neon' || ls === 'minimal') state.lyricStyle = ls;
      const bm = localStorage.getItem(STORAGE_BG_MODE);
      if (bm === 'glow' || bm === 'aurora' || bm === 'blur-cover' || bm === 'album-blur' || bm === 'prism' || bm === 'obsidian') state.bgMode = bm;
      state.vinyl = localStorage.getItem(STORAGE_VINYL) === 'true';
      state.hideOverview = localStorage.getItem(STORAGE_HIDE_OV) === 'true';
      state.autoWorkKaraoke = localStorage.getItem(STORAGE_AUTO_WORK) === 'true';
      const bassSaved = localStorage.getItem(STORAGE_BASS_MODE);
      if (bassSaved === 'beat' || bassSaved === 'live') state.bassMode = bassSaved;
      const opSaved = parseFloat(localStorage.getItem(STORAGE_AMB_OPACITY) || '0.78');
      if (Number.isFinite(opSaved)) state.ambientOpacity = Math.max(0.15, Math.min(1, opSaved));
      const blurSaved = parseInt(localStorage.getItem(STORAGE_COVER_BLUR) || '14', 10);
      if (Number.isFinite(blurSaved)) state.coverBlur = Math.max(0, Math.min(28, blurSaved));
      const bsSaved = localStorage.getItem(STORAGE_BACKSOUND);
      if (bsSaved === 'off' || bsSaved === 'vinyl' || bsSaved === 'rain') state.backsoundMode = bsSaved;
      const qRaw = localStorage.getItem(STORAGE_QUEUE);
      if (qRaw) {
        const parsed = JSON.parse(qRaw);
        if (Array.isArray(parsed)) {
          state.queue = parsed.filter((it) => it && typeof it.track === 'string' && it.track.trim()).slice(0, 60);
        }
      }
      state.poolMode = localStorage.getItem(STORAGE_POOL_MODE) === 'true' && state.queue.length > 0;
      const nxRaw = localStorage.getItem(STORAGE_NOTCH_X);
      if (nxRaw !== null && nxRaw !== '') {
        const nx = parseFloat(nxRaw);
        if (Number.isFinite(nx) && nx >= 0 && nx <= 1) state.notchManualRatio = nx;
      }
      const off = parseFloat(localStorage.getItem(STORAGE_OFFSET) || '0');
      if (Number.isFinite(off)) state.offsetSec = Math.max(-15, Math.min(15, off));
      const toRaw = localStorage.getItem(STORAGE_TRACK_OFFSETS);
      if (toRaw) {
        const parsedTo = JSON.parse(toRaw);
        if (parsedTo && typeof parsedTo === 'object' && !Array.isArray(parsedTo)) {
          state.trackOffsets = parsedTo;
        }
      }
    } catch (e) {}
  }

  function saveQueue() {
    try {
      localStorage.setItem(STORAGE_QUEUE, JSON.stringify(state.queue.slice(0, 60)));
    } catch (e) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_LAYOUT, state.layout);
      localStorage.setItem(STORAGE_SUBVIEW, state.subview);
      localStorage.setItem(STORAGE_STYLE, state.lyricStyle);
      localStorage.setItem(STORAGE_BG_MODE, state.bgMode);
      localStorage.setItem(STORAGE_VINYL, String(state.vinyl));
      localStorage.setItem(STORAGE_HIDE_OV, String(state.hideOverview));
      localStorage.setItem(STORAGE_AUTO_WORK, String(state.autoWorkKaraoke));
      localStorage.setItem(STORAGE_BASS_MODE, state.bassMode);
      localStorage.setItem(STORAGE_AMB_OPACITY, String(state.ambientOpacity.toFixed(2)));
      localStorage.setItem(STORAGE_COVER_BLUR, String(Math.round(state.coverBlur)));
      localStorage.setItem(STORAGE_BACKSOUND, state.backsoundMode);
      localStorage.setItem(STORAGE_OFFSET, String(state.offsetSec.toFixed(1)));
      const toKeys = Object.keys(state.trackOffsets || {});
      if (toKeys.length > 60) delete state.trackOffsets[toKeys[0]];
      localStorage.setItem(STORAGE_TRACK_OFFSETS, JSON.stringify(state.trackOffsets || {}));
      localStorage.setItem(STORAGE_POOL_MODE, String(state.poolMode));
      if (Number.isFinite(state.notchManualRatio)) {
        localStorage.setItem(STORAGE_NOTCH_X, state.notchManualRatio.toFixed(4));
      } else {
        localStorage.removeItem(STORAGE_NOTCH_X);
      }
    } catch (e) {}
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  function parseLrc(raw) {
    const out = [];
    String(raw || '').split(/\r?\n/).forEach((line) => {
      const m = line.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/);
      if (m) {
        const t = parseInt(m[1], 10) * 60 + parseFloat(m[2]);
        const text = m[3].trim();
        if (text) out.push({ t, text });
      }
    });
    out.sort((a, b) => a.t - b.t);
    return out;
  }

  function currentPlaybackSec() {
    if (!state.running) return 0;
    const elapsed = state.playing ? Math.max(0, (Date.now() - state.fetchedAt) / 1000) : 0;
    const raw = state.position + elapsed;
    return state.duration > 0 ? Math.min(state.duration, raw) : raw;
  }

  function playSoftReadyChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [587.33, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + i * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.04, now + i * 0.11 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.11);
        osc.stop(now + i * 0.11 + 0.36);
      });
      setTimeout(() => { ctx.close().catch(() => {}); }, 650);
    } catch (e) {}
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        default: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return [h, s, l];
  }

  function hslToRgb(h, s, l) {
    h = ((h % 1) + 1) % 1;
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    let r; let g; let b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }

  function buildLuminousPalette(rawSamples) {
    const hsls = rawSamples.map((rgb) => rgbToHsl(rgb[0], rgb[1], rgb[2]));
    let bestIdx = 0;
    let bestScore = -1;
    for (let i = 0; i < hsls.length; i++) {
      const [, s, l] = hsls[i];
      const lWeight = 1 - Math.abs(l - 0.48) * 1.1;
      const score = s * Math.max(0.15, lWeight);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    const [bestH, bestS, bestL] = hsls[bestIdx] || [0, 0, 0.2];
    const isMonochrome = bestS < 0.14;

    if (isMonochrome) {
      return [
        hslToRgb(bestH, 0.06, 0.44),
        hslToRgb(bestH, 0.05, 0.30),
        hslToRgb(bestH, 0.04, 0.20),
        hslToRgb(bestH, 0.08, 0.56),
        hslToRgb(bestH, 0.04, 0.07)
      ];
    }

    return hsls.map(([h, s, l], idx) => {
      const useH = s < 0.14 ? bestH : h;
      const useS = s < 0.14 ? Math.min(0.88, Math.max(0.46, bestS * 0.92)) : Math.min(0.95, Math.max(0.48, s * 1.45));
      if (idx === 4) {
        return hslToRgb(useH, Math.min(0.60, useS * 0.65), Math.min(0.11, Math.max(0.06, bestL * 0.22)));
      }
      const targetL = idx === 3
        ? Math.min(0.56, Math.max(0.32, l * 0.95))
        : Math.min(0.48, Math.max(0.20, l * 0.85));
      return hslToRgb(useH, useS, targetL);
    });
  }

  function applyAccentCssVars(pal) {
    const c0 = pal[0] || DEFAULT_PALETTE[0];
    const c1 = pal[1] || DEFAULT_PALETTE[1];
    const [h0, s0] = rgbToHsl(c0[0], c0[1], c0[2]);
    const bright = hslToRgb(h0, Math.min(0.94, Math.max(0.52, s0)), 0.68);
    const root = document.documentElement;
    if (!root) return;
    const lum = (rgb) => (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
    let sumLum = 0;
    let countLum = 0;
    for (let i = 0; i < Math.min(4, pal.length); i++) {
      if (pal[i]) { sumLum += lum(pal[i]); countLum++; }
    }
    const avgLum = countLum > 0 ? (sumLum / countLum) : lum(c0);
    const isBright = avgLum > 0.42;
    root.style.setProperty('--agy-sp-accent', `rgb(${bright[0]}, ${bright[1]}, ${bright[2]})`);
    root.style.setProperty('--agy-sp-accent2', `rgb(${c1[0]}, ${c1[1]}, ${c1[2]})`);
    root.style.setProperty('--agy-sp-glow', `rgba(${bright[0]}, ${bright[1]}, ${bright[2]}, 0.42)`);
    root.style.setProperty('--agy-sp-fg', '#ffffff');
    root.style.setProperty('--agy-sp-fg-near', 'rgba(255, 255, 255, 0.56)');
    root.style.setProperty('--agy-sp-fg-muted', 'rgba(255, 255, 255, 0.36)');
    root.style.setProperty('--agy-sp-fg-past', 'rgba(255, 255, 255, 0.24)');
    root.style.setProperty('--agy-sp-line-hover', 'rgba(255, 255, 255, 0.96)');
    if (isBright) root.setAttribute('data-agy-sp-bright', '1');
    else root.removeAttribute('data-agy-sp-bright');
  }

  function extractPaletteFromArtwork(proxyUrl) {
    if (!proxyUrl || proxyUrl === state.lastArtworkForPalette) return;
    state.lastArtworkForPalette = proxyUrl;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      state.artworkImg = img;
      state.artworkImgSrc = proxyUrl;
      state.meshSleeping = false;
      let c = null;
      try {
        c = document.createElement('canvas');
        c.width = 32;
        c.height = 32;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 32, 32);
        const data = ctx.getImageData(0, 0, 32, 32).data;
        const regions = [
          [0, 0, 16, 16],
          [16, 0, 32, 16],
          [8, 8, 24, 24],
          [0, 16, 16, 32],
          [16, 16, 32, 32]
        ];
        const rawSamples = regions.map(([x0, y0, x1, y1]) => {
          let sr = 0; let sg = 0; let sb = 0; let n = 0;
          for (let y = y0; y < y1; y++) {
            for (let x = x0; x < x1; x++) {
              const idx = (y * 32 + x) * 4;
              sr += data[idx];
              sg += data[idx + 1];
              sb += data[idx + 2];
              n++;
            }
          }
          if (!n) return [120, 60, 180];
          return [sr / n, sg / n, sb / n];
        });
        const nextPal = buildLuminousPalette(rawSamples);
        state.paletteFrom = state.paletteCur.map((col) => col.slice());
        state.paletteTo = nextPal;
        state.paletteStart = performance.now();
        applyAccentCssVars(nextPal);
      } catch (e) {} finally {
        if (c) {
          c.width = 0;
          c.height = 0;
        }
      }
    };
    img.onerror = () => {
      if (state.lastArtworkForPalette === proxyUrl) state.lastArtworkForPalette = '';
    };
    img.src = proxyUrl;
  }

  function syncOverviewVisibility(forceScan) {
    const shouldHide = Boolean(state.active && state.hideOverview);
    if (!shouldHide) {
      if (state.overviewEl && state.overviewEl.isConnected) {
        state.overviewEl.style.removeProperty('display');
        delete state.overviewEl.dataset.agyOvHidden;
      }
      state.overviewEl = null;
      document.querySelectorAll('[data-agy-ov-hidden="1"]').forEach((el) => {
        el.style.removeProperty('display');
        delete el.dataset.agyOvHidden;
      });
      return;
    }
    if (state.overviewEl && state.overviewEl.isConnected) {
      state.overviewEl.style.setProperty('display', 'none', 'important');
      return;
    }
    if (!forceScan) return;
    const candidates = document.querySelectorAll('div, aside, section');
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (el.id && el.id.startsWith('agy-')) continue;
      const txt = String(el.textContent || '');
      if (txt.length > 420 || !txt.includes('Overview')) continue;
      if (!txt.includes('Files') && !txt.includes('Terminal') && !txt.includes('Subagents')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width >= 180 && rect.width <= 360 && rect.right >= window.innerWidth - 36 && rect.top >= 28 && rect.top <= 110 && rect.height >= 140 && rect.height <= 460) {
        state.overviewEl = el;
        el.dataset.agyOvHidden = '1';
        el.style.setProperty('display', 'none', 'important');
        break;
      }
    }
  }

  function scrapeLiveActivity() {
    const mainBody = document.querySelector('[data-main-content-body="true"]');
    if (!mainBody) return 'Working';
    const statusNodes = mainBody.querySelectorAll('span, div, p');
    for (let i = statusNodes.length - 1; i >= Math.max(0, statusNodes.length - 45); i--) {
      const node = statusNodes[i];
      if (node.closest('button') || node.closest('.surface-composer') || node.childElementCount > 1) continue;
      const raw = String(node.textContent || '').replace(/\s+/g, ' ').trim();
      if (raw.length >= 4 && raw.length <= 58 && !/^(Ask anything|Turbo|Review|Copy|Accept|Reject|just now|\d+[smhd] ago)$/i.test(raw)) {
        if (/ing\b|Working|Thinking|Reading|Writing|Editing|Running|Checking|Building|Searching|Testing|Fixing|Updating|Analyzing/i.test(raw)) {
          return raw;
        }
      }
    }
    return 'Working';
  }

  function detectAntigravityAgentStatus() {
    const cancelBtn = document.querySelector('[data-testid="input-cancel-button"]');
    const runningNow = Boolean(cancelBtn && cancelBtn.offsetParent !== null);
    if (runningNow) {
      if (!state.agentWasRunning) {
        state.agentStartedAt = Date.now();
        state.autoSwitchedForRun = false;
      }
      state.agentWasRunning = true;
      state.agentState = 'running';
      state.agentActivity = scrapeLiveActivity();
      if (state.autoWorkKaraoke && !state.autoSwitchedForRun && state.layout !== 'stage' && (Date.now() - state.agentStartedAt) >= 2500) {
        state.autoSwitchedForRun = true;
        setLayout('stage');
      }
    } else if (state.agentWasRunning) {
      state.agentWasRunning = false;
      state.agentState = 'ready';
      state.agentDoneAt = Date.now();
      state.agentActivity = 'Reply ready';
      if (state.layout === 'stage') {
        playSoftReadyChime();
      }
    } else if (state.agentState === 'ready' && (Date.now() - state.agentDoneAt) > 28000) {
      state.agentState = 'idle';
      state.agentActivity = '';
    }
    const elapsedSec = state.agentState === 'idle'
      ? 0
      : Math.max(0, Math.floor((((state.agentState === 'ready' ? state.agentDoneAt : Date.now()) - state.agentStartedAt) / 1000) || 0));
    const sig = `${state.agentState}|${state.agentActivity}|${elapsedSec}`;
    if (sig !== state.lastAgentSig) {
      state.lastAgentSig = sig;
      updateNotchInPlace();
      updateBottomSwitchInPlace();
    }
  }

  function ensureStyles() {
    let styleEl = document.getElementById('agy-karaoke-styles');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'agy-karaoke-styles';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `
      .agy-shell {
        transition: padding-right 0.42s cubic-bezier(0.32, 0.72, 0, 1), transform 0.46s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.36s ease !important;
      }
      .agy-shell.agy-karaoke-split-mode {
        padding-right: 320px !important;
        box-sizing: border-box !important;
      }
      .agy-shell.agy-karaoke-minimized {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      @keyframes agyVinylSpin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes agyDotPulse {
        0%, 100% { transform: scale(0.55); opacity: 0.22; }
        50% { transform: scale(1.22); opacity: 0.95; }
      }
      @keyframes agyStageIn {
        from { opacity: 0; transform: scale(1.02); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes agyIslandPulse {
        0%, 100% { opacity: 0.45; transform: scale(0.85); }
        50% { opacity: 1; transform: scale(1.22); }
      }
      @keyframes agyProgressSlide {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(260%); }
      }
      @keyframes agySheetPop {
        from { opacity: 0; transform: translate(-50%, -12px) scale(0.96); }
        to { opacity: 1; transform: translate(-50%, 0) scale(1); }
      }
      @keyframes agyNotchContentIn {
        from { opacity: 0; transform: translateY(-6px) scale(0.985); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agyNotchPaneIn {
        from { opacity: 0; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes agyNotchCompactIn {
        from { opacity: 0; transform: translateY(-3px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes agyPanelSlideIn {
        from { opacity: 0; transform: translateX(28px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @keyframes agyPopIn {
        from { opacity: 0; transform: translateY(-6px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agyStageColIn {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes agyPillIn {
        from { opacity: 0; transform: translateY(8px) scale(0.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      #agy-notch-root :focus-visible,
      #agy-bottom-switch :focus-visible,
      #agy-karaoke-stage :focus-visible,
      #agy-karaoke-panel :focus-visible,
      #agy-k-search-sheet :focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.88) !important;
        outline-offset: 2px !important;
      }
      html[data-agy-sp-bright="1"] #agy-live-bg-layer::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background: rgba(8, 8, 12, 0.48);
        transition: background 0.45s ease;
      }
      html[data-agy-sp-bright="1"] #agy-karaoke-stage::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        background: rgba(8, 8, 12, 0.44);
        transition: background 0.45s ease;
      }
      html[data-agy-sp-bright="1"] .agy-shell [data-main-content-body] :is(span, time, [class*="shimmer"]),
      html[data-agy-sp-bright="1"] .agy-shell .text-muted-foreground {
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.72);
      }
      #agy-island-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99985;
        background: transparent;
      }
      #agy-notch-root {
        position: fixed;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        z-index: 99990;
        display: flex;
        align-items: flex-start;
        pointer-events: none;
        user-select: none;
        -webkit-user-select: none;
        -webkit-app-region: no-drag;
        app-region: no-drag;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif;
        transition: left 0.32s cubic-bezier(0.32, 0.72, 0, 1);
      }
      #agy-notch-root.dragging {
        transition: none !important;
      }
      #agy-notch-root.dragging #agy-notch-body {
        cursor: grabbing !important;
        transition: none !important;
        box-shadow: 0 14px 32px rgba(0, 0, 0, 0.78), inset 0 -1px 0 rgba(255, 255, 255, 0.30) !important;
      }
      .agy-notch-wing {
        display: block;
        flex-shrink: 0;
        pointer-events: none;
        width: 14px;
        height: 13px;
        opacity: 1;
        transition: width 0.34s cubic-bezier(0.32, 0.72, 0, 1), height 0.34s cubic-bezier(0.32, 0.72, 0, 1);
      }
      .agy-notch-wing-l { margin-right: -0.5px; }
      .agy-notch-wing-r { margin-left: -0.5px; }
      #agy-notch-root[data-mode="expanded"] .agy-notch-wing {
        width: 20px;
        height: 19px;
      }
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]) .agy-notch-wing {
        width: 5px;
        height: 5px;
      }
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]):hover .agy-notch-wing,
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]):focus-within .agy-notch-wing {
        width: 14px;
        height: 13px;
      }
      #agy-notch-body {
        position: relative;
        pointer-events: auto;
        -webkit-app-region: no-drag;
        app-region: no-drag;
        background: #000000;
        color: #f4f4f5;
        overflow: hidden;
        box-sizing: border-box;
        touch-action: none;
        border: none;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.56), inset 0 -1px 0 rgba(255, 255, 255, 0.12);
        transition: width 0.34s cubic-bezier(0.32, 0.72, 0, 1), height 0.32s cubic-bezier(0.32, 0.72, 0, 1), border-radius 0.34s cubic-bezier(0.32, 0.72, 0, 1), padding 0.30s cubic-bezier(0.32, 0.72, 0, 1), box-shadow 0.26s ease, transform 0.20s cubic-bezier(0.32, 0.72, 0, 1);
      }
      #agy-notch-root[data-mode="compact"] #agy-notch-body {
        width: 248px;
        height: 33px;
        border-radius: 0 0 14px 14px;
        padding: 0 10px 3px 9px;
        cursor: grab;
      }
      #agy-notch-root[data-mode="compact"] #agy-notch-body:hover {
        width: 266px;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.64), inset 0 -1px 0 rgba(255, 255, 255, 0.22);
      }
      #agy-notch-root[data-mode="working"] #agy-notch-body {
        width: 292px;
        height: 34px;
        border-radius: 0 0 14px 14px;
        padding: 0 10px 3px 11px;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.66), inset 0 -1px 0 rgba(255, 255, 255, 0.16);
        cursor: grab;
      }
      #agy-notch-root[data-mode="ready"] #agy-notch-body {
        width: 288px;
        height: 34px;
        border-radius: 0 0 14px 14px;
        padding: 0 10px 3px 11px;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.64), inset 0 -1px 0 rgba(74, 222, 128, 0.50);
        cursor: grab;
      }
      #agy-notch-root[data-fit="slim"]:not([data-mode="expanded"]) #agy-notch-body {
        width: 184px;
        padding: 0 8px 3px 8px;
      }
      #agy-notch-root[data-fit="slim"]:not([data-mode="expanded"]) [data-di-eq],
      #agy-notch-root[data-fit="slim"]:not([data-mode="expanded"]) [data-di-timer],
      #agy-notch-root[data-fit="slim"]:not([data-mode="expanded"]) [data-di-ready-time] {
        display: none;
      }
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]) #agy-notch-body {
        width: 92px;
        height: 10px;
        border-radius: 0 0 5px 5px;
        padding: 0;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.40);
      }
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]):not(:hover):not(:focus-within) .agy-di-view {
        display: none !important;
        animation: none !important;
      }
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]):not(:hover):not(:focus-within) .agy-notch-rim-bar {
        left: 16px;
        right: 16px;
        bottom: 3px;
        height: 2px;
        background: rgba(255, 255, 255, 0.14);
      }
      #agy-notch-root[data-fit="tuck"][data-mode="ready"]:not(:hover):not(:focus-within) .agy-notch-rim-fill {
        width: 100% !important;
        opacity: 0.9;
        background: #4ade80;
      }
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]):hover #agy-notch-body,
      #agy-notch-root[data-fit="tuck"]:not([data-mode="expanded"]):focus-within #agy-notch-body {
        width: 276px;
        height: 34px;
        border-radius: 0 0 14px 14px;
        padding: 0 10px 3px 10px;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.66), inset 0 -1px 0 rgba(255, 255, 255, 0.18);
      }
      #agy-notch-root[data-mode="expanded"] #agy-notch-body {
        width: 488px;
        max-width: calc(100vw - 44px);
        border-radius: 0 0 22px 22px;
        padding: 18px 18px 14px;
        cursor: grab;
        box-shadow: 0 26px 72px rgba(0, 0, 0, 0.84), inset 0 -1px 0 rgba(255, 255, 255, 0.12);
      }
      .agy-di-view { display: none; }
      #agy-notch-root[data-mode="compact"] .agy-di-compact { display: flex; align-items: center; justify-content: space-between; height: 30px; gap: 10px; animation: agyNotchCompactIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both; }
      #agy-notch-root[data-mode="working"] .agy-di-working { display: flex; align-items: center; justify-content: space-between; height: 31px; gap: 8px; animation: agyNotchCompactIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both; }
      #agy-notch-root[data-mode="ready"] .agy-di-ready { display: flex; align-items: center; justify-content: space-between; height: 31px; gap: 8px; animation: agyNotchCompactIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both; }
      #agy-notch-root[data-mode="expanded"] .agy-di-expanded { display: flex; flex-direction: column; gap: 11px; animation: agyNotchContentIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both; }
      .agy-notch-left {
        display: flex;
        align-items: center;
        gap: 7px;
        flex: 1;
        min-width: 0;
        overflow: hidden;
      }
      .agy-notch-cam {
        display: none;
      }
      .agy-notch-right {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 5px;
        flex-shrink: 0;
      }
      .agy-notch-rim-bar {
        position: absolute;
        left: 14px;
        right: 14px;
        bottom: 0;
        height: 2.5px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.09);
        overflow: hidden;
        pointer-events: none;
      }
      #agy-notch-root[data-mode="expanded"] .agy-notch-rim-bar {
        display: none;
      }
      .agy-notch-rim-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 0%;
        border-radius: 999px;
        background: var(--agy-sp-accent, #ffffff);
        opacity: 0.58;
        transition: opacity 0.2s ease;
      }
      .agy-notch-rim-fill.peeking {
        opacity: 1;
        background: linear-gradient(90deg, var(--agy-sp-accent, #ffffff), #ffffff);
      }
      .agy-notch-rim-sweep {
        position: absolute;
        inset: 0;
        width: 38%;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, var(--agy-sp-accent, #ffffff), #ffffff);
        animation: agyProgressSlide 1.45s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        display: none;
      }
      #agy-notch-root[data-mode="working"] .agy-notch-rim-sweep {
        display: block;
      }
      #agy-notch-root[data-mode="working"][data-peeking="1"] .agy-notch-rim-sweep {
        display: none;
      }
      .agy-notch-grip {
        width: 30px;
        height: 2.5px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.22);
        margin: 2px auto 0;
        transition: background 0.2s ease, width 0.2s ease;
      }
      #agy-notch-body:hover .agy-notch-grip {
        width: 40px;
        background: rgba(255, 255, 255, 0.44);
      }
      .agy-notch-tabs {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
      }
      .agy-notch-tab {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 11px;
        border: none;
        border-radius: 999px;
        background: transparent;
        color: rgba(255, 255, 255, 0.66);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease;
      }
      .agy-notch-tab:hover { color: #ffffff; }
      .agy-notch-tab.active {
        background: rgba(255, 255, 255, 0.18);
        color: #ffffff;
      }
      .agy-notch-pane { display: none; }
      #agy-notch-root[data-tab="nook"] .agy-notch-pane-nook { display: flex; flex-direction: column; gap: 11px; animation: agyNotchPaneIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both; }
      #agy-notch-root[data-tab="upnext"] .agy-notch-pane-upnext { display: flex; flex-direction: column; gap: 8px; animation: agyNotchPaneIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both; }
      #agy-notch-root[data-tab="progress"] .agy-notch-pane-progress { display: flex; flex-direction: column; gap: 11px; animation: agyNotchPaneIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both; }
      .agy-upnext-scroll {
        overflow-y: auto;
        max-height: 224px;
        display: flex;
        flex-direction: column;
        gap: 3px;
        scrollbar-width: none !important;
      }
      .agy-upnext-scroll::-webkit-scrollbar {
        display: none !important;
        width: 0 !important;
      }
      .agy-upnext-sec {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
        padding: 10px 6px 6px;
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
        color: #ffffff;
      }
      .agy-upnext-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 8px;
        border-radius: 8px;
        transition: background 0.16s ease;
      }
      .agy-upnext-row:hover {
        background: rgba(255, 255, 255, 0.08);
      }
      .agy-upnext-row.is-now {
        background: transparent;
      }
      .agy-upnext-thumb {
        position: relative;
        width: 44px;
        height: 44px;
        border-radius: 6px;
        overflow: hidden;
        flex-shrink: 0;
        background: rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .agy-upnext-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .agy-upnext-thumb-play {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.52);
        color: #ffffff;
        opacity: 0;
        transition: opacity 0.14s ease;
      }
      .agy-upnext-row:hover .agy-upnext-thumb-play {
        opacity: 1;
      }
      .agy-k-pill:disabled {
        opacity: 0.42;
        cursor: not-allowed;
        transform: none;
      }
      .agy-k-search-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding: 10px 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.10);
        background: rgba(255, 255, 255, 0.03);
      }
      .agy-upnext-play {
        display: flex;
        align-items: center;
        gap: 9px;
        flex: 1;
        min-width: 0;
        background: transparent;
        border: none;
        padding: 0;
        color: #f4f4f5;
        text-align: left;
        cursor: pointer;
        font-family: inherit;
      }
      .agy-upnext-mini-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 5px 9px;
        border-radius: 9px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.07);
        font-size: 11px;
        color: rgba(255, 255, 255, 0.78);
      }
      .agy-k-queue-drawer {
        position: absolute;
        top: 56px;
        right: 24px;
        width: 344px;
        max-height: 70vh;
        z-index: 20;
        display: none;
        flex-direction: column;
        gap: 10px;
        padding: 14px;
        border-radius: 18px;
        background: rgba(10, 10, 14, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.15);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        color: #f4f4f5;
      }
      .agy-k-queue-drawer.open {
        display: flex;
        transform-origin: top right;
        animation: agyPopIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .agy-k-queue-drawer .agy-upnext-scroll {
        max-height: 54vh;
      }
      #agy-karaoke-panel .agy-upnext-scroll {
        max-height: none;
        flex: 1;
        padding: 10px 12px 18px;
      }
      .agy-di-eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 2.5px;
        height: 13px;
        flex-shrink: 0;
      }
      .agy-di-eq span {
        width: 2.5px;
        height: 100%;
        border-radius: 999px;
        background: var(--agy-sp-accent, #1db954);
        transform-origin: center bottom;
        transform: scaleY(0.28);
        transition: transform 0.08s linear;
      }
      .agy-di-eq.paused span {
        transform: scaleY(0.22) !important;
        opacity: 0.40;
      }
      .agy-di-prog-track {
        flex: 1;
        height: 3.5px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
        overflow: hidden;
        position: relative;
      }
      .agy-di-prog-bar {
        position: absolute;
        inset: 0;
        width: 40%;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, var(--agy-sp-accent, #ffffff), #ffffff);
        animation: agyProgressSlide 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      .agy-k-island-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        display: inline-block;
        flex-shrink: 0;
      }
      .agy-k-island-dot.running { background: var(--agy-sp-accent, #38bdf8); animation: agyIslandPulse 1.3s ease-in-out infinite; }
      .agy-k-island-dot.ready { background: #4ade80; }
      .agy-k-island-dot.idle { background: rgba(255, 255, 255, 0.34); }
      #agy-bottom-switch {
        position: fixed;
        bottom: 10px;
        right: 16px;
        z-index: 44;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3.5px;
        border-radius: 999px;
        background: rgba(8, 8, 12, 0.90);
        border: 1px solid rgba(255, 255, 255, 0.13);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52);
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif;
        animation: agyPillIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        transition: left 0.26s cubic-bezier(0.32, 0.72, 0, 1), right 0.26s cubic-bezier(0.32, 0.72, 0, 1), bottom 0.26s cubic-bezier(0.32, 0.72, 0, 1);
      }
      .surface-composer[data-agy-pill-clear="1"] {
        margin-bottom: 46px !important;
        transition: margin-bottom 0.22s cubic-bezier(0.32, 0.72, 0, 1) !important;
      }
      #agy-bottom-switch.hidden { display: none; }
      .agy-bs-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border: none;
        border-radius: 999px;
        background: transparent;
        color: rgba(255, 255, 255, 0.80);
        font-size: 12px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        flex-shrink: 0;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
      }
      .agy-bs-btn:hover {
        background: rgba(255, 255, 255, 0.14);
        color: #ffffff;
      }
      .agy-bs-btn:active { transform: scale(0.95); }
      .agy-bs-btn.primary {
        background: rgba(255, 255, 255, 0.16);
        color: #ffffff;
      }
      .agy-bs-btn.primary:hover {
        background: rgba(255, 255, 255, 0.24);
      }
      #agy-karaoke-panel {
        position: fixed;
        top: 0;
        right: 0;
        width: 320px;
        height: 100vh;
        z-index: 35;
        display: flex;
        flex-direction: column;
        background: linear-gradient(180deg, rgba(18, 18, 20, 0.94) 0%, rgba(12, 12, 14, 0.97) 100%);
        border-left: 1px solid rgba(255, 255, 255, 0.10);
        color: #f4f4f5;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif;
        box-sizing: border-box;
        overflow: hidden;
        animation: agyPanelSlideIn 0.38s cubic-bezier(0.32, 0.72, 0, 1) both;
      }
      #agy-karaoke-stage {
        position: fixed;
        inset: 0;
        z-index: 60;
        display: flex;
        flex-direction: column;
        background: transparent;
        color: #ffffff;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif;
        overflow: hidden;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.22s ease;
        will-change: opacity;
      }
      #agy-karaoke-stage.agy-stage-visible {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
      }
      .agy-k-stage-mesh {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .agy-k-stage-shell {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        min-height: 0;
      }
      .agy-k-topbar {
        position: relative;
        z-index: 6;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 40px 24px 8px;
        flex-shrink: 0;
        opacity: 0.78;
        -webkit-app-region: no-drag;
        app-region: no-drag;
        transition: opacity 0.28s cubic-bezier(0.32, 0.72, 0, 1);
      }
      .agy-k-topbar:hover,
      .agy-k-topbar:focus-within {
        opacity: 1;
      }
      .agy-k-pill {
        -webkit-app-region: no-drag;
        app-region: no-drag;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.10);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: rgba(255, 255, 255, 0.92);
        font-size: 12px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
        flex-shrink: 0;
        cursor: pointer;
        transition: background 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1), color 0.2s ease;
      }
      .agy-k-pill-icon {
        width: 30px;
        height: 30px;
        padding: 0;
      }
      #agy-karaoke-panel .agy-k-panel-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 10px 10px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        flex-shrink: 0;
      }
      #agy-karaoke-panel .agy-k-panel-top .agy-k-pill {
        height: 28px;
        padding: 0 9px;
        gap: 4px;
        font-size: 11.5px;
        box-sizing: border-box;
      }
      #agy-karaoke-panel .agy-k-panel-top .agy-k-pill-icon {
        width: 28px;
        padding: 0;
      }
      .agy-k-pill:hover {
        background: rgba(255, 255, 255, 0.20);
        color: #ffffff;
      }
      .agy-k-pill:active {
        transform: scale(0.95);
      }
      .agy-k-pill.active {
        background: rgba(255, 255, 255, 0.24);
        border-color: rgba(255, 255, 255, 0.40);
        color: #ffffff;
      }
      .agy-k-display-pop {
        position: absolute;
        top: 56px;
        right: 28px;
        width: 286px;
        z-index: 20;
        display: none;
        flex-direction: column;
        gap: 12px;
        padding: 14px;
        border-radius: 18px;
        background: rgba(10, 10, 14, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 22px 56px rgba(0, 0, 0, 0.70);
        color: #f4f4f5;
      }
      .agy-k-display-pop.open {
        display: flex;
        transform-origin: top right;
        animation: agyPopIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      #agy-karaoke-panel .agy-k-display-pop {
        top: 52px;
        right: 12px;
        width: 268px;
      }
      .agy-k-stage-grid {
        position: relative;
        z-index: 2;
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: 0.45fr 0.55fr;
        gap: 16px;
        padding: 16px 44px 32px;
        align-items: center;
        transition: grid-template-columns 0.52s cubic-bezier(0.32, 0.72, 0, 1);
      }
      #agy-karaoke-stage[data-subview="artwork"] .agy-k-stage-grid {
        grid-template-columns: 1fr 0fr;
      }
      #agy-karaoke-stage[data-subview="artwork"] .agy-k-lyrics-col {
        opacity: 0;
        pointer-events: none;
        overflow: hidden;
      }
      #agy-karaoke-stage[data-subview="pure"] .agy-k-stage-grid {
        grid-template-columns: 0fr 1fr;
      }
      #agy-karaoke-stage[data-subview="pure"] .agy-k-left-col {
        opacity: 0;
        pointer-events: none;
        overflow: hidden;
        transform: scale(0.9);
      }
      #agy-karaoke-stage[data-subview="pure"] .agy-k-line {
        font-size: clamp(32px, 3.8vw, 56px);
        text-align: center;
        transform-origin: center center;
        padding: 14px 20px;
      }
      #agy-karaoke-stage[data-subview="focus"] .agy-k-stage-grid {
        grid-template-columns: 0.34fr 0.66fr;
      }
      #agy-karaoke-stage[data-subview="focus"] .agy-k-line {
        font-size: clamp(30px, 3.2vw, 48px);
        text-align: center;
        transform-origin: center center;
      }
      #agy-karaoke-stage .agy-k-left-col {
        animation: agyStageColIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.04s both;
      }
      #agy-karaoke-stage .agy-k-lyrics-col {
        animation: agyStageColIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.09s both;
      }
      .agy-k-left-col {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: center;
        gap: 18px;
        width: min(42vh, 29vw, 372px);
        max-width: 100%;
        margin: 0 auto;
        transition: transform 0.52s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.38s ease;
      }
      .agy-k-art-wrap {
        position: relative;
        width: 100%;
        aspect-ratio: 1 / 1;
        padding: 0;
        border: none;
        background: transparent;
        border-radius: 18px;
        overflow: hidden;
        box-shadow: 0 28px 72px rgba(0, 0, 0, 0.58), 0 0 56px var(--agy-sp-glow, rgba(255, 255, 255, 0.18));
        transition: transform 0.52s cubic-bezier(0.32, 0.72, 0, 1), border-radius 0.5s ease, box-shadow 0.7s ease;
        transform: scale(1);
        cursor: pointer;
        flex-shrink: 0;
      }
      .agy-k-art-wrap.paused {
        transform: scale(0.92);
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.5);
      }
      .agy-k-art-wrap.vinyl {
        border-radius: 50%;
        border: 3px solid rgba(255, 255, 255, 0.16);
      }
      .agy-k-art-wrap.vinyl img {
        animation: agyVinylSpin 18s linear infinite;
      }
      .agy-k-art-wrap.vinyl.paused img {
        animation-play-state: paused;
      }
      .agy-k-art-wrap.vinyl::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: ${assetUrl('assets/apple-hig-vinyl-disc.svg') ? `url("${assetUrl('assets/apple-hig-vinyl-disc.svg')}") center/cover no-repeat` : 'radial-gradient(circle, #0a0a0f 12%, rgba(255,255,255,0.22) 13%, transparent 15%)'};
        pointer-events: none;
      }
      #agy-karaoke-stage::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        ${assetUrl('assets/apple-hig-grain.svg') ? `background-image: url("${assetUrl('assets/apple-hig-grain.svg')}"); background-repeat: repeat; background-size: 140px 140px; opacity: 0.72;` : ''}
      }
      .agy-k-art-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .agy-k-scrubber {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .agy-k-scrub-input,
      .agy-k-vol-input {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.20);
        cursor: pointer;
        transition: height 0.16s ease, filter 0.16s ease;
      }
      .agy-k-scrub-input:hover,
      .agy-k-vol-input:hover {
        height: 8px;
      }
      .agy-k-scrub-input::-webkit-slider-thumb,
      .agy-k-vol-input::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.40);
        cursor: pointer;
        opacity: 0.92;
        transition: transform 0.16s ease, opacity 0.16s ease;
      }
      .agy-k-scrub-input:hover::-webkit-slider-thumb,
      .agy-k-vol-input:hover::-webkit-slider-thumb {
        transform: scale(1.22);
        opacity: 1;
      }
      .agy-k-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
      }
      .agy-k-btn {
        background: none;
        border: none;
        color: rgba(255, 255, 255, 0.78);
        cursor: pointer;
        padding: 8px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: color 0.2s ease, background 0.2s ease, transform 0.22s cubic-bezier(0.32, 0.72, 0, 1);
      }
      .agy-k-btn:hover {
        color: #ffffff;
        background: rgba(255, 255, 255, 0.14);
      }
      .agy-k-btn:active {
        transform: scale(0.9);
      }
      .agy-k-btn.active {
        color: var(--agy-sp-accent, #1db954);
      }
      .agy-k-btn-play {
        width: 52px;
        height: 52px;
        background: rgba(255, 255, 255, 0.18);
        color: #ffffff;
      }
      .agy-k-btn-play:hover {
        background: rgba(255, 255, 255, 0.28);
        transform: scale(1.06);
      }
      .agy-k-lyrics-col {
        position: relative;
        height: 100%;
        min-height: 0;
        display: flex;
        flex-direction: column;
        transition: opacity 0.35s ease;
      }
      .agy-k-lyrics-scroll {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 36vh 8% 42vh 4%;
        box-sizing: border-box;
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
        -webkit-mask-image: linear-gradient(transparent 0%, black 14%, black 86%, transparent 100%);
        mask-image: linear-gradient(transparent 0%, black 14%, black 86%, transparent 100%);
      }
      .agy-k-lyrics-scroll::-webkit-scrollbar,
      .agy-k-lyrics-scroll::-webkit-scrollbar-track,
      .agy-k-lyrics-scroll::-webkit-scrollbar-thumb {
        display: none !important;
        width: 0 !important;
        height: 0 !important;
        background: transparent !important;
      }
      #agy-karaoke-panel .agy-k-lyrics-scroll {
        padding: 26vh 20px 32vh 20px;
      }
      .agy-k-line {
        display: block;
        width: 100%;
        text-align: left;
        background: transparent;
        border: none;
        padding: 10px 14px;
        margin: 5px 0;
        border-radius: 14px;
        cursor: pointer;
        font-family: inherit;
        font-weight: 800;
        letter-spacing: -0.028em;
        line-height: 1.20;
        font-size: clamp(24px, 2.55vw, 39px);
        color: var(--agy-sp-fg-muted, rgba(255, 255, 255, 0.24));
        transform-origin: left center;
        transform: translate3d(0, 0, 0) scale(0.95);
        backface-visibility: hidden;
        opacity: 0.36;
        transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1), color 0.36s ease, background 0.22s ease;
      }
      #agy-karaoke-panel .agy-k-line {
        font-size: 20px;
        padding: 8px 10px;
        margin: 2px 0;
      }
      .agy-k-line.near {
        color: var(--agy-sp-fg-near, rgba(255, 255, 255, 0.44));
        opacity: 0.54;
      }
      .agy-k-line.past {
        color: var(--agy-sp-fg-past, rgba(255, 255, 255, 0.18));
        opacity: 0.24;
      }
      .agy-k-lyrics-scroll:hover .agy-k-line {
        opacity: 0.86;
      }
      .agy-k-line:hover {
        background: rgba(255, 255, 255, 0.10);
        color: var(--agy-sp-line-hover, rgba(255, 255, 255, 0.96));
        opacity: 1;
      }
      .agy-k-line.active {
        transform: translate3d(0, -2px, 0) scale(1.04);
        opacity: 1;
        color: #ffffff;
      }
      .agy-k-w {
        display: inline-block;
        padding: 0 0.045em;
        transform: translate3d(0, 0, 0) scale(1);
        transform-origin: center bottom;
        backface-visibility: hidden;
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease;
      }
      .agy-k-line.active .agy-k-w {
        color: transparent;
        background-image: linear-gradient(90deg, #ffffff 0%, #ffffff var(--w-p, 0%), rgba(255, 255, 255, 0.36) calc(var(--w-p, 0%) + 14%), rgba(255, 255, 255, 0.36) 100%);
        -webkit-background-clip: text;
        background-clip: text;
        will-change: transform;
      }
      .agy-k-line.active .agy-k-w.next-w {
        transform: translate3d(0, -0.5px, 0) scale(1.008);
      }
      .agy-k-line.active .agy-k-w.done {
        --w-p: 100%;
        transform: translate3d(0, 0, 0) scale(1);
      }
      .agy-k-line.active .agy-k-w.now {
        transform: translate3d(0, -1.8px, 0) scale(1.028);
        filter: drop-shadow(0 0 10px var(--agy-sp-glow, rgba(255, 255, 255, 0.36)));
      }
      [data-lyric-style="neon"] .agy-k-line.active .agy-k-w.now {
        filter: drop-shadow(0 0 12px var(--agy-sp-accent, #38bdf8));
      }
      [data-lyric-style="minimal"] .agy-k-line.active .agy-k-w.now {
        transform: none;
        filter: none;
      }
      [data-lyric-style="minimal"] .agy-k-line {
        filter: none !important;
        font-weight: 700;
      }
      [data-lyric-style="minimal"] .agy-k-line.active {
        transform: scale(1.0);
        text-shadow: none;
      }
      .agy-k-dots {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 12px 16px;
        margin: 6px 0;
      }
      .agy-k-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #ffffff;
        animation: agyDotPulse 1.6s ease-in-out infinite;
      }
      .agy-k-dot:nth-child(2) { animation-delay: 0.22s; }
      .agy-k-dot:nth-child(3) { animation-delay: 0.44s; }
      .agy-k-sync-pill {
        position: absolute;
        bottom: 20px;
        right: 24px;
        z-index: 6;
        display: none;
      }
      .agy-k-sync-pill.visible {
        display: inline-flex;
        animation: agyPillIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      #agy-k-search-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99992;
        background: rgba(0, 0, 0, 0.42);
      }
      #agy-k-search-sheet {
        position: fixed;
        top: 64px;
        left: 50%;
        transform: translateX(-50%);
        width: min(540px, 90vw);
        max-height: 70vh;
        z-index: 99994;
        display: flex;
        flex-direction: column;
        background: rgba(10, 10, 14, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 20px;
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.76);
        color: #ffffff;
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif;
        overflow: hidden;
        animation: agySheetPop 0.34s cubic-bezier(0.32, 0.72, 0, 1) both;
      }
      .agy-k-search-row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 9px 14px;
        background: transparent;
        border: none;
        border-radius: 10px;
        color: #f4f4f5;
        text-align: left;
        cursor: pointer;
        transition: background 0.18s ease, transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);
      }
      .agy-k-search-row:hover {
        background: rgba(255, 255, 255, 0.10);
      }
      .agy-k-search-row:active {
        transform: scale(0.99);
      }
      @keyframes agyAbKenBurns {
        0% { transform: translate3d(-4.5%, -3.5%, 0) scale(1.14) rotate(-1.0deg); }
        25% { transform: translate3d(4.2%, -2.8%, 0) scale(1.20) rotate(0.9deg); }
        50% { transform: translate3d(3.8%, 4.2%, 0) scale(1.16) rotate(-0.7deg); }
        75% { transform: translate3d(-3.8%, 3.5%, 0) scale(1.21) rotate(1.0deg); }
        100% { transform: translate3d(-4.5%, -3.5%, 0) scale(1.14) rotate(-1.0deg); }
      }
      @keyframes agyAbOrb1 {
        0% { transform: translate3d(-22%, -15%, 0) scale(1.02); }
        33% { transform: translate3d(24%, -8%, 0) scale(1.18); }
        66% { transform: translate3d(10%, 20%, 0) scale(0.96); }
        100% { transform: translate3d(-22%, -15%, 0) scale(1.02); }
      }
      @keyframes agyAbOrb2 {
        0% { transform: translate3d(22%, 16%, 0) scale(1.04); }
        33% { transform: translate3d(-18%, 20%, 0) scale(0.94); }
        66% { transform: translate3d(-20%, -16%, 0) scale(1.16); }
        100% { transform: translate3d(22%, 16%, 0) scale(1.04); }
      }
      .agy-ab-gpu {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
        display: none;
        background: #050508;
        contain: layout style;
        isolation: isolate;
        transition: opacity 0.18s ease;
      }
      .agy-ab-gpu.active {
        display: block;
      }
      .agy-ab-slot {
        position: absolute;
        inset: -16%;
        width: 132%;
        height: 132%;
        background-size: cover;
        background-position: center;
        opacity: 0;
        transition: opacity 3s cubic-bezier(0.4, 0, 0.2, 1);
        backface-visibility: hidden;
        will-change: transform, opacity;
        animation: agyAbKenBurns 22s cubic-bezier(0.37, 0, 0.63, 1) infinite;
      }
      .agy-ab-slot.visible {
        opacity: 1;
      }
      .agy-ab-orb {
        position: absolute;
        inset: -28%;
        width: 156%;
        height: 156%;
        mix-blend-mode: screen;
        opacity: 0.62;
        backface-visibility: hidden;
        will-change: transform;
        pointer-events: none;
      }
      .agy-ab-orb-1 {
        animation: agyAbOrb1 18s cubic-bezier(0.37, 0, 0.63, 1) infinite;
      }
      .agy-ab-orb-2 {
        opacity: 0.48;
        animation: agyAbOrb2 24s cubic-bezier(0.37, 0, 0.63, 1) infinite;
      }
      .agy-ab-dither {
        position: absolute;
        inset: 0;
        opacity: 0.028;
        pointer-events: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='64' height='64' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
        background-size: 64px 64px;
      }
      .agy-ab-vig {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(circle at 50% 50%, rgba(5, 5, 8, 0.06) 22%, rgba(4, 4, 8, 0.56) 100%);
      }
      body[data-agy-wave-live="1"] .agy-shell [data-agy-greeting]::before {
        display: none !important;
      }
      #agy-greeting-wave {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        width: min(260px, 68vw);
        height: 40px;
        margin: 0 auto 12px;
        pointer-events: none;
        contain: layout style;
      }
      #agy-greeting-wave span {
        display: block;
        width: 3.5px;
        height: 34px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.92), var(--agy-sp-accent, #38bdf8));
        transform: scaleY(0.14);
        transform-origin: center center;
        opacity: 0.42;
        will-change: transform;
        transition: opacity 0.28s ease;
      }
      #agy-greeting-wave.live span {
        opacity: 0.92;
      }
      #agy-greeting-wave.idle span {
        transform: scaleY(0.14) !important;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
      }
      .agy-greeting-logo-reactive {
        transform-origin: center center;
        will-change: transform;
        transition: transform 0.12s cubic-bezier(0.22, 1, 0.36, 1), filter 0.16s ease;
      }
      .agy-greeting-logo-reactive.idle {
        transform: scale3d(1, 1, 1) !important;
        filter: none !important;
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), filter 0.4s ease;
      }
      @media (prefers-reduced-motion: reduce) {
        .agy-shell,
        #agy-notch-root,
        #agy-bottom-switch,
        .surface-composer[data-agy-pill-clear="1"],
        .agy-notch-wing,
        #agy-notch-body,
        .agy-k-art-wrap,
        .agy-k-stage-grid,
        .agy-k-left-col,
        .agy-k-lyrics-col,
        .agy-k-line {
          transition-duration: 0.01ms !important;
        }
        .agy-k-art-wrap.vinyl img,
        .agy-k-dot,
        .agy-k-island-dot,
        .agy-di-prog-bar,
        .agy-notch-rim-sweep,
        .agy-di-compact,
        .agy-di-working,
        .agy-di-ready,
        .agy-di-expanded,
        .agy-notch-pane-nook,
        .agy-notch-pane-progress,
        #agy-bottom-switch,
        #agy-karaoke-panel,
        #agy-karaoke-stage,
        #agy-karaoke-stage .agy-k-left-col,
        #agy-karaoke-stage .agy-k-lyrics-col,
        .agy-k-display-pop.open,
        .agy-k-queue-drawer.open,
        .agy-k-sync-pill.visible,
        #agy-k-search-sheet,
        .agy-ab-slot,
        .agy-ab-orb {
          animation: none !important;
        }
      }
    `;
  }

  function ensureAlbumBlurGpuLayer(container, id) {
    if (!container) return null;
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.className = 'agy-ab-gpu';
      el.innerHTML = '<div class="agy-ab-slot agy-ab-slot-a"></div><div class="agy-ab-slot agy-ab-slot-b"></div><div class="agy-ab-orb agy-ab-orb-1"></div><div class="agy-ab-orb agy-ab-orb-2"></div><div class="agy-ab-dither"></div><div class="agy-ab-vig"></div>';
      container.appendChild(el);
    }
    return el;
  }

  function syncAlbumBlurGpuLayers(crossfade) {
    const isAb = state.bgMode === 'album-blur';
    const bgLayer = document.getElementById('agy-live-bg-layer');
    const stageEl = document.getElementById('agy-karaoke-stage');
    const bgGpu = bgLayer ? ensureAlbumBlurGpuLayer(bgLayer, 'agy-album-blur-bg') : null;
    const stageGpu = stageEl ? ensureAlbumBlurGpuLayer(stageEl, 'agy-stage-album-blur-bg') : null;
    const bgCanvas = document.getElementById('agy-spotify-mesh-canvas');
    const stageCanvas = document.getElementById('agy-stage-mesh-canvas');
    if (bgCanvas) bgCanvas.style.display = isAb ? 'none' : 'block';
    if (stageCanvas) stageCanvas.style.display = isAb ? 'none' : 'block';
    const c0 = state.paletteTo[0] || [140, 140, 160];
    const c1 = state.paletteTo[1] || [90, 90, 120];
    const orb1Bg = `radial-gradient(circle at 46% 48%, rgba(${c0[0]},${c0[1]},${c0[2]},0.65) 0%, rgba(${c0[0]},${c0[1]},${c0[2]},0.22) 42%, rgba(${c0[0]},${c0[1]},${c0[2]},0) 70%)`;
    const orb2Bg = `radial-gradient(circle at 54% 52%, rgba(${c1[0]},${c1[1]},${c1[2]},0.58) 0%, rgba(${c1[0]},${c1[1]},${c1[2]},0.18) 42%, rgba(${c1[0]},${c1[1]},${c1[2]},0) 70%)`;
    const slotNext = crossfade ? (state.abSlot === 'a' ? 'b' : 'a') : (state.abSlot || 'a');
    if (crossfade) state.abSlot = slotNext;
    const url = state.albumBlurDataUrl || '';
    [bgGpu, stageGpu].forEach((gpu) => {
      if (!gpu) return;
      if (gpu.classList.contains('active') !== isAb) {
        gpu.classList.toggle('active', isAb);
      }
      const nextOp = gpu.id === 'agy-stage-album-blur-bg'
        ? Math.min(1, 0.30 + state.ambientOpacity * 0.70).toFixed(2)
        : state.ambientOpacity.toFixed(2);
      if (gpu.dataset.abOp !== nextOp) {
        gpu.style.opacity = nextOp;
        gpu.dataset.abOp = nextOp;
      }
      const o1 = gpu.querySelector('.agy-ab-orb-1');
      const o2 = gpu.querySelector('.agy-ab-orb-2');
      if (o1 && o1.dataset.orbBg !== orb1Bg) {
        o1.style.background = orb1Bg;
        o1.dataset.orbBg = orb1Bg;
      }
      if (o2 && o2.dataset.orbBg !== orb2Bg) {
        o2.style.background = orb2Bg;
        o2.dataset.orbBg = orb2Bg;
      }
      if (url) {
        const sA = gpu.querySelector('.agy-ab-slot-a');
        const sB = gpu.querySelector('.agy-ab-slot-b');
        const activeSlot = slotNext === 'a' ? sA : sB;
        const otherSlot = slotNext === 'a' ? sB : sA;
        if (activeSlot) {
          if (activeSlot.dataset.abKey !== state.albumBlurKey) {
            activeSlot.style.backgroundImage = `url("${url}")`;
            activeSlot.dataset.abKey = state.albumBlurKey || '';
          }
          if (!activeSlot.classList.contains('visible')) activeSlot.classList.add('visible');
        }
        if (otherSlot && otherSlot.classList.contains('visible')) {
          otherSlot.classList.remove('visible');
        }
      }
    });
  }

  function applyAmbientOpacity() {
    const bgCanvas = document.getElementById('agy-spotify-mesh-canvas');
    if (bgCanvas) {
      bgCanvas.style.opacity = state.ambientOpacity.toFixed(2);
    }
    const stageCanvas = document.getElementById('agy-stage-mesh-canvas');
    if (stageCanvas) {
      stageCanvas.style.opacity = Math.min(1, 0.30 + state.ambientOpacity * 0.70).toFixed(2);
    }
    syncAlbumBlurGpuLayers(false);
    state.meshSleeping = false;
  }

  function ensureMeshCanvas() {
    const layer = document.getElementById('agy-live-bg-layer');
    if (!layer) return null;
    layer.classList.remove('agy-bg-hidden');
    let canvas = document.getElementById('agy-spotify-mesh-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'agy-spotify-mesh-canvas';
      canvas.width = 128;
      canvas.height = 72;
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;display:block;transform:translateZ(0);contain:strict;transition:opacity 0.16s ease;';
      layer.appendChild(canvas);
    }
    canvas.style.opacity = state.ambientOpacity.toFixed(2);
    return canvas;
  }

  function ensureBlurredArtCanvases() {
    if (!state.artworkImg || !state.artworkImg.complete || state.artworkImg.naturalWidth <= 0 || !state.artworkImgSrc) return null;
    if (state.blurredArtCanvasA && state.blurredArtCanvasB && state.blurredArtSrc === state.artworkImgSrc) {
      return { a: state.blurredArtCanvasA, b: state.blurredArtCanvasB };
    }
    const ca = document.createElement('canvas');
    ca.width = 128;
    ca.height = 128;
    const ctxA = ca.getContext('2d', { alpha: false });
    if (!ctxA) return null;
    ctxA.fillStyle = '#07070b';
    ctxA.fillRect(0, 0, 128, 128);
    ctxA.filter = 'blur(7px) saturate(2.15) brightness(0.88)';
    ctxA.drawImage(state.artworkImg, -10, -10, 148, 148);
    ctxA.filter = 'none';

    const cb = document.createElement('canvas');
    cb.width = 128;
    cb.height = 128;
    const ctxB = cb.getContext('2d', { alpha: false });
    if (!ctxB) return null;
    ctxB.fillStyle = '#06060a';
    ctxB.fillRect(0, 0, 128, 128);
    ctxB.save();
    ctxB.translate(128, 0);
    ctxB.scale(-1, 1);
    ctxB.filter = 'blur(11px) saturate(2.45) brightness(0.76)';
    ctxB.drawImage(state.artworkImg, -14, -14, 156, 156);
    ctxB.restore();

    if (state.blurredArtPrevA) {
      state.blurredArtPrevA.width = 0;
      state.blurredArtPrevA.height = 0;
      state.blurredArtPrevA = null;
    }
    if (state.blurredArtPrevB) {
      state.blurredArtPrevB.width = 0;
      state.blurredArtPrevB.height = 0;
      state.blurredArtPrevB = null;
    }
    if (state.blurredArtCanvasA && state.blurredArtSrc && state.blurredArtSrc !== state.artworkImgSrc) {
      state.blurredArtPrevA = state.blurredArtCanvasA;
      state.blurredArtPrevB = state.blurredArtCanvasB;
      state.blurredArtFadeStart = performance.now();
    }
    state.blurredArtCanvasA = ca;
    state.blurredArtCanvasB = cb;
    state.blurredArtSrc = state.artworkImgSrc;
    return { a: ca, b: cb };
  }

  function ensureAlbumBlurCanvas() {
    if (!state.artworkImg || !state.artworkImg.complete || state.artworkImg.naturalWidth <= 0 || !state.artworkImgSrc) return null;
    const blurPx = Math.max(0, Math.min(28, Math.round(state.coverBlur)));
    const key = `${state.artworkImgSrc}|${blurPx}`;
    if (state.albumBlurCanvas && state.albumBlurKey === key) return state.albumBlurCanvas;
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d', { alpha: false });
    if (!ctx) return null;
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, size, size);
    const scaledBlur = Math.round(blurPx * 1.85);
    const pad = Math.round(scaledBlur * 1.45);
    ctx.filter = scaledBlur > 0 ? `blur(${scaledBlur}px) saturate(1.18) brightness(0.86)` : 'saturate(1.08) brightness(0.88)';
    ctx.drawImage(state.artworkImg, -pad, -pad, size + pad * 2, size + pad * 2);
    ctx.filter = 'none';

    const prevSrc = state.albumBlurKey ? state.albumBlurKey.split('|')[0] : '';
    const isSongChange = Boolean(prevSrc && prevSrc !== state.artworkImgSrc);
    if (state.albumBlurCanvas) {
      state.albumBlurCanvas.width = 0;
      state.albumBlurCanvas.height = 0;
    }
    state.albumBlurCanvas = c;
    state.albumBlurKey = key;
    try {
      state.albumBlurDataUrl = c.toDataURL('image/jpeg', 0.92);
    } catch (e) {
      state.albumBlurDataUrl = '';
    }
    syncAlbumBlurGpuLayers(isSongChange);
    return c;
  }

  function stopBacksound() {
    if (state.bsSrc) {
      try { state.bsSrc.stop(); } catch (e) {}
      try { state.bsSrc.disconnect(); } catch (e) {}
      state.bsSrc = null;
    }
    if (state.bsCtx) {
      try { state.bsCtx.close().catch(() => {}); } catch (e) {}
      state.bsCtx = null;
    }
    state.bsGain = null;
    state.bsActiveMode = '';
  }

  function syncBacksound() {
    const want = (state.active && state.backsoundMode !== 'off' && !state.playing) ? state.backsoundMode : 'off';
    if (want === 'off') {
      if (state.bsGain && state.bsCtx) {
        try {
          const now = state.bsCtx.currentTime;
          state.bsGain.gain.cancelScheduledValues(now);
          state.bsGain.gain.setTargetAtTime(0.0001, now, 0.18);
        } catch (e) {}
      }
      if (state.backsoundMode === 'off' || !state.active) stopBacksound();
      return;
    }
    if (state.bsCtx && state.bsActiveMode === want && state.bsGain) {
      try {
        if (state.bsCtx.state === 'suspended') state.bsCtx.resume().catch(() => {});
        const now = state.bsCtx.currentTime;
        state.bsGain.gain.cancelScheduledValues(now);
        state.bsGain.gain.setTargetAtTime(want === 'vinyl' ? 0.055 : 0.048, now, 0.25);
      } catch (e) {}
      return;
    }
    stopBacksound();
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const sr = ctx.sampleRate || 44100;
      const len = sr * 3;
      const buf = ctx.createBuffer(1, len, sr);
      const ch = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.04 * white) / 1.04;
        let sample = lastOut * 2.2;
        if (want === 'vinyl' && Math.random() < 0.0014) {
          sample += (Math.random() * 2 - 1) * 0.55;
        }
        ch[i] = Math.max(-1, Math.min(1, sample));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = want === 'vinyl' ? 'bandpass' : 'lowpass';
      filter.frequency.value = want === 'vinyl' ? 1400 : 720;
      filter.Q.value = want === 'vinyl' ? 0.7 : 0.5;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.setTargetAtTime(want === 'vinyl' ? 0.055 : 0.048, ctx.currentTime, 0.30);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      state.bsCtx = ctx;
      state.bsGain = gain;
      state.bsSrc = src;
      state.bsActiveMode = want;
    } catch (e) {}
  }

  function backsoundLabelText() {
    if (state.backsoundMode === 'vinyl') return 'Vinyl';
    if (state.backsoundMode === 'rain') return 'Lo-Fi Rain';
    return 'Off';
  }

  function stopLiveBass() {
    state.bassLiveActive = false;
    if (state.bassStream) {
      try {
        state.bassStream.getTracks().forEach((tr) => tr.stop());
      } catch (e) {}
      state.bassStream = null;
    }
    if (state.bassCtx) {
      try { state.bassCtx.close().catch(() => {}); } catch (e) {}
      state.bassCtx = null;
    }
    state.bassAnalyser = null;
    state.bassFreqBuf = null;
  }

  async function startLiveBass() {
    stopLiveBass();
    state.bassError = '';
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      state.bassError = 'Audio input unavailable';
      state.bassMode = 'beat';
      savePrefs();
      updateAllInPlace();
      return false;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      if (!state.active || state.bassMode !== 'live') {
        stream.getTracks().forEach((tr) => tr.stop());
        return false;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        try { await ctx.resume(); } catch (e) {}
      }
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      state.bassStream = stream;
      state.bassCtx = ctx;
      state.bassAnalyser = analyser;
      state.bassFreqBuf = new Uint8Array(analyser.frequencyBinCount);
      state.bassLiveActive = true;
      state.meshSleeping = false;
      updateAllInPlace();
      return true;
    } catch (e) {
      stopLiveBass();
      state.bassError = 'Mic blocked, using Beat Sync';
      state.bassMode = 'beat';
      savePrefs();
      updateAllInPlace();
      return false;
    }
  }

  function sampleBassEnergy(nowMs) {
    if (!state.playing && !state.bassLiveActive) {
      state.bassEnergy *= 0.84;
      state.bassSurge *= 0.76;
      if (state.bassEnergy < 0.006) state.bassEnergy = 0;
      if (state.bassSurge < 0.006) state.bassSurge = 0;
      return state.bassEnergy;
    }

    let rawBass = 0;
    if (state.bassMode === 'live' && state.bassLiveActive && state.bassAnalyser && state.bassFreqBuf) {
      state.bassAnalyser.getByteFrequencyData(state.bassFreqBuf);
      let sum = 0;
      for (let i = 1; i <= 6; i++) {
        sum += state.bassFreqBuf[i] || 0;
      }
      rawBass = Math.min(1, (sum / (6 * 255)) * 1.45);
      if (rawBass < 0.04) rawBass = 0;
    } else if (state.playing) {
      const sec = currentPlaybackSec();
      const seed = (state.track.length % 5) * 0.06;
      const beatHz = 1.84 + seed;
      const phase = (sec * beatHz) % 1;
      const kick = Math.pow(Math.max(0, 1 - phase * 2.35), 1.9);
      const offKick = Math.pow(Math.max(0, 1 - (((sec * beatHz + 0.5) % 1) * 3.1)), 2.4) * 0.42;
      const sub = 0.28 * (0.5 + 0.5 * Math.sin(sec * Math.PI * beatHz));
      const phrase = 0.74 + 0.26 * Math.sin(sec * 0.48 + (state.track.length % 7));
      const barAccent = (Math.floor(sec * beatHz) % 4 === 0) ? 1.24 : 0.94;
      rawBass = Math.min(1, (kick * 0.80 + offKick + sub) * phrase * barAccent);
    }

    const alpha = rawBass > state.bassEnergy ? 0.48 : 0.11;
    state.bassEnergy += (rawBass - state.bassEnergy) * alpha;
    state.bassAvg += (state.bassEnergy - state.bassAvg) * 0.06;
    const delta = Math.max(0, state.bassEnergy - state.bassAvg);
    const targetSurge = Math.min(1, delta * 3.6);
    state.bassSurge += (targetSurge - state.bassSurge) * (targetSurge > state.bassSurge ? 0.52 : 0.15);
    return state.bassEnergy;
  }

  function drawMeshToCanvas(canvas, nowMs) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;

    const elapsed = Math.min(1, Math.max(0, (nowMs - state.paletteStart) / 3000));
    const ease = elapsed < 0.5 ? 4 * elapsed * elapsed * elapsed : 1 - Math.pow(-2 * elapsed + 2, 3) / 2;
    for (let i = 0; i < 5; i++) {
      for (let c = 0; c < 3; c++) {
        state.paletteCur[i][c] = Math.round(
          state.paletteFrom[i][c] + (state.paletteTo[i][c] - state.paletteFrom[i][c]) * ease
        );
      }
    }

    const isStage = state.layout === 'stage' || canvas.id === 'agy-stage-mesh-canvas';
    const bass = state.bassEnergy;
    const surge = state.bassSurge;
    const phase = state.meshPhase;
    const rBoost = isStage ? (1 + bass * 0.20 + surge * 0.10) : (1 + bass * 0.08);
    const aBoost = isStage ? (bass * 0.14 + surge * 0.07) : (bass * 0.08);
    const op = state.ambientOpacity;
    const vigEdge = Math.max(0.28, 0.72 - op * 0.34);
    const base = state.paletteCur[4];

    if (state.bgMode === 'obsidian') {
      ctx.fillStyle = '#060609';
      ctx.fillRect(0, 0, w, h);
      const t = phase * (isStage ? 0.55 : 0.34);
      const drift = isStage ? 0.14 : 0.06;
      const c0 = state.paletteCur[0];
      const c1 = state.paletteCur[1];
      ctx.globalCompositeOperation = 'screen';
      const g1 = ctx.createRadialGradient((0.24 + drift * Math.sin(t)) * w, (0.30 + drift * Math.cos(t * 0.85)) * h, 0, 0.26 * w, 0.30 * h, 0.64 * w * rBoost);
      g1.addColorStop(0, `rgba(${c0[0]}, ${c0[1]}, ${c0[2]}, ${Math.min(0.86, 0.50 + aBoost).toFixed(2)})`);
      g1.addColorStop(1, `rgba(${c0[0]}, ${c0[1]}, ${c0[2]}, 0)`);
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);
      const g2 = ctx.createRadialGradient((0.76 + drift * Math.cos(t * 0.9)) * w, (0.72 + drift * Math.sin(t)) * h, 0, 0.76 * w, 0.72 * h, 0.58 * w * rBoost);
      g2.addColorStop(0, `rgba(${c1[0]}, ${c1[1]}, ${c1[2]}, ${Math.min(0.76, 0.38 + aBoost).toFixed(2)})`);
      g2.addColorStop(1, `rgba(${c1[0]}, ${c1[1]}, ${c1[2]}, 0)`);
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      return;
    }

    if (state.bgMode === 'album-blur') {
      const plane = ensureAlbumBlurCanvas();
      if (plane) {
        ctx.fillStyle = '#050508';
        ctx.fillRect(0, 0, w, h);
        const t = phase * (isStage ? 0.62 : 0.48);
        const breathe = 1.12 + 0.04 * Math.sin(t * 0.55) + bass * 0.05;
        const ox = Math.sin(t * 0.43) * (w * (isStage ? 0.045 : 0.032));
        const oy = Math.cos(t * 0.57) * (h * (isStage ? 0.045 : 0.032));
        const drawCover = (imgEl) => {
          const scale = Math.max(w / imgEl.width, h / imgEl.height) * breathe;
          const dw = imgEl.width * scale;
          const dh = imgEl.height * scale;
          ctx.drawImage(imgEl, (w - dw) * 0.5 + ox, (h - dh) * 0.5 + oy, dw, dh);
        };
        const fProg = state.albumBlurPrev ? Math.min(1, Math.max(0, (nowMs - state.albumBlurFadeStart) / 3000)) : 1;
        const fEase = fProg < 0.5 ? 4 * fProg * fProg * fProg : 1 - Math.pow(-2 * fProg + 2, 3) / 2;
        if (state.albumBlurPrev && fProg < 1) {
          drawCover(state.albumBlurPrev);
          ctx.save();
          ctx.globalAlpha = fEase;
          drawCover(plane);
          ctx.restore();
        } else {
          drawCover(plane);
          if (state.albumBlurPrev && fProg >= 1) {
            state.albumBlurPrev.width = 0;
            state.albumBlurPrev.height = 0;
            state.albumBlurPrev = null;
          }
        }
        ctx.globalCompositeOperation = 'screen';
        const abDrift = isStage ? 0.34 : 0.28;
        const abOrbs = [
          { col: state.paletteCur[0], cx: 0.50 + abDrift * Math.sin(t * 0.61), cy: 0.48 + abDrift * Math.cos(t * 0.83), r: 0.56 * rBoost, a: Math.min(0.46, 0.24 + aBoost * 0.7) },
          { col: state.paletteCur[1], cx: 0.50 + abDrift * Math.cos(t * 0.73 + 1.5), cy: 0.52 + abDrift * Math.sin(t * 0.49 + 0.9), r: 0.52 * rBoost, a: Math.min(0.40, 0.20 + aBoost * 0.65) }
        ];
        for (let i = 0; i < abOrbs.length; i++) {
          const o = abOrbs[i];
          const g = ctx.createRadialGradient(o.cx * w, o.cy * h, 0, o.cx * w, o.cy * h, o.r * w);
          g.addColorStop(0, `rgba(${o.col[0]}, ${o.col[1]}, ${o.col[2]}, ${o.a.toFixed(2)})`);
          g.addColorStop(0.5, `rgba(${o.col[0]}, ${o.col[1]}, ${o.col[2]}, ${(o.a * 0.32).toFixed(2)})`);
          g.addColorStop(1, `rgba(${o.col[0]}, ${o.col[1]}, ${o.col[2]}, 0)`);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalCompositeOperation = 'source-over';
        const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.16, w * 0.5, h * 0.5, w * 0.80);
        vig.addColorStop(0, 'rgba(5, 5, 8, 0.08)');
        vig.addColorStop(1, `rgba(4, 4, 8, ${Math.min(0.60, vigEdge + 0.06).toFixed(2)})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, w, h);
        return;
      }
    }

    if (state.bgMode === 'blur-cover') {
      const planes = ensureBlurredArtCanvases();
      if (planes) {
        ctx.fillStyle = '#040407';
        ctx.fillRect(0, 0, w, h);
        const t = phase * (isStage ? 0.95 : 0.78);
        const scaleA = (isStage ? 1.56 : 1.48) + 0.08 * Math.sin(t * 0.53) + bass * 0.10;
        const oxA = Math.sin(t * 0.41) * (w * (isStage ? 0.12 : 0.09));
        const oyA = Math.cos(t * 0.63) * (h * (isStage ? 0.14 : 0.11));
        ctx.save();
        const drawA = w * scaleA;
        ctx.translate(w * 0.5 + oxA, h * 0.5 + oyA);
        ctx.rotate(t * (isStage ? 0.22 : 0.16));
        const fProg = state.blurredArtPrevA ? Math.min(1, Math.max(0, (nowMs - state.blurredArtFadeStart) / 3000)) : 1;
        const fEase = fProg < 0.5 ? 4 * fProg * fProg * fProg : 1 - Math.pow(-2 * fProg + 2, 3) / 2;
        if (state.blurredArtPrevA && fProg < 1) {
          ctx.drawImage(state.blurredArtPrevA, -drawA * 0.5, -drawA * 0.5, drawA, drawA);
          ctx.globalAlpha = fEase;
          ctx.drawImage(planes.a, -drawA * 0.5, -drawA * 0.5, drawA, drawA);
        } else {
          ctx.drawImage(planes.a, -drawA * 0.5, -drawA * 0.5, drawA, drawA);
        }
        ctx.restore();

        const scaleB = (isStage ? 1.64 : 1.54) + 0.09 * Math.cos(t * 0.47 + 1.2) + bass * 0.08;
        const oxB = Math.cos(t * 0.53 + 0.8) * (w * (isStage ? 0.14 : 0.10));
        const oyB = Math.sin(t * 0.37 + 1.7) * (h * (isStage ? 0.14 : 0.11));
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const drawB = w * scaleB;
        ctx.translate(w * 0.5 + oxB, h * 0.5 + oyB);
        ctx.rotate(-t * (isStage ? 0.17 : 0.13) + 1.4);
        if (state.blurredArtPrevB && fProg < 1) {
          ctx.globalAlpha = 0.52 * (1 - fEase);
          ctx.drawImage(state.blurredArtPrevB, -drawB * 0.5, -drawB * 0.5, drawB, drawB);
          ctx.globalAlpha = 0.52 * fEase;
          ctx.drawImage(planes.b, -drawB * 0.5, -drawB * 0.5, drawB, drawB);
        } else {
          ctx.globalAlpha = 0.52;
          ctx.drawImage(planes.b, -drawB * 0.5, -drawB * 0.5, drawB, drawB);
        }
        ctx.restore();
        if (state.blurredArtPrevA && fProg >= 1) {
          state.blurredArtPrevA.width = 0;
          state.blurredArtPrevA.height = 0;
          state.blurredArtPrevA = null;
          if (state.blurredArtPrevB) {
            state.blurredArtPrevB.width = 0;
            state.blurredArtPrevB.height = 0;
            state.blurredArtPrevB = null;
          }
        }

        ctx.globalCompositeOperation = 'screen';
        const orbDrift = isStage ? 0.36 : 0.30;
        const fluidOrbs = [
          { col: state.paletteCur[0], cx: 0.50 + orbDrift * Math.sin(t * 0.53), cy: 0.48 + orbDrift * Math.cos(t * 0.79), r: (0.54 + 0.06 * Math.sin(t * 0.61)) * rBoost, a: Math.min(0.62, 0.34 + aBoost) },
          { col: state.paletteCur[1], cx: 0.50 + orbDrift * Math.cos(t * 0.67 + 1.3), cy: 0.50 + orbDrift * Math.sin(t * 0.43 + 0.7), r: (0.52 + 0.06 * Math.cos(t * 0.57)) * rBoost, a: Math.min(0.56, 0.28 + aBoost * 0.9) },
          { col: state.paletteCur[2], cx: 0.48 + orbDrift * Math.sin(t * 0.41 + 2.6), cy: 0.52 + orbDrift * Math.cos(t * 0.89 + 1.1), r: (0.46 + 0.05 * Math.sin(t * 0.73)) * rBoost, a: Math.min(0.48, 0.22 + aBoost * 0.8) },
          { col: state.paletteCur[3], cx: 0.52 + orbDrift * Math.cos(t * 0.73 + 3.9), cy: 0.46 + orbDrift * Math.sin(t * 0.59 + 2.2), r: (0.44 + 0.05 * Math.cos(t * 0.49)) * rBoost, a: Math.min(0.46, 0.20 + aBoost * 0.75) }
        ];
        for (let i = 0; i < fluidOrbs.length; i++) {
          const o = fluidOrbs[i];
          const g = ctx.createRadialGradient(o.cx * w, o.cy * h, 0, o.cx * w, o.cy * h, o.r * w);
          g.addColorStop(0, `rgba(${o.col[0]}, ${o.col[1]}, ${o.col[2]}, ${o.a.toFixed(2)})`);
          g.addColorStop(0.48, `rgba(${o.col[0]}, ${o.col[1]}, ${o.col[2]}, ${(o.a * 0.36).toFixed(2)})`);
          g.addColorStop(1, `rgba(${o.col[0]}, ${o.col[1]}, ${o.col[2]}, 0)`);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }

        ctx.globalCompositeOperation = 'source-over';
        const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.18, w * 0.5, h * 0.5, w * 0.76);
        vig.addColorStop(0, 'rgba(6, 6, 10, 0.04)');
        vig.addColorStop(1, `rgba(4, 4, 8, ${vigEdge.toFixed(2)})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, w, h);
        return;
      }
    }

    if (state.bgMode === 'aurora') {
      ctx.fillStyle = `rgb(${Math.round(base[0] * 0.35)}, ${Math.round(base[1] * 0.35)}, ${Math.round(base[2] * 0.42)})`;
      ctx.fillRect(0, 0, w, h);
      const t = phase * (isStage ? 0.72 : 0.42);
      const amp = isStage ? 0.16 : 0.09;
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 4; i++) {
        const col = state.paletteCur[i];
        const x0 = w * (0.16 + 0.68 * ((i / 3) + amp * Math.sin(t + i * 1.65)));
        const y0 = h * (0.20 + 0.60 * (0.5 + (isStage ? 0.36 : 0.22) * Math.cos(t * 0.85 + i * 1.35)));
        const grad = ctx.createRadialGradient(x0, y0, 0, x0, y0, w * 0.66 * rBoost);
        const alpha = Math.min(0.92, 0.76 + aBoost);
        grad.addColorStop(0, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha.toFixed(2)})`);
        grad.addColorStop(0.45, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${(alpha * 0.36).toFixed(2)})`);
        grad.addColorStop(1, `rgba(${col[0]}, ${col[1]}, ${col[2]}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.globalCompositeOperation = 'source-over';
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.18, w * 0.5, h * 0.5, w * 0.76);
      vig.addColorStop(0, 'rgba(4, 4, 8, 0.03)');
      vig.addColorStop(1, `rgba(3, 3, 7, ${vigEdge.toFixed(2)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
      return;
    }

    const isPrism = state.bgMode === 'prism';
    ctx.fillStyle = isPrism
      ? `rgb(${Math.round(base[0] * 0.24)}, ${Math.round(base[1] * 0.24)}, ${Math.round(base[2] * 0.30)})`
      : '#030305';
    ctx.fillRect(0, 0, w, h);

    const t = phase * (isStage ? (isPrism ? 1.15 : 1.02) : (isPrism ? 0.92 : 0.82));
    const sw = isStage ? 0.38 : 0.32;
    const blobs = [
      { idx: 0, cx: 0.50 + sw * Math.sin(t * 0.53), cy: 0.48 + sw * Math.cos(t * 0.79), r: ((isPrism ? 0.60 : 0.54) + 0.06 * Math.sin(t * 0.61)) * rBoost, a: Math.min(0.92, (isPrism ? 0.84 : 0.78) + aBoost) },
      { idx: 1, cx: 0.50 + sw * Math.cos(t * 0.67 + 1.3), cy: 0.52 + sw * Math.sin(t * 0.43 + 0.8), r: ((isPrism ? 0.58 : 0.52) + 0.06 * Math.cos(t * 0.57)) * (1 + bass * (isStage ? 0.20 : 0.12)), a: Math.min(0.86, (isPrism ? 0.76 : 0.62) + aBoost * 0.88) },
      { idx: 2, cx: 0.48 + sw * Math.sin(t * 0.41 + 2.6), cy: 0.50 + sw * Math.cos(t * 0.89 + 1.2), r: (0.48 + 0.05 * Math.sin(t * 0.73)) * (1 + bass * (isStage ? 0.18 : 0.10)), a: Math.min(0.76, (isPrism ? 0.66 : 0.48) + aBoost * 0.8) },
      { idx: 3, cx: 0.52 + sw * Math.cos(t * 0.73 + 3.9), cy: 0.46 + sw * Math.sin(t * 0.59 + 2.1), r: (0.44 + 0.05 * Math.cos(t * 0.49)) * rBoost, a: Math.min(0.68, (isPrism ? 0.58 : 0.40) + aBoost * 0.75) }
    ];

    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      const col = state.paletteCur[b.idx];
      const grad = ctx.createRadialGradient(b.cx * w, b.cy * h, 0, b.cx * w, b.cy * h, b.r * w);
      grad.addColorStop(0, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${b.a.toFixed(2)})`);
      grad.addColorStop(0.42, `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${(b.a * 0.34).toFixed(2)})`);
      grad.addColorStop(1, `rgba(${col[0]}, ${col[1]}, ${col[2]}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.globalCompositeOperation = 'source-over';
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.16, w * 0.5, h * 0.5, w * 0.78);
    vig.addColorStop(0, 'rgba(3, 3, 6, 0.02)');
    vig.addColorStop(1, `rgba(3, 3, 6, ${(isPrism ? Math.min(0.46, vigEdge) : Math.min(0.54, vigEdge + 0.06)).toFixed(2)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  function sendSpotifyCmd(params) {
    const base = mediaBase();
    if (!base) return Promise.resolve();
    return fetch(`${base}/spotify_cmd?${params}`, { method: 'POST' })
      .then(() => { setTimeout(pollSpotify, 180); })
      .catch(() => {});
  }

  function trackItemKey(item) {
    return `${String((item && item.artist) || '').trim().toLowerCase()}::${String((item && item.track) || '').trim().toLowerCase()}`;
  }

  function currentTrackItemKey() {
    return state.track ? trackItemKey({ artist: state.artist, track: state.track }) : '';
  }

  function normalizeTrackItem(item) {
    return {
      track: String((item && item.track) || '').trim(),
      artist: String((item && item.artist) || '').trim(),
      album: String((item && item.album) || '').trim(),
      artwork: String((item && item.artwork) || '').trim(),
      duration: Number(item && item.duration) || 0
    };
  }

  function isInPool(item) {
    if (!item || !item.track) return false;
    const key = trackItemKey(item);
    return state.queue.some((q) => trackItemKey(q) === key);
  }

  function insertKeyIntoBag(key) {
    if (!key || state.poolBag.includes(key)) return;
    const pos = Math.floor(Math.random() * (state.poolBag.length + 1));
    state.poolBag.splice(pos, 0, key);
  }

  function refillPoolBag(excludeKey) {
    const keys = state.queue.map((it) => trackItemKey(it));
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = keys[i];
      keys[i] = keys[j];
      keys[j] = tmp;
    }
    if (keys.length > 1 && excludeKey && keys[0] === excludeKey) {
      const last = keys.length - 1;
      const tmp = keys[0];
      keys[0] = keys[last];
      keys[last] = tmp;
    }
    state.poolBag = keys;
  }

  function drawNextPoolTrack() {
    if (!state.queue.length) return null;
    const byKey = new Map();
    state.queue.forEach((it) => byKey.set(trackItemKey(it), it));
    state.poolBag = state.poolBag.filter((k) => byKey.has(k));
    const curKey = currentTrackItemKey();
    if (state.poolBag.length === 0) {
      refillPoolBag(curKey);
    }
    if (state.poolBag.length > 1 && curKey && state.poolBag[0] === curKey) {
      state.poolBag.push(state.poolBag.shift());
    }
    const nextKey = state.poolBag.shift();
    return byKey.get(nextKey) || state.queue[0] || null;
  }

  function addToQueue(item) {
    if (!item || !item.track) return false;
    const key = trackItemKey(item);
    if (state.queue.some((q) => trackItemKey(q) === key)) return false;
    state.queue.push(normalizeTrackItem(item));
    if (state.queue.length > 60) state.queue.shift();
    insertKeyIntoBag(key);
    saveQueue();
    updateUpNextViews();
    return true;
  }

  function toggleInPool(item) {
    if (!item || !item.track) return;
    const key = trackItemKey(item);
    const idx = state.queue.findIndex((q) => trackItemKey(q) === key);
    if (idx >= 0) {
      removeFromQueue(idx);
    } else {
      addToQueue(item);
    }
  }

  function addManyToPool(items) {
    if (!Array.isArray(items) || !items.length) return 0;
    let added = 0;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it || !it.track) continue;
      const key = trackItemKey(it);
      if (state.queue.some((q) => trackItemKey(q) === key)) continue;
      if (state.queue.length >= 60) break;
      state.queue.push(normalizeTrackItem(it));
      insertKeyIntoBag(key);
      added++;
    }
    if (added > 0) {
      saveQueue();
      updateUpNextViews();
    }
    return added;
  }

  function saveCurrentPlayingToPool() {
    if (!state.running || !state.track) return false;
    return addToQueue({
      track: state.track,
      artist: state.artist,
      album: state.album,
      artwork: state.artwork,
      duration: state.duration
    });
  }

  function removeFromQueue(idx) {
    if (idx < 0 || idx >= state.queue.length) return;
    const removed = state.queue.splice(idx, 1)[0];
    if (removed) {
      const rKey = trackItemKey(removed);
      state.poolBag = state.poolBag.filter((k) => k !== rKey);
    }
    if (state.queue.length === 0 && state.poolMode) {
      state.poolMode = false;
      savePrefs();
    }
    saveQueue();
    updateUpNextViews();
  }

  function clearQueue() {
    state.queue = [];
    state.poolBag = [];
    state.poolHistory = [];
    state.poolMode = false;
    saveQueue();
    savePrefs();
    updateUpNextViews();
  }

  function pushCurrentToPoolHistory() {
    if (!state.running || !state.track) return;
    const cur = normalizeTrackItem({
      track: state.track,
      artist: state.artist,
      album: state.album,
      artwork: state.artwork,
      duration: state.duration
    });
    const curKey = trackItemKey(cur);
    const last = state.poolHistory[state.poolHistory.length - 1];
    if (!last || trackItemKey(last) !== curKey) {
      state.poolHistory.push(cur);
      if (state.poolHistory.length > 40) state.poolHistory.shift();
    }
  }

  async function playTrackDirect(item) {
    const base = mediaBase();
    if (!item || !item.track || !base) return;
    const key = trackItemKey(item);
    state.upNextPlayingKey = key;
    state.lastAdvanceAt = Date.now();
    updateUpNextViews();
    try {
      await fetch(`${base}/spotify_play_search?track=${encodeURIComponent(item.track)}&artist=${encodeURIComponent(item.artist || '')}`, { method: 'POST' });
      setTimeout(() => {
        state.upNextPlayingKey = '';
        updateUpNextViews();
        pollSpotify();
      }, 750);
    } catch (e) {
      state.upNextPlayingKey = '';
      updateUpNextViews();
    }
  }

  async function playPoolTrackAt(idx) {
    if (idx < 0 || idx >= state.queue.length) return;
    const picked = state.queue[idx];
    const pKey = trackItemKey(picked);
    if (currentTrackItemKey() && currentTrackItemKey() !== pKey) {
      pushCurrentToPoolHistory();
    }
    state.poolBag = state.poolBag.filter((k) => k !== pKey);
    await playTrackDirect(picked);
  }

  async function startPoolShuffle() {
    if (!state.queue.length) return;
    state.poolMode = true;
    savePrefs();
    refillPoolBag(currentTrackItemKey());
    await playNextFromQueueOrSpotify(true);
  }

  async function playNextFromQueueOrSpotify(forcePool) {
    if ((state.poolMode || forcePool) && state.queue.length > 0) {
      const nextItem = drawNextPoolTrack();
      if (nextItem) {
        if (currentTrackItemKey() && currentTrackItemKey() !== trackItemKey(nextItem)) {
          pushCurrentToPoolHistory();
        }
        await playTrackDirect(nextItem);
        return;
      }
    }
    sendSpotifyCmd('action=next');
  }

  async function playPrevFromPoolOrSpotify() {
    if (state.poolMode && state.queue.length > 0) {
      if (state.playing && currentPlaybackSec() > 4) {
        state.position = 0;
        state.fetchedAt = Date.now();
        sendSpotifyCmd('action=seek&pos=0');
        updatePlaybackFrames(false);
        return;
      }
      if (state.poolHistory.length > 0) {
        const prevItem = state.poolHistory.pop();
        const curKey = currentTrackItemKey();
        if (curKey && state.queue.some((q) => trackItemKey(q) === curKey)) {
          state.poolBag = [curKey, ...state.poolBag.filter((k) => k !== curKey)];
        }
        await playTrackDirect(prevItem);
        return;
      }
    }
    sendSpotifyCmd('action=prev');
  }

  async function fetchUpNextForCurrentTrack(key, track, artist, album) {
    if (state.upNextCache[key]) {
      state.upNextItems = state.upNextCache[key];
      state.upNextKey = key;
      state.upNextLoading = false;
      updateUpNextViews();
      return;
    }
    const base = mediaBase();
    if (!base || (!artist && !album)) return;
    state.upNextLoading = true;
    state.upNextKey = key;
    updateUpNextViews();
    const curNorm = String(track || '').trim().toLowerCase();
    const seen = new Set([curNorm]);
    const collect = (arr, out) => {
      for (let i = 0; i < arr.length; i++) {
        const it = arr[i];
        if (!it || !it.track) continue;
        const norm = String(it.track).trim().toLowerCase();
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        out.push({
          track: String(it.track).trim(),
          artist: String(it.artist || '').trim(),
          album: String(it.album || '').trim(),
          artwork: String(it.artwork || '').trim(),
          duration: Number(it.duration) || 0
        });
        if (out.length >= 8) break;
      }
    };
    try {
      const items = [];
      const primaryQ = album ? `${album} ${artist}`.trim() : artist;
      if (primaryQ) {
        const r1 = await fetch(`${base}/spotify_search?q=${encodeURIComponent(primaryQ)}`, { cache: 'no-store' });
        const d1 = await r1.json();
        if (Array.isArray(d1 && d1.results)) collect(d1.results, items);
      }
      if (items.length < 4 && artist && album) {
        const r2 = await fetch(`${base}/spotify_search?q=${encodeURIComponent(artist)}`, { cache: 'no-store' });
        const d2 = await r2.json();
        if (Array.isArray(d2 && d2.results)) collect(d2.results, items);
      }
      const upKeys = Object.keys(state.upNextCache);
      if (upKeys.length >= 24) delete state.upNextCache[upKeys[0]];
      state.upNextCache[key] = items;
      if (state.trackKey === key) {
        state.upNextItems = items;
        state.upNextLoading = false;
        updateUpNextViews();
      }
    } catch (e) {
      if (state.trackKey === key) {
        state.upNextLoading = false;
        updateUpNextViews();
      }
    }
  }

  function buildUpNextHtml() {
    const parts = [];
    const phArt = assetUrl('assets/apple-hig-music-placeholder.svg');
    const curKey = currentTrackItemKey();
    const curInPool = Boolean(curKey && state.queue.some((q) => trackItemKey(q) === curKey));
    const renderThumb = (art, showPlay) => {
      const src = art || phArt;
      const inner = src
        ? `<img src="${esc(src)}" alt="" />`
        : `${ICONS.music}`;
      return `<div class="agy-upnext-thumb">${inner}${showPlay ? `<span class="agy-upnext-thumb-play">${ICONS.play}</span>` : ''}</div>`;
    };

    if (state.running && state.track) {
      parts.push(`<div class="agy-upnext-sec" style="padding-top:4px;"><span>Now playing</span></div>`);
      parts.push(`
        <div class="agy-upnext-row is-now">
          <div class="agy-upnext-play" style="cursor:default;">
            ${renderThumb(coverSrc(), false)}
            <div style="min-width:0;flex:1;">
              <div style="font-size:13.5px;font-weight:600;color:#1ed760;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(state.track)}</div>
              <div style="font-size:12px;color:rgba(255,255,255,0.68);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${esc(state.artist || 'Spotify')}</div>
            </div>
          </div>
          ${!curInPool ? `<button type="button" class="agy-k-pill" data-k-act="pool-save-current" aria-label="Save playing track to queue" style="padding:3px 8px;font-size:10.5px;flex-shrink:0;">${ICONS.plus}<span>Save</span></button>` : ''}
        </div>
      `);
    }

    parts.push(`
      <div class="agy-upnext-sec">
        <span>Next up${state.queue.length ? ` (${state.queue.length})` : ''}</span>
        <div style="display:inline-flex;align-items:center;gap:4px;">
          <button type="button" class="agy-k-pill${state.poolMode ? ' active' : ''}" data-k-act="pool-mode-toggle" ${state.queue.length ? '' : 'disabled'} aria-pressed="${state.poolMode ? 'true' : 'false'}" style="padding:2px 8px;font-size:10.5px;">${state.poolMode ? 'Loop: On' : 'Loop: Off'}</button>
          <button type="button" class="agy-k-pill active" data-k-act="pool-shuffle-play" ${state.queue.length ? '' : 'disabled'} aria-label="Shuffle play saved pool" style="padding:2px 8px;font-size:10.5px;">${ICONS.shuffle}<span>Shuffle</span></button>
          ${state.queue.length ? `<button type="button" class="agy-k-pill" data-k-act="queue-clear" style="padding:2px 8px;font-size:10.5px;">Clear</button>` : ''}
        </div>
      </div>
    `);

    if (state.queue.length > 0) {
      state.queue.forEach((it, idx) => {
        const k = trackItemKey(it);
        const isPlay = state.upNextPlayingKey === k;
        const isNow = Boolean(curKey && curKey === k);
        parts.push(`
          <div class="agy-upnext-row${isNow ? ' is-now' : ''}">
            <button type="button" class="agy-upnext-play" data-k-act="queue-play" data-q-idx="${idx}">
              ${renderThumb(it.artwork, true)}
              <div style="min-width:0;flex:1;">
                <div style="font-size:13.5px;font-weight:600;color:${isNow ? '#1ed760' : '#ffffff'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.track)}</div>
                <div style="font-size:12px;color:rgba(255,255,255,0.66);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${esc(it.artist)}</div>
              </div>
              <span style="font-size:11px;color:${isNow ? '#1ed760' : 'rgba(255,255,255,0.52)'};font-variant-numeric:tabular-nums;flex-shrink:0;">${isPlay ? 'Playing...' : (isNow ? 'Now' : fmtTime(it.duration))}</span>
            </button>
            <button type="button" class="agy-k-btn" data-k-act="queue-remove" data-q-idx="${idx}" aria-label="Remove from queue" style="padding:5px;flex-shrink:0;">${ICONS.x}</button>
          </div>
        `);
      });
    } else {
      parts.push(`<div style="padding:10px 8px 12px;text-align:center;font-size:11.5px;color:rgba(255,255,255,0.64);line-height:1.45;">No saved tracks yet. Tap Add track or press Cmd+Shift+S to build a queue.</div>`);
    }

    const moreTitle = state.album
      ? `Next from: ${state.album}`
      : (state.artist ? `Next from: ${state.artist}` : 'Next from Spotify');
    parts.push(`<div class="agy-upnext-sec" style="margin-top:6px;"><span>${esc(moreTitle)}</span></div>`);

    if (!state.running && !state.upNextItems.length) {
      parts.push(`<div style="padding:12px 8px;text-align:center;font-size:12px;color:rgba(255,255,255,0.62);">Start a track on Spotify, or use Search to add songs.</div>`);
    } else if (state.upNextLoading) {
      parts.push(`<div style="padding:12px 8px;text-align:center;font-size:12px;color:rgba(255,255,255,0.64);">Loading related tracks...</div>`);
    } else if (!state.upNextItems.length) {
      parts.push(`<div style="padding:12px 8px;text-align:center;font-size:12px;color:rgba(255,255,255,0.62);">No related tracks found. Use Search to add songs to your queue.</div>`);
    } else {
      state.upNextItems.forEach((it, idx) => {
        const k = trackItemKey(it);
        const isPlay = state.upNextPlayingKey === k;
        const inQ = state.queue.some((q) => trackItemKey(q) === k);
        parts.push(`
          <div class="agy-upnext-row">
            <button type="button" class="agy-upnext-play" data-k-act="upnext-play" data-u-idx="${idx}">
              ${renderThumb(it.artwork, true)}
              <div style="min-width:0;flex:1;">
                <div style="font-size:13.5px;font-weight:600;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.track)}</div>
                <div style="font-size:12px;color:rgba(255,255,255,0.66);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${esc(it.artist)}</div>
              </div>
              <span style="font-size:11px;color:rgba(255,255,255,0.52);font-variant-numeric:tabular-nums;flex-shrink:0;">${isPlay ? 'Playing...' : fmtTime(it.duration)}</span>
            </button>
            <button type="button" class="agy-k-pill${inQ ? ' active' : ''}" data-k-act="upnext-add" data-u-idx="${idx}" aria-label="${inQ ? 'Remove from queue' : 'Add to queue'}" style="padding:3px 7px;font-size:10.5px;flex-shrink:0;">${inQ ? `${ICONS.check}<span>Added</span>` : ICONS.plus}</button>
          </div>
        `);
      });
    }
    return parts.join('');
  }

  function updateUpNextViews() {
    const html = buildUpNextHtml();
    document.querySelectorAll('[data-k-upnext-list]').forEach((box) => {
      if (box.dataset.lastHtml !== html) {
        box.dataset.lastHtml = html;
        box.innerHTML = html;
      }
    });
    const hasPool = state.queue.length > 0;
    const nextFallback = state.upNextItems[0] || null;
    document.querySelectorAll('[data-notch-next-wrap]').forEach((wrap) => {
      wrap.style.display = (hasPool || nextFallback) ? 'flex' : 'none';
    });
    document.querySelectorAll('[data-notch-next-txt]').forEach((lbl) => {
      if (hasPool && state.poolMode) {
        lbl.textContent = `Shuffle Pool · ${state.queue.length} track${state.queue.length === 1 ? '' : 's'} (Loop On)`;
      } else if (hasPool) {
        lbl.textContent = `Shuffle Pool · ${state.queue.length} saved`;
      } else if (nextFallback) {
        lbl.textContent = `Next: ${nextFallback.track}${nextFallback.artist ? ' · ' + nextFallback.artist : ''}`;
      }
    });
    document.querySelectorAll('[data-notch-next-cta]').forEach((btn) => {
      btn.textContent = hasPool ? (state.poolMode ? 'Next' : 'Shuffle') : 'Play';
    });
    document.querySelectorAll('[data-k-queue-count]').forEach((badge) => {
      badge.textContent = state.queue.length > 0 ? String(state.queue.length) : '';
      badge.style.display = state.queue.length > 0 ? 'inline' : 'none';
    });
  }

  async function runSongSearch(q) {
    const base = mediaBase();
    const clean = String(q || '').trim();
    state.searchQuery = clean;
    if (!base || !clean) {
      state.searchResults = [];
      state.searchLoading = false;
      renderSearchSheet();
      return;
    }
    state.searchLoading = true;
    renderSearchSheet();
    try {
      const res = await fetch(`${base}/spotify_search?q=${encodeURIComponent(clean)}`, { cache: 'no-store' });
      const data = await res.json();
      if (state.searchQuery === clean) {
        state.searchResults = Array.isArray(data && data.results) ? data.results : [];
        state.searchLoading = false;
        renderSearchSheet();
      }
    } catch (e) {
      state.searchLoading = false;
      renderSearchSheet();
    }
  }

  async function playSearchItem(idx) {
    const item = state.searchResults[idx];
    const base = mediaBase();
    if (!item || !base) return;
    state.searchPlayingIdx = idx;
    renderSearchSheet();
    try {
      await fetch(`${base}/spotify_play_search?track=${encodeURIComponent(item.track)}&artist=${encodeURIComponent(item.artist)}`, { method: 'POST' });
      setTimeout(() => {
        state.searchPlayingIdx = -1;
        state.searchOpen = false;
        renderSearchSheet();
        pollSpotify();
      }, 650);
    } catch (e) {
      state.searchPlayingIdx = -1;
      renderSearchSheet();
    }
  }

  function renderSearchSheet() {
    let backdrop = document.getElementById('agy-k-search-backdrop');
    let sheet = document.getElementById('agy-k-search-sheet');
    if (!state.searchOpen || !state.active) {
      if (backdrop) backdrop.remove();
      if (sheet) sheet.remove();
      return;
    }
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'agy-k-search-backdrop';
      backdrop.addEventListener('click', () => {
        state.searchOpen = false;
        renderSearchSheet();
      });
      document.body.appendChild(backdrop);
    }
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'agy-k-search-sheet';
      sheet.setAttribute('role', 'dialog');
      sheet.setAttribute('aria-label', 'Search songs on Spotify');
      sheet.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,0.10);">
          <span style="display:inline-flex;opacity:0.7;">${ICONS.search}</span>
          <input id="agy-k-search-input" type="text" aria-label="Search song or artist" placeholder="Search a song or artist to play or add..." style="flex:1;background:transparent;border:none;border-radius:6px;padding:4px 6px;color:#ffffff;font-size:15px;font-weight:500;" />
          <button id="agy-k-search-close" type="button" class="agy-k-pill" aria-label="Close search" style="padding:4px 10px;">Esc</button>
        </div>
        <div id="agy-k-search-list" style="overflow-y:auto;padding:8px;max-height:48vh;"></div>
        <div id="agy-k-search-footer" class="agy-k-search-footer"></div>
      `;
      document.body.appendChild(sheet);
      bindImageErrorFallback(sheet);
      let debounce = 0;
      const inp = sheet.querySelector('#agy-k-search-input');
      if (inp) {
        inp.value = state.searchQuery;
        inp.focus();
        inp.addEventListener('input', (e) => {
          clearTimeout(debounce);
          const v = e.target.value;
          debounce = setTimeout(() => runSongSearch(v), 320);
        });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            state.searchOpen = false;
            renderSearchSheet();
          } else if (e.key === 'Enter') {
            clearTimeout(debounce);
            runSongSearch(inp.value);
          }
        });
      }
      sheet.querySelector('#agy-k-search-close')?.addEventListener('click', () => {
        state.searchOpen = false;
        renderSearchSheet();
      });
      sheet.addEventListener('click', (e) => {
        const addBtn = e.target.closest('[data-s-queue]');
        if (addBtn) {
          e.stopPropagation();
          const idx = parseInt(addBtn.getAttribute('data-s-queue') || '-1', 10);
          if (idx >= 0 && state.searchResults[idx]) {
            toggleInPool(state.searchResults[idx]);
            renderSearchSheet();
          }
          return;
        }
        const addAllBtn = e.target.closest('[data-s-add-all]');
        if (addAllBtn) {
          e.stopPropagation();
          addManyToPool(state.searchResults);
          renderSearchSheet();
          return;
        }
        const saveNowBtn = e.target.closest('[data-s-save-now]');
        if (saveNowBtn) {
          e.stopPropagation();
          saveCurrentPlayingToPool();
          renderSearchSheet();
          return;
        }
        const shufPlayBtn = e.target.closest('[data-s-shuffle-play]');
        if (shufPlayBtn && state.queue.length > 0) {
          e.stopPropagation();
          state.searchOpen = false;
          renderSearchSheet();
          startPoolShuffle();
          return;
        }
        const row = e.target.closest('.agy-k-search-row');
        if (row) {
          const idx = parseInt(row.getAttribute('data-s-idx') || '-1', 10);
          if (idx >= 0) playSearchItem(idx);
        }
      });
    }
    const list = sheet.querySelector('#agy-k-search-list');
    if (!list) return;
    if (state.searchLoading) {
      list.innerHTML = `<div style="padding:18px;text-align:center;font-size:13px;color:rgba(255,255,255,0.68);">Searching...</div>`;
    } else if (!state.searchQuery) {
      list.innerHTML = `<div style="padding:18px;text-align:center;font-size:13px;color:rgba(255,255,255,0.64);">Type a song or artist. Click a track to play, or Add to save it to your Shuffle Pool.</div>`;
    } else if (!state.searchResults.length) {
      list.innerHTML = `<div style="padding:18px;text-align:center;font-size:13px;color:rgba(255,255,255,0.64);">No tracks found for "${esc(state.searchQuery)}".</div>`;
    } else {
      list.innerHTML = state.searchResults.map((it, idx) => {
        const inQ = isInPool(it);
        return `
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="agy-k-search-row" data-s-idx="${idx}" style="flex:1;min-width:0;">
            ${it.artwork ? `<img src="${esc(it.artwork)}" alt="" style="width:42px;height:42px;border-radius:8px;object-fit:cover;flex-shrink:0;" />` : `<div style="width:42px;height:42px;border-radius:8px;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;">${ICONS.music}</div>`}
            <div style="min-width:0;flex:1;">
              <div style="font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.track)}</div>
              <div style="font-size:12px;color:rgba(255,255,255,0.66);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.artist)}${it.album ? ` · ${esc(it.album)}` : ''}</div>
            </div>
            <span style="font-size:11.5px;color:rgba(255,255,255,0.62);flex-shrink:0;">${state.searchPlayingIdx === idx ? 'Playing...' : fmtTime(it.duration)}</span>
          </button>
          <button type="button" class="agy-k-pill${inQ ? ' active' : ''}" data-s-queue="${idx}" aria-label="${inQ ? 'Remove from shuffle pool' : 'Add to shuffle pool'}" style="padding:5px 10px;font-size:11px;flex-shrink:0;margin-right:4px;">${inQ ? `${ICONS.check}<span>Added</span>` : `${ICONS.plus}<span>Add</span>`}</button>
        </div>
      `;
      }).join('');
    }
    const footer = sheet.querySelector('#agy-k-search-footer');
    if (footer) {
      const remainingToAdd = state.searchResults.filter((it) => !isInPool(it)).length;
      const canSaveNow = Boolean(state.running && state.track && !isInPool({ artist: state.artist, track: state.track }));
      const leftBtns = [];
      if (state.searchResults.length > 0) {
        leftBtns.push(`<button type="button" class="agy-k-pill${remainingToAdd === 0 ? ' active' : ''}" data-s-add-all="1" ${remainingToAdd === 0 ? 'disabled' : ''} style="padding:5px 10px;font-size:11.5px;">${remainingToAdd === 0 ? `${ICONS.check}<span>All added</span>` : `${ICONS.plus}<span>Add all (${remainingToAdd})</span>`}</button>`);
      }
      if (canSaveNow) {
        leftBtns.push(`<button type="button" class="agy-k-pill" data-s-save-now="1" style="padding:5px 10px;font-size:11.5px;">${ICONS.plus}<span>Save playing</span></button>`);
      }
      if (!leftBtns.length) {
        leftBtns.push(`<span style="font-size:11.5px;color:rgba(255,255,255,0.62);">Shortcut: Cmd+Shift+S</span>`);
      }
      footer.innerHTML = `
        <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">${leftBtns.join('')}</div>
        <div style="display:inline-flex;align-items:center;gap:8px;">
          <span style="font-size:11.5px;color:rgba(255,255,255,0.72);font-variant-numeric:tabular-nums;">${state.queue.length} in pool</span>
          <button type="button" class="agy-k-pill active" data-s-shuffle-play="1" ${state.queue.length ? '' : 'disabled'} style="padding:5px 12px;font-size:11.5px;">${ICONS.shuffle}<span>Shuffle Play</span></button>
        </div>
      `;
    }
  }

  function buildLyricsHtml() {
    if (!state.running) {
      return `
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:18px;">
          <div style="font-size:22px;font-weight:700;color:rgba(255,255,255,0.92);">Nothing spinning yet</div>
          <div style="font-size:14px;color:rgba(255,255,255,0.64);line-height:1.5;">Start a track on Spotify, or hit Search to queue one.</div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="agy-k-pill active" data-k-act="open-spotify">Open Spotify</button>
            <button type="button" class="agy-k-pill" data-k-act="search-open">${ICONS.search}<span>Search</span></button>
          </div>
        </div>
      `;
    }
    if (state.lyricsLoading) {
      return `<div style="padding:18px;font-size:16px;font-weight:600;color:rgba(255,255,255,0.62);">Pulling lyrics...</div>`;
    }
    if (state.syncedLyrics.length) {
      const items = [];
      if (state.syncedLyrics[0].t >= 4) {
        items.push(`<div class="agy-k-dots" data-k-dots="intro" style="display:none;"><span class="agy-k-dot"></span><span class="agy-k-dot"></span><span class="agy-k-dot"></span></div>`);
      }
      for (let i = 0; i < state.syncedLyrics.length; i++) {
        const line = state.syncedLyrics[i];
        const rawWords = String(line.text || '').split(/\s+/).filter(Boolean);
        const weights = rawWords.map((w) => Math.max(2, w.replace(/[^a-zA-Z0-9]/g, '').length + 1));
        const totalW = weights.reduce((a, b) => a + b, 0) || 1;
        let acc = 0;
        const wordsHtml = rawWords.map((w, wi) => {
          acc += weights[wi];
          return `<span class="agy-k-w" data-w-end="${(acc / totalW).toFixed(4)}">${esc(w)}</span>`;
        }).join(' ');
        items.push(`<button type="button" class="agy-k-line" data-k-idx="${i}" data-k-t="${line.t}">${wordsHtml}</button>`);
        if (i + 1 < state.syncedLyrics.length && (state.syncedLyrics[i + 1].t - line.t) >= 5.5) {
          items.push(`<div class="agy-k-dots" data-k-dots="${i}" style="display:none;"><span class="agy-k-dot"></span><span class="agy-k-dot"></span><span class="agy-k-dot"></span></div>`);
        }
      }
      return items.join('');
    }
    if (state.plainLyrics) {
      const lines = state.plainLyrics.split(/\r?\n/).filter((l) => l.trim());
      return `<div style="font-size:11.5px;color:rgba(255,255,255,0.52);margin:0 0 12px 12px;letter-spacing:0.06em;text-transform:uppercase;">Static lyrics</div>` +
        lines.map((l) => `<div style="font-size:20px;font-weight:700;color:rgba(255,255,255,0.82);padding:6px 12px;line-height:1.4;">${esc(l)}</div>`).join('');
    }
    return `<div style="padding:18px;font-size:16px;font-weight:600;color:rgba(255,255,255,0.52);">Instrumental, or no lyrics on file.</div>`;
  }

  function bgModeLabel() {
    if (state.bgMode === 'glow') return 'Apple Glow';
    if (state.bgMode === 'aurora') return 'Aurora Flow';
    if (state.bgMode === 'blur-cover') return 'Cover Blur';
    if (state.bgMode === 'album-blur') return 'Album Blur';
    if (state.bgMode === 'prism') return 'Vivid Prism';
    return 'Obsidian';
  }

  function styleLabelText() {
    if (state.lyricStyle === 'apple') return 'Apple Sing';
    if (state.lyricStyle === 'neon') return 'Neon Glow';
    return 'Minimal';
  }

  function bassLabelText() {
    if (state.bassMode === 'live' && state.bassLiveActive) return 'Bass: Live';
    if (state.bassMode === 'live') return 'Bass: Live...';
    return 'Bass: Beat';
  }

  function notchMode() {
    if (state.islandExpanded) return 'expanded';
    if (state.agentState === 'running') return 'working';
    if (state.agentState === 'ready') return 'ready';
    return 'compact';
  }

  function triggerNotchScrubPeek(deltaSec, commitNow) {
    if (!state.running || state.duration <= 0) return;
    const baseSec = state.scrubPeekActive ? state.scrubPeekSec : currentPlaybackSec();
    const nextSec = Math.max(0, Math.min(state.duration, baseSec + deltaSec));
    state.scrubPeekActive = true;
    state.scrubPeekSec = nextSec;
    state.position = nextSec;
    state.fetchedAt = Date.now();
    updateNotchScrubPeekUi();
    updatePlaybackFrames(false);
    clearTimeout(state.scrubPeekTimer);
    state.scrubPeekTimer = setTimeout(() => {
      state.scrubPeekActive = false;
      updateNotchScrubPeekUi();
    }, 1150);
    clearTimeout(state.scrubSeekTimer);
    if (commitNow) {
      sendSpotifyCmd(`action=seek&pos=${encodeURIComponent(nextSec.toFixed(2))}`);
    } else {
      state.scrubSeekTimer = setTimeout(() => {
        sendSpotifyCmd(`action=seek&pos=${encodeURIComponent(state.scrubPeekSec.toFixed(2))}`);
      }, 260);
    }
  }

  function updateNotchScrubPeekUi() {
    const root = document.getElementById('agy-notch-root');
    if (!root) return;
    const dur = Math.max(0.01, state.duration || 0);
    const cur = state.scrubPeekActive ? state.scrubPeekSec : currentPlaybackSec();
    const pct = state.duration > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
    const peeking = Boolean(state.scrubPeekActive && state.duration > 0);
    root.setAttribute('data-peeking', peeking ? '1' : '0');
    const rimFill = root.querySelector('[data-notch-rim-fill]');
    if (rimFill) {
      rimFill.style.width = pct.toFixed(1) + '%';
      rimFill.classList.toggle('peeking', peeking);
    }
    root.querySelectorAll('[data-notch-peek-time]').forEach((lbl) => {
      lbl.style.display = peeking ? 'inline' : 'none';
      lbl.textContent = `${fmtTime(cur)} · ${Math.round(pct)}%`;
    });
  }

  function bindImageErrorFallback(rootEl) {
    if (!rootEl || rootEl.dataset.artErrBound === '1') return;
    rootEl.dataset.artErrBound = '1';
    rootEl.addEventListener('error', (e) => {
      const img = e.target;
      if (!img || img.tagName !== 'IMG') return;
      const ph = assetUrl('assets/apple-hig-music-placeholder.svg');
      const stage = img.dataset.artStage || 'proxy';
      if ((img.hasAttribute('data-di-art') || img.hasAttribute('data-k-art-img')) && stage === 'proxy' && state.artwork && img.src !== state.artwork) {
        img.dataset.artStage = 'direct';
        img.src = state.artwork;
        return;
      }
      if (stage !== 'placeholder' && ph && img.src !== ph) {
        img.dataset.artStage = 'placeholder';
        img.src = ph;
        return;
      }
      img.style.display = 'none';
      const parent = img.parentElement;
      const fb = parent && parent.querySelector('[data-di-art-fb], [data-k-art-fallback]');
      if (fb) fb.style.display = img.hasAttribute('data-k-art-img') ? 'flex' : 'inline-flex';
    }, true);
  }

  function applyArtSrc(img, fb, fbDisplay) {
    if (!img) return;
    const targetSrc = coverSrc();
    if (!targetSrc) {
      img.style.display = 'none';
      if (fb) fb.style.display = fbDisplay;
      return;
    }
    const targetKey = `${state.artworkProxy || ''}|${state.artwork || ''}|${targetSrc}`;
    if (img.dataset.artTarget !== targetKey) {
      img.dataset.artTarget = targetKey;
      img.dataset.artStage = state.artworkProxy ? 'proxy' : 'placeholder';
      img.src = targetSrc;
      img.style.display = 'block';
      if (fb) fb.style.display = 'none';
    }
  }

  function getNotchMetrics(mode) {
    const vw = window.innerWidth || 1280;
    const isSplit = state.layout === 'split';
    let sbRight = 16;
    const navEl = document.querySelector('.agy-shell aside, .agy-shell nav, .agy-shell [class*="sidebar"]');
    if (navEl) {
      const nr = navEl.getBoundingClientRect();
      if (nr.width >= 140 && nr.width < vw * 0.45 && nr.left < 40) sbRight = Math.round(nr.right);
    }
    const rightBound = isSplit ? Math.max(sbRight + 160, vw - 324) : (vw - 16);
    const baseW = mode === 'expanded'
      ? Math.min(488, vw - 44)
      : (mode === 'working' ? 292 : (mode === 'ready' ? 288 : 248));
    const halfW = mode === 'expanded'
      ? Math.min(266, Math.floor(vw * 0.48))
      : Math.ceil(baseW / 2) + 16;
    const minX = halfW;
    const expCap = (isSplit && (rightBound - halfW) > halfW) ? (rightBound - halfW) : (vw - halfW);
    const maxX = Math.max(minX, mode === 'expanded' ? expCap : (rightBound - halfW));
    const defaultMid = isSplit ? (sbRight + rightBound) / 2 : (vw / 2);
    return { vw, isSplit, sbRight, rightBound, baseW, halfW, minX, maxX, defaultMid };
  }

  function resetNotchPosition() {
    state.notchManualRatio = null;
    savePrefs();
    syncNotchPlacement();
    updateNotchInPlace();
  }

  function syncNotchPlacement() {
    const root = document.getElementById('agy-notch-root');
    if (!root || !state.active || state.notchDragging) return;
    const mode = notchMode();
    if (state.layout === 'stage') {
      root.setAttribute('data-fit', 'normal');
      root.style.left = '50%';
      return;
    }
    const { vw, isSplit, rightBound, baseW, minX, maxX, defaultMid } = getNotchMetrics(mode);

    if (Number.isFinite(state.notchManualRatio)) {
      const desiredX = state.notchManualRatio * vw;
      const clamped = Math.max(minX, Math.min(maxX, desiredX));
      state.notchAnchorX = clamped;
      if (root.getAttribute('data-fit') !== 'normal') root.setAttribute('data-fit', 'normal');
      const nextLeft = (!isSplit && Math.abs(clamped - vw / 2) < 3) ? '50%' : Math.round(clamped) + 'px';
      if (root.style.left !== nextLeft) root.style.left = nextLeft;
      return;
    }

    if (mode === 'expanded') {
      const curCenter = Number.isFinite(state.notchAnchorX) ? state.notchAnchorX : defaultMid;
      const clamped = Math.max(minX, Math.min(maxX, curCenter));
      root.setAttribute('data-fit', 'normal');
      root.style.left = Math.round(clamped) + 'px';
      return;
    }

    const needW = baseW + 30;
    const slimW = 184 + 30;
    const intervals = [];
    let candidates = document.querySelectorAll('.agy-shell [class*="@container/titlebar"] button, .agy-shell [class*="@container/titlebar"] a, .agy-shell [class*="@container/titlebar"] [role="tab"], .agy-shell [class*="@container/titlebar"] [data-testid="breadcrumb-segment"], .agy-shell [data-main-content-header] button, .agy-shell [data-main-content-header] a, .agy-shell [role="tablist"] [role="tab"], .agy-shell header button, .agy-shell header a');
    if (!candidates.length) {
      candidates = document.querySelectorAll('button, a, [role="tab"], [data-testid="breadcrumb-segment"]');
    }
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (el.closest('#agy-notch-root, #agy-karaoke-panel, #agy-karaoke-stage, #agy-k-search-sheet, #agy-bottom-switch')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || r.top >= 46 || r.bottom <= 2 || r.left >= rightBound) continue;
      let left = r.left;
      let right = r.right;
      if (r.width > 220 && el.matches && el.matches('[data-testid="breadcrumb-segment"]')) {
        try {
          const rng = document.createRange();
          rng.selectNodeContents(el);
          const tr = rng.getBoundingClientRect();
          if (tr && tr.width > 2 && tr.width < r.width) {
            left = tr.left;
            right = tr.right;
          }
        } catch (e) {}
      }
      intervals.push([Math.max(0, left - 10), Math.min(rightBound, right + 10)]);
    }
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (let i = 0; i < intervals.length; i++) {
      const iv = intervals[i];
      if (!merged.length || iv[0] > merged[merged.length - 1][1]) {
        merged.push([iv[0], iv[1]]);
      } else if (iv[1] > merged[merged.length - 1][1]) {
        merged[merged.length - 1][1] = iv[1];
      }
    }
    const gaps = [];
    let cursor = 16;
    for (let i = 0; i < merged.length; i++) {
      if (merged[i][0] > cursor) gaps.push([cursor, Math.min(rightBound, merged[i][0])]);
      cursor = Math.max(cursor, merged[i][1]);
    }
    if (rightBound > cursor) gaps.push([cursor, rightBound]);

    let mid = defaultMid;
    if (!isSplit && document.body && document.body.getAttribute('data-has-browser-hole') === 'true') {
      const holeEl = document.querySelector('[data-browser-hole]:not([data-browser-hole="false"])');
      if (holeEl) {
        const hr = holeEl.getBoundingClientRect();
        if (hr.width > 320 && hr.height > 120) mid = (hr.left + Math.min(rightBound, hr.right)) / 2;
      }
    }
    const centerOk = gaps.some((g) => g[0] <= (mid - needW / 2) && g[1] >= (mid + needW / 2));
    let targetX = mid;
    let fit = 'normal';

    if (!centerOk) {
      let bestNormal = null;
      let bestNormalDist = Infinity;
      let widestGap = null;
      let widestLen = 0;
      for (let i = 0; i < gaps.length; i++) {
        const g = gaps[i];
        const len = g[1] - g[0];
        if (len > widestLen) {
          widestLen = len;
          widestGap = g;
        }
        if (len >= needW) {
          const gMid = (g[0] + g[1]) / 2;
          const dist = Math.abs(gMid - mid);
          if (dist < bestNormalDist) {
            bestNormalDist = dist;
            bestNormal = g;
          }
        }
      }
      if (bestNormal) {
        targetX = (bestNormal[0] + bestNormal[1]) / 2;
        fit = 'normal';
      } else if (widestGap && widestLen >= slimW) {
        targetX = (widestGap[0] + widestGap[1]) / 2;
        fit = 'slim';
      } else {
        targetX = widestGap ? (widestGap[0] + widestGap[1]) / 2 : mid;
        fit = 'tuck';
      }
    }

    const halfW = (fit === 'tuck' ? 70 : (fit === 'slim' ? slimW / 2 : needW / 2)) + 8;
    const fitMinX = halfW;
    const fitMaxX = Math.max(fitMinX, rightBound - halfW);
    targetX = Math.max(fitMinX, Math.min(fitMaxX, targetX));
    state.notchAnchorX = targetX;
    if (root.getAttribute('data-fit') !== fit) root.setAttribute('data-fit', fit);
    const nextLeft = (!isSplit && Math.abs(targetX - vw / 2) < 3) ? '50%' : Math.round(targetX) + 'px';
    if (root.style.left !== nextLeft) root.style.left = nextLeft;
  }

  function syncBottomSwitchPlacement() {
    const pill = document.getElementById('agy-bottom-switch');
    const clearComposers = () => {
      document.querySelectorAll('.surface-composer[data-agy-pill-clear="1"]').forEach((c) => {
        delete c.dataset.agyPillClear;
      });
    };
    if (!pill || !state.active || state.layout !== 'ambient') {
      clearComposers();
      return;
    }
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const hasHole = document.body && document.body.getAttribute('data-has-browser-hole') === 'true';
    const holeEl = hasHole ? document.querySelector('[data-browser-hole]:not([data-browser-hole="false"])') : null;
    if (holeEl) {
      const hr = holeEl.getBoundingClientRect();
      if (hr.width > 40 && hr.height > 40 && hr.right > vw - 210 && hr.bottom > vh - 72) {
        clearComposers();
        const sb = document.querySelector('[data-testid="sidebar-split"]')?.firstElementChild || document.querySelector('.bg-sidebar');
        const sbRight = sb ? Math.round(sb.getBoundingClientRect().right) : 0;
        if (hr.left - sbRight >= 176) {
          pill.style.left = (sbRight + 14) + 'px';
          pill.style.right = 'auto';
          pill.style.bottom = '12px';
        } else {
          pill.style.left = '12px';
          pill.style.right = 'auto';
          pill.style.bottom = '46px';
        }
        return;
      }
    }

    pill.style.left = 'auto';
    pill.style.right = '16px';
    pill.style.bottom = '10px';

    const composers = document.querySelectorAll('.surface-composer');
    for (let i = 0; i < composers.length; i++) {
      const c = composers[i];
      const r = c.getBoundingClientRect();
      if (r.width < 40 || r.height < 20) {
        delete c.dataset.agyPillClear;
        continue;
      }
      const isCleared = c.dataset.agyPillClear === '1';
      const natBottom = isCleared ? (r.bottom + 46) : r.bottom;
      const overlapsPill = r.right > (vw - 196) && natBottom > (vh - 58);
      if (overlapsPill) {
        if (!isCleared) c.dataset.agyPillClear = '1';
      } else if (isCleared) {
        delete c.dataset.agyPillClear;
      }
    }
  }

  function mountNotchNook() {
    let root = document.getElementById('agy-notch-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'agy-notch-root';
      root.setAttribute('role', 'region');
      root.setAttribute('aria-label', 'Music and activity notch');
      root.setAttribute('data-tab', state.notchTab);
      root.innerHTML = `
        <svg class="agy-notch-wing agy-notch-wing-l" viewBox="0 0 16 16" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 0 0 L 16 0 L 16 16 C 16 7.16 8.84 0 0 0 Z" fill="#000000"/>
        </svg>
        <div id="agy-notch-body" tabindex="0" aria-expanded="false" aria-label="Toggle music and activity notch. Drag left or right to move, double-click to center." title="Drag to move · Double-click to center · Scroll sideways to scrub">
          <div class="agy-di-view agy-di-compact">
            <div class="agy-notch-left">
              <div style="width:22px;height:22px;border-radius:6px;overflow:hidden;background:rgba(255,255,255,0.10);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <img data-di-art="1" alt="" style="width:100%;height:100%;object-fit:cover;display:none;" />
                <span data-di-art-fb="1" style="display:inline-flex;opacity:0.75;">${ICONS.music}</span>
              </div>
              <div data-di-track="1" style="min-width:0;font-size:13px;font-weight:600;letter-spacing:-0.012em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
            </div>
            <div class="agy-notch-cam" aria-hidden="true"></div>
            <div class="agy-notch-right">
              <span data-notch-peek-time="1" style="display:none;font-size:11.5px;font-weight:600;color:#ffffff;font-variant-numeric:tabular-nums;white-space:nowrap;">0:00</span>
              <div class="agy-di-eq" data-di-eq="1" style="height:15px;"><span></span><span></span><span></span></div>
              <button type="button" class="agy-k-btn" data-k-act="playpause" data-k-play-btn="1" aria-label="Play or pause" style="padding:4px;">${ICONS.play}</button>
            </div>
          </div>
          <div class="agy-di-view agy-di-working">
            <div class="agy-notch-left">
              <span class="agy-k-island-dot running"></span>
              <div data-di-activity="1" style="min-width:0;font-size:13px;font-weight:600;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Working</div>
              <span data-di-timer="1" style="font-size:11.5px;color:rgba(255,255,255,0.60);font-variant-numeric:tabular-nums;flex-shrink:0;">0:00</span>
            </div>
            <div class="agy-notch-cam" aria-hidden="true"></div>
            <div class="agy-notch-right">
              <span data-notch-peek-time="1" style="display:none;font-size:11.5px;font-weight:600;color:#ffffff;font-variant-numeric:tabular-nums;white-space:nowrap;">0:00</span>
              <button type="button" class="agy-k-btn" data-k-act="playpause" data-k-play-btn="1" aria-label="Play or pause" style="padding:4px;">${ICONS.play}</button>
              <button type="button" class="agy-k-pill active" data-k-act="work-stage-toggle" data-di-work-btn="1" style="padding:3.5px 11px;font-size:11.5px;flex-shrink:0;">Lyrics</button>
            </div>
          </div>
          <div class="agy-di-view agy-di-ready">
            <div class="agy-notch-left">
              <span class="agy-k-island-dot ready"></span>
              <span style="font-size:13px;font-weight:600;color:#dcfce7;white-space:nowrap;">Reply ready</span>
              <span data-di-ready-time="1" style="font-size:11.5px;color:rgba(220,252,231,0.68);font-variant-numeric:tabular-nums;"></span>
            </div>
            <div class="agy-notch-cam" aria-hidden="true"></div>
            <div class="agy-notch-right">
              <button type="button" class="agy-k-btn" data-k-act="playpause" data-k-play-btn="1" aria-label="Play or pause" style="padding:4px;">${ICONS.play}</button>
              <button type="button" class="agy-k-pill active" data-k-act="layout-ambient" style="padding:3.5px 11px;font-size:11.5px;background:rgba(74,222,128,0.22);border-color:rgba(74,222,128,0.48);color:#dcfce7;">Back to chat</button>
            </div>
          </div>
          <div class="agy-di-view agy-di-expanded">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div class="agy-notch-tabs" role="tablist" aria-label="Notch views">
                <button type="button" role="tab" class="agy-notch-tab" data-k-act="notch-tab-nook" data-notch-tab-btn="nook">${ICONS.music}<span>Nook</span></button>
                <button type="button" role="tab" class="agy-notch-tab" data-k-act="notch-tab-upnext" data-notch-tab-btn="upnext">${ICONS.list}<span>Up Next</span><span data-k-queue-count="1" style="display:none;padding:0 5px;border-radius:999px;background:rgba(255,255,255,0.18);font-size:10px;line-height:1.5;"></span></button>
                <button type="button" role="tab" class="agy-notch-tab" data-k-act="notch-tab-progress" data-notch-tab-btn="progress">${ICONS.activity}<span>Progress</span></button>
              </div>
              <div style="display:inline-flex;align-items:center;gap:4px;">
                <button type="button" class="agy-k-pill" data-k-act="notch-reset-pos" data-notch-reset-btn="1" aria-label="Reset notch to center" title="Reset notch position to center" style="display:none;padding:3px 9px;font-size:11px;">Center</button>
                <button type="button" class="agy-k-btn" data-k-act="search-open" aria-label="Search songs" style="padding:5px;">${ICONS.search}</button>
                <button type="button" class="agy-k-btn" data-k-act="notch-collapse" aria-label="Collapse notch" style="padding:5px;">${ICONS.chevronUp}</button>
              </div>
            </div>
            <div class="agy-notch-pane agy-notch-pane-nook">
              <div style="display:flex;align-items:center;gap:12px;">
                <button type="button" class="agy-k-art-wrap" data-k-act="vinyl-toggle" aria-label="Toggle spinning vinyl cover" style="width:62px;height:62px;border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,0.52);">
                  <img data-di-art="1" alt="" style="width:100%;height:100%;object-fit:cover;display:none;" />
                  <div data-di-art-fb="1" style="width:100%;height:100%;background:rgba(255,255,255,0.10);display:flex;align-items:center;justify-content:center;">${ICONS.music}</div>
                </button>
                <div style="min-width:0;flex:1;">
                  <div data-di-track="1" style="font-size:15px;font-weight:700;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
                  <div data-di-artist="1" style="font-size:12px;color:rgba(255,255,255,0.62);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;"></div>
                  <div data-notch-bass-msg="1" style="font-size:10.5px;color:rgba(252,165,165,0.88);margin-top:3px;display:none;"></div>
                </div>
                <div class="agy-di-eq" data-di-eq="1"><span></span><span></span><span></span></div>
              </div>
              <div class="agy-k-scrubber">
                <input type="range" min="0" max="1000" value="0" class="agy-k-scrub-input" data-k-scrub-range="1" aria-label="Seek track position" />
                <div style="display:flex;justify-content:space-between;font-size:10.5px;color:rgba(255,255,255,0.58);font-variant-numeric:tabular-nums;">
                  <span data-k-elapsed="1">0:00</span>
                  <span data-k-remain="1">-0:00</span>
                </div>
              </div>
              <div class="agy-k-controls" style="gap:10px;">
                <button type="button" class="agy-k-btn" data-k-act="shuffle" data-k-shuf-btn="1" aria-label="Toggle shuffle">${ICONS.shuffle}</button>
                <button type="button" class="agy-k-btn" data-k-act="prev" aria-label="Previous track">${ICONS.prev}</button>
                <button type="button" class="agy-k-btn agy-k-btn-play" data-k-act="playpause" data-k-play-btn="1" aria-label="Play or pause" style="width:40px;height:40px;">${ICONS.play}</button>
                <button type="button" class="agy-k-btn" data-k-act="next" aria-label="Next track">${ICONS.next}</button>
                <button type="button" class="agy-k-btn" data-k-act="repeat" data-k-rep-btn="1" aria-label="Toggle repeat">${ICONS.repeat}</button>
              </div>
              <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,0.06);">
                <span style="display:inline-flex;opacity:0.68;">${ICONS.sun}</span>
                <span style="font-size:11px;color:rgba(255,255,255,0.76);white-space:nowrap;">Backdrop opacity</span>
                <input type="range" min="15" max="100" value="78" class="agy-k-vol-input" data-k-amb-op="1" aria-label="Backdrop opacity" aria-valuetext="78%" style="flex:1;" />
                <span data-k-amb-op-lbl="1" style="min-width:32px;text-align:right;font-size:11px;color:rgba(255,255,255,0.86);font-variant-numeric:tabular-nums;">78%</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,0.06);">
                <span style="font-size:11px;color:rgba(255,255,255,0.76);white-space:nowrap;">Cover blur</span>
                <input type="range" min="0" max="28" value="14" class="agy-k-vol-input" data-k-cover-blur="1" aria-label="Cover blur" aria-valuetext="14px" style="flex:1;" />
                <span data-k-cover-blur-lbl="1" style="min-width:32px;text-align:right;font-size:11px;color:rgba(255,255,255,0.86);font-variant-numeric:tabular-nums;">14px</span>
              </div>
              <div class="agy-upnext-mini-bar" data-notch-next-wrap="1" style="display:none;">
                <button type="button" data-k-act="notch-tab-upnext" style="display:flex;align-items:center;gap:6px;flex:1;min-width:0;background:transparent;border:none;color:inherit;padding:0;cursor:pointer;font-size:11px;text-align:left;">
                  <span style="display:inline-flex;opacity:0.65;flex-shrink:0;">${ICONS.list}</span>
                  <span data-notch-next-txt="1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span>
                </button>
                <button type="button" class="agy-k-pill" data-k-act="upnext-play-first" data-notch-next-cta="1" style="padding:2px 8px;font-size:10px;flex-shrink:0;">Play</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.10);flex-wrap:wrap;">
                <div style="display:inline-flex;align-items:center;gap:4px;">
                  <button type="button" class="agy-k-pill" data-k-act="bass-toggle" data-k-bass-btn="1" style="padding:4px 9px;font-size:11px;">${ICONS.wave}<span data-k-bass-lbl="1">Bass: Beat</span></button>
                  <button type="button" class="agy-k-pill" data-k-act="bg-cycle" data-k-bg-lbl="1" style="padding:4px 9px;font-size:11px;"></button>
                  <button type="button" class="agy-k-pill" data-k-act="backsound-cycle" data-k-bs-btn="1" style="padding:4px 9px;font-size:11px;">Sound: <span data-k-bs-lbl="1">Off</span></button>
                  <button type="button" class="agy-k-pill" data-k-act="overview-toggle" data-di-ov-btn="1" style="padding:4px 9px;font-size:11px;">Overview</button>
                </div>
                <div style="display:inline-flex;align-items:center;gap:4px;">
                  <button type="button" class="agy-k-pill" data-k-act="layout-split" data-di-lay="split" style="padding:4px 10px;font-size:11px;">Split</button>
                  <button type="button" class="agy-k-pill" data-k-act="layout-stage" data-di-lay="stage" style="padding:4px 10px;font-size:11px;">Lyrics</button>
                </div>
              </div>
            </div>
            <div class="agy-notch-pane agy-notch-pane-upnext">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;font-weight:700;color:#ffffff;">Up Next</span>
                <button type="button" class="agy-k-pill" data-k-act="search-open" style="padding:3px 9px;font-size:11px;">${ICONS.plus}<span>Add track</span></button>
              </div>
              <div class="agy-upnext-scroll" data-k-upnext-list="1"></div>
            </div>
            <div class="agy-notch-pane agy-notch-pane-progress">
              <div style="display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.06);">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                    <span data-di-exp-dot="1" class="agy-k-island-dot idle"></span>
                    <span data-di-prog-title="1" style="font-size:13px;font-weight:700;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Standing by</span>
                  </div>
                  <span data-di-timer="1" style="font-size:11.5px;color:rgba(255,255,255,0.62);font-variant-numeric:tabular-nums;flex-shrink:0;">0:00</span>
                </div>
                <div data-di-prog-bar-wrap="1" style="display:none;align-items:center;gap:8px;">
                  <div class="agy-di-prog-track"><div class="agy-di-prog-bar"></div></div>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:rgba(255,255,255,0.66);">
                  <span>Auto-Lyrics while working</span>
                  <button type="button" class="agy-k-pill" data-k-act="auto-work-toggle" data-k-autowork-lbl="1" style="padding:3px 10px;font-size:11px;">Off</button>
                </div>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <button type="button" class="agy-k-pill" data-k-act="layout-ambient" data-di-lay="ambient" style="flex:1;padding:6px 10px;font-size:11.5px;">Chat</button>
                <button type="button" class="agy-k-pill" data-k-act="layout-split" data-di-lay="split" style="flex:1;padding:6px 10px;font-size:11.5px;">${ICONS.split}<span>Split</span></button>
                <button type="button" class="agy-k-pill" data-k-act="layout-stage" data-di-lay="stage" style="flex:1;padding:6px 10px;font-size:11.5px;">${ICONS.music}<span>Lyrics</span></button>
              </div>
            </div>
            <div class="agy-notch-grip" aria-hidden="true"></div>
          </div>
          <div class="agy-notch-rim-bar" aria-hidden="true">
            <div class="agy-notch-rim-fill" data-notch-rim-fill="1"></div>
            <div class="agy-notch-rim-sweep"></div>
          </div>
        </div>
        <svg class="agy-notch-wing agy-notch-wing-r" viewBox="0 0 16 16" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 0 0 L 16 0 C 7.16 0 0 7.16 0 16 Z" fill="#000000"/>
        </svg>
      `;
      document.body.appendChild(root);
      bindImageErrorFallback(root);
      bindInteractiveContainer(root);

      const body = root.querySelector('#agy-notch-body');
      if (body) {
        body.addEventListener('wheel', (e) => {
          const ax = Math.abs(e.deltaX);
          const ay = Math.abs(e.deltaY);
          if (ax > ay && ax > 2) {
            e.preventDefault();
            triggerNotchScrubPeek(-e.deltaX * 0.12, false);
            return;
          }
          if (ay >= 14) {
            e.preventDefault();
            const now = Date.now();
            if (now < state.wheelLockUntil) return;
            const sign = e.deltaY < 0 ? -1 : 1;
            if (!state.islandExpanded) {
              state.lastOpenWheelSign = sign;
              state.wheelLockUntil = now + 360;
              state.notchTab = state.agentState === 'running' ? 'progress' : 'nook';
              state.islandExpanded = true;
              updateNotchInPlace();
            } else if (state.lastOpenWheelSign === 0 || sign !== state.lastOpenWheelSign) {
              state.wheelLockUntil = now + 360;
              state.islandExpanded = false;
              updateNotchInPlace();
            }
          }
        }, { passive: false });

        let dragActive = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragOriginX = 0;
        let dragCurX = 0;
        let dragMode = '';
        let dragPointerId = null;
        let lastTapAt = 0;
        let lastTapX = 0;
        let lastTapY = 0;
        let lastResetAt = 0;

        body.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 || e.target.closest('button') || e.target.closest('input')) return;
          const rr = root.getBoundingClientRect();
          dragActive = true;
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          dragOriginX = rr.left + rr.width / 2;
          dragCurX = dragOriginX;
          dragMode = '';
          dragPointerId = e.pointerId;
          try { body.setPointerCapture(e.pointerId); } catch (err) {}
        });

        body.addEventListener('pointermove', (e) => {
          if (!dragActive) return;
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          if (!dragMode) {
            if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
              clearTimeout(state.notchTapTimer);
              state.notchTapTimer = 0;
              dragMode = 'move';
              state.notchDragging = true;
              root.classList.add('dragging');
              root.setAttribute('data-fit', 'normal');
            } else if (Math.abs(dy) > 10) {
              clearTimeout(state.notchTapTimer);
              state.notchTapTimer = 0;
              dragMode = 'v';
            }
          }
          if (dragMode === 'move') {
            const { minX, maxX, defaultMid } = getNotchMetrics(notchMode());
            let nextX = Math.max(minX, Math.min(maxX, dragOriginX + dx));
            if (Math.abs(nextX - defaultMid) < 12) nextX = defaultMid;
            dragCurX = nextX;
            state.notchAnchorX = nextX;
            root.style.left = Math.round(nextX) + 'px';
          } else if (dragMode === 'v') {
            const clampedY = Math.max(-6, Math.min(8, dy * 0.2));
            body.style.transform = `translateY(${clampedY.toFixed(1)}px)`;
          }
        });

        const finishDrag = (e) => {
          if (!dragActive) return;
          dragActive = false;
          body.style.transform = '';
          if (dragPointerId !== null) {
            try { body.releasePointerCapture(dragPointerId); } catch (err) {}
            dragPointerId = null;
          }
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          if (dragMode === 'move') {
            state.notchDragging = false;
            root.classList.remove('dragging');
            const { vw, isSplit, defaultMid } = getNotchMetrics(notchMode());
            if (Math.abs(dragCurX - defaultMid) < 3) {
              state.notchManualRatio = null;
              root.style.left = isSplit ? Math.round(defaultMid) + 'px' : '50%';
            } else {
              state.notchManualRatio = Math.max(0, Math.min(1, dragCurX / vw));
              root.style.left = Math.round(dragCurX) + 'px';
            }
            savePrefs();
            updateNotchInPlace();
          } else if (dragMode === 'v') {
            if (dy > 18 && !state.islandExpanded) {
              state.notchTab = state.agentState === 'running' ? 'progress' : 'nook';
              state.islandExpanded = true;
              updateNotchInPlace();
            } else if (dy < -18 && state.islandExpanded) {
              state.islandExpanded = false;
              updateNotchInPlace();
            }
          } else if (Math.abs(dx) < 7 && Math.abs(dy) < 7) {
            const now = Date.now();
            if (lastTapAt && (now - lastTapAt) <= 320 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 16) {
              clearTimeout(state.notchTapTimer);
              state.notchTapTimer = 0;
              lastTapAt = 0;
              lastResetAt = now;
              if (Number.isFinite(state.notchManualRatio)) {
                resetNotchPosition();
              }
            } else {
              lastTapAt = now;
              lastTapX = e.clientX;
              lastTapY = e.clientY;
              if (!state.islandExpanded) {
                clearTimeout(state.notchTapTimer);
                state.notchTapTimer = setTimeout(() => {
                  state.notchTapTimer = 0;
                  if (!state.active || state.notchDragging || state.islandExpanded) return;
                  state.notchTab = state.agentState === 'running' ? 'progress' : 'nook';
                  state.islandExpanded = true;
                  updateNotchInPlace();
                }, 250);
              }
            }
          }
          dragMode = '';
        };

        body.addEventListener('pointerup', finishDrag);
        body.addEventListener('pointercancel', finishDrag);
        body.addEventListener('dblclick', (e) => {
          if (e.target.closest('button') || e.target.closest('input')) return;
          if (Date.now() - lastResetAt < 400) return;
          clearTimeout(state.notchTapTimer);
          state.notchTapTimer = 0;
          lastTapAt = 0;
          if (Number.isFinite(state.notchManualRatio)) {
            e.preventDefault();
            lastResetAt = Date.now();
            resetNotchPosition();
          }
        });
        body.addEventListener('keydown', (e) => {
          if (e.target !== body) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!state.islandExpanded) {
              state.notchTab = state.agentState === 'running' ? 'progress' : 'nook';
            }
            state.islandExpanded = !state.islandExpanded;
            updateNotchInPlace();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            const step = (e.shiftKey ? 64 : 24) * (e.key === 'ArrowLeft' ? -1 : 1);
            const { vw, minX, maxX } = getNotchMetrics(notchMode());
            const rr = root.getBoundingClientRect();
            const cur = Number.isFinite(state.notchAnchorX) ? state.notchAnchorX : (rr.left + rr.width / 2);
            const nextX = Math.max(minX, Math.min(maxX, cur + step));
            state.notchAnchorX = nextX;
            state.notchManualRatio = Math.max(0, Math.min(1, nextX / vw));
            root.setAttribute('data-fit', 'normal');
            root.style.left = Math.round(nextX) + 'px';
            savePrefs();
            updateNotchInPlace();
          } else if (e.key === 'Home' || e.key === '0') {
            e.preventDefault();
            resetNotchPosition();
          }
        });
      }
      syncNotchPlacement();
    }
    updateNotchInPlace();
  }

  function mountBottomSwitch() {
    let pill = document.getElementById('agy-bottom-switch');
    if (!pill) {
      pill = document.createElement('nav');
      pill.id = 'agy-bottom-switch';
      pill.setAttribute('aria-label', 'Lyrics layout switch');
      pill.innerHTML = `
        <button type="button" class="agy-bs-btn" data-k-act="layout-split" aria-label="Open side-by-side split view">${ICONS.split}<span>Split</span></button>
        <button type="button" class="agy-bs-btn primary" data-k-act="layout-stage" aria-label="Open fullscreen lyrics view">
          <span data-bs-dot="1" class="agy-k-island-dot running" style="display:none;"></span>
          <span data-bs-icon="1" style="display:inline-flex;">${ICONS.music}</span>
          <span>Lyrics</span>
        </button>
      `;
      document.body.appendChild(pill);
      bindInteractiveContainer(pill);
    }
    updateBottomSwitchInPlace();
  }

  function updateBottomSwitchInPlace() {
    const pill = document.getElementById('agy-bottom-switch');
    if (!pill) return;
    pill.classList.toggle('hidden', state.layout !== 'ambient');
    const dot = pill.querySelector('[data-bs-dot]');
    const ico = pill.querySelector('[data-bs-icon]');
    const showRun = state.agentState === 'running';
    if (dot) dot.style.display = showRun ? 'inline-block' : 'none';
    if (ico) ico.style.display = showRun ? 'none' : 'inline-flex';
  }

  function paintOpacitySlider(inp, pct) {
    if (!inp) return;
    const fill = Math.max(0, Math.min(100, ((pct - 15) / 85) * 100));
    inp.style.background = `linear-gradient(90deg, rgba(255,255,255,0.88) ${fill.toFixed(1)}%, rgba(255,255,255,0.20) ${fill.toFixed(1)}%)`;
    inp.setAttribute('aria-valuetext', pct + '%');
  }

  function paintBlurSlider(inp, px) {
    if (!inp) return;
    const fill = Math.max(0, Math.min(100, (px / 28) * 100));
    inp.style.background = `linear-gradient(90deg, rgba(255,255,255,0.88) ${fill.toFixed(1)}%, rgba(255,255,255,0.20) ${fill.toFixed(1)}%)`;
    inp.setAttribute('aria-valuetext', px + 'px');
  }

  function updateNotchInPlace() {
    const root = document.getElementById('agy-notch-root');
    if (!root) return;
    const mode = notchMode();
    root.setAttribute('data-mode', mode);
    root.setAttribute('data-tab', state.notchTab);
    const notchBody = root.querySelector('#agy-notch-body');
    if (notchBody) notchBody.setAttribute('aria-expanded', mode === 'expanded' ? 'true' : 'false');
    const resetBtn = root.querySelector('[data-notch-reset-btn]');
    if (resetBtn) resetBtn.style.display = Number.isFinite(state.notchManualRatio) ? 'inline-flex' : 'none';

    let bd = document.getElementById('agy-island-backdrop');
    if (mode === 'expanded') {
      if (!bd) {
        bd = document.createElement('div');
        bd.id = 'agy-island-backdrop';
        bd.addEventListener('click', () => {
          state.islandExpanded = false;
          updateNotchInPlace();
        });
        document.body.appendChild(bd);
      }
    } else if (bd) {
      bd.remove();
    }

    root.querySelectorAll('[data-notch-tab-btn]').forEach((btn) => {
      const isAct = btn.getAttribute('data-notch-tab-btn') === state.notchTab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    root.querySelectorAll('[data-di-art]').forEach((img) => {
      const fb = img.parentElement && img.parentElement.querySelector('[data-di-art-fb]');
      applyArtSrc(img, fb, 'inline-flex');
    });
    root.querySelectorAll('[data-di-track]').forEach((el) => {
      el.textContent = state.track || 'Nothing playing';
    });
    root.querySelectorAll('[data-di-artist]').forEach((el) => {
      el.textContent = state.artist || 'Hit play on Spotify or search';
    });
    root.querySelectorAll('[data-di-eq]').forEach((eq) => {
      eq.classList.toggle('paused', !state.playing && !state.bassLiveActive);
    });
    root.querySelectorAll('[data-k-play-btn]').forEach((btn) => {
      btn.innerHTML = state.playing ? ICONS.pause : ICONS.play;
    });
    root.querySelectorAll('[data-k-shuf-btn]').forEach((btn) => btn.classList.toggle('active', state.shuffle));
    root.querySelectorAll('[data-k-rep-btn]').forEach((btn) => btn.classList.toggle('active', state.repeat));

    const sec = state.agentState === 'idle'
      ? 0
      : Math.max(0, Math.floor((((state.agentState === 'ready' ? state.agentDoneAt : Date.now()) - state.agentStartedAt) / 1000) || 0));
    root.querySelectorAll('[data-di-activity]').forEach((el) => {
      el.textContent = state.agentActivity || 'Working';
    });
    root.querySelectorAll('[data-di-timer]').forEach((el) => {
      el.textContent = fmtTime(sec);
    });
    const rTime = root.querySelector('[data-di-ready-time]');
    if (rTime) rTime.textContent = fmtTime(sec);

    const wBtn = root.querySelector('[data-di-work-btn]');
    if (wBtn) wBtn.textContent = state.layout === 'stage' ? 'Chat' : 'Lyrics';

    const expDot = root.querySelector('[data-di-exp-dot]');
    if (expDot) expDot.className = `agy-k-island-dot ${state.agentState}`;
    const pTitle = root.querySelector('[data-di-prog-title]');
    if (pTitle) {
      if (state.agentState === 'running') pTitle.textContent = state.agentActivity || 'Working';
      else if (state.agentState === 'ready') pTitle.textContent = 'Reply ready';
      else pTitle.textContent = 'Standing by';
    }
    const pBarWrap = root.querySelector('[data-di-prog-bar-wrap]');
    if (pBarWrap) pBarWrap.style.display = state.agentState === 'running' ? 'flex' : 'none';

    const awLbl = root.querySelector('[data-k-autowork-lbl]');
    if (awLbl) {
      awLbl.textContent = state.autoWorkKaraoke ? 'On' : 'Off';
      awLbl.classList.toggle('active', state.autoWorkKaraoke);
    }

    root.querySelectorAll('[data-di-lay]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-di-lay') === state.layout);
    });
    const bgLbl = root.querySelector('[data-k-bg-lbl]');
    if (bgLbl) bgLbl.textContent = bgModeLabel();
    const blurVal = Math.round(state.coverBlur);
    const blurInp = root.querySelector('[data-k-cover-blur]');
    if (blurInp) {
      if (document.activeElement !== blurInp) blurInp.value = String(blurVal);
      paintBlurSlider(blurInp, blurVal);
    }
    const blurLbl = root.querySelector('[data-k-cover-blur-lbl]');
    if (blurLbl) blurLbl.textContent = blurVal + 'px';
    const bassLbl = root.querySelector('[data-k-bass-lbl]');
    if (bassLbl) bassLbl.textContent = bassLabelText();
    const bassBtn = root.querySelector('[data-k-bass-btn]');
    if (bassBtn) bassBtn.classList.toggle('active', state.bassMode === 'live' && state.bassLiveActive);
    const bsLbl = root.querySelector('[data-k-bs-lbl]');
    if (bsLbl) bsLbl.textContent = backsoundLabelText();
    const bsBtn = root.querySelector('[data-k-bs-btn]');
    if (bsBtn) bsBtn.classList.toggle('active', state.backsoundMode !== 'off');
    const bassMsg = root.querySelector('[data-notch-bass-msg]');
    if (bassMsg) {
      bassMsg.textContent = state.bassError || '';
      bassMsg.style.display = state.bassError ? 'block' : 'none';
    }
    const ovBtn = root.querySelector('[data-di-ov-btn]');
    if (ovBtn) {
      ovBtn.textContent = state.hideOverview ? 'Overview: Off' : 'Overview';
      ovBtn.classList.toggle('active', state.hideOverview);
    }
    const opPct = Math.round(state.ambientOpacity * 100);
    const opInp = root.querySelector('[data-k-amb-op]');
    if (opInp) {
      if (document.activeElement !== opInp) opInp.value = String(opPct);
      paintOpacitySlider(opInp, opPct);
    }
    const opLbl = root.querySelector('[data-k-amb-op-lbl]');
    if (opLbl) opLbl.textContent = opPct + '%';
    const artWrap = root.querySelector('.agy-k-art-wrap');
    if (artWrap) {
      artWrap.classList.toggle('paused', !state.playing);
      artWrap.classList.toggle('vinyl', state.vinyl);
      artWrap.style.borderRadius = state.vinyl ? '50%' : '12px';
    }
    updateNotchScrubPeekUi();
    updateUpNextViews();
    syncNotchPlacement();
    syncBottomSwitchPlacement();
  }

  function bindInteractiveContainer(rootEl) {
    if (!rootEl) return;
    rootEl.addEventListener('click', (e) => {
      const lineBtn = e.target.closest('.agy-k-line');
      if (lineBtn) {
        const t = parseFloat(lineBtn.getAttribute('data-k-t') || '0');
        if (Number.isFinite(t)) {
          state.position = Math.max(0, t - state.offsetSec);
          state.fetchedAt = Date.now();
          state.manualScrollUntil = 0;
          sendSpotifyCmd(`action=seek&pos=${encodeURIComponent(state.position.toFixed(2))}`);
          updatePlaybackFrames(true);
        }
        return;
      }
      const actEl = e.target.closest('[data-k-act]');
      if (!actEl) {
        if (state.displayOpen && !e.target.closest('.agy-k-display-pop')) {
          state.displayOpen = false;
          updateAllInPlace();
        }
        if (state.queueDrawerOpen && !e.target.closest('.agy-k-queue-drawer')) {
          state.queueDrawerOpen = false;
          updateStageInPlace();
        }
        return;
      }
      const act = actEl.getAttribute('data-k-act');
      if (act === 'layout-ambient') { state.islandExpanded = false; setLayout('ambient'); }
      else if (act === 'layout-split') { state.islandExpanded = false; setLayout('split'); }
      else if (act === 'layout-stage') { state.islandExpanded = false; setLayout('stage'); }
      else if (act === 'notch-tab-nook') { state.notchTab = 'nook'; updateNotchInPlace(); }
      else if (act === 'notch-tab-upnext') { state.notchTab = 'upnext'; updateNotchInPlace(); updateUpNextViews(); }
      else if (act === 'notch-tab-progress') { state.notchTab = 'progress'; updateNotchInPlace(); }
      else if (act === 'notch-collapse') { state.islandExpanded = false; updateNotchInPlace(); }
      else if (act === 'notch-reset-pos') { resetNotchPosition(); }
      else if (act === 'queue-drawer-toggle') {
        state.displayOpen = false;
        state.queueDrawerOpen = !state.queueDrawerOpen;
        updateStageInPlace();
        updateUpNextViews();
      } else if (act === 'panel-tab-toggle') {
        state.displayOpen = false;
        state.panelTab = state.panelTab === 'upnext' ? 'lyrics' : 'upnext';
        updateContainerInPlace(document.getElementById('agy-karaoke-panel'), false);
        updateUpNextViews();
      } else if (act === 'queue-play') {
        const idx = parseInt(actEl.getAttribute('data-q-idx') || '-1', 10);
        if (idx >= 0 && state.queue[idx]) playPoolTrackAt(idx);
      } else if (act === 'queue-remove') {
        const idx = parseInt(actEl.getAttribute('data-q-idx') || '-1', 10);
        removeFromQueue(idx);
      } else if (act === 'queue-clear') {
        clearQueue();
      } else if (act === 'pool-mode-toggle') {
        if (state.queue.length > 0) {
          state.poolMode = !state.poolMode;
          if (state.poolMode && state.poolBag.length === 0) refillPoolBag(currentTrackItemKey());
          savePrefs();
          updateUpNextViews();
        }
      } else if (act === 'pool-shuffle-play') {
        startPoolShuffle();
      } else if (act === 'pool-save-current') {
        saveCurrentPlayingToPool();
      } else if (act === 'upnext-play') {
        const idx = parseInt(actEl.getAttribute('data-u-idx') || '-1', 10);
        if (idx >= 0 && state.upNextItems[idx]) playTrackDirect(state.upNextItems[idx]);
      } else if (act === 'upnext-add') {
        const idx = parseInt(actEl.getAttribute('data-u-idx') || '-1', 10);
        if (idx >= 0 && state.upNextItems[idx]) toggleInPool(state.upNextItems[idx]);
      } else if (act === 'upnext-play-first') {
        if (state.queue.length > 0) {
          if (state.poolMode) playNextFromQueueOrSpotify(false);
          else startPoolShuffle();
        } else if (state.upNextItems.length > 0) {
          playTrackDirect(state.upNextItems[0]);
        }
      } else if (act === 'bass-toggle') {
        state.bassError = '';
        if (state.bassMode === 'live') {
          state.bassMode = 'beat';
          stopLiveBass();
          savePrefs();
          updateAllInPlace();
        } else {
          state.bassMode = 'live';
          savePrefs();
          updateAllInPlace();
          startLiveBass();
        }
      } else if (act === 'work-stage-toggle') {
        state.islandExpanded = false;
        setLayout(state.layout === 'stage' ? 'ambient' : 'stage');
      } else if (act === 'subview-sing') { state.subview = 'sing'; savePrefs(); updateStageInPlace(); }
      else if (act === 'subview-pure') { state.subview = 'pure'; savePrefs(); updateStageInPlace(); }
      else if (act === 'subview-focus') { state.subview = 'focus'; savePrefs(); updateStageInPlace(); }
      else if (act === 'subview-artwork') { state.subview = 'artwork'; savePrefs(); updateStageInPlace(); }
      else if (act === 'display-toggle') {
        state.queueDrawerOpen = false;
        state.displayOpen = !state.displayOpen;
        updateAllInPlace();
      } else if (act === 'style-cycle') {
        const order = ['apple', 'neon', 'minimal'];
        state.lyricStyle = order[(order.indexOf(state.lyricStyle) + 1) % order.length];
        savePrefs();
        updateAllInPlace();
      } else if (act === 'bg-cycle') {
        const order = ['glow', 'aurora', 'blur-cover', 'album-blur', 'prism', 'obsidian'];
        state.bgMode = order[(order.indexOf(state.bgMode) + 1) % order.length];
        state.meshSleeping = false;
        savePrefs();
        updateAllInPlace();
      } else if (act === 'backsound-cycle') {
        const order = ['off', 'vinyl', 'rain'];
        state.backsoundMode = order[(order.indexOf(state.backsoundMode) + 1) % order.length];
        savePrefs();
        syncBacksound();
        updateAllInPlace();
      } else if (act === 'overview-toggle') {
        state.hideOverview = !state.hideOverview;
        savePrefs();
        syncOverviewVisibility(true);
        updateNotchInPlace();
      } else if (act === 'search-open') {
        state.displayOpen = false;
        state.islandExpanded = false;
        state.searchOpen = !state.searchOpen;
        updateAllInPlace();
        renderSearchSheet();
      } else if (act === 'vinyl-toggle') {
        state.vinyl = !state.vinyl;
        savePrefs();
        updateAllInPlace();
      } else if (act === 'auto-work-toggle') {
        state.autoWorkKaraoke = !state.autoWorkKaraoke;
        savePrefs();
        updateAllInPlace();
      } else if (act === 'offset-minus') {
        const step = e.shiftKey ? 1.0 : 0.2;
        state.offsetSec = Math.max(-15, Math.round((state.offsetSec - step) * 10) / 10);
        if (state.trackKey) {
          if (state.offsetSec === 0) delete state.trackOffsets[state.trackKey];
          else state.trackOffsets[state.trackKey] = state.offsetSec;
        }
        savePrefs();
        updateAllInPlace();
        updatePlaybackFrames(true);
      } else if (act === 'offset-plus') {
        const step = e.shiftKey ? 1.0 : 0.2;
        state.offsetSec = Math.min(15, Math.round((state.offsetSec + step) * 10) / 10);
        if (state.trackKey) {
          if (state.offsetSec === 0) delete state.trackOffsets[state.trackKey];
          else state.trackOffsets[state.trackKey] = state.offsetSec;
        }
        savePrefs();
        updateAllInPlace();
        updatePlaybackFrames(true);
      } else if (act === 'playpause') {
        state.playing = !state.playing;
        state.meshSleeping = false;
        sendSpotifyCmd('action=playpause');
        updateAllInPlace();
      } else if (act === 'prev') playPrevFromPoolOrSpotify();
      else if (act === 'next') playNextFromQueueOrSpotify(false);
      else if (act === 'shuffle') {
        state.shuffle = !state.shuffle;
        sendSpotifyCmd('action=shuffle');
        updateAllInPlace();
      } else if (act === 'repeat') {
        state.repeat = !state.repeat;
        sendSpotifyCmd('action=repeat');
        updateAllInPlace();
      } else if (act === 'open-spotify') {
        sendSpotifyCmd('action=open');
      } else if (act === 'sync-now') {
        state.manualScrollUntil = 0;
        updatePlaybackFrames(true);
      }
    });

    rootEl.addEventListener('input', (e) => {
      const scrub = e.target && e.target.closest ? e.target.closest('[data-k-scrub-range]') : null;
      if (scrub && state.duration > 0) {
        state.draggingScrub = true;
        const target = (parseFloat(scrub.value) / 1000) * state.duration;
        state.position = target;
        state.fetchedAt = Date.now();
        updatePlaybackFrames(false);
        return;
      }
      const ambOp = e.target && e.target.closest ? e.target.closest('[data-k-amb-op]') : null;
      if (ambOp) {
        const pct = Math.max(15, Math.min(100, parseInt(ambOp.value, 10) || 78));
        state.ambientOpacity = pct / 100;
        applyAmbientOpacity();
        document.querySelectorAll('[data-k-amb-op-lbl]').forEach((el) => { el.textContent = pct + '%'; });
        document.querySelectorAll('[data-k-amb-op]').forEach((inp) => {
          if (inp !== ambOp) inp.value = String(pct);
          paintOpacitySlider(inp, pct);
        });
        return;
      }
      const coverBlur = e.target && e.target.closest ? e.target.closest('[data-k-cover-blur]') : null;
      if (coverBlur) {
        const px = Math.max(0, Math.min(28, parseInt(coverBlur.value, 10) || 0));
        state.coverBlur = px;
        state.meshSleeping = false;
        document.querySelectorAll('[data-k-cover-blur-lbl]').forEach((el) => { el.textContent = px + 'px'; });
        document.querySelectorAll('[data-k-cover-blur]').forEach((inp) => {
          if (inp !== coverBlur) inp.value = String(px);
          paintBlurSlider(inp, px);
        });
        return;
      }
      const volSlider = e.target && e.target.closest ? e.target.closest('[data-k-vol]') : null;
      if (volSlider) {
        const v = Math.max(0, Math.min(100, parseInt(volSlider.value, 10) || 0));
        state.volume = v;
        volSlider.style.background = `linear-gradient(90deg, rgba(255,255,255,0.88) ${v}%, rgba(255,255,255,0.20) ${v}%)`;
      }
    });

    rootEl.addEventListener('change', (e) => {
      const ambOp = e.target && e.target.closest ? e.target.closest('[data-k-amb-op]') : null;
      if (ambOp) {
        const pct = Math.max(15, Math.min(100, parseInt(ambOp.value, 10) || 78));
        state.ambientOpacity = pct / 100;
        savePrefs();
        applyAmbientOpacity();
        updateAllInPlace();
        return;
      }
      const coverBlur = e.target && e.target.closest ? e.target.closest('[data-k-cover-blur]') : null;
      if (coverBlur) {
        const px = Math.max(0, Math.min(28, parseInt(coverBlur.value, 10) || 0));
        state.coverBlur = px;
        state.meshSleeping = false;
        savePrefs();
        updateAllInPlace();
        return;
      }
      const scrub = e.target && e.target.closest ? e.target.closest('[data-k-scrub-range]') : null;
      if (scrub && state.duration > 0) {
        state.draggingScrub = false;
        const target = (parseFloat(scrub.value) / 1000) * state.duration;
        state.position = target;
        state.fetchedAt = Date.now();
        sendSpotifyCmd(`action=seek&pos=${encodeURIComponent(target.toFixed(2))}`);
        updatePlaybackFrames(true);
        return;
      }
      const volSlider = e.target && e.target.closest ? e.target.closest('[data-k-vol]') : null;
      if (volSlider) {
        const v = Math.max(0, Math.min(100, parseInt(volSlider.value, 10) || 0));
        state.volume = v;
        sendSpotifyCmd(`action=volume&val=${v}`);
      }
    });

    rootEl.addEventListener('wheel', (e) => {
      if (e.target && e.target.closest && e.target.closest('.agy-k-lyrics-scroll')) {
        state.manualScrollUntil = Date.now() + 5000;
        state.scrollTargetTop = null;
        const syncPill = rootEl.querySelector('.agy-k-sync-pill');
        if (syncPill) syncPill.classList.add('visible');
      }
    }, { passive: true });
  }

  function bindArtTilt(rootEl) {
    const artWrap = rootEl && rootEl.querySelector('.agy-k-art-wrap');
    if (!artWrap || artWrap.dataset.tiltBound === '1') return;
    artWrap.dataset.tiltBound = '1';
    artWrap.addEventListener('mousemove', (e) => {
      if (state.vinyl || !state.playing) return;
      const r = artWrap.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 8;
      const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * -8;
      artWrap.style.transform = `perspective(720px) rotateX(${ny.toFixed(1)}deg) rotateY(${nx.toFixed(1)}deg) scale(1.015)`;
    });
    artWrap.addEventListener('mouseleave', () => {
      artWrap.style.transform = state.playing ? 'scale(1)' : 'scale(0.92)';
    });
  }

  function mountPanel() {
    let panel = document.getElementById('agy-karaoke-panel');
    if (!panel) {
      panel = document.createElement('aside');
      panel.id = 'agy-karaoke-panel';
      panel.setAttribute('aria-label', 'Spotify lyrics side panel');
      panel.innerHTML = `
        <div class="agy-k-panel-top">
          <div style="display:flex;align-items:center;gap:6px;min-width:0;">
            <button type="button" class="agy-k-pill" data-k-act="layout-ambient" aria-label="Back to chat">${ICONS.arrowLeft}<span>Chat</span></button>
            <button type="button" class="agy-k-pill active" data-k-act="layout-stage" aria-label="Open fullscreen lyrics">${ICONS.expand}<span>Lyrics</span></button>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" class="agy-k-pill" data-k-act="panel-tab-toggle" data-k-panel-tab-btn="1" aria-expanded="false" aria-label="Toggle Up Next list">${ICONS.list}<span>Up Next</span><span data-k-queue-count="1" style="display:none;padding:0 5px;border-radius:999px;background:rgba(255,255,255,0.20);font-size:10px;line-height:1.5;"></span></button>
            <button type="button" class="agy-k-pill agy-k-pill-icon" data-k-act="search-open" aria-label="Search song" title="Search song (Cmd+Shift+S)">${ICONS.search}</button>
            <button type="button" class="agy-k-pill agy-k-pill-icon" data-k-act="display-toggle" data-k-display-btn="1" aria-expanded="false" aria-label="Display settings" title="Display settings">${ICONS.sliders}</button>
          </div>
        </div>
        <div class="agy-k-display-pop" data-k-display-pop="1" role="dialog" aria-label="Split display settings">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;color:rgba(255,255,255,0.74);">Background</span>
            <button type="button" class="agy-k-pill" data-k-act="bg-cycle" data-k-bg-lbl="1"></button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:12px;color:rgba(255,255,255,0.76);white-space:nowrap;">Backdrop opacity</span>
            <input type="range" min="15" max="100" value="78" class="agy-k-vol-input" data-k-amb-op="1" aria-label="Backdrop opacity" aria-valuetext="78%" style="flex:1;" />
            <span data-k-amb-op-lbl="1" style="min-width:32px;text-align:right;font-size:11.5px;color:rgba(255,255,255,0.86);font-variant-numeric:tabular-nums;">78%</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:12px;color:rgba(255,255,255,0.76);white-space:nowrap;">Cover blur</span>
            <input type="range" min="0" max="28" value="14" class="agy-k-vol-input" data-k-cover-blur="1" aria-label="Cover blur" aria-valuetext="14px" style="flex:1;" />
            <span data-k-cover-blur-lbl="1" style="min-width:32px;text-align:right;font-size:11.5px;color:rgba(255,255,255,0.86);font-variant-numeric:tabular-nums;">14px</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;color:rgba(255,255,255,0.74);">Bass Motion</span>
            <button type="button" class="agy-k-pill" data-k-act="bass-toggle" data-k-bass-btn="1">${ICONS.wave}<span data-k-bass-lbl="1">Bass: Beat</span></button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;color:rgba(255,255,255,0.74);">Ambient Sound</span>
            <button type="button" class="agy-k-pill" data-k-act="backsound-cycle" data-k-bs-btn="1" data-k-bs-lbl="1">Off</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;color:rgba(255,255,255,0.74);">Lyric Style</span>
            <button type="button" class="agy-k-pill" data-k-act="style-cycle" data-k-style-lbl="1"></button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;color:rgba(255,255,255,0.74);">Spinning Vinyl</span>
            <button type="button" class="agy-k-pill" data-k-act="vinyl-toggle" data-k-vinyl-lbl="1"></button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid rgba(255,255,255,0.10);">
            <span style="font-size:12px;color:rgba(255,255,255,0.74);">Auto-Lyrics while working</span>
            <button type="button" class="agy-k-pill" data-k-act="auto-work-toggle" data-k-autowork-lbl="1"></button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;padding:14px 16px 10px;flex-shrink:0;">
          <button type="button" class="agy-k-art-wrap" data-k-act="vinyl-toggle" aria-label="Toggle spinning vinyl cover" style="width:68px;height:68px;border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,0.48);">
            <img data-k-art-img="1" alt="" style="display:none;" />
            <div data-k-art-fallback="1" style="width:100%;height:100%;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;">${ICONS.music}</div>
          </button>
          <div style="min-width:0;flex:1;">
            <div data-k-track="1" style="font-size:15px;font-weight:700;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
            <div data-k-artist="1" style="font-size:12.5px;color:rgba(255,255,255,0.65);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;"></div>
            <div style="display:flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;color:rgba(255,255,255,0.58);">
              <span>Sync</span>
              <button type="button" class="agy-k-pill" aria-label="Decrease lyric sync offset" style="width:22px;height:22px;padding:0;" data-k-act="offset-minus">${ICONS.minus}</button>
              <span data-k-offset-lbl="1" style="min-width:34px;text-align:center;font-variant-numeric:tabular-nums;">0.0s</span>
              <button type="button" class="agy-k-pill" aria-label="Increase lyric sync offset" style="width:22px;height:22px;padding:0;" data-k-act="offset-plus">${ICONS.plus}</button>
            </div>
          </div>
        </div>
        <div style="padding:0 16px 10px;flex-shrink:0;">
          <div class="agy-k-scrubber">
            <input type="range" min="0" max="1000" value="0" class="agy-k-scrub-input" data-k-scrub-range="1" aria-label="Seek track position" />
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:rgba(255,255,255,0.58);font-variant-numeric:tabular-nums;">
              <span data-k-elapsed="1">0:00</span>
              <span data-k-remain="1">-0:00</span>
            </div>
          </div>
          <div class="agy-k-controls" style="gap:10px;margin-top:4px;">
            <button type="button" class="agy-k-btn" data-k-act="shuffle" data-k-shuf-btn="1" aria-label="Toggle shuffle">${ICONS.shuffle}</button>
            <button type="button" class="agy-k-btn" data-k-act="prev" aria-label="Previous track">${ICONS.prev}</button>
            <button type="button" class="agy-k-btn agy-k-btn-play" data-k-act="playpause" data-k-play-btn="1" aria-label="Play or pause" style="width:38px;height:38px;">${ICONS.play}</button>
            <button type="button" class="agy-k-btn" data-k-act="next" aria-label="Next track">${ICONS.next}</button>
            <button type="button" class="agy-k-btn" data-k-act="repeat" data-k-rep-btn="1" aria-label="Toggle repeat">${ICONS.repeat}</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
            <span style="display:inline-flex;opacity:0.56;">${ICONS.volLow}</span>
            <input type="range" min="0" max="100" value="100" class="agy-k-vol-input" data-k-vol="1" aria-label="Spotify volume" style="flex:1;" />
            <span style="display:inline-flex;opacity:0.56;">${ICONS.volHigh}</span>
          </div>
          <div class="agy-upnext-mini-bar" data-notch-next-wrap="1" style="display:none;margin-top:8px;">
            <button type="button" data-k-act="panel-tab-toggle" style="display:flex;align-items:center;gap:6px;flex:1;min-width:0;background:transparent;border:none;color:inherit;padding:0;cursor:pointer;font-size:11px;text-align:left;">
              <span style="display:inline-flex;opacity:0.65;flex-shrink:0;">${ICONS.list}</span>
              <span data-notch-next-txt="1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span>
            </button>
            <button type="button" class="agy-k-pill" data-k-act="upnext-play-first" data-notch-next-cta="1" style="padding:2px 8px;font-size:10px;flex-shrink:0;">Play</button>
          </div>
        </div>
        <div class="agy-k-lyrics-col" data-k-panel-lyrics="1" style="border-top:1px solid rgba(255,255,255,0.08);">
          <div class="agy-k-lyrics-scroll" data-k-lyrics-box="1"></div>
          <button type="button" class="agy-k-pill active agy-k-sync-pill" data-k-act="sync-now">Follow live line</button>
        </div>
        <div data-k-panel-upnext="1" style="display:none;flex:1;min-height:0;flex-direction:column;border-top:1px solid rgba(255,255,255,0.08);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px 4px;flex-shrink:0;">
            <span style="font-size:12.5px;font-weight:700;color:#ffffff;">Up Next</span>
            <button type="button" class="agy-k-pill" data-k-act="search-open" style="padding:3px 9px;font-size:11px;">${ICONS.plus}<span>Add track</span></button>
          </div>
          <div class="agy-upnext-scroll" data-k-upnext-list="1"></div>
        </div>
      `;
      document.body.appendChild(panel);
      bindImageErrorFallback(panel);
      bindInteractiveContainer(panel);
      bindArtTilt(panel);
    }
    updateContainerInPlace(panel, true);
    updateUpNextViews();
  }

  function mountStage() {
    let stage = document.getElementById('agy-karaoke-stage');
    if (!stage) {
      stage = document.createElement('section');
      stage.id = 'agy-karaoke-stage';
      stage.setAttribute('aria-label', 'Spotify fullscreen lyrics view');
      stage.innerHTML = `
        <div class="agy-k-stage-shell">
          <div class="agy-k-topbar">
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" class="agy-k-pill" data-k-act="layout-ambient">${ICONS.arrowLeft}<span>Chat</span></button>
              <button type="button" class="agy-k-pill" data-k-act="layout-split" aria-label="Switch to side-by-side split">${ICONS.split}<span>Split</span></button>
              <button type="button" class="agy-k-pill" data-k-act="search-open" aria-label="Search song on Spotify">${ICONS.search}<span>Search</span></button>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" class="agy-k-pill" data-k-act="queue-drawer-toggle" data-k-queue-btn="1" aria-expanded="false" aria-label="Up Next queue">${ICONS.list}<span>Up Next</span><span data-k-queue-count="1" style="display:none;padding:0 5px;border-radius:999px;background:rgba(255,255,255,0.20);font-size:10px;line-height:1.5;"></span></button>
              <button type="button" class="agy-k-pill" data-k-act="display-toggle" data-k-display-btn="1" aria-expanded="false" aria-label="Display settings">${ICONS.sliders}<span>Display</span></button>
            </div>
          </div>
          <div class="agy-k-queue-drawer" data-k-queue-drawer="1" role="dialog" aria-label="Up Next songs">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span style="font-size:13px;font-weight:700;color:#ffffff;">Up Next</span>
              <button type="button" class="agy-k-pill" data-k-act="search-open" style="padding:3px 9px;font-size:11px;">${ICONS.plus}<span>Add track</span></button>
            </div>
            <div class="agy-upnext-scroll" data-k-upnext-list="1"></div>
          </div>
          <div class="agy-k-display-pop" data-k-display-pop="1">
            <div style="display:flex;flex-direction:column;gap:6px;">
              <span style="font-size:11px;font-weight:600;color:rgba(255,255,255,0.54);letter-spacing:0.04em;text-transform:uppercase;">Lyrics Layout</span>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;">
                <button type="button" class="agy-k-pill" data-k-act="subview-sing" data-k-sv="sing">Lyrics</button>
                <button type="button" class="agy-k-pill" data-k-act="subview-pure" data-k-sv="pure">Lyrics Only</button>
                <button type="button" class="agy-k-pill" data-k-act="subview-focus" data-k-sv="focus">Focus</button>
                <button type="button" class="agy-k-pill" data-k-act="subview-artwork" data-k-sv="artwork">Cover</button>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid rgba(255,255,255,0.10);">
              <span style="font-size:12px;color:rgba(255,255,255,0.72);">Background (B)</span>
              <button type="button" class="agy-k-pill" data-k-act="bg-cycle" data-k-bg-lbl="1"></button>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:12px;color:rgba(255,255,255,0.76);white-space:nowrap;">Backdrop opacity</span>
              <input type="range" min="15" max="100" value="78" class="agy-k-vol-input" data-k-amb-op="1" aria-label="Backdrop opacity" aria-valuetext="78%" style="flex:1;" />
              <span data-k-amb-op-lbl="1" style="min-width:32px;text-align:right;font-size:11.5px;color:rgba(255,255,255,0.86);font-variant-numeric:tabular-nums;">78%</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:12px;color:rgba(255,255,255,0.76);white-space:nowrap;">Cover blur</span>
              <input type="range" min="0" max="28" value="14" class="agy-k-vol-input" data-k-cover-blur="1" aria-label="Cover blur" aria-valuetext="14px" style="flex:1;" />
              <span data-k-cover-blur-lbl="1" style="min-width:32px;text-align:right;font-size:11.5px;color:rgba(255,255,255,0.86);font-variant-numeric:tabular-nums;">14px</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;color:rgba(255,255,255,0.72);">Bass Motion</span>
              <button type="button" class="agy-k-pill" data-k-act="bass-toggle" data-k-bass-btn="1">${ICONS.wave}<span data-k-bass-lbl="1">Bass: Beat</span></button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;color:rgba(255,255,255,0.72);">Ambient Sound</span>
              <button type="button" class="agy-k-pill" data-k-act="backsound-cycle" data-k-bs-btn="1" data-k-bs-lbl="1">Off</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;color:rgba(255,255,255,0.72);">Lyric Style</span>
              <button type="button" class="agy-k-pill" data-k-act="style-cycle" data-k-style-lbl="1"></button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;color:rgba(255,255,255,0.72);">Spinning Vinyl (V)</span>
              <button type="button" class="agy-k-pill" data-k-act="vinyl-toggle" data-k-vinyl-lbl="1"></button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;color:rgba(255,255,255,0.72);">Lyric Sync</span>
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <button type="button" class="agy-k-pill" aria-label="Decrease lyric sync offset" style="padding:4px 8px;" data-k-act="offset-minus">${ICONS.minus}</button>
                <span data-k-offset-lbl="1" style="min-width:38px;text-align:center;font-size:12px;">0.0s</span>
                <button type="button" class="agy-k-pill" aria-label="Increase lyric sync offset" style="padding:4px 8px;" data-k-act="offset-plus">${ICONS.plus}</button>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid rgba(255,255,255,0.10);">
              <span style="font-size:12px;color:rgba(255,255,255,0.72);">Auto-Lyrics while working</span>
              <button type="button" class="agy-k-pill" data-k-act="auto-work-toggle" data-k-autowork-lbl="1"></button>
            </div>
          </div>
          <div class="agy-k-stage-grid">
            <div class="agy-k-left-col">
              <button type="button" class="agy-k-art-wrap" data-k-act="vinyl-toggle" aria-label="Toggle spinning vinyl cover">
                <img data-k-art-img="1" alt="" style="display:none;" />
                <div data-k-art-fallback="1" style="width:100%;height:100%;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;">${ICONS.music}</div>
              </button>
              <div style="width:100%;text-align:left;box-sizing:border-box;">
                <div data-k-track="1" style="font-size:21px;font-weight:800;letter-spacing:-0.02em;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
                <div data-k-artist="1" style="font-size:14.5px;font-weight:500;color:rgba(255,255,255,0.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;"></div>
              </div>
              <div class="agy-k-scrubber">
                <input type="range" min="0" max="1000" value="0" class="agy-k-scrub-input" data-k-scrub-range="1" aria-label="Seek track position" />
                <div style="display:flex;justify-content:space-between;font-size:11px;color:rgba(255,255,255,0.62);font-variant-numeric:tabular-nums;">
                  <span data-k-elapsed="1">0:00</span>
                  <span data-k-remain="1">-0:00</span>
                </div>
              </div>
              <div class="agy-k-controls">
                <button type="button" class="agy-k-btn" data-k-act="shuffle" data-k-shuf-btn="1" aria-label="Toggle shuffle">${ICONS.shuffle}</button>
                <button type="button" class="agy-k-btn" data-k-act="prev" aria-label="Previous track">${ICONS.prev}</button>
                <button type="button" class="agy-k-btn agy-k-btn-play" data-k-act="playpause" data-k-play-btn="1" aria-label="Play or pause">${ICONS.play}</button>
                <button type="button" class="agy-k-btn" data-k-act="next" aria-label="Next track">${ICONS.next}</button>
                <button type="button" class="agy-k-btn" data-k-act="repeat" data-k-rep-btn="1" aria-label="Toggle repeat">${ICONS.repeat}</button>
              </div>
              <div style="width:100%;display:flex;align-items:center;gap:10px;box-sizing:border-box;">
                <span style="display:inline-flex;opacity:0.56;">${ICONS.volLow}</span>
                <input type="range" min="0" max="100" value="100" class="agy-k-vol-input" data-k-vol="1" aria-label="Spotify volume" style="flex:1;" />
                <span style="display:inline-flex;opacity:0.56;">${ICONS.volHigh}</span>
              </div>
              <div class="agy-upnext-mini-bar" data-notch-next-wrap="1" style="display:none;width:100%;box-sizing:border-box;">
                <button type="button" data-k-act="queue-drawer-toggle" style="display:flex;align-items:center;gap:6px;flex:1;min-width:0;background:transparent;border:none;color:inherit;padding:0;cursor:pointer;font-size:11.5px;text-align:left;">
                  <span style="display:inline-flex;opacity:0.65;flex-shrink:0;">${ICONS.list}</span>
                  <span data-notch-next-txt="1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span>
                </button>
                <button type="button" class="agy-k-pill" data-k-act="upnext-play-first" data-notch-next-cta="1" style="padding:3px 9px;font-size:10.5px;flex-shrink:0;">Play</button>
              </div>
            </div>
            <div class="agy-k-lyrics-col">
              <div class="agy-k-lyrics-scroll" data-k-lyrics-box="1"></div>
              <button type="button" class="agy-k-pill active agy-k-sync-pill" data-k-act="sync-now">Follow live line</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(stage);
      bindImageErrorFallback(stage);
      applyAmbientOpacity();
      bindInteractiveContainer(stage);
      bindArtTilt(stage);
    }
    applyAmbientOpacity();
    updateContainerInPlace(stage, true);
  }

  function updateContainerInPlace(container, forceLyrics) {
    if (!container) return;
    container.setAttribute('data-lyric-style', state.lyricStyle);
    if (container.id === 'agy-karaoke-stage') {
      container.setAttribute('data-subview', state.subview);
      container.querySelectorAll('[data-k-sv]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-k-sv') === state.subview);
      });
      const pop = container.querySelector('[data-k-display-pop]');
      if (pop) pop.classList.toggle('open', state.displayOpen);
      const dispBtn = container.querySelector('[data-k-display-btn]');
      if (dispBtn) {
        dispBtn.classList.toggle('active', state.displayOpen);
        dispBtn.setAttribute('aria-expanded', state.displayOpen ? 'true' : 'false');
      }
      const qDrawer = container.querySelector('[data-k-queue-drawer]');
      if (qDrawer) qDrawer.classList.toggle('open', state.queueDrawerOpen);
      const qBtn = container.querySelector('[data-k-queue-btn]');
      if (qBtn) {
        qBtn.classList.toggle('active', state.queueDrawerOpen);
        qBtn.setAttribute('aria-expanded', state.queueDrawerOpen ? 'true' : 'false');
      }
    }
    if (container.id === 'agy-karaoke-panel') {
      const showQ = state.panelTab === 'upnext';
      const pLyr = container.querySelector('[data-k-panel-lyrics]');
      const pUp = container.querySelector('[data-k-panel-upnext]');
      const pBtn = container.querySelector('[data-k-panel-tab-btn]');
      if (pLyr) pLyr.style.display = showQ ? 'none' : 'flex';
      if (pUp) pUp.style.display = showQ ? 'flex' : 'none';
      if (pBtn) {
        pBtn.classList.toggle('active', showQ);
        pBtn.setAttribute('aria-expanded', showQ ? 'true' : 'false');
      }
      const pop = container.querySelector('[data-k-display-pop]');
      if (pop) pop.classList.toggle('open', state.displayOpen);
      const dispBtn = container.querySelector('[data-k-display-btn]');
      if (dispBtn) {
        dispBtn.classList.toggle('active', state.displayOpen);
        dispBtn.setAttribute('aria-expanded', state.displayOpen ? 'true' : 'false');
      }
    }

    const artWrap = container.querySelector('.agy-k-art-wrap');
    if (artWrap) {
      artWrap.classList.toggle('paused', !state.playing);
      artWrap.classList.toggle('vinyl', state.vinyl);
      if (container.id === 'agy-karaoke-panel') {
        artWrap.style.borderRadius = state.vinyl ? '50%' : '12px';
      }
    }
    const artImg = container.querySelector('[data-k-art-img]');
    const artFb = container.querySelector('[data-k-art-fallback]');
    if (artImg) {
      applyArtSrc(artImg, artFb, 'flex');
    }

    const trEl = container.querySelector('[data-k-track]');
    if (trEl) trEl.textContent = state.track || 'Nothing playing';
    const arEl = container.querySelector('[data-k-artist]');
    if (arEl) {
      arEl.textContent = state.artist
        ? (state.album && container.id === 'agy-karaoke-stage' ? `${state.artist} · ${state.album}` : state.artist)
        : 'Press / to queue a track';
    }

    const playBtn = container.querySelector('[data-k-play-btn]');
    if (playBtn) playBtn.innerHTML = state.playing ? ICONS.pause : ICONS.play;
    const shufBtn = container.querySelector('[data-k-shuf-btn]');
    if (shufBtn) shufBtn.classList.toggle('active', state.shuffle);
    const repBtn = container.querySelector('[data-k-rep-btn]');
    if (repBtn) repBtn.classList.toggle('active', state.repeat);
    const volInp = container.querySelector('[data-k-vol]');
    if (volInp && document.activeElement !== volInp) {
      volInp.value = String(state.volume);
      volInp.style.background = `linear-gradient(90deg, rgba(255,255,255,0.88) ${state.volume}%, rgba(255,255,255,0.20) ${state.volume}%)`;
    }

    const bgLbl = container.querySelector('[data-k-bg-lbl]');
    if (bgLbl) bgLbl.textContent = bgModeLabel();
    const stLbl = container.querySelector('[data-k-style-lbl]');
    if (stLbl) stLbl.textContent = styleLabelText();
    const vinLbl = container.querySelector('[data-k-vinyl-lbl]');
    if (vinLbl) {
      vinLbl.textContent = state.vinyl ? 'On' : 'Off';
      vinLbl.classList.toggle('active', state.vinyl);
    }
    const awLbl = container.querySelector('[data-k-autowork-lbl]');
    if (awLbl) {
      awLbl.textContent = state.autoWorkKaraoke ? 'On' : 'Off';
      awLbl.classList.toggle('active', state.autoWorkKaraoke);
    }
    const bassLbl = container.querySelector('[data-k-bass-lbl]');
    if (bassLbl) bassLbl.textContent = bassLabelText();
    const bassBtn = container.querySelector('[data-k-bass-btn]');
    if (bassBtn) bassBtn.classList.toggle('active', state.bassMode === 'live' && state.bassLiveActive);
    const bsLbl = container.querySelector('[data-k-bs-lbl]');
    if (bsLbl) bsLbl.textContent = backsoundLabelText();
    const bsBtn = container.querySelector('[data-k-bs-btn]');
    if (bsBtn) bsBtn.classList.toggle('active', state.backsoundMode !== 'off');
    const opPct = Math.round(state.ambientOpacity * 100);
    const opInp = container.querySelector('[data-k-amb-op]');
    if (opInp) {
      if (document.activeElement !== opInp) opInp.value = String(opPct);
      paintOpacitySlider(opInp, opPct);
    }
    const opLbl = container.querySelector('[data-k-amb-op-lbl]');
    if (opLbl) opLbl.textContent = opPct + '%';
    const blurPx = Math.round(state.coverBlur);
    const blurInp = container.querySelector('[data-k-cover-blur]');
    if (blurInp) {
      if (document.activeElement !== blurInp) blurInp.value = String(blurPx);
      paintBlurSlider(blurInp, blurPx);
    }
    const blurLbl = container.querySelector('[data-k-cover-blur-lbl]');
    if (blurLbl) blurLbl.textContent = blurPx + 'px';
    const offLbl = container.querySelector('[data-k-offset-lbl]');
    if (offLbl) offLbl.textContent = `${state.offsetSec > 0 ? '+' : ''}${state.offsetSec.toFixed(1)}s`;

    const lyricsBox = container.querySelector('[data-k-lyrics-box]');
    const lyrKey = `${state.running}|${state.trackKey}|${state.lyricsLoading}|${state.syncedLyrics.length}|${state.plainLyrics.length}`;
    if (lyricsBox && (forceLyrics || state.lastLyricsKey !== lyrKey || !lyricsBox.hasChildNodes())) {
      state.lastLyricsKey = lyrKey;
      state.lastActiveIdx = -2;
      lyricsBox.innerHTML = buildLyricsHtml();
      updatePlaybackFrames(true);
    }
  }

  function updateStageInPlace() {
    updateContainerInPlace(document.getElementById('agy-karaoke-stage'), false);
  }

  function updateAllInPlace() {
    updateNotchInPlace();
    updateBottomSwitchInPlace();
    if (state.layout === 'stage') updateStageInPlace();
    else if (state.layout === 'split') updateContainerInPlace(document.getElementById('agy-karaoke-panel'), false);
  }

  function renderUi(force) {
    if (!state.active) return;
    ensureStyles();
    ensureMeshCanvas();
    mountNotchNook();
    mountBottomSwitch();
    syncOverviewVisibility(force);
    state.meshSleeping = false;

    const core = getCore();
    const shell = typeof core.findActiveShell === 'function' ? core.findActiveShell() : document.querySelector('.agy-shell');
    const allShells = document.querySelectorAll('.agy-shell');
    allShells.forEach((el) => {
      el.classList.toggle('agy-karaoke-split-mode', state.layout === 'split' && el === shell);
      el.classList.toggle('agy-karaoke-minimized', state.layout === 'stage');
    });

    const oldDock = document.getElementById('agy-audio-dock');
    if (oldDock) oldDock.style.display = 'none';

    if (state.layout !== state.lastRenderedShell || force) {
      state.lastRenderedShell = state.layout;
      const existingStage = document.getElementById('agy-karaoke-stage');
      if (state.layout === 'split') {
        if (existingStage) existingStage.classList.remove('agy-stage-visible');
        mountPanel();
      } else if (state.layout === 'stage') {
        document.getElementById('agy-karaoke-panel')?.remove();
        mountStage();
        const stEl = document.getElementById('agy-karaoke-stage');
        if (stEl) {
          requestAnimationFrame(() => {
            if (state.active && state.layout === 'stage') {
              stEl.classList.add('agy-stage-visible');
            }
          });
        }
      } else {
        document.getElementById('agy-karaoke-panel')?.remove();
        if (existingStage) existingStage.classList.remove('agy-stage-visible');
      }
    } else {
      updateAllInPlace();
    }
    updateNotchInPlace();
    updateBottomSwitchInPlace();
  }

  function updatePlaybackFrames(forceScroll) {
    const nowSec = state.scrubPeekActive ? state.scrubPeekSec : currentPlaybackSec();
    const dur = Math.max(0.01, state.duration || 0);
    const ratio = state.duration > 0 ? Math.max(0, Math.min(1, nowSec / dur)) : 0;

    const notchRoot = document.getElementById('agy-notch-root');
    if (notchRoot && (state.playing || state.bassLiveActive)) {
      const b = state.bassEnergy;
      const s = state.bassSurge;
      const p = state.meshPhase * 6;
      const h1 = Math.max(0.22, Math.min(1, 0.28 + b * 0.68 + 0.14 * Math.sin(p)));
      const h2 = Math.max(0.24, Math.min(1, 0.34 + b * 0.56 + s * 0.35));
      const h3 = Math.max(0.22, Math.min(1, 0.26 + b * 0.62 + 0.14 * Math.cos(p * 1.2)));
      notchRoot.querySelectorAll('[data-di-eq]').forEach((eq) => {
        const bars = eq.children;
        if (bars.length >= 3) {
          bars[0].style.transform = `scaleY(${h1.toFixed(2)})`;
          bars[1].style.transform = `scaleY(${h2.toFixed(2)})`;
          bars[2].style.transform = `scaleY(${h3.toFixed(2)})`;
        }
      });
    }

    const pctStr = (ratio * 100).toFixed(1) + '%';
    const elStr = fmtTime(nowSec);
    const remStr = '-' + fmtTime(Math.max(0, state.duration - nowSec));
    [notchRoot, document.getElementById('agy-karaoke-stage'), document.getElementById('agy-karaoke-panel')].forEach((c) => {
      if (!c) return;
      const scrub = c.querySelector('[data-k-scrub-range]');
      if (scrub && scrub.dataset.lastPct !== pctStr) {
        scrub.dataset.lastPct = pctStr;
        if (!state.draggingScrub && document.activeElement !== scrub) {
          scrub.value = String(Math.round(ratio * 1000));
        }
        scrub.style.background = `linear-gradient(90deg, rgba(255,255,255,0.88) ${pctStr}, rgba(255,255,255,0.20) ${pctStr})`;
      }
      const elEl = c.querySelector('[data-k-elapsed]');
      if (elEl && elEl.textContent !== elStr) elEl.textContent = elStr;
      const remEl = c.querySelector('[data-k-remain]');
      if (remEl && remEl.textContent !== remStr) remEl.textContent = remStr;
    });
    if (notchRoot && !state.scrubPeekActive) {
      const rimFill = notchRoot.querySelector('[data-notch-rim-fill]');
      if (rimFill && rimFill.dataset.lastPct !== pctStr) {
        rimFill.dataset.lastPct = pctStr;
        rimFill.style.width = pctStr;
      }
    }

    const container = state.layout === 'stage'
      ? document.getElementById('agy-karaoke-stage')
      : (state.layout === 'split' ? document.getElementById('agy-karaoke-panel') : null);
    if (!container || !state.syncedLyrics.length) return;

    const adjSec = nowSec + state.offsetSec;
    let activeIdx = -1;
    for (let i = 0; i < state.syncedLyrics.length; i++) {
      if (adjSec >= state.syncedLyrics[i].t) activeIdx = i;
      else break;
    }

    const introDots = container.querySelector('[data-k-dots="intro"]');
    if (introDots) {
      introDots.style.display = (state.playing && activeIdx === -1 && adjSec < state.syncedLyrics[0].t) ? 'inline-flex' : 'none';
    }

    const lines = container.querySelectorAll('.agy-k-line');
    const scroller = container.querySelector('.agy-k-lyrics-scroll');
    if (activeIdx !== state.lastActiveIdx || forceScroll) {
      state.lastActiveIdx = activeIdx;
      const activeBtn = activeIdx >= 0 ? lines[activeIdx] : null;
      const syncPill = container.querySelector('.agy-k-sync-pill');
      const targetTop = (activeBtn && scroller && (forceScroll || Date.now() > state.manualScrollUntil))
        ? Math.max(0, Math.round(activeBtn.offsetTop - (scroller.clientHeight * 0.36)))
        : null;

      lines.forEach((btn, idx) => {
        btn.classList.remove('active', 'near', 'past');
        if (idx === activeIdx) btn.classList.add('active');
        else if (idx < activeIdx) btn.classList.add('past');
        else if (idx <= activeIdx + 2) btn.classList.add('near');
      });
      container.querySelectorAll('.agy-k-dots[data-k-dots]').forEach((d) => {
        const key = d.getAttribute('data-k-dots');
        if (key === 'intro') return;
        const afterIdx = parseInt(key, 10);
        if (afterIdx === activeIdx && afterIdx + 1 < state.syncedLyrics.length) {
          const gapStart = state.syncedLyrics[afterIdx].t + 2.8;
          const gapEnd = state.syncedLyrics[afterIdx + 1].t - 0.5;
          d.style.display = (adjSec >= gapStart && adjSec < gapEnd) ? 'inline-flex' : 'none';
        } else {
          d.style.display = 'none';
        }
      });

      if (targetTop !== null) {
        if (syncPill) syncPill.classList.remove('visible');
        if (forceScroll) {
          scroller.scrollTop = targetTop;
          state.scrollTargetTop = null;
        } else {
          state.scrollTargetTop = targetTop;
        }
      }
    }

    if (scroller && state.scrollTargetTop !== null && Date.now() > state.manualScrollUntil) {
      const diff = state.scrollTargetTop - scroller.scrollTop;
      if (Math.abs(diff) < 1.0) {
        scroller.scrollTop = state.scrollTargetTop;
        state.scrollTargetTop = null;
      } else {
        scroller.scrollTop += diff * 0.14;
      }
    }

    if (activeIdx >= 0 && lines[activeIdx]) {
      const activeLine = lines[activeIdx];
      const startT = state.syncedLyrics[activeIdx].t;
      const endT = (activeIdx + 1 < state.syncedLyrics.length)
        ? Math.min(state.syncedLyrics[activeIdx + 1].t, startT + 7.0)
        : Math.min(state.duration || (startT + 4.5), startT + 5.0);
      const span = Math.max(0.4, endT - startT);
      const ratioLine = Math.max(0, Math.min(0.999, (adjSec - startT) / span));
      const words = activeLine.querySelectorAll('.agy-k-w');
      if (words.length) {
        let wIdx = words.length - 1;
        let prevEnd = 0;
        let curStart = 0;
        let curEnd = 1;
        for (let wi = 0; wi < words.length; wi++) {
          const endFrac = parseFloat(words[wi].getAttribute('data-w-end') || '1');
          if (ratioLine < endFrac) {
            wIdx = wi;
            curStart = prevEnd;
            curEnd = endFrac;
            break;
          }
          prevEnd = endFrac;
          curStart = prevEnd;
          curEnd = 1;
        }
        const wordSpan = Math.max(0.01, curEnd - curStart);
        const wordPct = Math.max(0, Math.min(100, ((ratioLine - curStart) / wordSpan) * 100));
        const wordChanged = activeLine.dataset.lastWordIdx !== String(wIdx);
        if (wordChanged) {
          activeLine.dataset.lastWordIdx = String(wIdx);
          for (let wi = 0; wi < words.length; wi++) {
            const isDone = wi < wIdx;
            const isNow = wi === wIdx;
            words[wi].classList.toggle('done', isDone);
            words[wi].classList.toggle('now', isNow);
            words[wi].classList.toggle('next-w', wi === wIdx + 1);
            if (isDone) words[wi].style.setProperty('--w-p', '100%');
            else if (!isNow) words[wi].style.setProperty('--w-p', '0%');
          }
        }
        if (words[wIdx]) {
          words[wIdx].style.setProperty('--w-p', `${wordPct.toFixed(1)}%`);
        }
      }
    }
  }

  function autoTimePlainLyrics(plain, durSec) {
    const lines = String(plain || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return [];
    const total = (Number.isFinite(durSec) && durSec > 10) ? durSec : Math.max(90, lines.length * 3.5);
    const padStart = Math.min(4, total * 0.04);
    const padEnd = Math.min(6, total * 0.06);
    const span = Math.max(10, total - padStart - padEnd);
    const step = span / lines.length;
    return lines.map((text, idx) => ({ t: Number((padStart + idx * step).toFixed(2)), text }));
  }

  async function fetchLyricsForCurrentTrack(key, track, artist) {
    if (state.lyricsCache[key]) {
      state.syncedLyrics = state.lyricsCache[key].synced;
      state.plainLyrics = state.lyricsCache[key].plain;
      state.lyricsLoading = false;
      updateAllInPlace();
      return;
    }
    const base = mediaBase();
    if (!base) return;
    state.lyricsLoading = true;
    state.syncedLyrics = [];
    state.plainLyrics = '';
    updateAllInPlace();
    try {
      const res = await fetch(`${base}/spotify_lyrics?track=${encodeURIComponent(track)}&artist=${encodeURIComponent(artist)}`, { cache: 'no-store' });
      const data = await res.json();
      const plain = String((data && data.plainLyrics) || '').trim();
      let parsedSynced = parseLrc(data && data.syncedLyrics);
      const syncedDur = Number((data && data.syncedDuration) || 0);
      if (parsedSynced.length && syncedDur > 10 && state.duration > 10) {
        const ratio = state.duration / syncedDur;
        if (Math.abs(ratio - 1) >= 0.03 && ratio >= 0.65 && ratio <= 1.65) {
          parsedSynced = parsedSynced.map((ln) => ({ t: Number((ln.t * ratio).toFixed(2)), text: ln.text }));
        }
      }
      const entry = {
        synced: parsedSynced.length ? parsedSynced : autoTimePlainLyrics(plain, state.duration),
        plain
      };
      const lyrKeys = Object.keys(state.lyricsCache);
      if (lyrKeys.length >= 24) delete state.lyricsCache[lyrKeys[0]];
      state.lyricsCache[key] = entry;
      if (state.trackKey === key) {
        state.syncedLyrics = entry.synced;
        state.plainLyrics = entry.plain;
        state.lyricsLoading = false;
        updateAllInPlace();
      }
    } catch (e) {
      if (state.trackKey === key) {
        state.lyricsLoading = false;
        updateAllInPlace();
      }
    }
  }

  async function pollSpotify() {
    if (!state.active || document.hidden) return;
    detectAntigravityAgentStatus();
    if (state.hideOverview) syncOverviewVisibility(false);
    const nowTick = Date.now();
    if (!state.lastLayoutCheck || (nowTick - state.lastLayoutCheck) >= 4000) {
      state.lastLayoutCheck = nowTick;
      syncNotchPlacement();
      syncBottomSwitchPlacement();
    }
    const base = mediaBase();
    if (!base) return;
    try {
      const res = await fetch(`${base}/spotify_now`, { cache: 'no-store' });
      const data = await res.json();
      const prevPlaying = state.playing;
      const prevRunning = state.running;
      state.running = Boolean(data && data.running);
      state.playing = Boolean(data && data.playing);
      if (!state.draggingScrub) {
        const newPos = Number(data && data.position) || 0;
        const incomingKey = `${(data && data.artist) || ''}::${(data && data.track) || ''}`;
        if (state.playing && prevPlaying && state.trackKey && incomingKey === state.trackKey && state.fetchedAt > 0) {
          const predPos = currentPlaybackSec();
          const drift = newPos - predPos;
          state.position = Math.abs(drift) < 0.85 ? Math.max(0, predPos + drift * 0.35) : newPos;
        } else {
          state.position = newPos;
        }
      }
      state.duration = Number(data && data.duration) || 0;
      state.volume = Number.isFinite(Number(data && data.volume)) ? Number(data.volume) : state.volume;
      state.shuffle = Boolean(data && data.shuffle);
      state.repeat = Boolean(data && data.repeat);
      state.fetchedAt = Date.now();

      if (state.running && data.track) {
        const bgAudio = window.__AGY_BG_AUDIO__;
        if (bgAudio && !bgAudio.paused) {
          try { bgAudio.pause(); } catch (e) {}
        }
        const key = `${data.artist || ''}::${data.track}`;
        const artUrl = String(data.artwork || '').trim();
        const proxy = artUrl ? `${base}/spotify_artwork?url=${encodeURIComponent(artUrl)}` : '';
        if (proxy && (proxy !== state.artworkProxy || proxy !== state.lastArtworkForPalette)) {
          state.artwork = artUrl;
          state.artworkProxy = proxy;
          extractPaletteFromArtwork(proxy);
        }
        if (state.trackKey !== key) {
          state.trackKey = key;
          state.track = data.track;
          state.artist = data.artist || '';
          state.album = data.album || '';
          const savedOff = Number(state.trackOffsets && state.trackOffsets[key]);
          state.offsetSec = Number.isFinite(savedOff) ? Math.max(-15, Math.min(15, savedOff)) : 0;
          state.manualScrollUntil = 0;
          state.autoAdvanceKey = '';
          fetchLyricsForCurrentTrack(key, state.track, state.artist);
          fetchUpNextForCurrentTrack(key, state.track, state.artist, state.album);
        } else {
          if (state.poolMode && state.playing && state.duration > 10 && state.position >= (state.duration - 1.7) && state.queue.length > 0 && state.autoAdvanceKey !== key && (Date.now() - state.lastAdvanceAt) > 4500) {
            state.autoAdvanceKey = key;
            playNextFromQueueOrSpotify(false);
          }
          if (prevPlaying !== state.playing || prevRunning !== state.running) {
            syncBacksound();
            updateAllInPlace();
          }
        }
      } else if (prevRunning !== state.running) {
        state.trackKey = '';
        state.track = '';
        state.artist = '';
        state.album = '';
        state.syncedLyrics = [];
        state.plainLyrics = '';
        updateAllInPlace();
      }
    } catch (e) {}
  }

  function loopFrame(nowMs) {
    if (!state.active) return;
    state.rafId = requestAnimationFrame(loopFrame);
    if (document.hidden) return;
    const reduced = Boolean(state.reducedMotion);
    const isAlbumBlur = state.bgMode === 'album-blur';
    const palTransitioning = !isAlbumBlur && ((nowMs - state.paletteStart) < 3100 || Boolean(state.blurredArtPrevA));
    const frameInterval = isAlbumBlur ? 250 : (palTransitioning ? 24 : 33);
    const didTick24 = (nowMs - state.lastMeshFrame) >= frameInterval;
    if (didTick24) {
      const dt = state.lastPhaseMs > 0 ? Math.min(0.12, (nowMs - state.lastPhaseMs) / 1000) : 0.033;
      state.lastPhaseMs = nowMs;
      state.lastMeshFrame = nowMs;

      if (isAlbumBlur) {
        ensureAlbumBlurCanvas();
        syncAlbumBlurGpuLayers(false);
      } else {
        const bass = sampleBassEnergy(nowMs);
        const shouldAnimate = !reduced && (state.playing || state.bassLiveActive || bass > 0.008 || palTransitioning);

        if (shouldAnimate || !state.meshSleeping) {
          if (!reduced && (state.playing || state.bassLiveActive)) {
            const speed = state.layout === 'stage'
              ? (0.95 + bass * 1.15 + state.bassSurge * 0.75)
              : (0.72 + bass * 0.85 + state.bassSurge * 0.45);
            state.meshPhase += dt * speed;
          }
          drawMeshToCanvas(document.getElementById('agy-spotify-mesh-canvas'), nowMs);
          state.meshSleeping = !shouldAnimate;
        }
      }
    }
    if (state.layout === 'stage' || state.layout === 'split') {
      if (state.playing || state.scrubPeekActive || state.draggingScrub || state.scrollTargetTop !== null) {
        updatePlaybackFrames(false);
      }
    } else if (didTick24 && (state.playing || state.bassLiveActive || state.scrubPeekActive || state.draggingScrub)) {
      if (!state.lastChatPlaybackFrame || (nowMs - state.lastChatPlaybackFrame) >= 100) {
        state.lastChatPlaybackFrame = nowMs;
        updatePlaybackFrames(false);
      }
    }
    if (didTick24 && (state.layout === 'chat' || state.layout === 'split')) {
      updateGreetingVisualizer(nowMs, reduced);
    }
  }

  function findGreetingLogo(greetingEl) {
    if (!greetingEl) return null;
    let cur = greetingEl.parentElement;
    for (let depth = 0; depth < 4 && cur; depth++) {
      const nodes = cur.querySelectorAll('svg, img');
      for (let i = 0; i < nodes.length; i++) {
        const s = nodes[i];
        if (s.closest('#agy-greeting-wave, button, .surface-composer')) continue;
        const r = s.getBoundingClientRect();
        if (r.width >= 24 && r.height >= 24 && r.width <= 200) return s;
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function updateGreetingVisualizer(nowMs, reduced) {
    const greeting = document.querySelector('[data-agy-greeting]');
    if (!greeting) {
      if (document.body.dataset.agyWaveLive) delete document.body.dataset.agyWaveLive;
      return;
    }
    let wave = document.getElementById('agy-greeting-wave');
    if (!wave || wave.parentElement !== greeting.parentElement) {
      if (wave) wave.remove();
      wave = document.createElement('div');
      wave.id = 'agy-greeting-wave';
      wave.className = 'idle';
      wave.setAttribute('aria-hidden', 'true');
      let barsHtml = '';
      for (let i = 0; i < 24; i++) barsHtml += '<span></span>';
      wave.innerHTML = barsHtml;
      greeting.parentElement.insertBefore(wave, greeting);
    }
    if (document.body.dataset.agyWaveLive !== '1') {
      document.body.dataset.agyWaveLive = '1';
    }
    const logo = findGreetingLogo(greeting);
    if (logo && !logo.classList.contains('agy-greeting-logo-reactive')) {
      logo.classList.add('agy-greeting-logo-reactive');
    }
    const active = !reduced && (state.playing || state.bassLiveActive);
    if (!active) {
      if (!state.greetingWaveIdle) {
        wave.classList.remove('live');
        wave.classList.add('idle');
        if (logo) logo.classList.add('idle');
        state.greetingWaveIdle = true;
      }
      return;
    }
    if ((nowMs - (state.lastWaveFrame || 0)) < 24) return;
    state.lastWaveFrame = nowMs;
    state.greetingWaveIdle = false;
    wave.classList.add('live');
    wave.classList.remove('idle');
    const bass = sampleBassEnergy(nowMs);
    const surge = state.bassSurge || 0;
    if (logo) {
      logo.classList.remove('idle');
      const sc = (1 + bass * 0.085 + surge * 0.045).toFixed(4);
      const glowPx = Math.round(6 + bass * 18 + surge * 10);
      logo.style.transform = `scale3d(${sc}, ${sc}, 1)`;
      logo.style.filter = `drop-shadow(0 0 ${glowPx}px var(--agy-sp-glow, rgba(56, 189, 248, 0.55)))`;
    }
    const bars = wave.children;
    const t = nowMs * 0.0055;
    const useFft = state.bassMode === 'live' && state.bassLiveActive && state.bassFreqBuf;
    for (let i = 0; i < bars.length; i++) {
      const norm = Math.abs((i - 11.5) / 11.5);
      const env = 1 - norm * norm * 0.62;
      let amp = 0.14;
      if (useFft) {
        const bin = Math.min(state.bassFreqBuf.length - 1, 1 + Math.floor(norm * 24));
        amp = 0.14 + (state.bassFreqBuf[bin] / 255) * 0.86 * env;
      } else {
        const w1 = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 0.55);
        const w2 = 0.5 + 0.5 * Math.cos(t * 2.3 - i * 0.85);
        amp = 0.14 + (bass * 0.68 + surge * 0.24) * (0.38 + 0.62 * (w1 * 0.6 + w2 * 0.4)) * env;
      }
      bars[i].style.transform = `scaleY(${Math.min(1, Math.max(0.14, amp)).toFixed(3)})`;
    }
  }

  function bindHotkeys() {
    if (state.keyAc) {
      try { state.keyAc.abort(); } catch (e) {}
    }
    state.keyAc = new AbortController();
    const scheduleLayoutSync = () => {
      if (!state.active) return;
      clearTimeout(state.layoutSyncTimer);
      state.layoutSyncTimer = setTimeout(() => {
        if (!state.active) return;
        syncNotchPlacement();
        syncBottomSwitchPlacement();
      }, 180);
    };
    window.addEventListener('resize', scheduleLayoutSync, { passive: true, signal: state.keyAc.signal });
    document.addEventListener('pointerup', (e) => {
      if (!state.active) return;
      if (e.target && e.target.closest && e.target.closest('#agy-notch-root, #agy-karaoke-panel, #agy-karaoke-stage, #agy-k-search-sheet, #agy-bottom-switch')) return;
      if (state.displayOpen && state.layout === 'split') {
        state.displayOpen = false;
        updateAllInPlace();
      }
      scheduleLayoutSync();
    }, { passive: true, signal: state.keyAc.signal });
    document.addEventListener('keydown', (e) => {
      if (!state.active) return;
      if (e.key === 'Escape') {
        if (state.searchOpen) {
          e.preventDefault();
          state.searchOpen = false;
          renderSearchSheet();
          return;
        }
        if (state.displayOpen && state.layout === 'split') {
          e.preventDefault();
          state.displayOpen = false;
          updateAllInPlace();
          return;
        }
        if (state.islandExpanded) {
          e.preventDefault();
          state.islandExpanded = false;
          updateNotchInPlace();
          return;
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && String(e.key || '').toLowerCase() === 'k') {
        e.preventDefault();
        setLayout(state.layout === 'stage' ? 'ambient' : 'stage');
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && String(e.key || '').toLowerCase() === 'n') {
        e.preventDefault();
        if (!state.islandExpanded) {
          state.notchTab = state.agentState === 'running' ? 'progress' : 'nook';
        }
        state.islandExpanded = !state.islandExpanded;
        updateNotchInPlace();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && String(e.key || '').toLowerCase() === 's') {
        e.preventDefault();
        state.displayOpen = false;
        state.islandExpanded = false;
        state.searchOpen = !state.searchOpen;
        updateAllInPlace();
        renderSearchSheet();
        return;
      }
      if (state.layout !== 'stage') return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (state.displayOpen || state.queueDrawerOpen) {
          state.displayOpen = false;
          state.queueDrawerOpen = false;
          updateStageInPlace();
        } else {
          setLayout('ambient');
        }
      } else if (String(e.key || '').toLowerCase() === 'q') {
        e.preventDefault();
        state.displayOpen = false;
        state.queueDrawerOpen = !state.queueDrawerOpen;
        updateStageInPlace();
        updateUpNextViews();
      } else if (e.key === '/') {
        e.preventDefault();
        state.searchOpen = true;
        renderSearchSheet();
      } else if (e.code === 'Space') {
        e.preventDefault();
        state.playing = !state.playing;
        sendSpotifyCmd('action=playpause');
        updateAllInPlace();
      } else if (e.key === 'ArrowRight' && e.shiftKey) {
        e.preventDefault();
        playNextFromQueueOrSpotify(false);
      } else if (e.key === 'ArrowLeft' && e.shiftKey) {
        e.preventDefault();
        playPrevFromPoolOrSpotify();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const t = Math.min(state.duration || 9999, currentPlaybackSec() + 5);
        state.position = t;
        state.fetchedAt = Date.now();
        sendSpotifyCmd(`action=seek&pos=${t.toFixed(2)}`);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const t = Math.max(0, currentPlaybackSec() - 5);
        state.position = t;
        state.fetchedAt = Date.now();
        sendSpotifyCmd(`action=seek&pos=${t.toFixed(2)}`);
      } else if (String(e.key || '').toLowerCase() === 'v') {
        state.vinyl = !state.vinyl;
        savePrefs();
        updateAllInPlace();
      } else if (String(e.key || '').toLowerCase() === 'b') {
        const order = ['glow', 'aurora', 'blur-cover', 'prism', 'obsidian'];
        state.bgMode = order[(order.indexOf(state.bgMode) + 1) % order.length];
        savePrefs();
        updateAllInPlace();
      } else if (String(e.key || '').toLowerCase() === 'f') {
        const order = ['sing', 'pure', 'focus', 'artwork'];
        state.subview = order[(order.indexOf(state.subview) + 1) % order.length];
        savePrefs();
        updateStageInPlace();
      }
    }, { signal: state.keyAc.signal });
  }

  function setLayout(next) {
    if (next !== 'ambient' && next !== 'split' && next !== 'stage') return;
    state.displayOpen = false;
    state.queueDrawerOpen = false;
    state.layout = next;
    savePrefs();
    renderUi(true);
    requestAnimationFrame(() => {
      if (!state.active) return;
      syncNotchPlacement();
      syncBottomSwitchPlacement();
    });
    clearTimeout(state.layoutSyncTimer);
    state.layoutSyncTimer = setTimeout(() => {
      if (!state.active) return;
      syncNotchPlacement();
      syncBottomSwitchPlacement();
    }, 460);
  }

  function sync() {
    if (!state.active) {
      loadPrefs();
      state.active = true;
      state.reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      state.meshSleeping = false;
      applyAccentCssVars(state.paletteCur);
      bindHotkeys();
      if (state.bassMode === 'live' && navigator.permissions && typeof navigator.permissions.query === 'function') {
        navigator.permissions.query({ name: 'microphone' }).then((res) => {
          if (res && res.state === 'granted' && state.active && state.bassMode === 'live') {
            startLiveBass();
          } else if (state.bassMode === 'live') {
            state.bassMode = 'beat';
            updateAllInPlace();
          }
        }).catch(() => {
          state.bassMode = 'beat';
          updateAllInPlace();
        });
      } else if (state.bassMode === 'live') {
        state.bassMode = 'beat';
      }
      if (state.pollTimer) clearInterval(state.pollTimer);
      pollSpotify();
      state.pollTimer = setInterval(pollSpotify, 1400);
      if (state.rafId) cancelAnimationFrame(state.rafId);
      state.rafId = requestAnimationFrame(loopFrame);
    }
    renderUi(false);
  }

  function teardown() {
    state.active = false;
    state.searchOpen = false;
    state.displayOpen = false;
    state.queueDrawerOpen = false;
    state.islandExpanded = false;
    state.notchDragging = false;
    state.scrubPeekActive = false;
    state.lastRenderedShell = '';
    state.lastLyricsKey = '';
    clearTimeout(state.scrubPeekTimer);
    clearTimeout(state.scrubSeekTimer);
    clearTimeout(state.notchTapTimer);
    state.notchTapTimer = 0;
    clearTimeout(state.layoutSyncTimer);
    stopLiveBass();
    stopBacksound();
    if (state.blurredArtCanvasA) {
      state.blurredArtCanvasA.width = 0;
      state.blurredArtCanvasA.height = 0;
      state.blurredArtCanvasA = null;
    }
    if (state.blurredArtCanvasB) {
      state.blurredArtCanvasB.width = 0;
      state.blurredArtCanvasB.height = 0;
      state.blurredArtCanvasB = null;
    }
    if (state.blurredArtPrevA) {
      state.blurredArtPrevA.width = 0;
      state.blurredArtPrevA.height = 0;
      state.blurredArtPrevA = null;
    }
    if (state.blurredArtPrevB) {
      state.blurredArtPrevB.width = 0;
      state.blurredArtPrevB.height = 0;
      state.blurredArtPrevB = null;
    }
    if (state.albumBlurCanvas) {
      state.albumBlurCanvas.width = 0;
      state.albumBlurCanvas.height = 0;
      state.albumBlurCanvas = null;
    }
    if (state.albumBlurPrev) {
      state.albumBlurPrev.width = 0;
      state.albumBlurPrev.height = 0;
      state.albumBlurPrev = null;
    }
    state.albumBlurKey = '';
    state.blurredArtSrc = '';
    state.artworkImg = null;
    state.artworkImgSrc = '';
    state.lyricsCache = {};
    state.upNextCache = {};
    state.lastAgentSig = '';
    state.lastLayoutCheck = 0;
    document.documentElement?.removeAttribute('data-agy-sp-bright');
    if (state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
    }
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    if (state.keyAc) {
      try { state.keyAc.abort(); } catch (e) {}
      state.keyAc = null;
    }
    state.overviewEl = null;
    document.querySelectorAll('[data-agy-ov-hidden="1"]').forEach((el) => {
      el.style.removeProperty('display');
      delete el.dataset.agyOvHidden;
    });
    document.getElementById('agy-spotify-mesh-canvas')?.remove();
    document.getElementById('agy-album-blur-bg')?.remove();
    document.getElementById('agy-greeting-wave')?.remove();
    delete document.body.dataset.agyWaveLive;
    document.querySelectorAll('.agy-greeting-logo-reactive').forEach((el) => {
      el.classList.remove('agy-greeting-logo-reactive', 'idle');
      el.style.transform = '';
      el.style.filter = '';
    });
    document.getElementById('agy-notch-root')?.remove();
    document.getElementById('agy-dynamic-island')?.remove();
    document.getElementById('agy-island-backdrop')?.remove();
    document.getElementById('agy-bottom-switch')?.remove();
    document.getElementById('agy-karaoke-panel')?.remove();
    document.getElementById('agy-karaoke-stage')?.remove();
    document.getElementById('agy-k-search-backdrop')?.remove();
    document.getElementById('agy-k-search-sheet')?.remove();
    document.getElementById('agy-karaoke-styles')?.remove();
    document.querySelectorAll('.agy-karaoke-split-mode, .agy-karaoke-minimized').forEach((el) => {
      el.classList.remove('agy-karaoke-split-mode', 'agy-karaoke-minimized');
    });
    document.querySelectorAll('.surface-composer[data-agy-pill-clear="1"]').forEach((c) => {
      delete c.dataset.agyPillClear;
    });
    const oldDock = document.getElementById('agy-audio-dock');
    if (oldDock) oldDock.style.display = 'flex';
  }

  window.__AGY_KARAOKE__ = {
    sync,
    teardown,
    setLayout,
    getLayout: () => state.layout
  };
  window.__AGY_LAZY_KARAOKE__ = sync;
})();
