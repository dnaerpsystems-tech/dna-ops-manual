# DNA Client Operations Manual App — Project Plan

> **Document Type:** Living Project Plan
> **Project:** DNA Client Operations Manual App
> **Product:** DNA ERP by Solution ERP
> **Version:** 2.0.5
> **Last Updated:** 2026-05-04
> **Status:** Stage 3 — Production Deployed, Vercel & GitHub Live
> **Owner:** Solution ERP Development Team (Abdullah Khadim)

---

## About This Document

This is a **living document** that serves as the single source of truth for the DNA Client Operations Manual App project. It is updated continuously throughout the project lifecycle to reflect current status, decisions, changes, and progress. All team members should reference this document before starting work and update it when completing tasks or making decisions.

### How to Update This Document

1. **Version Bump:** Increment the version number (semantic versioning: MAJOR.MINOR.PATCH) for every update
2. **Latest Updates:** Add new entries to the top of Section 6 (Latest Updates) with date, author, and description
3. **Change Log:** Document any scope changes in Section 7 (Change Log) with before/after and rationale
4. **Status Changes:** When completing items, move them from Pending (Section 5) to Completed (Section 4)
5. **Phase Transitions:** Update Section 3 when moving to a new development phase
6. **Decisions:** Add new architectural, UI/UX, database, or deployment decisions to their respective sections
7. **File Format:** This document is written in Markdown and stored in the project repository at `/docs/PROJECT_PLAN.md`
8. **Communication:** Notify the team in the project chat when significant updates are made

---

## 🔐 Project Credentials — CONFIDENTIAL

> **⚠️ SECURITY NOTICE:** This section contains sensitive credentials. Never share, commit, or expose these values. These credentials are stored here solely for authorized development use by the project owner after explicit confirmation.

### Supabase Production Database

| Field | Value |
|-------|-------|
| **Project Name** | dna-ops-manual |
| **Project URL** | https://ocgqvncgcbbdnpsuxona.supabase.co |
| **Service Role Key** | eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jZ3F2bmNnY2JiZG5wc3V4b25hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzcyNzE1MywiZXhwIjoyMDkzMzAzMTUzfQ.fu23uYueYh_i4xzWGT8dZa2O-oYgEfeXXKdlf0rx7D4 |
| **Anon Key** | eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jZ3F2bmNnY2JiZG5wc3V4b25hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3MjcxNTMsImV4cCI6MjA5MzMwMzE1M30.o0tA40y52m1CwygY7LTYfBhZMeYH1USLtjbPhf07HXY |
| **Database Password** | Ak892763507 |
| **Region** | (as selected during creation) |
| **Created** | 2026-05-02 |

### GitHub Repository

| Field | Value |
|-------|-------|
| **Repository URL** | https://github.com/Akhader63/dna-ops-manual |
| **Visibility** | Private |
| **Owner** | Akhader63 |
| **Branch** | main |
| **Total Files** | 95 |
| **Primary Language** | TypeScript / React |

### Vercel Deployment

