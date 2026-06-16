# Changelog
## Sebastian Yordan Pratama — Portfolio Website

All notable changes to this project will be documented here.  
Format: `[version] — date — description`

---

## [Unreleased] — In Progress

### Planned
- Initial project setup (React + Vite)
- Supabase database setup
- Portfolio site build
- Admin dashboard build
- Deployment to Vercel

### Decided — 2026-06-16

#### Loading animation
- Style: Grid wipe (Option C)
- Dark grid tiles disappear one by one in random order, revealing the page behind
- YRDN text shown in serif font centered over the dark grid while loading
- Total duration: ~1.2s
- Most on-brand choice — directly reflects the Swiss Grid design system

#### Project click behavior
- Clicking a project row navigates to an internal case study page (`/projects/:slug`)
- Inside the case study page, an external link button ("View on Behance ↗" / "Visit live site ↗") is available
- Keeps visitor on the portfolio long enough to show process and thinking, while still providing external reference

#### Loading animation
- Style: Grid wipe — dark tiles disappear one by one in random order, revealing the page behind
- Initials YRDN appear centered in white over the dark grid during the wipe
- Tiles fade out in random order (not left-to-right) for an organic, designed feel
- Total duration: under 1.5 seconds
- Chosen because it directly reflects the Swiss Grid design system of the site

#### About section layout — social links + CV
- CV download button on the left, social icons (LinkedIn, Instagram, Email) on the right
- Layout: `Download CV ↓  |  [in] [ig] [✉]`
- CV leads as the primary action, social icons sit quietly as secondary — cleaner visual hierarchy

---

## How to Use This File

When you want to log an update, add a new entry at the top under `[Unreleased]` or create a new version block. Example:

```
## [1.1.0] — 2026-07-01

### Added
- Instagram link in footer
- CV download button in about section

### Changed
- Updated hero headline text
- New cover image for Kopi & Co. project

### Fixed
- Mobile nav overflow on small screens
```

---

## Version History

*(No releases yet — project in planning phase)*

---

## Version Format Guide

- `[0.x.x]` — Development / pre-launch
- `[1.0.0]` — First public launch
- `[1.x.0]` — New features added after launch
- `[1.0.x]` — Bug fixes and small tweaks

### Change Types
- `Added` — new features or content
- `Changed` — updates to existing features or content
- `Fixed` — bug fixes
- `Removed` — features or content taken out
- `Security` — security-related updates
- `Content` — text, images, project updates (no code changes)
