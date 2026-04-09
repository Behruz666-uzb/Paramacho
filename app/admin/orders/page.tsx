import { AdminShell } from "@/components/admin/admin-shell";
import { OrderTable } from "@/components/admin/order-table";
import { requireAdminSession } from "@/lib/auth";
import { getOrders } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const session = await requireAdminSession();
  const orders = await getOrders();

  return (
    <AdminShell
      currentPath="/admin/orders"
      description="Barcha yangi va bajarilgan buyurtmalar shu yerda."
      email={session.user.email ?? "admin@paramacho.uz"}
      title="Buyurtmalar"
    >
      <OrderTable orders={orders} />
    </AdminShell>
  );
}
