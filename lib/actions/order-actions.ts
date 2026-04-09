"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";
import type { CheckoutState } from "@/lib/types";
import { isSupabaseConfigured } from "@/lib/site";
import { buildOrderNumber } from "@/lib/utils";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Ism kamida 2 harf bo‘lishi kerak."),
  phone: z
    .string()
    .min(9, "Telefon raqamni kiriting.")
    .regex(/^[+\d\s()-]+$/, "Telefon formatini tekshiring."),
  address: z.string().min(8, "Manzilni to‘liqroq kiriting."),
  deliveryTime: z.string().min(2, "Qulay vaqtni kiriting."),
  note: z.string().optional(),
});

const cartItemsSchema = z.array(
  z.object({
    id: z.string().min(1),
    quantity: z.number().int().positive(),
  }),
);

export async function createOrderAction(
  _prevState: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const parsedForm = checkoutSchema.safeParse({
    customerName: formData.get("customerName"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    deliveryTime: formData.get("deliveryTime"),
    note: formData.get("note") || undefined,
  });

  if (!parsedForm.success) {
    return {
      success: false,
      message: parsedForm.error.issues[0]?.message ?? "Ma’lumotlarni tekshiring.",
    };
  }

  const rawItems = formData.get("itemsJson");

  if (typeof rawItems !== "string") {
    return {
      success: false,
      message: "Savatcha ma’lumotlari topilmadi.",
    };
  }

  let parsedItemsData: unknown;

  try {
    parsedItemsData = JSON.parse(rawItems);
  } catch {
    return {
      success: false,
      message: "Savatcha formati noto‘g‘ri.",
    };
  }

  const parsedItems = cartItemsSchema.safeParse(
    Array.isArray(parsedItemsData)
      ? parsedItemsData.map((item) => ({
          id: item?.id,
          quantity: Number(item?.quantity ?? 0),
        }))
      : [],
  );

  if (!parsedItems.success || parsedItems.data.length === 0) {
    return {
      success: false,
      message: "Kamida bitta mahsulot tanlang.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      message:
        "Supabase hali ulanmagan. .env fayl va database sozlanganidan keyin buyurtma saqlanadi.",
    };
  }

  const supabase = createAdminClient();
  const menuItemIds = parsedItems.data.map((item) => item.id);

  const { data: menuItems, error: menuError } = await supabase
    .from("menu_items")
    .select("id, name, price, image_url")
    .in("id", menuItemIds);

  if (menuError || !menuItems?.length) {
    return {
      success: false,
      message: "Mahsulotlarni topib bo‘lmadi. Sahifani yangilab qayta urinib ko‘ring.",
    };
  }

  const menuMap = new Map(menuItems.map((item) => [item.id as string, item]));
  const orderItems = parsedItems.data
    .map((cartItem) => {
      const menuItem = menuMap.get(cartItem.id);
      if (!menuItem) {
        return null;
      }

      return {
        menu_item_id: menuItem.id,
        name_snapshot: menuItem.name,
        price_snapshot: menuItem.price,
        quantity: cartItem.quantity,
        image_url: menuItem.image_url,
      };
    })
    .filter(
      (
        item,
      ): item is {
        menu_item_id: string;
        name_snapshot: string;
        price_snapshot: number;
        quantity: number;
        image_url: string;
      } => Boolean(item),
    );

  if (!orderItems.length) {
    return {
      success: false,
      message: "Tanlangan mahsulotlar bazada topilmadi.",
    };
  }

  const totalAmount = orderItems.reduce(
    (sum, item) => sum + item.price_snapshot * item.quantity,
    0,
  );

  const orderNumber = buildOrderNumber();
  const { data: orderRow, error: orderError } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      customer_name: parsedForm.data.customerName,
      phone: parsedForm.data.phone,
      address: parsedForm.data.address,
      delivery_time: parsedForm.data.deliveryTime,
      note: parsedForm.data.note || null,
      total_amount: totalAmount,
      status: "pending",
    })
    .select("id")
    .single();

  if (orderError || !orderRow) {
    return {
      success: false,
      message: "Buyurtmani saqlashda xatolik bo‘ldi. Qayta urinib ko‘ring.",
    };
  }

  const { error: orderItemsError } = await supabase.from("order_items").insert(
    orderItems.map((item) => ({
      ...item,
      order_id: orderRow.id,
    })),
  );

  if (orderItemsError) {
    return {
      success: false,
      message: "Buyurtma tarkibini saqlashda xatolik bo‘ldi.",
    };
  }

  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath("/admin/stats");

  return {
    success: true,
    message: "Buyurtmangiz navbatga qo‘shildi. Operatorlarimiz tez orada tayyorlaydi.",
    orderNumber,
  };
}
