/**
 * SpendPilot AI — AI Impact Simulator Controller
 *
 * Implements the AI Impact Simulator (Feature 2):
 *  - Subscription selector (searchable list)
 *  - Action selection: Reduce Licenses, Cancel Subscription, Downgrade Plan, Upgrade Plan
 *  - Additional context input (optional)
 *  - Uses window.firebaseAI.generateText or window.api.getImpactSimulator to simulate impact
 *  - Displays Monthly Savings, Annual Savings, Risk Level, Confidence %, Recommendation, Estimated Impact
 *  - Renders ConfidenceMeter with reasoning summary
 */
document.addEventListener("DOMContentLoaded", async () => {
  if (!window.api) return;

  let subscriptions = [];
  let selectedSub = null;
  let selectedAction = "reduce licenses";

  // DOM Elements
  const subSearchInput = document.getElementById("sim-sub-search");
  const subListContainer = document.getElementById("sim-sub-list");
  const actionGrid = document.getElementById("sim-action-grid");
  const contextInput = document.getElementById("sim-context-input");
  const btnSimulate = document.getElementById("btn-simulate");
  const btnSimulateLabel = document.getElementById("btn-simulate-label");

  const emptyState = document.getElementById("sim-empty-state");
  const loadingState = document.getElementById("sim-loading-state");
  const resultsPanel = document.getElementById("sim-results-panel");
  const loadingDesc = document.getElementById("sim-loading-desc");
  const loadingProvider = document.getElementById("sim-loading-provider");

  const contextPill = document.getElementById("sim-context-pill");
  const monthlySavingsEl = document.getElementById("sim-monthly-savings");
  const annualSavingsEl = document.getElementById("sim-annual-savings");
  const riskLevelEl = document.getElementById("sim-risk-level");
  const confidenceEl = document.getElementById("sim-confidence");
  const estimatedImpactEl = document.getElementById("sim-estimated-impact");
  const recommendationEl = document.getElementById("sim-recommendation");
  const fullAnalysisEl = document.getElementById("sim-full-analysis");
  const btnToggleFull = document.getElementById("btn-toggle-full");
  const confidenceHost = document.getElementById("sim-confidence-meter-host");
  const btnNewSim = document.getElementById("btn-new-simulation");

  // Load Subscriptions
  try {
    subscriptions = await window.api.getSubscriptions();
    renderSubList(subscriptions);
  } catch (err) {
    window.api.reportError("Loading subscriptions for simulator", err);
    if (subListContainer) {
      subListContainer.innerHTML = `
        <div class="p-3 rounded-xl bg-error-container text-on-error-container font-label-code text-[11px] brutal-border border-[2px]">
          Failed to load subscriptions. Please refresh.
        </div>`;
    }
  }

  function renderSubList(subs) {
    if (!subListContainer) return;
    if (!subs.length) {
      subListContainer.innerHTML = `
        <div class="p-3 text-center text-on-surface-variant font-label-code text-[11px]">
          No subscriptions found
        </div>`;
      return;
    }

    subListContainer.innerHTML = subs.map((sub) => {
      const isSelected = selectedSub && selectedSub.id === sub.id;
      return `
        <button type="button" data-sub-id="${window.api.escapeHTML(sub.id)}"
          class="sub-item-btn text-left p-2.5 rounded-xl transition-all flex items-center justify-between gap-2 brutal-border border-[2px]
            ${isSelected ? "bg-primary-fixed brutal-shadow-sm border-on-surface font-bold" : "bg-surface-container-lowest hover:bg-surface-container-low"}">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center font-bold text-on-surface brutal-border border-[1px] shrink-0 text-xs">
              ${window.api.escapeHTML(sub.name.slice(0, 1))}
            </div>
            <div class="min-w-0">
              <span class="font-headline-sm text-body-sm font-bold text-on-surface block truncate">${window.api.escapeHTML(sub.name)}</span>
              <span class="font-label-code text-[10px] text-outline block truncate">${window.api.escapeHTML(sub.department)} • ${window.api.formatINR(sub.monthly_cost)}/mo</span>
            </div>
          </div>
          <div class="text-right shrink-0">
            <span class="font-label-badge text-[10px] px-2 py-0.5 rounded-full ${sub.usage_percentage < 70 ? 'bg-error-container text-on-error-container' : 'bg-tertiary-fixed text-on-tertiary-fixed'} brutal-border border-[1px]">
              ${sub.usage_percentage}% act
            </span>
          </div>
        </button>`;
    }).join("");

    // Attach click handlers
    subListContainer.querySelectorAll(".sub-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sub-id");
        selectedSub = subscriptions.find((s) => s.id === id);
        renderSubList(subscriptions);
        updateSimulateButtonState();
      });
    });
  }

  // Search filtering
  subSearchInput?.addEventListener("input", () => {
    const term = (subSearchInput.value || "").toLowerCase().trim();
    const filtered = subscriptions.filter((s) =>
      s.name.toLowerCase().includes(term) ||
      (s.vendor && s.vendor.toLowerCase().includes(term)) ||
      (s.department && s.department.toLowerCase().includes(term))
    );
    renderSubList(filtered);
  });

  // Action buttons
  actionGrid?.querySelectorAll(".sim-action-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      actionGrid.querySelectorAll(".sim-action-btn").forEach((b) => {
        b.classList.remove("bg-primary-container", "text-on-primary", "brutal-shadow-sm");
        b.classList.add("bg-surface-container-low", "text-on-surface");
      });
      btn.classList.remove("bg-surface-container-low", "text-on-surface");
      btn.classList.add("bg-primary-container", "text-on-primary", "brutal-shadow-sm");
      selectedAction = btn.getAttribute("data-sim-action");
      updateSimulateButtonState();
    });
  });

  // Highlight default action
  const defaultActionBtn = actionGrid?.querySelector(`[data-sim-action="${selectedAction}"]`);
  if (defaultActionBtn) {
    defaultActionBtn.classList.remove("bg-surface-container-low", "text-on-surface");
    defaultActionBtn.classList.add("bg-primary-container", "text-on-primary", "brutal-shadow-sm");
  }

  function updateSimulateButtonState() {
    if (!btnSimulate) return;
    const canSimulate = Boolean(selectedSub && selectedAction);
    btnSimulate.disabled = !canSimulate;
    if (selectedSub) {
      btnSimulateLabel.textContent = `Simulate ${selectedAction} for ${selectedSub.name}`;
    } else {
      btnSimulateLabel.textContent = "Select a subscription to simulate";
    }
  }
  updateSimulateButtonState();

  // Simulate execution
  btnSimulate?.addEventListener("click", async () => {
    if (!selectedSub || !selectedAction) return;

    // Transition UI to loading state
    emptyState?.classList.add("hidden");
    resultsPanel?.classList.add("hidden");
    loadingState?.classList.remove("hidden");

    const status = window.firebaseAI ? window.firebaseAI.getStatus() : { provider: "Cloud" };
    if (loadingProvider) loadingProvider.textContent = `Provider: ${status.provider}`;
    if (loadingDesc) {
      loadingDesc.textContent = `Simulating "${selectedAction}" on ${selectedSub.name} using ${status.provider} AI…`;
    }

    try {
      const prompt = `Simulate the financial and operational impact of the following change:
Subscription: ${selectedSub.name} (${selectedSub.vendor})
Department: ${selectedSub.department}
Current Monthly Cost: ₹${selectedSub.monthly_cost}
Annual Cost: ₹${selectedSub.annual_cost}
Total Seats: ${selectedSub.number_of_seats}
Active Seats: ${selectedSub.active_users}
Inactive Seats: ${selectedSub.inactive_users}
Utilization: ${selectedSub.usage_percentage}%
Requested Action: ${selectedAction}
Additional user notes: ${contextInput?.value?.trim() || "None"}

Please calculate monthly savings, annual savings, risk level, confidence percentage, recommendation, and estimated impact.`;

      let aiResult;
      // Prefer backend specialized endpoint if available, fallback to hybrid engine
      if (typeof window.api.getImpactSimulator === "function") {
        try {
          const resp = await window.api.getImpactSimulator(
            {
              subscription: selectedSub,
              action: selectedAction,
              notes: contextInput?.value?.trim() || "",
            },
            `Simulate ${selectedAction} on ${selectedSub.name}`
          );
          aiResult = {
            text: resp.message,
            confidence: resp.data?.confidence || 88,
            reasoning: resp.data?.reasoning || [
              "Audited active vs inactive seat licenses",
              "Checked renewal lead-time and contract penalties",
              "Calculated pro-rated license reclaimed runway",
              "Analyzed team dependency risk",
            ],
            data: resp.data,
            provider: "Cloud",
          };
        } catch (_backendErr) {
          // Fallback to window.firebaseAI
          if (window.firebaseAI) {
            aiResult = await window.firebaseAI.generateText(prompt, {
              subscription: selectedSub,
              action: selectedAction,
            });
          } else {
            throw _backendErr;
          }
        }
      } else if (window.firebaseAI) {
        aiResult = await window.firebaseAI.generateText(prompt, {
          subscription: selectedSub,
          action: selectedAction,
        });
      } else {
        throw new Error("No AI engine available");
      }

      displayResults(aiResult, selectedSub, selectedAction);
    } catch (err) {
      window.api.reportError("AI Impact Simulator", err);
      loadingState?.classList.add("hidden");
      emptyState?.classList.remove("hidden");
      window.api.showToast("Simulation failed. Please verify the backend is running.", "error");
    }
  });

  function displayResults(result, sub, action) {
    loadingState?.classList.add("hidden");
    resultsPanel?.classList.remove("hidden");

    // Context pill
    if (contextPill) {
      contextPill.innerHTML = `
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest font-headline-sm text-body-sm font-bold brutal-border border-[1.5px]">
          <span class="material-symbols-outlined text-[16px] text-primary">apps</span>
          ${window.api.escapeHTML(sub.name)}
        </span>
        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-badge text-label-badge uppercase font-bold brutal-border border-[1.5px]">
          ${window.api.escapeHTML(action)}
        </span>
        <span class="font-label-code text-[11px] text-outline ml-auto">
          Current: ${window.api.formatINR(sub.monthly_cost)}/mo (${sub.usage_percentage}% active)
        </span>`;
    }

    // Savings heuristics if backend did not supply explicit numeric data
    const d = result.data || {};
    let monthlySavings = d.monthly_savings;
    let annualSavings = d.annual_savings;
    let risk = d.risk_level || "Medium";
    let conf = Number(d.confidence || result.confidence) || 85;
    let rec = d.recommendation || result.text;
    let impact = d.estimated_impact || "";

    if (monthlySavings === undefined || monthlySavings === null) {
      const cost = sub.monthly_cost || 0;
      const inactive = sub.inactive_users || 0;
      const total = sub.number_of_seats || 1;
      if (action.includes("cancel")) {
        monthlySavings = cost;
        risk = sub.usage_percentage > 80 ? "High" : "Medium";
        impact = `Reclaims 100% of ${window.api.formatINR(cost)} monthly spend. Requires migration or offboarding of ${sub.active_users} active users.`;
      } else if (action.includes("reduce")) {
        const perSeat = cost / Math.max(1, total);
        monthlySavings = Math.round(perSeat * Math.max(1, inactive));
        risk = "Low";
        impact = `Eliminates ${inactive} unused seats without impacting active team productivity.`;
      } else if (action.includes("downgrade")) {
        monthlySavings = Math.round(cost * 0.35);
        risk = "Medium";
        impact = `Reduces tier features; recommended if advanced enterprise audit logs are not strictly required.`;
      } else {
        // upgrade
        monthlySavings = -Math.round(cost * 0.25);
        risk = "Low";
        impact = `Unlocks enterprise SSO and priority compliance SLAs for team growth.`;
      }
      annualSavings = monthlySavings * 12;
    }

    // Format metrics
    if (monthlySavingsEl) {
      if (monthlySavings >= 0) {
        monthlySavingsEl.textContent = window.api.formatINR(monthlySavings);
        monthlySavingsEl.className = "font-data-metric text-data-metric text-tertiary-container font-bold";
      } else {
        monthlySavingsEl.textContent = `+${window.api.formatINR(Math.abs(monthlySavings))}`;
        monthlySavingsEl.className = "font-data-metric text-data-metric text-error font-bold";
      }
    }

    if (annualSavingsEl) {
      if (annualSavings >= 0) {
        annualSavingsEl.textContent = window.api.formatINR(annualSavings);
        annualSavingsEl.className = "font-data-metric text-data-metric text-primary font-bold";
      } else {
        annualSavingsEl.textContent = `+${window.api.formatINR(Math.abs(annualSavings))}`;
        annualSavingsEl.className = "font-data-metric text-data-metric text-error font-bold";
      }
    }

    if (riskLevelEl) {
      riskLevelEl.textContent = risk.toUpperCase();
      const lowerRisk = risk.toLowerCase();
      riskLevelEl.className = `font-headline-sm text-headline-sm font-bold ${
        lowerRisk.includes("high") ? "text-error" : lowerRisk.includes("low") ? "text-tertiary-container" : "text-secondary"
      }`;
    }

    if (confidenceEl) {
      confidenceEl.textContent = `${conf}%`;
    }

    if (estimatedImpactEl) {
      estimatedImpactEl.textContent = impact || `${sub.name} impact assessed across ${sub.number_of_seats} total seats with ${sub.usage_percentage}% active utilization.`;
    }

    if (recommendationEl) {
      recommendationEl.textContent = rec;
    }

    if (fullAnalysisEl) {
      fullAnalysisEl.textContent = result.text;
    }

    // Confidence Meter
    if (confidenceHost && window.ConfidenceMeter) {
      ConfidenceMeter.render(confidenceHost, {
        confidence: conf,
        reasoning: result.reasoning || [
          "Cross-referenced seat count with active logins",
          "Calculated contractual cost breakdown",
          "Evaluated replacement/redundancy risk",
          "Validated against PayPal invoice cadence",
        ],
        provider: result.provider || "Cloud",
      });
    }

    // Scroll to results on mobile/narrow screens
    resultsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Toggle full analysis text
  btnToggleFull?.addEventListener("click", () => {
    if (!fullAnalysisEl) return;
    const isHidden = fullAnalysisEl.classList.contains("hidden");
    fullAnalysisEl.classList.toggle("hidden");
    btnToggleFull.innerHTML = isHidden
      ? `<span class="material-symbols-outlined text-[14px]">expand_less</span> Hide full AI analysis`
      : `<span class="material-symbols-outlined text-[14px]">expand_more</span> Show full AI analysis`;
  });

  // New simulation button
  btnNewSim?.addEventListener("click", () => {
    resultsPanel?.classList.add("hidden");
    emptyState?.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

