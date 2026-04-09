import Link from "next/link";
import { LogOut } from "lucide-react";
import type { ReactNode } from "react";

import { logoutAction } from "@/lib/actions/admin-actions";
import { adminNavigation } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  title: string;
  description: string;
  currentPath: string;
  email: string;
  children: ReactNode;
}

export function AdminShell({
  title,
  description,
  currentPath,
  email,
  children,
}: AdminShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6">
        <div className="section-shell px-6 py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="font-display text-4xl text-muted950">Paramacho sotuvchi paneli</p>
              <p className="mt-2 text-sm text-muted600">{email}</p>
            </div>

            <form action={logoutAction}>
              <Button variant="outline">
                <LogOut className="mr-2 h-4 w-4" />
                Chiqish
              </Button>
            </form>
          </div>

          <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
            {adminNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  currentPath === item.href
                    ? "bg-primary400 text-black"
                    : "bg-primary50 text-primary700 hover:bg-primary100",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="py-6">
          <h1 className="text-5xl text-muted950">{title}</h1>
          <p className="mt-2 text-sm text-muted600">{description}</p>
        </div>

        {children}
      </div>
    </div>
  );
}



