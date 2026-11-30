# SpendPilot AI — Enterprise SaaS Spend Intelligence

> **Google Firebase Build Hybrid AI Hackathon Submission**  
> An autonomous financial operations platform combining **Firebase AI Logic (Gemini Developer API)** as the primary intelligence engine with **SpendPilot FastAPI / OpenRouter fallback** and a future-ready architecture for **Local On-Device AI (Gemini Nano)**.

---

## 🚀 Overview

**SpendPilot AI** is an enterprise-grade financial operations and software subscription governance platform. Built with a distinctive neo-brutalist design system, SpendPilot AI continuously audits SaaS subscriptions, tracks seat utilization, detects redundant tools, simulates financial changes, and negotiates renewals.

For the **Google Firebase Build Hybrid AI Hackathon**, SpendPilot AI introduces an enterprise **AI Provider Router** that intelligently coordinates between Google's **Firebase AI Logic**, server-side fallback resilience, and client-side on-device models.

---

## 🎯 Problem Statement

Corporate software spend has become one of the most severe OpEx leaks in modern business:
1. **Ghost Licenses & Inactive Seats:** Over 30% of enterprise SaaS licenses sit completely unused, silently burning cash through automated billing renewals.
2. **Duplicative Tech Stacks:** Distributed teams purchase overlapping software (e.g., Figma + Miro, Zoom + Google Meet, Otter + Gong) without centralized visibility.
3. **Single-Point Cloud AI Failure:** Traditional AI tools rely on a single cloud LLM API. Outages, rate limits, or network partitions immediately break mission-critical finance operations.
4. **Data Privacy vs. Speed Dilemma:** Finance teams want the speed and privacy of on-device processing for sensitive employee data without losing the deep reasoning of cloud foundation models.

---

## 💡 Solution: Enterprise Hybrid AI

SpendPilot AI solves this through a multi-tiered, self-healing **AI Provider Router**:

- **Firebase AI Logic (Primary):** All AI tasks (chat advisory, contract rightsizing, impact simulation, and forecasting) default to **Firebase AI Logic** via the **Gemini Developer API** (`gemini-1.5-flash`), taking advantage of Google's state-of-the-art reasoning and structured outputs.
- **OpenRouter / FastAPI (Automated Fallback):** If upstream rate limits, network partitions, or outages occur, the router transparently switches to the SpendPilot FastAPI OpenRouter backend without interrupting the user.
- **Local AI (Future-Ready On-Device):** Pre-configured support for browser-native **Chrome Gemini Nano** (`window.ai`), keeping confidential payroll and employee roster data completely within the client machine.
- **Enterprise AI Engine Control Center (`ai_engine.html`):** A dedicated control room providing live provider telemetry, roundtrip latency tracking, request logs, token estimates, one-click AI diagnostics, and failover protection.

```
                              ┌────────────────────────────────────────┐
                              │          SpendPilot AI User            │
                              │       (CFO / Finance Director)         │
                              └───────────────────┬────────────────────┘
                                                  │
                                                  ▼
                              ┌────────────────────────────────────────┐
                              │          SpendPilot AI App             │
                              │   (HTML5, Vanilla JS, Tailwind CSS)    │
                              └───────────────────┬────────────────────┘
                                                  │
                                                  ▼
                              ┌────────────────────────────────────────┐
                              │          AI Provider Router            │
                              │     (Self-Healing State Machine)       │
                              └───────┬────────────────────────┬───────┘
                                      │                        │
                    [Primary Request] │                        │ [Failover / Fallback]
                                      ▼                        ▼
                      ┌───────────────────────────────┐ ┌──────────────────────────────┐
                      │      Firebase AI Logic        │ │     OpenRouter / FastAPI     │
                      │  (Gemini Developer API Flash) │ │   (SpendPilot Python Core)   │
                      └───────────────┬───────────────┘ └──────────────┬───────────────┘
                                      │                                │
                                      └───────────────┬────────────────┘
                                                      │
                                                      ▼ [Future / On-Device Mode]
                                      ┌────────────────────────────────┐
                                      │      Local AI (Gemini Nano)    │
                                      │   (Chrome Prompt API In-Browser│
                                      └───────────────┬────────────────┘
                                                      │
                                                      ▼
                                      ┌────────────────────────────────┐
                                      │    Enterprise AI Response:     │
                                      │ • Actionable Recommendation    │
                                      │ • Visual Confidence Meter %    │
                                      │ • Step-by-Step Reasoning Trail │
                                      │ • Telemetry Logged to Engine   │
                                      └────────────────────────────────┘
```

