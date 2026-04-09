"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/components/client/cart-provider";
import { formatCurrency } from "@/lib/utils";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, totalPrice, totalItems, removeItem, updateQuantity } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-primary/20 px-5 py-4">
          <div>
            <p className="text-2xl text-foreground">Savatcha</p>
            <p className="text-sm text-muted">{totalItems} ta mahsulot</p>
          </div>
          <button
            className="rounded-full border border-primary/20 p-2 text-primary hover:bg-primary/10"
            onClick={onClose}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-dashed border-primary/20 bg-primary/10 p-8 text-center">
              <ShoppingBag className="mb-3 h-12 w-12 text-primary" />
              <p className="text-lg font-semibold text-foreground">Savatcha hozircha bo'sh</p>
              <p className="mt-2 text-sm text-muted">
                Paramach tanlang, biz uni issiq holatda tayyorlab beramiz.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 rounded-[1.5rem] border border-primary/20 p-3"
              >
                <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-primary/10">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground">{item.name}</p>
                      <p className="text-sm text-muted">{formatCurrency(item.price)}</p>
                    </div>
                    <button
                      className="rounded-full p-2 text-primary hover:bg-primary/10"
                      onClick={() => removeItem(item.id)}
                      type="button"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center rounded-full border border-primary/20">
                      <button
                        className="p-2 text-primary"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        type="button"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-10 text-center text-sm font-semibold text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        className="p-2 text-primary"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        type="button"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-semibold text-primary">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-primary/20 px-5 py-4">
          <div className="mb-4 flex items-center justify-between text-base font-semibold text-foreground">
            <span>Jami</span>
            <span className="text-primary">{formatCurrency(totalPrice)}</span>
          </div>
          <Button asChild className="w-full" size="lg">
            <Link href="/checkout" onClick={onClose}>
              Buyurtmani rasmiylashtirish
            </Link>
          </Button>
        </div>
      </aside>
    </>
  );
}




