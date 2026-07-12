/* AEGIS — Activity Log
   Live, filterable list of every verification performed. Each
   entry shows the action, target, status, Gemma reasoning, and
   links back to the agent's passport. */

Apps.activity = {
  title: 'Activity Log',
  icon: '📜',
  render(container, opts) {
    let filter = {
      agentId: opts.agentId || '',
      status: '',
      action: '',
    };

    const renderList = () => {
      const listEl = container.querySelector('[data-list]');
      const entries = AEGIS.getActivity(filter);
      if (!entries.length) {
        listEl.innerHTML = `<div style="padding:40px; text-align:center; color:#888;">No matching activity.</div>`;
        return;
      }
      listEl.innerHTML = `
        <table class="xp-table" style="width:100%;">
          <thead>
            <tr>
              <th style="width:130px;">Timestamp</th>
              <th style="width:30px;"></th>
              <th style="width:160px;">Agent</th>
              <th style="width:120px;">Action</th>
              <th>Target</th>
              <th style="width:90px;">Status</th>
              <th style="width:200px;">Reasoning</th>
              <th style="width:60px;">Risk</th>
            </tr>
          </thead>
          <tbody>
            ${entries.map(e => {
              const a = AEGIS.agents.find(x => x.id === e.agentId);
              const risk = e.gemma?.riskScore ?? (e.status === 'approved' ? 10 : e.status === 'rejected' ? 80 : 50);
              const riskColor = risk >= 70 ? '#c02020' : risk >= 40 ? '#c89020' : '#2d8a2d';
              return `
                <tr>
                  <td style="font-family:'Lucida Console',monospace; font-size:10px;">${new Date(e.timestamp).toLocaleString()}</td>
                  <td style="font-size:14px; text-align:center;">
  ${e.icon || '•'}
</td>
                  <td><strong>${e.agentName}</strong>${a ? `<br><span style="font-size:9px; color:#666;">${a.passportId}</span>` : ''}</td>
                  <td>${e.action}${e.amount ? `<br><span style="font-size:9px; color:#666;">$${e.amount}</span>` : ''}</td>
                  <td style="color:#1f4fb8; word-break:break-all;">${e.target || '—'}</td>
                  <td><span class="activity-status ${e.status}">${e.status}</span></td>
                  <td style="font-size:10px; line-height:1.3;">${e.reasoning || '—'}</td>
                  <td>
                    <div style="display:flex; align-items:center; gap:4px;">
                      <div style="width:30px; height:6px; background:#ddd; border:1px solid #888; position:relative;">
                        <div style="width:${risk}%; height:100%; background:${riskColor};"></div>
                      </div>
                      <span style="font-size:10px; font-weight:bold; color:${riskColor};">${risk}</span>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
    };

    const updateStats = () => {
      const all = AEGIS.activity;
      const today = new Date().toDateString();
      const todayEntries = all.filter(a => new Date(a.timestamp).toDateString() === today);
      const stats = container.querySelector('[data-stats]');
      stats.innerHTML = `
        <div class="stat-grid">
          <div class="stat-tile stat-tile-blue">
            <div class="stat-tile-label">Total</div>
            <div class="stat-tile-value">${all.length}</div>
            <div class="stat-tile-sub">All verifications</div>
          </div>
          <div class="stat-tile stat-tile-green">
            <div class="stat-tile-label">Approved</div>
            <div class="stat-tile-value">${all.filter(a => a.status === 'approved').length}</div>
            <div class="stat-tile-sub">${Math.round(all.filter(a => a.status === 'approved').length / Math.max(all.length, 1) * 100)}% of total</div>
          </div>
          <div class="stat-tile stat-tile-amber">
            <div class="stat-tile-label">Pending</div>
            <div class="stat-tile-value">${all.filter(a => a.status === 'pending').length}</div>
            <div class="stat-tile-sub">Awaiting owner</div>
          </div>
          <div class="stat-tile stat-tile-red">
            <div class="stat-tile-label">Rejected</div>
            <div class="stat-tile-value">${all.filter(a => a.status === 'rejected').length}</div>
            <div class="stat-tile-sub">${Math.round(all.filter(a => a.status === 'rejected').length / Math.max(all.length, 1) * 100)}% of total</div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">File</div>
        <div class="xp-menubar-item">View</div>
        <div class="xp-menubar-item">Tools</div>
        <div class="xp-menubar-item">Help</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn" onclick="simulateRandomRequest()">Simulate Request</div>
        <div class="xp-toolbar-btn" onclick="exportActivityLog()">📤 Export CSV</div>
        <div class="xp-toolbar-btn" onclick="refreshCurrentWindow()">↻ Refresh</div>
        <div class="xp-toolbar-sep"></div>
        <div class="xp-toolbar-btn">⚙ Filters</div>
      </div>
      <div class="xp-addressbar">
        <span class="label">Filter:</span>
        <select class="xp-select" data-filter-agent style="max-width:200px;">
          <option value="">All Agents</option>
          ${AEGIS.agents.map(a => `<option value="${a.id}" ${filter.agentId === a.id ? 'selected' : ''}>${a.name}</option>`).join('')}
        </select>
        <select class="xp-select" data-filter-status style="max-width:140px;">
          <option value="">All Status</option>
          <option value="approved" ${filter.status === 'approved' ? 'selected' : ''}>Approved</option>
          <option value="rejected" ${filter.status === 'rejected' ? 'selected' : ''}>Rejected</option>
          <option value="pending" ${filter.status === 'pending' ? 'selected' : ''}>Pending</option>
        </select>
        <input class="xp-input" data-filter-action placeholder="Action (e.g. PURCHASE, EMAIL)" value="${filter.action}" style="max-width:200px;">
        <button class="xp-btn" data-clear-filters>Clear</button>
      </div>
      <div data-stats style="padding:6px 10px 0;"></div>
      <div data-list class="xp-content xp-content-flush" style="padding:10px; background:#fff;"></div>
      <div class="marquee">
        <div class="marquee-content">
          <span>🔒 AEGIS Live: ${AEGIS.networkStats.activeAgents} active agents</span>
          <span>🛡 Trust Network: ${AEGIS.agents.length} passports issued</span>
          <span>🧠 Gemma engine: ready</span>
          <span>📊 ${AEGIS.networkStats.totalVerifications} total verifications</span>
          <span>✅ ${AEGIS.networkStats.approvedToday} approved today</span>
          <span>❌ ${AEGIS.networkStats.rejectedToday} rejected today</span>
          <span>🔔 ${AEGIS.networkStats.pendingNow} pending owner approval</span>
        </div>
      </div>
    `;

    container.querySelector('[data-filter-agent]').onchange = (e) => { filter.agentId = e.target.value; renderList(); };
    container.querySelector('[data-filter-status]').onchange = (e) => { filter.status = e.target.value; renderList(); };
    container.querySelector('[data-filter-action]').oninput = (e) => { filter.action = e.target.value; renderList(); };
    container.querySelector('[data-clear-filters]').onclick = () => {
      filter = { agentId: '', status: '', action: '' };
      refreshCurrentWindow();
    };

    updateStats();
    renderList();
  },
};

window.simulateRandomRequest = () => {
  if (!AEGIS.agents.length) {
    notify({ type: 'warn', title: 'No Agents', text: 'Register an agent first.' });
    return;
  }
  const a = AEGIS.agents[Math.floor(Math.random() * AEGIS.agents.length)];
  simulateRequest(a.id);
};

window.exportActivityLog = () => {
  const rows = [['Timestamp', 'Agent', 'Passport', 'Action', 'Target', 'Status', 'Amount', 'Risk', 'Reasoning']];
  AEGIS.activity.forEach(a => {
    const agent = AEGIS.agents.find(x => x.id === a.agentId);
    rows.push([
      new Date(a.timestamp).toISOString(),
      a.agentName,
      agent?.passportId || '',
      a.action,
      a.target || '',
      a.status,
      a.amount || '',
      a.gemma?.riskScore || '',
      (a.reasoning || '').replace(/"/g, '""'),
    ]);
  });
  const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `aegis_activity_${Date.now()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  notify({ type: 'success', title: 'Activity Exported', text: 'CSV downloaded.' });
};
