const EXTENSION_SITE_URL = 'https://github.com/G61WREBWR/badreelsextension';

const LANGUAGES = [
  { code: 'en-US', short: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'pt-BR', short: 'PT', name: 'Português', flag: '🇧🇷' },
  { code: 'es-ES', short: 'ES', name: 'Español', flag: '🇪🇸' },
  { code: 'zh-CN', short: 'ZH', name: '中文 (简体)', flag: '🇨🇳' },
  { code: 'ja-JP', short: 'JA', name: '日本語', flag: '🇯🇵' }
];

const UI_TEXT = {
  'en-US': {
    htmlLang: 'en',
    title: 'badreelsextension',
    subtitle: 'Control your Reels',
    siteLinkTitle: url => `Open extension website (${url})`,
    connectPrompt: 'Connect your controller and press a button.',
    connectedStatus: (isConn, id) => `${isConn ? 'Controller connected' : 'Remembered controller'}: ${id}`,
    noController: 'No controller detected. Press a button on your controller.',
    controllerTypeLabel: 'Controller icons',
    autoLabel: detected => `Auto (${detected})`,
    helpHtml: 'Click <b>Map</b> and press the controller button you want to use.',
    pressFor: label => `Press button for: ${label}`,
    assigned: btnName => `${btnName} assigned.`,
    noneOption: 'None',
    mapBtn: 'Map',
    capturingBtn: 'Press…',
    resetBtn: 'Reset default',
    saveBtn: 'Save',
    note: 'Keep this settings page open while mapping. Then return to Reels.',
    savedMsg: 'Mapping saved! Return to Reels.',
    resetMsg: 'Default mapping restored. Click Save.',
    actions: {
      next: 'Next video',
      previous: 'Previous video',
      like: 'Like',
      pause: 'Pause / play',
      share: 'Send Reels',
      selectPerson: 'Select person',
      confirmSend: 'Confirm send'
    },
    btnLabelPrefix: 'Button',
    btnAriaSuffix: 'mapped button'
  },
  'pt-BR': {
    htmlLang: 'pt-BR',
    title: 'badreelsextension',
    subtitle: 'Controle seus Reels',
    siteLinkTitle: url => `Abrir site da extensão (${url})`,
    connectPrompt: 'Conecte seu controle e pressione um botão.',
    connectedStatus: (isConn, id) => `${isConn ? 'Controle conectado' : 'Controle lembrado'}: ${id}`,
    noController: 'Controle não detectado. Pressione um botão no controle.',
    controllerTypeLabel: 'Ícones do controle',
    autoLabel: detected => `Auto (${detected})`,
    helpHtml: 'Clique em <b>Mapear</b> e pressione o botão do controle que deseja usar.',
    pressFor: label => `Pressione o botão para: ${label}`,
    assigned: btnName => `${btnName} atribuído.`,
    noneOption: 'Nenhum',
    mapBtn: 'Mapear',
    capturingBtn: 'Pressione…',
    resetBtn: 'Restaurar padrão',
    saveBtn: 'Salvar',
    note: 'Deixe esta página de configuração aberta durante o mapeamento. Depois, volte para os Reels.',
    savedMsg: 'Mapeamento salvo! Volte para os Reels.',
    resetMsg: 'Mapeamento padrão restaurado. Clique em Salvar.',
    actions: {
      next: 'Próximo vídeo',
      previous: 'Vídeo anterior',
      like: 'Curtir',
      pause: 'Pausar / reproduzir',
      share: 'Enviar Reels',
      selectPerson: 'Marcar pessoa',
      confirmSend: 'Confirmar envio'
    },
    btnLabelPrefix: 'Botão',
    btnAriaSuffix: 'botão mapeado'
  },
  'es-ES': {
    htmlLang: 'es',
    title: 'badreelsextension',
    subtitle: 'Controla tus Reels',
    siteLinkTitle: url => `Abrir sitio de la extensión (${url})`,
    connectPrompt: 'Conecta tu mando y presiona un botón.',
    connectedStatus: (isConn, id) => `${isConn ? 'Mando conectado' : 'Mando recordado'}: ${id}`,
    noController: 'Mando no detectado. Presiona un botón en tu mando.',
    controllerTypeLabel: 'Iconos del mando',
    autoLabel: detected => `Auto (${detected})`,
    helpHtml: 'Haz clic en <b>Mapear</b> y presiona el botón del mando que quieras usar.',
    pressFor: label => `Presiona el botón para: ${label}`,
    assigned: btnName => `${btnName} asignado.`,
    noneOption: 'Ninguno',
    mapBtn: 'Mapear',
    capturingBtn: 'Presiona…',
    resetBtn: 'Restaurar',
    saveBtn: 'Guardar',
    note: 'Mantén esta ventana abierta mientras mapeas. Luego vuelve a Reels.',
    savedMsg: '¡Mapeo guardado! Vuelve a Reels.',
    resetMsg: 'Mapeo predeterminado restaurado. Haz clic en Guardar.',
    actions: {
      next: 'Siguiente video',
      previous: 'Video anterior',
      like: 'Me gusta',
      pause: 'Pausar / reproducir',
      share: 'Enviar Reels',
      selectPerson: 'Seleccionar persona',
      confirmSend: 'Confirmar envío'
    },
    btnLabelPrefix: 'Botón',
    btnAriaSuffix: 'botón mapeado'
  },
  'zh-CN': {
    htmlLang: 'zh-CN',
    title: 'badreelsextension',
    subtitle: '控制你的 Reels',
    siteLinkTitle: url => `打开扩展网站 (${url})`,
    connectPrompt: '请连接手柄并按下任意按键。',
    connectedStatus: (isConn, id) => `${isConn ? '手柄已连接' : '已记住手柄'}: ${id}`,
    noController: '未检测到手柄，请按下手柄按键。',
    controllerTypeLabel: '手柄图标',
    autoLabel: detected => `自动 (${detected})`,
    helpHtml: '点击 <b>映射</b> 并按下你想使用的手柄按键。',
    pressFor: label => `请按下用于「${label}」的按键`,
    assigned: btnName => `已分配 ${btnName}。`,
    noneOption: '无',
    mapBtn: '映射',
    capturingBtn: '请按键…',
    resetBtn: '恢复默认',
    saveBtn: '保存',
    note: '映射时请保持此设置窗口打开，完成后返回 Reels。',
    savedMsg: '映射已保存！请返回 Reels。',
    resetMsg: '已恢复默认映射，请点击保存。',
    actions: {
      next: '下一个视频',
      previous: '上一个视频',
      like: '点赞',
      pause: '暂停 / 播放',
      share: '发送 Reels',
      selectPerson: '选择联系人',
      confirmSend: '确认发送'
    },
    btnLabelPrefix: '按键',
    btnAriaSuffix: '已映射按键'
  },
  'ja-JP': {
    htmlLang: 'ja',
    title: 'badreelsextension',
    subtitle: 'Reelsを操作',
    siteLinkTitle: url => `拡張機能のサイトを開く (${url})`,
    connectPrompt: 'コントローラーを接続してボタンを押してください。',
    connectedStatus: (isConn, id) => `${isConn ? 'コントローラー接続中' : '記録済みコントローラー'}: ${id}`,
    noController: 'コントローラーが検出されません。ボタンを押してください。',
    controllerTypeLabel: 'コントローラーアイコン',
    autoLabel: detected => `自動 (${detected})`,
    helpHtml: '<b>割当</b>をクリックし、使いたいコントローラーのボタンを押してください。',
    pressFor: label => `「${label}」のボタンを押してください`,
    assigned: btnName => `${btnName} を割り当てました。`,
    noneOption: 'なし',
    mapBtn: '割当',
    capturingBtn: '押して…',
    resetBtn: '初期値に戻す',
    saveBtn: '保存',
    note: '割り当て中は設定画面を開いたままにし、その後Reelsに戻ってください。',
    savedMsg: '設定を保存しました！Reelsに戻ってください。',
    resetMsg: '初期設定に戻しました。「保存」をクリックしてください。',
    actions: {
      next: '次の動画',
      previous: '前の動画',
      like: 'いいね',
      pause: '一時停止 / 再生',
      share: 'Reelsを送信',
      selectPerson: '相手を選択',
      confirmSend: '送信を確定'
    },
    btnLabelPrefix: 'ボタン',
    btnAriaSuffix: '割り当てボタン'
  }
};

