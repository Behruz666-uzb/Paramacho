export type MenuCategory = "paramach" | "togora" | "ichimlik" | "salat";

export type OrderStatus = "pending" | "preparing" | "delivered";

export interface MenuItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: MenuCategory;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
  isFeatured: boolean;
  badge?: string | null;
  sortOrder: number;
  createdAt?: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  category: MenuCategory;
}

export interface OrderItemSnapshot {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryTime: string;
  note?: string | null;
  status: OrderStatus;
  totalAmount: number;
  items: OrderItemSnapshot[];
  createdAt: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  todayOrders: number;
  todayRevenue: number;
  pendingOrders: number;
  preparingOrders: number;
  deliveredOrders: number;
  averageOrderValue: number;
  topItems: Array<{ name: string; quantity: number }>;
}

export interface CheckoutState {
  success: boolean;
  message: string;
  orderNumber?: string;
}

export interface AdminActionState {
  success: boolean;
  message: string;
}
