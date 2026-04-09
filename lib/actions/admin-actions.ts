"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAdminSession } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AdminActionState, OrderStatus } from "@/lib/types";
import { slugify } from "@/lib/utils";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@paramacho.uz";
const STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET ?? "menu-images";

const loginSchema = z.object({
  email: z.string().email("Email formatini tekshiring."),
  password: z.string().min(6, "Parol kamida 6 belgidan iborat bo‘lishi kerak."),
});

const menuSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Nomi kamida 2 harf bo‘lishi kerak."),
  description: z.string().min(10, "Tavsif kamida 10 harfdan iborat bo‘lsin."),
  category: z.enum(["paramach", "togora", "ichimlik", "salat"]),
  price: z.coerce.number().int().min(1000, "Narx noto‘g‘ri."),
  badge: z.string().optional(),
  sortOrder: z.coerce.number().int().min(1, "Tartib 1 dan kichik bo‘lmasin."),
  isAvailable: z.boolean(),
  isFeatured: z.boolean(),
  currentImageUrl: z.string().optional(),
});

const statusSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum(["pending", "preparing", "delivered"]),
});

const deleteSchema = z.object({
  id: z.string().min(1),
});

async function uploadMenuImage(file: File, slug: string) {
  const supabase = createAdminClient();
  const extension = file.name.split(".").pop() ?? "png";
  const path = `menu/${slug}-${Date.now()}.${extension}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: true });

  if (error) {
    throw new Error("Rasmni yuklab bo‘lmadi.");
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function loginAction(
  _prevState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Login ma’lumotlarini tekshiring.",
    };
  }

  if (parsed.data.email !== ADMIN_EMAIL) {
    return {
      success: false,
      message: "Faqat admin@paramacho.uz orqali kirish mumkin.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      message: "Supabase auth hali sozlanmagan. .env faylni tekshiring.",
    };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error || data.user?.email !== ADMIN_EMAIL) {
    return {
      success: false,
      message: "Login yoki parol noto‘g‘ri.",
    };
  }

  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateOrderStatusAction(formData: FormData) {
  await requireAdminSession();

  const parsed = statusSchema.safeParse({
    orderId: formData.get("orderId"),
    status: formData.get("status") as OrderStatus,
  });

  if (!parsed.success || !isSupabaseConfigured()) {
    return;
  }

  const supabase = createAdminClient();
  await supabase
    .from("orders")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.orderId);

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath("/admin/stats");
}

export async function saveMenuItemAction(
  _prevState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdminSession();

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      message: "Supabase ulanmagan.",
    };
  }

  const parsed = menuSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    description: formData.get("description"),
    category: formData.get("category"),
    price: formData.get("price"),
    badge: formData.get("badge") || undefined,
    sortOrder: formData.get("sortOrder"),
    isAvailable: formData.get("isAvailable") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    currentImageUrl: formData.get("currentImageUrl") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Forma ma’lumotlarini tekshiring.",
    };
  }

  const slug = slugify(parsed.data.name);
  let imageUrl =
    parsed.data.currentImageUrl ||
    (parsed.data.category === "togora"
      ? "/images/togora.svg"
      : parsed.data.category === "ichimlik"
        ? "/images/drinks.svg"
        : parsed.data.category === "salat"
          ? "/images/salad.svg"
          : "/images/paramach-classic.svg");

  const imageFile = formData.get("image");
  if (imageFile instanceof File && imageFile.size > 0) {
    try {
      imageUrl = await uploadMenuImage(imageFile, slug);
    } catch (error) {
      return {
        success: false,
        message:
          error instanceof Error ? error.message : "Rasm yuklashda xatolik bo‘ldi.",
      };
    }
  }

  const supabase = createAdminClient();
  const payload = {
    name: parsed.data.name,
    slug,
    description: parsed.data.description,
    category: parsed.data.category,
    price: parsed.data.price,
    image_url: imageUrl,
    is_available: parsed.data.isAvailable,
    is_featured: parsed.data.isFeatured,
    badge: parsed.data.badge || null,
    sort_order: parsed.data.sortOrder,
  };

  const { error } = parsed.data.id
    ? await supabase.from("menu_items").update(payload).eq("id", parsed.data.id)
    : await supabase.from("menu_items").insert(payload);

  if (error) {
    return {
      success: false,
      message: "Mahsulotni saqlashda xatolik bo‘ldi.",
    };
  }

  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/menu");

  return {
    success: true,
    message: "Mahsulot muvaffaqiyatli saqlandi.",
  };
}

export async function deleteMenuItemAction(formData: FormData) {
  await requireAdminSession();

  const parsed = deleteSchema.safeParse({
    id: formData.get("id"),
  });

  if (!parsed.success || !isSupabaseConfigured()) {
    return;
  }

  const supabase = createAdminClient();
  await supabase.from("menu_items").delete().eq("id", parsed.data.id);

  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/menu");
}
