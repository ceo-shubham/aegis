/* AEGIS — Gemma AI Console
   Terminal-styled console showing Gemma's reasoning for each
   verification. Optionally receives a "focus" analysis to
   feature it on open. */

Apps.gemma = {
  title: 'Gemma AI Reasoning Engine',
  icon: '🧠',
  render(container, opts) {
    const focus = opts.focus;
    const log = [];

    // Add initial system messages
    const stamp = () => new Date().toLocaleTimeString();
    log.push({ t: stamp(), kind: 'ai', text: 'Gemma AI v2.7b-aegis-tuned online · reasoning engine ready' });
    log.push({ t: stamp(), kind: 'ok', text: 'Connected to AEGIS Trust Network · 4 partner domains reachable' });
    log.push({ t: stamp(), kind: 'ai', text: 'Awaiting verification requests. Type "analyze" to demo, or use the Simulate button.' });

    if (focus) {
      log.push({ t: stamp(), kind: 'ai', text: `Incoming verification: ${focus.action} → ${focus.target || 'resource'}` });
      log.push({ t: stamp(), kind: 'reasoning', text: 'Loading agent context...' });
      log.push({ t: stamp(), kind: 'reasoning', text: `Agent trust score: ${focus.riskScore} (${focus.riskLevel})` });
      focus.findings.forEach(f => {
        const kind = f.severity === 'critical' || f.severity === 'high' ? 'err'
                    : f.severity === 'medium' ? 'warn'
                    : 'ok';
        log.push({ t: stamp(), kind, text: `[${f.severity.toUpperCase()}] ${f.text}` });
      });
      log.push({ t: stamp(), kind: 'ai', text: `Decision: ${focus.decision.toUpperCase()} — ${focus.summary}` });
      log.push({ t: stamp(), kind: 'reasoning', text: `Recommendation: ${focus.recommendation}` });
    }

    const renderLog = () => {
      const c = container.querySelector('[data-log]');
      c.innerHTML = log.map(l => `
        <div class="gemma-line">
          <span class="gemma-time">[${l.t}]</span>
          <span class="gemma-prompt">Gemma&gt;</span>
          <span class="gemma-content ${l.kind}">${l.text}</span>
        </div>
      `).join('') + '<div class="gemma-line"><span class="gemma-time">[' + stamp() + ']</span><span class="gemma-prompt">Gemma&gt;</span><span class="gemma-content"><span class="gemma-cursor"></span></span></div>';
      c.scrollTop = c.scrollHeight;
    };

    const renderFocus = () => {
      const el = container.querySelector('[data-focus]');
      if (!focus) {
        el.innerHTML = `
          <div class="xp-content" style="padding:20px; text-align:center; color:#888;">
            <div style="font-size:40px;">🧠</div>
            <div style="margin-top:8px; font-size:12px; color:#003c8c; font-weight:bold;">No active reasoning session</div>
            <div style="margin-top:4px; font-size:10px;">Trigger a verification from the Activity Log or My Agents window.</div>
            <div style="margin-top:14px;">
              <button class="xp-btn xp-btn-primary" onclick="simulateRandomRequest()">Simulate Verification</button>
            </div>
          </div>
        `;
        return;
      }

      const decisionClass = focus.decision === 'approve' ? 'approve'
                          : focus.decision === 'warn' ? 'warn'
                          : focus.decision === 'review' ? 'review' : 'deny';
      el.innerHTML = `
        <div class="xp-content" style="padding:14px;">
          <div class="gemma-reasoning-card">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="font-size:32px;">🧠</div>
              <div style="flex:1;">
                <div style="font-weight:bold; color:#6cb6ff; font-size:13px;">Gemma Live Analysis</div>
                <div style="font-size:10px; color:#888;">Model: ${focus.modelVersion}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:24px; font-weight:bold; color:#6cb6ff;">${focus.riskScore}<span style="font-size:11px; color:#888;">/100</span></div>
                <div style="font-size:9px; color:#888;">RISK</div>
              </div>
            </div>

            <div class="gemma-risk-bar">
              <span>Risk:</span>
              <div class="gemma-risk-track">
                <div class="gemma-risk-fill" style="width:${focus.riskScore}%;"></div>
              </div>
              <span style="text-transform:uppercase; color:#fff;">${focus.riskLevel}</span>
            </div>

            <div style="background:rgba(0,0,0,0.3); padding:8px; border-left:2px solid #6cb6ff; margin:8px 0; font-style:italic;">
              "${focus.summary}"
            </div>

            <div style="font-size:11px;">
              <div style="font-weight:bold; color:#6cb6ff; margin-bottom:4px;">Findings:</div>
              ${focus.findings.map(f => `
                <div style="display:flex; align-items:flex-start; gap:6px; margin-bottom:3px;">
                  <span style="color:${f.severity === 'critical' || f.severity === 'high' ? '#e08585' : f.severity === 'medium' ? '#e8b545' : '#6cd06c'}; font-weight:bold; min-width:60px;">[${f.severity.toUpperCase()}]</span>
                  <span>${f.text}</span>
                </div>
              `).join('')}
            </div>

            <div style="margin-top:10px;">
              <span class="gemma-decision ${decisionClass}">${focus.decision}</span>
              <span style="margin-left:8px; color:#888; font-size:10px;">${focus.recommendation}</span>
            </div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">Session</div>
        <div class="xp-menubar-item">Tools</div>
        <div class="xp-menubar-item">Help</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn" onclick="simulateRandomRequest()">Simulate Request</div>
        <div class="xp-toolbar-btn" onclick="clearGemmaLog()">⌫ Clear Log</div>
        <div class="xp-toolbar-btn">📊 Stats</div>
        <div class="xp-toolbar-btn">⚙ Settings</div>
      </div>
      <div class="xp-split" style="flex:1; min-height:0;">
        <div class="xp-split-right" data-focus style="background:#0a0a1e; border-left:1px solid #0051d0; width:280px;"></div>
        <div class="xp-split-left" style="flex:1; background:#000; border-right:none; display:flex; flex-direction:column;">
          <div class="xp-split-header" style="background:linear-gradient(180deg,#3a3a3a 0%,#1a1a1a 100%); color:#6cb6ff; border-bottom:1px solid #444;">🧠 Gemma Reasoning Stream</div>
          <div class="gemma-console" data-log></div>
        </div>
      </div>
      <div class="xp-statusbar" style="background:linear-gradient(180deg,#1a1a1a 0%,#0a0a0a 100%); color:#6cb6ff; border-top:1px solid #444;">
        <div class="xp-statusbar-section" style="background:transparent; color:#6cb6ff;">🧠 Gemma 2-27B · AEGIS-tuned</div>
        <div class="xp-statusbar-section" style="background:transparent; color:#6cd06c;"><span class="pulse-dot"></span> Online · 0ms latency</div>
      </div>
    `;

    renderFocus();
    renderLog();

    // Animate additional Gemma messages for atmosphere
    let n = 0;
    const tickMessages = [
      'Trust score for ARIA-7 increased to 93 (+1) — 1847 successful verifications.',
      'New partner domain registered: cloudflare.com',
      'Cross-checking certificate chain for AEGIS Root CA…',
      'Geo-distribution check: agents currently active in 12 regions.',
      'Gemma model warm-up: cache hit 99.2% — performance nominal.',
      'Policy sync: owner limits reconciled with edge nodes.',
    ];
    const interval = setInterval(() => {
      if (n >= tickMessages.length) { clearInterval(interval); return; }
      log.push({ t: stamp(), kind: n % 3 === 0 ? 'ok' : n % 3 === 1 ? 'ai' : 'reasoning', text: tickMessages[n] });
      renderLog();
      n++;
    }, 3500);

    Apps.gemma._interval = interval;
  },
  onClose() {
    if (Apps.gemma._interval) clearInterval(Apps.gemma._interval);
  },
};

window.clearGemmaLog = () => {
  refreshCurrentWindow();
};
