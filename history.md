# History

## 2026-03-26

### Session Start
- Project: basic-Clerk (Next.js app)
- Task: Replace Clerk authentication with Next-Auth using Google sign-in

### Actions Taken

#### Authentication Migration (Clerk → Next-Auth)
- Removed `@clerk/nextjs` and `svix` dependencies
- Added `next-auth@^5.0.0-beta.25`
- Deleted Clerk-specific files:
  - `middleware.ts` (old Clerk middleware)
  - `app/sign-in/` directory
  - `app/sign-up/` directory
  - `app/api/webhooks/clerk/` directory

#### Next-Auth Setup
- Created `auth.ts` - NextAuth configuration with Google provider
- Created `app/api/auth/[...nextauth]/route.ts` - Auth API handlers
- Created `app/auth/signin/page.tsx` - Custom Google sign-in page
- Created new `middleware.ts` - Route protection using Next-Auth `auth()`
- Updated `.env.local` - Replaced Clerk keys with Next-Auth Google OAuth placeholders

#### Layout & Components Updated
- `app/layout.tsx` - Replaced `ClerkProvider` with `SessionProvider` from `next-auth/react`
- `app/components/Navbar.tsx` - Replaced Clerk hooks (`useAuth`, `UserButton`, `SignOutButton`) with Next-Auth (`useSession`, `signOut`, `Image`)
- `app/page.tsx` - Replaced Clerk auth components with Next-Auth session and signIn

### User Database Integration
- Created `app/lib/user.ts` - User database utilities:
  - `findUserByEmail(email)` - Find user by email
  - `createUser(email, name)` - Create new user with level=1, team=1
  - `findOrCreateUser(email, name)` - Find or create user on sign-in
- Updated `auth.ts` - Added `signIn` callback to create user in database when Google user signs in

### Files Created/Modified
- **Created**: `auth.ts`, `app/api/auth/[...nextauth]/route.ts`, `app/auth/signin/page.tsx`, `app/lib/user.ts`, `middleware.ts`
- **Modified**: `package.json`, `.env.local`, `app/layout.tsx`, `app/components/Navbar.tsx`, `app/page.tsx`

### Build Status
- Build successful with no errors

### Bug Fix: Edge Runtime Compatibility
- Error: "The edge runtime does not support Node.js 'crypto' module" (from `pg` module)
- Root cause: `auth.ts` callbacks run in Edge runtime, but `pg` uses Node.js crypto
- Fix: 
  - Removed database call from `auth.ts` signIn callback
  - Created `app/api/auth/user/route.ts` - POST endpoint to create user (Node.js runtime)
  - Updated `app/auth/signin/page.tsx` - calls `/api/auth/user` on successful sign-in via `useEffect`

### Setup Required (Google OAuth)
1. Get credentials from [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create OAuth 2.0 Client ID
3. Add authorized origins: `http://localhost:3000`
4. Add redirect URI: `http://localhost:3000/api/auth/callback/google`
5. Update `.env.local`:
   - `AUTH_SECRET` - Generate with `openssl rand -base64 32`
   - `GOOGLE_CLIENT_ID` - From OAuth client
   - `GOOGLE_CLIENT_SECRET` - From OAuth client

## Previous Sessions

### Initial Setup
- Connected to PostgreSQL `myinvite` database
- Created `users` table: id (INT), email (TEXT), name (TEXT), level (INT), team (INT)
- Created `app/lib/db.ts` - PostgreSQL connection pool