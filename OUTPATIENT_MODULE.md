# Out-Patient Care Module Documentation

## Overview
The Out-Patient Care module is a production-grade workflow cockpit designed for nurses in outpatient departments (OPD). It integrates human nursing actions with AI-powered digital agents to streamline clinic visits with real-time automation and compliance support.

---

## Architecture

### Three-Lane Workflow Board

The interface uses a **3-column vertical workflow layout**:

```
┌─────────────────┬─────────────────┬─────────────────┐
│  Organic Nurse  │  Digital Agent  │ Status/Evidence │
│  Manual Actions │  AI Automation  │  BL Guardrails  │
├─────────────────┼─────────────────┼─────────────────┤
│                 │                 │                 │
│  [Nurse Tasks]  │  [AI Actions]   │  [Status & BL]  │
│                 │                 │                 │
└─────────────────┴─────────────────┴─────────────────┘
```

**Lane 1: Organic Nurse Actions**
- Manual tasks performed by nurses
- Start/Complete/Escalate buttons
- Task status tracking
- Event logging

**Lane 2: Digital Agent Actions**
- AI-powered automation
- Auto-document capabilities
- Generate plans and suggestions
- Background processing

**Lane 3: Status & Evidence**
- Current step status badges
- Business Law (BL) compliance rules
- Blockchain trace evidence
- Audit trail chips

---

## Workflow Steps

The Out-Patient visit cycle consists of **7 standardized steps**:

### 1. OP-REG-01: Registration & ID Check
**Nurse Action:** Verify patient ID
**AI Agent:** Fetch EMR and insurance data
**Events:** Patient Arrival
**Business Law:** BL.id.verification - 2-factor ID before care

### 2. OP-TRI-02: Triage & Vitals
**Nurse Action:** Perform vitals measurement
**AI Agent:** Auto-ingest vitals & calculate EWS (Early Warning Score)
**Events:** Vitals Taken
**Business Law:** BL.vitals.protocol - Follow OP vitals protocol

### 3. OP-DOC-03: Chief Complaint & History
**Nurse Action:** Document chief complaint
**AI Agent:** Suggest SNOMED codes, summarize clinical text
**Events:** Complaint Entered
**Business Law:** BL.doc.completeness - All mandatory documentation

### 4. OP-ORD-04: Carry Out Doctor Orders
**Nurse Action:** Administer care per physician orders
**AI Agent:** Order tracking + medication safety checks
**Events:** Order Issued
**Business Law:** BL.med.safety - Check allergies & interactions

### 5. OP-PROC-05: Minor Procedures
**Nurse Action:** Perform minor clinical procedures
**AI Agent:** Protocol guidance and step-by-step assistance
**Events:** Procedure Done
**Business Law:** BL.asepsis - Aseptic technique checklist

### 6. OP-EDU-06: Patient Education
**Nurse Action:** Educate patient about condition and care
**AI Agent:** Generate patient education handouts
**Events:** Education Delivered
**Business Law:** None

### 7. OP-DSC-07: Discharge + Follow-up
**Nurse Action:** Finalize visit documentation
**AI Agent:** Prepare discharge plan and follow-up instructions
**Events:** Discharge Ready
**Business Law:** BL.discharge.criteria - Safe discharge criteria met

---

## Step Status State Machine

Each workflow step transitions through states:

```
NOT STARTED (gray)
    ↓
IN PROGRESS (blue, pulsing)
    ↓
COMPLETED (teal/green)

    OR

ESCALATED (red)
```

**Status Icons:**
- ⭕ Not Started: Empty circle
- 🕐 In Progress: Clock icon with pulse animation
- ✓ Completed: Check circle
- ⚠️ Escalated: Alert circle

---

## Patient Information Bar

Displays key patient details at the top:

```
┌─────────────────────────────────────────────────┐
│  [AR] │ Patient: Anita Rao │ Visit #OP10294    │
│       │ C/O: Fever         │ 34Y, Female       │
│       │ Time: 10:45 AM     │ [Active Visit]    │
└─────────────────────────────────────────────────┘
```

**Fields:**
- Patient avatar with initials
- Patient name
- Visit ID
- Chief complaint (in red for visibility)
- Demographics (age, gender)
- Current time
- Visit state badge

---

## Visit States

The visit progresses through 4 main states:

### 1. New Visit (Gray)
- Initial state when patient arrives
- "Start OP Visit" button is enabled
- No workflow steps can be started

### 2. Active (Blue, Pulsing Dot)
- Visit is in progress
- Workflow steps can be executed
- Nurse can work through tasks

### 3. Pending Doctor (Amber)
- Nurse tasks completed, awaiting physician
- "Send to Doctor" button triggers this state
- Doctor review required

### 4. Ready Discharge (Teal)
- All steps completed
- Patient ready to leave
- Can proceed to billing

---

## AI Assistant Console

**Collapsible right sidebar** with quick AI actions:

### Primary AI Actions

**1. Draft OP Note**
- Icon: FileText
- Color: Primary gradient (blue)
- Function: Generate clinical note from visit data

