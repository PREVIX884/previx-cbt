# PREVIX — Public CBT Platform

This folder is a Next.js + Supabase project foundation intended for Vercel hosting.

## What is included
- Public website pages: home, about, subjects, how it works, contact, privacy, terms and help.
- Learner portal routes: dashboard, profile, practice, CBT exams, results, bookmarks, notifications and achievements.
- Administration route foundations: learners, institutions, academics, question bank, examinations, imports, reports, notifications, audit logs and settings.
- Supabase browser/server client helpers and session-refresh middleware.
- Initial PostgreSQL schema for levels, subjects, topics, question bank, institutions, roles, exam attempts, answer snapshots, results, practice, imports, bookmarks, notifications, achievements, audit logs and preferences.
- Vercel-ready Next.js project configuration.

## Important status
This is a broad project foundation, NOT a fully production-complete examination platform. Several routes are interface foundations. Authentication forms, role-gated admin operations, import processing, server-authoritative exam start/save/submit/marking, PDF reports, email, monitoring, backups and security testing still require implementation and verification.

Do not advertise or use this as a live examination service until those workflows are implemented and tested.

## Supabase setup
1. Create a `.env.local` file in the project root using `.env.example` as the template.
2. Add your Supabase Project URL and Publishable key.
3. Never put a Supabase secret/service-role key in a `NEXT_PUBLIC_` variable or browser code.
4. The SQL migration is designed for a NEW Supabase project. The earlier PREVIX database setup created a smaller set of tables. Do not blindly run this migration on that existing database; reconcile/replace the earlier schema first or use a fresh Supabase project.
5. Apply the migration using Supabase SQL Editor only after reviewing the schema and policies.

## Run locally
Requires Node.js 20 or later:
```bash
npm install
npm run dev
```
Local Node.js is not required if you deploy from a GitHub repository through Vercel's cloud build.

## Deploy without installing software
1. Extract this ZIP on your computer.
2. Upload the extracted files (not the ZIP itself) to a GitHub repository using GitHub's website.
3. In Vercel, import that GitHub repository.
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel Project Settings → Environment Variables.
5. Deploy.

## Architecture choice
The current implementation direction is Next.js + Supabase PostgreSQL/Auth + Vercel, because the project setup already started with Supabase and Vercel. This differs from the original Laravel/React/VPS proposal. Redis, Laravel queues, S3 storage and Nginx are not part of this starter.

## Feature roadmap
See `docs/FEATURE-CHECKLIST.md` and `docs/SECURITY-PLAN.md`.
