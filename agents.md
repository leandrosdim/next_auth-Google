# Agents

## High Rule
**ALL actions, decisions, and context must be logged to `history.md` immediately after they occur.**

## Authentication
- Provider: Next-Auth v5 (beta) with Google OAuth
- Sign-in URL: `/auth/signin`
- API Route: `/api/auth/[...nextauth]`
- Session: Using `SessionProvider` from `next-auth/react`

## Database
- PostgreSQL: `myinvite` database
- Connection: `postgresql://postgres:***@localhost:5432/myinvite`
- Users table: `users` (id, email, name, level, team)

## Key Files
- `auth.ts` - Next-Auth configuration (Edge runtime compatible)
- `app/api/auth/user/route.ts` - User creation endpoint (Node.js runtime)
- `app/lib/user.ts` - User DB utilities (findUserByEmail, createUser, findOrCreateUser)
- `app/lib/db.ts` - PostgreSQL connection pool