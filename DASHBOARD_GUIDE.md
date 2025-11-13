# In-Patient Nursing System Documentation

## Overview
This system consists of three integrated dashboards for managing in-patient nursing workflows, monitoring compliance with business laws, and auditing all trace evidence.

## Components

### 1. IP Swimlane Dashboard
**File:** `src/App.tsx` (SwimlaneView component)

**Features:**
- Two-lane workflow (Organic Human + Digital Human)
- 11 IP activities across 4 process groups
- Business Law (BL) enforcement with real-time gating
- KPI Pulse tracking
- Business Event (BEv) logging
- Audit Trail (BT) with complete trace records
- AI Agent chat for governance queries
- Interactive task completion with validation

**Navigation:** Use the "IP Swimlane" button in the top-left corner

### 2. KPI & Compliance Dashboard
**File:** `src/KPIDashboard.tsx`

**Features:**
- Real-time KPI monitoring with 6 core metrics
- Unit/Shift filtering
- Two inline SVG charts:
  - Multi-line KPI trends over time
  - Compliance by Business Law category
- Four tabs:
  - **KPI Table:** Sortable metrics table
  - **Quality Indicators:** Hospital-acquired conditions tracking
  - **Incidents:** Filterable incident log
  - **Drilldowns:** Deep-dive into KPI details with BL/BP mapping
- Event Simulator:
  - BCMA Scans ↑ (improves medication accuracy)
  - Vitals On-Time ↑ (improves vitals compliance)
  - ISBAR Completeness ↑ (improves handoff quality)
- Governance & Links drawer with navigation

**Navigation:** Use the "KPI Dashboard" button in the top-left corner

### 3. IP Audit & Evidence Console
**File:** `src/AuditConsole.tsx`

**Features:**
- Complete Business Trace (BT) logging system
- Multi-criteria filtering:
  - Unit (Ward A/B/ICU)
  - Shift (Day/Evening/Night)
  - Actor Type (OH/DH)
  - Business Law
  - Full-text search
- Two-column layout:
  - **Timeline (Left):** Chronological list with actor chips, BL result badges
  - **Detail Panel (Right):** Three tabs:
    - **Details:** Full trace metadata, BL decisions, evidence artifacts, chain of custody
    - **JSON:** Pretty-printed raw trace with PII redaction
    - **Diff:** Side-by-side comparison of ISBAR snapshots
- Advanced Features:
  - **Replay Mode:** Step through traces with auto-play (1.5s/step)
  - **PII Redaction Toggle:** Masks patient IDs and names
  - **Evidence Expansion:** Drill into scans, forms, photos, hashes
  - **Dispute Workflow:** Lodge disputes for override entries
  - **Chain of Custody:** Visual hash chain (prev_hash → hash)
  - **JSON Export:** Download filtered traces
- BL Decision Display:
  - Color-coded chips (Pass=green, Gate=amber, Override=rose)
  - Reason display for gating/override decisions
  - "Open Dispute" for override entries

**Navigation:** Use the "Audit (BT)" button in the top-left corner

## Data Model

### Business Rules (BR)
- BR.med_accuracy - Medication Administration Accuracy (99.5% target)
- BR.vitals_compliance - Vitals Compliance (97% target)
- BR.sbar_complete - ISBAR Handoff Completeness (99% target)
- BR.doc_time - Documentation Time (35 mins target)
- BR.disch_before_noon - Discharge Before Noon (45% target)
- BR.education_completion - Patient Education Completion (98% target)

### Business Laws (BL)
- BL.med.safety - Medication Safety & BCMA
- BL.vitals.schedule - Vitals Frequency by Acuity
- BL.handoff.quality - ISBAR Completeness

### Business Process (BP) Steps
11 activities from IP-ADM-01a through IP-DIS-04b covering:
- Admission & Planning
- Intervention & Monitoring
- Documentation & Handoff
- Discharge & Follow-up

## Key Interactions

### Swimlane View
1. Click agent action buttons (e.g., "Run BCMA Check") to validate steps
2. Check "Task acknowledged" for nurse activities
3. Complete tasks - blocked by BL rules if validation missing
4. Expand cards (>) for detailed metadata
5. Open "Ask the Agent" to query by business law
6. View "Audit (BT)" for complete trace log

### KPI Dashboard
1. Filter by Unit/Shift to simulate different contexts
2. Click "View Details" on KPI cards for deep-dive
3. Use Event Simulator to see real-time impact on metrics
4. Navigate tabs to explore different data views
5. Sort KPI table by clicking column headers
6. Filter incidents by Business Law
7. Select KPI in Drilldowns tab to see full mapping

### Audit Console
1. Apply filters (Unit/Shift/Actor/BL/Search) to narrow timeline
2. Click timeline entry to view full details in right panel
3. Toggle "PII Redaction" to mask sensitive data
4. Expand evidence items to see metadata
5. View BL decision chips with pass/gate/override results
6. Use "Replay" to step through traces chronologically
7. Switch to "JSON" tab for raw trace data
8. Use "Diff" tab to compare ISBAR snapshots
9. Click "Open Dispute" on override entries to lodge review
10. Export filtered traces as JSON file

## Status Indicators

### KPI Status
- **On Track (Green):** Meeting or exceeding targets
- **At Risk (Amber):** Within tolerance but below target
- **Off Track (Red):** Significantly below target

### Incident Status
- **Open (Red):** Active investigation
- **Under Review (Amber):** Being analyzed
- **Closed (Gray):** Resolved

### BL Decision Status
- **Pass (Green):** Business law requirements met
- **Gate (Amber):** Requirements not met, action blocked
- **Override (Rose):** Requirements bypassed with reason

### Actor Types
- **OH (Blue):** Organic Human (Nurse, Doctor)
- **DH (Purple):** Digital Human (Agent, System)

## Routing
While the UI simulates routing to `/ip/swimlane`, `/ip/kpi`, and `/ip/audit`, navigation is handled via the top-left toggle buttons in this demo implementation.

## Technology Stack
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Inline SVG for charts (no external chart libraries)
- Local state management (no network calls)

## Production Considerations
For production deployment:
1. Replace local state with Supabase database persistence
2. Implement actual routing (React Router)
3. Add user authentication and role-based access
4. Connect to real EHR systems for data ingestion
5. Implement real-time WebSocket updates
6. Add comprehensive error handling and logging