**2. EWS Check**
- Icon: TrendingUp + AlertTriangle
- Color: Red gradient
- Function: Calculate Early Warning Score for deterioration detection

**3. Generate Discharge Plan**
- Icon: ClipboardList
- Color: Teal gradient
- Function: Create discharge instructions and follow-up plan

**4. Print Education**
- Icon: Printer
- Color: White with border
- Function: Print patient education materials

### Quick Stats Panel

Displays real-time metrics:
- Completed Steps: X/7
- In Progress: count
- Escalated: count

### Console Behavior
- Collapsible via X button
- When collapsed, shows floating toggle button
- Sticky positioning for always-visible access
- Smooth slide-in/out animation

---

## Business Law (BL) Compliance

Each step can have associated business laws that must be followed:

### BL Guardrail Rules

| BL ID | Label | Requirement |
|-------|-------|-------------|
| BL.id.verification | 2-factor ID before care | Verify patient identity with 2 methods |
| BL.vitals.protocol | Follow OP vitals protocol | Complete standard vital signs |
| BL.doc.completeness | All mandatory documentation | Document all required fields |
| BL.med.safety | Check allergies & interactions | Verify before medication admin |
| BL.asepsis | Aseptic technique checklist | Follow sterile procedure steps |
| BL.discharge.criteria | Safe discharge criteria met | Verify patient stability |

### BL Display
- Shown in Status & Evidence lane
- Shield icon with primary color
- Border outline design
- Clearly visible compliance rules

---

## Evidence Tracking (Blockchain Trace)

Each action generates an evidence chip:

**Format:**
```
[Action] completed at [Time]
AI [ActionType] executed at [Time]
```

**Styling:**
- Teal background with border
- Small text (xs)
- Stacked vertically
- Immutable once recorded

**Purpose:**
- Audit trail
- Compliance documentation
- Timestamp verification
- Action accountability

---

## Top Toolbar

### Left Section
- **Search Patient:** Input field with search icon
- **Start OP Visit:** Primary button (teal), disabled once started

### Right Section
- **Progress Bar:** Visual indicator (X/7 steps, percentage)
- **Progress Text:** "Progress: 3/7" with percentage

### Features
- Sticky header that stays visible on scroll
- Disabled states for workflow control
- Real-time progress updates

---

## Footer Action Bar

Fixed bottom bar with key actions:

### Left Section Actions

**Send to Doctor**
- Color: Amber (warning yellow)
- Icon: Send
- Function: Marks visit as pending physician review

**Complete Visit**
- Color: Teal (success green)
- Icon: CheckCircle2
- Disabled until all steps completed
- Function: Finalizes the visit

### Right Section Actions

**Audit Trail**
- Color: White with border
- Icon: Shield
- Function: View complete audit log

**Send to Billing**
- Color: Primary blue
- Icon: DollarSign
- Function: Transfer to billing system

---

## Interactive Features

### Expandable Card Details
- Click chevron to expand/collapse
- Shows additional information:
  - Event triggers
  - Detailed descriptions
  - Timing information

### Nurse Task Actions

**Not Started State:**
- Shows "Start Task" button (primary blue)

**In Progress State:**
- Shows "Complete" button (teal)
- Shows "Escalate" button (red)

**Completed State:**
- Shows checkmark with "Completed" text
- Buttons disabled

### AI Agent Actions

**Auto-Document Button**
- Gradient primary color
- Sparkles icon
- Disabled if step not started
- Records evidence when clicked

**Generate Plan Button**
- Gradient teal color
- FileText icon
- Disabled if step not started
- Creates AI-generated content

---

## Color Palette (Healthcare Design)

Following the established design system:

### Primary Actions
- Teal: `#14b8a6` (Out-Patient theme color)
- Primary Blue: `#5b5fef` (AI actions)
- Success: `#14b8a6` (completed states)

### Status Colors
- Gray: Not started
- Blue: In progress
- Teal: Completed
- Red: Escalated
- Amber: Pending states

### Backgrounds
- Main: `#f5f7fa` (light blue-gray)
- Cards: White
- AI sections: Primary-50 to Primary-100 gradient

---

## Typography

Consistent with healthcare design:

**Headers:**
- Module title: text-xl, font-semibold
- Step labels: text-sm, font-semibold
- Card headers: text-sm, font-semibold

**Body Text:**
- Task descriptions: text-sm
- Status labels: text-xs
- Evidence chips: text-xs

**Fonts:**
- Inter font family
- Font weights: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

---

## Spacing & Layout

### Grid System
- 3-column equal-width grid
- Gap: 4 (16px)
- Padding: 4-6 (16-24px)

### Card Spacing
- Padding: p-4 (16px)
- Border radius: rounded-xl (12px)
- Shadow: shadow-card

### Element Gaps
- Icon + text: gap-2 (8px)
- Button groups: gap-2 or gap-3 (8-12px)
- Sections: gap-4 or gap-6 (16-24px)

---

## Responsive Behavior

### Main Content Area
- Max width: 1800px
- Centered with mx-auto
- Padding: p-6 (24px)

