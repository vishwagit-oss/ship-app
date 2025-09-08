# Ship Full App (Next.js + TypeScript + Tailwind + Prisma)

This is a starter scaffold for your ship management app. It includes:
- Next.js (pages router) + TypeScript
- TailwindCSS
- Prisma ORM (MySQL datasource)
- JWT auth with 20 minute expiry (stored as httpOnly cookie)
- Seed script to create 5 ship users (Mahru, Phoenix31, Koko, April2, Sea Regent)

## Quick start (local)

1. Copy `.env.example` to `.env` and set `DATABASE_URL` and `JWT_SECRET`.
2. Install dependencies
   ```bash
   npm install
   ```
3. Generate Prisma client
   ```bash
   npx prisma generate
   ```
4. Run migrations or create tables manually. Example to create `ship` table (MySQL):
   Use Prisma migrate or run SQL from `prisma/schema.prisma`.
5. Seed ships:
   ```bash
   npm run prisma:seed
   ```
6. Start dev server
   ```bash
   npm run dev
   ```

## Default seeded credentials (if you run seed)
- username: mahru / password: mahru123
- username: phoenix31 / password: phoenix31123
- username: koko / password: koko123
- username: april2 / password: april2123
- username: searegent / password: searegent123
