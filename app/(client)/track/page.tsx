import type { Metadata } from "next";
import { z } from "zod";

import { OrderStatusCard } from "@/components/client/order-status-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getOrderByNumber } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Buyurtma holati",
  description: "Buyurtmangiz holatini onlayn kuzatish sahifasi.",
};

const searchSchema = z.object({
  order: z.string().trim().min(3).optional(),
});

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const parsed = searchSchema.safeParse({
    order: typeof params.order === "string" ? params.order : undefined,
  });

  const orderNumber = parsed.success ? parsed.data.order : undefined;
  const order = orderNumber ? await getOrderByNumber(orderNumber) : null;

  return (
    <div className="space-y-8 py-8">
      <section className="section-shell p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary700">
          Buyurtma holati
        </p>
        <h1 className="mt-3 text-5xl text-muted950 md:text-6xl">Qayerga yetdi?</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted600">
          Buyurtma raqamingizni kiriting va holatini real vaqtda koâ€˜ring.
        </p>

        <form className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Input
            defaultValue={orderNumber}
            name="order"
            placeholder="Masalan, PRM-AB12CD"
          />
          <Button type="submit">Tekshirish</Button>
        </form>
      </section>

      {order ? (
        <OrderStatusCard order={order} />
      ) : orderNumber ? (
        <div className="section-shell p-8 text-center text-muted600">
          Bunday buyurtma topilmadi. Raqamni qayta tekshirib koâ€˜ring.
        </div>
      ) : null}
    </div>
  );
}


