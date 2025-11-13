# Out-Patient KPI Dashboard Documentation

## Overview
The Out-Patient KPI Dashboard is a comprehensive performance, quality, and compliance monitoring system for outpatient departments (OPD). It provides real-time insights into operational efficiency, patient satisfaction, and business rule compliance.

---

## Architecture

### Three-Tab Interface

The dashboard is organized into **3 main tabs**:

```
┌────────────┬────────────┬────────────┐
│  Overview  │ Compliance │  Quality   │
└────────────┴────────────┴────────────┘
```

1. **Overview Tab** - High-level KPIs, time breakdowns, policy scores, patient feedback
2. **Compliance Tab** - Patient-level compliance table with detailed metrics
3. **Quality Tab** - Quality metrics and AI improvement suggestions

---

## Business Rules (BR) / KPIs

The dashboard tracks **5 core KPIs** for OPD performance:

### 1. BR.op.waitTime - Avg OP Wait Time
**Target:** ≤ 20 mins
**Current:** 18 mins
**Trend:** -8% (improving)
**Status:** 🟢 Good

**Sparkline:** Shows 7-day trend
**Description:** Average time from patient arrival to being seen

---

### 2. BR.op.triageTime - Triage Completion ≤10 min
**Target:** 95%
**Current:** 92%
**Trend:** -3% (declining)
**Status:** 🟡 Warning

**Sparkline:** Shows completion rate trend
**Description:** Percentage of patients triaged within 10 minutes

---

### 3. BR.op.docCompleteness - Documentation Completeness
**Target:** 100%
**Current:** 98%
**Trend:** +2% (improving)
**Status:** 🟡 Warning

**Sparkline:** Shows documentation quality trend
**Description:** Percentage of visits with complete documentation

---

### 4. BR.op.returnVisits - Return Visits <72 hrs
**Target:** < 5%
**Current:** 3.2%
**Trend:** -0.5% (improving)
**Status:** 🟢 Good

**Sparkline:** Shows return visit rate
**Description:** Patients returning within 72 hours (quality indicator)

---

### 5. BR.op.patientSatisfaction - Patient Satisfaction
**Target:** > 90%
**Current:** 94%
**Trend:** +3% (improving)
**Status:** 🟢 Good

**Sparkline:** Shows satisfaction trend
**Description:** Overall patient satisfaction score

---

## KPI Card Design

Each KPI is displayed as a **large metric tile**:

### Card Structure
```
┌─────────────────────────────────────┐
│ Label                    [Trend Icon]│
│ 92%                          -3%    │
│                                      │
│ Target: 95%         [Sparkline]     │
│                                      │
│ [Status]                    [View]  │
└─────────────────────────────────────┘
```

### Visual Elements
- **Big Number:** Current value in large, bold font (text-3xl)
- **Trend Indicator:** Up/down arrow with percentage change
- **Target Label:** Shows goal/threshold
- **Sparkline Chart:** Mini line chart showing 7-day trend
- **Status Badge:** Color-coded (Green/Amber/Red)
- **View Link:** Link to detailed view with external link icon

### Color Coding (Compliance-Based)

**🟢 Good (Green):**
- Background: `bg-teal-50`
- Text: `text-teal-600`
- Border: `border-teal-200`
- Meaning: On target, no action needed

**🟡 Warning (Amber):**
- Background: `bg-amber-50`
- Text: `text-amber-600`
- Border: `border-amber-200`
- Meaning: At risk, monitor closely

**🔴 Critical (Red):**
- Background: `bg-red-50`
- Text: `text-red-600`
- Border: `border-red-200`
- Meaning: Off target, immediate action required

---

## Overview Tab

### 1. Top KPI Grid (5 Cards)

Arranged in a **5-column grid** showing all core metrics at a glance.

**Features:**
- Hover effect (shadow elevation)
- Clickable "View" link to drill down
- Real-time trend indicators
- Animated sparklines

---

### 2. Visit Time Breakdown Panel

**Large 2-column section** showing time spent at each stage:

#### Stages Tracked:
1. **Registration** - Avg: 5 mins (Target: 5 mins) ✓
2. **Waiting** - Avg: 18 mins (Target: 20 mins) ✓
3. **Triage** - Avg: 9 mins (Target: 10 mins) ✓
4. **Consultation** - Avg: 15 mins (Target: 15 mins) ✓
5. **Procedures** - Avg: 12 mins (Target: 15 mins) ✓
6. **Checkout** - Avg: 7 mins (Target: 10 mins) ✓

**Visual Design:**
- Stage name on left (w-32, capitalized)
- Progress bar in center (flex-1)
- Time on right (w-16, bold)
- Color: Teal if within target, Amber if over
- Total average shown at bottom

