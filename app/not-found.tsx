import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-screen items-center justify-center">
      <div className="section-shell max-w-xl p-10 text-center">
        <p className="font-display text-7xl text-primary400">404</p>
        <h1 className="mt-3 text-4xl text-muted950">Sahifa topilmadi</h1>
        <p className="mt-3 text-muted600">
          Qidirayotgan sahifa mavjud emas yoki boshqa manzilga koâ€˜chirilgan.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Bosh sahifaga qaytish</Link>
        </Button>
      </div>
    </div>
  );
}


