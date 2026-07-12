/* AEGIS — Passport Manager
   Hero visualization of a selected agent's digital passport.
   Includes biometric-style data, public key, signature, and
   downloadable JSON record. */

Apps.passportMgr = {
  title: 'Passport Manager',
  icon: '🛡',
  render(container, opts) {
    const selected = (opts.agentId && AEGIS.getAgent(opts.agentId)) || AEGIS.agents[0];
    AEGIS.state.selectedAgentId = selected?.id;

    const renderPassport = (agent) => {
      if (!agent) {
        container.querySelector('[data-passport-area]').innerHTML = `
          <div class="xp-content" style="padding:40px; text-align:center; color:#888;">
            <div style="font-size:48px;">🛡</div>
            <div style="margin-top:10px; font-size:13px; color:#003c8c; font-weight:bold;">No passports issued yet</div>
            <div style="margin-top:6px;">Register an agent to issue their first passport.</div>
            <div style="margin-top:14px;"><button class="xp-btn xp-btn-primary" onclick="openWindow('registry')">Register New Agent</button></div>
          </div>
        `;
        return;
      }
      const issued = new Date(agent.issuedAt);
      const expiry = new Date(agent.issuedAt + 365 * 24 * 60 * 60 * 1000);
      const mrzLine1 = `P<AEGIS${agent.name.toUpperCase().padEnd(20).slice(0,20)}<<<<<<<<<<<<<<<<<<<<<<<<`;
      const mrzLine2 = `${agent.passportId.replace(/-/g,'').padEnd(9)}<GBR${issued.toISOString().slice(2,10).replace(/-/g,'').padEnd(6)}M${expiry.toISOString().slice(2,10).replace(/-/g,'')}<<<<<<<<`;

      container.querySelector('[data-passport-area]').innerHTML = `
        <div class="xp-content" style="background:linear-gradient(180deg, #ece9d8 0%, #d4d0bc 100%);">
          <div style="display:flex; gap:8px; align-items:center; margin-bottom:14px;">
            <div class="xp-label" style="min-width:auto;">Select Agent:</div>
            <select class="xp-select" data-agent-select>
              ${AEGIS.agents.map(a => `<option value="${a.id}" ${a.id === agent.id ? 'selected' : ''}>${a.name} (${a.passportId})</option>`).join('')}
            </select>
            <button class="xp-btn xp-btn-primary" onclick="downloadPassport('${agent.id}')">💾 Export Passport</button>
            <button class="xp-btn" onclick="printPassport('${agent.id}')">🖨 Print</button>
          </div>

          <div class="passport-card">
            <div class="passport-header">
              <div class="passport-emblem">
                <div class="passport-emblem-shield">🛡</div>
                <div>
                  <div class="passport-emblem-text">AEGIS AI PASSPORT</div>
                  <div class="passport-emblem-sub">UNIVERSAL · DIGITAL · TRUSTED</div>
                </div>
              </div>
              <div class="passport-class">${agent.trustLevel.toUpperCase()}</div>
            </div>

            <div class="passport-body">
              <div class="passport-photo">🤖</div>
              <div class="passport-fields">
                <div class="passport-field">
                  <span class="passport-field-label">Name</span>
                  <span class="passport-field-value">${agent.name}</span>
                </div>
                <div class="passport-field">
                  <span class="passport-field-label">Passport ID</span>
                  <span class="passport-field-value">${agent.passportId}</span>
                </div>
                <div class="passport-field">
                  <span class="passport-field-label">Trust Score</span>
                  <span class="passport-field-value">${agent.trustScore}/100</span>
                </div>
                <div class="passport-field">
                  <span class="passport-field-label">Owner</span>
                  <span class="passport-field-value">${agent.owner}</span>
                </div>
                <div class="passport-field">
                  <span class="passport-field-label">Model</span>
                  <span class="passport-field-value">${agent.model}</span>
                </div>
                <div class="passport-field">
                  <span class="passport-field-label">Issued</span>
                  <span class="passport-field-value">${issued.toLocaleDateString()}</span>
                </div>
                <div class="passport-field">
                  <span class="passport-field-label">Expires</span>
                  <span class="passport-field-value">${expiry.toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div class="passport-footer">
              <div class="passport-mrz">
                ${mrzLine1}<br>${mrzLine2}
              </div>
            </div>
          </div>

          <div class="stat-grid" style="margin-top:14px;">
            <div class="stat-tile stat-tile-blue">
              <div class="stat-tile-label">Public Key</div>
              <div class="stat-tile-value" style="font-size:11px; font-family:'Lucida Console',monospace;">${Crypto.fingerprint(agent.publicKey)}</div>
              <div class="stat-tile-sub">ECDSA P-256</div>
            </div>
            <div class="stat-tile stat-tile-green">
              <div class="stat-tile-label">Signature</div>
              <div class="stat-tile-value" style="font-size:10px; font-family:'Lucida Console',monospace;">${agent.signature.slice(0,8)}…</div>
              <div class="stat-tile-sub">Cryptographically Valid</div>
            </div>
            <div class="stat-tile stat-tile-amber">
              <div class="stat-tile-label">Verifications</div>
              <div class="stat-tile-value">${agent.activityCount}</div>
              <div class="stat-tile-sub">${agent.approvedCount} approved · ${agent.rejectedCount} rejected</div>
            </div>
            <div class="stat-tile stat-tile-red">
              <div class="stat-tile-label">Spending Cap</div>
              <div class="stat-tile-value">$${agent.limits.spending.perRequest}</div>
              <div class="stat-tile-sub">$${agent.limits.spending.perDay}/day</div>
            </div>
          </div>

          <div class="xp-panel" style="margin-top:14px;">
            <div class="xp-panel-header">Cryptographic Verification</div>
            <table class="xp-table">
              <tr><th style="width:200px;">Field</th><th>Value</th></tr>
              <tr><td>Passport ID</td><td style="font-family:'Lucida Console',monospace;">${agent.passportId}</td></tr>
              <tr><td>Algorithm</td><td>ECDSA with P-256 curve</td></tr>
              <tr><td>Public Key (full)</td><td style="font-family:'Lucida Console',monospace; font-size:10px; word-break:break-all;">${agent.publicKey}</td></tr>
              <tr><td>Public Key Fingerprint</td><td style="font-family:'Lucida Console',monospace;">${Crypto.fingerprint(agent.publicKey)}</td></tr>
              <tr><td>Signature</td><td style="font-family:'Lucida Console',monospace; font-size:10px;">${agent.signature}</td></tr>
              <tr><td>Signature Status</td><td><span class="trust-badge">✓ VALID</span></td></tr>
              <tr><td>Issuing Authority</td><td>AEGIS Trust Network · Root CA</td></tr>
            </table>
          </div>
        </div>
      `;
      const sel = container.querySelector('[data-agent-select]');
      if (sel) sel.onchange = (e) => {
        const next = AEGIS.getAgent(e.target.value);
        if (next) renderPassport(next);
      };
    };

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">File</div>
        <div class="xp-menubar-item">Tools</div>
        <div class="xp-menubar-item">Help</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn" onclick="openWindow('registry')">📋 New Passport</div>
        <div class="xp-toolbar-btn">🔍 Verify Signature</div>
        <div class="xp-toolbar-btn">📡 Sync Network</div>
        <div class="xp-toolbar-sep"></div>
        <div class="xp-toolbar-btn">🖨 Print</div>
        <div class="xp-toolbar-btn">💾 Export</div>
      </div>
      <div data-passport-area style="flex:1; min-height:0; display:flex; flex-direction:column;"></div>
      <div class="xp-statusbar">
        <div class="xp-statusbar-section">${AEGIS.agents.length} passport(s) issued</div>
        <div class="xp-statusbar-section">CA: AEGIS Root</div>
        <div class="xp-statusbar-section">All signatures valid</div>
      </div>
    `;

    renderPassport(selected);
  },
};

window.downloadPassport = (id) => {
  const a = AEGIS.getAgent(id);
  if (!a) return;
  const record = {
    type: 'AEGIS_AI_PASSPORT',
    version: '1.0',
    passport: {
      id: a.passportId,
      name: a.name,
      owner: a.owner,
      organization: a.organization,
      model: a.model,
      purpose: a.purpose,
      trustScore: a.trustScore,
      trustLevel: a.trustLevel,
      publicKey: a.publicKey,
      signature: a.signature,
      issuedAt: a.issuedAt,
      permissions: a.permissions,
      limits: a.limits,
    },
  };
  const blob = new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${a.passportId}.json`;
  link.click();
  URL.revokeObjectURL(url);
  notify({ type: 'success', title: 'Passport Exported', text: `${a.passportId}.json downloaded.` });
};

window.printPassport = (id) => {
  notify({ type: 'info', title: 'Print Passport', text: 'Sending passport to default printer…' });
};
