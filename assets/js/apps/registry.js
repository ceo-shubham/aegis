/* AEGIS — Register Agent Wizard
   Multi-step Y2K-style registration flow. Owner fills in identity,
   selects a base permission profile, and the system issues a
   signed passport. */

Apps.registry = {
  title: 'Register New AI Agent',
  icon: '📋',
  render(container, opts) {
    let step = 0;
    const form = {
      name: '',
      purpose: '',
      organization: '',
      owner: '',
      ownerEmail: '',
      model: 'Gemma-2 27B',
      preset: 'reader',
    };
    const presets = {
      reader: { label: '📚 Read-Only Researcher', desc: 'Browse web, read documents, query public APIs.', perms: { browseWebsites: true, readDocuments: true, sendEmails: false, accessCalendar: true, makePurchases: false, executeAPIs: true, accessCloudStorage: false, interactServices: true } },
      shopper: { label: '🛒 E-Commerce Agent', desc: 'Browse, compare, and purchase within budget.', perms: { browseWebsites: true, readDocuments: true, sendEmails: false, accessCalendar: false, makePurchases: true, executeAPIs: true, accessCloudStorage: true, interactServices: true } },
      assistant: { label: '✉ Executive Assistant', desc: 'Schedule meetings, send emails on approval.', perms: { browseWebsites: true, readDocuments: true, sendEmails: true, accessCalendar: true, makePurchases: false, executeAPIs: true, accessCloudStorage: true, interactServices: true } },
      devops: { label: '⚙ DevOps / SRE', desc: 'Cloud, APIs, infrastructure automation.', perms: { browseWebsites: true, readDocuments: true, sendEmails: false, accessCalendar: false, makePurchases: false, executeAPIs: true, accessCloudStorage: true, interactServices: true } },
    };

    const stepHTML = [
      // Step 0: Identity
      () => `
        <div style="font-size:13px; color:#003c8c; font-weight:bold; margin-bottom:8px;">👤 Step 1: Agent Identity</div>
        <div style="font-size:11px; color:#333; margin-bottom:14px;">Provide the basic details that will be cryptographically bound to the passport.</div>
        <div class="xp-form-row"><div class="xp-label">Agent Name:</div><input class="xp-input" data-field="name" placeholder="e.g. ARIA-7" value="${form.name}"></div>
        <div class="xp-form-row"><div class="xp-label">Purpose:</div><textarea class="xp-textarea" data-field="purpose" placeholder="What is this agent being created to do?">${form.purpose}</textarea></div>
        <div class="xp-form-row"><div class="xp-label">Organization:</div><input class="xp-input" data-field="organization" placeholder="e.g. Acme Corp" value="${form.organization}"></div>
        <div class="xp-form-row"><div class="xp-label">Owner:</div><input class="xp-input" data-field="owner" placeholder="Full name" value="${form.owner}"></div>
        <div class="xp-form-row"><div class="xp-label">Owner Email:</div><input class="xp-input" data-field="ownerEmail" placeholder="you@company.com" value="${form.ownerEmail}"></div>
        <div class="xp-form-row"><div class="xp-label">Base Model:</div>
          <select class="xp-select" data-field="model">
            <option ${form.model === 'Gemma-2 27B' ? 'selected' : ''}>Gemma-2 27B</option>
            <option ${form.model === 'Gemma-2 9B' ? 'selected' : ''}>Gemma-2 9B</option>
            <option ${form.model === 'GPT-4o' ? 'selected' : ''}>GPT-4o</option>
            <option ${form.model === 'Claude-Sonnet' ? 'selected' : ''}>Claude-Sonnet</option>
            <option ${form.model === 'Custom' ? 'selected' : ''}>Custom</option>
          </select>
        </div>
      `,
      // Step 1: Permission preset
      () => `
        <div style="font-size:13px; color:#003c8c; font-weight:bold; margin-bottom:8px;">🛡 Step 2: Permission Profile</div>
        <div style="font-size:11px; color:#333; margin-bottom:14px;">Choose a starting permission profile. You can fine-tune individual capabilities in the next step.</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          ${Object.entries(presets).map(([k, p]) => `
            <label class="xp-radio" style="display:flex; padding:10px; border:2px solid ${form.preset === k ? '#1f4fb8' : '#aaa'}; background:${form.preset === k ? '#e8f0fc' : '#f5f4ec'}; cursor:pointer; gap:8px; align-items:flex-start;">
              <input type="radio" name="preset" value="${k}" ${form.preset === k ? 'checked' : ''} data-preset="${k}">
              <div>
                <div style="font-weight:bold; color:#003c8c;">${p.label}</div>
                <div style="font-size:10px; color:#333; margin-top:2px;">${p.desc}</div>
              </div>
            </label>
          `).join('')}
        </div>
        <div class="xp-group" style="margin-top:14px;">
          <div class="xp-group-legend">Granted by Preset</div>
          <div class="perm-grid" style="grid-template-columns:1fr 1fr;">
            ${Object.entries(presets[form.preset].perms).map(([k, v]) => `
              <div class="xp-checkbox"><div class="box" style="${v ? '' : 'background:#ccc;'}">${v ? '✓' : ''}</div> ${k}</div>
            `).join('')}
          </div>
        </div>
      `,
      // Step 2: Limits
      () => `
        <div style="font-size:13px; color:#003c8c; font-weight:bold; margin-bottom:8px;">💵 Step 3: Spending &amp; Operational Limits</div>
        <div style="font-size:11px; color:#333; margin-bottom:14px;">Set hard limits for the agent. Gemma will block any request that exceeds these.</div>
        <div class="xp-group">
          <div class="xp-group-legend">Financial Limits</div>
          <div class="xp-form-row"><div class="xp-label">Per Request:</div><div style="display:flex; align-items:center; gap:4px;"><span>$</span><input class="xp-input" type="number" data-field="limitPer" value="50" style="max-width:120px;"></div></div>
          <div class="xp-form-row"><div class="xp-label">Per Day:</div><div style="display:flex; align-items:center; gap:4px;"><span>$</span><input class="xp-input" type="number" data-field="limitDay" value="200" style="max-width:120px;"></div></div>
          <div class="xp-form-row"><div class="xp-label">Approval Threshold:</div><div style="display:flex; align-items:center; gap:4px;"><span>$</span><input class="xp-input" type="number" data-field="limitApproval" value="100" style="max-width:120px;"></div><span style="font-size:10px;color:#666;">Above this, owner is asked for approval</span></div>
        </div>
        <div class="xp-group">
          <div class="xp-group-legend">Operational Limits</div>
          <div class="xp-form-row"><div class="xp-label">Max API Calls/Day:</div><input class="xp-input" type="number" data-field="apiLimit" value="500" style="max-width:160px;"></div>
          <div class="xp-form-row"><div class="xp-label">Max Emails/Day:</div><input class="xp-input" type="number" data-field="emailLimit" value="20" style="max-width:160px;"></div>
          <div class="xp-form-row"><div class="xp-label">Allowed Hours:</div>
            <select class="xp-select" style="max-width:200px;">
              <option>Anytime (24/7)</option>
              <option>Business hours (9-18)</option>
              <option>Owner-defined</option>
            </select>
          </div>
        </div>
      `,
      // Step 3: Review & Issue
      () => {
        const trustNote = form.preset === 'shopper' ? 'Standard spending risk profile. Gemma will auto-block any purchase above your limit.' : 'Read-heavy profile. Lowest default risk score. Will gain trust quickly.';
        return `
          <div style="font-size:13px; color:#003c8c; font-weight:bold; margin-bottom:8px;">📜 Step 4: Review &amp; Issue Passport</div>
          <div style="font-size:11px; color:#333; margin-bottom:14px;">Confirm the details. AEGIS will generate a passport, sign it cryptographically, and register it on the trust network.</div>

          <div class="xp-panel">
            <div class="xp-panel-header">Identity</div>
            <table class="xp-table">
              <tr><th style="width:160px;">Field</th><th>Value</th></tr>
              <tr><td>Name</td><td>${form.name || '<em style="color:#c02020;">Required</em>'}</td></tr>
              <tr><td>Purpose</td><td>${form.purpose || '<em style="color:#c02020;">Required</em>'}</td></tr>
              <tr><td>Organization</td><td>${form.organization || '—'}</td></tr>
              <tr><td>Owner</td><td>${form.owner || '<em style="color:#c02020;">Required</em>'} &lt;${form.ownerEmail || '—'}&gt;</td></tr>
              <tr><td>Base Model</td><td>${form.model}</td></tr>
            </table>
          </div>

          <div class="xp-panel">
            <div class="xp-panel-header">Permissions</div>
            <div class="perm-grid" style="grid-template-columns:1fr 1fr;">
              ${Object.entries(presets[form.preset].perms).map(([k, v]) => `
                <div class="xp-checkbox"><div class="box" style="${v ? '' : 'background:#ccc;'}">${v ? '✓' : ''}</div> ${k}</div>
              `).join('')}
            </div>
            <div style="margin-top:8px; padding:6px; background:#fff8e0; border:1px solid #c89020; font-size:10px;">
              <strong>Profile:</strong> ${presets[form.preset].label} — ${trustNote}
            </div>
          </div>

          <div class="xp-panel">
            <div class="xp-panel-header">Trust &amp; Issuance</div>
            <div style="font-size:11px; line-height:1.6;">
              <div>✓ Identity cryptographically bound to owner</div>
              <div>✓ New passport will be signed with ECDSA P-256</div>
              <div>✓ Registered on AEGIS Trust Network</div>
              <div>✓ Initial trust score: <strong>50/100</strong> (will adjust with verified activity)</div>
              <div>✓ Owner receives a copy via email: <strong>${form.ownerEmail || '(none)'}</strong></div>
            </div>
          </div>
        `;
      },
    ];

    const update = () => {
      const stepsEl = container.querySelector('[data-steps]');
      stepsEl.querySelectorAll('.wizard-step').forEach((el, i) => {
        el.classList.remove('active', 'done');
        if (i < step) el.classList.add('done');
        if (i === step) el.classList.add('active');
      });
      container.querySelector('[data-step-content]').innerHTML = stepHTML[step]();
      container.querySelector('[data-step-indicator]').textContent = `Step ${step + 1} of 4`;
      container.querySelector('[data-btn-back]').disabled = step === 0;
      container.querySelector('[data-btn-next]').textContent = step === 3 ? '🛡 Issue Passport' : 'Next →';
      container.querySelector('[data-btn-next]').className = step === 3 ? 'xp-btn xp-btn-primary' : 'xp-btn xp-btn-primary';

      // bind inputs
      container.querySelectorAll('[data-field]').forEach(el => {
        el.oninput = (e) => { form[el.dataset.field] = e.target.value; };
      });
      container.querySelectorAll('[data-preset]').forEach(el => {
        el.onchange = (e) => { form.preset = e.target.value; update(); };
      });
    };

    const isValidStep = () => {
      if (step === 0) {
        if (!form.name || !form.purpose || !form.owner || !form.ownerEmail) {
          notify({ type: 'error', title: 'Missing Fields', text: 'Name, purpose, owner and email are required.' });
          return false;
        }
        if (!/^\S+@\S+\.\S+$/.test(form.ownerEmail)) {
          notify({ type: 'error', title: 'Invalid Email', text: 'Please enter a valid email address.' });
          return false;
        }
      }
      return true;
    };

    container.innerHTML = `
      <div class="wizard-steps" data-steps>
        <div class="wizard-step active"><div class="wizard-step-num">1</div>Identity</div>
        <div class="wizard-step"><div class="wizard-step-num">2</div>Permissions</div>
        <div class="wizard-step"><div class="wizard-step-num">3</div>Limits</div>
        <div class="wizard-step"><div class="wizard-step-num">4</div>Issue</div>
      </div>
      <div data-step-content style="flex:1; min-height:0; overflow:auto; background:#fff; padding:14px;"></div>
      <div style="background:#ece9d8; border-top:1px solid #aaa; padding:8px; display:flex; justify-content:space-between; align-items:center;">
        <div style="font-size:11px; color:#666;" data-step-indicator>Step 1 of 4</div>
        <div style="display:flex; gap:6px;">
          <button class="xp-btn" data-btn-back>← Back</button>
          <button class="xp-btn" onclick="WindowManager.close('registry')">Cancel</button>
          <button class="xp-btn xp-btn-primary" data-btn-next>Next →</button>
        </div>
      </div>
    `;

    container.querySelector('[data-btn-back]').onclick = () => {
      if (step > 0) { step--; update(); }
    };
    container.querySelector('[data-btn-next]').onclick = () => {
      if (step < 3) {
        if (isValidStep()) { step++; update(); }
      } else {
        // Issue
        const agent = AEGIS.addAgent(form);
        notify({
          type: 'success',
          title: '🛡 Passport Issued!',
          text: `${agent.name} is now registered on the AEGIS Trust Network as ${agent.passportId}.`,
        });
        setTimeout(() => {
          WindowManager.close('registry');
          setTimeout(() => openWindow('passportMgr', { agentId: agent.id }), 200);
        }, 500);
      }
    };

    update();
  },
};
