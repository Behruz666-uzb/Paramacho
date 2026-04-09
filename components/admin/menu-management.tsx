"use client";

import Image from "next/image";
import { useActionState, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";

import { deleteMenuItemAction, saveMenuItemAction } from "@/lib/actions/admin-actions";
import { categoryLabels } from "@/lib/site";
import type { AdminActionState, MenuItem } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/utils";

const initialState: AdminActionState = {
  success: false,
  message: "",
};

export function MenuManagement({ items }: { items: MenuItem[] }) {
  const router = useRouter();
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [deletePending, startDeleteTransition] = useTransition();
  const [state, formAction] = useActionState(saveMenuItemAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setEditingItem(null);
      setFormVersion((value) => value + 1);
      router.refresh();
    }
  }, [router, state.success]);

  const sortedItems = useMemo(
    () => [...items].sort((a, b) => a.sortOrder - b.sortOrder),
    [items],
  );

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <div className="section-shell h-fit p-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary700">
            {editingItem ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}
          </p>
          <h2 className="mt-2 text-4xl text-muted950">
            {editingItem ? editingItem.name : "Menyu formasi"}
          </h2>
        </div>

        <form
          key={`${editingItem?.id ?? "new"}-${formVersion}`}
          action={formAction}
          className="mt-6 space-y-4"
          ref={formRef}
        >
          <input name="id" type="hidden" defaultValue={editingItem?.id ?? ""} />
          <input
            name="currentImageUrl"
            type="hidden"
            defaultValue={editingItem?.imageUrl ?? ""}
          />

          <div className="space-y-2">
            <Label htmlFor="name">Nomi</Label>
            <Input id="name" name="name" defaultValue={editingItem?.name} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Tavsif</Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={editingItem?.description}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="category">Kategoriya</Label>
              <select
                id="category"
                name="category"
                defaultValue={editingItem?.category ?? "paramach"}
                className="h-12 w-full rounded-2xl border border-primary200 bg-card px-4 text-sm outline-none focus:border-primary400 focus:ring-2 focus:ring-yellow-200"
              >
                {Object.entries(categoryLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Narxi</Label>
              <Input
                id="price"
                name="price"
                type="number"
                min="1000"
                defaultValue={editingItem?.price}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="badge">Badge</Label>
              <Input id="badge" name="badge" defaultValue={editingItem?.badge ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sortOrder">Tartib</Label>
              <Input
                id="sortOrder"
                name="sortOrder"
                type="number"
                min="1"
                defaultValue={editingItem?.sortOrder ?? items.length + 1}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Rasm</Label>
            <Input id="image" name="image" type="file" accept="image/*" />
          </div>

          <div className="flex flex-wrap gap-4">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-muted700">
              <input
                className="h-4 w-4 rounded border-primary300 text-primary500"
                defaultChecked={editingItem?.isAvailable ?? true}
                name="isAvailable"
                type="checkbox"
              />
              Mavjud
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-muted700">
              <input
                className="h-4 w-4 rounded border-primary300 text-primary500"
                defaultChecked={editingItem?.isFeatured ?? false}
                name="isFeatured"
                type="checkbox"
              />
              Asosiy kartalarda chiqarish
            </label>
          </div>

          {state.message ? (
            <div
              className={`rounded-2xl px-4 py-3 text-sm ${state.success ? "bg-yellow-50 text-yellow-700" : "bg-red-50 text-red-600"}`}
            >
              {state.message}
            </div>
          ) : null}

          <div className="flex gap-3">
            <SubmitButton className="flex-1" loadingText="Saqlanmoqda...">
              {editingItem ? "Saqlash" : "Qoâ€˜shish"}
            </SubmitButton>
            {editingItem ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditingItem(null);
                  setFormVersion((value) => value + 1);
                }}
              >
                Bekor qilish
              </Button>
            ) : null}
          </div>
        </form>
      </div>

      <div className="section-shell overflow-hidden">
        <div className="border-b border-primary100 px-6 py-4">
          <h2 className="text-3xl text-muted950">Mahsulotlar</h2>
          <p className="text-sm text-muted500">Rasm yuklash, tahrirlash va oâ€˜chirish shu yerda</p>
        </div>
        <div className="grid gap-4 p-6 md:grid-cols-2">
          {sortedItems.map((item) => (
            <div key={item.id} className="rounded-[1.5rem] border border-primary100 p-4">
              <div className="flex gap-4">
                <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-primary50">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-muted900">{item.name}</p>
                      <p className="mt-1 text-sm text-muted500">{formatCurrency(item.price)}</p>
                    </div>
                    {item.badge ? <Badge>{item.badge}</Badge> : null}
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted600">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingItem(item);
                    setFormVersion((value) => value + 1);
                  }}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Tahrirlash
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={deletePending}
                  onClick={() => {
                    if (!window.confirm(`${item.name} oâ€˜chirilsinmi?`)) {
                      return;
                    }

                    startDeleteTransition(async () => {
                      const formData = new FormData();
                      formData.set("id", item.id);
                      await deleteMenuItemAction(formData);
                      router.refresh();
                    });
                  }}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Oâ€˜chirish
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}





