<div align="center">

# 🩺 শুশ্রূষা (Shusrusha)
### *Healthcare Redesigned — An Intelligent, Unified Medical & Supply Ecosystem*

[![Track](https://img.shields.io/badge/Focus-Medical_%26_Healthcare_(SDG_3.8)-087F68?style=for-the-badge&logo=healthcare&logoColor=white)](#un-sdg-alignment)
[![Team](https://img.shields.io/badge/Team-Onuronon_(BUET_CSE)-1A237E?style=for-the-badge&logo=google-classroom&logoColor=white)](#team-onuronon)
[![License](https://img.shields.io/badge/License-MIT-teal?style=for-the-badge&logo=open-source-initiative&logoColor=white)](LICENSE)

<br/>

[![React 19](https://img.shields.io/badge/React_19-Frontend_Prototype-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict_Types-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-Modern_UI-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite_8-Lightning_Fast-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Gemini AI](https://img.shields.io/badge/Clinical_AI-Workflow_Ready-4E75F6?style=flat-square&logo=google-gemini&logoColor=white)](#ai-architecture)

<br/>

**Shusrusha (শুশ্রূষা)** is an intelligent healthcare orchestration platform engineered for Bangladesh. It unites distressed patients, specialist doctors, emergency ICU ambulances, community pharmacies, and pharmaceutical suppliers in one bilingual (**বাংলা / EN**) software ecosystem powered by transparent telemetry simulation and domain-scoped AI workflows.

[Explore Patient Portal](#patient-experience) • [Doctor Portal](#doctor-portal) • [Pharmacy & B2B Portal](#b2b-supply-chain-portal) • [Ambulance Portal](#ambulance-portal) • [Prototype Instructions](#prototype-instructions) • [AI & Media Disclosures](#ai-disclosures)

</div>

---

## 📑 Table of Contents
- [📌 Executive Overview](#executive-overview)
- [🚨 The Problem in Bangladesh](#the-problem)
- [💡 The Shusrusha Solution](#the-solution)
- [🔄 System Workflows & User Journeys](#system-workflows)
- [✨ Core Features (Interactive Prototype)](#core-features)
- [🧪 Software-Only Prototype & Simulated Telemetry](#simulated-telemetry)
- [🤖 AI Integration Architecture](#ai-architecture)
- [💼 Sustainable Business Model & Unit Economics](#business-model)
- [🌍 UN SDG Alignment](#un-sdg-alignment)
- [🛠️ Tech Stack](#tech-stack)
- [🚀 Prototype Instructions (Run & Deploy)](#prototype-instructions)
- [🗺️ Future Implementations & Roadmap](#future-roadmap)
- [👥 Team Onuronon](#team-onuronon)
- [📜 License, AI Tools, Pitch Media & API Disclosures](#ai-disclosures)

---

<a id="executive-overview"></a>
## 📌 Executive Overview

In Bangladesh, healthcare delivery suffers from extreme **information asymmetry and logistical fragmentation**. During emergencies, families make panicked phone calls hunting for ICU beds, specialized ambulances, and life-saving medicines, while small pharmacies struggle with stockouts, counterfeit drugs, and manual restocking.

**Shusrusha** unites these disjointed stakeholders into one singular digital platform across **5 interactive role-based portals**:
1. **For Patients (`/patient`):** Live emergency hospital ICU/CCU radar (Leaflet + OpenStreetMap), blood bank donor matching with on-demand donor details dialogs, hospital-verified emergency donations, local pharmacy price comparison, medical records, automated vaccination & medication dose reminders, first-aid education with an interactive First Aid Emergency Response Minimap, and verified healthcare reviews.
2. **For Doctors (`/doctor`):** Live OPD queue & triage priority sorting (`Red` / `Yellow` / `Green`), patient vitals & AI diagnostic summaries, smart digital e-prescription (`Rx`) generation, and a role-scoped Pharmacy & Supplier Quality Audit center.
3. **For Pharmacies (`/pharmacy`):** Real-time digital medicine ledger, stock-status alerts, customer order lifecycle tracking, and B2B restock requests directly to wholesale distributors.
4. **For Medicine Companies & Wholesalers (`/supplier`):** Direct visibility into pharmacy restock queues, bulk SKU depot management, epidemiological demand forecasting, and DGDA batch & expiry tracking.
5. **For Emergency Ambulances (`/ambulance`):** Real-time 999 SOS dispatch acceptance, duty status switching, GPS trip & metered-fare logs, pre-shift oxygen/ventilator gear audits, and read-only verified patient feedback.

---

<a id="the-problem"></a>
## 🚨 The Problem in Bangladesh

<div align="center">
<table>
<tr>
<td width="33%" align="center">
<h3>🚑 1. Emergency Blindness</h3>
<p align="left">
Over <b>70% of ICU beds and ambulances</b> operate without centralized tracking. Patients in critical states waste golden hours traveling between hospitals only to be turned away due to bed shortages.
</p>
</td>
<td width="33%" align="center">
<h3>💊 2. Pharmacy Disconnect</h3>
<p align="left">
Patients visit <b>3 to 5 separate pharmacies</b> to source prescribed medications. Small pharmacies manage inventory on physical notebooks (Halkhata), leading to stockouts, expired meds, and counterfeit vulnerability.
</p>
</td>
<td width="33%" align="center">
<h3>📑 3. Diagnostic Jargon & Overload</h3>
<p align="left">
Patients cannot decipher dense laboratory reports (CBC, Lipid profiles, Radiology), causing extreme anxiety and doctor fatigue over routine clerical queries in overburdened clinics.
</p>
</td>
</tr>
</table>
</div>

> [!IMPORTANT]
> **Root Cause:** The healthcare crisis in Bangladesh is fundamentally an **information coordination problem**, not solely a resource shortage. Shusrusha eliminates this friction with verifiable, transparent software.

---

<a id="the-solution"></a>
## 💡 The Shusrusha Solution

Shusrusha functions as a 5-portal unified ecosystem connecting every critical endpoint of care:

```mermaid
flowchart TD
    subgraph CareTier ["Clinical & Emergency Care Endpoints"]
        direction LR
        Patient["🧑‍⚕️ Patients<br/>& Families"]
        Doctor["🩺 Doctors &<br/>OPD Clinics"]
        Ambulance["🚑 ICU Ambulances<br/>& 999 Fleet"]
    end

    Core["🩺 Shusrusha Unified Core Engine (শুশ্রূষা)<br/>5-Portal Bilingual Medical & Supply Platform (বাংলা / EN)"]

    subgraph SupplyTier ["Supply Chain & AI Diagnostics"]
        direction LR
        Pharmacy["💊 Retail<br/>Pharmacies"]
        Wholesaler["🏭 Medicine<br/>Distributors"]
        AI["🤖 Clinical<br/>AI Copilot"]
    end

    Patient <-->|"SOS, Records & Reminders"| Core
    Doctor <-->|"Triage, E-Rx & Quality Audits"| Core
    Ambulance <-->|"GPS Dispatch & Life Support"| Core
    Core <-->|"Live Stock & Restock"| Pharmacy
    Core <-->|"Wholesale & Batch Tracking"| Wholesaler
    AI -.->|"Report OCR & Surge Forecast"| Core

    classDef coreStyle fill:#087F68,stroke:#044D3F,stroke-width:2px,color:#fff;
    classDef nodeStyle fill:#F5FAF8,stroke:#087F68,stroke-width:1.5px,color:#172D2A;
    classDef aiStyle fill:#1A237E,stroke:#087F68,stroke-width:1.5px,color:#fff;

    class Core coreStyle;
    class Patient,Doctor,Ambulance,Pharmacy,Wholesaler nodeStyle;
    class AI aiStyle;
```

---

<a id="system-workflows"></a>
## 🔄 System Workflows & User Journeys

<details open>
<summary><b>🚨 Workflow 1: The Emergency Rescue Flow</b></summary>
<br/>

```mermaid
sequenceDiagram
    autonumber
    actor Patient as 🧑‍💼 Patient/Relative
    participant App as 📱 Shusrusha App
    participant Hospital as 🏥 Nearest Hospitals
    participant Ambulance as 🚑 ICU Ambulance
    participant AI as 🤖 Clinical AI

    Patient->>App: Clicks "Emergency Help" & selects required care (ICU/Ambulance)
    App->>Hospital: Queries simulated real-time ICU/CCU bed vacancy & triage capacity
    App->>Ambulance: Dispatches nearest GPS-tracked ICU vehicle
    App-->>Patient: Confirms booking with ETA, distance, and direct emergency hotline
    Patient->>App: Uploads previous lab reports / prescription
    App->>AI: Synthesizes medical history into emergency clinical summary
    AI-->>Hospital: Delivers instant pre-arrival briefing to attending ER doctors
```
</details>

<details>
<summary><b>📦 Workflow 2: B2B Medicine Restock & Supply Chain Flow</b></summary>
<br/>

```mermaid
sequenceDiagram
    autonumber
    actor Pharmacy as 💊 Local Pharmacy
    participant System as 💻 Shusrusha B2B Portal
    participant AI as 📈 Demand Forecast AI
    actor Supplier as 🏭 Pharmaceutical Distributor

    Pharmacy->>System: Logs daily sales or runs digital inventory update
    System->>AI: Analyzes consumption velocity & seasonal trends (e.g., Dengue, Fever)
    AI-->>System: Detects "Low Stock" threshold & drafts automated Restock Request
    System->>Supplier: Routes wholesale restock purchase order with live supplier pricing
    Supplier->>System: Accepts order & generates dispatch tracking
    System-->>Pharmacy: Updates batch expiry dates and live shelf inventory automatically
```
</details>

---

<a id="core-features"></a>
## ✨ Core Features (Interactive Prototype)

<a id="patient-experience"></a>
### 1. 🧑‍⚕️ Patient Portal (`/patient/*`)
* **Patient Dashboard (`/patient`):** Corridor transit banner, compact bilingual emergency quick-access hero, personal metrics (`08` stored reports, `03` active meds), nearby hospital status, and a direct **Health Reminders** glance card.
* **Emergency Command Center (`/patient/emergency`):** Interactive **Leaflet Emergency Radar Map** (`EmergencyMap`) using OpenStreetMap tiles showing monitored Dhaka hospitals, live traffic tiers, animated ambulance routes, device GPS / Shahbagh hub anchoring, ICU/CCU bed counters, underlying medical relevance sorting, direct hospital call buttons, Google Maps turn-by-turn directions, and one-tap 999 SOS dispatch simulation.
* **Doctor Checkup & Booking (`/patient/checkup`):** Filterable specialist directory (`Cardiology`, `Medicine`, `Neurology`, `Pediatrics`, etc.) with consultation fee/distance/rating sorting and instant appointment booking.
* **Blood Bank & Urgent Donor Matcher (`/patient/blood-bank`):** Filter volunteer donors by blood group (`O+`, `O-`, `A+`, `B+`, `AB+`, etc.) and component (`Whole Blood`, `Platelets PRP`, `Plasma FFP`), open each donor's **Details** modal dialog (`Component`, `Donations`, `Last Donated` & eligibility, `Phone`), inspect hospital blood bag stock, and broadcast urgent blood requests.
* **Emergency Medical Donations (`/patient/donations`):** Hospital-verified patient crowdfunding campaigns with target progress tracking, urgency badges, **"See Details"** modal dialog, appeal creation modal, and simulated contribution flows.
* **Care & Medicine Discovery (`/patient/pharmacies`):** Real-time search by brand name or generic (`Napa 500mg`, `Seclo 20mg`, `Paracetamol`) comparing unit prices, distance, ratings, and stock status across nearby pharmacies.
* **Universal Medical Records (`/patient/medical-records`):** Digital vault for diagnostic files (CBC, Chest X-Rays, Lipid Profile) with file upload that automatically extracts and syncs prescription schedules into Reminders.
* **Health Reminders & Dose Alarms (`/patient/reminders`):** Dedicated reminder hub accessible under Medical Records showing the patient's upcoming **WHO vaccination schedule**, **next doctor appointment date & time**, and **prescription medication dose timers** (interactive mark-as-taken tracking and prescription upload).
* **AI Clinical Assistant (`/patient/ai-assistant` + Floating AI Button):** Conversational symptom exploration, plain-language lab report summarization guidance, and health terminology support — also accessible from the compact circular floating AI button tailored to every portal.
* **Health Education & First Aid (`/patient/health-education`):** Categorized non-doctor emergency guides featuring an interactive **First Aid Emergency Response Minimap** (`FirstAidMinimap` — CPR at 110 BPM, Heimlich maneuver, trauma care) positioned upfront above the jump-to-section controls, plus a **WHO Pediatric Vaccination Guide**.
* **Verified Healthcare Reviews (`/patient/reviews`):** Privacy-scoped review center where patients view reviews they submitted and rate **Pharmacies**, **Drug Companies & Suppliers**, **Ambulances**, and **Doctors**.

<a id="doctor-portal"></a>
### 2. 🩺 Doctor Portal (`/doctor/*`)
* **Clinical Dashboard (`/doctor`):** Corridor diagnostic rounds strip (`DoctorClinicalAnimation`), live OPD queue (`4 patients`), patient vitals strip (`BP`, `Heart Rate`, `SpO₂`), AI clinical diagnostic summary, and one-click consultation completion & queue advancement.
* **Appointments & Triage (`/doctor/appointments`):** Filterable outpatient schedule (`All`, `Waiting`, `Confirmed`, `Completed`) with triage priority indicators (`Red`, `Yellow`, `Green`) and patient notes.
* **Smart E-Prescription Pad (`/doctor/prescriptions`):** Issue digital prescriptions (`℞`) with dosage, frequency (`1 + 0 + 1`), duration, dynamic medication builder, and pharmacy network sync confirmation.
* **Doctor Quality Audit & Feedback (`/doctor/reviews`):** Role-enforced review center where doctors audit **Pharmacies** and **Drug Companies & Suppliers** (ambulances and fellow doctors are restricted to patient reviews only) and view feedback submitted by their own patients.

<a id="b2b-supply-chain-portal"></a>
### 3. 💊 Pharmacy & 🏭 Supplier B2B Portals (`/pharmacy/*`, `/supplier/*`)
* **Pharmacy Dashboard & Inventory (`/pharmacy`, `/pharmacy/inventory`):** Automated dispensary conveyor banner, stock overview KPIs, full CRUD medicine ledger (`Add`, `Edit`, `Delete`), and stock status filters (`In Stock`, `Low Stock`, `Out of Stock`).
* **Pharmacy Restock & Orders (`/pharmacy/restock`, `/pharmacy/orders`):** Grounded delivery fleet restock tracking (`Incoming` / `Outgoing`, `Pending` / `Approved` / `Rejected` / `Delivered`) and customer order lifecycle management.
* **Supplier Operations Dashboard (`/supplier`):** Wholesale logistics corridor strip, KPI overview, pending pharmacy restock approvals, and depot buffer progress bars.
* **Wholesale Requests & Inventory (`/supplier/requests`, `/supplier/inventory`):** Searchable pharmacy PO approval queue (`Accept` / `Reject`) and bulk depot SKU manager (`Plentiful`, `Adequate`, `Low Buffer`).
* **AI Demand Forecast (`/supplier/demand-ai`):** Epidemiological surge prediction (`Saline +145%` Dengue projection), Dhaka cluster demand pressure meters, and one-click auto-drafted manufacturer purchase orders.
* **Batch & Expiry Tracker (`/supplier/batch-tracker`):** Lot-level expiration countdowns (`Safe`, `Expiring`, `Critical`), DGDA seal compliance indicators, and clearance flagging.

<a id="ambulance-portal"></a>
### 4. 🚑 Ambulance Portal (`/ambulance/*`)
* **Fleet Command Dashboard (`/ambulance`):** Duty status switcher (`Radar Available`, `En Route`, `Patient Onboard`, `Off Duty`), O₂ pressure & ventilator telemetry readouts, live 999 Code Red incoming dispatch card with pickup/hospital details and metered fare transparency, pre-shift life support checklist, and ICU ambulance corridor strip (`AmbulanceFleetAnimation`).
* **Live Dispatches & Trips (`/ambulance/trips`):** Searchable log of emergency handoffs, ambulance categories (`ICU Ambulance`, `Cardiac ALS`, `Basic Non-AC`), onboard equipment used, and metered fares.
* **Life Support Gear Audit (`/ambulance/equipment`):** Pre-shift inspection tracking for 1000L/portable O₂ cylinders, transport ventilator, biphasic AED, suction, and shift sign-off.
* **Patient Feedback Center (`/ambulance/reviews`):** Read-only performance metrics (`4.9 / 5.0` rating, `7.8 Mins` avg ETA, `100% Pass` O₂ check, `Zero Surge` fare trust) and incoming patient ratings (ambulances cannot submit reviews).

<a id="platform-ux"></a>
### 5. 🌐 Platform UX, Bilingual Support & Architecture Highlights
* **Instant Bilingual Switcher (`বাংলা / EN`) with `Noto Sans Bengali`:** Topbar toggle (`বাংলা / EN`, left of Notifications, English default) switches navigation, dashboards, notifications, cards, and portals seamlessly into balanced Bengali typography using Google's `Noto Sans Bengali` font (`LanguageContext` + persistent `localStorage`).
* **Role-Based Profile Editing (`ProfileEditModal`):** Available directly under every portal user's topbar profile dropdown (`Topbar.tsx`), featuring role-specific editable fields, avatar previews, and live header updates.
* **Portal-Scoped Floating AI Assistant (`FloatingAIAssistant`):** A compact circular floating AI action button across all 5 portals (`Patient`, `Doctor`, `Pharmacy`, `Supplier`, `Ambulance`) opening a domain-specialized copilot popup tailored to each role's workflow.
* **Corridor & Topic-Specific Motion Graphics:** Built with `motion/react`, all 5 portal dashboards share a unified corridor strip design paired with custom animated topic banners across every subpage.
* **Role-Aware Live Notification Popover:** Per-portal unread alerts dropdown (`NotificationDropdown`) tailored to Patient, Doctor, Pharmacy, Supplier, and Ambulance workflows.
* **Strict Privacy & Role Governance in Reviews (`mockReviews.ts`):** Enforces domain policy across UI and data layers — patients see only their own submitted reviews, doctors audit only pharmacies/suppliers and read reviews from their own patients, and ambulance operators have strictly read-only incoming feedback.
* **Production SPA Deployment (`vercel.json` + Cache Self-Healing):** Catch-all SPA rewrite (`/(.*) -> /index.html`), strict no-cache HTML headers with stale-chunk cache handling (`main.tsx`), and build-time Git commit metadata inspection (`vite.config.ts`).

---

<a id="simulated-telemetry"></a>
## 🧪 Software-Only Prototype & Simulated Telemetry

> [!NOTE]
> **100% Software Prototype (Zero Physical Hardware Required):**
> Shusrusha is a pure software web application. No physical sensors, microcontrollers, wearable hardware, or medical instruments are attached or required to run or evaluate this prototype.

All hardware-adjacent readouts and real-time feeds are **demonstrated using deterministic simulated and dummy data** in client-side state (`src/utils/` and page state):
- **Patient Vitals & Clinical Telemetry:** Resting `BP`, `Heart Rate`, and `SpO₂` readings in the Doctor Portal and Patient Checkup views use realistic clinical sample profiles.
- **Hospital ICU/CCU Vacancy & Traffic Tiers:** Dhaka hospital ICU/CCU counts, ER fees, and corridor traffic waves are simulated locally in `EmergencyMap.tsx`.
- **Ambulance GPS, O₂ Cylinders & Gear Audits:** Ambulance coordinates, route polylines, `1000L O₂` cylinder pressure readouts, ventilator readiness, and 999 Code Red SOS alerts run on simulated client-side dispatch state.
- **Laboratory OCR & Epidemic Forecasting AI:** Conversational AI replies, report summaries, and Dengue IV saline surge forecasts run via deterministic domain logic (`aiDemoChat.ts` and simulated forecast data) without requiring live backend credentials or external hardware feeds.

---

<a id="ai-architecture"></a>
## 🤖 AI Integration Architecture

Shusrusha is architected around domain-specific clinical and supply-chain pipelines rather than a generic prompt box — combining planned multimodal document extraction, clinical safety guardrails, and localized inventory demand forecasting:

```mermaid
flowchart TD
    subgraph Input ["Data Sources"]
        Doc["Scanned Lab Reports<br/>(PDF / Image)"]
        History["Inventory Velocity<br/>(Sales Logs)"]
        Symptom["Patient Query<br/>(Bangla / English)"]
    end

    subgraph Intelligence ["Shusrusha AI Pipeline"]
        OCR["Multimodal Vision OCR<br/>(Gemini API Target)"]
        TriageEngine["Clinical Safety Rules<br/>(WHO / DGDA Guardrails)"]
        ForecastingEngine["Demand Predictor<br/>(Time-Series Model)"]
    end

    subgraph Output ["Value Delivered"]
        ReportSum["Simplified Report<br/>(Bangla & English)"]
        Alert["Stockout & Expiry Alert<br/>(To Wholesalers)"]
        DoctorSummary["Doctor Briefing<br/>(Pre-Arrival ER Summary)"]
    end

    Doc --> OCR --> TriageEngine --> ReportSum
    Doc --> OCR --> DoctorSummary
    History --> ForecastingEngine --> Alert
    Symptom --> TriageEngine --> ReportSum
```

### 1. Patient AI: Multimodal Lab Report Simplification & Triage
- **Bengali & English Multimodal OCR (Target Pipeline):** Extracts reference ranges, out-of-bounds biomarkers, and test values from physical lab report scans.
- **Plain-Language Synthesis:** Translates obscure medical jargon into accessible summaries with prominent disclaimers advising professional doctor consultation.
- **Red-Flag Screening:** Flags critical emergency anomalies (e.g., platelet count plunge in suspected Dengue) and directs users toward immediate Emergency Assistance.

### 2. Logistics AI: Dynamic Inventory & Demand Forecasting
- **Epidemic & Seasonal Tracking:** Learns seasonal illness patterns across Bangladesh (e.g., respiratory infections in winter, waterborne and vector-borne surges during monsoons) to forecast localized medication demand.
- **Waste & Expiry Minimization:** Alerts pharmacists 60–90 days before drug batches expire and suggests clearance workflows or supplier return authorizations.

---

<a id="business-model"></a>
## 💼 Sustainable Business Model & Unit Economics

Shusrusha operates as a multi-sided healthcare platform designed for sustainable commercial unit economics:

<div align="center">
<table>
<thead>
<tr>
<th>Revenue Stream</th>
<th>Target Audience</th>
<th>Pricing & Mechanism</th>
<th>Scalability Factor</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>B2B Pharmacy SaaS</b></td>
<td>Retail Pharmacies</td>
<td><b>Freemium + ৳750/mo</b> for automated inventory, restock alerts, and POS features.</td>
<td>Over 150,000+ retail pharmacies across Bangladesh seeking digitization.</td>
</tr>
<tr>
<td><b>Wholesale Restock Take-Rate</b></td>
<td>Pharma Distributors</td>
<td><b>1.2% – 2.0% transaction commission</b> on restock orders processed through the B2B portal.</td>
<td>Captures recurring volume in Bangladesh's pharmaceutical supply market.</td>
</tr>
<tr>
<td><b>Emergency & Diagnostic Leads</b></td>
<td>Private Hospitals, Diagnostic Centers, Ambulances</td>
<td><b>Pay-per-confirmed-booking fee</b> for emergency ICU/bed allocations and diagnostic tests.</td>
<td>Directly monetizes high-intent private healthcare spend without charging patients.</td>
</tr>
<tr>
<td><b>Anonymized Healthcare Trends</b></td>
<td>Research Institutions & Health Brands</td>
<td><b>Enterprise data subscriptions</b> on anonymized, aggregate seasonal health trends.</td>
<td>High-margin software data product that scales nationwide.</td>
</tr>
</tbody>
</table>
</div>

### 📊 Unit Economics Snapshot
- **Customer Acquisition Cost (CAC - Pharmacy):** ৳1,200 (field onboarding in high-density pharmacy hubs such as Mitford & Dhanmondi).
- **Lifetime Value (LTV - Pharmacy):** ৳18,000 (assuming 24-month retention on SaaS + restock transactions).
- **Estimated LTV / CAC Ratio:** **15:1**.

---

<a id="un-sdg-alignment"></a>
## 🌍 UN SDG Alignment

Shusrusha directly advances three United Nations Sustainable Development Goals:

> [!IMPORTANT]
> ### 🎯 Target 3.8: Universal Health Coverage
> *"Achieve universal health coverage, including financial risk protection, access to quality essential health-care services and access to safe, effective, quality and affordable essential medicines and vaccines for all."*
> 
> **⭐ How Shusrusha Delivers:**
> - **Real-Time Price & Stock Transparency:** Reduces predatory medicine markups and saves search time during medical emergencies.
> - **Emergency Bed & Ambulance Allocation:** Helps prevent transit delays through live triage visibility across hospital networks.

- **Target 9.c (ICT Infrastructure):** Expands access to modern digital supply-chain tooling for community and suburban pharmacies.
- **Target 10.2 (Reduced Inequalities):** Broadens healthcare visibility across urban and underserved populations regardless of language preference (`বাংলা / EN`).

---

<a id="tech-stack"></a>
## 🛠️ Tech Stack

### Frontend Prototype Stack (Implemented)
- **Framework:** [React](https://react.dev/) (`^19.3.1`) + [React DOM](https://react.dev/) (`^19.3.1`)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (`~6.0.3`, strict typing)
- **Bundler & Dev Server:** [Vite](https://vitejs.dev/) (`^8.4.0`) with `@vitejs/plugin-react` (`^6.3.0`)
- **Styling & Typography:** [Tailwind CSS v4](https://tailwindcss.com/) (`^4.3.5` + `@tailwindcss/vite`) + Google Fonts (`Inter` & `Noto Sans Bengali`)
- **Animations & Motion Graphics:** [Motion](https://motion.dev/) (`motion` `^14.14.0`)
- **Interactive Maps:** [Leaflet](https://leafletjs.com/) (`leaflet` `^1.9.4`, `@types/leaflet` `^1.9.23`) + OpenStreetMap tile layers
- **Icons:** [Lucide React](https://lucide.dev/) (`^1.83.0`)
- **Routing & Localization:** [React Router DOM](https://reactrouter.com/) (`^7.18.7`) + `LanguageContext` (`বাংলা / EN`)
- **Code Quality:** [ESLint](https://eslint.org/) (`^10.15.0`) + `typescript-eslint` (`^8.73.0`)

### Planned Production Backend & AI Infrastructure
- **Backend Runtime:** Node.js (Express / Fastify) or Go
- **Database & Storage:** PostgreSQL + Redis (for real-time bed counts and ambulance GPS streams)
- **AI Core:** Google Gemini API (Multimodal lab OCR & clinical RAG) + time-series demand forecasting
- **Realtime Sync:** WebSockets / Server-Sent Events (SSE)

---

<a id="prototype-instructions"></a>
## 🚀 Prototype Instructions (Run & Deploy)

### Prerequisites
- **Node.js** `18+` (with `npm`)

### 1. Run Locally
```bash
cd shushrusha
npm install
npm run dev
```
Open the local Vite URL printed in the terminal (by default `http://localhost:5173`).

### 2. Production Build, Preview & Lint
```bash
# Typecheck and build production bundle into dist/
npm run build

# Preview production build locally
npm run preview

# Run ESLint across the codebase
npm run lint
```

### 3. Interactive Prototype Walkthrough
- **Switch Portals:** Use the **Topbar Portal Switcher** (`Patient Portal`, `Doctor Portal`, `Pharmacy Portal`, `Supplier Portal`, `Ambulance Portal`) to explore all 5 stakeholder experiences.
- **Toggle Language (`বাংলা / EN`):** Click the topbar language button (left of the notification bell) to switch UI copy seamlessly between English and Bengali.
- **Edit Active User Profile:** Click the top-right user profile menu and select **Edit Profile Details** to customize portal-specific profile details live.
- **Open Domain AI Copilot:** Click the floating circular emerald AI button in the bottom-right corner on any portal for role-tailored clinical, pharmacy, supply-chain, or dispatch prompts (or open `/patient/ai-assistant` for the full view).
- **Test Interactive Modules:**
  - `/patient/emergency`: Click hospital cards or radar pins, sort by rating/price/distance, or dispatch an emergency ambulance.
  - `/patient/blood-bank`: Filter volunteer donors by blood group/component and click **Details** to inspect full donor eligibility metadata.
  - `/patient/health-education`: Explore the **First Aid Emergency Response Minimap** scenarios and **WHO Pediatric Vaccination Schedule**.
  - `/patient/medical-records` → **Health Reminders**: Upload a sample prescription file or mark scheduled medicine doses as taken.

### 4. Static SPA Deployment
The repository is configured in `shushrusha/vercel.json` with SPA fallback routing (`/(.*) -> /index.html`) and cache-control headers. It can be deployed directly as a static frontend site (`Build Command: npm run build`, `Output Directory: dist`) on **Vercel**, **Netlify**, or **GitHub Pages**.

---

<a id="future-roadmap"></a>
## 🗺️ Future Implementations & Roadmap

```mermaid
flowchart TD
    subgraph P1 ["Phase 1: Frontend Prototype & UX"]
        direction TB
        P1_A["Interactive 5-Portal<br/>React Web Application"]
        P1_B["Bilingual বাংলা / EN UI<br/>& Simulated Telemetry"]
        P1_A --> P1_B
    end

    subgraph P2 ["Phase 2: Backend Core & AI"]
        direction TB
        P2_A["Real-Time PostgreSQL<br/>Database & Telemetry"]
        P2_B["Gemini Multimodal<br/>Report OCR Pipeline"]
        P2_C["Automated Wholesale<br/>Restocking Engine"]
        P2_A --> P2_B --> P2_C
    end

    subgraph P3 ["Phase 3: Field Pilot & Deploy"]
        direction TB
        P3_A["High-Density Pilot<br/>Pharmacies & Clinics"]
        P3_B["Real-Time Sync<br/>Beds & Ambulances"]
        P3_A --> P3_B
    end

    subgraph P4 ["Phase 4: Nationwide Scale"]
        direction TB
        P4_A["Low-Bandwidth Reach<br/>SMS & USSD Fallback"]
        P4_B["Divisional Expansion<br/>Across Bangladesh"]
        P4_A --> P4_B
    end

    P1 --> P2 --> P3 --> P4

    classDef phase fill:#F5FAF8,stroke:#087F68,stroke-width:1.5px,color:#172D2A;
    class P1,P2,P3,P4 phase;
```

<details>
<summary><b>🔍 Planned Technical Upgrades</b></summary>

1. **Offline-First & SMS/USSD Fallback:** Query emergency bed vacancies and medicine availability in rural areas via shortcode SMS or USSD menus.
2. **DGDA Verification & Barcode Scanning:** Mobile camera verification of DGDA medicine batch seals to curb counterfeit pharmaceuticals.
3. **Crowdfunded Emergency Micro-Grants:** Verified hospital-linked bKash/Nagad micro-crowdfunding flows for emergency ICU deposits.
</details>

---

<a id="team-onuronon"></a>
## 👥 Team Onuronon

Built by **Team Onuronon** (Department of Computer Science & Engineering, BUET):

<div align="center">
<table>
<thead>
<tr>
<th align="center">Member</th>
<th align="center">Role</th>
<th align="center">Institution & Department</th>
<th align="center">Student ID</th>
</tr>
</thead>
<tbody>
<tr>
<td align="center"><b>Md. Mahin Reza</b></td>
<td align="center">Team Leader & Full-Stack Architect</td>
<td align="center">BUET • Computer Science & Engineering</td>
<td align="center"><code>2405073</code></td>
</tr>
<tr>
<td align="center"><b>Shanzad Bin Anwar</b></td>
<td align="center">Frontend Engineer & UI/UX Specialist</td>
<td align="center">BUET • Computer Science & Engineering</td>
<td align="center"><code>2405089</code></td>
</tr>
<tr>
<td align="center"><b>Md. Maniruzzaman Mridul</b></td>
<td align="center">Systems & AI Research Engineer</td>
<td align="center">BUET • Computer Science & Engineering</td>
<td align="center"><code>2405029</code></td>
</tr>
<tr>
<td align="center"><b>Arif Awasaf</b></td>
<td align="center">Data Modeling & Product Strategist</td>
<td align="center">BUET • Computer Science & Engineering</td>
<td align="center"><code>2405102</code></td>
</tr>
</tbody>
</table>
</div>

---

<a id="ai-disclosures"></a>
## 📜 License, AI Tools, Pitch Media & API Disclosures

### 📄 Open Source License
This project is open-source under the **[MIT License](LICENSE)**.

### 🤖 AI-Assisted Coding & Development Disclosure
All AI tools used to assist during software design, coding, prototyping, and documentation are transparently disclosed below:

<div align="center">
<table width="100%">
<thead>
<tr>
<th style="white-space: nowrap; width: 24%;">AI Tool / Platform</th>
<th style="white-space: nowrap; width: 32%;">Role in Development</th>
<th>Human Authorship & Oversight</th>
</tr>
</thead>
<tbody>
<tr>
<td style="white-space: nowrap;"><b>Google Antigravity</b></td>
<td>Agentic coding assistance, component refactoring, CSS/accessibility checks, Playwright browser verification, and documentation updates.</td>
<td>System architecture, Bangladesh healthcare workflow design, portal logic, and final code review by Team Onuronon.</td>
</tr>
<tr>
<td style="white-space: nowrap;"><b>Anthropic Claude</b></td>
<td>Early frontend component prototyping, Tailwind CSS layout refinements, and state debugging assistance.</td>
<td>Product specifications, clinical safety disclaimers, and UX hierarchy defined by Team Onuronon.</td>
</tr>
<tr>
<td style="white-space: nowrap;"><b>Google Gemini</b><br/><small>(Media & Target API)</small></td>
<td>Scenario planning for First Aid visual storytelling, synthetic pitch media/voiceover support, and target multimodal OCR architecture.</td>
<td>Healthcare domain modeling, WHO/DGDA reference structure, and prototype UX verified by Team Onuronon.</td>
</tr>
</tbody>
</table>
</div>

### 🎬 Pitch Videos, Animations & Voiceover Disclosure (AI-Generated Content Notice)
- **Labeling of AI-Generated Content:** Any pitch video visuals, First Aid scenario clips, or synthetic voiceovers included in presentation deliverables are **fully AI-generated and/or programmatically rendered** (using **Google Gemini** for AI media/voiceover generation where utilized, and **React + `motion/react` + Playwright + FFmpeg** for programmatic `1920×1080` UI animation exports). No unverified live clinical footage is represented as real patient data.

### 📦 Third-Party APIs & Open-Source Library Disclosures
- **Mapping & Tiles:** [Leaflet](https://leafletjs.com/) (`1.9.4`) consuming standard public raster map tiles from [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`).
- **Fonts:** [Google Fonts](https://fonts.google.com/) serving `Inter` and `Noto Sans Bengali`.
- **Frontend Packages:** `react`, `react-dom`, `react-router-dom`, `motion`, `lucide-react`, `tailwindcss`, `@tailwindcss/vite`, `typescript`, `vite`, `@vitejs/plugin-react`, `eslint`, `typescript-eslint` (complete dependency manifest in [package.json](package.json)).

<br/>

<div align="center">
<sub>Designed by <b>Team Onuronon</b>. Health for all, empowered by software.</sub>
</div>
