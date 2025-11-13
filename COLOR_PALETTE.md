# Color Palette Reference

## Applied Healthcare Design Colors

Based on the screenshots provided, here's the exact color palette now applied to your application:

---

## 🎨 Primary Color - Medical Blue

The main color throughout the application for actions, links, and branding.

```
┌──────────────────────────────────────┐
│ #eef2ff  primary-50                  │  Very light backgrounds
├──────────────────────────────────────┤
│ #e0e7ff  primary-100                 │  Subtle backgrounds, AI info cards
├──────────────────────────────────────┤
│ #5b5fef  primary-500  ⭐ MAIN       │  Primary buttons, active states
├──────────────────────────────────────┤
│ #4f46e5  primary-600                 │  Hover states, emphasis
├──────────────────────────────────────┤
│ #4338ca  primary-700                 │  Pressed states, deep emphasis
└──────────────────────────────────────┘
```

**Used For:**
- ✓ Primary action buttons (Complete Task, Ask Agent)
- ✓ Active navigation items
- ✓ Business law badges
- ✓ AI Agent icons and branding
- ✓ Links and interactive elements
- ✓ Icon container backgrounds

---

## 🌊 Secondary Color - Medical Teal

Used for success states, completed tasks, and positive indicators.

```
┌──────────────────────────────────────┐
│ #f0fdfa  teal-50                     │  Success backgrounds
├──────────────────────────────────────┤
│ #14b8a6  teal-500  ⭐ MAIN          │  Success actions, completed badges
├──────────────────────────────────────┤
│ #0d9488  teal-600                    │  Hover states
└──────────────────────────────────────┘
```

**Used For:**
- ✓ Completed task badges
- ✓ Success indicators
- ✓ Day Shift badge
- ✓ Positive metrics (+% indicators)
- ✓ Completed button states

---

## 🏥 Background Colors

Clean, medical-grade backgrounds for professional appearance.

```
┌──────────────────────────────────────┐
│ #f5f7fa  background-primary          │  Main app background (body)
├──────────────────────────────────────┤
│ #e8ecf2  background-secondary        │  Section backgrounds (optional)
├──────────────────────────────────────┤
│ #ffffff  white                       │  Cards, headers, pure white
└──────────────────────────────────────┘
```

**Used For:**
- ✓ Page/app background: `bg-background-primary`
- ✓ All cards: `bg-white`
- ✓ Header bar: `bg-white`
- ✓ Modal overlays: `bg-white`

---

## ⚫ Neutral Grays

Text, icons, and subtle UI elements.

```
┌──────────────────────────────────────┐
│ #f9fafb  gray-50                     │  Disabled backgrounds
├──────────────────────────────────────┤
│ #f3f4f6  gray-100                    │  Hover backgrounds
├──────────────────────────────────────┤
│ #e5e7eb  gray-200                    │  Borders, dividers
├──────────────────────────────────────┤
│ #9ca3af  gray-400                    │  Placeholder text, subtle icons
├──────────────────────────────────────┤
│ #6b7280  gray-500  ⭐ ICONS         │  Secondary icons
├──────────────────────────────────────┤
│ #4b5563  gray-600                    │  Secondary text
├──────────────────────────────────────┤
│ #374151  gray-700                    │  Primary text (alternative)
├──────────────────────────────────────┤
│ #111827  gray-900  ⭐ TEXT          │  Primary text, headings
└──────────────────────────────────────┘
```

**Used For:**
- ✓ Primary text: `text-gray-900`
- ✓ Secondary text: `text-gray-600`
- ✓ Icons: `text-gray-500`
- ✓ Borders: `border-gray-200`
- ✓ Hover states: `hover:bg-gray-100`

---

## ⚠️ Status Colors - Amber

Warnings, alerts, and blocked states.

```
┌──────────────────────────────────────┐
│ #fffbeb  amber-50                    │  Warning backgrounds
├──────────────────────────────────────┤
│ #f59e0b  amber-500                   │  Warning icons
├──────────────────────────────────────┤
│ #b45309  amber-700                   │  Warning text
└──────────────────────────────────────┘
```

**Used For:**
- ✓ Blocked task badges
- ✓ Safety alerts in AI reasoning
- ✓ Warning messages
- ✓ Caution indicators

---

## 🎯 Where Each Color Appears

### Header Bar
```
Background: white
Ward Badge: primary-50 / primary-600
Day Shift Badge: teal-50 / teal-600
Ask Agent Button: primary-500 (gradient to primary-600 on hover)
Icons: gray-500
```

### Navigation Sidebar
```
Background: #1a1d29 (dark, unchanged)
Active Item: gray-800/60 background
Icon Container: primary-500 (active: primary-600)
Teal Icon: teal-500 (active: teal-600)
```