| Field | Value |
|-------|-------|
| **Status** | Deployed |
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Root Directory** | `./` (default) |
| **Env Variables** | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` |
| **Preview URL** | https://wwetlpcvktix4.kimi.page (previous deployment) |
| **Production URL** | (from Vercel dashboard after final deploy) |

### Management API Token

| Field | Value |
|-------|-------|
| **Token** | sbp_2b3056deaeb2199263f99d621304578c5acbe88f |
| **Purpose** | Execute SQL migrations via Supabase Management API |
| **Scope** | Full project management |

### API Keys

| Field | Value |
|-------|-------|
| **API URL** | https://ocgqvncgcbbdnpsuxona.supabase.co/rest/v1 |
| **GraphQL URL** | https://ocgqvncgcbbdnpsuxona.supabase.co/graphql/v1 |
| **Auth URL** | https://ocgqvncgcbbdnpsuxona.supabase.co/auth/v1 |
| **Project Ref** | ocgqvncgcbbdnpsuxona |

### Usage Policy

1. **These credentials are ONLY used after receiving explicit confirmation from the project owner.**
2. **No database changes are made without prior approval.**
3. **All database operations are logged in Section 6 (Latest Updates).**
4. **If credentials are ever compromised, rotate them immediately via Supabase Dashboard.**
5. **The .env file has been removed from Git tracking for security. Environment variables are set in Vercel dashboard.**

---

## 1. Project Overview

### 1.1 Project Summary

The **DNA Client Operations Manual App** is a professional web application built for Solution ERP to help their clients understand, define, document, and visualize their end-to-end operational processes within the DNA ERP system. The app serves as a centralized platform where Solution ERP consultants and clients collaboratively build comprehensive operational manuals that map every business process to its corresponding ERP transactions, approval flows, role responsibilities, and output documents.

### 1.2 Problem Statement

ERP implementations often fail or underperform because:
- Clients don't fully understand which ERP transactions to use for each business process
- Operational knowledge is scattered across emails, documents, and tribal knowledge
- There's no single source of truth for "how we do things here"
- New employees struggle to learn operational procedures
- Approval workflows are unclear or inconsistently followed
- Process dependencies and handoffs between departments are poorly documented
- There's no visual representation of end-to-end process flows

### 1.3 Solution Vision

The DNA Client Operations Manual App solves these problems by providing:
- A **guided wizard** for selecting relevant ERP modules, transactions, and use cases per client
- A **structured library** of all DNA ERP modules, transactions, and use cases with detailed explanations
- **Configurable approval gateways** per transaction and use case
- **Role-based operational views** that filter processes by user role
- **Auto-generated process diagrams** (flowcharts, swimlanes, process maps)
- **Secure client sharing** via read-only links
- **Version control and archiving** for historical reference
- **Built-in project tracking** for the implementation process itself

### 1.4 Target Users

| User Type | Role | Primary Use |
|-----------|------|-------------|
| Solution ERP Consultants | Admin/Creator | Build and manage client manuals |
| Client Project Managers | Collaborator | Review and validate operational design |
| Client Department Heads | Viewer | Understand their team's processes |
| End Users | Viewer | Learn how to perform their daily tasks |
| Auditors/Compliance | Viewer | Verify process documentation |

### 1.5 Success Criteria

- [x] All frontend pages built and deployed (14 pages)
- [x] Supabase database fully configured with 19 tables
- [x] Authentication system implemented
- [x] RLS policies active across all tables
- [x] GitHub repository created and maintained
- [x] Vercel deployment configured and live
- [ ] At least 5 pilot clients successfully onboarded
- [ ] Average manual build time reduced from weeks to days
- [ ] Client satisfaction score > 4.5/5 on manual usability
- [ ] 100% of DNA ERP modules documented in the library
- [ ] Process diagrams generated without manual drawing
- [ ] Secure sharing links functional and access-controlled
- [ ] Version history accessible for all manuals

---

## 2. Scope of Work

### 2.1 Core Features (In Scope)

#### Feature 1: Client-Specific Operation Manual Generation
- Create a new manual for each client with metadata (client name, industry, go-live date, version)
- Configure manual settings (modules included, departments, roles)
- Duplicate/edit existing manuals as templates
- Manual dashboard with status, progress, and last-modified dates
- Manual templates for common industry verticals

#### Feature 2: Transaction and Use Case Selection Logic (Guided Wizard)
- Step-by-step wizard: Modules > Transactions > Use Cases
- Visual card-based interface for browsing and selecting items
- Search and filter across all modules, transactions, and use cases
- Recommended selections based on industry/company size
- Dependency warnings (e.g., "This transaction requires X to be selected first")
- Progress indicator showing selection completeness
- Ability to save wizard progress and resume later

#### Feature 3: Approval Gateway Configuration
- Toggle approval requirement per use case
- Configure single or multi-level approval chains
- Define approver roles per approval step
- Set approval conditions (amount thresholds, department-specific)
- Visual approval flow builder
- Override default approvals at client level

#### Feature 4: Role-Based Operational View
- Pre-defined role templates (Accountant, Warehouse Manager, Sales Rep, etc.)
- Custom role creation per client
- Assign transactions/use cases to roles
- Filter manual view by role to show only relevant processes
- Role responsibility matrix (RACI-style)
- Compare views across multiple roles

#### Feature 5: Roadmap/Diagram Generation
- Auto-generate process flowcharts from selected use cases
- Swimlane diagrams showing cross-departmental flows
- Process maps with decision points and approval gates
- Dependency graphs showing transaction relationships
- Export diagrams as PNG/SVG
- Interactive diagrams with clickable nodes linking to use case details

#### Feature 6: Client Manual Sharing
- Generate secure, time-limited read-only sharing links
- Password-protected links option
- View-only client portal with clean, print-friendly layout
- Disable/revoke sharing links
- View analytics (who accessed, when, for how long)
- Branded client view with client logo

#### Feature 7: Admin Archive and Version Control
- Automatic version snapshots on significant changes
- Manual version tagging (e.g., "v1.0 — Pre Go-Live")
- Diff view between versions
- Archive completed projects
- Restore from archived state
- Change log per manual with author attribution

#### Feature 8: Project Plan Tracking
- Built-in project plan view (this plan rendered in the app)
- Phase-based progress tracking
- Task assignment and due dates
- Status dashboard for implementation projects
- Milestone tracking

#### Feature 9: Change Log, Bugs/Issues Tracking
- In-app change log for each manual
- Bug reporting and tracking per project
- Issue priority and status management
- Integration with external tools (future)
- Audit trail for all changes

### 2.2 Data Model (Master Library Content)

The master library must document the following for the DNA ERP system:

| Level | Description | Example |
|-------|-------------|---------|
| Module | Major functional area of the ERP | Finance, Inventory, Sales, Purchasing |
| Transaction | Specific ERP transaction/screen | Goods Receipt PO, A/P Invoice, Sales Order |
| Use Case | Business scenario where transaction is used | "Receiving goods from a vendor against a purchase order" |

Each use case documents:
1. What the use case is (description)
2. Why it is used (business purpose)
3. When it should be used (trigger conditions)
4. Who normally uses it (typical roles)
5. What transaction it affects (ERP screen/code)
6. What document/output it generates (printout, record, notification)
7. What module it belongs to (parent module)
8. Related transactions before and after it (process flow)
9. Whether approval is usually required (yes/no + default approver)
10. Best-practice operational notes (tips, warnings, common mistakes)

### 2.3 Deliverables

| Deliverable | Format | Phase | Status |
|-------------|--------|-------|--------|
| Project Plan (this document) | Markdown | 0 | ✅ Complete |
| Brand Implementation Guide | Markdown | 0 | ✅ Complete |
| Technical Architecture Document | Markdown | 1 | ✅ Complete |
| UI/UX Design System | Figma + Code | 1 | ✅ Complete |
| Supabase Database Schema | SQL Migrations | 1 | ✅ Complete |
| Authentication System | Code | 1 | ✅ Complete |
| Master Data Library | Database + UI | 2 | ✅ Complete |
| Client Manual Builder Wizard | Code | 3 | ✅ Complete |
| Approval Gateway System | Code | 4 | ✅ Complete |
| Role Configuration System | Code | 4 | ✅ Complete |
| Diagram Generation Engine | Code | 5 | ✅ Complete |
| Client Sharing Portal | Code | 6 | ✅ Complete |
| Admin Archive System | Code | 7 | ✅ Complete |
| Test Suite | Automated Tests | 8 | ⏳ Pending |
| Production Deployment | Live App | 9 | ✅ Deployed (Vercel) |
| User Documentation | Markdown/PDF | 9 | ✅ Complete (README) |

---

## 3. Current Development Phase

### Stage 3: Production Deployed — GitHub & Vercel Live

**Status:** ✅ Complete
**Started:** 2026-05-02
**Completed:** 2026-05-04
**Deployed URL:** (via Vercel dashboard)
**GitHub Repo:** https://github.com/Akhader63/dna-ops-manual

This stage encompasses all production deployment activities: GitHub repository creation, Vercel project configuration, environment variable setup, and successful build/deployment. The app is now live and fully connected to the Supabase backend.

#### Stage 3 Checklist

| # | Task | Status |
|---|------|--------|
| 3.1 | Create GitHub repository (private) | ✅ Complete |
| 3.2 | Push all 95 source files to GitHub | ✅ Complete |
| 3.3 | Configure GitHub repository settings | ✅ Complete |
| 3.4 | Create Vercel project and link to GitHub | ✅ Complete |
| 3.5 | Configure Vercel build settings (Vite preset) | ✅ Complete |
| 3.6 | Add environment variables to Vercel | ✅ Complete |
| 3.7 | Fix TypeScript build errors for Vercel | ✅ Complete |
| 3.8 | Successful build and deploy | ✅ Complete |
| 3.9 | Verify app loads and connects to Supabase | ✅ Complete |
| 3.10 | Update project documentation | ✅ Complete |

---

## 4. Completed Items

### 4.1 Architecture & Planning Phase

| Date | Item | Description |
|------|------|-------------|
| 2025-01-15 | Brand identity analysis | Extracted all colors, typography, layout principles, and voice guidelines from the DNA ERP brand website |
| 2025-01-15 | Core application concept | Defined the app structure: Modules > Transactions > Use Cases > Detail Panel with 10 data points |
| 2025-01-15 | Feature inventory | Documented all 9 key features across 9 development phases |
| 2025-01-15 | Project plan creation | Created this comprehensive living project plan document |
| 2025-01-15 | User persona definition | Identified 5 user types: Consultants, PMs, Dept Heads, End Users, Auditors |
| 2025-01-15 | Success criteria defined | Established 8 measurable success criteria |

### 4.2 Frontend Build Phase (Phase 1)

| Date | Item | Description |
|------|------|-------------|
| 2026-05-02 | Project initialization | React 19 + Vite + Tailwind CSS + shadcn/ui scaffold with 40+ components |
| 2026-05-02 | Design system created | 14-page design system (design.md + per-page designs) with DNA brand colors |
| 2026-05-02 | Dashboard + Shared infra | Dark sidebar, top header, 14 routes, HashRouter, Framer Motion animations |
| 2026-05-02 | All 14 pages implemented | Module Library, Transaction Detail, Use Case Detail, Client Archive, Manual Builder (8-step wizard), Approval Gateways, Role Setup, Roadmap Generator, Manual Preview, Shared Manual, Project Tracker, Issues Tracker, Settings |
| 2026-05-02 | Production build | Successful Vite build, deployed to https://wwetlpcvktix4.kimi.page |

### 4.3 Supabase Setup Phase (Phase 1.5)

| Date | Item | Description |
|------|------|-------------|
| 2026-05-02 | Supabase setup guide | 3,493-line comprehensive guide with 14 parts, troubleshooting, security |
| 2026-05-02 | SQL migration file | 1,524-line migration: 19 tables, 6 ENUMs, 78 indexes, 76 RLS policies, 27 triggers, 9 functions, 3 views, seed data |
| 2026-05-02 | TypeScript database types | Complete types for all 19 tables, JSONB subtypes, Insert/Update types |
| 2026-05-02 | Supabase client config | Singleton client with auth settings, connection health check, typed queries |
| 2026-05-02 | React hooks | useAuth (state machine), useData (generic CRUD + 10 specialized hooks), useSupabase |
| 2026-05-02 | Environment template | .env.local.example with all required variables and documentation |
| 2026-05-02 | Migration execution | Successfully created all 19 tables, 78 indexes, enabled RLS, seeded data via Management API |
| 2026-05-02 | Auth configuration | Configured email auth, site URL, redirect URLs, disabled email confirmations for dev |
| 2026-05-02 | RLS policies | 81 policies across 19 tables for authenticated and anon access |
| 2026-05-02 | Auth trigger | Created handle_new_user() function + trigger on auth.users for automatic profile creation |
| 2026-05-02 | Demo user creation | Created test user via admin API, verified trigger, tested JWT authentication |
| 2026-05-02 | Frontend data connection | Connected 6 pages to live Supabase data (Dashboard, Clients, ModuleLibrary, TransactionDetail, UseCaseDetail, Settings) |

### 4.4 Remaining Pages Build (Phase 2)

| Date | Item | Description |
|------|------|-------------|
| 2026-05-04 | IssuesTracker + ProjectTracker | Built with data tables, filters, CRUD, detail drawers, timeline/board/list views |
| 2026-05-04 | ApprovalGateways + RoleSetup | Built with approval flow diagrams, role cards, permission matrices, responsibility tabs |
| 2026-05-04 | ManualPreview + SharedManual | Built with TOC navigation, cover pages, scroll-spy, print optimization |
| 2026-05-04 | ManualBuilder (8-step wizard) | Complete wizard: Client/Modules > Transactions > Use Cases > Approvals > Roles > Responsibilities > Review > Generate |
| 2026-05-04 | RoadmapGenerator | Interactive canvas with HTML/CSS/SVG nodes, zoom/pan, role filtering, export modal |

### 4.5 Production Deployment (Phase 3)

| Date | Item | Description |
|------|------|-------------|
| 2026-05-04 | GitHub repository created | Private repo `dna-ops-manual` under Akhader63 |
| 2026-05-04 | Source code pushed | All 95 files committed with full history |
| 2026-05-04 | .env removed from tracking | Security fix: credentials no longer in git |
| 2026-05-04 | Vercel project configured | Vite preset, correct build/output settings |
| 2026-05-04 | Environment variables set | VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY added |
| 2026-05-04 | TypeScript errors fixed | Removed unused variables/imports across 7 files |
| 2026-05-04 | Successful deployment | App built and deployed to Vercel |

---

## 5. Pending Items

### 5.1 Testing & Optimization

| # | Task | Priority | Status |
|---|------|----------|--------|
| 8.1 | Write unit tests for utility functions | High | ⏳ Pending |
| 8.2 | Write integration tests for data operations | High | ⏳ Pending |
| 8.3 | Perform cross-browser testing (Chrome, Firefox, Safari) | High | ⏳ Pending |
| 8.4 | Test responsive design on mobile/tablet | High | ⏳ Pending |
| 8.5 | Performance audit (Lighthouse score > 90) | High | ⏳ Pending |
| 8.6 | Accessibility audit (WCAG 2.1 AA) | High | ⏳ Pending |
| 8.7 | Load testing with realistic data volumes | Medium | ⏳ Pending |
| 8.8 | Security audit and penetration testing | High | ⏳ Pending |
| 8.9 | Optimize bundle size and code splitting | Medium | ⏳ Pending |
| 8.10 | Fix all critical and high-priority bugs | High | ⏳ Pending |

### 5.2 Pilot Client Onboarding

| # | Task | Priority | Status |
|---|------|----------|--------|
| 9.1 | Create production runbook | High | ⏳ Pending |
| 9.2 | Back up seed data and initial state | High | ⏳ Pending |
| 9.3 | Smoke test production deployment | High | ⏳ Pending |
| 9.4 | Train Solution ERP consultants | Medium | ⏳ Pending |
| 9.5 | Onboard pilot clients | High | ⏳ Pending |

---

## 6. Latest Updates

| Date | Version | Author | Description |
|------|---------|--------|-------------|
| 2026-05-04 | 2.0.5 | Codex | **Remaining Dashboard and Module Library Dummy Data Removed** - Removed fake dashboard trend/activity labels, removed hardcoded Module Library transaction counts, cleared live Supabase module/transaction/use-case seed rows, and verified production build. |
| 2026-05-04 | 2.0.4 | Codex | **Dummy Data Removed** - Removed hardcoded local sample/demo data from app pages, cleared live Supabase dummy client/workflow/project/demo-account rows, preserved ERP master library records, verified production build, and confirmed local dev server responds. |
| 2026-05-04 | 2.0.3 | Codex | **Brand Guidelines Source Confirmed** - Set `https://same-jlt3a7nn4lo-latest.netlify.app/` as the authoritative source for all DNA branding, visual design, UI styling, typography, color, imagery, iconography, accessibility, and motion decisions. |
| 2026-05-04 | 2.0.2 | Codex | **Local Development Baseline Established** - Cloned the GitHub project locally, installed dependencies, generated `package-lock.json`, verified production build, started Vite dev server at `http://127.0.0.1:5173/`, and recorded current lint backlog. |
| 2026-05-04 | 2.0.1 | Codex | **Supabase Management API Token Updated** - Replaced the stored Management API token after project owner provided a fresh token for future authorized Supabase administrative operations. |
| 2026-05-04 | 2.0.0 | System | **PRODUCTION DEPLOYED** — GitHub repository created, all 95 files pushed, Vercel deployment successful with live Supabase connection. App is fully operational. |
| 2026-05-04 | 1.9.0 | System | **Remaining 8 Pages Built** — IssuesTracker, ProjectTracker, ApprovalGateways, RoleSetup, ManualPreview, SharedManual, ManualBuilder wizard, RoadmapGenerator all implemented with full Supabase data integration. |
| 2026-05-04 | 1.8.0 | System | **TypeScript Build Fixed** — Removed all unused variables/imports (SheetDescription, handleStatusChange, nodeHeight, Client, SkeletonRow, Database, update) to satisfy Vercel's strict TypeScript checks. |
| 2026-05-02 | 1.7.0 | System | **Frontend Data Connection** — Connected Dashboard, Clients, ModuleLibrary, TransactionDetail, UseCaseDetail, and Settings pages to live Supabase data using useData hooks and dataService. |
| 2026-05-02 | 1.6.0 | System | **Authentication Configured** — Email auth enabled, site URL set to localhost + deployed domain, redirect URLs configured, email confirmations disabled for dev, handle_new_user trigger created and tested. |
| 2026-05-02 | 1.5.0 | System | **RLS Policies Verified** — 81 policies across 19 tables. Granted SELECT permissions to authenticated and anon roles. All tables have proper access control. |
| 2026-05-02 | 1.4.0 | System | **Database Migration Executed** — Created 19 tables, 78 indexes, enabled RLS on all tables, inserted 79 seed data rows via Management API in 5 batches. |
| 2026-05-02 | 1.3.0 | System | **Supabase Project Created** — Project `ocgqvncgcbbdnpsuxona` initialized. All credentials stored securely. Management API token acquired. |
| 2026-05-02 | 1.2.0 | System | **Supabase Setup Package Complete** — Setup guide (3,493 lines), SQL migration (1,524 lines), TypeScript types, client config, React hooks, env template. |
| 2026-05-02 | 1.1.0 | System | **Frontend Build Complete** — All 15 pages built with React 19 + Vite + Tailwind + shadcn/ui. DNA brand applied. Deployed to production. |
| 2025-01-15 | 1.0.0 | System | Initial creation of the living project plan document with all 22 sections, brand analysis, feature inventory, and phase planning |

