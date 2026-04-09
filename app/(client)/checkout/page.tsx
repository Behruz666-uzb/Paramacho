import type { Metadata } from "next";

import { CheckoutForm } from "@/components/client/checkout-form";

export const metadata: Metadata = {
  title: "Rasmiylashtirish",
  description: "Buyurtmani rasmiylashtirish sahifasi.",
};

export default function CheckoutPage() {
  return (
    <div className="space-y-8 py-8">
      <section className="section-shell p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary700">
          Buyurtma rasmiylashtirish
        </p>
        <h1 className="mt-3 text-5xl text-muted950 md:text-6xl">Buyurtmani yakunlang</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted600">
          Mijoz maâ€™lumotlarini kiriting va buyurtmani Supabase bazasiga yuboring.
        </p>
      </section>

      <CheckoutForm />
    </div>
  );
}