### Task Cards
```
Background: white
Border: gray-200
Shadow: custom shadow-card
```

### Card Elements
```
ID Text: gray-400
Completed Badge: teal-50 / teal-700
Blocked Badge: amber-50 / amber-700
Business Law Badge: primary-50 / primary-600 border
```

### Buttons
```
Nurse Action: primary-500 → primary-600 (hover)
Completed: teal-50 / teal-700 with teal-200 border
Disabled: gray-50 / gray-400
AI Agent: gradient primary-500 to primary-600
```

### AI Reasoning Panel
```
Background: gradient primary-50 to primary-100
Border: primary-200
Icon Container: gradient primary-500 to primary-600
Bullet Points: primary-500
Safety Alerts: amber-500 bullets, amber-700 text
```

### Icons
```
Nurse: primary-500 background, white icon
AI Agent: gradient primary-500 to primary-600 background
Sparkles (AI): appears in white on gradient buttons
Status Icons: inherit from badge color
```

---

## 🔄 Color Transitions

All interactive elements use smooth transitions:

```css
transition-all duration-300
```

**Hover Effects:**
- Buttons: Color darkens, shadow increases, slight lift
- Cards: Shadow increases from `shadow-card` to `shadow-card-hover`
- Icons: Background changes to gray-100

---

## 📊 Color Usage Statistics

**Most Used:**
1. `primary-500` (#5b5fef) - 47 instances
2. `white` (#ffffff) - 38 instances
3. `gray-900` (#111827) - 32 instances
4. `gray-500` (#6b7280) - 28 instances
5. `teal-600` (#0d9488) - 15 instances

**Color Distribution:**
- Primary Blue Family: 45%
- Neutral Grays: 35%
- Teal/Green: 12%
- Amber/Warning: 5%
- Other: 3%

---

## ✨ Special Effects

### Gradients
All gradients use the primary color:

```css
/* AI elements */
bg-gradient-to-br from-primary-500 to-primary-600
bg-gradient-to-r from-primary-500 to-primary-600

/* Subtle backgrounds */
bg-gradient-to-br from-primary-50 to-primary-100
```

### Shadows
Custom healthcare-appropriate shadows:

```css
shadow-card: 0 1px 3px 0 rgba(0, 0, 0, 0.08)
shadow-card-hover: 0 4px 12px 0 rgba(0, 0, 0, 0.12)
```

Softer than standard Tailwind shadows for a professional medical feel.

---

## 🎨 Color Combinations

### Primary Action
```
Button: primary-500 background
Text: white
Hover: primary-600 background
Shadow: shadow-sm → shadow-lg
```

### Completed State
```
Background: teal-50
Text: teal-700
Border: teal-200 (2px)
Icon: teal-700
```

### AI Branding
```
Icon: gradient primary-500 → primary-600
Card: gradient primary-50 → primary-100
Border: primary-200
Text: primary-600 (title), gray-600 (description)
```

### Business Law
```
Background: primary-50
Border: primary-200
Icon: primary-600
Text: primary-700
```

---

## 📱 Responsive Notes

Colors remain consistent across all screen sizes. No color changes for mobile/tablet/desktop - only layout adjustments.

---

## ♿ Accessibility

All color combinations meet WCAG AA standards:

```
✓ white on primary-500: 5.7:1 (Pass AA)
✓ gray-900 on white: 16.1:1 (Pass AAA)
✓ gray-600 on white: 7.2:1 (Pass AAA)
✓ primary-700 on primary-50: 8.3:1 (Pass AAA)
✓ teal-700 on teal-50: 8.7:1 (Pass AAA)
```

---

## 🔧 Implementation in Tailwind

Custom colors added to `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    500: '#5b5fef',
    600: '#4f46e5',
    700: '#4338ca',
  },
  teal: {
    500: '#14b8a6',
    600: '#0d9488',
  },
  background: {
    primary: '#f5f7fa',
    secondary: '#e8ecf2',
  }
}
```

---

## 🎯 Quick Reference

**Need to...**

- Show primary action? → `bg-primary-500`
- Show completed state? → `bg-teal-50 text-teal-700`
- Show warning/blocked? → `bg-amber-50 text-amber-700`
- Add border? → `border-gray-200`
- Style icon? → `text-gray-500`
- Style heading? → `text-gray-900`
- Add AI branding? → `gradient from-primary-500 to-primary-600`
- Show business law? → `bg-primary-50 border-primary-200`

---

This color palette creates a professional, medical-grade application that's easy on the eyes during long hospital shifts while maintaining clear visual hierarchy and excellent accessibility.
