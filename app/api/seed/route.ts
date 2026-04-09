import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured, menuSeed } from "@/lib/site";

const STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET ?? "menu-images";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@paramacho.uz";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "paramacho123";

function isAuthorized(request: Request) {
  const secret = process.env.SEED_SECRET;

  if (!secret) {
    return false;
  }

  const url = new URL(request.url);
  const key = url.searchParams.get("key");
  const header = request.headers.get("x-seed-secret");

  return key === secret || header === secret;
}

async function ensureBucket() {
  const supabase = createAdminClient();
  const { data: buckets } = await supabase.storage.listBuckets();
  const exists = buckets?.some((bucket) => bucket.name === STORAGE_BUCKET);

  if (!exists) {
    await supabase.storage.createBucket(STORAGE_BUCKET, {
      public: true,
      fileSizeLimit: 5 * 1024 * 1024,
    });
  }
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Ruxsat yo‘q" }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase env o‘zgaruvchilari to‘liq emas." },
      { status: 500 },
    );
  }

  const supabase = createAdminClient();
  await ensureBucket();

  const mappedSeed = menuSeed.map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    description: item.description,
    category: item.category,
    price: item.price,
    image_url: item.imageUrl,
    is_available: item.isAvailable,
    is_featured: item.isFeatured,
    badge: item.badge ?? null,
    sort_order: item.sortOrder,
  }));

  const { error: menuError } = await supabase
    .from("menu_items")
    .upsert(mappedSeed, { onConflict: "slug" });

  if (menuError) {
    return NextResponse.json(
      { error: "Menyu seed yozilmadi", details: menuError.message },
      { status: 500 },
    );
  }

  const { error: adminError } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
    user_metadata: { role: "admin" },
  });

  const adminAlreadyExists = adminError
    ? adminError.message.toLowerCase().includes("already") ||
      adminError.message.toLowerCase().includes("registered")
    : false;

  if (adminError && !adminAlreadyExists) {
    return NextResponse.json(
      { error: "Admin user yaratilmadi", details: adminError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({
    success: true,
    adminEmail: ADMIN_EMAIL,
    adminPassword: ADMIN_PASSWORD,
    adminCreated: !adminError,
    menuItemsSeeded: mappedSeed.length,
  });
}

export async function GET(request: Request) {
  return POST(request);
}
