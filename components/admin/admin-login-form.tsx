"use client";

import { useActionState } from "react";

import { loginAction } from "@/lib/actions/admin-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";

const initialState = {
  success: false,
  message: "",
};

export function AdminLoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="section-shell w-full max-w-md space-y-5 p-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary700">
          Sotuvchi kirishi
        </p>
        <h1 className="mt-3 text-5xl text-muted950">Sotuvchi paneli</h1>
        <p className="mt-3 text-sm leading-6 text-muted600">
          Demo admin: <strong>admin@paramacho.uz</strong> / <strong>paramacho123</strong>
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue="admin@paramacho.uz"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Parol</Label>
        <Input
          id="password"
          name="password"
          type="password"
          defaultValue="paramacho123"
          required
        />
      </div>

      {state.message ? (
        <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {state.message}
        </div>
      ) : null}

      <SubmitButton className="w-full" size="lg" loadingText="Kirish amalga oshirilmoqda...">
        Kirish
      </SubmitButton>

      <Button asChild className="w-full" variant="ghost">
        <a href="/">Mijoz saytiga qaytish</a>
      </Button>
    </form>
  );
}


