"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Instagram, MapPin, PhoneCall, ShoppingCart } from "lucide-react";
import { useState } from "react";

import { CartDrawer } from "@/components/client/cart-drawer";
import { useCart } from "@/components/client/cart-provider";
import { Button } from "@/components/ui/button";
import { mainNavigation, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-primary/20 bg-background/95 shadow-lg shadow-primary/10 backdrop-blur">
        <div className="container py-4">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-12 w-12 rounded-2xl bg-primary p-1 shadow-lg shadow-primary/40 group-hover:shadow-primary/60 transition-all overflow-hidden">
                <Image 
                  src="/images/483458688_1012337884280222_7947219634276605402_n.jpg"
                  alt="Paramacho" 
                  width={48}
                  height={48}
                  className="h-full w-full object-cover rounded-2xl"
                />
              </div>
              <div>
                <p className="font-display text-3xl leading-none text-foreground group-hover:text-primary transition-colors">Paramacho</p>
                <p className="text-xs text-muted">{siteConfig.slogan}</p>
              </div>
            </Link>

            <div className="hidden items-center gap-2 lg:flex">
              <Button asChild variant="ghost">
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}>
                  <PhoneCall className="mr-2 h-4 w-4" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a
                  href={`https://instagram.com/${siteConfig.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram className="mr-2 h-4 w-4" />
                  {siteConfig.instagram}
                </a>
              </Button>
              <Button type="button" onClick={() => setOpen(true)}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Savatcha ({totalItems})
              </Button>
            </div>

            <Button
              className="lg:hidden"
              type="button"
              variant="secondary"
              onClick={() => setOpen(true)}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              {totalItems}
            </Button>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-all",
                  pathname === item.href
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/40"
                    : "bg-card/50 text-foreground hover:bg-card hover:border-primary/50 border border-primary/20",
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="ml-auto hidden items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 text-sm font-medium text-foreground md:flex">
              <MapPin className="h-4 w-4 text-primary" />
              {siteConfig.landmark}
            </div>
          </div>
        </div>
      </header>

      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