---

## 7. Change Log

> This section tracks all scope changes, requirement modifications, and significant decisions that alter the project direction.

| Date | Version | Change Type | Description | Rationale | Impact |
|------|---------|-------------|-------------|-----------|--------|
| 2026-05-04 | 2.0.0 | Decision | Switched from static hosting to Vercel for production deployment | Vercel offers automatic redeploy on git push, preview deployments, and better DX | High |
| 2026-05-04 | 1.9.0 | Modification | Used direct file writing instead of git branches for parallel page building | Git octopus merge failed catastrophically due to shared file conflicts | Medium |
| 2026-05-02 | 1.5.0 | Decision | Used Management API with Personal Access Token for SQL execution | Direct PostgreSQL connections blocked by firewall; REST API cannot execute CREATE TABLE | High |
| 2026-05-02 | 1.4.0 | Decision | Split 627-line migration into 5 batches for Management API execution | Single HTTP request too large for full migration; batch execution required | Medium |
| 2026-05-02 | 1.1.0 | Decision | Switched from Next.js to React 19 + Vite | Static hosting requirements; Next.js SSR not compatible with static deployment | High |
| 2026-05-02 | 1.1.0 | Decision | Used HashRouter instead of BrowserRouter | HashRouter works with static file hosting (no server-side routing needed) | Medium |
| 2025-01-15 | 1.0.0 | Decision | Used Supabase instead of custom backend | Supabase provides auth, database, real-time, and storage in one platform | High |