const ACTION_KEYS = [
  'next',
  'previous',
  'like',
  'pause',
  'share',
  'selectPerson',
  'confirmSend'
];
const DEFAULTS = {
  next: 5,
  previous: 4,
  like: 0,
  pause: 1,
  share: 2,
  selectPerson: 0,
  confirmSend: 3
};
const BUTTONS = Array.from({length: 17}, (_, i) => i);

const BUTTONS_BY_LAYOUT = {
  xbox: [
    { short: 'A', icon: 'A', cls: 'face', name: 'A' },
    { short: 'B', icon: 'B', cls: 'face', name: 'B' },
    { short: 'X', icon: 'X', cls: 'face', name: 'X' },
    { short: 'Y', icon: 'Y', cls: 'face', name: 'Y' },
    { short: 'LB', icon: 'LB', cls: 'shoulder', name: 'LB' },
    { short: 'RB', icon: 'RB', cls: 'shoulder', name: 'RB' },
    { short: 'LT', icon: 'LT', cls: 'trigger', name: 'LT' },
    { short: 'RT', icon: 'RT', cls: 'trigger', name: 'RT' },
    { short: 'SH', icon: 'SH', cls: 'system', name: 'View / Share' },
    { short: 'OP', icon: 'OP', cls: 'system', name: 'Menu / Options' },
    { short: 'L3', icon: 'L3', cls: 'stick', name: 'L3' },
    { short: 'R3', icon: 'R3', cls: 'stick', name: 'R3' },
    { short: '↑', icon: '↑', cls: 'dpad', name: 'D-pad ↑' },
    { short: '↓', icon: '↓', cls: 'dpad', name: 'D-pad ↓' },
    { short: '←', icon: '←', cls: 'dpad', name: 'D-pad ←' },
    { short: '→', icon: '→', cls: 'dpad', name: 'D-pad →' },
    { short: '⌂', icon: '⌂', cls: 'system', name: 'Xbox / Guide' }
  ],
  playstation: [
    { short: '✕', icon: '✕', cls: 'face', name: 'Cross (✕)' },
    { short: '○', icon: '○', cls: 'face', name: 'Circle (○)' },
    { short: '□', icon: '□', cls: 'face', name: 'Square (□)' },
    { short: '△', icon: '△', cls: 'face', name: 'Triangle (△)' },
    { short: 'L1', icon: 'L1', cls: 'shoulder', name: 'L1' },
    { short: 'R1', icon: 'R1', cls: 'shoulder', name: 'R1' },
    { short: 'L2', icon: 'L2', cls: 'trigger', name: 'L2' },
    { short: 'R2', icon: 'R2', cls: 'trigger', name: 'R2' },
    { short: 'SH', icon: 'SH', cls: 'system', name: 'Create / Share' },
    { short: 'OP', icon: 'OP', cls: 'system', name: 'Options' },
    { short: 'L3', icon: 'L3', cls: 'stick', name: 'L3' },
    { short: 'R3', icon: 'R3', cls: 'stick', name: 'R3' },
    { short: '↑', icon: '↑', cls: 'dpad', name: 'D-pad ↑' },
    { short: '↓', icon: '↓', cls: 'dpad', name: 'D-pad ↓' },
    { short: '←', icon: '←', cls: 'dpad', name: 'D-pad ←' },
    { short: '→', icon: '→', cls: 'dpad', name: 'D-pad →' },
    { short: 'PS', icon: 'PS', cls: 'system', name: 'PS Button' }
  ],
  nintendo: [
    { short: 'B', icon: 'B', cls: 'face', name: 'B' },
    { short: 'A', icon: 'A', cls: 'face', name: 'A' },
    { short: 'Y', icon: 'Y', cls: 'face', name: 'Y' },
    { short: 'X', icon: 'X', cls: 'face', name: 'X' },
    { short: 'L', icon: 'L', cls: 'shoulder', name: 'L' },
    { short: 'R', icon: 'R', cls: 'shoulder', name: 'R' },
    { short: 'ZL', icon: 'ZL', cls: 'trigger', name: 'ZL' },
    { short: 'ZR', icon: 'ZR', cls: 'trigger', name: 'ZR' },
    { short: '−', icon: '−', cls: 'system', name: 'Minus (−)' },
    { short: '+', icon: '+', cls: 'system', name: 'Plus (+)' },
    { short: 'L3', icon: 'L3', cls: 'stick', name: 'L3' },
    { short: 'R3', icon: 'R3', cls: 'stick', name: 'R3' },
    { short: '↑', icon: '↑', cls: 'dpad', name: 'D-pad ↑' },
    { short: '↓', icon: '↓', cls: 'dpad', name: 'D-pad ↓' },
    { short: '←', icon: '←', cls: 'dpad', name: 'D-pad ←' },
    { short: '→', icon: '→', cls: 'dpad', name: 'D-pad →' },
    { short: '⌂', icon: '⌂', cls: 'system', name: 'Home' }
  ]
};

