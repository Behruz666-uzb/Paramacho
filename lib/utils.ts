import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm";
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("uz-UZ", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/g['`]?/g, "g")
    .replace(/o['`]?/g, "o")
    .replace(/sh/g, "sh")
    .replace(/ch/g, "ch")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function buildOrderNumber() {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `PRM-${random}`;
}

export function getStatusLabel(status: string) {
  switch (status) {
    case "pending":
      return "Yangi";
    case "preparing":
      return "Tayyorlanmoqda";
    case "delivered":
      return "Yetkazildi";
    default:
      return status;
  }
}

export function getStatusTone(status: string) {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    case "preparing":
      return "bg-yellow-200 text-yellow-800";
    case "delivered":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-stone-100 text-stone-700";
  }
}

export function getTashkentDayRange() {
  const offsetMs = 5 * 60 * 60 * 1000;
  const now = new Date();
  const tashkentNow = new Date(now.getTime() + offsetMs);
  const startUtc =
    Date.UTC(
      tashkentNow.getUTCFullYear(),
      tashkentNow.getUTCMonth(),
      tashkentNow.getUTCDate(),
    ) - offsetMs;

  return {
    start: new Date(startUtc),
    end: new Date(startUtc + 24 * 60 * 60 * 1000),
  };
}
