/* AEGIS — Permissions Manager
   Granular, per-capability controls. Owner can enable, scope, and
   throttle each permission independently. */

Apps.permissions = {
  title: 'Permissions & Access Control',
  icon: '🔒',
  render(container, opts) {
    const selected = (opts.agentId && AEGIS.getAgent(opts.agentId)) || AEGIS.agents[0];
    if (selected) AEGIS.state.selectedAgentId = selected.id;

    const permMeta = {
      browseWebsites: { icon: '🌐', title: 'Browse Websites', desc: 'Access public and authenticated websites via HTTP/HTTPS.' },
      readDocuments: { icon: '📄', title: 'Read Documents', desc: 'Open, parse, and summarize files (PDF, DOC, TXT, etc).' },
      sendEmails: { icon: '✉', title: 'Send Emails', desc: 'Compose, send, and reply to email on the owner\'s behalf.' },
      accessCalendar: { icon: '📅', title: 'Access Calendar', desc: 'Read and modify calendar events.' },
      makePurchases: { icon: '🛒', title: 'Make Purchases', desc: 'Execute financial transactions on approved merchants.' },
      executeAPIs: { icon: '⚙', title: 'Execute API Calls', desc: 'Make REST/GraphQL calls to external services.' },
      accessCloudStorage: { icon: '☁', title: 'Access Cloud Storage', desc: 'Read/write files in connected cloud drives.' },
      interactServices: { icon: '🔌', title: 'Interact with Services', desc: 'Authenticate and use 3rd-party integrations.' },
    };

    const renderPerms = (agent) => {
      if (!agent) {
        container.querySelector('[data-perm-area]').innerHTML = `
          <div class="xp-content" style="padding:40px; text-align:center; color:#888;">
            <div style="font-size:48px;">🔒</div>
            <div style="margin-top:10px; font-size:13px; color:#003c8c; font-weight:bold;">No agent selected</div>
            <div style="margin-top:6px;">Register an agent to configure permissions.</div>
            <div style="margin-top:14px;"><button class="xp-btn xp-btn-primary" onclick="openWindow('registry')">Register Agent</button></div>
          </div>
        `;
        return;
      }

      const enabledCount = Object.values(agent.permissions).filter(p => p.enabled).length;
      const totalCount = Object.keys(agent.permissions).length;

      container.querySelector('[data-perm-area]').innerHTML = `
        <div class="xp-content" style="background:linear-gradient(180deg, #f5f4ec 0%, #ece9d8 100%);">
          <div style="display:flex; gap:8px; align-items:center; margin-bottom:14px;">
            <div class="xp-label" style="min-width:auto;">Agent:</div>
            <select class="xp-select" data-agent-select style="max-width:300px;">
              ${AEGIS.agents.map(a => `<option value="${a.id}" ${a.id === agent.id ? 'selected' : ''}>${a.name}</option>`).join('')}
            </select>
            <div class="trust-badge ${agent.trustScore >= 70 ? '' : 'medium'}" style="margin-left:auto;">Trust ${agent.trustScore}</div>
          </div>

          <div class="stat-grid">
            <div class="stat-tile stat-tile-blue">
              <div class="stat-tile-label">Active Permissions</div>
              <div class="stat-tile-value">${enabledCount}/${totalCount}</div>
              <div class="stat-tile-sub">Capabilities granted</div>
            </div>
            <div class="stat-tile stat-tile-amber">
              <div class="stat-tile-label">Spending Cap</div>
              <div class="stat-tile-value">$${agent.limits.spending.perRequest}</div>
              <div class="stat-tile-sub">$${agent.limits.spending.perDay}/day</div>
            </div>
            <div class="stat-tile stat-tile-green">
              <div class="stat-tile-label">Trust Score</div>
              <div class="stat-tile-value">${agent.trustScore}</div>
              <div class="stat-tile-sub">${agent.trustLevel}</div>
            </div>
            <div class="stat-tile stat-tile-red">
              <div class="stat-tile-label">Rejections</div>
              <div class="stat-tile-value">${agent.rejectedCount}</div>
              <div class="stat-tile-sub">Last 30 days</div>
            </div>
          </div>

          <div class="xp-group" style="margin-top:6px;">
            <div class="xp-group-legend">Capability Matrix</div>
            <div class="perm-grid">
              ${Object.entries(permMeta).map(([key, meta]) => {
                const p = agent.permissions[key];
                return `
                  <div class="perm-card ${p.enabled ? 'enabled' : ''}">
                    <div class="perm-card-header">
                      <div class="perm-card-icon">${meta.icon}</div>
                      <div class="perm-card-title">${meta.title}</div>
                      <label class="xp-checkbox" style="margin-left:auto;">
                        <input type="checkbox" data-perm="${key}" ${p.enabled ? 'checked' : ''}>
                        <div class="box">${p.enabled ? '✓' : ''}</div>
                      </label>
                    </div>
                    <div class="perm-card-desc">${meta.desc}</div>
                    <div class="perm-card-controls">
                      <span>Scope:</span>
                      <select class="xp-select" data-scope="${key}" style="font-size:10px; padding:1px 2px;">
                        <option ${p.scope === 'read-only' ? 'selected' : ''}>read-only</option>
                        <option ${p.scope === 'safe' ? 'selected' : ''}>safe</option>
                        <option ${p.scope === 'owned' ? 'selected' : ''}>owned</option>
                        <option ${p.scope === 'draft-only' ? 'selected' : ''}>draft-only</option>
                        <option ${p.scope === 'pre-approved' ? 'selected' : ''}>pre-approved</option>
                        <option ${p.scope === 'unrestricted' ? 'selected' : ''}>unrestricted</option>
                      </select>
                    </div>
                    ${p.dailyLimit ? `<div class="perm-card-controls"><span>Daily cap:</span><input class="xp-input" type="number" data-limit="${key}" value="${p.dailyLimit}" style="max-width:60px; font-size:10px; padding:1px 2px;"></div>` : ''}
                    ${p.requireApproval ? `<div class="perm-card-controls"><span>Approval over $</span><input class="xp-input" type="number" data-approval="${key}" value="${p.requireApproval}" style="max-width:60px; font-size:10px; padding:1px 2px;"></div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="xp-panel">
            <div class="xp-panel-header">Spending Controls</div>
            <div class="xp-form-row"><div class="xp-label">Per Request:</div><div style="display:flex; align-items:center; gap:4px;"><span>$</span><input class="xp-input" type="number" data-limit="perRequest" value="${agent.limits.spending.perRequest}" style="max-width:120px;"></div></div>
            <div class="xp-form-row"><div class="xp-label">Per Day:</div><div style="display:flex; align-items:center; gap:4px;"><span>$</span><input class="xp-input" type="number" data-limit="perDay" value="${agent.limits.spending.perDay}" style="max-width:120px;"></div></div>
          </div>

          <div style="display:flex; gap:6px; margin-top:10px;">
            <button class="xp-btn xp-btn-primary" data-save>💾 Save Changes</button>
            <button class="xp-btn" onclick="resetPerms('${agent.id}')">↺ Reset to Defaults</button>
            <button class="xp-btn xp-btn-danger" onclick="revokeAll('${agent.id}')">⛔ Revoke All Permissions</button>
          </div>
        </div>
      `;

      // Wire events
      const sel = container.querySelector('[data-agent-select]');
      sel.onchange = (e) => renderPerms(AEGIS.getAgent(e.target.value));

      container.querySelectorAll('[data-perm]').forEach(el => {
        el.onchange = (e) => {
          const card = e.target.closest('.perm-card');
          const box = card.querySelector('.box');
          if (e.target.checked) { box.textContent = '✓'; card.classList.add('enabled'); }
          else { box.textContent = ''; card.classList.remove('enabled'); }
        };
      });

      container.querySelector('[data-save]').onclick = () => {
        const a = AEGIS.getAgent(agent.id);
        container.querySelectorAll('[data-perm]').forEach(el => {
          a.permissions[el.dataset.perm].enabled = el.checked;
        });
        container.querySelectorAll('[data-scope]').forEach(el => {
          if (a.permissions[el.dataset.scope]) a.permissions[el.dataset.scope].scope = el.value;
        });
        container.querySelectorAll('[data-limit]').forEach(el => {
          const k = el.dataset.limit;
          if (a.permissions[k] && a.permissions[k].dailyLimit !== undefined) a.permissions[k].dailyLimit = parseInt(el.value);
          if (k === 'perRequest') a.limits.spending.perRequest = parseInt(el.value);
          if (k === 'perDay') a.limits.spending.perDay = parseInt(el.value);
        });
        container.querySelectorAll('[data-approval]').forEach(el => {
          const k = el.dataset.approval;
          if (a.permissions[k]) a.permissions[k].requireApproval = parseInt(el.value);
        });
        AEGIS.save();
        notify({ type: 'success', title: 'Permissions Saved', text: `Updated ${a.name}'s capability matrix.` });
      };
    };

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">File</div>
        <div class="xp-menubar-item">Edit</div>
        <div class="xp-menubar-item">View</div>
        <div class="xp-menubar-item">Help</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn">💾 Save</div>
        <div class="xp-toolbar-btn">↺ Reset</div>
        <div class="xp-toolbar-sep"></div>
        <div class="xp-toolbar-btn">📋 Audit Log</div>
        <div class="xp-toolbar-btn">📤 Export Policy</div>
      </div>
      <div data-perm-area style="flex:1; min-height:0; display:flex; flex-direction:column;"></div>
      <div class="xp-statusbar">
        <div class="xp-statusbar-section">Granular per-capability controls</div>
        <div class="xp-statusbar-section">Changes log to AEGIS audit trail</div>
      </div>
    `;
    renderPerms(selected);
  },
};

window.resetPerms = (id) => {
  const a = AEGIS.getAgent(id);
  if (!a) return;
  a.permissions = AEGIS.defaultPermissions();
  AEGIS.save();
  refreshCurrentWindow();
  notify({ type: 'info', title: 'Reset', text: 'Permissions reset to defaults.' });
};

window.revokeAll = (id) => {
  const a = AEGIS.getAgent(id);
  if (!a) return;
  if (!confirm(`Revoke ALL permissions for ${a.name}?`)) return;
  Object.keys(a.permissions).forEach(k => a.permissions[k].enabled = false);
  AEGIS.save();
  AEGIS.addActivity({
    agentId: a.id, agentName: a.name,
    action: 'ALL_PERMS_REVOKED', target: 'AEGIS', status: 'approved',
    reasoning: 'Owner revoked all permissions.',
  });
  refreshCurrentWindow();
  notify({ type: 'warn', title: 'All Permissions Revoked', text: `${a.name} is now in lock-down mode.` });
};
