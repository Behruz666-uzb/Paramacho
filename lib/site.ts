import type { MenuCategory, MenuItem } from "@/lib/types";

export const siteConfig = {
  name: "Paramacho",
  slogan: "O‘zbekistonda yagona ta‘mga ega paramach!",
  description:
    "Mazali, uy sharoitida tayyorlangan paramachlar. Saryog‘da qorilgan xamir, premiyum go‘sht, juda suvli va xushbo‘y.",
  phone: "+998 77 378 06 06",
  instagram: "@paramacho.uz",
  address: "Toshkent, Shokirariq ko‘chasi, 24",
  landmark: "Yangi Hayot / Yangihayot metro bekati yaqinida",
  heroImage: "/images/hero-paramach.svg",
  ogImage: "/images/hero-paramach.svg",
};

export const categoryLabels: Record<MenuCategory, string> = {
  paramach: "Paramach",
  togora: "Tog‘ora",
  ichimlik: "Ichimliklar",
  salat: "Salatlar",
};

export const mainNavigation = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/menu", label: "Menyu" },
  { href: "/delivery", label: "Yetkazib berish" },
  { href: "/track", label: "Buyurtma holati" },
];

export const adminNavigation = [
  { href: "/admin", label: "Bosh panel" },
  { href: "/admin/orders", label: "Buyurtmalar" },
  { href: "/admin/menu", label: "Menyu boshqaruvi" },
  { href: "/admin/stats", label: "Statistika" },
];

export const menuSeed: MenuItem[] = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    name: "Go‘shtli Paramach",
    slug: "goshtli-paramach",
    description:
      "Saryog‘da qovurilgan xamir, premiyum mol go‘shti va ichidan oqib chiqadigan suvli ta’m.",
    category: "paramach",
    price: 15000,
    imageUrl: "/images/paramach-classic.svg",
    isAvailable: true,
    isFeatured: true,
    badge: "Hit",
    sortOrder: 1,
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    name: "Pishloqli Paramach",
    slug: "pishloqli-paramach",
    description:
      "Erigan pishloq va yupqa xrustyak qatlam uyg‘unligi bilan eng yumshoq variant.",
    category: "paramach",
    price: 14000,
    imageUrl: "/images/paramach-cheese.svg",
    isAvailable: true,
    isFeatured: true,
    badge: "Yangi",
    sortOrder: 2,
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    name: "Achchiq Paramach",
    slug: "achchiq-paramach",
    description:
      "Chili va ziravorlar bilan boyitilgan, issiq ta’mni yoqtiradiganlar uchun.",
    category: "paramach",
    price: 16000,
    imageUrl: "/images/paramach-classic.svg",
    isAvailable: true,
    isFeatured: false,
    badge: "Achchiq",
    sortOrder: 3,
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    name: "Mini Paramach",
    slug: "mini-paramach",
    description:
      "Kichik hajm, katta ishtaha. Ofis yoki tadbirlar uchun qulay format.",
    category: "paramach",
    price: 11000,
    imageUrl: "/images/paramach-classic.svg",
    isAvailable: true,
    isFeatured: false,
    badge: null,
    sortOrder: 4,
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    name: "Tog‘ora 30 ta",
    slug: "togora-30-ta",
    description:
      "Oilaviy yig‘inlar uchun 30 dona issiq va xushbo‘y paramachdan iborat tog‘ora.",
    category: "togora",
    price: 420000,
    imageUrl: "/images/togora.svg",
    isAvailable: true,
    isFeatured: true,
    badge: "Oilaviy",
    sortOrder: 5,
  },
  {
    id: "66666666-6666-4666-8666-666666666666",
    name: "Tog‘ora 50 ta",
    slug: "togora-50-ta",
    description:
      "Mehmonlar ko‘p bo‘lsa, 50 talik tog‘ora eng to‘g‘ri tanlov bo‘ladi.",
    category: "togora",
    price: 650000,
    imageUrl: "/images/togora.svg",
    isAvailable: true,
    isFeatured: false,
    badge: null,
    sortOrder: 6,
  },
  {
    id: "77777777-7777-4777-8777-777777777777",
    name: "Tog‘ora 100 ta",
    slug: "togora-100-ta",
    description:
      "Katta tadbir va bayramlar uchun premium tayyorlangan 100 talik katta tog‘ora.",
    category: "togora",
    price: 1200000,
    imageUrl: "/images/togora.svg",
    isAvailable: true,
    isFeatured: true,
    badge: "Tadbirlar uchun",
    sortOrder: 7,
  },
  {
    id: "88888888-8888-4888-8888-888888888888",
    name: "Kompot (1 litr)",
    slug: "kompot-1-litr",
    description: "Uy usulida pishirilgan, mevasi to‘yingan sovuq kompot.",
    category: "ichimlik",
    price: 12000,
    imageUrl: "/images/drinks.svg",
    isAvailable: true,
    isFeatured: false,
    badge: null,
    sortOrder: 8,
  },
  {
    id: "99999999-9999-4999-8999-999999999999",
    name: "Ayran",
    slug: "ayran",
    description: "Yengil, salqin va paramach bilan juda mos ichimlik.",
    category: "ichimlik",
    price: 9000,
    imageUrl: "/images/drinks.svg",
    isAvailable: true,
    isFeatured: false,
    badge: null,
    sortOrder: 9,
  },
  {
    id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    name: "Cola 1.5 litr",
    slug: "cola-1-5-litr",
    description: "Klassik sovuq ichimlik, katta buyurtmalar uchun qulay hajm.",
    category: "ichimlik",
    price: 14000,
    imageUrl: "/images/drinks.svg",
    isAvailable: true,
    isFeatured: false,
    badge: null,
    sortOrder: 10,
  },
  {
    id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    name: "Salat",
    slug: "salat",
    description:
      "Yangi uzilgan sabzavotlar va yengil sous bilan tayyorlangan balansli salat.",
    category: "salat",
    price: 18000,
    imageUrl: "/images/salad.svg",
    isAvailable: true,
    isFeatured: false,
    badge: "Fresh",
    sortOrder: 11,
  },
  {
    id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    name: "Achchiq Salat",
    slug: "achchiq-salat",
    description:
      "Achchiq ta’mni yaxshi ko‘radiganlar uchun ko‘katli va ziravorli salat.",
    category: "salat",
    price: 20000,
    imageUrl: "/images/salad.svg",
    isAvailable: true,
    isFeatured: false,
    badge: null,
    sortOrder: 12,
  },
];

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}
