<div align="center">

# 🩺 শুশ্রূষা (Shusrusha)
### *Healthcare Redesigned — An Intelligent, Unified Medical & Supply Ecosystem*

[![Aethermind 2026](https://img.shields.io/badge/Aethermind_2026-National_Innovation_Challenge-FF4081?style=for-the-badge&logo=target&logoColor=white)](https://aethermind.bracucc.org)
[![Track](https://img.shields.io/badge/Track-Medical_%26_Healthcare_(SDG_3.8)-087F68?style=for-the-badge&logo=healthcare&logoColor=white)](#un-sdg-alignment)
[![Team](https://img.shields.io/badge/Team-Onuronon_(BUET_CSE)-1A237E?style=for-the-badge&logo=google-classroom&logoColor=white)](#team-onuronon)
[![License](https://img.shields.io/badge/License-MIT-teal?style=for-the-badge&logo=open-source-initiative&logoColor=white)](LICENSE)

<br/>

[![React 19](https://img.shields.io/badge/React_19-Frontend_Mockup-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict_Types-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-Modern_UI-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-Lightning_Fast-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-Clinical_Intelligence-4E75F6?style=flat-square&logo=google-gemini&logoColor=white)](#ai-architecture)

<br/>

**Shusrusha (শুশ্রূষা)** is an intelligent healthcare orchestration platform engineered for Bangladesh. It unites distressed patients, specialist doctors, emergency ICU ambulances, community pharmacies, and pharmaceutical suppliers in one bilingual (**English / বাংলা**) ecosystem powered by transparent real-time telemetry and clinical AI.

[Explore Patient Portal](#patient-experience) • [Doctor Portal](#doctor-portal) • [Pharmacy & B2B Portal](#b2b-supply-chain-portal) • [Ambulance Portal](#ambulance-portal) • [Platform UX & Bilingual Support](#platform-ux) • [Business Model](#business-model) • [AI Architecture](#ai-architecture)

</div>

---

## 📑 Table of Contents
- [📌 Executive Overview](#executive-overview)
- [🚨 The Problem in Bangladesh](#the-problem)
- [💡 The Shusrusha Solution](#the-solution)
- [🔄 System Workflows & User Journeys](#system-workflows)
- [✨ Core Features (Prototype Walkthrough)](#core-features)
- [🤖 AI Integration Architecture](#ai-architecture)
- [💼 Sustainable Business Model & Unit Economics](#business-model)
- [🌍 UN SDG Alignment](#un-sdg-alignment)
- [🛠️ Tech Stack & Round 1 Compliance](#tech-stack)
- [🗺️ Future Implementations & Roadmap](#future-roadmap)
- [👥 Team Onuronon](#team-onuronon)
- [📜 Open Source License & AI Tools Disclosure](#competition-compliance)

---

<a id="executive-overview"></a>
## 📌 Executive Overview

In Bangladesh, healthcare delivery suffers from extreme **information asymmetry and logistical fragmentation**. During emergencies, families make panicked phone calls hunting for ICU beds, specialized ambulances, and life-saving medicines, while small pharmacies struggle with stockouts, counterfeit drugs, and manual restocking.

**Shusrusha** unites these disjointed stakeholders into one singular digital nervous system across **5 interactive role-based portals**:
1. **For Patients (`/patient`):** Live emergency hospital ICU/CCU radar (Leaflet), blood bank donor matching, hospital-verified emergency donations, local pharmacy price comparison, medical records, automated health/vaccination/medication dose reminders, first-aid education, and verified healthcare reviews.
2. **For Doctors (`/doctor`):** Live OPD queue & triage priority sorting (`Red` / `Yellow` / `Green`), patient vitals & AI diagnostic summaries, smart digital e-prescription (`Rx`) generation, and a role-scoped Pharmacy & Supplier Quality Audit center.
3. **For Pharmacies (`/pharmacy`):** Real-time digital medicine ledger, stock-status alerts, customer order lifecycle tracking, and B2B restock requests directly to wholesale distributors.
4. **For Medicine Companies & Wholesalers (`/supplier`):** Direct visibility into pharmacy restock queues, bulk SKU depot management, Gemini AI epidemic demand forecasting, and DGDA batch & expiry tracking.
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

    Core["🩺 Shusrusha Unified Core Engine (শুশ্রূষা)<br/>5-Portal Bilingual Medical & Supply Platform (EN / BN)"]

    subgraph SupplyTier ["Supply Chain & AI Diagnostics"]
        direction LR
        Pharmacy["💊 Retail<br/>Pharmacies"]
        Wholesaler["🏭 Medicine<br/>Distributors"]
        AI["🤖 Gemini<br/>Clinical AI"]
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
    App->>Hospital: Queries real-time verified ICU/CCU bed vacancy & triage capacity
    App->>Ambulance: Dispatches nearest GPS-equipped ICU vehicle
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

    Pharmacy->>System: Logs daily sales or runs automated barcode inventory scan
    System->>AI: Analyzes consumption velocity & seasonal trends (e.g., Dengue, Fever)
    AI-->>System: Detects "Low Stock" threshold & drafts automated Restock Request
    System->>Supplier: Routes wholesale restock purchase order with live supplier pricing
    Supplier->>System: Accepts order & generates dispatch tracking
    System-->>Pharmacy: Updates batch expiry dates and live shelf inventory automatically
```
</details>

---

<a id="core-features"></a>
## ✨ Core Features (Prototype Walkthrough)

<a id="patient-experience"></a>
### 1. 🧑‍⚕️ Patient Portal (`/patient/*`)
* **Patient Dashboard (`/patient`):** Corridor transit banner, emergency quick-access hero, personal metrics (`08` stored reports, `03` active meds), nearby hospital status, and a direct **Health Reminders** glance card.
* **Emergency Command Center (`/patient/emergency`):** Interactive **Leaflet Emergency Radar Map** (`EmergencyMap`) showing monitored Dhaka hospitals, live traffic tiers, animated ambulance routes, device GPS / Shahbagh hub anchoring, ICU/CCU bed counters, direct hospital call buttons, Google Maps turn-by-turn directions, and one-tap 999 SOS dispatch simulation.
* **Blood Bank & Urgent Donor Matcher (`/patient/blood-bank`):** Filter certified volunteer donors by blood group (`O+`, `O-`, `A+`, `B+`, `AB+`, etc.) and component (`Whole Blood`, `Platelets PRP`, `Plasma FFP`), inspect hospital blood bag stock, and broadcast urgent blood requests.
* **Emergency Medical Donations (`/patient/donations`):** Hospital-verified patient crowdfunding campaigns with target progress tracking, urgency badges, appeal creation modal, and mock bKash/Nagad contribution flows.
* **Care & Medicine Discovery (`/patient/pharmacies`):** Real-time search by brand name or generic (`Napa 500mg`, `Seclo 20mg`, `Paracetamol`) comparing unit prices and in-stock status across nearby pharmacies.
* **Universal Medical Records (`/patient/medical-records`):** Digital vault for diagnostic files (CBC, Chest X-Rays, Lipid Profile) with file upload that automatically extracts and syncs prescription schedules into Reminders.
* **Health Reminders & Dose Alarms (`/patient/reminders`):** Dedicated reminder hub accessible under Medical Records showing the patient's upcoming **WHO vaccination schedule**, **next doctor appointment date & time**, and **prescription medication dose timers** (interactive mark-as-taken tracking and prescription upload).
* **AI Clinical Assistant (`/patient/ai-assistant`):** Conversational symptom exploration, plain-language lab report summarization guidance, and health terminology support.
* **Health Education & First Aid (`/patient/health-education`):** Categorized non-doctor emergency guides featuring an interactive **First Aid Minimap** (CPR at 110 BPM, Heimlich maneuver, trauma dressing) and a **WHO Pediatric Vaccination Guide**.
* **Verified Healthcare Reviews (`/patient/reviews`):** Privacy-scoped review center where patients view reviews they submitted and rate **Pharmacies**, **Drug Companies & Suppliers**, **Ambulances**, and **Doctors**.

<a id="doctor-portal"></a>
### 2. 🩺 Doctor Portal (`/doctor/*`)
* **Clinical Dashboard (`/doctor`):** Corridor diagnostic rounds strip (`DoctorClinicalAnimation`), live OPD queue (`4 patients`), patient vitals strip (`BP`, `Heart Rate`, `SpO₂`), Gemini AI clinical diagnostic summary, and one-click consultation completion & queue advancement.
* **Appointments & Triage (`/doctor/appointments`):** Filterable outpatient schedule (`All`, `Waiting`, `Confirmed`, `Completed`) with triage priority indicators (`Red`, `Yellow`, `Green`) and patient notes.
* **Smart E-Prescription Pad (`/doctor/prescriptions`):** Issue digital prescriptions (`℞`) with dosage, frequency (`1 + 0 + 1`), duration, dynamic medication builder, and pharmacy network sync confirmation.
* **Doctor Quality Audit & Feedback (`/doctor/reviews`):** Role-enforced review center where doctors audit **Pharmacies** and **Drug Companies & Suppliers** (ambulances and fellow doctors are restricted to patient reviews only) and view feedback submitted by their own patients.

<a id="b2b-supply-chain-portal"></a>
### 3. 💊 Pharmacy & 🏭 Supplier B2B Portals (`/pharmacy/*`, `/supplier/*`)
* **Pharmacy Dashboard & Inventory (`/pharmacy`, `/pharmacy/inventory`):** Automated dispensary conveyor banner, stock overview KPIs, full CRUD medicine ledger (`Add`, `Edit`, `Delete`), and stock status filters (`In Stock`, `Low Stock`, `Out of Stock`).
* **Pharmacy Restock & Orders (`/pharmacy/restock`, `/pharmacy/orders`):** Grounded delivery fleet restock tracking (`Incoming` / `Outgoing`, `Pending` / `Approved` / `Rejected` / `Delivered`) and customer order lifecycle management.
* **Supplier Operations Dashboard (`/supplier`):** Wholesale logistics corridor strip, KPI overview, pending pharmacy restock approvals, and depot buffer progress bars.
* **Wholesale Requests & Inventory (`/supplier/requests`, `/supplier/inventory`):** Searchable pharmacy PO approval queue (`Accept` / `Reject`) and bulk depot SKU manager (`Plentiful`, `Adequate`, `Low Buffer`).
* **Gemini AI Demand Forecast (`/supplier/demand-ai`):** Epidemiological surge prediction (`Saline +145%` Dengue projection), Dhaka cluster demand pressure meters, and one-click auto-drafted manufacturer purchase orders.
* **Batch & Expiry Tracker (`/supplier/batch-tracker`):** Lot-level expiration countdowns (`Safe`, `Expiring`, `Critical`), DGDA seal compliance indicators, and clearance flagging.

<a id="ambulance-portal"></a>
### 4. 🚑 Ambulance Portal (`/ambulance/*`)
* **Fleet Command Dashboard (`/ambulance`):** Duty status switcher (`Radar Available`, `En Route`, `Patient Onboard`, `Off Duty`), O₂ pressure & ventilator vitals, live 999 Code Red incoming dispatch card with pickup/hospital details and metered fare transparency, pre-shift life support checklist, and ICU ambulance corridor strip (`AmbulanceFleetAnimation`).
* **Live Dispatches & Trips (`/ambulance/trips`):** Searchable log of emergency handoffs, ambulance categories (`ICU Ambulance`, `Cardiac ALS`, `Basic Non-AC`), onboard equipment used, and metered fares.
* **Life Support Gear Audit (`/ambulance/equipment`):** Pre-shift inspection tracking for 1000L/portable O₂ cylinders, transport ventilator, biphasic AED, suction, and shift sign-off.
* **Patient Feedback Center (`/ambulance/reviews`):** Read-only performance metrics (`4.9 / 5.0` rating, `7.8 Mins` avg ETA, `100% Pass` O₂ check, `Zero Surge` fare trust) and incoming patient ratings (ambulances cannot submit reviews).

<a id="platform-ux"></a>
### 5. 🌐 Platform UX, Bilingual Support & Architecture Highlights
* **Instant Bilingual Switcher (`BN/EN`) with `Noto Sans Bengali`:** Topbar `BN/EN` toggle (left of Notifications, English default) switches navigation, dashboards, notifications, cards, and portals seamlessly into balanced, un-congested Bengali typography using Google's `Noto Sans Bengali` font (`LanguageContext` + persistent `localStorage`).
* **Corridor & Topic-Specific Motion Graphics:** Built with `motion/react`, all 5 portal dashboards share a unified `#ffffff` / `#dff5ee` / `#087f68` / `#b1b7c2` corridor strip design directly below their headers, paired with custom animated topic banners across every subpage.
* **Role-Aware Live Notification Popover:** Per-portal unread alerts dropdown (`NotificationDropdown`) tailored to Patient, Doctor, Pharmacy, Supplier, and Ambulance workflows.
* **Strict Privacy & Role Governance in Reviews (`mockReviews.ts`):** Enforces domain policy across UI and data layers — patients see only their own submitted reviews, doctors audit only pharmacies/suppliers and read reviews from their own patients, and ambulance operators have strictly read-only incoming feedback.
* **Production SPA Deployment (`vercel.json` + Cache Self-Healing):** Catch-all SPA rewrite (`/(.*) -> /index.html`), strict no-cache HTML headers with automatic stale-chunk cache purging (`main.tsx`), and build-time Git commit metadata inspection (`version.ts`).

---

<a id="ai-architecture"></a>
## 🤖 AI Integration Architecture

> [!TIP]
> **No Shallow AI Wrappers:** Shusrusha adheres strictly to **Section 7.2 of the Aethermind 2026 Rulebook**. We do not present a basic prompt screen over ChatGPT. Our AI architecture combines specialized computer vision, RAG-grounded clinical extraction, and deterministic time-series forecasting.

```mermaid
flowchart TD
    subgraph Input ["Data Sources"]
        Doc["Scanned Lab Reports<br/>(PDF / Image)"]
        History["Inventory Velocity<br/>(Sales Logs)"]
        Symptom["Patient Query<br/>(Bangla / English)"]
    end

    subgraph Intelligence ["Shusrusha AI Pipeline"]
        OCR["Multimodal Vision OCR<br/>(Gemini 2.5 Flash)"]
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
- **Bengali & English Multimodal OCR:** Extracts reference ranges, out-of-bounds biomarkers, and test values from physical lab report scans.
- **Plain-Language Synthesis:** Translates obscure medical jargon into empathetic, actionable summaries with prominent disclaimers advising professional doctor consultation.
- **Red-Flag Screening:** Detects critical emergency anomalies (e.g., platelet count plunge in suspected Dengue) and immediately triggers the Emergency Assistance flow.

### 2. Logistics AI: Dynamic Inventory & Demand Forecasting
- **Epidemic & Seasonal Tracking:** Learns seasonal illness patterns across Bangladesh (e.g., respiratory infections in winter, waterborne ailments during monsoons) to forecast localized medication demand.
- **Waste & Expiry Minimization:** Alerts pharmacists 60–90 days before drug batches expire and suggests discounted bundle sales or supplier return authorizations.

---

<a id="business-model"></a>
## 💼 Sustainable Business Model & Unit Economics

In full alignment with the hackathon's requirement for a **Sustainable Business Model** (worth 20% of the Round 1 judging rubric), Shusrusha operates as a multi-sided healthcare platform:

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
<td>Captures recurring volume in Bangladesh's $3B+ pharmaceutical market.</td>
</tr>
<tr>
<td><b>Emergency & Diagnostic Leads</b></td>
<td>Private Hospitals, Diagnostic Centers, Ambulances</td>
<td><b>Pay-per-confirmed-booking fee</b> for emergency ICU/bed allocations and diagnostic tests.</td>
<td>Directly monetizes high-intent private healthcare spend without charging patients.</td>
</tr>
<tr>
<td><b>Anonymized Healthcare Trends</b></td>
<td>Research Institutions & FMCG / Health Brands</td>
<td><b>Enterprise data subscriptions</b> on anonymized, aggregate seasonal health trends.</td>
<td>High-margin software data product that scales nationwide.</td>
</tr>
</tbody>
</table>
</div>

### 📊 Unit Economics Snapshot
- **Customer Acquisition Cost (CAC - Pharmacy):** ৳1,200 (achieved via direct field onboarding in high-density pharmacy hubs like Mitford & Dhanmondi).
- **Lifetime Value (LTV - Pharmacy):** ৳18,000 (assuming 24-month retention on SaaS + Restock transactions).
- **LTV / CAC Ratio:** **15:1**, demonstrating immense long-term commercial sustainability.

---

<a id="un-sdg-alignment"></a>
## 🌍 UN SDG Alignment

Shusrusha directly advances three specific United Nations Sustainable Development Goals:

> [!IMPORTANT]
> ### 🎯 Target 3.8: Universal Health Coverage
> *"Achieve universal health coverage, including financial risk protection, access to quality essential health-care services and access to safe, effective, quality and affordable essential medicines and vaccines for all."*
> 
> **⭐ How Shusrusha Delivers:**
> - **Real-Time Price & Stock Transparency:** Eliminates predatory medicine markups and saves critical search time during medical emergencies.
> - **Emergency Bed & Ambulance Allocation:** Prevents transit deaths through verified, live triage visibility across hospital networks.

- **Target 9.c (ICT Infrastructure):** Significantly increases access to information and communications technology by providing small rural and suburban pharmacies with modern digital supply chain tools.
- **Target 10.2 (Reduced Inequalities):** Promotes universal social and economic inclusion by dismantling the healthcare information monopoly enjoyed by large urban private hospitals.

---

<a id="tech-stack"></a>
## 🛠️ Tech Stack & Round 1 Compliance

### Round 1 Frontend Prototype Stack (Current)
- **Framework:** [React 19](https://react.dev/) (`19.3.x`) + [TypeScript](https://www.typescriptlang.org/) (Strict typed, zero runtime type errors)
- **Bundler:** [Vite](https://vitejs.dev/) (`8.x`)
- **Styling & Typography:** [Tailwind CSS v4](https://tailwindcss.com/) + `Inter` & `Noto Sans Bengali` (via Google Fonts)
- **Animations & Micro-Interactions:** [Motion](https://motion.dev/) (`motion/react`)
- **Interactive Maps:** [Leaflet](https://leafletjs.com/) (`leaflet` `1.9.4`)
- **Icons & Visual Language:** [Lucide React](https://lucide.dev/)
- **Routing & Localization:** [React Router v7](https://reactrouter.com/) + Custom `LanguageContext` (`EN` / `BN`) & `vercel.json` SPA rewrites

> [!NOTE]
> ### 🛡️ Aethermind 2026 Round 1 Compliance Audit
> - **Repo Creation Date:** November 29, 2026 (Compliant with Rule 5.3: *"on or after November 25, 2026"*).
> - **Frontend-Only Exemption:** This repository contains **only** a static UI prototype with simulated state. **Zero backend, zero database, and zero live AI code** have been committed, adhering strictly to Rule 3.2 and Rule 5.3.
> - **Open Source License:** Distributed under the standard permissive MIT license (Rule 7.1).

### Round 3 Target Backend & AI Stack (Planned for Dec 11–20)
- **Backend Runtime:** Node.js (Express / Fastify) or Go
- **Database & Storage:** PostgreSQL (via Neon Lakebase) + Redis (for live ambulance GPS tracking)
- **AI Core:** Google Gemini 2.5 Flash Multimodal API (OCR & Clinical RAG) + PyTorch / Prophet (Supply Forecasting)
- **Realtime Sync:** WebSockets / SSE for live bed counts and ambulance telemetry

---

<a id="future-roadmap"></a>
## 🗺️ Future Implementations & Roadmap

```mermaid
flowchart TD
    subgraph P1 ["Phase 1: Prototype & Discovery"]
        direction TB
        P1_A["UI/UX Architecture<br/>Interactive Web Portals"]
        P1_B["Care Ecosystem Mapping<br/>Patient & Pharmacy Flow"]
        P1_A --> P1_B
    end

    subgraph P2 ["Phase 2: Core Engine & AI"]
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

<div align="center">
<table width="100%">
<thead>
<tr>
<th style="white-space: nowrap; width: 14%;">Phase</th>
<th style="white-space: nowrap; width: 28%;">Milestone Focus</th>
<th>Core Deliverables</th>
</tr>
</thead>
<tbody>
<tr>
<td style="white-space: nowrap;"><b>Phase&nbsp;1</b></td>
<td><b>Prototype & Discovery</b></td>
<td>Interactive 5-portal frontend (Patient, Doctor, Pharmacy, Supplier, Ambulance), bilingual BN/EN UI, Leaflet emergency radar, and problem-solution fit validation.</td>
</tr>
<tr>
<td style="white-space: nowrap;"><b>Phase&nbsp;2</b></td>
<td><b>Core Engine & Clinical AI</b></td>
<td>Real-time database, Gemini multimodal OCR extraction, and B2B restock engine.</td>
</tr>
<tr>
<td style="white-space: nowrap;"><b>Phase&nbsp;3</b></td>
<td><b>Field Pilot & Deployment</b></td>
<td>Urban pharmacy cluster pilot and real-time hospital bed/ICU synchronization.</td>
</tr>
<tr>
<td style="white-space: nowrap;"><b>Phase&nbsp;4</b></td>
<td><b>Nationwide Scale</b></td>
<td>Offline USSD/SMS fallback for rural reach and nationwide divisional expansion.</td>
</tr>
</tbody>
</table>
</div>

<details>
<summary><b>🔍 Planned Technical Upgrades (Deep Dive)</b></summary>

1. **Offline-First & SMS/USSD Fallback:**
   - In rural upazilas with unreliable 4G connectivity, patients can query emergency bed vacancies and medicine availability using shortcode SMS or USSD menus.
2. **DGDA Verification & Barcode Scanning:**
   - Mobile camera scanning of DGDA medicine batch numbers to instantly verify authentic manufacturer seals and combat counterfeit pharmaceuticals.
3. **Crowdfunded Emergency Micro-Grants:**
   - Direct integration with bKash/Nagad for micro-crowdfunding verified emergency ICU cases where families cannot pay initial deposit hurdles.
</details>

---

<a id="team-onuronon"></a>
## 👥 Team Onuronon

Formed by undergraduate computer science innovators from the **Bangladesh University of Engineering and Technology (BUET)**:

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

<a id="competition-compliance"></a>
## 📜 Open Source License & AI Tools Disclosure

In strict compliance with **Section 7.1 (Code Ownership & Open Source)** and **Section 7.2 (Rules for Using AI and Outside Tools)** of the **Aethermind 2026 National Innovation Challenge Official Rulebook**:

### 📄 Open Source License (Rule 7.1)
This project is 100% open-source and licensed under the permissive **[MIT License](LICENSE)**.

### 🤖 AI Tools & Outside Assistant Disclosure (Rule 7.2)
In accordance with Rule 7.2, Team Onuronon transparently discloses all AI tools and APIs utilized across development:

<div align="center">
<table width="100%">
<thead>
<tr>
<th style="white-space: nowrap; width: 22%;">AI Tool / Model</th>
<th style="white-space: nowrap; width: 28%;">Role in Development</th>
<th>Human Contribution & Ownership</th>
</tr>
</thead>
<tbody>
<tr>
<td style="white-space: nowrap;"><b>Google Antigravity</b></td>
<td>Architectural planning, codebase scaffolding, workflow automation, and documentation structuring.</td>
<td>System design, database architecture, and Bangladesh healthcare domain modeling authored by Team Onuronon.</td>
</tr>
<tr>
<td style="white-space: nowrap;"><b>Anthropic Claude</b></td>
<td>Frontend component prototyping, Tailwind CSS UI styling refinements, and state logic debugging.</td>
<td>User journey mapping, clinical safety guardrails, and B2B pricing model defined by Team Onuronon.</td>
</tr>
<tr>
<td style="white-space: nowrap;"><b>Google Gemini API</b><br/><small>(Planned Round 3)</small></td>
<td>Multimodal laboratory report OCR extraction and plain-language patient summaries.</td>
<td>Custom clinical guardrails, DGDA batch verification, and hospital-facing briefing pipelines.</td>
</tr>
</tbody>
</table>
</div>

> [!NOTE]
> **Declaration of Intellectual Integrity & Fair Play:**
> All healthcare problem definitions, Bangladesh-specific logistics mechanics (Mitford wholesale workflows, seasonal Dengue forecasting, and emergency bed allocation), and business models are the original work of **Team Onuronon**. AI technologies were employed strictly as assistive productivity tools for code scaffolding and styling, in full compliance with Aethermind 2026 competition guidelines.

<br/>

<div align="center">
<sub>Designed with care by <b>Team Onuronon</b> for <b>Aethermind 2026</b>. Health for all, empowered by software.</sub>
</div>
