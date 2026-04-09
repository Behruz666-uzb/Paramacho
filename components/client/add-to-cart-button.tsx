"use client";

import { ShoppingBasket } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/components/client/cart-provider";
import type { MenuItem } from "@/lib/types";

export function AddToCartButton({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <Button
      className="w-full"
      onClick={() => {
        addItem({
          id: item.id,
          name: item.name,
          price: item.price,
          imageUrl: item.imageUrl,
          category: item.category,
        });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1200);
      }}
    >
      <ShoppingBasket className="mr-2 h-4 w-4" />
      {added ? "Savatchaga qo‘shildi" : "Savatchaga"}
    </Button>
  );
}