### AI Console
- Fixed width: w-80 (320px)
- Collapsible to save space
- Sticky positioning

### Footer
- Fixed to bottom
- Left margin: ml-64 (accounts for sidebar)
- Full width minus sidebar

---

## Animations & Transitions

### Status Indicators
- Pulse animation on "In Progress" status
- Smooth color transitions (300ms)
- Hover effects on cards and buttons

### Console Slide
- Transition-all duration-300
- Smooth width changes
- Fade in/out for collapsed state

### Progress Bar
- Animated width changes (500ms)
- Gradient fill (teal to primary)
- Percentage updates in real-time

---

## State Management

### Local State (No API)
```typescript
const [steps, setSteps] = useState<WorkflowStep[]>(initialSteps);
const [expandedStep, setExpandedStep] = useState<string | null>(null);
const [visitState, setVisitState] = useState<VisitState>('new');
const [aiConsoleOpen, setAiConsoleOpen] = useState(true);
const [complianceView, setComplianceView] = useState(false);
```

### Data Structures

**WorkflowStep:**
```typescript
{
  id: string;           // e.g., "OP-REG-01"
  label: string;        // Human-readable name
  nurse: string;        // Nurse task description
  agent: string;        // AI agent task description
  events: string[];     // Trigger events
  bl: string[];         // Business law IDs
  status: StepStatus;   // Current state
  evidence: string[];   // Audit trail
}
```

---

## Dummy Patient Data

**Default Patient:**
```javascript
{
  name: 'Anita Rao',
  visitId: 'OP10294',
  complaint: 'Fever',
  age: '34Y, Female',
  time: [Current Time]
}
```

---

## User Workflow Example

### Typical Nurse Journey:

1. **Patient Arrives**
   - View patient info in header bar
   - Click "Start OP Visit"
   - State changes to "Active"

2. **Registration (OP-REG-01)**
   - Click "Start Task" in nurse lane
   - Verify patient ID manually
   - Click "Auto-Document" in agent lane
   - Click "Complete"
   - Evidence chip appears

3. **Triage (OP-TRI-02)**
   - Click "Start Task"
   - Take vital signs
   - AI agent auto-calculates EWS
   - Click "Generate Plan" for protocol
   - Click "Complete"

4. **Continue Through Steps**
   - Follow same pattern for each step
   - Monitor progress bar
   - Check BL compliance in third lane

5. **Send to Doctor**
   - Click "Send to Doctor" in footer
   - State changes to "Pending Doctor"

6. **Complete Visit**
   - Once all steps done, click "Complete Visit"
   - Click "Send to Billing"

---

## Compliance View Toggle

Button in header to show/hide compliance details:
- Toggles detailed BL information
- Highlights regulatory requirements
- Useful for audits and reviews

---

## Alert System

**BL Alerts Icon** in header:
- AlertTriangle icon with amber color
- Red dot badge for active alerts
- Click to view pending compliance items

---

## Future Enhancements

### Planned Features
1. **Real-time Collaboration**
   - Multiple nurses working same patient
   - Live status updates
   - Chat/messaging

2. **Voice Input**
   - Dictation for documentation
   - Voice commands for AI
   - Hands-free operation

3. **Smart Scheduling**
   - Queue management
   - Wait time predictions
   - Appointment reminders

4. **Analytics Dashboard**
   - Average visit duration
   - Bottleneck identification
   - Staff performance metrics

5. **Integration Points**
   - EMR systems
   - Lab results
   - Imaging systems
   - Pharmacy

---

## Technical Stack

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- Lucide React Icons

**Design System:**
- Healthcare color palette
- Consistent spacing (8px grid)
- Custom shadows
- Gradient effects

**State Management:**
- Local React state
- No external state library
- Simple and performant

---

## Accessibility

### Keyboard Navigation
- Tab through interactive elements
- Enter/Space to activate buttons
- Arrow keys for navigation

### Visual Indicators
- High contrast text
- Clear status colors
- Icon + text labels
- Focus states visible

### Screen Reader Support
- Semantic HTML
- ARIA labels where needed
- Status announcements
- Button labels

---

## Performance Considerations

### Optimizations
- Local state (no API latency)
- Efficient re-renders
- CSS animations (GPU accelerated)
- Lazy loading for large lists

### Bundle Size
- Tree-shaken imports
- Minimal dependencies
- Optimized icons
- Compressed assets

---

## Summary

The Out-Patient Care module provides:

✅ **Complete OPD workflow** (7 standardized steps)
✅ **3-lane board** (Nurse, AI, Status)
✅ **State machine** for step progression
✅ **Business law compliance** tracking
✅ **Evidence trail** with timestamps
✅ **AI assistant console** with quick actions
✅ **Real-time progress** visualization
✅ **Professional healthcare design** matching IP Care
✅ **Fully functional** without API dependencies
✅ **Production-ready** UI/UX

The module seamlessly integrates human nursing expertise with AI-powered digital agents to create an efficient, compliant, and user-friendly outpatient care system.
