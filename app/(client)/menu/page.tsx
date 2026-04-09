import type { Metadata } from "next";

import { MenuGrid } from "@/components/client/menu-grid";
import { getMenuItems } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Menyu",
  description: "Paramach, togâ€˜ora, ichimliklar va salatlar menyusi.",
};

export default async function MenuPage() {
  const items = await getMenuItems();

  return (
    <div className="space-y-8 py-8">
      <section className="section-shell p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary700">
          Paramacho menyusi
        </p>
        <h1 className="mt-3 text-5xl text-muted950 md:text-6xl">
          Issiq paramachdan tortib togâ€˜oragacha
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted600">
          Har bir mahsulot issiq, xushboâ€˜y va ishtahaochar koâ€˜rinishda tayyorlanadi.
          Savatchaga qoâ€˜shib, darhol buyurtma berishingiz mumkin.
        </p>
      </section>

      <MenuGrid items={items.filter((item) => item.isAvailable)} />
    </div>
  );
}