**Formula:**
```
Progress % = (Actual Time / Target Time) × 100
```

---

### 3. Policy Scorecard Panel

**Sidebar panel** showing Business Law compliance:

#### 6 Policies Tracked:
1. **BL.id.verification** - 100% (0 violations) 🟢
2. **BL.vitals.protocol** - 92% (8 violations) 🟡
3. **BL.doc.completeness** - 98% (2 violations) 🟡
4. **BL.med.safety** - 100% (0 violations) 🟢
5. **BL.asepsis** - 95% (5 violations) 🟢
6. **BL.discharge.criteria** - 97% (3 violations) 🟢

**Card Design:**
- Color-coded by status
- Percentage in large font
- Violation count in small text
- Check/warning icon on right
- "View Workflow" button at bottom (links to workflow steps)

---

### 4. Patient Voice Feed

**Bottom section** showing recent patient feedback:

**Grid Layout:** 2 columns

**Each Feedback Card Contains:**
- Patient name and visit ID
- Star rating (1-5 stars, filled/unfilled)
- Text comment
- Timestamp
- Hover effect (border color change)

**Example:**
```
┌──────────────────────────────────────┐
│ Anita Rao          ★★★★★            │
│ Visit #OP10294                       │
│                                      │
│ "Excellent care! The nurse was very  │
│ attentive and explained everything   │
│ clearly."                            │
│                                      │
│ 2024-01-15 10:00                    │
└──────────────────────────────────────┘
```

**Star Rendering:**
- Filled stars: `text-amber-400`
- Empty stars: `text-gray-300`
- Size: `text-lg`

---

## Compliance Tab

### Patient-Level Compliance Table

**Full-width table** with horizontal scroll:

#### Columns:
1. **Visit ID** - Mono font, primary color
2. **Patient Name** - Bold font
3. **Clinic** - Regular text
4. **Provider** - Regular text
5. **Wait Time** - Color-coded (green ≤20, red >20)
6. **Triage Time** - Color-coded (green ≤10, amber >10)
7. **Doc Complete** - Icon (✓ green or ⚠️ red)
8. **Satisfaction** - Percentage
9. **Status** - Badge (Compliant/Warning/Non-Compliant)
10. **Actions** - View link

#### Status Badges:

**Compliant (Green):**
- All metrics within target
- Check icon
- Green background/border

**Warning (Amber):**
- One or more metrics near threshold
- Warning triangle icon
- Amber background/border

**Non-Compliant (Red):**
- Multiple metrics out of range
- Alert circle icon
- Red background/border

#### Hover Effects:
- Row background changes to gray-50
- Smooth transition (300ms)
- Shadow on action button

#### Mock Data:
5 sample patients with varied compliance levels:
- 3 compliant
- 1 warning
- 1 non-compliant

---

## Quality Tab

### Two-Column Layout

#### Left: Quality Metrics

**3 Progress Cards:**

**1. Patient Safety Score**
- Score: 9.4/10
- Color: Teal
- Progress bar: 94% filled
- Large number display

**2. Clinical Accuracy**
- Score: 97%
- Color: Primary blue
- Progress bar: 97% filled
- Large number display

**3. Protocol Adherence**
- Score: 92%
- Color: Amber
- Progress bar: 92% filled
- Large number display

**Card Design:**
- Colored background (50 shade)
- Colored border (200 shade)
- Bold score (text-2xl)
- Animated progress bar
- Rounded corners (rounded-lg)

---

#### Right: AI Improvement Suggestions

**3 Suggestion Cards** with color-coded left border:

**1. Reduce Triage Wait Time (Amber)**
- Border: `border-l-4 border-amber-500`
- Background: `bg-amber-50`
- Icon: Sparkles (amber)
- Description: Add nurse during peak hours
- Action: "View Analysis →"

**2. Documentation Templates (Primary)**
- Border: `border-l-4 border-primary-500`
- Background: `bg-primary-50`
- Icon: Sparkles (primary)
- Description: Implement smart templates
- Action: "View Analysis →"

**3. Patient Education Automation (Teal)**
- Border: `border-l-4 border-teal-500`
- Background: `bg-teal-50`
- Icon: Sparkles (teal)
- Description: Auto-generate materials
- Action: "View Analysis →"

**Layout:**
- Sparkles icon on left
- Title in bold
- Description in small text
- Clickable link at bottom
- Hover effect on link

---

## Header & Toolbar

### Top Header Bar

**Left Section:**
- Teal gradient icon with BarChart3
- Title: "Out-Patient KPI Dashboard"
- Subtitle: "Performance, Quality & Compliance"

**Right Section:**
- **"Trigger Improvement Suggestions"** button
  - Primary gradient background
  - Sparkles icon
  - White text
  - Shadow effect