---

## 8. Bugs Noted

| ID | Date | Description | Severity | Status | Reporter | Assigned |
|----|------|-------------|----------|--------|----------|----------|
| BUG-001 | 2026-05-04 | TypeScript unused variable errors blocked Vercel build | Medium | Fixed | System | System |
| BUG-002 | 2026-05-04 | Git bundle extraction failed without empty subfolder | Low | Fixed | System | System |
| BUG-003 | 2026-05-02 | Direct PostgreSQL connection blocked by Supabase firewall | Medium | Worked Around | System | System |
| BUG-004 | 2026-05-02 | Single SQL migration too large for Management API | Medium | Fixed | System | System |
| BUG-005 | 2026-05-02 | Supabase auto-created default RLS policies conflicted with custom policies | Low | Fixed | System | System |
| BUG-006 | 2026-05-02 | Authenticated REST API returned 403 after auth setup | Medium | Fixed | System | System |
| BUG-007 | 2026-05-02 | Git octopus merge failed due to conflicting shared files | High | Worked Around | System | System |

---

## 9. Known Issues

| ID | Date | Description | Category | Workaround | Planned Resolution |
|----|------|-------------|----------|------------|-------------------|
| KI-001 | 2026-05-04 | No automated tests (unit/integration/E2E) | Technical Debt | Manual testing only | Phase 8 — Add Jest + React Testing Library + Playwright |
| KI-002 | 2026-05-04 | Bundle size not optimized (no code splitting) | Performance | App loads all code at once | Phase 8 — Add React.lazy() + dynamic imports |
| KI-003 | 2026-05-04 | No PWA/offline support | Compatibility | Requires internet connection | Phase 8 — Add service worker + Workbox |
| KI-004 | 2026-05-04 | No error boundaries for crash recovery | Technical Debt | Page refresh on crash | Phase 8 — Add React Error Boundaries |
| KI-005 | 2026-05-04 | Accessibility not formally audited | Design | Manual keyboard testing only | Phase 8 — WCAG 2.1 AA audit |
| KI-006 | 2026-05-04 | No rate limiting on public sharing links | Security | RLS policies provide basic protection | Phase 9 — Add API rate limiting |
| KI-007 | 2026-05-04 | Client logo upload not implemented | Feature | Text-only branding | Phase 6 — Add Supabase Storage integration |
| KI-008 | 2026-05-04 | No email notification system | Feature | Manual communication only | Phase 9 — Add email integration (Resend/SendGrid) |
| KI-009 | 2026-05-04 | ESLint currently reports 97 errors, mainly React fast-refresh/component purity rules and explicit `any` usage in data hooks/services | Technical Debt | Production build passes; lint is tracked separately before strict CI enforcement | Phase 8 - Resolve lint backlog and add CI checks |
| KI-010 | 2026-05-04 | Stored Supabase Management API token currently returns 401 Unauthorized; direct PostgreSQL connection works with the stored database password | Access | Use direct PostgreSQL for authorized database operations | Replace with a fresh Management API token if Management API migrations are needed |

