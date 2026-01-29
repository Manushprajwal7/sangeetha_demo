# Design System - HRMS Enterprise Platform

## 🎨 Visual Design Language

This document defines the complete design system for the HRMS Enterprise Platform.

---

## Color Palette

### Primary Colors

#### Sky Blue (Primary)

- **sky-50**: `#f0f9ff` - Backgrounds, subtle highlights
- **sky-100**: `#e0f2fe` - Hover states
- **sky-200**: `#bae6fd` - Borders, dividers
- **sky-300**: `#7dd3fc` - Secondary elements
- **sky-400**: `#38bdf8` - Interactive elements
- **sky-500**: `#0ea5e9` - Primary actions
- **sky-600**: `#0284c7` - Primary (main)
- **sky-700**: `#0369a1` - Text, icons
- **sky-800**: `#075985` - Dark text
- **sky-900**: `#0c4a6e` - Headings
- **sky-950**: `#082f49` - Dark backgrounds

### Semantic Colors

#### Success (Emerald)

- **emerald-400**: `#34d399` - Success light
- **emerald-500**: `#10b981` - Success primary
- **emerald-600**: `#059669` - Success dark

#### Warning (Amber)

- **amber-400**: `#fbbf24` - Warning light
- **amber-500**: `#f59e0b` - Warning primary
- **amber-600**: `#d97706` - Warning dark

#### Error (Rose)

- **rose-400**: `#fb7185` - Error light
- **rose-500**: `#f43f5e` - Error primary
- **rose-600**: `#e11d48` - Error dark

#### Info (Blue)

- **blue-400**: `#60a5fa` - Info light
- **blue-500**: `#3b82f6` - Info primary
- **blue-600**: `#2563eb` - Info dark

### Neutral Colors (Slate)

#### Light Theme

- **slate-50**: `#f8fafc` - Background
- **slate-100**: `#f1f5f9` - Surface
- **slate-200**: `#e2e8f0` - Border
- **slate-300**: `#cbd5e1` - Border hover
- **slate-400**: `#94a3b8` - Disabled
- **slate-500**: `#64748b` - Placeholder
- **slate-600**: `#475569` - Secondary text
- **slate-700**: `#334155` - Primary text
- **slate-800**: `#1e293b` - Headings
- **slate-900**: `#0f172a` - Strong emphasis

#### Dark Theme

- **slate-950**: `#020617` - Background
- **slate-900**: `#0f172a` - Surface
- **slate-800**: `#1e293b` - Elevated surface
- **slate-700**: `#334155` - Border
- **slate-600**: `#475569` - Border hover
- **slate-500**: `#64748b` - Disabled
- **slate-400**: `#94a3b8` - Placeholder
- **slate-300**: `#cbd5e1` - Secondary text
- **slate-200**: `#e2e8f0` - Primary text
- **slate-100**: `#f1f5f9` - Headings
- **slate-50**: `#f8fafc` - Strong emphasis

---

## Typography

### Font Families

#### UI Text (Inter)

```css
font-family: "Inter", ui-sans-serif, system-ui, sans-serif;
```

- Used for: All UI text, labels, buttons, navigation
- Weights: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

#### Data/Code (JetBrains Mono)

```css
font-family: "JetBrains Mono", ui-monospace, monospace;
```

- Used for: Numbers, data tables, code snippets
- Weights: 400 (Regular), 500 (Medium), 600 (Semibold)

### Type Scale

#### Headings

```css
h1: 32px / 600 / -0.02em  /* Page titles */
h2: 24px / 600 / -0.01em  /* Section titles */
h3: 20px / 600 / -0.01em  /* Card titles */
h4: 18px / 600 / -0.01em  /* Subsection titles */
```

#### Body Text

```css
body:   14px / 400 / -0.01em  /* Default text */
large:  16px / 400 / -0.01em  /* Emphasized text */
small:  12px / 400 / normal   /* Helper text */
```

#### Data Text

```css
data-large:  48px / 700 / -0.02em  /* KPI values */
data-medium: 32px / 700 / -0.01em  /* Chart labels */
data-small:  13px / 500 / normal   /* Table data */
```

### Line Heights

