# PulseTime Corporate Dashboard

## Overview

PulseTime is a fully functional enterprise operations dashboard for Concert Golf, monitoring real-time performance across 40 locations. The application provides executives and managers with comprehensive visibility into labor costs, staff efficiency, location performance, and critical alerts across multiple regions. The dashboard follows Carbon Design System principles, optimizing for information density and data-heavy operations interfaces typical of enterprise multi-location management systems.

**Current Status**: Fully implemented with complete backend API, in-memory data storage for 40 locations, and integrated frontend displaying real-time metrics, regional summaries, location details, priority alerts, top performers, and enterprise analytics. All features tested and verified working correctly.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Uses Wouter for lightweight client-side routing with a single-page application structure.

**UI Component System**: Implements shadcn/ui (Radix UI primitives) with a "new-york" style variant, providing accessible, customizable components including:
- Complex data display components (cards, tables, tabs)
- Form elements (inputs, selects, checkboxes)
- Overlay components (dialogs, popovers, tooltips)
- Navigation elements (breadcrumbs, menus, sidebars)

**Styling Strategy**: 
- Tailwind CSS for utility-first styling with custom design tokens
- CSS variables for theming support (light/dark mode toggle)
- Custom spacing primitives based on Tailwind units (2, 3, 4, 6, 8, 12, 16)
- Typography system using IBM Plex Sans and Inter fonts
- Elevation system using rgba-based overlays for hover/active states

**State Management**: React Query (@tanstack/react-query) for server state with infinite stale time, disabled auto-refetching, and custom query functions for API integration.

**Design System Rationale**: Carbon Design System principles were chosen for enterprise data density requirements. The shadcn/ui component library provides accessible, composable primitives that can be customized to match enterprise design specifications without framework lock-in.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript support via tsx for development.

**API Structure**: RESTful API endpoints organized by domain:
- `/api/enterprise/*` - Enterprise-wide aggregated metrics
- `/api/regions/*` - Regional performance summaries
- `/api/locations/*` - Individual location details and departments
- `/api/analytics/*` - Performance metrics and top performers
- `/api/alerts/*` - Priority alerts and notifications

**Development vs Production**: 
- Development: Vite dev server with HMR, middleware mode integration
- Production: Static file serving from compiled assets in dist/public
- Custom logging middleware for API request tracking

**Data Storage Strategy**: Currently implements in-memory storage (MemStorage class) with well-defined interfaces (IStorage) that allow for easy migration to persistent database solutions. The storage layer includes:
- Complete mock data for 40 Concert Golf locations across 4 regions (Northeast, Southeast, Midwest, West Coast)
- Realistic operational metrics: staff counts, labor costs, efficiency ratings, overtime risks, compliance percentages
- Department breakdowns for each location (3-4 departments per location)
- Alert system with critical and warning severity levels
- Computed aggregations for regional summaries and enterprise metrics
- Performance analytics and rankings (top 5 performers)
- AI-driven insights and recommendations

**Mock Data Design**: 
- 2 locations configured with "warning" status (CGC-003 Riverside Club, CGC-010 Mountain View) to demonstrate alert handling
- 38 locations with "optimal" status showing normal operations
- Each location assigned to one of four regions for regional aggregation
- Realistic labor costs ranging from $5,000-$7,000 daily per location
- Efficiency ratings between 85-98% with realistic variance
- Overtime risks, break compliance, and next payroll amounts for each location

**Architecture Decision**: The in-memory storage allows rapid prototyping and development without database dependencies, while the interface-based design ensures a clean migration path to PostgreSQL with Drizzle ORM when persistence is required.

### Database Schema (Prepared for Migration)

**ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach.

**Core Tables**:
- `users` - Authentication and user management
- `locations` - Golf course locations with operational metrics (staff counts, labor costs, efficiency ratings)
- `departments` - Department-level breakdowns within locations
- `alerts` - System alerts and notifications

**Schema Design Principles**:
- UUID primary keys for distributed system compatibility
- Decimal types for financial precision (labor costs, budgets)
- Denormalized metrics (efficiency, compliance percentages) for read performance
- Regional grouping for hierarchical data organization

**Migration Strategy**: Drizzle Kit configured with migrations directory, ready for `db:push` command to synchronize schema with database.

### Component Architecture

**Page Components**: Single main Dashboard page with tab-based navigation for different views (Overview, Regions, Locations, Analytics).

**Smart Components** (data-fetching):
- ExecutiveSummary - Enterprise-wide totals and status
- RegionalCard - Regional performance summaries
- LocationTabs - Location browser with search and filtering
- LocationDetail - Detailed location metrics and departments
- PriorityAlerts - Critical alerts requiring attention
- TopPerformers - Rankings and performance leaders
- AnalyticsPanel - Cross-location analytics

**Presentational Components**:
- MetricCard - Reusable KPI display with icons and trends
- StatusBadge - Status indicators (optimal/warning/critical)

**Design Pattern**: Container/Presenter pattern with React Query hooks in smart components, pure props-based presentational components for reusability.

### Testing Infrastructure

Components include test IDs (data-testid attributes) for automated testing, following a consistent naming convention: `{element-type}-{component-name}-{identifier}`.

## External Dependencies

### UI Component Libraries
- **Radix UI** - Headless, accessible component primitives for all interactive elements (dialogs, dropdowns, tabs, tooltips, etc.)
- **shadcn/ui** - Pre-styled component collection built on Radix UI primitives
- **Lucide React** - Icon library for consistent iconography
- **class-variance-authority** - Type-safe variant styling for component APIs

### Data & Forms
- **React Query (TanStack Query)** - Server state management, caching, and synchronization
- **React Hook Form** - Form state management with validation
- **Zod** - Schema validation for forms and API responses
- **drizzle-zod** - Type-safe schema validation integration

### Database (Configured)
- **Drizzle ORM** - Type-safe SQL query builder
- **@neondatabase/serverless** - Serverless PostgreSQL driver for Neon
- **drizzle-kit** - Database migration tooling

### Utility Libraries
- **date-fns** - Date manipulation and formatting
- **clsx & tailwind-merge** - Conditional className utilities
- **nanoid** - Unique ID generation

### Build & Development Tools
- **Vite** - Fast development server and optimized production builds
- **esbuild** - Server-side bundling for production
- **TypeScript** - Type safety across frontend and backend
- **Wouter** - Lightweight routing library
- **Replit plugins** - Development tooling for Replit environment (cartographer, dev-banner, runtime-error-modal)

### Session Management
- **connect-pg-simple** - PostgreSQL session store for Express (prepared for production use)

All dependencies are managed through npm with a lockfile for reproducible builds.