---

## ⚡ Key Features

### 1. 🧠 AI Engine Control Center (`ai_engine.html`)
- **Live System Overview:** Real-time metrics for Current Provider, Mode, Model, Cloud vs. On-Device execution, Average Latency, Today's & Total Requests, and Token estimation.
- **Provider Selector:** Seamless manual or automated switching between **Auto (Recommended)**, **Firebase AI Logic**, **OpenRouter**, and **Local AI (Coming Soon)** with failover protection.
- **One-Click AI Diagnostics:** Probes Internet, Firebase AI Logic, OpenRouter proxy, and Local AI capabilities simultaneously and displays a full diagnostic report.
- **Enterprise Request History:** Audit log tracking Time, Provider, Action Prompt, Roundtrip Latency, Status (`200 OK`), and Tokens.
- **Interactive Architecture Visualizer:** High-level topology diagram illustrating failover pipelines.

### 2. ⚡ AI Impact Simulator (`ai_impact_simulator.html`)
- Allows CFOs to simulate financial changes before modifying contracts:
  - **Cancel Subscription:** Evaluates migration risks, user dependencies, and full annual cost recovery.
  - **Reduce Licenses:** Quantifies savings from pruning inactive seats without harming productivity.
  - **Downgrade Plan:** Analyzes tier-specific features against actual team feature usage.
  - **Upgrade Plan:** Calculates ROI on unlocking enterprise compliance, SSO, and scale tiers.
- **Instant Output:** Monthly Savings, Annual Savings, Risk Level (`LOW` / `MEDIUM` / `HIGH`), Confidence Score %, AI Recommendation, and Estimated Impact.

### 3. 🎯 One-Click AI Actions on Every Subscription Card
Every subscription card in the audit inspector includes dedicated one-click AI action buttons:
- **Optimize:** Generates an immediate rightsizing proposal with precise seat targets.
- **Explain:** Breaks down the tool's cost justification and usage velocity in plain language.
- **Forecast:** Projects forward 6-month budget burn and team seat growth.
- **Draft Email:** Crafts a vendor negotiation or cancellation notice with contract-grounded leverage points.
- **Estimate Savings:** Direct calculation of reclaimable license spend.

### 4. 📊 Confidence Meter & Reasoning Steps
- Every AI response features a visual **Confidence % Meter**:
  - `≥ 85%`: Very High (Green)
  - `65–84%`: Medium / High (Blue)
  - `< 65%`: Low / Cautionary (Red)
- Expandable **Reasoning Steps** revealing why the AI reached its conclusion (e.g., *"Audited active vs inactive seat licenses"*, *"Checked renewal lead-time"*, *"Validated with Firebase AI Logic"*).

### 5. 🩺 Subscription Doctor
- Automates health scoring across the entire software portfolio.
- Flags ghost seats, duplicate tool families, zombie subscriptions, and upcoming renewal deadlines.

### 6. 💬 AI CFO Advisory & Chat
- Context-aware natural language copilot answering complex enterprise spend questions (e.g., *"How can we extend our runway by 3 months?"*).
- Grounded strictly in validated organization data—no hallucinated invoices or prices.

### 7. 🎬 Updated Guided Demo
- Full multi-step walkthrough showcasing the complete workflow:
  1. Welcome
  2. Dashboard
  3. Subscription Doctor
  4. AI CFO Chat
  5. AI Impact Simulator
  6. AI Engine
  7. AI Diagnostics
  8. Provider Selection
  9. Architecture
  10. Forecast
  11. Executive Report
- Concludes with the official mission statement:  
  *"SpendPilot AI intelligently routes AI requests through Firebase AI Logic while supporting automatic fallback and a future-ready architecture for on-device AI."*

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Vanilla JavaScript (ES6+), HTML5, Tailwind CSS (Neo-brutalist custom theme), Google Material Symbols |
| **Primary AI Engine** | **Firebase AI Logic**, Gemini Developer API (`gemini-1.5-flash`), Firebase App Check Debug Provider |
| **Fallback & Cloud Mesh** | Python 3.11+, FastAPI, Uvicorn, Pydantic v2 (Strict validation), HTTPX, OpenRouter API |
| **On-Device (Future)** | Chrome Prompt API (`window.ai` / Gemini Nano) |
| **Testing** | Python `unittest`, FastAPI `TestClient`, End-to-end endpoint verification |

---

## 📦 Project Structure

