(() => {
  if (window.__badreelsextensionLoaded) return;
  window.__badreelsextensionLoaded = true;

  const DEFAULTS = {
    next: 5,
    previous: 4,
    like: 0,
    pause: 1,
    share: 2,
    selectPerson: 0,
    confirmSend: 3
  };
  const ALLOWED_ACTIONS = [
    'next',
    'previous',
    'like',
    'pause',
    'share',
    'selectPerson',
    'confirmSend'
  ];
  const I18N = {
    'en-US': {
      actions: {
        next: 'Next video',
        previous: 'Previous video',
        like: 'Like',
        pause: 'Pause / play',
        share: 'Send Reels',
        selectPerson: 'Select person',
        confirmSend: 'Confirm send'
      },
      closeModal: 'Close window',
      moveCursor: 'Move cursor'
    },
    'pt-BR': {
      actions: {
        next: 'Próximo vídeo',
        previous: 'Vídeo anterior',
        like: 'Curtir',
        pause: 'Pausar / reproduzir',
        share: 'Enviar Reels',
        selectPerson: 'Marcar pessoa',
        confirmSend: 'Confirmar envio'
      },
      closeModal: 'Fechar janela',
      moveCursor: 'Mover cursor'
    },
    'es-ES': {
      actions: {
        next: 'Siguiente video',
        previous: 'Video anterior',
        like: 'Me gusta',
        pause: 'Pausar / reproducir',
        share: 'Enviar Reels',
        selectPerson: 'Seleccionar persona',
        confirmSend: 'Confirmar envío'
      },
      closeModal: 'Cerrar ventana',
      moveCursor: 'Mover cursor'
    },
    'zh-CN': {
      actions: {
        next: '下一个视频',
        previous: '上一个视频',
        like: '点赞',
        pause: '暂停 / 播放',
        share: '发送 Reels',
        selectPerson: '选择联系人',
        confirmSend: '确认发送'
      },
      closeModal: '关闭窗口',
      moveCursor: '移动光标'
    },
    'ja-JP': {
      actions: {
        next: '次の動画',
        previous: '前の動画',
        like: 'いいね',
        pause: '一時停止 / 再生',
        share: 'Reelsを送信',
        selectPerson: '相手を選択',
        confirmSend: '送信を確定'
      },
      closeModal: 'ウィンドウを閉じる',
      moveCursor: 'カーソル移動'
    }
  };
  const BUTTON_LAYOUTS = {
    xbox: [
      'A', 'B', 'X', 'Y',
      'LB', 'RB', 'LT', 'RT',
      'SH', 'OP', 'L3', 'R3',
      '↑', '↓', '←', '→', '⌂'
    ],
    playstation: [
      '✕', '○', '□', '△',
      'L1', 'R1', 'L2', 'R2',
      'SH', 'OP', 'L3', 'R3',
      '↑', '↓', '←', '→', 'PS'
    ],
    nintendo: [
      'B', 'A', 'Y', 'X',
      'L', 'R', 'ZL', 'ZR',
      '-', '+', 'L3', 'R3',
      '↑', '↓', '←', '→', '⌂'
    ]
  };

  function detectControllerLayout(controllerId) {
    const id = String(controllerId || '').toLowerCase();
    if (!id) return 'xbox';
    if (/(054c|sony|playstation|dualshock|dualsense|ps3|ps4|ps5)/i.test(id)) {
      return 'playstation';
    }
    if (/(057e|nintendo|switch|pro controller|joy-con|joycon)/i.test(id)) {
      return 'nintendo';
    }
    return 'xbox';
  }

  const VIEWPORT_MARGIN = 16;
  const RIGHT_OFFSET = 22;
  const HUD_GAP = 10;
  const BTN_B_INDEX = 1;

  let currentLang = 'en-US';
  let controllerTypeOverride = 'auto';
  let mapping = { ...DEFAULTS };
  const previousButtons = new Map();
  let observedControllerId = '';
  let observedConnected = false;
  let lastActionAt = 0;
  const cooldown = 220;

  let selectedRecipientIndex = 0;
  let lastDpadMoveAt = 0;
  let lastDpadDir = null;
  const dpadInitialDelayMs = 280;
  const dpadRepeatMs = 140;

  let primaryListEl = null;
  let secondaryListEl = null;

  function getStrings() {
    return I18N[currentLang] || I18N['en-US'];
  }

  function isReelsContext() {
    const host = location.hostname.toLowerCase();
    const path = location.pathname;
    return host === 'www.instagram.com' && (path === '/reels' || path.startsWith('/reels/'));
  }

  function getResolvedLayout() {
    if (controllerTypeOverride && BUTTON_LAYOUTS[controllerTypeOverride]) {
      return controllerTypeOverride;
    }
    return detectControllerLayout(observedControllerId);
  }

  function getActiveButtonLabels() {
    const layout = getResolvedLayout();
    return BUTTON_LAYOUTS[layout] || BUTTON_LAYOUTS.xbox;
  }

  function formatMonoButton(index) {
    const idx = Number(index);
    if (idx < 0 || Number.isNaN(idx)) return '—';
    const labels = getActiveButtonLabels();
    return labels[idx] || String(idx);
  }

  function createListBox(id, extraStyle = '') {
    const el = document.createElement('div');
    el.id = id;
    el.style.cssText = [
      'position: fixed',
      'z-index: 2147483647',
      'pointer-events: none',
      'padding: 6px 8px',
      'border-radius: 4px',
      'background: rgba(20, 20, 22, 0.85)',
      'border: 1px solid rgba(255, 255, 255, 0.16)',
      'color: #e4e4e7',
      'font: 400 11px/1.35 system-ui, -apple-system, sans-serif',
      'display: flex',
      'flex-direction: column',
      'gap: 2px',
      'max-width: calc(100vw - 32px)',
      'max-height: calc(100vh - 32px)',
      'overflow: hidden',
      extraStyle
    ].join(';');
    (document.body || document.documentElement).appendChild(el);
    return el;
  }

  function makeActionLine(idxText, labelText, muted = false) {
    const line = document.createElement('div');
    line.style.cssText = `display: flex; align-items: center; gap: 6px; white-space: nowrap; color: ${muted ? '#a1a1aa' : '#e4e4e7'};`;

    const icon = document.createElement('span');
    icon.textContent = idxText;
    icon.style.cssText = [
      'display: inline-block',
      'min-width: 18px',
      'text-align: center',
      'color: #d4d4d8',
      'border: 1px solid rgba(255, 255, 255, 0.28)',
      'border-radius: 3px',
      'padding: 0 3px',
      'font-size: 10px'
    ].join(';');

    const label = document.createElement('span');
    label.textContent = labelText;

    line.append(icon, label);
    return line;
  }

  function removeHuds() {
    if (primaryListEl && primaryListEl.isConnected) primaryListEl.remove();
    if (secondaryListEl && secondaryListEl.isConnected) secondaryListEl.remove();
    primaryListEl = null;
    secondaryListEl = null;
  }

  function layoutTopRightHierarchy(hasSecondary) {
    if (!primaryListEl || !primaryListEl.isConnected) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    primaryListEl.style.left = 'auto';
    primaryListEl.style.right = 'auto';
    primaryListEl.style.top = `${VIEWPORT_MARGIN}px`;
    primaryListEl.style.transform = 'none';

    const primaryRect = primaryListEl.getBoundingClientRect();
    const primaryWidth = Math.max(80, primaryRect.width);
    const primaryHeight = Math.max(24, primaryRect.height);

    const primaryLeft = Math.max(VIEWPORT_MARGIN, vw - RIGHT_OFFSET - primaryWidth);
    const primaryTop = VIEWPORT_MARGIN;

    primaryListEl.style.left = `${primaryLeft}px`;
    primaryListEl.style.top = `${primaryTop}px`;

    if (!hasSecondary || !secondaryListEl || !secondaryListEl.isConnected) {
      return;
    }

    secondaryListEl.style.left = 'auto';
    secondaryListEl.style.right = 'auto';
    secondaryListEl.style.top = '0px';
    secondaryListEl.style.transform = 'none';

    const secondaryRect = secondaryListEl.getBoundingClientRect();
    const secondaryWidth = Math.max(80, secondaryRect.width);
    const secondaryHeight = Math.max(24, secondaryRect.height);

    const secondaryLeft = Math.max(VIEWPORT_MARGIN, vw - RIGHT_OFFSET - secondaryWidth);
    const desiredSecondaryTop = primaryTop + primaryHeight + HUD_GAP;
    const maxSecondaryTop = Math.max(VIEWPORT_MARGIN, vh - VIEWPORT_MARGIN - secondaryHeight);
    const secondaryTop = Math.min(maxSecondaryTop, desiredSecondaryTop);

    secondaryListEl.style.left = `${secondaryLeft}px`;
    secondaryListEl.style.top = `${secondaryTop}px`;
  }

  function renderHud() {
    if (!isReelsContext()) {
      removeHuds();
      return;
    }

    const strings = getStrings();

    if (!primaryListEl || !primaryListEl.isConnected) {
      primaryListEl = createListBox('badreels-primary-list');
    }

    primaryListEl.innerHTML = '';
    const primaryActions = ['next', 'previous', 'like', 'pause', 'share'];
    for (const action of primaryActions) {
      const idx = mapping[action];
      if (idx == null || Number(idx) < 0) continue;
      primaryListEl.append(makeActionLine(formatMonoButton(idx), strings.actions[action]));
    }

    const shareModal = findShareModal();
    if (shareModal) {
      if (!secondaryListEl || !secondaryListEl.isConnected) {
        secondaryListEl = createListBox('badreels-secondary-list');
      }
      secondaryListEl.innerHTML = '';
      const secondaryActions = ['selectPerson', 'confirmSend'];
      for (const action of secondaryActions) {
        const idx = mapping[action];
        if (idx == null || Number(idx) < 0) continue;
        secondaryListEl.append(makeActionLine(formatMonoButton(idx), strings.actions[action]));
      }
      secondaryListEl.append(makeActionLine(formatMonoButton(BTN_B_INDEX), strings.closeModal, true));
      secondaryListEl.append(makeActionLine('↑↓←→', strings.moveCursor, true));
      layoutTopRightHierarchy(true);
    } else {
      if (secondaryListEl && secondaryListEl.isConnected) {
        secondaryListEl.remove();
        secondaryListEl = null;
      }
      layoutTopRightHierarchy(false);
    }
  }

  function sanitizeMapping(saved) {
    const clean = { ...DEFAULTS };
    if (!saved || typeof saved !== 'object') return clean;
    for (const key of ALLOWED_ACTIONS) {
      if (saved[key] !== undefined) {
        clean[key] = Number(saved[key]);
      }
    }
    return clean;
  }

  browser.storage.local.get(['badreelsMapping', 'badreelsLang', 'badreelsController', 'badreelsControllerType']).then(data => {
    if (data.badreelsMapping) {
      mapping = sanitizeMapping(data.badreelsMapping);
    }
    if (data.badreelsLang && I18N[data.badreelsLang]) {
      currentLang = data.badreelsLang;
    }
    if (data.badreelsControllerType) {
      controllerTypeOverride = data.badreelsControllerType;
    }
    if (data.badreelsController && data.badreelsController.id) {
      observedControllerId = data.badreelsController.id;
      observedConnected = data.badreelsController.connected !== false;
    }
    renderHud();
  });
  browser.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    let updated = false;
    if (changes.badreelsMapping) {
      mapping = sanitizeMapping(changes.badreelsMapping.newValue || {});
      updated = true;
    }
    if (changes.badreelsLang && I18N[changes.badreelsLang.newValue]) {
      currentLang = changes.badreelsLang.newValue;
      updated = true;
    }
    if (changes.badreelsControllerType) {
      controllerTypeOverride = changes.badreelsControllerType.newValue || 'auto';
      updated = true;
    }
    if (changes.badreelsController && changes.badreelsController.newValue?.id) {
      observedControllerId = changes.badreelsController.newValue.id;
      observedConnected = changes.badreelsController.newValue.connected !== false;
      updated = true;
    }
    if (updated) renderHud();
  });

  function getPressedSet(pad) {
    const pressed = new Set();
    pad.buttons.forEach((button, index) => {
      if (button.pressed || button.value > 0.65) pressed.add(index);
    });

    const axes = pad.axes || [];
    if (axes.length >= 10) {
      const hat = axes[9];
      if (hat >= -1.05 && hat <= 1.05) {
        if (hat < -0.75 || hat > 0.85) pressed.add(12);
        else if (hat > -0.15 && hat < 0.45) pressed.add(13);
        else if (hat >= 0.45 && hat <= 0.85) pressed.add(14);
        else if (hat >= -0.75 && hat <= -0.15) pressed.add(15);
      }
    }
    if (axes.length >= 8 && pad.buttons.length <= 12) {
      if (axes[7] < -0.65) pressed.add(12);
      else if (axes[7] > 0.65) pressed.add(13);
      if (axes[6] < -0.65) pressed.add(14);
      else if (axes[6] > 0.65) pressed.add(15);
    }
    return pressed;
  }

  function videos() {
    return [...document.querySelectorAll('video')].filter(v => {
      if (!v.getClientRects().length) return false;
      const r = v.getBoundingClientRect();
      const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
      const h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
      return w > 80 && h > 100;
    });
  }

  function visibilityScore(v) {
    const r = v.getBoundingClientRect();
    const visibleWidth = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
    const visibleHeight = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
    const visibleArea = visibleWidth * visibleHeight;
    const totalArea = Math.max(1, r.width * r.height);
    return visibleArea * (visibleArea / totalArea);
  }

  function currentVideo() {
    const list = videos();
    if (!list.length) return null;
    return list.sort((a, b) => visibilityScore(b) - visibilityScore(a))[0];
  }

  function visibleInViewport(el) {
    if (!el || !el.getClientRects().length) return false;
    const r = el.getBoundingClientRect();
    const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
    const h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
    return w > 0 && h > 0 && r.width > 0 && r.height > 0;
  }

  function realClick(el) {
    if (!el) return;
    const target = el.closest('button, [role="button"], [role="checkbox"], input[type="checkbox"]') || el;
    target.focus?.();
    const rect = target.getBoundingClientRect();
    const clientX = rect.left + rect.width / 2;
    const clientY = rect.top + rect.height / 2;
    const opts = { bubbles: true, cancelable: true, view: window, clientX, clientY, button: 0, buttons: 1 };
    target.dispatchEvent(new PointerEvent('pointerdown', opts));
    target.dispatchEvent(new MouseEvent('mousedown', opts));
    target.dispatchEvent(new PointerEvent('pointerup', { ...opts, buttons: 0 }));
    target.dispatchEvent(new MouseEvent('mouseup', { ...opts, buttons: 0 }));
    target.click();
  }

  function dispatchNavKey(key, target = document) {
    const code = key === 'ArrowDown' ? 'ArrowDown' : 'ArrowUp';
    const opts = { key, code, keyCode: key === 'ArrowDown' ? 40 : 38, which: key === 'ArrowDown' ? 40 : 38, bubbles: true, cancelable: true };
    target.dispatchEvent(new KeyboardEvent('keydown', opts));
    target.dispatchEvent(new KeyboardEvent('keyup', opts));
  }

  function scrollFeed(direction) {
    const video = currentVideo();
    const amount = Math.max(innerHeight * 0.9, 450) * direction;
    const candidates = [];
    if (video) {
      for (let node = video.parentElement, i = 0; node && i < 12; node = node.parentElement, i++) {
        const style = getComputedStyle(node);
        if (/(auto|scroll|overlay)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 80) {
          candidates.push(node);
        }
      }
    }
    const root = document.scrollingElement;
    if (root && root.scrollHeight > root.clientHeight + 80) candidates.push(root);
    const target = candidates[0];
    if (target) {
      target.scrollBy({ top: amount, behavior: 'smooth' });
    } else if (video) {
      const rect = video.getBoundingClientRect();
      const hit = document.elementFromPoint(
        Math.min(innerWidth - 2, Math.max(2, rect.left + rect.width / 2)),
        Math.min(innerHeight - 2, Math.max(2, rect.top + rect.height / 2))
      ) || video;
      hit.dispatchEvent(new WheelEvent('wheel', { deltaY: amount, deltaMode: 0, bubbles: true, cancelable: true, view: window }));
      window.scrollBy({ top: amount, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: amount, behavior: 'smooth' });
    }
    dispatchNavKey(direction > 0 ? 'ArrowDown' : 'ArrowUp', video || document);
  }

  function collectVideoRoots(video, maxDepth = 18) {
    const roots = [];
    for (let node = video, i = 0; node && i < maxDepth; node = node.parentElement, i++) {
      roots.push(node);
      if (node.matches?.('article, ytd-reel-video-renderer')) break;
    }
    return roots;
  }

  function sameReelContext(el, video) {
    const targetArticle = el.closest('article');
    const videoArticle = video.closest('article');
    if (targetArticle && videoArticle && targetArticle !== videoArticle) return false;

    const targetRenderer = el.closest('ytd-reel-video-renderer');
    const videoRenderer = video.closest('ytd-reel-video-renderer');
    if (targetRenderer && videoRenderer && targetRenderer !== videoRenderer) return false;

    return true;
  }

  function findLikeButtonInRoot(root, video) {
    const selector = 'button[aria-label], [role="button"][aria-label], button[title], [role="button"][title], svg[aria-label]';
    const exactOrWord = /\b(curtir|curtido|descurtir|like|liked|unlike)\b/i;
    const candidates = [...root.querySelectorAll(selector)].filter(visibleInViewport);

    for (const el of candidates) {
      const titleTag = el.tagName?.toLowerCase() === 'svg' ? el.querySelector('title')?.textContent : '';
      const label = [el.getAttribute('aria-label'), el.getAttribute('title'), titleTag].filter(Boolean).join(' ').trim();
      if (!exactOrWord.test(label)) continue;
      if (/comentar|comment|compartilhar|share|salvar|save|som|audio|áudio|mute|unmute|volume/i.test(label)) continue;

      const button = el.closest('button, [role="button"]') || el;
      if (!visibleInViewport(button)) continue;
      if (!sameReelContext(button, video)) continue;

      return button;
    }
    return null;
  }

  function clickLike() {
    const video = currentVideo();
    if (!video || !visibleInViewport(video)) return;

    const roots = collectVideoRoots(video, 18);
    for (const root of roots) {
      const button = findLikeButtonInRoot(root, video);
      if (button) {
        realClick(button);
        return;
      }
    }
  }

  function findShareButtonInRoot(root, video) {
    const selector = 'button[aria-label], [role="button"][aria-label], button[title], [role="button"][title], svg[aria-label]';
    const sharePattern = /\b(enviar|compartilhar|send|share|direct)\b/i;
    const candidates = [...root.querySelectorAll(selector)].filter(visibleInViewport);

    for (const el of candidates) {
      const titleTag = el.tagName?.toLowerCase() === 'svg' ? el.querySelector('title')?.textContent : '';
      const label = [el.getAttribute('aria-label'), el.getAttribute('title'), titleTag].filter(Boolean).join(' ').trim();
      if (!sharePattern.test(label)) continue;
      if (/curtir|like|comentar|comment|salvar|save|som|audio|áudio|mute|unmute|volume/i.test(label)) continue;

      const button = el.closest('button, [role="button"]') || el;
      if (!visibleInViewport(button)) continue;
      if (!sameReelContext(button, video)) continue;

      return button;
    }
    return null;
  }

  function openNativeShareModal() {
    const video = currentVideo();
    if (!video || !visibleInViewport(video)) return;

    selectedRecipientIndex = 0;
    const roots = collectVideoRoots(video, 18);
    for (const root of roots) {
      const button = findShareButtonInRoot(root, video);
      if (button) {
        realClick(button);
        setTimeout(() => highlightRecipientAtIndex(0), 240);
        return;
      }
    }
  }

  function findShareModal() {
    const dialogs = [...document.querySelectorAll('[role="dialog"]')].filter(visibleInViewport);
    for (let i = dialogs.length - 1; i >= 0; i--) {
      const dlg = dialogs[i];
      if (dlg.id === 'badreels-primary-list' || dlg.id === 'badreels-secondary-list') continue;
      const hasRecipientRows = getRecipientItems(dlg).length > 0;
      const hasSendOrSearch = !!dlg.querySelector('input[type="text"], input[placeholder], button, [role="button"]');
      if (hasRecipientRows || (hasSendOrSearch && /compartilh|enviar|send|share|pesquisar|search/i.test(dlg.textContent || ''))) {
        return dlg;
      }
    }
    return null;
  }

  function closeShareModalWithoutConfirm() {
    const modal = findShareModal();
    if (!modal) return;

    clearRecipientHighlights(modal);
    selectedRecipientIndex = 0;

    const modalRect = modal.getBoundingClientRect();
    const candidates = [...modal.querySelectorAll('button, [role="button"]')].filter(el => {
      if (!visibleInViewport(el)) return false;
      if (el.closest('#badreels-primary-list, #badreels-secondary-list')) return false;
      return true;
    });

    const explicitClose = candidates.find(btn => {
      const text = (btn.textContent || '').trim();
      const aria = (btn.getAttribute('aria-label') || '').trim();
      const title = (btn.getAttribute('title') || '').trim();
      const combined = `${text} ${aria} ${title}`.trim();
      if (/^(fechar|close|cancelar|cancel|voltar|back)$/i.test(combined)) return true;
      if (/\b(fechar|close|cancelar|cancel)\b/i.test(combined)) return true;
      return false;
    });

    if (explicitClose) {
      realClick(explicitClose);
      return;
    }

    const topLeftIconBtn = candidates.find(btn => {
      const r = btn.getBoundingClientRect();
      const text = (btn.textContent || '').trim();
      const aria = (btn.getAttribute('aria-label') || '').trim();
      const isTopLeft = r.top <= modalRect.top + 90 && r.left <= modalRect.left + 110;
      const isSmallIcon = r.width >= 20 && r.width <= 64 && r.height >= 20 && r.height <= 64;
      const isSendBtn = /^(enviar|send)$/i.test(text) || /^(enviar|send)$/i.test(aria);
      return isTopLeft && isSmallIcon && !isSendBtn;
    });

    if (topLeftIconBtn) {
      realClick(topLeftIconBtn);
      return;
    }

    const escOpts = { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true };
    modal.dispatchEvent(new KeyboardEvent('keydown', escOpts));
    document.dispatchEvent(new KeyboardEvent('keydown', escOpts));
  }

  function getRecipientItems(modal) {
    if (!modal) return [];
    const items = [];
    const seen = new Set();

    const candidates = modal.querySelectorAll('[role="listitem"], [role="option"], [role="checkbox"], li, [role="button"], button');
    for (const el of candidates) {
      if (!visibleInViewport(el)) continue;
      if (el.closest('#badreels-primary-list, #badreels-secondary-list')) continue;
      if (el.tagName === 'INPUT') continue;

      const r = el.getBoundingClientRect();
      if (r.height < 64 || r.height > 170 || r.width < 64 || r.width > 180) continue;

      const text = (el.textContent || '').trim();
      if (!text) continue;
      if (/^(copiar link|facebook|messenger|whatsapp|email|threads|x|fechar|close|enviar|send)$/i.test(text)) continue;

      const hasNestedCandidate = [...el.querySelectorAll('[role="listitem"], [role="option"], [role="checkbox"], [role="button"], button')].some(
        child => child !== el && visibleInViewport(child) && child.getBoundingClientRect().height >= 64
      );
      if (hasNestedCandidate) continue;

      if (!seen.has(el)) {
        seen.add(el);
        items.push(el);
      }
    }

    return items.sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const rowDiff = ra.top - rb.top;
      if (Math.abs(rowDiff) > 28) return rowDiff;
      return ra.left - rb.left;
    });
  }

  function clearRecipientHighlights(modal) {
    if (!modal) return;
    modal.querySelectorAll('[data-badreels-cursor]').forEach(el => {
      el.removeAttribute('data-badreels-cursor');
      el.style.outline = '';
      el.style.outlineOffset = '';
      el.style.borderRadius = '';
      el.style.backgroundColor = '';
    });
  }

  function highlightRecipientAtIndex(idx) {
    const modal = findShareModal();
    if (!modal) return null;
    const items = getRecipientItems(modal);
    clearRecipientHighlights(modal);
    if (!items.length) return null;

    selectedRecipientIndex = Math.max(0, Math.min(items.length - 1, idx));
    const target = items[selectedRecipientIndex];
    target.setAttribute('data-badreels-cursor', '1');
    target.style.outline = '2px solid #ffffff';
    target.style.outlineOffset = '-2px';
    target.style.borderRadius = '12px';
    target.style.backgroundColor = 'rgba(255, 255, 255, 0.14)';
    target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    return target;
  }

  function moveRecipientStrict(dir) {
    const modal = findShareModal();
    if (!modal) return;
    const items = getRecipientItems(modal);
    if (!items.length) return;

    if (selectedRecipientIndex >= items.length) {
      selectedRecipientIndex = 0;
    }

    const currentEl = items[selectedRecipientIndex];
    const curRect = currentEl.getBoundingClientRect();
    const curCenterX = curRect.left + curRect.width / 2;
    const curCenterY = curRect.top + curRect.height / 2;

    if (dir === 'left' || dir === 'right') {
      const sameRowCandidates = [];
      items.forEach((el, idx) => {
        if (idx === selectedRecipientIndex) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const sameRow = Math.abs(cy - curCenterY) <= Math.max(28, curRect.height * 0.55);
        if (!sameRow) return;

        if (dir === 'left' && cx < curCenterX - 10) {
          sameRowCandidates.push({ idx, dist: curCenterX - cx });
        } else if (dir === 'right' && cx > curCenterX + 10) {
          sameRowCandidates.push({ idx, dist: cx - curCenterX });
        }
      });

      if (!sameRowCandidates.length) return;
      sameRowCandidates.sort((a, b) => a.dist - b.dist);
      highlightRecipientAtIndex(sameRowCandidates[0].idx);
      return;
    }

    if (dir === 'up' || dir === 'down') {
      const verticalCandidates = [];
      items.forEach((el, idx) => {
        if (idx === selectedRecipientIndex) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;

        if (dir === 'up' && cy < curCenterY - 20) {
          const dx = Math.abs(cx - curCenterX);
          const dy = curCenterY - cy;
          verticalCandidates.push({ idx, dx, dy, score: dy + dx * 1.6 });
        } else if (dir === 'down' && cy > curCenterY + 20) {
          const dx = Math.abs(cx - curCenterX);
          const dy = cy - curCenterY;
          verticalCandidates.push({ idx, dx, dy, score: dy + dx * 1.6 });
        }
      });

      if (!verticalCandidates.length) return;
      verticalCandidates.sort((a, b) => a.score - b.score);
      highlightRecipientAtIndex(verticalCandidates[0].idx);
    }
  }

  function pollDpadModalNavigation(pressed, now) {
    const modal = findShareModal();
    if (!modal) {
      lastDpadDir = null;
      return;
    }

    let dir = null;
    if (pressed.has(12)) dir = 'up';
    else if (pressed.has(13)) dir = 'down';
    else if (pressed.has(14)) dir = 'left';
    else if (pressed.has(15)) dir = 'right';

    if (!dir) {
      lastDpadDir = null;
      return;
    }

    if (dir !== lastDpadDir) {
      lastDpadDir = dir;
      lastDpadMoveAt = now;
      moveRecipientStrict(dir);
      return;
    }

    if (now - lastDpadMoveAt >= dpadInitialDelayMs + dpadRepeatMs) {
      lastDpadMoveAt = now - dpadInitialDelayMs;
      moveRecipientStrict(dir);
    }
  }

  function toggleSelectCurrentRecipient() {
    const modal = findShareModal();
    if (!modal) return;
    const items = getRecipientItems(modal);
    if (!items.length) return;
    const target = items[selectedRecipientIndex] || items[0];
    realClick(target);
    setTimeout(() => highlightRecipientAtIndex(selectedRecipientIndex), 80);
  }

  function isCloseOrBackButton(el) {
    const text = (el.textContent || '').trim();
    const aria = (el.getAttribute('aria-label') || '').trim();
    const title = (el.getAttribute('title') || '').trim();
    const combined = `${text} ${aria} ${title}`.trim();
    if (/^(fechar|close|voltar|back|cancelar|cancel)$/i.test(combined)) return true;
    const hasCloseSvg = !!el.querySelector('svg polyline[points*="18 6 6 18"], svg line[x1="18"][y1="6"], svg path[d*="M18 6L6 18"]');
    return hasCloseSvg;
  }

  function scoreSendButtonCandidate(btn, modalRect) {
    const r = btn.getBoundingClientRect();
    const text = (btn.textContent || '').trim();
    const aria = (btn.getAttribute('aria-label') || '').trim();
    const title = (btn.getAttribute('title') || '').trim();
    const combined = `${text} ${aria} ${title}`.trim();

    if (/^(enviar|send)$/i.test(text) || /^(enviar|send)$/i.test(aria) || /\b(enviar|send)\b/i.test(combined)) {
      let score = 100;
      if (r.top >= modalRect.top + modalRect.height * 0.45) score += 40;
      if (r.width >= 60) score += 20;
      if (!btn.disabled && btn.getAttribute('aria-disabled') !== 'true') score += 25;
      return score;
    }

    const isBottomArea = r.top >= modalRect.top + modalRect.height * 0.65;
    const isActionSized = r.width >= 120 && r.height >= 34 && r.height <= 64;
    if (isBottomArea && isActionSized && !/pesquisar|search|copiar|link|facebook|messenger|whatsapp|email|threads|x/i.test(combined)) {
      return 50;
    }

    return -1;
  }

  function confirmNativeSend() {
    const modal = findShareModal();
    if (!modal) return;

    const modalRect = modal.getBoundingClientRect();
    const candidates = [...modal.querySelectorAll('button, [role="button"], input[type="submit"]')].filter(el => {
      if (!visibleInViewport(el)) return false;
      if (el.closest('#badreels-primary-list, #badreels-secondary-list')) return false;
      if (isCloseOrBackButton(el)) return false;
      const r = el.getBoundingClientRect();
      if (r.height >= 64 && r.width >= 64 && r.height <= 170 && r.width <= 180) return false;
      return true;
    });

    let bestBtn = null;
    let bestScore = -1;
    for (const btn of candidates) {
      const s = scoreSendButtonCandidate(btn, modalRect);
      if (s > bestScore) {
        bestScore = s;
        bestBtn = btn;
      }
    }

    if (bestBtn && bestScore >= 0) {
      realClick(bestBtn);
      selectedRecipientIndex = 0;
    }
  }

  function togglePause() {
    const v = currentVideo();
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  function performAction(action, buttonIndex = -1) {
    if (!isReelsContext()) return;
    const now = performance.now();
    if (now - lastActionAt < cooldown) return;
    lastActionAt = now;

    const modalOpen = !!findShareModal();
    if (modalOpen) {
      if (Number(buttonIndex) === BTN_B_INDEX) {
        closeShareModalWithoutConfirm();
        return;
      }
      if (action === 'selectPerson') {
        toggleSelectCurrentRecipient();
        return;
      }
      if (action === 'confirmSend') {
        confirmNativeSend();
        return;
      }
      if (action === 'like') {
        toggleSelectCurrentRecipient();
        return;
      }
      return;
    }

    switch (action) {
      case 'next': scrollFeed(1); break;
      case 'previous': scrollFeed(-1); break;
      case 'like': clickLike(); break;
      case 'pause': togglePause(); break;
      case 'share': openNativeShareModal(); break;
      case 'confirmSend': confirmNativeSend(); break;
    }
  }

  function persistController(id, connected) {
    if (!id) return;
    if (observedControllerId === id && observedConnected === connected) return;
    observedControllerId = id;
    observedConnected = connected;
    browser.storage.local.set({ badreelsController: { id, connected, updatedAt: Date.now() } });
  }

  window.addEventListener('gamepadconnected', e => persistController(e.gamepad.id, true));
  window.addEventListener('gamepaddisconnected', e => persistController(e.gamepad.id, false));

  function poll() {
    if (!isReelsContext()) {
      removeHuds();
      requestAnimationFrame(poll);
      return;
    }

    const now = performance.now();
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let activePad = null;
    for (const pad of pads) {
      if (!pad) continue;
      if (!activePad) activePad = pad;
      const pressed = getPressedSet(pad);
      pollDpadModalNavigation(pressed, now);
      const previous = previousButtons.get(pad.index) || new Set();

      if (pressed.has(BTN_B_INDEX) && !previous.has(BTN_B_INDEX) && findShareModal()) {
        performAction('pause', BTN_B_INDEX);
        previousButtons.set(pad.index, pressed);
        continue;
      }

      for (const action of ALLOWED_ACTIONS) {
        const buttonIndex = mapping[action];
        if (buttonIndex == null || buttonIndex < 0) continue;
        const idx = Number(buttonIndex);
        if (pressed.has(idx) && !previous.has(idx)) {
          performAction(action, idx);
        }
      }
      previousButtons.set(pad.index, pressed);
    }
    if (activePad) persistController(activePad.id, true);
    else if (observedConnected && observedControllerId) persistController(observedControllerId, false);
    renderHud();
    requestAnimationFrame(poll);
  }

  requestAnimationFrame(poll);
})();
