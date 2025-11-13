# Healthcare DH Platform - Design System

## Typography

### Headers
- **Page Title**: `text-xl font-semibold text-gray-900`
- **Section Title**: `text-lg font-semibold text-gray-900`
- **Subsection Title**: `text-base font-semibold text-gray-900`
- **Card Title**: `text-base font-semibold text-gray-900`
- **Label**: `text-sm font-medium text-gray-700`
- **Body Text**: `text-sm text-gray-600`
- **Caption**: `text-xs text-gray-500`

### Font Weights
- Semibold: 600 (primary for titles)
- Medium: 500 (for labels)
- Normal: 400 (for body text)

## Iconography

### Icon Sizes
- **Header Icon**: `w-10 h-10` (40x40px)
- **Card Icon**: `w-5 h-5` (20x20px)
- **Button Icon**: `w-4 h-4` (16x16px)
- **Inline Icon**: `w-4 h-4` (16x16px)

### Icon Containers
- **Header**: `w-10 h-10 rounded-lg flex items-center justify-center`
- **Card**: `w-8 h-8 rounded-lg flex items-center justify-center`

## Color Palette

### Module Colors
- **In-Patient (IP)**: `bg-blue-500` / `text-blue-600`
- **Out-Patient (OP)**: `bg-green-500` / `text-green-600`
- **Operating Room (OR)**: `bg-purple-500` / `text-purple-600`
- **Emergency (ED)**: `bg-red-500` / `text-red-600`

### Status Colors
- **Success**: `bg-green-100 text-green-700 border-green-300`
- **Warning**: `bg-yellow-100 text-yellow-700 border-yellow-300`
- **Error**: `bg-red-100 text-red-700 border-red-300`
- **Info**: `bg-blue-100 text-blue-700 border-blue-300`
- **Neutral**: `bg-gray-100 text-gray-700 border-gray-300`

## Spacing

### Padding
- **Header**: `px-6 py-4`
- **Card**: `p-6`
- **Button**: `px-4 py-2`
- **Badge**: `px-3 py-1`

### Gaps
- **Large**: `gap-6`
- **Medium**: `gap-4`
- **Small**: `gap-2`

## Border Radius

### Standard Radius
- **Card**: `rounded-xl` (12px)
- **Button**: `rounded-lg` (8px)
- **Badge**: `rounded-md` (6px)
- **Avatar**: `rounded-full` (circular)

## Shadows

### Elevation
- **Header**: `shadow-sm`
- **Card**: `shadow-sm` (default) or `shadow-md` (elevated)
- **Modal**: `shadow-lg`

## Components

### Header
```tsx
<header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
  <div className="px-6 py-4 flex items-center justify-between">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-[module-color] rounded-lg flex items-center justify-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h1 className="text-xl font-semibold text-gray-900">[Title]</h1>
        <p className="text-xs text-gray-500">[Subtitle]</p>
      </div>
    </div>
  </div>
</header>
```

### Card
```tsx
<div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
  {/* Content */}
</div>
```

### Button
```tsx
<button className="px-4 py-2 bg-[color]-100 text-[color]-700 border border-[color]-300 rounded-lg text-sm font-medium hover:bg-[color]-200 transition-colors">
  {/* Content */}
</button>
```

### Badge
```tsx
<span className="px-3 py-1 bg-[color]-100 text-[color]-700 border border-[color]-300 rounded-md text-xs font-semibold">
  {/* Content */}
</span>
```

## Grid System

### Layouts
- **Two Column**: `grid grid-cols-2 gap-6`
- **Three Column**: `grid grid-cols-3 gap-6`
- **Four Column**: `grid grid-cols-4 gap-6`
- **Responsive**: Use breakpoints (sm:, md:, lg:, xl:)

## Transitions

### Standard
- **All**: `transition-all duration-200`
- **Colors**: `transition-colors duration-200`
- **Transform**: `transition-transform duration-200`
