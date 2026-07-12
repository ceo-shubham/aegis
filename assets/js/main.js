/* AEGIS — Main entry, global UI glue */

document.addEventListener('DOMContentLoaded', () => {
  // Version stamp — bump this to force a fresh seed
  const DATA_VERSION = 'v4_final_demo';
  const vKey = 'aegis_data_version';

  if (localStorage.getItem(vKey) !== DATA_VERSION) {
    localStorage.removeItem('aegis_ai_passport_v1');
    localStorage.setItem(vKey, DATA_VERSION);
  }

  AEGIS.init();

  // Wire desktop icon clicks
  document.querySelectorAll('.desktop-icon').forEach(icon => {
    icon.addEventListener('dblclick', () => {
      const id = icon.dataset.window;
      WindowManager.open(id);
    });
    icon.addEventListener('click', () => {
      document.querySelectorAll('.desktop-icon').forEach(d => d.classList.remove('selected'));
      icon.classList.add('selected');
      // no sound here — single click just selects, dblclick opens
    });
  });

  // Start menu
  const startBtn = document.getElementById('startButton');
  const startMenu = document.getElementById('startMenu');
  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startMenu.classList.toggle('hidden');
    startBtn.classList.toggle('active');
  });
  document.addEventListener('click', (e) => {
    if (!startMenu.contains(e.target) && !startBtn.contains(e.target)) {
      startMenu.classList.add('hidden');
      startBtn.classList.remove('active');
    }
  });
  startMenu.querySelectorAll('[data-window]').forEach(item => {
    item.addEventListener('click', () => {
      openWindow(item.dataset.window);
      startMenu.classList.add('hidden');
      startBtn.classList.remove('active');
    });
  });
  document.getElementById('shutdownBtn').addEventListener('click', () => {
    if (confirm('Shut down AEGIS AI Passport?')) {
      document.body.style.animation = 'fadeOut 1s forwards';
      setTimeout(() => {
        document.body.innerHTML = '<div style="background:#000;color:#fff;height:100vh;display:flex;align-items:center;justify-content:center;font-family:Tahoma;font-size:11px;">AEGIS is now safe to close. <a href="javascript:location.reload()" style="color:#6cb6ff;margin-left:6px;">Restart</a></div>';
        document.body.style.animation = '';
      }, 1000);
    }
  });

  // Restart Tutorial button in Start Menu
  const restartTutBtn = document.getElementById('restartTutorialBtn');
  if (restartTutBtn) {
    restartTutBtn.addEventListener('click', () => {
      startMenu.classList.add('hidden');
      startBtn.classList.remove('active');
      Tutorial.reset();
      Tutorial.start(true);
    });
  }

  // Clock
  function updateClock() {
    const d = new Date();
    document.getElementById('trayClock').textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  setInterval(updateClock, 30000);
  updateClock();

  // Hide start menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      startMenu.classList.add('hidden');
      startBtn.classList.remove('active');
    }
  });

  // Kick off the boot sequence
  startBoot();
});

function closeWelcome() {
  document.getElementById('welcomeDialog').classList.add('hidden');
  WindowManager.focus(AEGIS.state.currentWindow);
}

// ============================================
// NOTIFICATIONS — classic XP system dialogs
// ============================================
function notify({ type = 'info', title = 'AEGIS', text = '', duration = 5000, actions = null }) {
  const c = document.getElementById('notificationContainer');
  const el = document.createElement('div');
  el.className = `xp-notify ${type === 'info' ? '' : type}`;
  const icon = type === 'success' ? '✅'
             : type === 'warn' ? '⚠'
             : type === 'error' ? '⛔' : 'ⓘ';
  el.innerHTML = `
    <div class="xp-notify-titlebar">${icon} ${title}</div>
    <div class="xp-notify-body">
      <div class="xp-notify-icon">${type === 'success' ? '✅' : type === 'warn' ? '⚠' : type === 'error' ? '⛔' : 'ⓘ'}</div>
      <div class="xp-notify-content">
        <div class="xp-notify-title">${title}</div>
        <div class="xp-notify-text">${text}</div>
      </div>
    </div>
    <div class="xp-notify-actions">
      <button class="xp-btn" data-dismiss>OK</button>
    </div>
  `;
  c.appendChild(el);
  el.querySelector('[data-dismiss]').onclick = () => el.remove();
  if (duration > 0) {
    setTimeout(() => {
      el.style.animation = 'fadeOut 0.3s forwards';
      setTimeout(() => el.remove(), 300);
    }, duration);
  }
  return el;
}
window.notify = notify;

// ============================================
// AUDIO — XP sounds using actual mp3 files
// ============================================

const _snd = {
  click:   new Audio('assets/audio/click.mp3'),
  winOpen: new Audio('assets/audio/windowsopen.mp3'),
  tutDone: new Audio('assets/audio/tutorialfinish.mp3'),
};

function playClick() {
  const s = _snd.click.cloneNode();
  s.volume = 0.6;
  s.play().catch(() => {});
}
window.playClick = playClick;

function playWindowsOpen() {
  _snd.winOpen.currentTime = 0;
  _snd.winOpen.volume = 0.8;
  _snd.winOpen.play().catch(() => {});
}
window.playWindowsOpen = playWindowsOpen;

// windowsopen sound deferred flag — no longer needed, kept clean
function _flushWinOpen() {}
function _onFirstInteraction() {
  document.removeEventListener('click',   _onFirstInteraction, true);
  document.removeEventListener('keydown', _onFirstInteraction, true);
}
document.addEventListener('click',   _onFirstInteraction, true);
document.addEventListener('keydown', _onFirstInteraction, true);

function playTutorialFinish() {
  _snd.tutDone.currentTime = 0;
  _snd.tutDone.volume = 0.8;
  _snd.tutDone.play().catch(() => {});
}
window.playTutorialFinish = playTutorialFinish;

// Fire click sound on every click — but max once per 300ms so double-click only sounds once
let _lastClickSnd = 0;
document.addEventListener('click', () => {
  const now = Date.now();
  if (now - _lastClickSnd < 300) return;
  _lastClickSnd = now;
  playClick();
}, true);
