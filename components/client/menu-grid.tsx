import Image from "next/image";

import { AddToCartButton } from "@/components/client/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { categoryLabels } from "@/lib/site";
import type { MenuItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function MenuGrid({ items }: { items: MenuItem[] }) {
  const grouped = Object.entries(categoryLabels).map(([key, label]) => ({
    key,
    label,
    items: items.filter((item) => item.category === key),
  }));

  return (
    <div className="space-y-10">
      {grouped.map((group) => (
        <section key={group.key} className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-1 rounded-full bg-primary" />
            <div>
              <h2 className="text-4xl text-foreground">{group.label}</h2>
              <p className="text-sm text-muted">
                Har kuni yangi tayyorlanadigan eng mazali variantlar.
              </p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {group.items.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:border-primary/40">
                <div className="relative aspect-[4/3] overflow-hidden bg-card/50 border-b border-primary/10\">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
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
                    {item.isAvailable ? (
                      <span className="text-xs font-semibold text-yellow-300">Mavjud</span>
                    ) : (
                      <span className="text-xs font-semibold text-muted">Tugagan</span>
                    )}
                  </div>
                  <AddToCartButton item={item} />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