- **"Export for Quality"** button
  - White with border
  - Download icon
  - Gray text
  - Hover effect

---

### Filter Bar

**Four Filter Controls:**

**1. Date Filter (Calendar Icon)**
- Dropdown select
- Options: Today, Yesterday, Last 7 Days, Last 30 Days, This Month
- Default: Today

**2. Clinic Filter (Stethoscope Icon)**
- Dropdown select
- Options: All Clinics, General Medicine, Cardiology, Pediatrics, Dermatology
- Default: All Clinics

**3. Provider Filter (User Icon)**
- Dropdown select
- Options: All Providers, Dr. Sharma, Dr. Patel, Dr. Mehta, Dr. Reddy
- Default: All Providers

**4. More Filters Button (Filter Icon)**
- Border button
- Opens advanced filters modal
- Gray text

**Design:**
- Icons on left (w-4 h-4, gray-400)
- Consistent spacing (gap-3)
- Focus ring on dropdowns (ring-primary-500)
- Rounded corners (rounded-lg)

---

### Tab Navigation

**Three Tabs:**
- Overview (default)
- Compliance
- Quality

**Active State:**
- Bottom border: `border-b-2 border-primary-500`
- Text color: `text-primary-600`
- Font: Medium weight

**Inactive State:**
- No border: `border-transparent`
- Text color: `text-gray-600`
- Hover: `text-gray-900`

**Transition:** Smooth color change (300ms)

---

## Interactive Features

### Sparkline Charts

**SVG-based mini charts:**
- Width: 80px
- Height: 24px
- Line stroke width: 2px
- Color matches status (teal/amber/red)
- Polyline rendering
- Normalized to min/max values
- 7 data points shown

**Calculation:**
```javascript
x = (index / (length - 1)) × width
y = height - ((value - min) / range) × height
```

---

### Trend Indicators

**Icon + Percentage:**
- TrendingUp icon (green) for positive
- TrendingDown icon (red) for negative
- Font size: text-xs
- Font weight: medium
- Color: teal-600 (up) or red-600 (down)

---

### Progress Bars

**Animated fill bars:**
- Height: h-2 (8px)
- Background: gray-200
- Fill: Gradient (from-color-500 to-color-600)
- Rounded: rounded-full
- Transition: 500ms ease
- Width: Calculated percentage

---

### Hover Effects

**Cards:**
- Shadow elevation: `shadow-card` → `shadow-card-hover`
- Transition: all 300ms

**Buttons:**
- Background color change
- Shadow increase
- Text color darken

**Table Rows:**
- Background: transparent → gray-50
- Smooth transition

---

## Data Structures

### KPI Interface
```typescript
interface KPI {
  id: string;
  label: string;
  target: string;
  current: number;
  trend: number;
  status: 'good' | 'warning' | 'critical';
  unit?: string;
  sparkline: number[];
}
```

### Patient Compliance Interface
```typescript
interface PatientCompliance {
  visitId: string;
  patientName: string;
  clinic: string;
  provider: string;
  waitTime: number;
  triageTime: number;
  docComplete: boolean;
  satisfaction: number;
  timestamp: string;
  compliance: 'compliant' | 'warning' | 'non-compliant';
}
```

### Policy Score Interface
```typescript
interface PolicyScore {
  blId: string;
  label: string;
  compliance: number;
  violations: number;
  status: 'good' | 'warning' | 'critical';
}
```

### Patient Feedback Interface
```typescript
interface PatientFeedback {
  id: string;
  patientName: string;
  visitId: string;
  rating: number;
  comment: string;
  timestamp: string;
}
```

---

## Mock Data

### KPI Data
- 5 KPIs with realistic values
- 7-point sparkline arrays
- Varied status levels
- Realistic trends (+/- percentages)

### Patient Data
- 5 sample patients
- Mix of compliant/warning/non-compliant
- Varied wait times and metrics
- Realistic clinic/provider names

### Policy Scores
- 6 business laws tracked
- Compliance percentages (92-100%)
- Violation counts (0-8)
- Status indicators

### Patient Feedback
- 4 feedback entries
- Star ratings (3-5 stars)
- Realistic comments
- Recent timestamps

### Visit Time Breakdown
- 6 stages of visit
- Average times
- Target times
- Status calculations

---

## Color System (Healthcare Design)

### Primary Colors
- **Teal:** `#14b8a6` (Out-Patient theme, success)
- **Primary Blue:** `#5b5fef` (Actions, links)
- **Amber:** `#f59e0b` (Warnings)
- **Red:** `#ef4444` (Critical alerts)

### Background Colors
- **Main:** `#f5f7fa` (light blue-gray)
- **Cards:** White
- **Borders:** `#e5e7eb` (gray-200)

