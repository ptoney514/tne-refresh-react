# TNE Refresh

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Type

React web application with TypeScript, authentication, and database integration.

## Tech Stack

- React 19 + Vite 7
- TypeScript 5.9
- Tailwind CSS 4
- Neon (PostgreSQL)
- Drizzle ORM
- BetterAuth
- Vitest + React Testing Library
- Vercel (hosting)

## Development Commands

```bash
npm run dev          # Start dev server (localhost:5173)
npm run build        # Build for production
npm run test         # Run tests (watch mode)
npm run test -- --run # Run tests once
npm run lint         # Check code quality
npm run lint:fix     # Fix lint issues
npm run format       # Format code
npm run format:check # Check formatting
npm run typecheck    # TypeScript check
```

## Database Commands

```bash
npm run db:push      # Push schema to Neon (dev)
npm run db:generate  # Generate migrations
npm run db:migrate   # Run migrations
npm run db:studio    # Open Drizzle Studio
```

## Project Structure

```
src/
├── components/  # Reusable UI components (with barrel export)
├── pages/       # Page components
├── hooks/       # Custom React hooks
├── lib/         # Auth config and utilities
├── db/          # Drizzle schema and connection
└── test/        # Test setup
api/
└── auth/        # BetterAuth API handler (Vercel serverless)
```

## Key Decisions

- BetterAuth over NextAuth for simpler React SPA integration
- Drizzle ORM for type-safe database queries with Neon
- Colocated tests (`.test.tsx` next to source files)
- Tailwind CSS 4 with Vite plugin (not PostCSS)

## Important Rules

- Always run `pr-prep` agent before creating PRs
- Run `npm run typecheck` before committing
- Tests must pass: `npm run test -- --run`
- Environment variables: `VITE_*` for client, plain for server/API

## Authentication Architecture

- **Server:** `src/lib/auth.ts` - BetterAuth + Drizzle adapter
- **Client:** `src/lib/auth-client.ts` - React hooks (`useSession`, `signIn`, `signOut`)
- **API:** `api/auth/[...all].ts` - Vercel function for auth routes

## Current Focus

Initial project scaffolding complete. Ready for feature development.
