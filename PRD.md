# Product Requirements Document
## Personal Portfolio Website + Admin Dashboard

**Version:** 1.0  
**Date:** June 2026  
**Author:** TBD  
**Status:** Draft

---

## 1. Overview

A personal portfolio website for a UI/UX and Graphic Designer, built with a custom Swiss Grid-inspired design system. The product consists of two parts: a public-facing portfolio site for visitors, and a private admin dashboard for the owner to manage all content without touching code.

---

## 2. Goals

- Showcase design work and personal brand to potential clients and employers
- Enable the owner to add, edit, and delete all portfolio content through a dashboard
- Reflect the designer's aesthetic — clean, minimal, Swiss Grid, bold typography
- Be fully live on the internet with a real database backing all content

---

## 3. Users

### Visitor (public)
Any person browsing the portfolio — recruiters, clients, collaborators. They can only read content. No login required.

### Owner (admin)
The designer themselves. Authenticated via email + password. Has full access to create, update, and delete all content from the admin dashboard.

---

## 4. Design Direction

| Attribute | Decision |
|---|---|
| Style | Swiss / International Typographic Style |
| Vibe | Clean & Minimal |
| Background | Warm sand — `#F5F0E8` |
| Accent color | Terracotta — `#8B6F4E` (used sparingly) |
| Heading font | DM Serif Display (italic for emphasis) |
| Body font | DM Sans |
| Layout | Strict 1px-border grid, generous whitespace |
| Interactions | Custom dual cursor (dot + lagging ring), full-bleed hover reveal on project rows |
| Loading animation | Grid wipe — dark tiles disappear randomly revealing the page, YRDN centered over grid |
| Animations | Subtle — no flashy transitions |

---

## 5. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Styling | CSS (custom, no UI library) |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (email + password) |
| File storage | Supabase Storage (project images) |
| Hosting | Vercel |
| Version control | GitHub |

---

## 6. Site Structure

### 6.1 Public Portfolio Site

```
/               → Home (hero + project list + about strip + footer)
/projects/:id   → Project case study detail page
```

#### Sections on Home (`/`)

**Navigation**
- Owner name (left)
- Links: Work, About, Contact (center)
- Availability status with live dot (right)

**Hero**
- Large serif display headline (pulled from database — editable)
- Short tagline (right-aligned, editable)
- "View Selected Work" CTA button

**Project List**
- Grid rows, each showing: index number, project name, category tag, year
- Full-bleed dark hover animation on each row
- Clicking a row navigates to `/projects/:id`

**About Strip**
- Two-column layout
- Left: short bio paragraph
- Right: tools & skills grid

**Footer**
- Copyright, location, email

#### Project Detail Page (`/projects/:id`)
- Project title
- Cover image
- Category, year, role
- Full case study description (rich text)
- Tools used
- Optional external link (live site / Behance / Dribbble)

---

### 6.2 Admin Dashboard

```
/admin          → Login page
/admin/dashboard → Overview (protected)
/admin/projects  → Manage projects
/admin/profile   → Edit bio, name, headline, tagline
/admin/skills    → Manage skills & tools list
/admin/settings  → Change email/password, availability status
```

All `/admin/*` routes are protected. Unauthenticated users are redirected to `/admin`.

---

## 7. Database Schema

### `profile`
| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| name | text | Displayed in nav and hero |
| headline | text | Large hero text |
| tagline | text | Small hero subtext |
| bio | text | About section paragraph |
| location | text | Footer location |
| email | text | Footer + contact |
| available | boolean | Controls availability dot |
| updated_at | timestamp | Auto-updated |

### `projects`
| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| title | text | Project name |
| slug | text | URL-friendly ID (unique) |
| category | text | e.g. Branding, UI/UX, Systems |
| year | integer | e.g. 2024 |
| cover_url | text | Image from Supabase Storage |
| description | text | Full case study (rich text / markdown) |
| tools | text[] | Array of tools used |
| external_url | text | Optional live/case study link |
| order | integer | Controls display order |
| published | boolean | Draft vs live |
| created_at | timestamp | Auto |

### `skills`
| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| name | text | e.g. Figma, Adobe Illustrator |
| order | integer | Display order |

---

## 8. Features

### 8.1 Public Site Features

| Feature | Priority |
|---|---|
| Responsive layout (mobile + desktop) | Must have |
| Custom cursor (dot + ring) | Must have |
| Project list with hover animation | Must have |
| Project detail / case study page | Must have |
| Live availability status | Must have |
| About section with skills grid | Must have |
| Contact info in footer | Must have |
| SEO meta tags (title, description, OG image) | Should have |
| Smooth page transitions | Nice to have |

### 8.2 Admin Dashboard Features

| Feature | Priority |
|---|---|
| Login with email + password | Must have |
| Logout | Must have |
| View all projects | Must have |
| Add new project (with image upload) | Must have |
| Edit existing project | Must have |
| Delete project | Must have |
| Toggle project published/draft | Must have |
| Reorder projects (drag or up/down) | Should have |
| Edit profile (name, headline, bio, etc.) | Must have |
| Edit skills list (add/remove) | Must have |
| Toggle availability status | Must have |
| Change password | Should have |

---

## 9. Authentication & Security

- Admin login via Supabase Auth (email + password)
- All `/admin/*` routes check for active Supabase session on load
- Unauthenticated requests to admin routes redirect to `/admin` (login page)
- Supabase Row Level Security (RLS) enabled on all tables:
  - Public reads allowed for `published` content
  - Writes only allowed for authenticated owner

---

## 10. Deployment

| Step | Detail |
|---|---|
| Repository | GitHub (public or private) |
| Hosting | Vercel — connected to GitHub repo, auto-deploys on push to `main` |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` stored in Vercel project settings |
| Custom domain | Optional — configured in Vercel dashboard |
| Preview deployments | Enabled by default for PRs |

---

## 11. Build Phases

### Phase 1 — Supabase Setup
- Create Supabase project
- Design and create all database tables
- Enable Row Level Security policies
- Create Supabase Storage bucket for project images
- Copy API URL and anon key

### Phase 2 — Portfolio Site (Frontend)
- Set up React + Vite project
- Implement design system (fonts, colors, custom cursor)
- Build all public sections: nav, hero, project list, about, footer
- Build project detail page
- Fetch all data from Supabase

### Phase 3 — Admin Dashboard
- Build login page with Supabase Auth
- Build protected route wrapper
- Build dashboard pages: projects, profile, skills, settings
- Implement image upload to Supabase Storage

### Phase 4 — Integration & Testing
- Connect all admin forms to Supabase (create, update, delete)
- Test RLS policies — verify public cannot write
- Test all CRUD operations from admin dashboard
- Test on mobile and desktop

### Phase 5 — Deployment
- Push to GitHub
- Connect repo to Vercel
- Add environment variables in Vercel
- Deploy and verify live site
- (Optional) connect custom domain

---

## 12. Out of Scope (v1)

- Multi-language support
- Blog / writing section
- Analytics dashboard
- Multiple admin users
- Dark mode toggle (the warm sand palette is fixed for v1)
- Payment / booking integration

---

## 13. Success Criteria

- Visitor can view all published projects and navigate to case study pages
- Owner can log into admin dashboard and manage all content without touching code
- Changes in admin are reflected live on the portfolio within seconds
- Site is live on Vercel with a working URL
- Site loads in under 2 seconds on a standard connection
