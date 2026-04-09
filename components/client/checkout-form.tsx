"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { CircleCheck, ShoppingBag } from "lucide-react";

import { createOrderAction } from "@/lib/actions/order-actions";
import { useCart } from "@/components/client/cart-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/utils";

const initialState = {
  success: false,
  message: "",
};

export function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart();
  const [state, formAction] = useActionState(createOrderAction, initialState);

  useEffect(() => {
    if (state.success) {
      clearCart();
    }
  }, [state.success, clearCart]);

  if (!items.length && !state.success) {
    return (
      <div className="section-shell p-8 text-center">
        <ShoppingBag className="mx-auto mb-4 h-14 w-14 text-primary" />
        <h2 className="text-3xl text-foreground">Savatcha bo'sh</h2>
        <p className="mt-3 text-muted">
          Avval paramach yoki boshqa mahsulotlarni tanlab oling.
        </p>
        <Button asChild className="mt-6">
          <Link href="/menu">Menyuga o'tish</Link>
        </Button>
      </div>
    );
  }

  if (state.success) {
    return (
      <div className="section-shell p-8 text-center">
        <CircleCheck className="mx-auto mb-4 h-16 w-16 text-yellow-400" />
        <h2 className="text-4xl text-foreground">Buyurtma qabul qilindi</h2>
        <p className="mt-3 text-muted">{state.message}</p>
        {state.orderNumber ? (
          <div className="mt-5 rounded-[1.5rem] bg-primary/10 p-4">
            <p className="text-sm text-muted">Buyurtma raqami</p>
            <p className="text-3xl font-bold text-primary">{state.orderNumber}</p>
          </div>
        ) : null}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="outline">
            <Link href="/menu">Yana buyurtma berish</Link>
          </Button>
          {state.orderNumber ? (
            <Button asChild>
              <Link href={`/track?order=${state.orderNumber}`}>Holatini kuzatish</Link>
            </Button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <form action={formAction} className="section-shell space-y-5 p-6 md:p-8">
        <div>
          <h2 className="text-4xl text-foreground">Buyurtma ma'lumotlari</h2>
          <p className="mt-2 text-sm text-muted">
            Ism, telefon va manzilni kiriting. Qolganini biz tezda tayyorlaymiz.
          </p>
        </div>

        <input name="itemsJson" type="hidden" value={JSON.stringify(items)} />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="customerName">Ismingiz</Label>
            <Input id="customerName" name="customerName" placeholder="Masalan, Azizbek" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Telefon</Label>
            <Input id="phone" name="phone" placeholder="+998 90 123 45 67" required />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Manzil</Label>
          <Input
            id="address"
            name="address"
            placeholder="Tuman, koâ€˜cha, uy yoki moâ€˜ljal"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="deliveryTime">Qulay yetkazish vaqti</Label>
          <Input
            id="deliveryTime"
            name="deliveryTime"
            placeholder="Masalan, 19:30 gacha"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="note">Izoh</Label>
          <Textarea
            id="note"
            name="note"
            placeholder="Qoâ€˜shimcha eslatma: achchiq kamroq, domofon raqami va hokazo"
          />
        </div>

        {state.message ? (
          <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {state.message}
          </div>
        ) : null}

        <SubmitButton className="w-full" size="lg" loadingText="Buyurtma yuborilmoqda...">
          Buyurtmani yuborish
        </SubmitButton>
      </form>

      <aside className="section-shell h-fit space-y-5 p-6 md:p-8">
        <div>
          <h3 className="text-3xl text-foreground">Buyurtma tarkibi</h3>
          <p className="mt-2 text-sm text-muted">
            Jami {items.reduce((sum, item) => sum + item.quantity, 0)} ta mahsulot
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-[1.25rem] border border-primary/10 p-4"
            >
              <div>
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-sm text-muted">
                  {item.quantity} ta x {formatCurrency(item.price)}
                </p>
              </div>
              <p className="font-semibold text-primary">
                {formatCurrency(item.quantity * item.price)}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[1.5rem] bg-primary/10 p-4">
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>Jami</span>
            <span className="text-primary">{formatCurrency(totalPrice)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}