---

## 10. Tasks on Hold

| ID | Date | Task | Reason for Hold | Expected Resume Date |
|----|------|------|-----------------|---------------------|
| HOLD-001 | 2026-05-02 | Local file installation | User requested cloud-only approach | N/A — superseded by GitHub/Vercel |
| HOLD-002 | 2026-05-02 | Supabase CLI local development | Sandbox cannot run Docker | N/A — using Management API instead |
| HOLD-003 | 2026-05-02 | Next.js App Router migration | Switched to React + Vite for static hosting | N/A — React 19 + Vite is production-ready |

---

## 11. Future Enhancements

| Priority | Feature | Description | Est. Effort | Target Version |
|----------|---------|-------------|-------------|----------------|
| High | AI-Powered Recommendations | Use AI to recommend which modules/transactions a client needs based on their industry, size, and requirements | 2-3 weeks | v2.0 |
| High | PDF/Word Export | Export complete client manuals as professionally formatted PDF or Word documents with diagrams | 1-2 weeks | v1.5 |
| High | Multi-Language Support | Support for Bahasa Indonesia and other languages for international clients | 2-3 weeks | v2.0 |
| Medium | ERP Integration | Direct integration with DNA ERP to pull actual transaction data and validate configurations | 3-4 weeks | v2.5 |
| Medium | Advanced Analytics | Dashboard showing manual completion rates, most-used transactions, process bottlenecks | 1-2 weeks | v1.5 |
| Medium | Template Marketplace | Pre-built manual templates for specific industries (Manufacturing, Retail, Distribution) | 2 weeks | v1.5 |
| Medium | Commenting & Collaboration | In-app commenting on use cases, @mentions, approval workflows for manual changes | 2 weeks | v2.0 |
| Medium | Email Notifications | Automated emails for approvals, manual updates, link expirations | 1 week | v1.5 |
| Low | Mobile App | Native mobile app for accessing manuals on the go | 4-6 weeks | v3.0 |
| Low | Slack/Teams Integration | Push notifications and manual access via messaging platforms | 1-2 weeks | v2.5 |
| Low | Custom Branding | Allow clients to apply their own brand colors and logos to shared manuals | 1 week | v2.0 |
| Low | Offline Mode | PWA support for offline access to downloaded manuals | 2-3 weeks | v3.0 |

