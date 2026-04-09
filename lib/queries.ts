import "server-only";

import { cache } from "react";

import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured, menuSeed } from "@/lib/site";
import type { DashboardStats, MenuItem, OrderItemSnapshot, OrderRecord } from "@/lib/types";
import { getTashkentDayRange } from "@/lib/utils";

type MenuRow = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: MenuItem["category"];
  price: number;
  image_url: string;
  is_available: boolean;
  is_featured: boolean;
  badge: string | null;
  sort_order: number;
  created_at: string;
};

type OrderRow = {
  id: string;
  order_number: string;
  customer_name: string;
  phone: string;
  address: string;
  delivery_time: string;
  note: string | null;
  status: OrderRecord["status"];
  total_amount: number;
  created_at: string;
  order_items: Array<{
    menu_item_id: string | null;
    name_snapshot: string;
    price_snapshot: number;
    quantity: number;
    image_url: string | null;
  }>;
};

function mapMenuItem(row: MenuRow): MenuItem {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    category: row.category,
    price: row.price,
    imageUrl: row.image_url,
    isAvailable: row.is_available,
    isFeatured: row.is_featured,
    badge: row.badge,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

function mapOrder(row: OrderRow): OrderRecord {
  return {
    id: row.id,
    orderNumber: row.order_number,
    customerName: row.customer_name,
    phone: row.phone,
    address: row.address,
    deliveryTime: row.delivery_time,
    note: row.note,
    status: row.status,
    totalAmount: row.total_amount,
    createdAt: row.created_at,
    items: row.order_items.map(
      (item): OrderItemSnapshot => ({
        menuItemId: item.menu_item_id ?? "deleted-item",
        name: item.name_snapshot,
        price: item.price_snapshot,
        quantity: item.quantity,
        imageUrl: item.image_url ?? "/images/paramach-classic.svg",
      }),
    ),
  };
}

export const getMenuItems = cache(async () => {
  if (!isSupabaseConfigured()) {
    return menuSeed;
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !data?.length) {
    return menuSeed;
  }

  return (data as MenuRow[]).map(mapMenuItem);
});

export async function getFeaturedMenuItems() {
  const items = await getMenuItems();
  return items.filter((item) => item.isFeatured).slice(0, 4);
}

export async function getOrders(limit?: number) {
  if (!isSupabaseConfigured()) {
    return [] as OrderRecord[];
  }

  const supabase = createAdminClient();
  let query = supabase
    .from("orders")
    .select(
      "id, order_number, customer_name, phone, address, delivery_time, note, status, total_amount, created_at, order_items(menu_item_id, name_snapshot, price_snapshot, quantity, image_url)",
    )
    .order("created_at", { ascending: false });

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error || !data) {
    return [] as OrderRecord[];
  }

  return (data as unknown as OrderRow[]).map(mapOrder);
}

export async function getOrderByNumber(orderNumber: string) {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, order_number, customer_name, phone, address, delivery_time, note, status, total_amount, created_at, order_items(menu_item_id, name_snapshot, price_snapshot, quantity, image_url)",
    )
    .eq("order_number", orderNumber)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return mapOrder(data as unknown as OrderRow);
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const orders = await getOrders();
  const { start, end } = getTashkentDayRange();

  const todayOrders = orders.filter((order) => {
    const createdAt = new Date(order.createdAt);
    return createdAt >= start && createdAt < end;
  });

  const topItemMap = new Map<string, number>();
  orders.forEach((order) => {
    order.items.forEach((item) => {
      topItemMap.set(item.name, (topItemMap.get(item.name) ?? 0) + item.quantity);
    });
  });

  return {
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
    todayOrders: todayOrders.length,
    todayRevenue: todayOrders.reduce((sum, order) => sum + order.totalAmount, 0),
    pendingOrders: orders.filter((order) => order.status === "pending").length,
    preparingOrders: orders.filter((order) => order.status === "preparing").length,
    deliveredOrders: orders.filter((order) => order.status === "delivered").length,
    averageOrderValue: orders.length
      ? Math.round(orders.reduce((sum, order) => sum + order.totalAmount, 0) / orders.length)
      : 0,
    topItems: [...topItemMap.entries()]
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5),
  };
}
