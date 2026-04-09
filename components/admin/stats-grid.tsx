import { PackageCheck, ShoppingBag, Truck, Wallet } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { DashboardStats } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

const iconMap = [ShoppingBag, Wallet, Truck, PackageCheck];

export function StatsGrid({ stats }: { stats: DashboardStats }) {
  const items = [
    {
      label: "Bugungi buyurtmalar",
      value: stats.todayOrders.toString(),
      hint: "Yangi tushgan buyurtmalar soni",
    },
    {
      label: "Bugungi daromad",
      value: formatCurrency(stats.todayRevenue),
      hint: "Toshkent boâ€˜yicha bugungi tushum",
    },
    {
      label: "Jami buyurtmalar",
      value: stats.totalOrders.toString(),
      hint: "Barcha vaqtlar kesimida",
    },
    {
      label: "Oâ€˜rtacha chek",
      value: formatCurrency(stats.averageOrderValue),
      hint: "Bir buyurtmadagi oâ€˜rtacha summa",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => {
        const Icon = iconMap[index];
        return (
          <Card key={item.label}>
            <CardContent className="p-6">
              <Icon className="h-6 w-6 text-primary400" />
              <p className="mt-4 text-sm text-muted00">{item.label}</p>
              <p className="mt-2 text-4xl text-stone-950">{item.value}</p>
              <p className="mt-2 text-xs text-muted00">{item.hint}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}


