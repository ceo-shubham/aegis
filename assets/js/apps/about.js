/* AEGIS — About
   The system info / "About" dialog styled like a classic
   Windows XP properties sheet, but telling the AEGIS story. */

Apps.about = {
  title: 'About AEGIS AI Passport',
  icon: 'ⓘ',
  render(container, opts) {
    container.innerHTML = `
      <div class="xp-tabs" style="height:100%;">
        <div class="xp-tabs-headers">
          <div class="xp-tab active" data-tab="0">AEGIS Passport</div>
          <div class="xp-tab" data-tab="1">Architecture</div>
          <div class="xp-tab" data-tab="2">Gemma AI Engine</div>
          <div class="xp-tab" data-tab="3">Standards</div>
          <div class="xp-tab" data-tab="4">ZYANIX</div>
          <div class="xp-tab" data-tab="5">Credits</div>
        </div>
        <div class="xp-tabs-content">
          <div data-tab-content="0">
            <div style="text-align:center; padding:10px 0;">
              <div style="font-size:48px;">🛡</div>
              <div style="font-size:18px; font-weight:bold; color:#003c8c; margin-top:6px;">AEGIS AI Passport</div>
              <div style="font-size:11px; color:#666;">Version 1.0 · Build 2026.07 · AEGIS-Y2K Edition</div>
            </div>
            <div class="xp-group">
              <div class="xp-group-legend">Product Information</div>
              <table class="xp-table">
                <tr><th style="width:160px;">Product</th><td>AEGIS AI Passport</td></tr>
                <tr><th>Version</th><td>1.0.0 (Y2K Edition)</td></tr>
                <tr><th>Build Date</th><td>July 11, 2026</td></tr>
                <tr><th>Tagline</th><td>The First Digital Identity &amp; Trust Infrastructure for AI Agents</td></tr>
                <tr><th>Platform</th><td>Web (Cross-Browser)</td></tr>
                <tr><th>Theme</th><td>Y2K · Windows XP · Luna Blue</td></tr>
                <tr><th>Powered by</th><td>Gemma AI Reasoning Engine</td></tr>
              </table>
            </div>
            <div class="xp-group">
              <div class="xp-group-legend">Why AEGIS?</div>
              <div style="line-height:1.5; font-size:11px; color:#222;">
                <p>As AI evolves from chatbots into autonomous agents that browse, purchase, send email, and call APIs, the internet faces a fundamental problem: <strong>AI agents have no universal identity</strong>.</p>
                <p style="margin-top:6px;">AEGIS issues every agent a cryptographically signed digital passport — a trusted identity layer between AI and the open web. Every action is authenticated, authorized, transparent, and accountable.</p>
                <p style="margin-top:6px;">The platform combines <strong>secure identity</strong>, <strong>granular permissions</strong>, <strong>AI-powered risk analysis</strong> (via Gemma), <strong>reputation scoring</strong>, and <strong>transparent activity logging</strong> — all behind a deliberately nostalgic Y2K interface that imagines an alternate history where AI identity existed since 2004.</p>
              </div>
            </div>
          </div>

          <div data-tab-content="1" style="display:none;">
            <div class="xp-group">
              <div class="xp-group-legend">System Architecture</div>
              <div style="font-size:11px; line-height:1.5;">
                <p><strong>1. Registration Layer</strong> — Owners register AI agents and supply identity, purpose, model, and base permissions. AEGIS generates a unique Passport ID, ECDSA P-256 key pair, and cryptographically signs the passport.</p>
                <p style="margin-top:6px;"><strong>2. Trust Network</strong> — Passports are published to the AEGIS Trust Network. Partner domains (Google, Amazon, GitHub, Microsoft, etc.) can resolve an agent's identity in real time.</p>
                <p style="margin-top:6px;"><strong>3. Verification Layer</strong> — When an agent requests an action on a supported site, the site calls AEGIS. AEGIS validates the passport, checks the cryptographic signature, evaluates permissions, and either auto-approves, blocks, or escalates to the human owner.</p>
                <p style="margin-top:6px;"><strong>4. Gemma Reasoning Engine</strong> — Rather than static rules, every request is analyzed by Gemma: context, risk score, anomalies, and a human-readable explanation.</p>
                <p style="margin-top:6px;"><strong>5. Reputation System</strong> — Successful verifications grow trust; rejections reduce it. Trust scores are public and inform future auto-approval decisions.</p>
                <p style="margin-top:6px;"><strong>6. Activity Ledger</strong> — Every action — approved, rejected, or pending — is permanently logged with timestamp, target, reasoning, and decision.</p>
              </div>
            </div>
          </div>

          <div data-tab-content="2" style="display:none;">
            <div class="xp-group">
              <div class="xp-group-legend">🧠 Gemma AI Reasoning Engine</div>
              <div style="font-size:11px; line-height:1.5;">
                <p>Gemma is AEGIS's real-time reasoning engine. Instead of approving or rejecting actions based on a static rule list, Gemma analyzes the context of every request.</p>
                <p style="margin-top:6px;"><strong>For each request, Gemma considers:</strong></p>
                <ul style="margin:6px 0 6px 18px;">
                  <li>Agent identity and ownership</li>
                  <li>Cryptographic signature validity</li>
                  <li>Granted permissions and scopes</li>
                  <li>Spending and operational limits</li>
                  <li>Agent's trust score and history</li>
                  <li>Target domain reputation</li>
                  <li>Action sensitivity classification</li>
                  <li>Anomaly detection vs. baseline behavior</li>
                </ul>
                <p><strong>Output:</strong> a risk score (0-100), a risk level (low/medium/high/critical), a decision (approve/warn/review/deny), a list of findings, and a human-readable recommendation.</p>
                <p style="margin-top:6px;">In the Y2K demo, Gemma's decisions are visualized as colored cards inside a terminal-styled console — the same way they would be exposed in any AEGIS-aware partner application.</p>
              </div>
            </div>
          </div>

          <div data-tab-content="3" style="display:none;">
            <div class="xp-group">
              <div class="xp-group-legend">Proposed Standards</div>
              <div style="font-size:11px; line-height:1.5;">
                <p>AEGIS AI Passport is a proposal for a new internet standard where every autonomous AI agent possesses a trusted digital identity before interacting with websites, applications, APIs, or online services.</p>
                <p style="margin-top:6px;"><strong>Core schema fields:</strong></p>
                <table class="xp-table" style="margin-top:6px;">
                  <tr><th>Field</th><th>Description</th></tr>
                  <tr><td>passportId</td><td>Unique, immutable identifier (e.g. AEGIS-7K9P3M2X8B4Q)</td></tr>
                  <tr><td>agentName</td><td>Human-readable name</td></tr>
                  <tr><td>owner</td><td>Verified owner identity</td></tr>
                  <tr><td>publicKey</td><td>ECDSA P-256 public key</td></tr>
                  <tr><td>signature</td><td>Issued by AEGIS Root CA</td></tr>
                  <tr><td>trustScore</td><td>0-100 dynamic reputation</td></tr>
                  <tr><td>permissions</td><td>Granular capability grants</td></tr>
                  <tr><td>limits</td><td>Spending, rate, scope limits</td></tr>
                </table>
              </div>
            </div>
          </div>

          <div data-tab-content="4" style="display:none;">
            <div style="text-align:center; padding:14px 0 10px;">
              <div style="font-size:42px; letter-spacing:2px; font-weight:900; font-family:'Trebuchet MS',sans-serif;
                background:linear-gradient(135deg,#1f4fb8 0%,#6cb6ff 50%,#1f4fb8 100%);
                -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;">
                ZYANIX
              </div>
              <div style="font-size:10px; color:#666; letter-spacing:3px; text-transform:uppercase; margin-top:2px;">Technology Company</div>
            </div>
            <div class="xp-group">
              <div class="xp-group-legend">About ZYANIX</div>
              <div style="font-size:11px; line-height:1.6; color:#222;">
                <p><strong>ZYANIX</strong> is a forward-thinking technology company focused on building next-generation infrastructure for the AI-powered internet. ZYANIX designs systems where autonomous AI agents can operate with trust, accountability, and cryptographic identity.</p>
                <p style="margin-top:6px;">AEGIS AI Passport is ZYANIX's flagship product — the first open standard for AI agent identity, permissions, and trust on the web.</p>
              </div>
            </div>
            <div class="xp-group">
              <div class="xp-group-legend">Company Details</div>
              <table class="xp-table">
                <tr><th style="width:140px;">Company</th><td><strong>ZYANIX</strong></td></tr>
                <tr><th>Founder &amp; Owner</th><td><strong>Shubham Pathak</strong></td></tr>
                <tr><th>Product</th><td>AEGIS AI Passport</td></tr>
                <tr><th>Domain</th><td>AI Identity &amp; Trust Infrastructure</td></tr>
                <tr><th>Stack</th><td>HTML · CSS · Vanilla JavaScript</td></tr>
                <tr><th>Year</th><td>2026</td></tr>
              </table>
            </div>
            <div class="xp-group">
              <div class="xp-group-legend">Vision</div>
              <div style="font-size:11px; line-height:1.6; color:#222; padding:4px 0;">
                <p style="padding:8px 10px; background:linear-gradient(135deg,#eef4ff 0%,#ddeeff 100%); border-left:3px solid #1f4fb8; border-radius:0 4px 4px 0; font-style:italic;">
                  "Every AI agent on the internet should have a verified identity, a transparent history, and a trust score — before it takes a single action on behalf of a human."
                </p>
                <p style="margin-top:8px; text-align:right; font-size:10px; color:#555;">— Shubham Pathak, Founder, ZYANIX</p>
              </div>
            </div>
          </div>

          <div data-tab-content="5" style="display:none;">
            <div class="xp-group">
              <div class="xp-group-legend">Credits</div>
              <div style="font-size:11px; line-height:1.6;">
                <p><strong>Created by:</strong> Shubham Pathak · <strong>ZYANIX</strong></p>
                <p style="margin-top:6px;"><strong>Design Language:</strong> Inspired by Windows XP Luna, Internet Explorer 6, MSN Messenger, and the golden era of 2000s desktop software.</p>
                <p style="margin-top:6px;"><strong>Built for:</strong> The hackathon challenge of reimagining internet infrastructure for autonomous AI agents.</p>
                <p style="margin-top:6px;"><strong>Powered by:</strong> Gemma AI reasoning engine · AEGIS Trust Network.</p>
                <p style="margin-top:6px;"><strong>Made with:</strong> Pure HTML + CSS + vanilla JavaScript. No frameworks. No build step. The entire platform runs as a single static page that any browser can host.</p>
                <p style="margin-top:6px; padding:8px; background:#ffffe0; border:1px solid #c89020; font-size:10px;">
                  <strong>Disclaimer:</strong> This is a demo. The crypto routines, Gemma reasoning, and trust network in this build run entirely client-side for showcase purposes. In a production deployment, identity issuance, signature verification, and Gemma analysis would be performed by AEGIS servers, partner integrations, and the Gemma API respectively.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.xp-tab').forEach(tab => {
      tab.onclick = () => {
        container.querySelectorAll('.xp-tab').forEach(t => t.classList.remove('active'));
        container.querySelectorAll('[data-tab-content]').forEach(c => c.style.display = 'none');
        tab.classList.add('active');
        container.querySelector(`[data-tab-content="${tab.dataset.tab}"]`).style.display = 'block';
      };
    });
  },
};
