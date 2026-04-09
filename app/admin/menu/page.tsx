import { AdminShell } from "@/components/admin/admin-shell";
import { MenuManagement } from "@/components/admin/menu-management";
import { requireAdminSession } from "@/lib/auth";
import { getMenuItems } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminMenuPage() {
  const session = await requireAdminSession();
  const items = await getMenuItems();

  return (
    <AdminShell
      currentPath="/admin/menu"
      description="Mahsulotlarni qo‘shing, tahrirlang va rasm yuklang."
      email={session.user.email ?? "admin@paramacho.uz"}
      title="Menyu boshqaruvi"
    >
      <MenuManagement items={items} />
    </AdminShell>
  );
}
