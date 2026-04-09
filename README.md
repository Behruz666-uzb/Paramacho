# Paramacho

Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui + Supabase asosidagi to‘liq full-stack loyiha.

## Qisqa tuzilma

```text
app/
  (client)/          mijoz sayti
  admin/             himoyalangan seller dashboard
  api/seed/          one-time seed endpoint
components/
  client/            customer UI
  admin/             dashboard UI
  ui/                shadcn uslubidagi primitives
lib/
  actions/           server actions
  supabase/          auth/db helpers
  queries.ts         server data fetch
supabase/
  schema.sql         PostgreSQL schema + RLS
  seed.sql           boshlang‘ich menu seed
public/images/       brend SVG assetlar
```

## Texnologiyalar

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui uslubidagi UI primitives
- Supabase Auth + PostgreSQL + Storage
- Server Actions + Zod
- Lucide icons

## Environment

`.env.example` nusxasini `.env.local` qilib to‘ldiring:

```bash
cp .env.example .env.local
```

Kerakli env lar:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SEED_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `SUPABASE_STORAGE_BUCKET`

## Supabase yaratish bo‘yicha to‘liq qo‘llanma

1. Supabase’da yangi project yarating.
2. Project Settings > API bo‘limidan `Project URL`, `anon key`, `service_role key` ni oling.
3. SQL Editor’da [supabase/schema.sql](./supabase/schema.sql) ni ishga tushiring.
4. Xohlasangiz [supabase/seed.sql](./supabase/seed.sql) ni ham ishga tushiring.
5. Storage bo‘limida bucket yaratishingiz shart emas. `api/seed` route buni avtomatik yaratadi.
6. `.env.local` ichiga barcha env larni yozing.
7. Admin user yaratish va menu seed qilish uchun app ishlayotgan paytda quyidagini chaqiring:

Windows PowerShell:

```powershell
Invoke-WebRequest -Method POST "http://localhost:3000/api/seed?key=paramacho-seed-secret"
```

Yoki deploy bo‘lgandan keyin:

```powershell
Invoke-WebRequest -Method POST "https://your-domain.vercel.app/api/seed?key=paramacho-seed-secret"
```

Seed endpoint quyidagilarni qiladi:

- `menu-images` bucket yaratadi
- barcha boshlang‘ich menu mahsulotlarini upsert qiladi
- `admin@paramacho.uz / paramacho123` admin user yaratadi

## Lokal ishga tushirish

```bash
npm install
npm run dev
```

Sayt:

- Mijoz qismi: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`

## Admin login

- Email: `admin@paramacho.uz`
- Parol: `paramacho123`

## Vercel + Supabase deploy

1. Git repository ni Vercel ga ulang.
2. Vercel project env lariga `.env.example` dagi barcha qiymatlarni kiriting.
3. Deploy qiling.
4. Deploy bo‘lgach `POST /api/seed?key=YOUR_SEED_SECRET` ni bir marta ishga tushiring.
5. Admin dashboard va public sayt ishlaydi.

## Asosiy imkoniyatlar

- Hero banner, menyu, delivery, savatcha, checkout, tracking
- Supabase ga saqlanadigan buyurtmalar
- Himoyalangan admin panel
- Order status update
- Menu CRUD va Storage upload
- SEO metadata, sitemap, robots

## Muhim eslatma

- Buyurtmalar server action orqali Supabase ga yoziladi.
- Admin sahifalar server-side session check bilan himoyalangan.
- Admin order list browser realtime event orqali `router.refresh()` qiladi.
