insert into public.menu_items
  (id, name, slug, description, category, price, image_url, is_available, is_featured, badge, sort_order)
values
  ('11111111-1111-4111-8111-111111111111', 'Go‘shtli Paramach', 'goshtli-paramach', 'Saryog‘da qovurilgan xamir, premiyum mol go‘shti va ichidan oqib chiqadigan suvli ta’m.', 'paramach', 15000, '/images/paramach-classic.svg', true, true, 'Hit', 1),
  ('22222222-2222-4222-8222-222222222222', 'Pishloqli Paramach', 'pishloqli-paramach', 'Erigan pishloq va yupqa xrustyak qatlam uyg‘unligi bilan eng yumshoq variant.', 'paramach', 14000, '/images/paramach-cheese.svg', true, true, 'Yangi', 2),
  ('33333333-3333-4333-8333-333333333333', 'Achchiq Paramach', 'achchiq-paramach', 'Chili va ziravorlar bilan boyitilgan, issiq ta’mni yoqtiradiganlar uchun.', 'paramach', 16000, '/images/paramach-classic.svg', true, false, 'Achchiq', 3),
  ('44444444-4444-4444-8444-444444444444', 'Mini Paramach', 'mini-paramach', 'Kichik hajm, katta ishtaha. Ofis yoki tadbirlar uchun qulay format.', 'paramach', 11000, '/images/paramach-classic.svg', true, false, null, 4),
  ('55555555-5555-4555-8555-555555555555', 'Tog‘ora 30 ta', 'togora-30-ta', 'Oilaviy yig‘inlar uchun 30 dona issiq va xushbo‘y paramachdan iborat tog‘ora.', 'togora', 420000, '/images/togora.svg', true, true, 'Oilaviy', 5),
  ('66666666-6666-4666-8666-666666666666', 'Tog‘ora 50 ta', 'togora-50-ta', 'Mehmonlar ko‘p bo‘lsa, 50 talik tog‘ora eng to‘g‘ri tanlov bo‘ladi.', 'togora', 650000, '/images/togora.svg', true, false, null, 6),
  ('77777777-7777-4777-8777-777777777777', 'Tog‘ora 100 ta', 'togora-100-ta', 'Katta tadbir va bayramlar uchun premium tayyorlangan 100 talik katta tog‘ora.', 'togora', 1200000, '/images/togora.svg', true, true, 'Tadbirlar uchun', 7),
  ('88888888-8888-4888-8888-888888888888', 'Kompot (1 litr)', 'kompot-1-litr', 'Uy usulida pishirilgan, mevasi to‘yingan sovuq kompot.', 'ichimlik', 12000, '/images/drinks.svg', true, false, null, 8),
  ('99999999-9999-4999-8999-999999999999', 'Ayran', 'ayran', 'Yengil, salqin va paramach bilan juda mos ichimlik.', 'ichimlik', 9000, '/images/drinks.svg', true, false, null, 9),
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Cola 1.5 litr', 'cola-1-5-litr', 'Klassik sovuq ichimlik, katta buyurtmalar uchun qulay hajm.', 'ichimlik', 14000, '/images/drinks.svg', true, false, null, 10),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'Salat', 'salat', 'Yangi uzilgan sabzavotlar va yengil sous bilan tayyorlangan balansli salat.', 'salat', 18000, '/images/salad.svg', true, false, 'Fresh', 11),
  ('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'Achchiq Salat', 'achchiq-salat', 'Achchiq ta’mni yaxshi ko‘radiganlar uchun ko‘katli va ziravorli salat.', 'salat', 20000, '/images/salad.svg', true, false, null, 12)
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  category = excluded.category,
  price = excluded.price,
  image_url = excluded.image_url,
  is_available = excluded.is_available,
  is_featured = excluded.is_featured,
  badge = excluded.badge,
  sort_order = excluded.sort_order;
