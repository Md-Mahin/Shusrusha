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

**Shusrusha (শুশ্রূষা)** is an intelligent healthcare orchestration platform engineered for Bangladesh. It bridges the critical divide between distressed patients, emergency response services, community pharmacies, and pharmaceutical suppliers through transparent real-time data and ethical clinical AI.

[Explore Patient Prototype](#patient-experience) • [Pharmacy & B2B Portal](#b2b-supply-chain-portal) • [Business Model](#business-model) • [AI Architecture](#ai-architecture) • [Pitch Deck](file:///D:/Team%20Onuronon/Shusrusha%20-%20Team%20Onuronon.pdf)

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

**Shusrusha** unites these disjointed stakeholders into one singular digital nervous system:
1. **For Patients:** Instant emergency triage, verified ICU/bed visibility, real-time local medicine price & availability comparison, and plain-language AI diagnostic report explanations.
2. **For Pharmacies:** Real-time digital inventory, expiration tracking, customer order fulfillment, and automated B2B restock procurement directly from verified distributors.
3. **For Medicine Companies & Wholesalers:** Direct visibility into retail demand spikes, seasonal disease forecasting, and frictionless B2B order dispatching.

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

Shusrusha functions as a 4-pillar unified ecosystem connecting the four critical endpoints of care:

```mermaid
flowchart TD
    subgraph CareTier ["Healthcare Facilities & Patients"]
        direction LR
        Patient["🧑‍⚕️ Patients<br/>& Families"]
        Hospital["🏥 Hospitals<br/>& Clinics"]
    end

    Core["🩺 Shusrusha Unified Core Engine (শুশ্রূষা)<br/>Central Medical & Supply Exchange Platform"]

    subgraph SupplyTier ["Supply Chain & AI Diagnostics"]
        direction LR
        Pharmacy["💊 Retail<br/>Pharmacies"]
        Wholesaler["🏭 Medicine<br/>Distributors"]
        AI["🤖 Gemini<br/>Clinical AI"]
    end

    Patient <-->|"SOS & Search"| Core
    Hospital <-->|"Live Beds & ICU"| Core
    Core <-->|"Live Stock & Restock"| Pharmacy
    Core <-->|"Wholesale Restock"| Wholesaler
    AI -.->|"Report OCR & Triage"| Core

    classDef coreStyle fill:#087F68,stroke:#044D3F,stroke-width:2px,color:#fff;
    classDef nodeStyle fill:#F5FAF8,stroke:#087F68,stroke-width:1.5px,color:#172D2A;
    classDef aiStyle fill:#1A237E,stroke:#087F68,stroke-width:1.5px,color:#fff;

    class Core coreStyle;
    class Patient,Hospital,Pharmacy,Wholesaler nodeStyle;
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
### 1. 🧑‍⚕️ Patient Experience
* **Emergency Command Center (`/patient/emergency`):** One-tap emergency ambulance request simulation, distance calculations, and live ICU/CCU availability across major Dhaka hospitals (e.g., DMCH, Square, Evercare).
* **Care & Medicine Discovery (`/patient/pharmacies`):** Real-time search by brand name or generic (Paracetamol, Omeprazole) comparing unit price and in-stock statuses across nearby pharmacies (Lazz Pharma, Popular, MediCare).
* **Universal Medical Records (`/patient/medical-records`):** Centralized digital vault for diagnostic files (CBC, Chest X-Rays, Lipid profiles) with category tagging and simulated instant upload.
* **AI Clinical Assistant (`/patient/ai-assistant`):** Interactive health education and conversational lab report summarization interface designed to alleviate patient anxiety and prepare relevant questions for doctors.

<a id="b2b-supply-chain-portal"></a>
### 2. 🏪 Pharmacy & B2B Supply Chain Portal
* **Inventory Management (`/pharmacy/inventory`):** Dynamic inventory ledger with visual status indicators (`In Stock`, `Low Stock`, `Out of Stock`), pricing controls, and real-time search.
* **Restock Procurement Pipeline (`/pharmacy/restock`):** Directional tracking of incoming and outgoing wholesale orders, connecting pharmacies directly to manufacturers (City Medicine Wholesale, MediSupply Ltd.).
* **Prescription & Customer Orders (`/pharmacy/orders`):** Order lifecycle tracking across `Pending`, `Processing`, `Shipped`, `Delivered`, and `Cancelled` states.
* **Wholesaler Dispatch Dashboard (`/supplier`):** Supplier portal allowing wholesale distributors to review incoming restock requests, check stock availability, and accept/reject shipments.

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
- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (Strict typed, zero runtime type errors)
- **Bundler:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons & Visual Language:** [Lucide React](https://lucide.dev/)
- **Routing:** [React Router v7](https://reactrouter.com/)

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
<td>Interactive 4-portal frontend, user journeys, and problem-solution fit validation.</td>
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
In accordance with Rule 7.2, Team Onuronon transparently discloses all AI tools, models, and external APIs utilized across development:

<div align="center">
<table width="100%">
<thead>
<tr>
<th style="white-space: nowrap; width: 24%;">Tool / API Provider</th>
<th style="white-space: nowrap; width: 28%;">Role in Development & System</th>
<th>Human Contribution & Intellectual Ownership</th>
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
<tr>
<td style="white-space: nowrap;"><b>CARTO Basemaps API</b><br/><small>(Voyager Raster & GL Vector)</small></td>
<td>High-contrast geospatial basemap tiles powering the Emergency Radar, traffic corridor routes, and ambulance tracking.</td>
<td>Dynamic GPS routing corridors, waypoint interpolation math, and hospital bed capacity telemetry developed by Team Onuronon. Keys secured via <code>.env</code>.</td>
</tr>
</tbody>
</table>
</div>

### 🗺️ External Mapping & Basemap API Disclosure
* **Provider:** CARTO & OpenStreetMap contributors
* **Raster Tiles:** `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png`
* **Vector Style:** `https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json`
* **Security & Environment Config:** Authenticated API credentials are strictly abstracted into `.env` (excluded via `.gitignore`) and accessed via Vite's `import.meta.env.VITE_CARTO_API_KEY`. An `.env.example` template is provided for open reproduction.

> [!NOTE]
> **Declaration of Intellectual Integrity & Fair Play:**
> All healthcare problem definitions, Bangladesh-specific logistics mechanics (Mitford wholesale workflows, seasonal Dengue forecasting, and emergency bed allocation), and business models are the original work of **Team Onuronon**. AI technologies were employed strictly as assistive productivity tools for code scaffolding and styling, in full compliance with Aethermind 2026 competition guidelines.

<br/>

<div align="center">
<sub>Designed with care by <b>Team Onuronon</b> for <b>Aethermind 2026</b>. Health for all, empowered by software.</sub>
</div>