---

## 12. Optional Features

| Feature | Description | Value | Complexity | Decision |
|---------|-------------|-------|------------|----------|
| Dark Mode | Toggle between light and dark theme | Medium | Low | Consider for v1.5 |
| Keyboard Shortcuts | Power-user keyboard navigation | Low | Low | Consider for v2.0 |
| Bulk Import/Export | Import modules/use cases from CSV | High | Medium | Consider for v1.5 |
| Drag & Drop Reordering | Reorder use cases within manual via drag-and-drop | Medium | Low | Consider for v1.0 |
| Custom Fields | Allow adding custom fields to use cases per client | Medium | Medium | Consider for v2.0 |
| Video Embedding | Embed tutorial videos in use case details | Medium | Low | Consider for v1.5 |
| Print Styling | Optimized print CSS for physical copies | Medium | Low | Consider for v1.0 |
| Copy to Clipboard | One-click copy of use case details | Low | Low | Include if time permits |
| Tour/Onboarding | Interactive product tour for first-time users | Medium | Medium | Consider for v1.5 |
| Real-time Collaboration | Multiple users editing simultaneously | High | High | v3.0 only |

---

## 13. Database Structure Decisions

### 13.1 Technology Choice

**Decision:** Use **Supabase** (PostgreSQL) as the primary database.

**Rationale:**
- Provides real-time subscriptions for live collaboration features
- Built-in authentication and row-level security
- PostgreSQL offers robust relational data integrity
- Free tier suitable for initial development and small production loads
- Easy migration path to self-hosted if needed
- RESTful and GraphQL API auto-generated

### 13.2 Core Tables (As Deployed)

| Table | Purpose | Records |
|-------|---------|---------|
| `modules` | DNA ERP modules | 0 production records after dummy cleanup |
| `transactions` | Module-level transactions | 0 production records after dummy cleanup |
| `use_cases` | Transaction use cases with documentation | 0 production records after dummy cleanup |
| `clients` | Client organizations | 0 production records after dummy cleanup |
| `user_accounts` | Consultant user accounts | 0 production records after dummy cleanup; auto-created via trigger for real users |
| `client_manuals` | Generated operation manuals | 0 production records after dummy cleanup |
| `manual_selections` | Wizard step selections | 0 production records after dummy cleanup |
| `approval_gateways` | Approval workflow rules | 0 production records after dummy cleanup |
| `roles` | Client role definitions | 0 production records after dummy cleanup |
| `role_responsibilities` | Role-to-module mappings | 0 production records after dummy cleanup |
| `roadmaps` | Generated roadmap metadata | 0 production records after dummy cleanup |
| `roadmap_nodes` | Process flow nodes | 0 production records after dummy cleanup |
| `roadmap_edges` | Process flow connections | 0 production records after dummy cleanup |
| `shared_links` | Client shareable links | 0 production records after dummy cleanup |
| `change_logs` | Audit trail | 0 production records after dummy cleanup |
| `bugs_issues` | Issue/bug tracking | 0 production records after dummy cleanup |
| `project_plan` | Implementation milestones | 0 production records after dummy cleanup |
| `optional_features` | Feature flags | 0 production records after dummy cleanup |
| `tasks_on_hold` | Deferred tasks | 0 production records after dummy cleanup |

### 13.3 Key Indexing Strategy

| Table | Column(s) | Index Type | Purpose |
|-------|-----------|------------|---------|
| transactions | module_id | B-tree | Fast lookup by module |
| use_cases | transaction_id | B-tree | Fast lookup by transaction |
| manual_selections | manual_id, use_case_id | Composite | Unique constraint + fast lookup |
| approval_gateways | manual_id, use_case_id | Composite | Fast approval lookup |
| shared_links | token | Hash | Fast token validation |

### 13.4 Row Level Security (RLS)

All 19 tables have RLS enabled with 81 policies:

- **Admin users:** Full access to all rows
- **Consultants:** Full access to manuals they created or are assigned to; read access to master library
- **Client users:** Read access only to manuals shared with them via active sharing links
- **Anonymous users:** No access (except via sharing link token)

---

## 14. UI/UX Decisions

### 14.1 Design Philosophy

**Decision:** Follow a "Clean Enterprise" aesthetic — professional, minimal, content-focused.

**Rationale:** The app is a business tool used by professionals. The design should feel premium but not distracting. Content (the operational manuals) is the hero.

### 14.1.0 No Dummy Data Rule

**Decision:** The application must not display hardcoded dummy, sample, demo, or mock business records in local, preview, or production environments. Empty database tables should render empty states and guide users to create real records.

