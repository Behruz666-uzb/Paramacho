import { ChefHat, Clock3, PackageCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { OrderRecord } from "@/lib/types";
import { formatCurrency, formatDate, getStatusLabel } from "@/lib/utils";

const statusSteps = [
  { key: "pending", label: "Qabul qilindi", icon: Clock3 },
  { key: "preparing", label: "Tayyorlanmoqda", icon: ChefHat },
  { key: "delivered", label: "Yetkazildi", icon: PackageCheck },
] as const;

export function OrderStatusCard({ order }: { order: OrderRecord }) {
  const activeIndex = statusSteps.findIndex((step) => step.key === order.status);

  return (
    <div className="section-shell space-y-6 p-6 md:p-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted">Buyurtma raqami</p>
          <h2 className="text-4xl text-foreground">{order.orderNumber}</h2>
        </div>
        <Badge variant={order.status === "delivered" ? "green" : "default"}>
          {getStatusLabel(order.status)}
        </Badge>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {statusSteps.map((step, index) => {
          const Icon = step.icon;
          const active = index <= activeIndex;
          return (
            <div
              key={step.key}
              className={`rounded-[1.5rem] border p-4 ${active ? "border-primary/30 bg-primary/10" : "border-primary/10 bg-card"}`}
            >
              <Icon className={`h-6 w-6 ${active ? "text-primary" : "text-muted"}`} />
              <p className="mt-3 font-semibold text-foreground">{step.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[1.5rem] border border-primary/10 p-4">
          <p className="text-sm text-muted">Mijoz</p>
          <p className="mt-1 font-semibold text-foreground">{order.customerName}</p>
          <p className="mt-2 text-sm text-muted">{order.phone}</p>
          <p className="text-sm text-muted">{order.address}</p>
        </div>
        <div className="rounded-[1.5rem] border border-primary/10 p-4">
          <p className="text-sm text-muted">Buyurtma vaqti</p>
          <p className="mt-1 font-semibold text-foreground">{formatDate(order.createdAt)}</p>
          <p className="mt-2 text-sm text-muted">Qulay vaqt: {order.deliveryTime}</p>
          <p className="text-sm text-muted">Jami: {formatCurrency(order.totalAmount)}</p>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-lg font-semibold text-foreground">Buyurtma tarkibi</p>
        {order.items.map((item) => (
          <div
            key={`${order.id}-${item.menuItemId}-${item.name}`}
            className="flex items-center justify-between rounded-[1.25rem] bg-primary/10 p-4"
          >
            <div>
              <p className="font-semibold text-foreground">{item.name}</p>
              <p className="text-sm text-muted">
                {item.quantity} ta x {formatCurrency(item.price)}
              </p>
            </div>
            <p className="font-semibold text-primary">
              {formatCurrency(item.quantity * item.price)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}