### Text Colors
- **Primary:** `#111827` (gray-900)
- **Secondary:** `#4b5563` (gray-600)
- **Tertiary:** `#6b7280` (gray-500)

---

## Typography

### Headers
- Dashboard title: text-xl, font-semibold
- Section titles: text-lg, font-semibold
- Card labels: text-sm, font-medium

### Data
- Big numbers: text-3xl, font-bold
- Regular values: text-sm
- Small labels: text-xs

### Fonts
- Font family: Inter
- Weights: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

---

## Spacing & Layout

### Grid System
- KPI cards: 5 columns (grid-cols-5)
- Time breakdown + Policy: 2:1 ratio (col-span-2 + col-span-1)
- Feedback: 2 columns (grid-cols-2)
- Quality metrics: 2 columns (grid-cols-2)
- Gap: 4 or 6 (16-24px)

### Padding
- Page: p-6 (24px)
- Cards: p-4 to p-6 (16-24px)
- Buttons: px-4 py-2 (16px h, 8px v)

### Borders
- Radius: rounded-xl (12px) for cards
- Radius: rounded-lg (8px) for buttons/inputs
- Width: border or border-2

---

## Responsive Behavior

### Max Width
- Container: max-w-[1800px]
- Centered: mx-auto

### Overflow
- Table: overflow-x-auto
- Smooth horizontal scroll

### Sticky Elements
- Header: sticky top-0 z-40
- Tab bar stays in view on scroll

---

## Navigation Integration

### Out-Patient Module Structure
```
Out-Patient Care
├── Workflow (OutPatientView)
└── KPI Dashboard (OutPatientKPI)
```

**Access:**
1. Click "Out-Patient Care" in sidebar
2. Submenu expands showing 2 options
3. Click "KPI Dashboard" to load this view

---

## Link to Workflow

### "View Workflow" Button
- Located in Policy Scorecard panel
- Links back to OutPatientView (workflow board)
- Primary background with border
- Activity icon
- Full width button

**Purpose:** Quick navigation between KPI analysis and workflow execution

---

## Export Functionality

### "Export for Quality" Button
- Prepares data for quality reporting
- Downloads or opens export modal
- Formats: CSV, PDF, Excel (future)
- Includes all current filters

---

## AI Improvement Suggestions

### "Trigger Improvement Suggestions" Button
- Uses AI to analyze current metrics
- Generates actionable recommendations
- Prioritizes by impact
- Shows in Quality tab

**Suggestion Types:**
1. **Process Optimization** - Workflow improvements
2. **Resource Allocation** - Staffing recommendations
3. **Automation Opportunities** - Tech solutions
4. **Training Needs** - Staff development

---

## Performance Optimization

### Static Data
- No API calls (works offline)
- Instant load times
- Local state management
- Mock data for demonstration

### Rendering
- Efficient list rendering
- Memoized calculations
- CSS-only animations
- Minimal re-renders

---

## Accessibility

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space to activate buttons
- Arrow keys in dropdowns

### Screen Readers
- Semantic HTML (table, nav, header)
- ARIA labels on icons
- Status announcements
- Descriptive button text

### Color Contrast
- WCAG AA compliant
- High contrast text
- Clear status indicators
- Icon + text labels

---

## Future Enhancements

### Planned Features
1. **Real-time Updates** - WebSocket for live data
2. **Drill-down Views** - Click metrics for details
3. **Custom Dashboards** - User-configured layouts
4. **Alerts & Notifications** - Push notifications
5. **Historical Trends** - Long-term analytics
6. **Predictive Analytics** - AI forecasting
7. **Export Templates** - Custom report formats
8. **Mobile Responsive** - Optimized for tablets

---

## Summary

The Out-Patient KPI Dashboard provides:

✅ **5 Core KPIs** with targets, trends, sparklines
✅ **3-Tab Interface** (Overview, Compliance, Quality)
✅ **Visit Time Breakdown** with stage-by-stage analysis
✅ **Policy Scorecard** tracking 6 business laws
✅ **Patient-Level Compliance Table** with detailed metrics
✅ **Patient Voice Feed** with ratings and comments
✅ **Quality Metrics** with progress indicators
✅ **AI Improvement Suggestions** with actionable insights
✅ **Advanced Filtering** (Date, Clinic, Provider)
✅ **Color-Coded Status** (Red/Amber/Green)
✅ **Export Capabilities** for quality reporting
✅ **Workflow Integration** via "View Workflow" button
✅ **Healthcare Design System** matching IP Care
✅ **Production-Ready** UI with mock data

The dashboard seamlessly integrates with the Out-Patient workflow module to provide comprehensive visibility into OPD performance, quality, and compliance.