- **Tight**: 1.25 (Headings)
- **Normal**: 1.5 (Body text)
- **Relaxed**: 1.75 (Long-form content)

---

## Spacing System

### Base Unit: 4px

```
0:    0px
0.5:  2px   (0.125rem)
1:    4px   (0.25rem)
2:    8px   (0.5rem)
3:    12px  (0.75rem)
4:    16px  (1rem)
5:    20px  (1.25rem)
6:    24px  (1.5rem)
8:    32px  (2rem)
10:   40px  (2.5rem)
12:   48px  (3rem)
16:   64px  (4rem)
20:   80px  (5rem)
24:   96px  (6rem)
```

### Common Patterns

#### Component Padding

- **Small**: 16px (p-4)
- **Default**: 24px (p-6)
- **Large**: 32px (p-8)

#### Component Gaps

- **Tight**: 8px (gap-2)
- **Default**: 16px (gap-4)
- **Relaxed**: 24px (gap-6)

#### Section Spacing

- **Between sections**: 32px (space-y-8)
- **Between cards**: 24px (gap-6)
- **Between elements**: 16px (space-y-4)

---

## Border Radius

```css
--radius-sm: 6px /* Small elements */ --radius-md: 8px /* Default */
  --radius-lg: 12px /* Cards */ --radius-xl: 16px /* Large cards */
  --radius-full: 9999px /* Pills, avatars */;
```

### Usage

- **Buttons**: 8px
- **Inputs**: 8px
- **Cards**: 12px
- **Modals**: 12px
- **Badges**: 9999px
- **Avatars**: 9999px

---

## Shadows

### Elevation System

#### Level 1 (Subtle)

```css
box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
```

- Used for: Inputs, subtle cards

#### Level 2 (Default)

```css
box-shadow:
  0 1px 3px 0 rgb(0 0 0 / 0.1),
  0 1px 2px -1px rgb(0 0 0 / 0.1);
```

- Used for: Cards, dropdowns

#### Level 3 (Elevated)

```css
box-shadow:
  0 4px 6px -1px rgb(0 0 0 / 0.1),
  0 2px 4px -2px rgb(0 0 0 / 0.1);
```

- Used for: Modals, popovers

#### Level 4 (Floating)

```css
box-shadow:
  0 10px 15px -3px rgb(0 0 0 / 0.1),
  0 4px 6px -4px rgb(0 0 0 / 0.1);
```

- Used for: Tooltips, command palette

---

## Component Sizes

### Buttons

#### Heights

- **Small**: 32px (h-8)
- **Default**: 40px (h-10)
- **Large**: 48px (h-12)

#### Padding

- **Small**: 12px 16px
- **Default**: 12px 24px
- **Large**: 16px 32px

### Inputs

#### Heights

- **Small**: 32px (h-8)
- **Default**: 40px (h-10)
- **Large**: 48px (h-12)

#### Padding

- **Horizontal**: 12px (px-3)
- **With icon**: 36px (pl-9)

### Cards

#### Padding

- **Small**: 16px (p-4)
- **Default**: 24px (p-6)
- **Large**: 32px (p-8)

#### Min Heights

- **KPI Card**: 160px
- **Chart Card**: 400px
- **List Card**: Auto

---

## Animations

### Transitions

#### Duration

```css
--duration-fast: 150ms --duration-normal: 200ms --duration-slow: 300ms;
```

#### Timing Functions