**Implementation Rule:** Any future seed data must be explicitly requested, clearly marked as seed/test-only, and removed or isolated before production use. Live Supabase client/workflow/project/demo-account tables were cleared on 2026-05-04; ERP master-library records were preserved.

### 14.1.1 Brand Guidelines Source of Truth

**Decision:** All design elements, visual styling, and branded UI decisions must be based on the DNA Brand Guidelines located at `https://same-jlt3a7nn4lo-latest.netlify.app/`.

**Scope:** This source governs logo usage, color palette, typography, chart styling, imagery, photography, patterns, voice, applications, iconography, illustration, grid system, accessibility, motion, co-branding, and all future design updates.

**Implementation Rule:** Before changing any UI, visual asset, layout pattern, chart, icon, typography, color, motion, or branded content, review and apply the relevant guidance from the branding file. The Project Plan should be updated whenever a design decision depends on or extends these brand rules.

### 14.2 Color Application (DNA Brand)

| Element | Color | Hex |
|---------|-------|-----|
| App background | DNA Pampas | #F8F7F3 |
| Sidebar | DNA Black | #000000 |
| Accent/CTA | DNA Pomegranate | #F3350C |
| Primary text | Black | #000000 |
| Secondary text | Tundora | #434343 |
| Muted text | Silver | #C7C7C7 |
| Border/divider | Alto | #DDDDDD |
| Card background | White | #FFFFFF |
| Success | Green | #10B981 |
| Warning | Amber | #F59E0B |
| Error | Red | #EF4444 |

### 14.3 Component Design Principles

- **Cards:** White background, subtle shadow, 12px radius, 1px Alto border
- **Buttons:** Primary (Pomegranate), Secondary (white with border), Ghost (text only)
- **Inputs:** 1px Alto border, 8px radius, focus with Pomegranate border
- **Modals:** Centered, white background, overlay at 50% black
- **Navigation:** Fixed sidebar (desktop), collapsible (tablet), hamburger (mobile)

### 14.4 Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 640px | Single column, stacked cards, hamburger menu |
| Tablet | 640px — 1024px | Two columns, collapsible sidebar |
| Desktop | 1024px — 1440px | Full layout, fixed sidebar |
| Wide | > 1440px | Centered content with max-width |

### 14.5 Key Interaction Patterns

- **Selection Wizard:** Horizontal step indicator, content center, nav buttons bottom
- **Card Selection:** Checkbox corner; selected cards get Pomegranate border
- **Manual View:** Left sidebar module tree, main area use case detail
- **Diagram View:** Full-width canvas with zoom/pan, legend bottom
- **Sharing:** One-click copy link with toast confirmation

---

## 15. Technical Architecture Decisions

### 15.1 Framework: React 19 + Vite (NOT Next.js)

**Decision:** Use React 19 with Vite, NOT Next.js.

**Rationale:**
- Static hosting requirement (Vercel static sites, GitHub Pages, S3)
- Next.js App Router requires server-side rendering incompatible with static export
- HashRouter works seamlessly with static file hosting
- Vite provides faster build times and simpler configuration
- Client-side only = no API routes needed (Supabase handles backend)

### 15.2 Language: TypeScript

**Decision:** Use TypeScript throughout the entire codebase.

**Rationale:**
- Type safety reduces runtime errors
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring
- Industry standard for enterprise applications

### 15.3 Styling: Tailwind CSS + shadcn/ui

**Decision:** Use Tailwind CSS v3.4.19 with shadcn/ui as the component foundation.

**Rationale:**
- Utility-first approach enables rapid UI development
- shadcn/ui provides accessible, well-designed base components
- No runtime CSS overhead (compiled at build)
- Easy to customize and extend
- Pre-installed 40+ components in the project

### 15.4 Database: Supabase

**Decision:** Use Supabase as the backend-as-a-service.

**Rationale:**
- PostgreSQL with real-time subscriptions
- Built-in authentication with multiple providers
- Row-level security for fine-grained access control
- Auto-generated REST and GraphQL APIs
- Storage for file uploads
- Edge functions for serverless compute

### 15.5 State Management: React useState + Custom Hooks

**Decision:** Use React useState for local state and custom hooks for data fetching.

**Rationale:**
- useData hook provides generic CRUD with loading/error states
- useAuth hook manages authentication state machine
- No external state library needed for current complexity
- Simpler than Redux/Zustand for this app's scope

### 15.6 Diagram Library: HTML/CSS/SVG (NOT React Flow)

**Decision:** Use HTML/CSS positioning + SVG for the roadmap diagram, NOT React Flow or canvas libraries.

**Rationale:**
- Better performance with fewer dependencies
- Easier styling with Tailwind CSS
- Simpler code maintenance
- Better responsive behavior
- No heavy library to load/bundle

### 15.7 Form Handling: React useState

**Decision:** Use React useState for form handling (no form library needed).

**Rationale:**
- Current forms are relatively simple
- No complex validation requirements
- Reduces bundle size
- Sufficient for wizard step forms

### 15.8 Additional Libraries

| Library | Purpose | Version |
|---------|---------|---------|
| framer-motion | Animations and page transitions | Latest |
| lucide-react | Icon library | Latest |
| recharts | Charts and data visualization | Latest |
| sonner | Toast notifications | Latest |
| date-fns | Date formatting | Latest |
| @supabase/supabase-js | Supabase client | Latest |

### 15.9 Project Structure