const LAYOUT_DISPLAY_NAMES = {
  xbox: 'Xbox',
  playstation: 'PlayStation',
  nintendo: 'Nintendo'
};

function detectControllerLayout(id) {
  const raw = String(id || '').toLowerCase();
  if (!raw) return 'xbox';
  if (/(054c|sony|playstation|dualshock|dualsense|ps3|ps4|ps5)/i.test(raw)) {
    return 'playstation';
  }
  if (/(057e|nintendo|switch|pro controller|joy-con|joycon)/i.test(raw)) {
    return 'nintendo';
  }
  return 'xbox';
}

let currentLang = 'en-US';
let controllerTypeOverride = 'auto';
let langMenuOpen = false;
let mapping = {...DEFAULTS};
let captureAction = null;
let previousPressed = new Set();
let pollId = null;
let controllerId = '';
let controllerConnected = null;
let statusOverrideText = '';

const statusEl = document.getElementById('status');
const container = document.getElementById('mappings');
const controllerTypeSelect = document.getElementById('controller-type-select');
const brandSiteLink = document.getElementById('brand-site-link');
const langToggleBtn = document.getElementById('lang-toggle');
const langMenuEl = document.getElementById('lang-menu');
const langCurrentFlagEl = document.getElementById('lang-current-flag');
const langCurrentCodeEl = document.getElementById('lang-current-code');