```
SpendPilot Ai/
├── backend/
│   ├── main.py                  # FastAPI application & static hosting
│   ├── routes/
│   │   └── ai.py                # Validated AI endpoints (/chat, /impact-simulator, etc.)
│   └── services/
│       ├── openrouter_service.py # Cloud inference service & response parsing
│       └── prompts.py           # System instructions & task prompts
├── frontend/
│   ├── js/
│   │   ├── api.js               # API client & INR/date utilities
│   │   ├── firebase-ai.js       # Firebase AI Logic & Router engine (Gemini Developer API + App Check)
│   │   ├── confidence-meter.js  # Reusable Confidence Meter & reasoning component
│   │   ├── store.js             # Shell hydrator, modals & Hybrid AI badge manager
│   │   ├── demo/                # Guided demo config & controller
│   │   └── pages/               # Page-specific controllers (ai_engine.js, subscriptions.js, etc.)
│   ├── data/                    # Synthetic demo datasets (subscriptions, company, etc.)
│   ├── dashboard.html           # Main Executive Dashboard & AI CFO Chat
│   ├── ai_engine.html           # AI Engine Control Center & Diagnostics (New)
│   ├── ai_impact_simulator.html # AI Impact Simulator
│   ├── subscriptions.html       # Subscription Ledger & One-Click AI Actions
│   ├── doctor.html              # Subscription Doctor
│   ├── settings.html            # Company Settings & Hybrid AI Engine panel
│   ├── simulator.html           # What-If Local Simulator
│   ├── negotiator.html          # AI Vendor Negotiator
│   ├── analytics.html           # Spend & Department Analytics
│   ├── reports.html             # Executive PDF-ready Reports
│   └── paypal.html              # PayPal Sandbox Ledger
├── tests/
│   └── test_ai_api.py           # Backend endpoint test suite
├── .env.example                 # Environment variables template
├── requirements.txt             # Python backend dependencies
└── README.md                    # Project documentation
```

---

## 💻 Installation & Running Locally

### Prerequisites
- Python 3.11 or newer
- Modern web browser (Google Chrome 127+ recommended)
- OpenRouter API key for cloud fallback

### 1. Clone repository & install dependencies
```powershell
# In PowerShell:
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

### 2. Configure Environment Variables
Open `.env` and set your OpenRouter API key for the secondary fallback:
```ini
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=nvidia/nemotron-3.5-super-vl:free
```

### 3. Launch the Application
```powershell
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

### 4. Access the Application
- **AI Engine Control Center:** [http://127.0.0.1:8000/ai_engine.html](http://127.0.0.1:8000/ai_engine.html)
- **Executive Dashboard:** [http://127.0.0.1:8000/dashboard.html](http://127.0.0.1:8000/dashboard.html)
- **AI Impact Simulator:** [http://127.0.0.1:8000/ai_impact_simulator.html](http://127.0.0.1:8000/ai_impact_simulator.html)
- **FastAPI Documentation:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

## 🧪 Automated Testing

Execute the test suite verifying all AI endpoints, schema validation, and failover compatibility:
```powershell
python -m unittest discover tests
```
*All 15 automated test suites pass.*

---

## 🎮 Hackathon Demo Instructions

1. **Tour the AI Engine Control Center (`ai_engine.html`):**
   - Click **AI Engine** in the sidebar.
   - Inspect live metrics for Current Provider (`Firebase AI Logic`), Current Mode (`Auto`), and Model (`gemini-1.5-flash`).
   - Click **Run AI Diagnostics** to run simultaneous latency and health checks.
   - Test **Provider Selection** (switch between Auto, Firebase AI Logic, and OpenRouter).
2. **Test One-Click AI Actions on Subscriptions (`subscriptions.html`):**
   - Click **Subscriptions** in the sidebar.
   - In the right-hand **Audit Inspector Card**, click **Optimize**, **Explain**, **Forecast**, **Draft Email**, or **Estimate Savings**.
   - Note the real-time **Confidence Bar** and **Reasoning Steps & Why AI reached this conclusion**.
3. **Run a Simulation in AI Impact Simulator (`ai_impact_simulator.html`):**
   - Select a subscription (e.g., *Adobe Creative Cloud* or *Canva*).
   - Select an action (e.g., *Reduce Licenses* or *Downgrade Plan*).
   - Click **Simulate with AI** to view projected monthly/annual savings, risk score, and recommendation.
4. **Experience the Guided Demo:**
   - On the Dashboard, click **Start Demo** and follow the updated 11-step walkthrough ending with the Firebase Hybrid AI mission statement.

---

## 📄 License

This project is licensed under the Apache 2.0 License.
