/* ============================================================
   AEGIS — Interactive Tutorial / Onboarding System
   Game-style guided tour:
   - Opens each important app in sequence
   - Tutorial card stays pinned bottom-right (never overlaps window content)
   - Previous window closes before next opens (clean, focused)
   - Skip button always visible
   - localStorage persists completion
   ============================================================ */

const Tutorial = (() => {

  const LS_KEY = 'aegis_tutorial_v4';

  /* ── Steps ──────────────────────────────────────────────────
     openApp   : which app to open (null = just show card, no window)
     closeApps : array of appIds to close BEFORE this step renders
     icon / title / text : card content
     isLast    : true on final step
  ─────────────────────────────────────────────────────────── */
  const STEPS = [
    // ── 0: Welcome — no window ──────────────────────────────
    {
      icon: '🛡',
      title: 'Welcome to AEGIS AI Passport!',
      text: `
        <p>Hey! Let me give you a quick tour of the system.</p>
        <p>I'll open each tool one by one and explain what it does.</p>
        <p>Takes about <strong>2 minutes</strong>. Hit <em>Skip Tour</em> anytime if you already know your way around.</p>
      `,
      openApp: null,
    },

    // ── 1: Register Agent ────────────────────────────────────
    {
      icon: '📋',
      title: 'Register Agent — Create an AI Passport',
      text: `
        <p>This is the <strong>Register Agent</strong> wizard — the starting point for everything.</p>
        <p>It creates a <strong>cryptographically signed digital passport</strong> for any AI agent in 4 steps:</p>
        <ul>
          <li><strong>Step 1:</strong> Agent name, owner &amp; email</li>
          <li><strong>Step 2:</strong> Permission profile (Reader, Shopper, Assistant…)</li>
          <li><strong>Step 3:</strong> Spending &amp; API limits</li>
          <li><strong>Step 4:</strong> Review &amp; issue the passport</li>
        </ul>
        <p>Every passport gets a unique ID and is registered on the AEGIS Trust Network.</p>
      `,
      openApp: 'registry',
      closeApps: [],
    },

    // ── 2: My Agents ─────────────────────────────────────────
    {
      icon: '🖥',
      title: 'My Agents — Your Agent Dashboard',
      text: `
        <p><strong>My Agents</strong> is your main control panel.</p>
        <p>The left panel lists every registered agent. Click any agent to see its full details on the right:</p>
        <ul>
          <li>Trust score &amp; trust level</li>
          <li>Approved / rejected verification counts</li>
          <li>Identity &amp; passport ID</li>
          <li>Recent activity</li>
        </ul>
        <p>From here you can also <strong>Simulate Verification</strong> to watch Gemma AI reason through a live request.</p>
      `,
      openApp: 'myComputer',
      closeApps: ['registry'],
    },

    // ── 3: Passport Manager ──────────────────────────────────
    {
      icon: '🛡',
      title: 'Passport Manager — Visual Passport Card',
      text: `
        <p><strong>Passport Manager</strong> shows the full official passport card for any agent.</p>
        <p>It includes everything you'd expect from a real passport:</p>
        <ul>
          <li>Agent photo &amp; holographic seal</li>
          <li>Passport ID &amp; issue date</li>
          <li>MRZ (machine-readable zone) strip</li>
          <li>Cryptographic public key</li>
        </ul>
        <p>You can <strong>export it as JSON</strong> to integrate with external systems.</p>
      `,
      openApp: 'passportMgr',
      closeApps: ['myComputer'],
    },

    // ── 4: Permissions ───────────────────────────────────────
    {
      icon: '🔑',
      title: 'Permissions — Control What Each Agent Can Do',
      text: `
        <p><strong>Permissions</strong> gives you fine-grained control over every agent capability:</p>
        <ul>
          <li>🌐 Browse websites</li>
          <li>📧 Send emails (with daily limits)</li>
          <li>🛒 Make purchases (with spending caps)</li>
          <li>📁 Access cloud storage</li>
          <li>⚙ Execute APIs</li>
          <li>📅 Read calendar</li>
        </ul>
        <p>Every toggle is <strong>cryptographically logged</strong> — you always have a full audit trail.</p>
      `,
      openApp: 'permissions',
      closeApps: ['passportMgr'],
    },

    // ── 5: Activity Log ──────────────────────────────────────
    {
      icon: '📜',
      title: 'Activity Log — Full Audit Trail',
      text: `
        <p><strong>Activity Log</strong> records every single action an agent takes.</p>
        <p>Each entry shows:</p>
        <ul>
          <li>✅ / ⚠ / ⛔ Approval status</li>
          <li>Risk score (0–100)</li>
          <li>Gemma AI reasoning behind the decision</li>
          <li>Target URL / service</li>
        </ul>
        <p>Filter by agent, status, or action. <strong>Export to CSV</strong> for compliance reports.</p>
      `,
      openApp: 'activity',
      closeApps: ['permissions'],
    },

    // ── 6: Trust Network ─────────────────────────────────────
    {
      icon: '🕸',
      title: 'Trust Network — Live Reputation Graph',
      text: `
        <p><strong>Trust Network</strong> shows how every agent connects to the AEGIS core and trusted services.</p>
        <p>Each agent's <strong>trust score</strong> updates automatically with every verification:</p>
        <ul>
          <li>+0.5 per approved action</li>
          <li>−2.0 per rejected action</li>
        </ul>
        <p>High-trust agents (score ≥ 70) get more autonomy. Low-trust agents need manual owner approval for sensitive operations.</p>
      `,
      openApp: 'trust',
      closeApps: ['activity'],
    },

    // ── 7: Gemma AI ──────────────────────────────────────────
    {
      icon: '🧠',
      title: 'Gemma AI — The Reasoning Engine',
      text: `
        <p><strong>Gemma AI</strong> is the brain behind every verification decision in AEGIS.</p>
        <p>For every agent request it analyses:</p>
        <ul>
          <li>Does this match the agent's declared permissions?</li>
          <li>Is the spending within limits?</li>
          <li>Does the behaviour match past patterns?</li>
          <li>Is the destination on the allowlist?</li>
        </ul>
        <p>Then it decides: <strong>Approve</strong>, <strong>Warn</strong>, or <strong>Deny</strong> — with full reasoning shown here.</p>
      `,
      openApp: 'gemma',
      closeApps: ['trust'],
    },

    // ── 8: Done ──────────────────────────────────────────────
    {
      icon: '🛡',
      title: "You're All Set!",
      text: `
        <p>That's the full AEGIS system. Quick cheat-sheet:</p>
        <ul>
          <li>📋 <strong>Register Agent</strong> — create a passport</li>
          <li>🖥 <strong>My Agents</strong> — manage all agents</li>
          <li>🛡 <strong>Passport Manager</strong> — view passport card</li>
          <li>🔑 <strong>Permissions</strong> — control capabilities</li>
          <li>📜 <strong>Activity Log</strong> — audit trail</li>
          <li>🕸 <strong>Trust Network</strong> — reputation graph</li>
          <li>🧠 <strong>Gemma AI</strong> — reasoning engine</li>
        </ul>
        <p>You can restart this tour anytime from <strong>Start &rarr; Restart Tutorial</strong>.</p>
      `,
      openApp: null,
      closeApps: ['gemma'],
      isLast: true,
    },
  ];

  /* ── State ────────────────────────────────────────────────── */
  let step    = 0;
  let running = false;

  /* ── localStorage helpers ────────────────────────────────── */
  function isCompleted() {
    try { return localStorage.getItem(LS_KEY) === '1'; } catch(e) { return false; }
  }
  function markCompleted() {
    try { localStorage.setItem(LS_KEY, '1'); } catch(e) {}
  }
  function reset() {
    try { localStorage.removeItem(LS_KEY); } catch(e) {}
  }

  /* ── Public API ──────────────────────────────────────────── */
  function start(force) {
    if (!force && isCompleted()) return;
    // Close any open windows first so tour starts clean
    try { WindowManager.closeAll(); } catch(e) {}
    step    = 0;
    running = true;
    _render();
  }

  function skip() {
    markCompleted();
    _destroy();
  }

  /* ── Navigation ──────────────────────────────────────────── */
  function _next() {
    step++;
    if (step >= STEPS.length) { _finish(); return; }
    _render();
  }

  function _back() {
    if (step > 0) { step--; _render(); }
  }

  function _finish() {
    markCompleted();
    _destroy();
    if (window.playTutorialFinish) playTutorialFinish();
    if (window.notify) {
      notify({
        type: 'success',
        title: 'Tour Complete!',
        text: 'Start by double-clicking Register Agent to create your first AI passport!',
        duration: 6000,
      });
    }
  }

  /* ── Cleanup ─────────────────────────────────────────────── */
  function _destroy() {
    running = false;
    const el = document.getElementById('tut-overlay');
    if (el) {
      el.style.transition = 'opacity 0.25s';
      el.style.opacity    = '0';
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 270);
    }
  }

  /* ── Render ──────────────────────────────────────────────── */
  function _render() {
    if (!running) return;
    const s       = STEPS[step];
    const isFirst = step === 0;
    const isLast  = !!s.isLast;

    // 1. Close apps this step asks to close
    if (s.closeApps && s.closeApps.length) {
      s.closeApps.forEach(id => {
        try { WindowManager.close(id); } catch(e) {}
      });
    }

    // 2. Open the app for this step (force:true so it always re-opens fresh)
    if (s.openApp) {
      try {
        // Position the window on the LEFT side so card on right doesn't overlap
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const size = WindowManager.defaultSizes[s.openApp] || { w: 600, h: 400 };
        // Fit window: max 60% of screen width, leave right side for card
        const maxW  = Math.min(size.w, Math.floor(vw * 0.60));
        const maxH  = Math.min(size.h, Math.floor(vh * 0.78));
        WindowManager.open(s.openApp, { force: true, w: maxW, h: maxH });
        // Move it to top-left area
        const win = WindowManager.openWindows[s.openApp];
        if (win && win.el) {
          win.el.style.left = '100px';
          win.el.style.top  = '50px';
          // Bring tutorial overlay on top of the window
          const overlay = document.getElementById('tut-overlay');
          if (overlay) overlay.style.zIndex = (WindowManager.zCounter + 10);
        }
      } catch(e) { console.warn('[Tutorial] open failed:', e); }
    }

    // 3. Build / update overlay
    let overlay = document.getElementById('tut-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'tut-overlay';
      document.body.appendChild(overlay);
    }
    overlay.style.zIndex = String(WindowManager.zCounter + 10);

    // Progress dots
    const dots = STEPS.map((_, i) => {
      let cls = 'tut-dot';
      if (i === step)     cls += ' tut-dot-active';
      else if (i < step)  cls += ' tut-dot-done';
      return `<span class="${cls}"></span>`;
    }).join('');

    overlay.innerHTML = `
      <div class="tut-card" id="tut-card">
        <div class="tut-card-header">
          <span class="tut-card-icon">${s.icon}</span>
          <span class="tut-card-title">${s.title}</span>
          <button class="tut-card-skip" id="tut-skip">✕ Skip Tour</button>
        </div>
        <div class="tut-card-body">${s.text}</div>
        <div class="tut-card-footer">
          <div class="tut-card-progress">
            <div class="tut-step-lbl">Step ${step + 1} of ${STEPS.length}</div>
            <div class="tut-dots-row">${dots}</div>
          </div>
          <div class="tut-card-btns">
            ${!isFirst ? `<button class="tut-btn tut-btn-back" id="tut-back">← Back</button>` : ''}
            ${isLast
              ? `<button class="tut-btn tut-btn-primary" id="tut-finish">Start Using AEGIS</button>`
              : `<button class="tut-btn tut-btn-primary" id="tut-next">Next →</button>`
            }
          </div>
        </div>
      </div>
    `;

    // Wire buttons
    document.getElementById('tut-skip').onclick = skip;
    const nb = document.getElementById('tut-next');
    const fb = document.getElementById('tut-finish');
    const bb = document.getElementById('tut-back');
    if (nb) nb.onclick = _next;
    if (fb) fb.onclick = _finish;
    if (bb) bb.onclick = _back;

    // Animate in
    const card = document.getElementById('tut-card');
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = 'tutCardIn 0.22s ease-out both';
  }

  return { start, skip, reset, isCompleted, markCompleted };

})();

window.Tutorial = Tutorial;