function t() {
  return UI_TEXT[currentLang] || UI_TEXT['en-US'];
}

function getLangMeta(code) {
  return LANGUAGES.find(l => l.code === code) || LANGUAGES[0];
}

function getResolvedLayout() {
  if (controllerTypeOverride && BUTTONS_BY_LAYOUT[controllerTypeOverride]) {
    return controllerTypeOverride;
  }
  return detectControllerLayout(controllerId);
}

function buttonInfo(i) {
  const tr = t();
  const layout = getResolvedLayout();
  const table = BUTTONS_BY_LAYOUT[layout] || BUTTONS_BY_LAYOUT.xbox;
  return table[i] || {short: `Btn ${i}`, icon: String(i), cls: 'generic', name: `${tr.btnLabelPrefix} ${i}`};
}

function buttonName(i) {
  return `${buttonInfo(i).name} (Btn ${i})`;
}

function sanitizeMapping(saved) {
  const clean = {...DEFAULTS};
  if (!saved || typeof saved !== 'object') return clean;
  for (const key of ACTION_KEYS) {
    if (saved[key] !== undefined) {
      clean[key] = Number(saved[key]);
    }
  }
  return clean;
}

function getPressedSet(pad) {
  const pressed = new Set();
  pad.buttons.forEach((b, i) => {
    if (b.pressed || b.value > 0.65) pressed.add(i);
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

function refreshControllerStatusLabel() {
  const tr = t();
  if (statusOverrideText) {
    statusEl.textContent = statusOverrideText;
    return;
  }
  if (!controllerId) {
    statusEl.textContent = tr.connectPrompt;
    statusEl.classList.remove('connected');
    return;
  }
  const isConn = controllerConnected !== false;
  statusEl.textContent = tr.connectedStatus(isConn, controllerId);
  statusEl.classList.add('connected');
}

function renderControllerTypePicker() {
  const tr = t();
  const detectedName = LAYOUT_DISPLAY_NAMES[detectControllerLayout(controllerId)] || 'Xbox';
  document.getElementById('controller-type-label').textContent = tr.controllerTypeLabel;
  controllerTypeSelect.setAttribute('aria-label', tr.controllerTypeLabel);
  document.getElementById('opt-type-auto').textContent = tr.autoLabel(detectedName);
  document.getElementById('opt-type-xbox').textContent = 'Xbox';
  document.getElementById('opt-type-ps').textContent = 'PlayStation';
  document.getElementById('opt-type-nintendo').textContent = 'Nintendo';
  controllerTypeSelect.value = controllerTypeOverride || 'auto';
}

function setControllerStatus(record) {
  statusOverrideText = '';
  const prevLayout = getResolvedLayout();
  if (!record || !record.id) {
    if (controllerId) {
      refreshControllerStatusLabel();
      return;
    }
    controllerId = '';
    controllerConnected = null;
    renderControllerTypePicker();
    refreshControllerStatusLabel();
    return;
  }
  controllerId = record.id;
  controllerConnected = record.connected !== false;
  renderControllerTypePicker();
  const nextLayout = getResolvedLayout();
  if (prevLayout !== nextLayout) {
    renderMappings();
  }
  refreshControllerStatusLabel();
}

function makeIcon(index) {
  const info = buttonInfo(index);
  const badge = document.createElement('span');
  badge.className = `button-icon ${info.cls}`;
  badge.textContent = info.icon;
  badge.title = buttonName(index);
  return badge;
}

function setLangMenu(open) {
  langMenuOpen = !!open;
  langToggleBtn.setAttribute('aria-expanded', String(langMenuOpen));
  langMenuEl.hidden = !langMenuOpen;
}

function renderLanguagePicker() {
  const tr = t();
  const activeMeta = getLangMeta(currentLang);
  document.documentElement.lang = tr.htmlLang;
  document.getElementById('app-title').textContent = tr.title;
  document.getElementById('app-subtitle').textContent = tr.subtitle;
  brandSiteLink.href = EXTENSION_SITE_URL;
  brandSiteLink.title = tr.siteLinkTitle(EXTENSION_SITE_URL);
  brandSiteLink.setAttribute('aria-label', tr.siteLinkTitle(EXTENSION_SITE_URL));
  document.getElementById('help-text').innerHTML = tr.helpHtml;
  document.getElementById('reset').textContent = tr.resetBtn;
  document.getElementById('save').textContent = tr.saveBtn;
  document.getElementById('note-text').textContent = tr.note;

  langCurrentFlagEl.textContent = activeMeta.flag;
  langCurrentCodeEl.textContent = activeMeta.short;
  langToggleBtn.title = `${activeMeta.flag} ${activeMeta.name}`;

  langMenuEl.innerHTML = '';
  for (const lang of LANGUAGES) {
    const opt = document.createElement('button');
    opt.type = 'button';
    opt.className = `lang-option${currentLang === lang.code ? ' active' : ''}`;
    opt.setAttribute('role', 'option');
    opt.setAttribute('aria-selected', String(currentLang === lang.code));

    const flag = document.createElement('span');
    flag.className = 'lang-flag';
    flag.textContent = lang.flag;

    const name = document.createElement('span');
    name.textContent = lang.name;

    opt.append(flag, name);
    opt.addEventListener('click', e => {
      e.stopPropagation();
      currentLang = lang.code;
      statusOverrideText = '';
      setLangMenu(false);
      browser.storage.local.set({ badreelsLang: currentLang });
      renderAll();
    });
    langMenuEl.append(opt);
  }
}

brandSiteLink.addEventListener('click', e => {
  if (typeof browser !== 'undefined' && browser.tabs && typeof browser.tabs.create === 'function') {
    e.preventDefault();
    browser.tabs.create({ url: EXTENSION_SITE_URL });
  }
});

function renderMappings() {
  const tr = t();
  container.innerHTML = '';
  for (const key of ACTION_KEYS) {
    const label = tr.actions[key];
    const row = document.createElement('div'); row.className = 'maprow';
    const lab = document.createElement('label'); lab.textContent = label;

    const preview = document.createElement('span');
    preview.className = 'mapped-preview';
    const selected = Number(mapping[key] ?? -1);
    if (selected >= 0) {
      preview.append(makeIcon(selected));
    } else {
      preview.textContent = '—';
    }

    const select = document.createElement('select');
    select.dataset.action = key;
    select.setAttribute('aria-label', `${label}: ${tr.btnAriaSuffix}`);
    const none = document.createElement('option');
    none.value = '-1';
    none.textContent = tr.noneOption;
    select.append(none);
    BUTTONS.forEach(i => {
      const o = document.createElement('option');
      o.value = String(i);
      o.textContent = `${buttonInfo(i).short} · Btn ${i}`;
      select.append(o);
    });
    select.value = String(mapping[key] ?? -1);
    select.addEventListener('change', () => {
      mapping[key] = Number(select.value);
      renderMappings();
    });

    const btn = document.createElement('button');
    btn.textContent = captureAction === key ? tr.capturingBtn : tr.mapBtn;
    if (captureAction === key) btn.classList.add('capturing');
    btn.addEventListener('click', () => {
      captureAction = key;
      previousPressed = new Set();
      renderMappings();
      statusOverrideText = tr.pressFor(label);
      refreshControllerStatusLabel();
    });

    row.append(lab, preview, select, btn);
    container.append(row);
  }
}

function renderAll() {
  renderLanguagePicker();
  renderControllerTypePicker();
  renderMappings();
  refreshControllerStatusLabel();
}

controllerTypeSelect.addEventListener('change', () => {
  controllerTypeOverride = controllerTypeSelect.value || 'auto';
  browser.storage.local.set({ badreelsControllerType: controllerTypeOverride });
  renderMappings();
});

langToggleBtn.addEventListener('click', e => {
  e.stopPropagation();
  setLangMenu(!langMenuOpen);
});

document.addEventListener('click', e => {
  if (langMenuOpen && !e.target.closest('#lang-picker')) {
    setLangMenu(false);
  }
});

function getPads() {
  return navigator.getGamepads ? Array.from(navigator.getGamepads()).filter(Boolean) : [];
}

function saveController(id, connected) {
  const cleanId = id || controllerId || '';
  if (!cleanId) return;
  const prevLayout = getResolvedLayout();
  const record = { id: cleanId, connected: !!connected, updatedAt: Date.now() };
  if (controllerId === record.id && controllerConnected === record.connected) {
    refreshControllerStatusLabel();
    return;
  }
  controllerId = record.id;
  controllerConnected = record.connected;
  browser.storage.local.set({badreelsController: record});
  renderControllerTypePicker();
  if (prevLayout !== getResolvedLayout()) {
    renderMappings();
  }
  refreshControllerStatusLabel();
}

function startPassivePolling() {
  if (pollId) cancelAnimationFrame(pollId);
  const poll = () => {
    const tr = t();
    const pads = getPads();
    if (pads.length) {
      const pad = pads[0];
      saveController(pad.id, true);
      const pressed = getPressedSet(pad);
      if (captureAction) {
        for (const i of pressed) {
          if (!previousPressed.has(i)) {
            mapping[captureAction] = i;
            captureAction = null;
            statusOverrideText = tr.assigned(buttonName(i));
            renderMappings();
            refreshControllerStatusLabel();
            break;
          }
        }
      }
      previousPressed = pressed;
    } else if (captureAction && !controllerId) {
      statusOverrideText = tr.noController;
      refreshControllerStatusLabel();
    }
    pollId = requestAnimationFrame(poll);
  };
  pollId = requestAnimationFrame(poll);
}

browser.storage.local.get(['badreelsMapping', 'badreelsController', 'badreelsLang', 'badreelsControllerType']).then(data => {
  if (data.badreelsMapping) {
    mapping = sanitizeMapping(data.badreelsMapping);
  }
  if (data.badreelsLang && UI_TEXT[data.badreelsLang]) {
    currentLang = data.badreelsLang;
  }
  if (data.badreelsControllerType) {
    controllerTypeOverride = data.badreelsControllerType;
  }
  if (data.badreelsController && data.badreelsController.id) {
    controllerId = data.badreelsController.id;
    controllerConnected = data.badreelsController.connected !== false;
  }
  renderAll();
  const pads = getPads();
  if (pads.length) saveController(pads[0].id, true);
  startPassivePolling();
});

window.addEventListener('gamepadconnected', e => saveController(e.gamepad.id, true));
window.addEventListener('gamepaddisconnected', e => {
  if (controllerId) setControllerStatus({ id: controllerId, connected: false });
});
window.addEventListener('unload', () => {
  if (pollId) cancelAnimationFrame(pollId);
});
browser.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.badreelsController && changes.badreelsController.newValue?.id) {
    setControllerStatus(changes.badreelsController.newValue);
  }
});
document.getElementById('save').addEventListener('click', async () => {
  const tr = t();
  await browser.storage.local.set({
    badreelsMapping: mapping,
    badreelsLang: currentLang,
    badreelsControllerType: controllerTypeOverride
  });
  statusOverrideText = tr.savedMsg;
  refreshControllerStatusLabel();
});
document.getElementById('reset').addEventListener('click', () => {
  const tr = t();
  mapping = {...DEFAULTS};
  captureAction = null;
  statusOverrideText = tr.resetMsg;
  renderMappings();
  refreshControllerStatusLabel();
});
