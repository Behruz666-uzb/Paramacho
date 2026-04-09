import { AdminShell } from "@/components/admin/admin-shell";
import { OrderTable } from "@/components/admin/order-table";
import { StatsGrid } from "@/components/admin/stats-grid";
import { requireAdminSession } from "@/lib/auth";
import { getDashboardStats, getOrders } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await requireAdminSession();
  const [stats, orders] = await Promise.all([getDashboardStats(), getOrders(5)]);

  return (
    <AdminShell
      currentPath="/admin"
      description="Bugungi buyurtmalar va asosiy ko‘rsatkichlar."
      email={session.user.email ?? "admin@paramacho.uz"}
      title="Bosh panel"
    >
      <div className="space-y-6">
        <StatsGrid stats={stats} />
        <OrderTable orders={orders} />
      </div>
    </AdminShell>
  );
}
