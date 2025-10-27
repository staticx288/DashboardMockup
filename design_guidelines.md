# PulseTime Corporate Dashboard - Design Guidelines

## Design Approach

**System-Based Design**: This enterprise dashboard follows Carbon Design System principles, optimized for data-heavy, multi-location operations interfaces. The design prioritizes information density, scanning efficiency, and rapid decision-making over visual decoration.

## Typography System

**Font Stack**: IBM Plex Sans (primary), Inter (fallback)
- **Page Headers**: 2xl (24px), semibold, tracking-tight
- **Section Headers**: xl (20px), semibold
- **Card Titles**: lg (18px), medium
- **Data Labels**: sm (14px), medium, uppercase with letter-spacing
- **Metrics/Numbers**: 3xl-4xl (30-36px), bold for key KPIs
- **Body Text**: base (16px), regular
- **Secondary Info**: sm (14px), regular
- **Table Headers**: sm (14px), semibold
- **Table Data**: sm (14px), regular, tabular-nums

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 3, 4, 6, 8, 12, 16
- **Page Padding**: p-6 to p-8
- **Card Padding**: p-4 to p-6
- **Component Gaps**: gap-4 for grids, gap-6 for major sections
- **Stack Spacing**: space-y-4 between related elements, space-y-8 between sections

**Grid Structure**:
- **Main Layout**: 12-column grid with sidebar navigation (250px fixed)
- **Dashboard Cards**: 4-column grid on xl, 3-column on lg, 2-column on md, 1-column on mobile
- **Metrics Panels**: Flex layout with even distribution
- **Data Tables**: Full-width with horizontal scroll on mobile

## Core Components

### Navigation & Header
- **Top Bar**: Fixed header (h-16) with logo, global search, notification bell, user profile
- **Sidebar**: Fixed left navigation (w-64) with collapsible sections, active state indicators
- **Breadcrumbs**: Small text with chevron separators for deep navigation

### Dashboard Cards
- **Structure**: Rounded borders (rounded-lg), subtle shadows, white/surface backgrounds
- **Header**: Flex justify-between with title left, actions/filters right
- **Content Area**: Padding p-6, organized with clear visual hierarchy
- **Status Indicators**: Small circular badges (h-3 w-3) with inline status text

### Data Display Components

**KPI Metrics Cards**:
- Large number display with label underneath
- Trend indicator (arrow + percentage) in muted text
- Compact layout (p-4) for dashboard density

**Regional Heat Map**:
- 4-column grid of region cards
- Each card shows: region name, location count, status badge, 3-4 key metrics
- Clickable cards with subtle hover elevation

**Location Tabs Interface**:
- Horizontal scrollable tab bar with location codes
- Status indicator dot on each tab (8px circle)
- Active tab with bottom border accent (border-b-2)
- Search and filter dropdowns above tabs

**Priority Alerts Board**:
- Stacked cards with left border accent (border-l-4) indicating severity
- Icon + alert text + timestamp + assigned manager
- Action buttons in card footer

**Data Tables**:
- Sticky headers for scroll
- Alternating row backgrounds for readability
- Right-aligned numeric columns with tabular-nums
- Compact row height (h-12) for density
- Sort indicators in headers

### Status & Alert System
- **Status Badges**: Pill shape (rounded-full, px-3, py-1) with text
- **Alert Levels**: Use iconography (circle icons) with consistent sizing
- **Critical Counters**: Number badges (rounded-full, min-w-6) on navigation items

### Interactive Elements
- **Primary Actions**: Medium-sized buttons (px-4, py-2)
- **Secondary Actions**: Ghost buttons or text links
- **Dropdown Menus**: Full-width on mobile, auto-width on desktop
- **Search Inputs**: Icon prefix, clear button suffix, full-width in mobile

## Detailed Location Drill-Down
- **Two-Column Layout**: Left column (2/3 width) for metrics and staff list, right column (1/3) for alerts and quick actions
- **Department Breakdown**: Horizontal stat bars showing capacity vs. active
- **Active Alerts List**: Stacked cards with employee name, violation type, timestamp
- **Quick Actions Grid**: 2x3 button grid with icons and labels

## Enterprise Analytics Panel
- **Chart Components**: Use Chart.js or similar for trend visualizations
- **Insight Cards**: Icon + insight text + recommendation action
- **Comparison Tables**: Side-by-side metrics with variance indicators

## Accessibility & Usability
- All interactive elements minimum 44px touch targets
- Keyboard navigation support with visible focus states (ring-2)
- Screen reader labels on all icon-only buttons
- Color is never the only indicator (use icons + text)
- Consistent tab order following visual layout

## Iconography
- **Library**: Heroicons (outline for navigation, solid for status/alerts)
- **Sizes**: 5 (20px) for buttons/inline, 6 (24px) for cards, 8 (32px) for empty states
- **Usage**: Status indicators, action buttons, navigation items, metric prefixes

## Responsive Behavior
- **Desktop (xl)**: Full sidebar + 4-column card grids
- **Tablet (md-lg)**: Collapsible sidebar + 2-3 column grids
- **Mobile (base-sm)**: Hidden sidebar (hamburger menu) + stacked single-column layout + sticky bottom navigation bar for quick actions

## Performance Considerations
- Lazy load location tabs beyond initial 20
- Virtual scrolling for tables with 100+ rows
- Debounced search inputs (300ms)
- Cached regional summaries with real-time updates via WebSocket