```css
--ease-in: cubic-bezier(0.4, 0, 1, 1) --ease-out: cubic-bezier(0, 0, 0.2, 1)
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

### Common Animations

#### Hover

```css
transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
transform: translateY(-2px);
```

#### Active

```css
transform: scale(0.98);
```

#### Loading (Shimmer)

```css
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}
animation: shimmer 2s infinite linear;
```

#### Pulse

```css
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```

---

## Interactive States

### Buttons

#### Default

```css
background: hsl(var(--primary));
color: hsl(var(--primary-foreground));
```

#### Hover

```css
background: hsl(var(--primary) / 0.9);
transform: translateY(-1px);
box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
```

#### Active

```css
transform: scale(0.98);
```

#### Disabled

```css
opacity: 0.5;
cursor: not-allowed;
```

### Links

#### Default

```css
color: hsl(var(--primary));
text-decoration: none;
```

#### Hover

```css
text-decoration: underline;
color: hsl(var(--primary) / 0.8);
```

### Cards

#### Default

```css
border: 1px solid hsl(var(--border));
background: hsl(var(--card));
```

#### Hover

```css
border-color: hsl(var(--primary) / 0.5);
box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
transform: translateY(-2px);
```

---

## Icons

### Sizes

- **Small**: 16px (w-4 h-4)
- **Default**: 20px (w-5 h-5)
- **Large**: 24px (w-6 h-6)
- **XLarge**: 32px (w-8 h-8)

### Colors

- **Primary**: sky-600
- **Secondary**: slate-500
- **Success**: emerald-500
- **Warning**: amber-500
- **Error**: rose-500

### Usage

```tsx
import { Icon } from "lucide-react";

<Icon size={20} className="text-sky-600" />;
```

---

## Data Visualization

### Chart Colors

```css
--chart-1: #3b82f6 /* Blue */ --chart-2: #10b981 /* Emerald */
  --chart-3: #f59e0b /* Amber */ --chart-4: #8b5cf6 /* Purple */
  --chart-5: #ec4899 /* Pink */ --chart-6: #06b6d4 /* Cyan */;
```

### Chart Styles

#### Line Charts

- Stroke width: 2px
- Point radius: 4px
- Grid: Dashed, opacity 0.2

#### Bar Charts

- Border radius: 4px (top)
- Gap: 8px
- Opacity: 1.0

#### Pie Charts

- Stroke: white, 2px
- Label: Outside
- Animation: 800ms ease-out

---

## Responsive Breakpoints

```css
sm:  640px   /* Small devices */
md:  768px   /* Tablets */
lg:  1024px  /* Laptops */
xl:  1280px  /* Desktops */
2xl: 1536px  /* Large screens */
```

### Layout Patterns

#### Desktop (>1280px)

- Sidebar: 256px fixed
- Content: Fluid
- Grids: 3-4 columns
- Cards: Full density

#### Tablet (768-1280px)

- Sidebar: Collapsible
- Content: Fluid
- Grids: 2 columns
- Cards: Optimized

#### Mobile (<768px)

- Sidebar: Overlay
- Content: Full width
- Grids: 1 column
- Cards: Simplified

---

## Accessibility

### Focus States

```css
outline: 2px solid hsl(var(--ring));
outline-offset: 2px;
```

### Color Contrast

- **AA**: 4.5:1 (Normal text)
- **AAA**: 7:1 (Large text)
- All colors meet WCAG 2.1 AA standards

### Keyboard Navigation

- Tab order: Logical
- Focus visible: Always
- Skip links: Provided
- ARIA labels: Complete

---

## Best Practices

### Do's ✓

- Use semantic colors (success, warning, error)
- Maintain consistent spacing
- Follow the type scale
- Use appropriate shadows
- Animate transitions smoothly
- Test in both themes
- Ensure accessibility

### Don'ts ✗

- Don't use arbitrary colors
- Don't mix spacing units
- Don't skip heading levels
- Don't overuse animations
- Don't ignore hover states
- Don't forget focus states
- Don't sacrifice accessibility

---

## Component Examples

### KPI Card

```tsx
<Card className="p-6 border-border bg-card hover:shadow-lg transition-all">
  <h3 className="text-sm font-semibold text-muted-foreground mb-2">
    Total Workforce
  </h3>
  <p className="text-4xl font-bold text-foreground mb-2">12,847</p>
  <p className="text-sm text-emerald-500 flex items-center gap-1">
    <TrendingUp size={16} />
    2.3% vs last month
  </p>
</Card>
```

### Button

```tsx
<Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all">
  Click Me
</Button>
```

### Input

```tsx
<Input
  className="border-border bg-background text-foreground focus:ring-2 focus:ring-ring"
  placeholder="Search..."
/>
```

---

## Resources

### Design Tools

- Figma: Design files
- Tailwind CSS: Utility classes
- shadcn/ui: Component library
- Lucide React: Icon library

### References

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Docs](https://ui.shadcn.com/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Last Updated**: January 29, 2025
