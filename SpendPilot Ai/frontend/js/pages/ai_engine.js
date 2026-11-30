/**
 * SpendPilot AI — AI Engine Page Controller
 *
 * Drives the enterprise AI control center:
 *  - Live metric synchronization (Provider, Mode, Model, Cloud/Device, Latency, Request Counts)
 *  - Provider switching (Auto, Firebase AI Logic, OpenRouter, Local AI)
 *  - Diagnostics execution & report rendering
 *  - Live request history table rendering & clearing
 */
document.addEventListener("DOMContentLoaded", () => {
  if (!window.firebaseAI) return;

  const metricProvider = document.getElementById("metric-provider");
  const metricMode = document.getElementById("metric-mode");
  const metricModel = document.getElementById("metric-model");
  const metricExecType = document.getElementById("metric-exec-type");
  const metricAvgLatency = document.getElementById("metric-avg-latency");
  const metricTodayReq = document.getElementById("metric-today-req");
  const metricTotalReq = document.getElementById("metric-total-req");
  const metricTokens = document.getElementById("metric-tokens");

  const btnRunDiag = document.getElementById("btn-run-diagnostics");
  const diagContainer = document.getElementById("diagnostics-report-container");
  const requestTbody = document.getElementById("engine-request-tbody");
  const btnClearLogs = document.getElementById("btn-clear-logs");

  const providerButtons = document.querySelectorAll(".provider-btn");

  function renderStatus() {
    const s = window.firebaseAI.getStatus();

    if (metricProvider) metricProvider.textContent = s.provider;
    if (metricMode) metricMode.textContent = s.mode;
    if (metricModel) metricModel.textContent = s.model;
    if (metricExecType) metricExecType.textContent = s.isCloud ? "Cloud / Mesh" : "On-Device (Nano)";
    if (metricAvgLatency) metricAvgLatency.textContent = s.avgLatencyMs > 0 ? `${s.avgLatencyMs} ms` : "— ms";
    if (metricTodayReq) metricTodayReq.textContent = s.todayRequests;
    if (metricTotalReq) metricTotalReq.textContent = s.totalRequests;
    if (metricTokens) metricTokens.textContent = (s.totalTokens || 0).toLocaleString();

    // Update active provider button styling
    providerButtons.forEach((btn) => {
      const modeAttr = btn.getAttribute("data-mode-btn");
      const isSelected = modeAttr === s.mode;
      const checkIcon = btn.querySelector(".mode-check");

      if (isSelected) {
        btn.className = "provider-btn p-3.5 rounded-2xl brutal-border border-[2px] transition-all flex items-start justify-between gap-3 bg-primary-container text-on-primary brutal-shadow-sm font-bold";
        if (checkIcon) {
          checkIcon.textContent = "check_circle";
          checkIcon.className = "material-symbols-outlined text-[20px] text-tertiary-fixed-dim mode-check";
        }
      } else {
        btn.className = "provider-btn p-3.5 rounded-2xl brutal-border border-[2px] transition-all flex items-start justify-between gap-3 bg-surface-container-low hover:bg-surface-container text-on-surface";
        if (checkIcon) {
          checkIcon.textContent = "radio_button_unchecked";
          checkIcon.className = "material-symbols-outlined text-[20px] text-outline mode-check";
        }
      }
    });

    renderLogs();
  }

  function renderLogs() {
    if (!requestTbody) return;
    const logs = window.firebaseAI.getLogs();

    if (!logs || !logs.length) {
      requestTbody.innerHTML = `
        <tr>
          <td colspan="6" class="p-4 text-center text-outline">No requests logged yet. Trigger an AI action to view telemetry.</td>
        </tr>`;
      return;
    }

    requestTbody.innerHTML = logs.map((log) => `
      <tr class="hover:bg-surface-container-low transition-colors">
        <td class="py-2.5 px-4 font-bold text-on-surface">${log.time}</td>
        <td class="py-2.5 px-4">
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${log.provider.includes("Firebase") ? "bg-secondary-fixed text-on-secondary-fixed" : "bg-primary-fixed text-on-primary-fixed"} font-label-badge text-[10px] font-bold uppercase">
            ${log.provider}
          </span>
        </td>
        <td class="py-2.5 px-4 font-body-sm text-[12px] text-on-surface truncate max-w-xs" title="${window.api ? window.api.escapeHTML(log.prompt) : log.prompt}">${window.api ? window.api.escapeHTML(log.prompt) : log.prompt}</td>
        <td class="py-2.5 px-4 text-tertiary-container font-bold">${log.latency}</td>
        <td class="py-2.5 px-4">
          <span class="px-2 py-0.5 rounded bg-surface-container font-label-code text-[10px] font-bold text-on-surface border border-on-surface">
            ${log.status}
          </span>
        </td>
        <td class="py-2.5 px-4 text-right text-outline">${log.tokens}</td>
      </tr>
    `).join("");
  }

  // Provider button click
  providerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode-btn");
      window.firebaseAI.setMode(mode);
      if (window.api && typeof window.api.showToast === "function") {
        window.api.showToast(`Active AI engine switched to ${mode}.`, "success");
      }
      renderStatus();
    });
  });

  // Run Diagnostics
  btnRunDiag?.addEventListener("click", async () => {
    if (!diagContainer) return;
    diagContainer.classList.remove("hidden");
    diagContainer.innerHTML = `
      <div class="flex items-center gap-2 p-3 text-on-surface font-label-code text-body-sm">
        <span class="material-symbols-outlined text-[20px] animate-spin text-secondary">sync</span>
        <span>Running full system diagnostics across Firebase, OpenRouter, and Local AI...</span>
      </div>`;

    const report = await window.firebaseAI.runDiagnostics();

    diagContainer.innerHTML = `
      <div class="flex items-center justify-between pb-2 border-b-[2px] border-on-surface">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[22px] text-tertiary-container">verified</span>
          <h3 class="font-headline-sm text-body-lg font-bold text-on-surface">AI Diagnostics Report</h3>
        </div>
        <span class="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-badge text-[10px] uppercase font-bold">
          ${report.overall}
        </span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-2 text-body-sm">
        <div class="p-2.5 rounded-xl bg-surface-container-low border border-on-surface">
          <span class="font-label-code text-[10px] text-outline block">Internet Connectivity</span>
          <span class="font-bold text-on-surface flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-tertiary-container"></span> ${report.internet.status} (${report.internet.latency}ms)
          </span>
        </div>
        <div class="p-2.5 rounded-xl bg-surface-container-low border border-on-surface">
          <span class="font-label-code text-[10px] text-outline block">Firebase AI Logic (Primary)</span>
          <span class="font-bold text-on-surface flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-secondary"></span> ${report.firebase.status} (${report.firebase.latency}ms)
          </span>
        </div>
        <div class="p-2.5 rounded-xl bg-surface-container-low border border-on-surface">
          <span class="font-label-code text-[10px] text-outline block">OpenRouter (Fallback)</span>
          <span class="font-bold text-on-surface flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-tertiary-container"></span> ${report.openrouter.status} (${report.openrouter.latency}ms)
          </span>
        </div>
        <div class="p-2.5 rounded-xl bg-surface-container-low border border-on-surface">
          <span class="font-label-code text-[10px] text-outline block">Local AI (On-Device)</span>
          <span class="font-bold text-on-surface flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-outline"></span> ${report.localAI.status}
          </span>
        </div>
      </div>
      <div class="flex items-center justify-between text-body-sm text-on-surface-variant pt-1">
        <span class="font-label-code text-[11px]">Timestamp: ${report.timestamp}</span>
        <button type="button" class="text-primary hover:underline font-bold text-[12px]" onclick="document.getElementById('diagnostics-report-container').classList.add('hidden')">
          Dismiss Report
        </button>
      </div>`;
  });

  // Clear logs button
  btnClearLogs?.addEventListener("click", () => {
    window.firebaseAI.clearLogs();
    renderLogs();
    if (window.api && typeof window.api.showToast === "function") {
      window.api.showToast("Request logs cleared.", "info");
    }
  });

  // Subscribe to status updates
  window.firebaseAI.onStatusChange(renderStatus);
  renderStatus();
});
