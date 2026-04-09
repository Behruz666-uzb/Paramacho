create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  category text not null check (category in ('paramach', 'togora', 'ichimlik', 'salat')),
  price integer not null check (price > 0),
  image_url text not null,
  is_available boolean not null default true,
  is_featured boolean not null default false,
  badge text,
  sort_order integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  address text not null,
  delivery_time text not null,
  note text,
  status text not null default 'pending' check (status in ('pending', 'preparing', 'delivered')),
  total_amount integer not null default 0 check (total_amount >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  menu_item_id uuid references public.menu_items(id) on delete set null,
  name_snapshot text not null,
  price_snapshot integer not null check (price_snapshot >= 0),
  quantity integer not null check (quantity > 0),
  image_url text,
  created_at timestamptz not null default now()
);

drop trigger if exists set_menu_items_updated_at on public.menu_items;
create trigger set_menu_items_updated_at
before update on public.menu_items
for each row
execute procedure public.set_updated_at();

drop trigger if exists set_orders_updated_at on public.orders;
create trigger set_orders_updated_at
before update on public.orders
for each row
execute procedure public.set_updated_at();

alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public can read available menu items" on public.menu_items;
create policy "Public can read available menu items"
on public.menu_items
for select
using (is_available = true);

drop policy if exists "Authenticated users manage menu items" on public.menu_items;
create policy "Authenticated users manage menu items"
on public.menu_items
for all
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated users manage orders" on public.orders;
create policy "Authenticated users manage orders"
on public.orders
for all
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated users manage order items" on public.order_items;
create policy "Authenticated users manage order items"
on public.order_items
for all
to authenticated
using (true)
with check (true);

do $$
begin
  alter publication supabase_realtime add table public.orders;
exception
  when duplicate_object then null;
end
$$;
