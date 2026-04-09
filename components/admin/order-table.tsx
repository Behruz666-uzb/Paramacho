"use client";

import { useEffect, useTransition } from "react";
import { LoaderCircle, RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { updateOrderStatusAction } from "@/lib/actions/admin-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { OrderRecord, OrderStatus } from "@/lib/types";
import { formatCurrency, formatDate, getStatusLabel, getStatusTone } from "@/lib/utils";

export function OrderTable({ orders }: { orders: OrderRecord[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();
    const channel = supabase
      .channel("admin-orders-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders" },
        () => router.refresh(),
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [router]);

  const updateStatus = (orderId: string, status: OrderStatus) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.set("orderId", orderId);
      formData.set("status", status);
      await updateOrderStatusAction(formData);
      router.refresh();
    });
  };

  return (
    <div className="section-shell overflow-hidden">
      <div className="flex items-center justify-between border-b border-primary100 px-6 py-4">
        <div>
          <h2 className="text-3xl text-muted950">Buyurtmalar roâ€˜yxati</h2>
          <p className="text-sm text-muted500">Jonli yangilanish bilan kuzatiladi</p>
        </div>
        <Button onClick={() => router.refresh()} type="button" variant="outline">
          <RefreshCcw className="mr-2 h-4 w-4" />
          Yangilash
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-primary50/70 text-muted600">
            <tr>
              <th className="px-6 py-4 font-semibold">Buyurtma</th>
              <th className="px-6 py-4 font-semibold">Mijoz</th>
              <th className="px-6 py-4 font-semibold">Tarkib</th>
              <th className="px-6 py-4 font-semibold">Jami</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Vaqt</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-primary100 align-top">
                <td className="px-6 py-4">
                  <p className="font-semibold text-muted900">{order.orderNumber}</p>
                  <p className="mt-1 text-xs text-muted500">{order.deliveryTime}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-semibold text-muted900">{order.customerName}</p>
                  <p className="mt-1 text-xs text-muted500">{order.phone}</p>
                  <p className="mt-1 max-w-xs text-xs text-muted500">{order.address}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    {order.items.map((item) => (
                      <p
                        key={`${order.id}-${item.menuItemId}-${item.name}`}
                        className="text-xs text-muted600"
                      >
                        {item.quantity} ta {item.name}
                      </p>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 font-semibold text-primary700">
                  {formatCurrency(order.totalAmount)}
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-2">
                    <Badge className={getStatusTone(order.status)}>{getStatusLabel(order.status)}</Badge>
                    <select
                      className="h-10 rounded-xl border border-primary200 bg-card px-3 text-xs outline-none focus:border-primary400"
                      defaultValue={order.status}
                      onChange={(event) =>
                        updateStatus(order.id, event.target.value as OrderStatus)
                      }
                    >
                      <option value="pending">Yangi</option>
                      <option value="preparing">Tayyorlanmoqda</option>
                      <option value="delivered">Yetkazildi</option>
                    </select>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-muted500">
                  {formatDate(order.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isPending ? (
        <div className="flex items-center gap-2 border-t border-primary100 px-6 py-3 text-sm text-muted500">
          <LoaderCircle className="h-4 w-4 animate-spin" />
          Status yangilanmoqda...
        </div>
      ) : null}
    </div>
  );
}





