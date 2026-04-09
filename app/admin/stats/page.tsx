import { AdminShell } from "@/components/admin/admin-shell";
import { StatsGrid } from "@/components/admin/stats-grid";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdminSession } from "@/lib/auth";
import { getDashboardStats } from "@/lib/queries";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminStatsPage() {
  const session = await requireAdminSession();
  const stats = await getDashboardStats();

  const statusBars = [
    { label: "Yangi", value: stats.pendingOrders, color: "bg-primary400" },
    { label: "Tayyorlanmoqda", value: stats.preparingOrders, color: "bg-yellow-400" },
    { label: "Yetkazildi", value: stats.deliveredOrders, color: "bg-yellow-500" },
  ];
  const totalStatus = statusBars.reduce((sum, item) => sum + item.value, 0) || 1;

  return (
    <AdminShell
      currentPath="/admin/stats"
      description="Oddiy analitika va eng koâ€˜p sotilgan mahsulotlar."
      email={session.user.email ?? "admin@paramacho.uz"}
      title="Statistika"
    >
      <div className="space-y-6">
        <StatsGrid stats={stats} />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-3xl text-muted950">Statuslar kesimi</h2>
              <div className="mt-6 space-y-4">
                {statusBars.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold text-muted700">{item.label}</span>
                      <span className="text-muted500">{item.value} ta</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-primary100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${(item.value / totalStatus) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-3xl text-muted950">Eng koâ€˜p sotilganlar</h2>
              <div className="mt-6 space-y-4">
                {stats.topItems.length ? (
                  stats.topItems.map((item, index) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-[1.25rem] bg-primary50 p-4"
                    >
                      <div>
                        <p className="font-semibold text-muted900">
                          {index + 1}. {item.name}
                        </p>
                        <p className="text-sm text-muted500">{item.quantity} ta sotilgan</p>
                      </div>
                      <p className="text-sm font-semibold text-primary700">O'rin #{index + 1}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted500">Hali statistika uchun buyurtma yoâ€˜q.</p>
                )}
              </div>

              <div className="mt-6 rounded-[1.5rem] bg-yellow-50 p-4">
                <p className="text-sm text-yellow-700">Umumiy daromad</p>
                <p className="mt-2 text-4xl text-muted950">{formatCurrency(stats.totalRevenue)}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}



