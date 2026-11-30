/**
 * SpendPilot AI — Confidence Meter
 *
 * Renders a confidence % with a visual bar and reasoning summary beneath
 * any AI response block. Designed to match the existing brutalist UI.
 *
 * Usage:
 *   ConfidenceMeter.render(containerEl, { confidence: 87, reasoning: [...] })
 *   ConfidenceMeter.renderHTML(confidence, reasoning) → HTML string
 */
(function () {
  "use strict";

  /**
   * Returns a Tailwind colour class for the fill bar based on the confidence %.
   * High ≥ 85  → tertiary-container (green)
   * Med  ≥ 65  → secondary (blue)
   * Low  < 65  → error (red)
   */
  function _barColour(pct) {
    if (pct >= 85) return "bg-tertiary-container";
    if (pct >= 65) return "bg-secondary";
    return "bg-error";
  }

  function _badgeColour(pct) {
    if (pct >= 85) return "bg-tertiary-fixed text-on-tertiary-fixed";
    if (pct >= 65) return "bg-secondary-fixed text-on-secondary-fixed";
    return "bg-error-container text-on-error-container";
  }

  function _label(pct) {
    if (pct >= 90) return "Very High";
    if (pct >= 80) return "High";
    if (pct >= 65) return "Medium";
    if (pct >= 50) return "Low";
    return "Very Low";
  }

  /**
   * Render confidence meter as an HTML string.
   * @param {number} confidence   - 0–100
   * @param {string[]} reasoning  - Array of reasoning steps
   * @param {string} provider     - "Cloud" | "On-Device"
   */
  function renderHTML(confidence, reasoning, provider) {
    const pct = Math.min(100, Math.max(0, Number(confidence) || 0));
    const steps = Array.isArray(reasoning) && reasoning.length
      ? reasoning
      : ["Analyzed available subscription data", "Applied cost-optimization model"];
    const providerBadge = provider
      ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-badge text-[10px] uppercase font-bold brutal-border border-[1px]" title="Firebase Hybrid AI Provider">
           <span class="material-symbols-outlined text-[11px]">hub</span>${window.api ? window.api.escapeHTML(provider) : provider}
         </span>`
      : "";

    const stepsList = steps
      .slice(0, 5)
      .map(
        (s) =>
          `<li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
             <span class="material-symbols-outlined text-[13px] text-tertiary-container shrink-0">check_small</span>
             <span>${window.api ? window.api.escapeHTML(String(s)) : String(s)}</span>
           </li>`
      )
      .join("");

    return `
      <div class="confidence-meter mt-3 p-3 rounded-xl bg-surface-container-low brutal-border border-[2px] flex flex-col gap-2" aria-label="AI confidence ${pct}%">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[16px] text-secondary">verified</span>
            <span class="font-label-code text-[11px] font-bold text-on-surface uppercase tracking-wider">AI Confidence</span>
            ${providerBadge}
          </div>
          <span class="px-2.5 py-0.5 rounded-full ${_badgeColour(pct)} font-label-badge text-[11px] font-bold uppercase brutal-border border-[1px]">
            ${pct}% — ${_label(pct)}
          </span>
        </div>
        <!-- Bar -->
        <div class="w-full h-2.5 rounded-full bg-surface-container-highest brutal-border border-[1px] overflow-hidden">
          <div class="${_barColour(pct)} h-full rounded-full transition-all duration-700" style="width: ${pct}%"></div>
        </div>
        <!-- Reasoning steps -->
        <details class="group" open>
          <summary class="cursor-pointer font-label-code text-[11px] text-outline hover:text-on-surface transition-colors list-none flex items-center justify-between select-none">
            <span class="flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px] group-open:rotate-90 transition-transform">chevron_right</span>
              Reasoning Steps &amp; Why AI reached this conclusion (${steps.length})
            </span>
            <span class="text-[10px] uppercase font-bold text-secondary">Verified</span>
          </summary>
          <div class="mt-2 pl-1 space-y-1">
            <p class="font-body-sm text-[11px] text-outline italic">Why AI reached this conclusion:</p>
            <ul class="space-y-1">${stepsList}</ul>
          </div>
        </details>
      </div>`;
  }

  /**
   * Inject confidence meter into a DOM element.
   * @param {Element} container   - DOM element to append the meter into
   * @param {object}  opts        - { confidence, reasoning, provider }
   */
  function render(container, { confidence = 80, reasoning = [], provider = "" } = {}) {
    if (!container) return;
    // Remove existing meter to allow refresh
    container.querySelector(".confidence-meter")?.remove();
    const wrapper = document.createElement("div");
    wrapper.innerHTML = renderHTML(confidence, reasoning, provider);
    const el = wrapper.firstElementChild;
    if (el) container.appendChild(el);
  }

  window.ConfidenceMeter = { render, renderHTML };
})();
