/* AEGIS — Boot sequence */

function startBoot() {
  const splash = document.getElementById('zyarixSplash');
  splash.classList.remove('hidden');

  function onSplashClick() {
    splash.removeEventListener('click', onSplashClick);
    if (window.playWindowsOpen) playWindowsOpen();
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.classList.add('hidden');
      showDesktop();
    }, 620);
  }

  splash.addEventListener('click', onSplashClick);
}

function showDesktop() {
  document.getElementById('desktop').classList.remove('hidden');
  document.getElementById('desktopIcons').classList.remove('hidden');
  document.getElementById('taskbar').classList.remove('hidden');
  AEGIS.state.bootComplete = true;
  setTimeout(() => {
    try { Tutorial.start(); } catch(e) { console.error('[AEGIS] Tutorial failed to start:', e); }
  }, 600);
}

window.startBoot = startBoot;
