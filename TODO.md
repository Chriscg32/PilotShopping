# CrossLaunch MVP Development TODO

## Phase 1: Monorepo Setup
- [x] Create root package.json with pnpm workspaces
- [x] Set up directory structure (/apps, /packages, /supabase, /.github, /docs)
- [x] Configure TypeScript, ESLint, Prettier at root

## Phase 2: Packages Setup
- [x] packages/core: Types, Zod schemas, React Query hooks
- [x] packages/ui: Shared Tailwind components
- [x] packages/supabase: Generated types, SQL helpers

## Phase 3: Apps Setup
- [ ] apps/web: Next.js with App Router, auth, collections/items screens
  - [x] Basic Next.js setup with App Router
  - [ ] Auth integration with Supabase
  - [ ] Collections CRUD screens
  - [ ] Items CRUD screens
  - [ ] Search and filtering
- [ ] apps/mobile: Expo with offline cache
- [ ] apps/desktop: Tauri wrapper

## Phase 4: Supabase Backend
- [ ] Supabase config and migrations for tables (profiles, collections, items, events)
- [ ] RLS policies
- [ ] Edge Functions (admin_flag_item, image_proxy_signed_url)
- [ ] Seed scripts

## Phase 5: Core Features
- [ ] Auth (email/OTP) across platforms
- [ ] User profiles
- [ ] Collections CRUD
- [ ] Items CRUD with file upload
- [ ] Search and tags
- [ ] Admin features

## Phase 6: DevOps & CI
- [ ] GitHub Actions workflows (lint, test, build)
- [ ] Expo preview builds
- [ ] Vercel/Netlify configs
- [ ] Sentry setup

## Phase 7: Docs & Environment
- [ ] README with setup instructions
- [ ] .env.example files
- [ ] Onboarding docs

## Phase 8: Testing & Polish
- [ ] Unit tests with Vitest
- [ ] E2E tests for key flows
- [ ] UI polish, accessibility
- [ ] Performance optimizations
