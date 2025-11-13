# Navigation Structure - Nursing Agent Suite

## Overview
The navigation has been redesigned to support multiple care modules with a hierarchical menu system. The application is now **Nursing Agent Suite** with four main modules.

---

## Application Structure

```
Nursing Agent Suite (Root)
├── In-Patient Care (IP) ⭐
│   ├── Patient Care (Workflow & Tasks)
│   ├── Metrics (Performance & Quality)
│   └── Audit Trail (Compliance & Evidence)
├── Out-Patient Care (OP)
├── Operating Room (OR)
└── Emergency Room (ER)
```

---

## Module Details

### 1. In-Patient Care (IP) ⭐
**Icon:** Heart
**Color:** Primary Blue (#5b5fef)
**Status:** Fully Implemented

**Submenu Items:**
- **Patient Care** - Main workflow with task cards and AI assistance
- **Metrics** - KPI dashboard with performance analytics
- **Audit Trail** - Blockchain-based audit console for compliance

**Features:**
- AI-powered workflow orchestration
- Task card interface with nurse and AI agent columns
- Real-time KPI tracking
- Business law compliance
- Immutable audit trail

---

### 2. Out-Patient Care (OP)
**Icon:** Stethoscope
**Color:** Teal (#14b8a6)
**Status:** Coming Soon

**Intended Features:**
- Clinic appointment management
- Scheduled visits workflow
- Outpatient procedure tracking
- Follow-up care coordination
- Patient education materials

---

### 3. Operating Room (OR)
**Icon:** Scissors
**Color:** Purple (#a855f7)
**Status:** Coming Soon

**Intended Features:**
- Pre-operative checklist
- Surgical team coordination
- Instrument tracking
- Post-operative care handoff
- Surgery documentation
- Time-out procedures

---

### 4. Emergency Room (ER)
**Icon:** Ambulance
**Color:** Red (#ef4444)
**Status:** Coming Soon

**Intended Features:**
- Triage system integration
- Critical care protocols
- Rapid response workflows
- Emergency medication tracking
- Trauma team coordination
- Fast-track discharge

---

## Navigation Behavior

### Expandable Menus
Only the **In-Patient Care** module has submenu items. Clicking it:
1. Expands to show 3 submenu items
2. Chevron icon rotates from right (▶) to down (▼)
3. Submenu items appear indented below

### Non-Expandable Modules
OP, OR, and ER modules:
1. Have no submenu items (yet)
2. Show no chevron icon
3. Navigate directly to placeholder "Coming Soon" view

### Active States
- **Module Level:** Highlighted when any of its views are active
- **Submenu Level:** Highlighted when that specific view is active
- **Visual Feedback:**
  - Active: `bg-gray-800/60` with white text
  - Hover: `bg-gray-800/40` with white text
  - Inactive: Gray-400 text

---

## Visual Design

### Module Icons and Colors

| Module | Icon | Color | Hex |
|--------|------|-------|-----|
| In-Patient | Heart ❤️ | Primary Blue | #5b5fef |
| Out-Patient | Stethoscope 🩺 | Teal | #14b8a6 |
| Operating Room | Scissors ✂️ | Purple | #a855f7 |
| Emergency Room | Ambulance 🚑 | Red | #ef4444 |

### Icon Containers
- Size: `w-8 h-8` (32px)
- Border radius: `rounded-lg` (8px)
- Background: Solid color matching module
- Icon size: `w-4 h-4` (16px)
- Icon color: White

### Submenu Items
- Smaller icons: `w-3.5 h-3.5` (14px)
- Text size: `text-xs` (12px)
- Indentation: `ml-11` (44px from left)
- More subtle colors when inactive

---

## Header Branding

**Old:**
```
IP Care Suite
Ward Management
```

**New:**
```
Nursing Agent Suite
AI-Powered Care
```

The tagline changed from "Ward Management" to "AI-Powered Care" to reflect the broader scope beyond just in-patient wards.

---

## State Management

### Module State
```typescript
type Module = 'ip' | 'op' | 'or' | 'er';
const [currentModule, setCurrentModule] = useState<Module>('ip');
```

### View State (within IP module)
```typescript
type View = 'swimlane' | 'kpi' | 'audit';
const [currentView, setCurrentView] = useState<View>('swimlane');
```

### Expansion State
```typescript
const [expandedModule, setExpandedModule] = useState<Module | null>('ip');
```

---

## Interaction Flow

### User clicks on In-Patient Care:
1. If collapsed → Expands submenu, switches to IP module
2. If expanded → Collapses submenu
3. Navigation stays on current view

### User clicks on Patient Care (submenu):
1. Switches to IP module
2. Switches to swimlane view
3. Renders task card interface

### User clicks on Out-Patient Care:
1. Switches to OP module
2. Collapses any expanded menus
3. Shows "Coming Soon" placeholder

---

## Coming Soon Placeholder

For modules not yet implemented (OP, OR, ER):

**Design:**
- Centered layout
- Large gradient icon (primary colors)
- Module title (3xl, bold)
- Subtitle describing purpose
- Animated "Coming Soon" badge with pulsing dot
- Clean, professional appearance

**Example:**
```
┌────────────────────────────┐
│                            │
│     [🩺 Icon]              │
│                            │
│   Out-Patient Care         │
│   Clinic & Appointments    │
│   Management               │
│                            │
│   [● Coming Soon]          │
│                            │
└────────────────────────────┘
```

---

## Responsive Behavior

### Sidebar Width
- Fixed: `w-64` (256px)
- Height: Full screen (`h-screen`)
- Scrollable: `overflow-y-auto` on nav section
- Position: `fixed left-0 top-0`

### Content Area
- Margin: `ml-64` to offset sidebar
- Full remaining width
- Independent scrolling

### Mobile Considerations
For future mobile implementation:
- Sidebar could collapse to icon-only
- Hamburger menu to toggle
- Overlay mode for small screens

---

## Future Enhancements

### Planned Features
1. **Badge Notifications**
   - Unread count on modules
   - Alert indicators for urgent items
   - Color-coded priority levels

2. **Quick Actions**
   - Right-click context menu
   - Keyboard shortcuts (Cmd+1, Cmd+2, etc.)
   - Recent views history

3. **Search & Filter**
   - Global search across modules
   - Quick jump to specific workflows
   - Favorite/bookmarked views

4. **User Preferences**
   - Collapsible sidebar toggle
   - Default module/view setting
   - Custom icon colors

5. **Multi-Module Support**
   - Cross-module patient view
   - Transfer workflows (ER → IP → OR)
   - Shared audit trail

---

## Developer Notes

### Adding a New Module

1. Add to Module type:
```typescript
type Module = 'ip' | 'op' | 'or' | 'er' | 'newmodule';
```

2. Add to modules array in Navigation.tsx:
```typescript
{
  id: 'newmodule' as Module,
  label: 'New Module',
  sublabel: 'Description',
  icon: IconComponent,
  color: 'bg-color-500',
  subItems: [], // or add submenu items
}
```

3. Add rendering logic in App.tsx:
```typescript
else if (currentModule === 'newmodule') {
  return <NewModuleView />;
}
```

### Adding Submenu Items

Add to the module's `subItems` array:
```typescript
subItems: [
  {
    id: 'newview' as View,
    label: 'New View',
    sublabel: 'Description',
    icon: IconComponent,
  },
]
```

---

## Accessibility

### Keyboard Navigation
- Tab through menu items
- Enter/Space to activate
- Arrow keys to navigate submenus

### Screen Readers
- Semantic HTML buttons
- ARIA labels for icons
- Expanded/collapsed states announced

### Focus States
- Visible focus indicators
- Consistent interaction patterns
- Logical tab order

---

## Summary

The new navigation structure:
✅ Supports multiple care modules
✅ Hierarchical menu with submenu support
✅ Clean, professional design
✅ Color-coded module types
✅ Expandable/collapsible sections
✅ Clear visual hierarchy
✅ Room for future growth
✅ Maintains all existing IP functionality

The application is now positioned as a comprehensive **Nursing Agent Suite** serving all areas of hospital nursing care, not just in-patient wards.
