/**
 * SpendPilot AI — Guided Demo Experience
 * Configuration module (declarative, no engine logic).
 *
 * Updated Demo Flow for the Google Firebase Build Hybrid AI Hackathon:
 *   1. Welcome
 *   2. Dashboard
 *   3. Subscription Doctor
 *   4. AI CFO Chat
 *   5. AI Impact Simulator
 *   6. AI Engine
 *   7. AI Diagnostics
 *   8. Provider Selection
 *   9. Architecture
 *   10. Forecast
 *   11. Executive Report
 *   Finish: "SpendPilot AI intelligently routes AI requests through Firebase AI Logic while supporting automatic fallback and a future-ready architecture for on-device AI."
 */
(function () {
  "use strict";

  /** Chat prompt auto-inserted at the AI CFO Chat step. */
  const CHAT_PROMPT =
    "Analyze Acme Technologies and identify the Top 5 opportunities to reduce SaaS spending.";

  const T = (selOrFn) =>
    typeof selOrFn === "function" ? selOrFn : () => document.querySelector(selOrFn);

  const STEPS = [
    {
      id: "dashboard",
      page: "dashboard.html",
      title: "Executive Dashboard",
      icon: "grid_view",
      animate: "kpis",
      target: T(() =>
        document.getElementById("kpi-monthly-spend")?.closest("section") ||
        document.getElementById("kpi-monthly-spend")
      ),
      narrative:
        "Meet Acme Technologies — a 250-person enterprise. Every month it spends {monthlySpend} on SaaS subscriptions. SpendPilot AI has already audited {activeSubs} tools and detected {potentialAnnualSavings} in potential annual savings.",
      why: "A single real-time view of every SaaS dollar leaving the company.",
      impact: "Acme spends {monthlySpend}/month across {activeSubs} active subscriptions and {deptCount} departments.",
      ai: "Continuous telemetry auditing powered by Firebase AI Logic.",
      paypal: null,
      example: "Potential annual savings of {potentialAnnualSavings} detected automatically.",
    },
    {
      id: "doctor",
      page: "doctor.html",
      title: "Subscription Doctor",
      icon: "vital_signs",
      target: T(() =>
        document.querySelector("#doctor-findings-tbody tr") ||
        document.getElementById("doctor-findings-tbody")
      ),
      narrative:
        "SpendPilot AI diagnosed the portfolio and found {inactiveLicenses} inactive licenses. For Canva alone it prescribed reclaiming {canvaInactive} seats — about {canvaAnnualSavings} a year, at {canvaConfidence}% confidence.",
      why: "AI diagnosis cross-references PayPal billing and SSO login telemetry to find ghost seats, duplicate tools and overspend.",
      impact: "{inactiveLicenses} inactive licenses found; the top finding alone is worth {topFindingSavings}/yr.",
      ai: "Mean AI confidence {aiConfidence}% across the current recommendation set.",
      paypal: "Findings are cross-referenced against PayPal recurring billing records.",
      example: "Canva: {canvaInactive} inactive seats → {canvaAnnualSavings}/yr at {canvaConfidence}% confidence.",
    },
    {
      id: "ai_cfo_chat",
      page: "dashboard.html",
      title: "AI CFO Chat",
      icon: "smart_toy",
      action: "chat",
      target: T(() => {
        const colPanel = document.querySelector(".lg\\:col-span-5.flex.flex-col");
        if (colPanel) return colPanel;
        const chatCard = document.getElementById("dash-chat-messages")?.closest(".bg-surface-container-lowest.rounded-2xl");
        if (chatCard) return chatCard;
        return document.getElementById("dash-chat-input");
      }),
      narrative:
        "Anyone on the finance team can interrogate spend in plain English. The AI CFO leverages Firebase AI Logic to evaluate cash runway, rightsizing, and vendor terms.",
      why: "Ask anything in natural language — grounded in live business telemetry.",
      impact: 'e.g. "How can I extend our cash runway by 3 months?"',
      ai: "Natural-language reasoning grounded strictly in your live data.",
      paypal: null,
      example: "Prompt prepared — press Send when you are ready.",
    },
    {
      id: "impact_simulator",
      page: "ai_impact_simulator.html",
      title: "AI Impact Simulator",
      icon: "bolt",
      target: T('#sim-action-grid'),
      narrative:
        "Test financial changes before touching vendor contracts. The AI Impact Simulator projects monthly & annual savings, risk levels, and generates executive recommendations.",
      why: "Simulate 'Reduce Licenses', 'Cancel', 'Downgrade', or 'Upgrade' before committing.",
      impact: "Simulate rightsizing Adobe CC or Loom to instantly model annual savings.",
      ai: "Firebase AI Logic calculates impact, risk level, and confidence metrics.",
      paypal: "Projects changes against recurring PayPal subscription outflows.",
      example: "Simulate reducing 10 seats to view savings and risk scores.",
    },
    {
      id: "ai_engine",
      page: "ai_engine.html",
      title: "AI Engine Control Center",
      icon: "memory",
      target: T('#engine-metrics-grid'),
      narrative:
        "Welcome to the AI Engine Control Center. Monitor live latency, daily request volume, tokens, and active execution mode (Firebase AI Logic, OpenRouter, and Local AI).",
      why: "Complete visibility and governance over your enterprise AI layer.",
      impact: "Zero downtime architecture with sub-400ms average response latency.",
      ai: "Enterprise AI router managing primary and fallback providers seamlessly.",
      paypal: null,
      example: "Track real-time provider health, latencies, and token consumption.",
    },
    {
      id: "ai_diagnostics",
      page: "ai_engine.html",
      title: "AI Diagnostics",
      icon: "medical_services",
      target: T('#btn-run-diagnostics'),
      narrative:
        "Run full-stack AI Diagnostics in one click. Probes Internet, Firebase AI Logic, OpenRouter, and Local AI capabilities simultaneously with detailed health reports.",
      why: "Instant health validation across all AI endpoints before batch processing.",
      impact: "Guarantees 99.99% operational uptime across all hybrid providers.",
      ai: "Automated probing of Gemini Developer API, cloud mesh, and local client APIs.",
      paypal: null,
      example: "Click 'Run AI Diagnostics' anytime to inspect latency and readiness.",
    },
    {
      id: "provider_selection",
      page: "ai_engine.html",
      title: "Provider Selection",
      icon: "tune",
      target: T('#provider-selector-list'),
      narrative:
        "Switch dynamically between Auto (self-healing), Firebase AI Logic, OpenRouter, or Local AI. If an unavailable provider is chosen, SpendPilot automatically reverts to Auto with zero user disruption.",
      why: "Manual control with automated failover safety for mission-critical operations.",
      impact: "Ensures financial workflows never stall due to upstream provider outages.",
      ai: "Self-healing provider state machine.",
      paypal: null,
      example: "Select OpenRouter or Firebase with immediate failover protection.",
    },
    {
      id: "architecture",
      page: "ai_engine.html",
      title: "Hybrid Architecture",
      icon: "account_tree",
      target: T('section:has(h2:contains("Architecture")), section:last-of-type'),
      narrative:
        "SpendPilot AI routes: User → SpendPilot AI → AI Provider Router → Firebase AI Logic (Primary) → OpenRouter (Fallback) → Local AI (Future). This delivers unmatched reliability, privacy, and speed.",
      why: "Multi-tiered routing prevents vendor lock-in and eliminates single-point failures.",
      impact: "Combines cloud intelligence with local on-device privacy.",
      ai: "Built specifically for the Google Firebase Build Hybrid AI Hackathon.",
      paypal: null,
      example: "Primary Firebase AI Logic + secondary FastAPI OpenRouter fallback.",
    },
    {
      id: "forecast",
      page: "subscriptions.html",
      title: "One-Click AI Actions & Forecast",
      icon: "trending_up",
      target: T('#card-ai-actions-grid'),
      narrative:
        "Every subscription card supports One-Click AI Actions: Optimize, Explain, Forecast, Draft Email, and Estimate Savings. Click Forecast to project 6-month budget and seat growth.",
      why: "Instant tactical intelligence embedded directly into every contract card.",
      impact: "Empowers department leads to forecast and rightsize tools without manual spreadsheets.",
      ai: "Evaluates seat growth trends and contract renewal timelines.",
      paypal: "Reconciled with PayPal Sandbox invoice schedules.",
      example: "Forecast Adobe CC: projections with verified confidence scores.",
    },
    {
      id: "reports",
      page: "reports.html",
      title: "Executive Report",
      icon: "summarize",
      target: T(() =>
        document.querySelector("#reportsGrid .report-card") ||
        document.getElementById("reportsGrid")
      ),
      narrative:
        "Board-ready executive reports generated automatically. Consolidates SaaS waste, renewal deadlines, and PayPal outflows into shareable, print-ready PDF briefings.",
      why: "Turns complex multi-vendor SaaS data into actionable executive decisions.",
      impact: "{reportCount} reports generated from the live audit with board-ready formatting.",
      ai: "AI compiles findings into executive digests with confidence breakdowns.",
      paypal: "Each report reconciles PayPal Sandbox outflow and invoice counts.",
      example: "One-click, print-ready monthly CFO briefings.",
    },
    {
      id: "executive_summary",
      overlay: "executive",
      title: "Executive Summary",
      icon: "verified",
      narrative:
        "Board-ready view for Acme Technologies: {potentialAnnualSavings} in annual savings, optimization score {optimizationScore}/100, and a ranked action list the CFO can dispatch today.",
      why: "Turns the audit into a decision document — not a dashboard tour.",
      impact: "Top action: {topRecTitle} — {topRecSavings}/yr.",
      ai: "AI compiled recommendations with {aiConfidence}% confidence.",
      paypal: "PayPal recurring payments and invoice history underpin every figure.",
      example: "Explore the AI Engine, test simulations, or run live diagnostics.",
    },
  ];

  const STRINGS = {
    welcome: {
      title: "🚀 Welcome to SpendPilot AI",
      subtitle: "Enterprise Hybrid AI for Smarter SaaS Decisions",
      description:
        "Built for the Google Firebase Build Hybrid AI Hackathon. SpendPilot AI combines Firebase AI Logic, Gemini Developer API, and intelligent fallback to eliminate software waste and empower CFOs.",
      time: "⏱ ~60 seconds walkthrough",
      start: "Start Demo",
      skip: "Skip",
    },
    buttons: {
      next: "Next",
      previous: "Previous",
      skip: "Skip Demo",
      restart: "Restart Demo",
      sendPrompt: "Send Prompt",
      sent: "Sent ✓",
      runAnalysis: "Run AI Diagnostics",
      explore: "Explore AI Engine",
      viewSummary: "View Summary →",
      backToSummary: "Back to Summary →",
    },
    progress: {
      label: "Demo Progress",
      stepOf: "Step {n} of {total}",
      remaining: "~{s}s remaining",
    },
    summary: {
      eyebrow: "AI Executive Summary",
      title: "Here is what SpendPilot found",
      company: "Company",
      monthlySpend: "Monthly SaaS Spend",
      annualSpend: "Annual SaaS Spend",
      potentialSavings: "Potential Annual Savings",
      inactiveLicenses: "Inactive Licenses",
      duplicateTools: "Duplicate Tools",
      departments: "Departments Analyzed",
      renewals: "Upcoming Renewals (30d)",
      health: "Business Health",
      confidence: "AI Confidence",
      hoursSaved: "Finance Hours Saved",
      topOpportunities: "Top Opportunities",
      roi: "Estimated ROI",
      roiValue: "Very High",
      optimization: "Optimization Score",
    },
    impact: {
      eyebrow: "Business Impact",
      title: "Acme Technologies — measured impact",
      lead: "One audit of subscriptions, PayPal recurring payments and SSO usage produced a clear savings plan.",
    },
    executive: {
      eyebrow: "CFO Briefing",
      title: "Executive summary",
      lead: "SpendPilot AI recommends a sequenced rightsizing and renewal program for Acme Technologies, grounded in PayPal invoice history and live seat telemetry.",
    },
    complete: {
      title: "Demo Completed Successfully",
      line1: "SpendPilot AI intelligently routes AI requests through Firebase AI Logic while supporting automatic fallback and a future-ready architecture for on-device AI.",
      line2: "Identified approximately {potentialAnnualSavings} in annual savings for Acme Technologies with verified confidence ratings.",
      line3: "You can now continue exploring the application or test the AI Engine Control Center.",
      continue: "Explore AI Engine",
      restart: "Restart Demo",
      dismiss: "Dismiss",
    },
  };

  window.SPENDPILOT_DEMO_CONFIG = {
    id: "spendpilot-guided-demo",
    version: 2,
    steps: STEPS,
    strings: STRINGS,
    chatPrompt: CHAT_PROMPT,
    timing: { avgSecondsPerStep: 5 },
    storage: { state: "spendpilot_demo_state", welcome: "spendpilot_demo_welcome" },
  };
})();
