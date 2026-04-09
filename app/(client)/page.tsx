import type { Metadata } from "next";
import { MapPin, ShieldCheck, Sparkles, Truck } from "lucide-react";

import { FeaturedMenu } from "@/components/client/featured-menu";
import { HeroSection } from "@/components/client/hero-section";
import { Card, CardContent } from "@/components/ui/card";
import { getFeaturedMenuItems } from "@/lib/queries";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bosh sahifa",
  description: siteConfig.description,
};

export default async function HomePage() {
  const featuredItems = await getFeaturedMenuItems();

  return (
    <div className="space-y-10">
      <HeroSection />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            icon: Sparkles,
            title: "Yagona taâ€™m",
            text: "Oâ€˜zbekistonda oâ€˜ziga xos xrustyak va suvli paramach retsepti.",
          },
          {
            icon: ShieldCheck,
            title: "Uy sharoitidagi sifat",
            text: "Toza mahsulotlar, saryogâ€˜ va premiyum goâ€˜sht bilan tayyorlanadi.",
          },
          {
            icon: Truck,
            title: "Tez yetkazib berish",
            text: "Toshkent boâ€˜ylab issiq holatda joâ€˜natiladi.",
          },
          {
            icon: MapPin,
            title: "Qulay lokatsiya",
            text: `${siteConfig.address}, ${siteConfig.landmark}.`,
          },
        ].map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title}>
              <CardContent className="p-6">
                <Icon className="h-6 w-6 text-primary400" />
                <h2 className="mt-4 text-3xl text-muted950">{feature.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted600">{feature.text}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <FeaturedMenu items={featuredItems} />
    </div>
  );
}


