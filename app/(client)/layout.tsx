import type { ReactNode } from "react";

import { SiteFooter } from "@/components/client/site-footer";
import { SiteHeader } from "@/components/client/site-header";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container pb-16">{children}</main>
      <SiteFooter />
    </div>
  );
}
