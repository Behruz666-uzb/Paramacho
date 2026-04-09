import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AddToCartButton } from "@/components/client/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { MenuItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function FeaturedMenu({ items }: { items: MenuItem[] }) {
  return (
    <section className="py-6 md:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
            Tavsiya etiladi
          </p>
          <h2 className="mt-2 text-4xl text-foreground md:text-5xl">Eng ko'p buyurtma qilinadiganlar</h2>
        </div>
        <Link
          href="/menu"
          className="hidden items-center gap-2 text-sm font-semibold text-primary md:inline-flex hover:gap-3 transition-all"
        >
          To‘liq menyu
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden hover:border-primary/40 transition-all">
            <div className="relative aspect-[4/3] overflow-hidden bg-card/50 border-b border-primary/10">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
            <CardContent className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-2xl text-foreground">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                </div>
                {item.badge ? <Badge>{item.badge}</Badge> : null}
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-bold text-primary">{formatCurrency(item.price)}</p>
              </div>
              <AddToCartButton item={item} />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
