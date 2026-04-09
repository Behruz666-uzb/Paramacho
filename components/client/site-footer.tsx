import Link from "next/link";
import { Instagram, MapPin, PhoneCall } from "lucide-react";

import { mainNavigation, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/20 bg-background">
      <div className="container grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="font-display text-4xl text-foreground">Paramacho</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Sahifalar
          </p>
          <div className="mt-4 space-y-2">
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-sm text-muted transition hover:text-primary hover:translate-x-1"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Aloqa
          </p>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <a
              className="flex items-center gap-2 hover:text-primary transition"
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            >
              <PhoneCall className="h-4 w-4" />
              {siteConfig.phone}
            </a>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              {siteConfig.address}, {siteConfig.landmark}
            </p>
            <a
              className="flex items-center gap-2 hover:text-primary transition"
              href={`https://instagram.com/${siteConfig.instagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram className="h-4 w-4" />
              {siteConfig.instagram}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
