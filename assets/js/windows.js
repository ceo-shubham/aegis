/* AEGIS — Window Manager
   Draggable, resizable, minimizable, maximizable windows in the
   classic Windows XP style. Each window registers a renderer
   function that returns its content HTML; the manager handles
   chrome, focus, and lifecycle. */

const WindowManager = {
  zCounter: 100,
  openWindows: {},     // id -> {el, app, state}
  defaultSizes: {
    myComputer:  { w: 720, h: 480 },
    passportMgr: { w: 760, h: 560 },
    registry:    { w: 700, h: 600 },
    permissions: { w: 720, h: 560 },
    activity:    { w: 820, h: 540 },
    trust:       { w: 760, h: 600 },
    gemma:       { w: 720, h: 560 },
    explorer:    { w: 640, h: 440 },
    about:       { w: 560, h: 480 },
    browser:     { w: 860, h: 580 },
    bot:         { w: 440, h: 560 },
    shopping:    { w: 900, h: 620 },
    negotiate:   { w: 860, h: 580 },
  },

  open(appId, opts = {}) {
    if (this.openWindows[appId] && !opts.force) {
      this.focus(appId);
      const win = this.openWindows[appId];
      if (win.state.minimized) this.restore(appId);
      return;
    }

    // If force re-open, close the existing one cleanly first
    if (this.openWindows[appId] && opts.force) {
      const old = this.openWindows[appId];
      old.el.remove();
      delete this.openWindows[appId];
    }

    const size = this.defaultSizes[appId] || { w: 600, h: 400 };
    const offset = Object.keys(this.openWindows).length * 24;
    const x = 80 + offset;
    const y = 60 + offset;

    const w = opts.w || size.w;
    const h = opts.h || size.h;

    const winEl = document.createElement('div');
    winEl.className = 'xp-window anim-open';
    winEl.style.left = x + 'px';
    winEl.style.top = y + 'px';
    winEl.style.width = w + 'px';
    winEl.style.height = h + 'px';
    winEl.style.zIndex = ++this.zCounter;
    winEl.dataset.app = appId;

    const appMeta = Apps[appId];
    const titleText = appMeta?.title || appId;
    const icon = appMeta?.icon || '🛡';

    winEl.innerHTML = `
      <div class="xp-titlebar" data-drag>
        <div class="xp-titlebar-icon">${icon}</div>
        <div class="xp-titlebar-text">${titleText}</div>
        <div class="xp-titlebar-controls">
          <div class="xp-tb-btn" data-action="minimize" title="Minimize">_</div>
          <div class="xp-tb-btn" data-action="maximize" title="Maximize">▢</div>
          <div class="xp-tb-btn xp-tb-close" data-action="close" title="Close">×</div>
        </div>
      </div>
      <div class="xp-window-body" data-body></div>
    `;

    document.getElementById('windowContainer').appendChild(winEl);

    this.openWindows[appId] = {
      el: winEl,
      app: appId,
      state: { minimized: false, maximized: false, x, y, w, h },
    };

    // Wire drag
    this.makeDraggable(winEl);
    // Wire titlebar buttons
    winEl.querySelector('[data-action="close"]').onclick = () => this.close(appId);
    winEl.querySelector('[data-action="minimize"]').onclick = () => this.minimize(appId);
    winEl.querySelector('[data-action="maximize"]').onclick = () => this.toggleMaximize(appId);
    // Focus
    winEl.addEventListener('mousedown', () => this.focus(appId));

    // Render content
    if (appMeta && typeof appMeta.render === 'function') {
      const body = winEl.querySelector('[data-body]');
      appMeta.render(body, opts);
    }

    this.updateTaskbar();
    this.focus(appId);
  },

  close(appId) {
    const win = this.openWindows[appId];
    if (!win) return;
    if (Apps[appId]?.onClose) Apps[appId].onClose();
    win.el.style.animation = 'fadeOut 0.15s';
    setTimeout(() => {
      win.el.remove();
      delete this.openWindows[appId];
      this.updateTaskbar();
    }, 140);
  },

  focus(appId) {
    const win = this.openWindows[appId];
    if (!win) return;
    win.el.style.zIndex = ++this.zCounter;
    document.querySelectorAll('.taskbar-window').forEach(t => t.classList.remove('active'));
    const t = document.querySelector(`.taskbar-window[data-app="${appId}"]`);
    if (t) t.classList.add('active');
    AEGIS.state.currentWindow = appId;
  },

  minimize(appId) {
    const win = this.openWindows[appId];
    if (!win) return;
    win.state.minimized = true;
    win.el.style.display = 'none';
    this.updateTaskbar();
    // deactivate focus
    AEGIS.state.currentWindow = null;
  },

  restore(appId) {
    const win = this.openWindows[appId];
    if (!win) return;
    win.state.minimized = false;
    win.el.style.display = '';
    this.focus(appId);
    this.updateTaskbar();
  },

  toggleMaximize(appId) {
    const win = this.openWindows[appId];
    if (!win) return;
    if (win.state.maximized) {
      win.el.classList.remove('maximized');
      win.el.style.left = win.state.x + 'px';
      win.el.style.top = win.state.y + 'px';
      win.el.style.width = win.state.w + 'px';
      win.el.style.height = win.state.h + 'px';
      win.state.maximized = false;
    } else {
      win.state.x = parseInt(win.el.style.left);
      win.state.y = parseInt(win.el.style.top);
      win.state.w = parseInt(win.el.style.width);
      win.state.h = parseInt(win.el.style.height);
      win.el.classList.add('maximized');
      win.state.maximized = true;
    }
  },

  makeDraggable(winEl) {
    const titlebar = winEl.querySelector('[data-drag]');
    let dragging = false, sx, sy, ox, oy;
    titlebar.addEventListener('mousedown', (e) => {
      if (e.target.dataset.action) return;
      const win = this.openWindows[winEl.dataset.app];
      if (win.state.maximized) return;
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      ox = parseInt(winEl.style.left);
      oy = parseInt(winEl.style.top);
      document.body.style.userSelect = 'none';
    });
    document.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const win = this.openWindows[winEl.dataset.app];
      if (!win || win.state.maximized) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      winEl.style.left = Math.max(0, ox + dx) + 'px';
      winEl.style.top = Math.max(0, oy + dy) + 'px';
    });
    document.addEventListener('mouseup', () => {
      if (dragging) {
        dragging = false;
        document.body.style.userSelect = '';
      }
    });
  },

  updateTaskbar() {
    const cont = document.getElementById('taskbarWindows');
    cont.innerHTML = '';
    Object.keys(this.openWindows).forEach(appId => {
      const win = this.openWindows[appId];
      const appMeta = Apps[appId];
      const t = document.createElement('div');
      t.className = 'taskbar-window' + (win.state.minimized ? ' minimized' : '');
      t.dataset.app = appId;
      t.innerHTML = `
        <span class="tb-icon">${appMeta?.icon || '🛡'}</span>
        <span class="tb-text">${appMeta?.title || appId}</span>
      `;
      t.onclick = () => {
        if (win.state.minimized) this.restore(appId);
        else if (AEGIS.state.currentWindow === appId) this.minimize(appId);
        else this.focus(appId);
      };
      cont.appendChild(t);
    });
    if (AEGIS.state.currentWindow) this.focus(AEGIS.state.currentWindow);
  },

  closeAll() {
    Object.keys(this.openWindows).forEach(id => this.close(id));
  },
};

// Application registry
const Apps = window.Apps = {};

window.WindowManager = WindowManager;
window.openWindow = (id, opts) => WindowManager.open(id, opts);
window.closeWindow = (id) => WindowManager.close(id);
