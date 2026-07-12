/* AEGIS — My Agents (analogous to "My Computer")
   A tree of all registered agents in the left pane; selected
   agent details (passport card, status, quick actions) in the
   right pane. */

Apps.myComputer = {
  title: 'My Agents',
  icon: '🖥',
  render(container, opts) {
    const renderList = () => {
      const tree = container.querySelector('[data-tree]');
      tree.innerHTML = AEGIS.agents.map(a => `
        <div class="xp-tree-item" data-id="${a.id}">
          <span class="node-icon">${a.trustScore >= 80 ? '✅' : a.trustScore >= 50 ? '🛡' : '⚠'}</span>
          <span>${a.name}</span>
        </div>
      `).join('') || '<div class="xp-tree-item" style="color:#888;cursor:default;">No agents registered yet. Use "Register Agent" to create one.</div>';

      tree.querySelectorAll('[data-id]').forEach(item => {
        item.onclick = () => {
          tree.querySelectorAll('.selected').forEach(s => s.classList.remove('selected'));
          item.classList.add('selected');
          AEGIS.state.selectedAgentId = item.dataset.id;
          renderDetail();
        };
      });

      if (AEGIS.agents.length && !AEGIS.state.selectedAgentId) {
        const first = tree.querySelector('[data-id]');
        if (first) first.click();
      } else if (AEGIS.state.selectedAgentId) {
        const existing = tree.querySelector(`[data-id="${AEGIS.state.selectedAgentId}"]`);
        if (existing) existing.click();
      }
    };

    const renderDetail = () => {
      const detail = container.querySelector('[data-detail]');
      const agent = AEGIS.agents.find(a => a.id === AEGIS.state.selectedAgentId);
      if (!agent) {
        detail.innerHTML = `
          <div class="xp-content" style="padding:40px; text-align:center; color:#888;">
            <div style="font-size:48px; margin-bottom:12px;">🛡</div>
            <div style="font-size:14px; font-weight:bold; color:#003c8c;">No agent selected</div>
            <div style="margin-top:6px;">Select an agent on the left, or register a new one.</div>
            <div style="margin-top:14px;">
              <button class="xp-btn xp-btn-primary" onclick="openWindow('registry')">Register New Agent</button>
            </div>
          </div>
        `;
        return;
      }
      const trustBadgeClass = agent.trustScore >= 80 ? '' : agent.trustScore >= 50 ? 'medium' : agent.trustScore >= 25 ? 'low' : 'low';
      const recent = AEGIS.getActivity({ agentId: agent.id }).slice(0, 6);

      detail.innerHTML = `
        <div class="xp-split-header">Agent: ${agent.name} <span class="trust-badge ${trustBadgeClass}" style="margin-left:8px;">Trust ${agent.trustScore}</span></div>
        <div class="xp-content">
          <div class="stat-grid">
            <div class="stat-tile stat-tile-blue">
              <div class="stat-tile-label">Trust Score</div>
              <div class="stat-tile-value">${agent.trustScore}</div>
              <div class="stat-tile-sub">${agent.trustLevel.toUpperCase()}</div>
            </div>
            <div class="stat-tile stat-tile-green">
              <div class="stat-tile-label">Approved</div>
              <div class="stat-tile-value">${agent.approvedCount}</div>
              <div class="stat-tile-sub">Lifetime</div>
            </div>
            <div class="stat-tile stat-tile-amber">
              <div class="stat-tile-label">Total Activity</div>
              <div class="stat-tile-value">${agent.activityCount}</div>
              <div class="stat-tile-sub">Verifications</div>
            </div>
            <div class="stat-tile stat-tile-red">
              <div class="stat-tile-label">Rejected</div>
              <div class="stat-tile-value">${agent.rejectedCount}</div>
              <div class="stat-tile-sub">By AEGIS / Gemma</div>
            </div>
          </div>

          <div class="xp-panel">
            <div class="xp-panel-header">Identity</div>
            <div class="xp-form-row"><div class="xp-label">Agent Name:</div><div class="xp-input" style="background:#f5f4ec;">${agent.name}</div></div>
            <div class="xp-form-row"><div class="xp-label">Passport ID:</div><div class="xp-input" style="background:#f5f4ec; font-family:'Lucida Console',monospace;">${agent.passportId}</div></div>
            <div class="xp-form-row"><div class="xp-label">Owner:</div><div class="xp-input" style="background:#f5f4ec;">${agent.owner} &lt;${agent.ownerEmail}&gt;</div></div>
            <div class="xp-form-row"><div class="xp-label">Organization:</div><div class="xp-input" style="background:#f5f4ec;">${agent.organization}</div></div>
            <div class="xp-form-row"><div class="xp-label">Model:</div><div class="xp-input" style="background:#f5f4ec;">${agent.model}</div></div>
            <div class="xp-form-row"><div class="xp-label">Public Key:</div><div class="xp-input" style="background:#f5f4ec; font-family:'Lucida Console',monospace;">${agent.publicKey.slice(0,42)}…</div></div>
          </div>

          <div class="xp-panel">
            <div class="xp-panel-header">Recent Activity</div>
            ${recent.map(a => `
              <div class="activity-entry ${a.status}">
                <div class="activity-time">${new Date(a.timestamp).toLocaleTimeString()}</div>
                <div class="activity-icon">${a.icon || '•'}</div>
                <div class="activity-action">${a.action} <span class="activity-target">${a.target}</span></div>
                <div class="activity-status ${a.status}">${a.status}</div>
                <div></div>
              </div>
            `).join('') || '<div style="padding:10px; color:#888; text-align:center;">No recent activity.</div>'}
          </div>

          <div class="xp-panel">
            <div class="xp-panel-header">Quick Actions</div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="xp-btn xp-btn-primary" onclick="openWindow('passportMgr', { agentId: '${agent.id}' })">View Passport</button>
              <button class="xp-btn" onclick="openWindow('permissions', { agentId: '${agent.id}' })">Manage Permissions</button>
              <button class="xp-btn" onclick="openWindow('activity', { agentId: '${agent.id}' })">Full Activity Log</button>
              <button class="xp-btn" onclick="simulateRequest('${agent.id}')">Simulate Verification</button>
              <button class="xp-btn xp-btn-danger" onclick="deleteAgent('${agent.id}')">Revoke Passport</button>
            </div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">File</div>
        <div class="xp-menubar-item">Edit</div>
        <div class="xp-menubar-item">View</div>
        <div class="xp-menubar-item">Tools</div>
        <div class="xp-menubar-item">Help</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn" onclick="openWindow('registry')">📋 Register</div>
        <div class="xp-toolbar-btn" onclick="refreshCurrentWindow()">↻ Refresh</div>
        <div class="xp-toolbar-sep"></div>
        <div class="xp-toolbar-btn" onclick="openWindow('passportMgr')">🛡 Passport</div>
        <div class="xp-toolbar-btn" onclick="openWindow('permissions')">🔒 Permissions</div>
        <div class="xp-toolbar-btn" onclick="openWindow('activity')">📜 Activity</div>
        <div class="xp-toolbar-btn" onclick="openWindow('trust')">🕸 Trust</div>
        <div class="xp-toolbar-btn" onclick="openWindow('gemma')">🧠 Gemma</div>
      </div>
      <div class="xp-split" style="flex:1; min-height:0;">
        <div class="xp-split-left">
          <div class="xp-split-header">Registered Agents (${AEGIS.agents.length})</div>
          <div class="xp-tree" data-tree></div>
        </div>
        <div class="xp-split-right" data-detail></div>
      </div>
      <div class="xp-statusbar">
        <div class="xp-statusbar-section"><span class="pulse-dot"></span> AEGIS Trust Network Online</div>
        <div class="xp-statusbar-section">${AEGIS.agents.length} agents · ${AEGIS.activity.length} verifications</div>
        <div class="xp-statusbar-section">Gemma-2 reasoning engine: ready</div>
      </div>
    `;

    renderList();
  },
};

window.simulateRequest = (agentId) => {
  const agent = AEGIS.getAgent(agentId);
  if (!agent) return;
  const actions = [
    { action: 'PURCHASE', target: 'amazon.in', amount: 1299, icon: '🛒' },
    { action: 'API_CALL', target: 'api.openweathermap.org', icon: '☀' },
    { action: 'READ_DOC', target: 'docs.google.com', icon: '📄' },
    { action: 'BROWSE', target: 'flipkart.com', icon: '📚' },
  ];
  const pick = actions[Math.floor(Math.random() * actions.length)];

  // Run through Gemma (async)
  Promise.resolve(Gemma.analyze({ agent, ...pick })).then(analysis => {
    const status = analysis.decision === 'deny' ? 'rejected'
                  : analysis.decision === 'review' ? 'pending'
                  : 'approved';
    AEGIS.addActivity({
      agentId,
      agentName: agent.name,
      action: pick.action,
      target: pick.target,
      icon: pick.icon,
      amount: pick.amount,
      status,
      reasoning: analysis.summary,
      gemma: analysis,
    });

    openWindow('gemma', { focus: analysis });
    notify({
      type: analysis.decision === 'deny' ? 'error'
           : analysis.decision === 'review' ? 'warn'
           : analysis.decision === 'warn' ? 'warn' : 'success',
      title: `Verification: ${analysis.decision.toUpperCase()}`,
      text: `${agent.name} → ${pick.action} ${pick.target}${pick.amount ? ` (₹${pick.amount})` : ''}. Risk: ${analysis.riskScore}/100.`,
    });
  });
};

window.deleteAgent = (agentId) => {
  const agent = AEGIS.getAgent(agentId);
  if (!agent) return;
  if (!confirm(`Revoke and delete the passport for ${agent.name}? This cannot be undone.`)) return;
  AEGIS.deleteAgent(agentId);
  AEGIS.state.selectedAgentId = null;
  refreshCurrentWindow();
  notify({ type: 'warn', title: 'Passport Revoked', text: `${agent.name} passport deleted.` });
};

window.refreshCurrentWindow = () => {
  const id = AEGIS.state.currentWindow;
  if (!id || !Apps[id]) return;
  const opts = AEGIS.state._currentOpts || {};
  WindowManager.close(id);
  setTimeout(() => WindowManager.open(id, opts), 150);
};
