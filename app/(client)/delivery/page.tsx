import type { Metadata } from "next";
import { Clock3, MapPin, PhoneCall, Truck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Yetkazib berish",
  description: "Paramacho yetkazib berish shartlari va aloqa maâ€™lumotlari.",
};

export default function DeliveryPage() {
  return (
    <div className="space-y-8 py-8">
      <section className="section-shell p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary700">
          Yetkazib berish
        </p>
        <h1 className="mt-3 text-5xl text-muted950 md:text-6xl">
          Toshkent boâ€˜ylab issiq holatda
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted600">
          Paramachlar tayyor boâ€˜lishi bilan tezkor yetkazib beriladi. Telefon orqali ham
          buyurtma qabul qilamiz.
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            icon: Truck,
            title: "Qamrov",
            text: "Toshkent boâ€˜ylab asosiy hududlarga tezkor yetkazib beramiz.",
          },
          {
            icon: Clock3,
            title: "Ish vaqti",
            text: "Har kuni buyurtmalar qabul qilinadi. Qulay vaqtni checkoutda yozing.",
          },
          {
            icon: MapPin,
            title: "Lokatsiya",
            text: `${siteConfig.address}, ${siteConfig.landmark}.`,
          },
          {
            icon: PhoneCall,
            title: "Aloqa",
            text: siteConfig.phone,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardContent className="p-6">
                <Icon className="h-6 w-6 text-primary400" />
                <h2 className="mt-4 text-3xl text-muted950">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted600">{item.text}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}


