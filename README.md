# She Can Foundation — Next.js Full Stack App

## Stack
- **Next.js 14** — App Router + TypeScript
- **Prisma** — ORM + migrations
- **PostgreSQL** — database (Supabase / Railway / Neon)
- **NextAuth.js** — authentication (JWT + credentials)
- **Tailwind CSS** — styling
- **react-hook-form + Zod** — form validation

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env.local`:
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Run database migrations
```bash
npx prisma migrate dev --name init
```

### 4. Seed the admin user
```bash
npm run db:seed
# Creates: admin@shecan.org / admin123
```

### 5. Start the dev server
```bash
npm run dev
```

---

## Routes
| Route | Description |
|---|---|
| `/` | Home page with hero + contact form |
| `/contact` | Standalone contact form |
| `/login` | Admin login |
| `/admin` | Protected — view all submissions |
| `POST /api/contact` | Save form submission |
| `GET /api/submissions` | Fetch all (admin only) |
| `/api/auth/[...nextauth]` | NextAuth handler |

---

## Useful commands
```bash
npm run db:studio   # Open Prisma Studio (visual DB browser)
npm run db:push     # Push schema without migration file
```
