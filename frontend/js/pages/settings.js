/**
 * Hydrates the company profile and labels PayPal seed data as Sandbox-only.
 */
document.addEventListener("DOMContentLoaded", async () => {
  if (!window.api) return;

  try {
    const [company, paypal, analytics] = await Promise.all([
      window.api.getCompany(),
      window.api.getPayPal(),
      window.api.getAnalytics(),
    ]);
    const assignValue = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.value = value;
    };

    assignValue("settings-company-name", company.name);
    assignValue("settings-employee-count", `${company.employee_count} Employees`);
    assignValue("settings-company-country", company.country);
    const industry = document.getElementById("settings-company-industry");
    if (industry) {
      let option = [...industry.options].find(
        (item) => item.value === company.industry || item.textContent === company.industry,
      );
      if (!option) {
        option = document.createElement("option");
        option.value = company.industry;
        option.textContent = company.industry;
        industry.appendChild(option);
      }
      industry.value = option.value;
    }

    const syncStatus = document.getElementById("settings-sync-status");
    if (syncStatus) {
      syncStatus.textContent =
        `${paypal.environment.toUpperCase()} • ${paypal.sync_status}`;
    }
    const vendorCount = document.getElementById("settings-vendor-count");
    if (vendorCount) {
      vendorCount.textContent = `${analytics.metrics.total_vendors} vendors in snapshot`;
    }
    const lastSync = document.getElementById("settings-last-sync");
    if (lastSync) {
      lastSync.textContent = `Dataset last synced ${window.api.formatDate(paypal.last_sync)}`;
    }

    const syncButton = document.getElementById("syncNowBtn");
    syncButton?.addEventListener("click", () => {
      window.api.showToast(
        "This page is displaying static PayPal Sandbox demo data. Live sync will be available after backend integration.",
        "info",
      );
    });

    // ── AI Engine Controls (Feature 1: Firebase Hybrid AI) ──
    const modeLabel = document.getElementById("ai-engine-current-mode");
    const providerLabel = document.getElementById("ai-engine-current-provider");
    const statusLabel = document.getElementById("ai-engine-status");
    const capabilityLabel = document.getElementById("ai-engine-capability");
    const modeButtons = document.querySelectorAll(".ai-mode-btn");

    function updateAIEngineUI(state) {
      if (!state) return;
      if (modeLabel) {
        modeLabel.textContent =
          state.mode === "auto"
            ? "Auto (Recommended)"
            : state.mode === "on-device"
              ? "On-device"
              : "Cloud";
      }
      if (providerLabel) {
        providerLabel.textContent = state.provider;
        providerLabel.className = `font-headline-sm text-body-lg font-bold ${
          state.provider === "On-Device" ? "text-tertiary-container" : "text-primary"
        }`;
      }
      if (statusLabel) {
        statusLabel.textContent = state.status;
      }
      if (capabilityLabel) {
        capabilityLabel.textContent = state.onDeviceAvailable
          ? "On-device (Gemini Nano / window.ai) available"
          : "On-device not detected; cloud fallback active";
      }

      modeButtons.forEach((btn) => {
        const mode = btn.getAttribute("data-mode");
        const isCurrent = mode === state.mode;
        if (isCurrent) {
          btn.className = "ai-mode-btn p-3 rounded-xl bg-primary-container text-on-primary brutal-border border-[2px] font-headline-sm text-body-sm font-bold flex flex-col items-start gap-1 transition-all brutal-shadow-sm";
          const icon = btn.querySelector(".material-symbols-outlined");
          if (icon) {
            icon.textContent = "check_circle";
            icon.className = "material-symbols-outlined text-[16px]";
          }
        } else {
          btn.className = "ai-mode-btn p-3 rounded-xl bg-surface-container text-on-surface brutal-border border-[2px] font-headline-sm text-body-sm font-bold flex flex-col items-start gap-1 transition-all hover:bg-surface-container-high";
          const icon = btn.querySelector(".material-symbols-outlined");
          if (icon) {
            icon.textContent = mode === "on-device" ? "devices" : mode === "cloud" ? "cloud" : "radio_button_unchecked";
            icon.className = "material-symbols-outlined text-[16px] text-outline";
          }
        }
      });
    }

    if (window.firebaseAI) {
      updateAIEngineUI(window.firebaseAI.getStatus());
      window.firebaseAI.onStatusChange(updateAIEngineUI);

      modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.getAttribute("data-mode");
          window.firebaseAI.setMode(mode);
          window.api.showToast(`AI Engine switched to ${mode.toUpperCase()} mode.`, "success");
        });
      });
    }
  } catch (error) {
    window.api.reportError("Company settings", error);
  }
});