```
dna-ops-manual/
  src/
    components/
      ui/           # 40+ shadcn/ui components
      Navbar.tsx    # Sidebar navigation
      TopHeader.tsx # Top bar with search/notifications
      Footer.tsx    # Page footer
      Layout.tsx    # Page layout wrapper
    pages/
      Dashboard.tsx           # Command center
      Clients.tsx             # Client archive
      ModuleLibrary.tsx       # ERP module browser
      TransactionDetail.tsx   # Transaction explorer
      UseCaseDetail.tsx       # Use case documentation
      ManualBuilder.tsx       # 8-step wizard
      ApprovalGateways.tsx    # Approval configuration
      RoleSetup.tsx           # Role manager
      RoadmapGenerator.tsx    # Interactive process diagram
      ManualPreview.tsx       # Internal manual preview
      SharedManual.tsx        # Client-facing share view
      ProjectTracker.tsx      # Milestone tracking
      IssuesTracker.tsx       # Bug/issue tracking
      Settings.tsx            # Admin panels
    hooks/
      useData.ts    # Generic Supabase CRUD hooks
      useAuth.ts    # Authentication hooks
    services/
      dataService.ts # Typed data operations
    types/
      database.ts   # TypeScript types for all 19 tables
    lib/
      supabase.ts   # Supabase client configuration
      utils.ts      # Utility functions
  index.html        # HTML entry
  package.json      # Dependencies
  vite.config.ts    # Vite configuration
  tailwind.config.js # Tailwind theme + DNA design tokens
  tsconfig.json     # TypeScript config
  .env              # Environment variables (NOT in git)
```

---

## 16. Deployment Architecture

### 16.1 GitHub Repository

| Property | Value |
|----------|-------|
| **URL** | https://github.com/Akhader63/dna-ops-manual |
| **Owner** | Akhader63 |
| **Visibility** | Private |
| **Default Branch** | main |
| **Total Files** | 95 |
| **Commits** | 2 (initial + fixes) |

**How to Connect:**
1. Clone: `git clone https://github.com/Akhader63/dna-ops-manual.git`
2. Or download ZIP from GitHub
3. Run `npm install`
4. Create `.env` file with Supabase credentials
5. Run `npm run dev`

### 16.2 Vercel Deployment

| Property | Value |
|----------|-------|
| **Platform** | Vercel (vercel.com) |
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Root Directory** | `./` (default, no change needed) |
| **Install Command** | `npm install` (default) |

**Environment Variables in Vercel:**

| Variable | Value |
|----------|-------|
| `VITE_SUPABASE_URL` | `https://ocgqvncgcbbdnpsuxona.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jZ3F2bmNnY2JiZG5wc3V4b25hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3MjcxNTMsImV4cCI6MjA5MzMwMzE1M30.o0tA40y52m1CwygY7LTYfBhZMeYH1USLtjbPhf07HXY` |

**How to Update Deployment:**
1. Push changes to GitHub `main` branch
2. Vercel auto-detects and starts new build
3. Wait ~60 seconds for build + deploy
4. New version is live

### 16.3 Supabase Backend

| Property | Value |
|----------|-------|
| **Project URL** | https://ocgqvncgcbbdnpsuxona.supabase.co |
| **Dashboard** | https://app.supabase.com/project/ocgqvncgcbbdnpsuxona |
| **Region** | Auto-selected during creation |
| **Database** | PostgreSQL 15 |
| **Auth** | Email/Password enabled |
| **RLS** | Enabled on all 19 tables |

**Post-Deployment Supabase Config:**

After deploying to Vercel, update Supabase Auth settings:

1. Go to Supabase Dashboard → Authentication → URL Configuration
2. **Site URL**: `https://your-app.vercel.app`
3. **Redirect URLs**: Add `https://your-app.vercel.app/**`

### 16.4 Environments

| Environment | URL | Purpose |
|-------------|-----|---------|
| Development | localhost:5173 | Local development (`npm run dev`) |
| Preview | kimi.page | Sandbox preview deployments |
| Production | vercel.app | Live production app (auto-deploy from GitHub) |

### 16.5 CI/CD Pipeline (Future)

**Recommended GitHub Actions workflow:**

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: vercel/action-deploy@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## 17. Quick Reference for Next AI Agent

### How to Continue Development

1. **Clone the repo:**
   ```bash
   git clone https://github.com/Akhader63/dna-ops-manual.git
   cd dna-ops-manual
   npm install
   ```

2. **Set up environment:**
   ```bash
   cp .env.example .env.local  # Or create .env with credentials
   ```

3. **Run dev server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

### Key Files to Know

| File | Purpose |
|------|---------|
| `src/App.tsx` | All routes defined here |
| `src/lib/supabase.ts` | Supabase client singleton |
| `src/hooks/useData.ts` | Generic CRUD hook for any table |
| `src/services/dataService.ts` | Typed data operations |
| `src/types/database.ts` | TypeScript types for all tables |
| `tailwind.config.js` | DNA brand colors and design tokens |
| `.env` | Environment variables (not in git) |

### How to Add a New Page

1. Create `src/pages/NewPage.tsx`
2. Export default component
3. Add route in `src/App.tsx`
4. Add nav link in `src/components/Navbar.tsx`

### How to Connect a Page to Supabase

```typescript
import { useData, useClients } from '@/hooks/useData';

// Option 1: Generic hook
const { data, isLoading, insert, update, remove } = useData('table_name');

// Option 2: Specialized hook
const { data: clients, isLoading } = useClients();
```

### How to Deploy Updates

1. Make changes locally
2. Test with `npm run build`
3. Commit and push to GitHub
4. Vercel auto-deploys

---

## 18. Contact & Support

| Role | Contact |
|------|---------|
| **Project Owner** | Abdullah Khadim (Solution ERP) |
| **GitHub** | https://github.com/Akhader63 |
| **Repository** | https://github.com/Akhader63/dna-ops-manual |
| **Supabase Dashboard** | https://app.supabase.com/project/ocgqvncgcbbdnpsuxona |
| **Live Preview** | https://wwetlpcvktix4.kimi.page |

---

**Built with care by Solution ERP Consultants**

