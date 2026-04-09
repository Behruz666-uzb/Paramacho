import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getAdminSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Sotuvchi kirishi",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session?.user.email === (process.env.ADMIN_EMAIL ?? "admin@paramacho.uz")) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <AdminLoginForm />
    </div>
  );
}
